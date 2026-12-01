#!/usr/bin/env python3
"""Record dated Fantasy Premier League API response structure. FPL publishes no API reference.

Run manually: python3 scripts/observe_fpl.py [--cache DIR]

The source of truth is the public endpoints themselves, requested without a login.
Each observation keeps the request URL, the HTTP status and every JSON field path
with the types seen at that path. It keeps no values, with one exception: a few
game-wide enums and checks (positions, chip names, availability letters and their
chance-of-playing values, ID consistency checks) that the docs cite. Manager names,
team names, league names and other values that belong to a person are never written.

--cache DIR keeps raw responses in DIR (outside the repository) and reads them back
on the next run, so working on the docs does not repeat requests. Never commit it.

Standard library only. No keys, cookies or credentials. CI reads the saved file offline.
"""

import argparse
import collections
import datetime as dt
import json
from pathlib import Path
import time
import urllib.error
import urllib.request

BASE = "https://fantasy.premierleague.com/api"
OUTPUT = Path(__file__).resolve().parents[1] / "data" / "fpl-observations.json"
HEADERS = {
    "Accept": "application/json",
    "User-Agent": "football-docs-fpl-observer/1.0 (+https://github.com/withqwerty/football-docs)",
}
# Seconds between requests. FPL publishes no rate limit, so stay well clear of one.
PAUSE = 1.5
# Public sample IDs used only to observe response shape. Entry 1 is the first entry
# ever registered; classic league 314 is the game's Overall league.
SAMPLE_ENTRY = 1
SAMPLE_LEAGUE = 314


def json_type(value):
    if value is None:
        return "null"
    if isinstance(value, bool):
        return "boolean"
    if isinstance(value, dict):
        return "object"
    if isinstance(value, list):
        return "array"
    if isinstance(value, str):
        return "string"
    return "number"


def field_types(value):
    """{path: sorted types}, unioned across array elements; no scalar content is kept."""
    found = {}

    def walk(node, path):
        if path:
            found.setdefault(path, set()).add(json_type(node))
        if isinstance(node, dict):
            for key, child in node.items():
                walk(child, f"{path}.{key}" if path else key)
        elif isinstance(node, list):
            for child in node:
                walk(child, f"{path}[]")

    walk(value, "")
    return {path: sorted(types) for path, types in sorted(found.items())}


def get(url, cache, name):
    """(status, payload or None). HTTP errors come back as a status, not an exception."""
    cached = cache / f"{name}.json" if cache else None
    if cached and cached.exists():
        record = json.loads(cached.read_text(encoding="utf-8"))
        return record["status"], record["payload"]
    time.sleep(PAUSE)
    request = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            status, payload = response.status, json.load(response)
    except urllib.error.HTTPError as error:
        body = error.read()
        try:
            payload = json.loads(body)
        except ValueError:
            payload = None
        status = error.code
    if cached:
        cached.write_text(json.dumps({"status": status, "payload": payload}), encoding="utf-8")
    return status, payload


def bootstrap_facts(payload):
    elements = payload["elements"]
    teams = payload["teams"]
    team_codes = {team["id"]: team["code"] for team in teams}
    by_status = collections.defaultdict(list)
    for element in elements:
        by_status[element["status"]].append(element)
    names = [team["name"] for team in teams]
    current = [event["id"] for event in payload["events"] if event["is_current"]]
    return {
        "element_types": [
            {key: et[key] for key in ("id", "singular_name", "singular_name_short", "plural_name",
                                      "squad_select", "squad_min_play", "squad_max_play")}
            for et in payload["element_types"]
        ],
        "chips": [
            {key: chip[key] for key in ("id", "name", "number", "start_event", "stop_event", "chip_type")}
            for chip in payload["chips"]
        ],
        "element_stats": [stat["name"] for stat in payload["element_stats"]],
        "game_settings": {key: payload["game_settings"][key] for key in (
            "squad_squadsize", "squad_squadplay", "squad_team_limit", "squad_total_spend",
            "ui_currency_multiplier", "timezone")},
        "phase_count": len(payload["phases"]),
        "event_count": len(payload["events"]),
        "current_event": current[0] if current else None,
        "team_count": len(teams),
        "element_count": len(elements),
        "element_id_range": [min(e["id"] for e in elements), max(e["id"] for e in elements)],
        "status_counts": {s: len(group) for s, group in sorted(by_status.items())},
        # Values of chance_of_playing_next_round seen for each status letter (null included).
        "status_chance_next_round": {
            s: sorted({e["chance_of_playing_next_round"] for e in group}, key=lambda v: (v is not None, v))
            for s, group in sorted(by_status.items())
        },
        "status_can_select": {s: sorted({e["can_select"] for e in group}) for s, group in sorted(by_status.items())},
        "status_has_news": {s: sorted({bool(e["news"]) for e in group}) for s, group in sorted(by_status.items())},
        "checks": {
            "team_ids_follow_name_order": names == sorted(names),
            "element_team_code_matches_team": all(team_codes[e["team"]] == e["team_code"] for e in elements),
            "opta_code_is_p_plus_code": all(e["opta_code"] == f"p{e['code']}" for e in elements),
            "photo_is_code_jpg": all(e["photo"] == f"{e['code']}.jpg" for e in elements),
            "codes_unique": len({e["code"] for e in elements}) == len(elements),
        },
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--cache", type=Path, help="Directory for raw responses (outside the repository).")
    args = parser.parse_args()
    if args.cache:
        args.cache.mkdir(parents=True, exist_ok=True)
    observations = []

    def observe(name, family, endpoint, url, facts=None):
        status, payload = get(url, args.cache, name)
        record = {
            "name": name,
            "family": family,
            "endpoint": endpoint,
            "url": url,
            "observed_at": dt.datetime.now(dt.timezone.utc).isoformat(),
            "http_status": status,
            "top_level_type": json_type(payload),
            "top_level_fields": sorted(payload) if isinstance(payload, dict) else [],
            "fields": field_types(payload) if payload is not None else {},
        }
        if status == 200 and facts:
            record["facts"] = facts(payload)
        observations.append(record)
        print(f"{name}: HTTP {status}, {len(record['fields'])} field paths")
        if status != 200 and family != "login-required":
            raise SystemExit(f"{name}: HTTP {status} from {url}; nothing written")
        return payload

    bootstrap = observe("bootstrap-static", "bootstrap", "/api/bootstrap-static/",
                        f"{BASE}/bootstrap-static/", bootstrap_facts)
    gw = bootstrap_facts(bootstrap)["current_event"]
    if gw is None:
        raise SystemExit("No current gameweek (pre-season); run again once gameweek 1 has started")
    sample = bootstrap["elements"][0]

    observe("fixtures", "fixtures", "/api/fixtures/", f"{BASE}/fixtures/", lambda p: {
        "fixture_count": len(p),
        "fixtures_per_event": {str(k): v for k, v in sorted(
            collections.Counter(f["event"] for f in p).items(), key=lambda kv: (kv[0] is None, kv[0] or 0))},
        "stat_identifiers": sorted({s["identifier"] for f in p for s in f["stats"]}),
    })
    observe(f"fixtures-event-{gw}", "fixtures", "/api/fixtures/", f"{BASE}/fixtures/?event={gw}", lambda p: {
        "fixture_count": len(p),
        "events": sorted({f["event"] for f in p}),
    })
    observe("fixtures-future", "fixtures", "/api/fixtures/", f"{BASE}/fixtures/?future=1", lambda p: {
        "fixture_count": len(p),
        "finished_values": sorted({f["finished"] for f in p}),
    })
    observe("element-summary", "element-summary", "/api/element-summary/{element_id}/",
            f"{BASE}/element-summary/{sample['id']}/", lambda p: {
                "history_past_element_code_is_code": all(
                    h["element_code"] == sample["code"] for h in p["history_past"]),
                "history_past_seasons": len(p["history_past"]),
                "history_round_is_event": all(1 <= h["round"] <= 38 for h in p["history"]),
            })
    observe(f"event-{gw}-live", "event-live", "/api/event/{event_id}/live/", f"{BASE}/event/{gw}/live/",
            lambda p: {
                "element_count": len(p["elements"]),
                "explain_identifiers": sorted({
                    s["identifier"] for e in p["elements"] for x in e["explain"] for s in x["stats"]}),
            })
    observe("event-status", "event-status", "/api/event-status/", f"{BASE}/event-status/", lambda p: {
        "points_values": sorted({s["points"] for s in p["status"]}),
        "leagues_values": [p["leagues"]],
    })
    observe(f"dream-team-{gw}", "dream-team", "/api/dream-team/{event_id}/", f"{BASE}/dream-team/{gw}/",
            lambda p: {"team_size": len(p["team"]), "positions": sorted({t["position"] for t in p["team"]})})
    observe("set-piece-notes", "set-piece-notes", "/api/team/set-piece-notes/",
            f"{BASE}/team/set-piece-notes/", lambda p: {"team_count": len(p["teams"])})
    observe("regions", "regions", "/api/regions/", f"{BASE}/regions/", lambda p: {"region_count": len(p)})
    observe("entry", "entry", "/api/entry/{entry_id}/", f"{BASE}/entry/{SAMPLE_ENTRY}/")
    observe("entry-history", "entry", "/api/entry/{entry_id}/history/", f"{BASE}/entry/{SAMPLE_ENTRY}/history/",
            lambda p: {"chip_names": sorted({c["name"] for c in p["chips"]})})
    observe(f"entry-picks-{gw}", "entry", "/api/entry/{entry_id}/event/{event_id}/picks/",
            f"{BASE}/entry/{SAMPLE_ENTRY}/event/{gw}/picks/", lambda p: {
                "pick_count": len(p["picks"]),
                "positions": sorted({x["position"] for x in p["picks"]}),
                "multipliers": sorted({x["multiplier"] for x in p["picks"]}),
                "captain_multipliers": sorted({x["multiplier"] for x in p["picks"] if x["is_captain"]}),
                "starter_multipliers": sorted({x["multiplier"] for x in p["picks"]
                                               if x["position"] <= 11 and not x["is_captain"]}),
                "bench_multipliers": sorted({x["multiplier"] for x in p["picks"] if x["position"] > 11}),
            })
    observe("entry-transfers", "entry", "/api/entry/{entry_id}/transfers/",
            f"{BASE}/entry/{SAMPLE_ENTRY}/transfers/")
    for page in (1, 2):
        observe(f"league-classic-page-{page}", "league", "/api/leagues-classic/{league_id}/standings/",
                f"{BASE}/leagues-classic/{SAMPLE_LEAGUE}/standings/?page_standings={page}", lambda p: {
                    "page": p["standings"]["page"],
                    "has_next": p["standings"]["has_next"],
                    "result_count": len(p["standings"]["results"]),
                    "rank_range": [min(r["rank"] for r in p["standings"]["results"]),
                                   max(r["rank"] for r in p["standings"]["results"])],
                    "league_type": p["league"]["league_type"],
                    "scoring": p["league"]["scoring"],
                    "code_privacy": p["league"]["code_privacy"],
                })
    observe("most-valuable-teams", "stats", "/api/stats/most-valuable-teams/",
            f"{BASE}/stats/most-valuable-teams/", lambda p: {"row_count": len(p)})
    observe("best-classic-private-leagues", "stats", "/api/stats/best-classic-private-leagues/",
            f"{BASE}/stats/best-classic-private-leagues/", lambda p: {"row_count": len(p)})
    # Without a login these answer with no team data: my-team refuses, me returns an empty player.
    observe("my-team", "login-required", "/api/my-team/{entry_id}/", f"{BASE}/my-team/{SAMPLE_ENTRY}/")
    observe("me", "login-required", "/api/me/", f"{BASE}/me/")

    # A failed request raises before replacing the previous complete snapshot.
    result = {
        "provider": "fantasy-premier-league",
        "kind": "public-endpoint-observations",
        "scope": "Dated response structure only; FPL publishes no schema and no stability guarantee.",
        "observations": observations,
    }
    OUTPUT.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(f"Wrote {len(observations)} observations to {OUTPUT.name}")


if __name__ == "__main__":
    main()
