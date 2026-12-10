#!/usr/bin/env python3
"""Opta SDAPI soccer endpoints, parameters and response values from Reuters' sportlich client.

sportlich (reuters-graphics/sportlich, MIT licence) is a TypeScript client for the Stats Perform
SDAPI. At a pinned commit, this script reads (as text and JSON, never run):

- src/apis/@types/swagger/soccer/swagger-sdapi-soccer.json: an OpenAPI 3.1 spec with a feed code
  and name for each endpoint, its paths and its query parameters. The repository does not say
  where the spec came from. Its response schemas follow Java class names (`goals`, `getxCoord`,
  `empty`) rather than the JSON the API sends, so this script keeps no field names from them.
- src/apis/@types/soccer/*.ts: TypeScript types that quicktype generated from real API responses
  for Euro 2020, the 2022 World Cup and Euro 2024 (src/_typegen/soccer.ts). Their field names
  follow the JSON the API sends; for some fields quicktype also recorded every value it saw.
- src/apis/soccer.ts and src/utils/auth.ts: the request paths the client sends, and its OAuth
  token request.

It writes data/opta-sportlich.json and docs/opta/sdapi-endpoints.md.

    python3 scripts/gen_opta_sportlich.py            # fetch the pinned commit, write both
    python3 scripts/gen_opta_sportlich.py --check    # offline: fail if the page is not what
                                                     # data/opta-sportlich.json gives
"""

import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "opta-sportlich.json"
PAGE = ROOT / "docs" / "opta" / "sdapi-endpoints.md"

REPO = "reuters-graphics/sportlich"
COMMIT = "b3d301bcb3844e0071310e426fe2f59feefd41bc"  # main, last push 2024-06-20
SWAGGER = "src/apis/@types/swagger/soccer/swagger-sdapi-soccer.json"
CLIENT = "src/apis/soccer.ts"
AUTH = "src/utils/auth.ts"
TYPES = {  # type file -> the feed it was generated from (sportlich method in brackets)
    "match": "MA1 (match)",
    "commentary": "MA6 (commentary)",
    "matchStats": "MA2 (matchStats)",
    "matchPreview": "MA8 (matchPreview)",
    "tournamentSchedule": "MA0 (tournamentSchedule)",
}
# Response fields whose recorded values are worth listing: (type file, interface, field).
VALUE_FIELDS = [
    ("match", "MatchDetails", "matchStatus"),
    ("match", "MatchDetails", "winner"),
    ("match", "Goal", "type"),
    ("match", "Goal", "varReviewed"),
    ("match", "Goal", "originalDecision"),
    ("match", "Card", "type"),
    ("match", "Card", "cardReason"),
    ("match", "MissedPen", "type"),
    ("match", "PenaltyShot", "outcome"),
    ("match", "Substitute", "subReason"),
    ("match", "Var", "type"),
    ("match", "Var", "decision"),
    ("match", "Var", "outcome"),
    ("match", "MatchOfficial", "type"),
    ("commentary", "MessageMessage", "type"),
]
GLOBAL_PARAMS = ("outletAuthKey", "_fmt", "_rt", "_lcl", "_clbk")


def _raw(path):
    url = f"https://raw.githubusercontent.com/{REPO}/{COMMIT}/{urllib.parse.quote(path)}"
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "football-docs"}), timeout=60) as response:
        return response.read().decode("utf-8")


def _blob(path):
    return f"https://github.com/{REPO}/blob/{COMMIT}/{urllib.parse.quote(path)}"


def _param(p):
    schema = p.get("schema") or {}
    values = schema.get("enum") or (schema.get("items") or {}).get("enum")
    return {
        "name": p["name"],
        "in": p.get("in", ""),
        "description": p.get("description", ""),
        "required": bool(p.get("required")),
        **({"values": values} if values else {}),
        **({"default": schema["default"]} if "default" in schema else {}),
        **({"list": True} if schema.get("type") == "array" else {}),
    }


def feeds_from_swagger(spec):
    feeds = {}
    for path, item in spec["paths"].items():
        for op in item.values():
            for tag in op.get("tags", []):
                code, _, name = tag.partition(" - ")
                feed = feeds.setdefault(tag, {"code": code.strip(), "name": name.strip(), "paths": [], "params": {}})
                feed["paths"].append(path)
                for p in op.get("parameters", []):
                    feed["params"].setdefault(p["name"], _param(p))
    out = []
    for feed in feeds.values():
        feed["params"] = sorted(feed["params"].values(), key=lambda p: (p["in"] != "path", p["name"]))
        out.append(feed)
    return out


def types_from_ts(source):
    """Interfaces (field -> type, optional flag) and enums (values) from quicktype's output."""
    interfaces, enums, current, kind = {}, {}, None, None
    for line in source.splitlines():
        if m := re.match(r"export (interface|enum) (\w+) \{", line):
            kind, current = m.group(1), m.group(2)
            (interfaces if kind == "interface" else enums)[current] = {} if kind == "interface" else []
        elif line.startswith("}"):
            current = None
        elif current and kind == "interface" and (m := re.match(r"\s+(\w+)(\?)?: ([^;]+);", line)):
            interfaces[current][m.group(1)] = {"type": m.group(3).strip(), "optional": bool(m.group(2))}
        elif current and kind == "enum" and (m := re.match(r"\s+\w+ = '((?:[^'\\]|\\.)*)',?", line)):
            enums[current].append(m.group(1).replace("\\'", "'"))
    return {"interfaces": interfaces, "enums": enums}


def client_paths(source):
    return sorted(set(re.findall(r"[`'](/soccerdata/[^`']+)[`']", source)))


def auth_request(source):
    def find(pattern):
        m = re.search(pattern, source)
        if not m:
            raise SystemExit(f"{AUTH}: {pattern!r} not found at {COMMIT}")
        return m.group(1)

    return {
        "tokenUrl": find(r"url: `(/oauth/token/\$\{outletAuth\}[^`]*)`").replace("${outletAuth}", "{outletAuthKey}"),
        "method": find(r"method: '(POST)'"),
        "hash": find(r"createHash\('(\w+)'\)"),
        "hashInput": find(r"const secret = ([^;]+);"),
        "grantType": find(r"grant_type: '([^']+)'"),
        "scope": find(r"scope: '([^']+)'"),
        "basicHeader": find(r"Authorization: `(Basic \$\{authN\})`").replace("${authN}", "{hash}"),
        "requestHeader": find(r"Authorization: `(Bearer \$\{token\})`").replace("${token}", "{access_token}"),
    }


def fetch():
    spec = json.loads(_raw(SWAGGER))
    types = {name: types_from_ts(_raw(f"src/apis/@types/soccer/{name}.ts")) for name in TYPES}
    values = []
    for file, interface, field in VALUE_FIELDS:
        entry = types[file]["interfaces"].get(interface, {}).get(field)
        if not entry:
            raise SystemExit(f"{file}.ts has no {interface}.{field} at {COMMIT}")
        enum = entry["type"].removesuffix("[]")
        if enum not in types[file]["enums"]:
            raise SystemExit(f"{file}.ts: {interface}.{field} is {entry['type']}, not an enum, at {COMMIT}")
        shared = sorted(
            f"{i}.{f}"
            for i, fields in types[file]["interfaces"].items()
            for f, e in fields.items()
            if e["type"].removesuffix("[]") == enum and (i, f) != (interface, field)
        )
        values.append({"file": file, "interface": interface, "field": field, "values": types[file]["enums"][enum], "sharedWith": shared})
    return {
        "source": {
            "repo": REPO,
            "commit": COMMIT,
            "licence": "MIT",
            "swagger": _blob(SWAGGER),
            "types": {name: {"feed": feed, "url": _blob(f"src/apis/@types/soccer/{name}.ts")} for name, feed in TYPES.items()},
            "client": _blob(CLIENT),
            "auth": _blob(AUTH),
            "samples": "quicktype on real responses for Euro 2020, the 2022 World Cup and Euro 2024 (src/_typegen/soccer.ts)",
        },
        "servers": [s["url"] for s in spec.get("servers", [])],
        "feeds": feeds_from_swagger(spec),
        "clientPaths": client_paths(_raw(CLIENT)),
        "auth": auth_request(_raw(AUTH)),
        "fields": {name: {i: sorted(f) for i, f in t["interfaces"].items()} for name, t in types.items()},
        "values": values,
    }


def _cell(text):
    return " ".join(str(text).split()).replace("|", "\\|")


def _code(text):
    return f"`{text}`"


GROUPS = [
    ("OT", "Reference data (OT)"),
    ("MA", "Fixtures and matches (MA)"),
    ("TM", "Teams and seasons (TM)"),
    ("PE", "People (PE)"),
    ("", "Other endpoints"),
]


def _group(code):
    for prefix, _ in GROUPS[:-1]:
        if re.match(rf"{prefix}\d", code):
            return prefix
    return ""


def _sort_key(feed):
    m = re.match(r"([A-Z]+)(\d+)", feed["code"])
    return (m.group(1), int(m.group(2)), feed["code"]) if m else (feed["code"], 0, feed["code"])


def _param_row(p):
    values = ", ".join(_code(v) for v in p.get("values", []))
    notes = []
    if values:
        notes.append(f"Values: {values}.")
    if "default" in p:
        notes.append(f"Default {_code(p['default'])}.")
    if p.get("list"):
        notes.append("Takes a comma-separated list.")
    return f"| `{p['name']}` | {p['in']} | {_cell(p['description'])} | {' '.join(notes)} |"


def _feed_section(feed, duplicates):
    paths = "\n".join(f"- `{path}`" for path in feed["paths"])
    params = [p for p in feed["params"] if p["name"] not in GLOBAL_PARAMS]
    table = (
        "| Parameter | In | Description | Notes |\n|---|---|---|---|\n" + "\n".join(_param_row(p) for p in params)
        if params
        else "No parameters apart from the global ones."
    )
    lacks = [name for name in GLOBAL_PARAMS if name not in {p["name"] for p in feed["params"]}]
    note = f"\n\nGlobal parameters the spec does not list here: {', '.join(_code(n) for n in lacks)}." if lacks else ""
    if feed["code"] in duplicates:
        others = ", ".join(f'"{name}"' for name in duplicates[feed["code"]] if name != feed["name"])
        note += f"\n\nThe spec also uses the code {feed['code']} for {others}. Check the code with Stats Perform before you rely on it.\n"
    return f"### {feed['code']}: {feed['name']}\n\nPaths, after the server URL:\n\n{paths}\n\n{table}{note}"


def _values_section(data):
    rows = []
    for v in data["values"]:
        feed = data["source"]["types"][v["file"]]["feed"].split(" ")[0]
        shared = ", ".join(_code(f) for f in v["sharedWith"])
        rows.append(f"| {feed} | `{v['interface']}.{v['field']}` | {', '.join(_code(x) for x in v['values'])} | {shared} |")
    return "| Feed | Field | Values seen | Same list as |\n|---|---|---|---|\n" + "\n".join(rows)


def page(data):
    src = data["source"]
    feeds = sorted(data["feeds"], key=_sort_key)
    names = {}
    for feed in feeds:
        names.setdefault(feed["code"], []).append(feed["name"])
    duplicates = {code: n for code, n in names.items() if len(n) > 1}
    globals_ = {}
    for feed in feeds:
        for p in feed["params"]:
            if p["name"] in GLOBAL_PARAMS:
                globals_.setdefault(p["name"], p)
    global_rows = "\n".join(_param_row(globals_[name]) for name in GLOBAL_PARAMS if name in globals_)
    sections = []
    for prefix, title in GROUPS:
        group = [f for f in feeds if _group(f["code"]) == prefix]
        if group:
            sections.append(f"## {title}\n\n" + "\n\n".join(_feed_section(f, duplicates) for f in group))
    client = "\n".join(f"- `{re.sub(r'\$\{(\w+)\}', r'{\1}', p)}`" for p in data["clientPaths"])
    spec_roots = {path.split("/")[1] for feed in feeds for path in feed["paths"]}
    differ = sorted({p.split("/")[2] for p in data["clientPaths"] if p.split("/")[2] not in spec_roots})
    differ_text = ", ".join(_code("/soccerdata/" + d + "/...") for d in differ)
    auth = data["auth"]
    return f"""---
source_type: curated
source_url: {src['swagger']}
upstream_version: {src['commit'][:12]}
crawled_at: null
---

# Opta SDAPI soccer endpoints and parameters

Every soccer endpoint in the OpenAPI spec that Reuters Graphics ships in its
[sportlich]({src['swagger']}) client for the Stats Perform SDAPI (MIT licence,
commit `{src['commit'][:12]}`, last changed June 2024), with its feed code, paths and
query parameters. Generated by `scripts/gen_opta_sportlich.py`; do not edit by hand.

The repository does not say where the spec came from. It names the server
{', '.join(_code(s) for s in data['servers'])}, and its feed codes and names match
the ones Stats Perform uses. The spec is from 2024 and may lack newer feeds and
parameters. Its response schemas follow Java class names (`goals`, `cards`,
`getxCoord`, an extra `empty` field) rather than the JSON the API sends, so this
page lists no response fields from it. For fields, use the feed pages, or the
values below, which come from real responses. The feed index is
`feeds-index.md`; authentication is in `api-access.md`.

## Global parameters

The spec lists these for almost every endpoint; a feed section says which ones
the spec leaves out for that feed. `outletAuthKey` is the outlet authentication
key in the path.

| Parameter | In | Description | Notes |
|---|---|---|---|
{global_rows}

{chr(10).join(s + chr(10) for s in sections)}
## Request paths the client sends

sportlich's own client ([`soccer.ts`]({src['client']})) adds `_rt=b` (B2B mode) and
`_fmt=json` to every request. `<auth>` is the outlet authentication key. These
path roots are not in the spec: {differ_text}. The spec has
`/nlg_match_recap/...` and one `/seasonandtournamentsimulations/...` path
instead.

{client}

## Values seen in real responses

quicktype generated sportlich's response types from real responses for Euro
2020, the 2022 World Cup and Euro 2024, and recorded every value it saw for these
fields. The lists show what those matches contained, not every value the API
can send. Where quicktype gave several fields one shared type, the list holds
the values seen in any of them ("Same list as"), so a value may not occur in
the field of that row. Field paths use the type names in the source files ({', '.join(f"[`{name}.ts`]({t['url']})" for name, t in src['types'].items())}).

{_values_section(data)}

## OAuth token request

From sportlich's [`auth.ts`]({src['auth']}). This is working client code, not
Stats Perform's documentation.

1. Compute the {auth['hash'].upper().replace('SHA', 'SHA-')} hex digest of `{auth['hashInput']}`, where
   `timestamp` is the current time in milliseconds.
2. `{auth['method']} https://api.performfeeds.com{auth['tokenUrl']}` with the form body
   `grant_type={auth['grantType']}&scope={auth['scope']}` and the headers
   `Authorization: {auth['basicHeader']}` and `Timestamp: {{timestamp}}`.
3. Send each feed request with `Authorization: {auth['requestHeader']}`, using
   `access_token` from the token response.
"""


def main():
    if "--check" in sys.argv[1:]:
        expected = page(json.loads(DATA.read_text(encoding="utf-8")))
        if PAGE.read_text(encoding="utf-8") != expected:
            raise SystemExit(f"{PAGE.relative_to(ROOT)} is out of date; run python3 scripts/gen_opta_sportlich.py")
        print(f"{PAGE.relative_to(ROOT)} matches {DATA.relative_to(ROOT)}")
        return
    data = fetch()
    DATA.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    PAGE.write_text(page(data), encoding="utf-8")
    print(f"wrote {DATA.relative_to(ROOT)} ({len(data['feeds'])} feeds) and {PAGE.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
