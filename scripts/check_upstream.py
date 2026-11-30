#!/usr/bin/env python3
"""Check every provider's upstream for changes the docs may need. Run by hand, never in CI.

  pnpm check:upstream          # or: python3 scripts/check_upstream.py

One report from the checks that otherwise live in separate places:

1. Package versions. Each registry entry with a `package` is compared with the
   latest release on PyPI or npm, or, for a GitHub repository, with its latest
   release or last commit. The pin is the one scripts/gen_all_truth.sh installs,
   since that is the version the truth files describe; failing that, the entry's
   `version` when it is a version number (some describe an API, not a package).
2. Spec snapshots. Every file listed in specs/README.md is fetched again from its
   public URL and compared with the copy in specs/, byte for byte unless
   `comparable` says otherwise. Reep's snapshots are left to check_reep_live.py,
   which knows how its release stamps work.
3. Derived truth. BeSoccer (a Postman collection) and Driblab (a Notion page)
   publish no spec to mirror, so their truth files are regenerated from the
   public source and compared with the committed ones, ignoring the `source`
   block. The committed files are restored afterwards, byte for byte.
   SkillCorner's dynamic-events truth is pinned to an open-data commit, so the
   check reports a newer commit on SkillCorner/opendata and a spec PDF link that
   no longer answers.
4. StatsBomb specs. Hudl publishes each commercial spec PDF as a Google Drive
   file linked from https://support.hudl.com/s/article/data-specifications, and
   a new version is a new Drive file ID. The article is a Salesforce Experience
   Cloud page that renders in the browser, so the check asks the site's Aura
   endpoint (/s/sfsites/aura) for the article body, as the page itself does,
   and reports links added, removed or relabelled against the pins in
   data/statsbomb-upstream-pins.json. Each pinned PDF is also downloaded and
   compared by sha256, which catches an edit in place under the same ID. The
   live-data guide pages are compared by a hash of their visible text. Refresh
   the pins with `python3 scripts/check_upstream.py --pin-statsbomb`, and run
   this part alone with `--only-statsbomb`.
5. Live checks. scripts/check_free_sources_live.py and scripts/check_reep_live.py.

A finding is a list of things to review, not an error in itself: bump the pin,
refresh the snapshot or fix the doc, then run the tests.

Exit status: 1 if anything needs review, 0 if everything is current.
Standard library only. No keys are used.
"""

import hashlib
import html.parser
import json
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HEADERS = {"User-Agent": "football-docs-upstream-check/1.0 (+https://github.com/withqwerty/football-docs)"}


def fetch(url):
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def latest_release(package):
    kind = package.get("type")
    name = package.get("name") or package.get("repo")
    if kind == "pypi":
        return json.loads(fetch(f"https://pypi.org/pypi/{name}/json"))["info"]["version"]
    if kind == "npm":
        return json.loads(fetch(f"https://registry.npmjs.org/{name}/latest"))["version"]
    if kind in ("github", "github_release"):
        try:
            return json.loads(fetch(f"https://api.github.com/repos/{name}/releases/latest"))["tag_name"]
        except urllib.error.HTTPError as error:
            if error.code != 404:
                raise
            commit = json.loads(fetch(f"https://api.github.com/repos/{name}/commits?per_page=1"))[0]
            return f"no releases; last commit {commit['commit']['committer']['date'][:10]}"
    return None


def truth_pins():
    """The exact versions scripts/gen_all_truth.sh installs, by package name."""
    script = (ROOT / "scripts" / "gen_all_truth.sh").read_text(encoding="utf-8")
    return dict(re.findall(r'^\s*"([A-Za-z0-9_.-]+)==([^"]+)"', script, re.M))


def check_packages():
    providers = json.loads((ROOT / "providers.json").read_text(encoding="utf-8"))["providers"]
    pins = truth_pins()
    findings = []
    print("Package versions")
    for name, entry in providers.items():
        package = entry.get("package")
        if not package:
            continue
        pinned = pins.get(package.get("name") or "")
        if pinned is None and re.fullmatch(r"v?\d+(\.\d+)*", str(entry.get("version") or "")):
            pinned = entry["version"]
        try:
            latest = latest_release(package)
        except Exception as error:  # noqa: BLE001 - report and carry on
            print(f"  ??? {name}: could not check ({error})")
            findings.append(f"{name}: package check failed ({error})")
            continue
        if latest is None:
            print(f"  ??? {name}: unknown package type {package.get('type')!r}")
            continue
        comparable = package.get("type") in ("pypi", "npm") and pinned
        current = not comparable or latest.lstrip("v") == str(pinned).lstrip("v")
        print(f"  {'ok ' if current else 'NEW'} {name}: pinned {pinned}, latest {latest}")
        if not current:
            findings.append(f"{name}: {pinned} -> {latest} (bump providers.json and scripts/gen_all_truth.sh)")
    return findings


def _without_operation_ids(node):
    if isinstance(node, dict):
        return {k: _without_operation_ids(v) for k, v in node.items() if k != "operationId"}
    if isinstance(node, list):
        return [_without_operation_ids(v) for v in node]
    return node


def _collapse_statsports_prefix(spec):
    # Each request to the STATSports Swagger endpoint can add another leading
    # /thirdpartyapi segment to every path key; the path itself does not change.
    paths = spec.get("paths") or {}
    spec["paths"] = {re.sub(r"^(?:/thirdpartyapi)+", "", p): item for p, item in paths.items()}
    return spec


def _extract_hawkin(page_bytes):
    with tempfile.NamedTemporaryFile(suffix=".html") as page:
        page.write(page_bytes)
        page.flush()
        result = subprocess.run(
            ["node", str(ROOT / "scripts" / "extract_hawkin_openapi.mjs"), page.name],
            capture_output=True, check=True,
        )
    return result.stdout


def comparable(path, local_bytes, remote_bytes):
    """Both sides of a snapshot comparison, made stable where the publisher's output is not.

    Most specs are compared byte for byte. Three are not stable or not a file:
    VALD regenerates every operationId as a random GUID on each request, the
    STATSports server varies the path prefix, and Hawkin publishes its spec
    inline in an HTML page (see specs/README.md).
    """
    if path == "hawkin-dynamics/openapi.json":
        remote_bytes = _extract_hawkin(remote_bytes)
    if path.startswith("vald/"):
        return (_without_operation_ids(json.loads(local_bytes)),
                _without_operation_ids(json.loads(remote_bytes)))
    if path.startswith("statsports/"):
        return (_collapse_statsports_prefix(json.loads(local_bytes)),
                _collapse_statsports_prefix(json.loads(remote_bytes)))
    if path == "hawkin-dynamics/openapi.json":
        return json.loads(local_bytes), json.loads(remote_bytes)
    if path.endswith(".txt"):
        # Served with CRLF line ends; the repository stores text with LF.
        return local_bytes.replace(b"\r\n", b"\n"), remote_bytes.replace(b"\r\n", b"\n")
    return local_bytes, remote_bytes


def check_specs():
    table = (ROOT / "specs" / "README.md").read_text(encoding="utf-8")
    findings = []
    print("\nSpec snapshots")
    for path, url in re.findall(r"^\| `([^`]+)` \| (https?://\S+)", table, re.M):
        if path.startswith("reep/"):
            continue
        local = ROOT / "specs" / path
        try:
            remote = fetch(url)
        except Exception as error:  # noqa: BLE001
            print(f"  ??? {path}: could not fetch ({error})")
            findings.append(f"specs/{path}: fetch failed ({error})")
            continue
        try:
            if local.exists():
                local_side, remote_side = comparable(path, local.read_bytes(), remote)
                same = local_side == remote_side
            else:
                same = False
        except Exception as error:  # noqa: BLE001 - a page that no longer parses is a finding
            print(f"  ??? {path}: could not compare ({error})")
            findings.append(f"specs/{path}: comparison failed ({error})")
            continue
        print(f"  {'ok ' if same else 'NEW'} {path}")
        if not same:
            findings.append(f"specs/{path}: upstream changed (refresh it, then pnpm openapi:truth)")
    return findings


BESOCCER_COLLECTION = "https://documenter.gw.postman.com/api/collections/6414020/2s93JwM1t4"
DRIBLAB_PAGE = "https://driblab.notion.site/Driblab-API-1-0-Guide-EN-65ce257f83b5451fb79896b01d41aede"


def compare_regenerated(label, truth_file, command):
    """Run a truth generator, compare its output with the committed file, restore it."""
    path = ROOT / "data" / "provider-truth" / truth_file
    committed = path.read_bytes()
    try:
        result = subprocess.run(command, capture_output=True, text=True, cwd=ROOT)
        if result.returncode != 0:
            detail = (result.stderr or result.stdout).strip().splitlines()[-1:]
            print(f"  ??? {label}: generator failed ({' '.join(detail)})")
            return [f"{label}: truth generator failed, check the source layout"]
        fresh = json.loads(path.read_text(encoding="utf-8"))
    finally:
        path.write_bytes(committed)
    old = json.loads(committed)
    changed = sorted(k for k in set(old) | set(fresh) if k != "source" and old.get(k) != fresh.get(k))
    print(f"  {'NEW' if changed else 'ok '} {label}" + (f": {', '.join(changed)} changed" if changed else ""))
    if changed:
        return [f"{label}: {', '.join(changed)} changed upstream (regenerate {truth_file}, then fix the docs)"]
    return []


def check_derived_truth():
    print("\nDerived truth")
    findings = []
    with tempfile.TemporaryDirectory() as tmp:
        collection = Path(tmp) / "besoccer.json"
        try:
            collection.write_bytes(fetch(BESOCCER_COLLECTION))
        except Exception as error:  # noqa: BLE001
            print(f"  ??? besoccer: could not fetch the collection ({error})")
            findings.append(f"besoccer: collection fetch failed ({error})")
        else:
            findings += compare_regenerated(
                "besoccer",
                "besoccer.postman.json",
                [sys.executable, "scripts/gen_postman_truth.py", str(collection), "--provider", "besoccer",
                 "--dispatch-param", "req", "--group-prefix", "EN"],
            )
    findings += compare_regenerated(
        "driblab",
        "driblab.notion.json",
        [sys.executable, "scripts/gen_notion_truth.py", DRIBLAB_PAGE, "--provider", "driblab"],
    )
    findings += check_skillcorner_open_data()
    return findings


SKILLCORNER_TRUTH = ROOT / "data" / "skillcorner-open-data-truth.json"
# The spec PDF's URL and hash are pinned in the script that builds docs/skillcorner/dynamic-events.md.
SKILLCORNER_SPEC_SCRIPT = ROOT / "src" / "skillcorner-spec.ts"


def check_skillcorner_open_data():
    pinned = json.loads(SKILLCORNER_TRUTH.read_text(encoding="utf-8"))["source"]["commit"]
    findings = []
    try:
        commits = fetch("https://api.github.com/repos/SkillCorner/opendata/commits?path=data/matches&per_page=1")
        latest = json.loads(commits)[0]["sha"]
    except Exception as error:  # noqa: BLE001
        print(f"  ??? skillcorner open data: could not check ({error})")
        findings.append(f"skillcorner open data: commit check failed ({error})")
    else:
        same = latest == pinned
        note = "" if same else f": {latest[:7]} after pin {pinned[:7]}"
        print(f"  {'ok ' if same else 'NEW'} skillcorner open data{note}")
        if not same:
            findings.append(
                f"skillcorner open data: new commit {latest[:7]} (set DEFAULT_COMMIT in"
                " scripts/gen_skillcorner_open_data_truth.py, run pnpm skillcorner:truth, then fix the docs)"
            )
    script = SKILLCORNER_SPEC_SCRIPT.read_text(encoding="utf-8")
    spec_url = re.search(r'SPEC_URL =\s*"([^"]+)"', script)[1]
    pinned_pdf = re.search(r'SPEC_SHA256 = "([0-9a-f]{64})"', script)[1]
    try:
        pdf = fetch(spec_url)
    except Exception as error:  # noqa: BLE001
        print(f"  ??? skillcorner dynamic-events spec: could not fetch ({error})")
        findings.append(f"skillcorner dynamic-events spec: fetch failed ({error}; find its new URL)")
    else:
        same = hashlib.sha256(pdf).hexdigest() == pinned_pdf
        print(f"  {'ok ' if same else 'NEW'} skillcorner dynamic-events spec")
        if not pdf.startswith(b"%PDF-"):
            findings.append("skillcorner dynamic-events spec: the PDF link no longer serves a PDF (find its new URL)")
        elif not same:
            findings.append(
                "skillcorner dynamic-events spec: the PDF changed (read it, update src/skillcorner-spec.ts,"
                " then run pnpm skillcorner:spec)"
            )
    return findings


STATSBOMB_PINS = ROOT / "data" / "statsbomb-upstream-pins.json"
HUDL_SITE = "https://support.hudl.com"
DRIVE_DOWNLOAD = "https://drive.google.com/uc?export=download&id={}"
# The Experience Cloud controller the article page calls to turn its URL name into a record ID.
ARTICLE_VERSION_ACTION = (
    "serviceComponent://ui.comm.runtime.components.aura.components.siteforce.recordservicecomponent."
    "RecordServiceComponentController/ACTION$getArticleVersionId"
)
RECORD_FIELDS_ACTION = "aura://RecordUiController/ACTION$getRecordWithFields"


def _aura(page_html, page_path, descriptor, params):
    """One guest Aura action, with the framework context taken from the article's own page."""
    fwuid = re.search(r"%22fwuid%22%3A%22([^%]+)%22", page_html)[1]
    loaded = json.loads(urllib.parse.unquote(re.search(r"%22loaded%22%3A(%7B.*?%7D)%2C", page_html)[1]))
    message = {"actions": [{"id": "1;a", "descriptor": descriptor, "callingDescriptor": "UNKNOWN", "params": params}]}
    context = {"mode": "PROD", "fwuid": fwuid, "app": "siteforce:communityApp", "loaded": loaded,
               "dn": [], "globals": {}, "uad": False}
    body = urllib.parse.urlencode({"message": json.dumps(message), "aura.context": json.dumps(context),
                                   "aura.pageURI": page_path, "aura.token": "null"}).encode()
    request = urllib.request.Request(
        f"{HUDL_SITE}/s/sfsites/aura?r=1", data=body,
        headers={**HEADERS, "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"},
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        payload = json.loads(response.read().decode("utf-8").removeprefix("while(1);").strip())
    action = payload["actions"][0]
    if action["state"] != "SUCCESS":
        raise RuntimeError(f"Aura action {descriptor.rsplit('$', 1)[-1]} returned {action['state']}: {action['error']}")
    return action["returnValue"]


def hudl_article_links(url_name):
    """{drive_id: link label} from the Hudl article body."""
    page_path = f"/s/article/{url_name}"
    page = fetch(HUDL_SITE + page_path).decode("utf-8")
    version_id = _aura(page, page_path, ARTICLE_VERSION_ACTION, {"urlName": url_name, "language": "en_US"})
    record = _aura(page, page_path, RECORD_FIELDS_ACTION,
                   {"recordId": version_id, "fields": ["Knowledge__kav.Content__c"]})
    body = record["fields"]["Content__c"]["value"]
    links = {}
    for href, label in re.findall(r'<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', body, re.S):
        match = re.search(r"drive\.google\.com/file/d/([A-Za-z0-9_-]+)", href)
        if match:
            links[match[1]] = re.sub(r"<[^>]+>|\s+", " ", label).strip()
    return links


class _VisibleText(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts, self._skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self._skip += 1

    def handle_endtag(self, tag):
        if tag in ("script", "style") and self._skip:
            self._skip -= 1

    def handle_data(self, data):
        if not self._skip:
            self.parts.append(data)


def visible_text_sha256(page_bytes):
    """Hash of a page's visible text, whitespace collapsed, so markup and build stamps do not count."""
    parser = _VisibleText()
    parser.feed(page_bytes.decode("utf-8", errors="replace"))
    return hashlib.sha256(" ".join(" ".join(parser.parts).split()).encode("utf-8")).hexdigest()


def statsbomb_current(pins):
    """What is served now: article links, each pinned PDF's hash, each guide page's text hash."""
    current = {"links": None, "links_error": None, "pdfs": {}, "pages": {}}
    try:
        current["links"] = hudl_article_links(pins["article"]["url_name"])
    except Exception as error:  # noqa: BLE001
        current["links_error"] = error
    for spec in pins["specs"]:
        try:
            pdf = fetch(DRIVE_DOWNLOAD.format(spec["drive_id"]))
            current["pdfs"][spec["drive_id"]] = (
                hashlib.sha256(pdf).hexdigest() if pdf.startswith(b"%PDF-") else "not a PDF"
            )
        except Exception as error:  # noqa: BLE001
            current["pdfs"][spec["drive_id"]] = f"fetch failed ({error})"
    for page in pins["guide_pages"]:
        try:
            current["pages"][page["url"]] = visible_text_sha256(fetch(page["url"]))
        except Exception as error:  # noqa: BLE001
            current["pages"][page["url"]] = f"fetch failed ({error})"
    return current


def check_statsbomb_specs():
    print("\nStatsBomb specs")
    pins = json.loads(STATSBOMB_PINS.read_text(encoding="utf-8"))
    article = pins["article"]["url"]
    current = statsbomb_current(pins)
    findings = []

    pinned_links = {spec["drive_id"]: spec for spec in pins["specs"]}
    if current["links"] is None:
        print(f"  ??? hudl data specifications article: could not read its links ({current['links_error']})")
        findings.append(
            f"statsbomb: could not read the link list of {article} ({current['links_error']}). A new spec"
            " version arrives as a new Drive link there, so open the article by hand and compare it with"
            " data/statsbomb-upstream-pins.json"
        )
    else:
        live = current["links"]
        added = sorted(set(live) - set(pinned_links))
        removed = sorted(set(pinned_links) - set(live))
        relabelled = sorted(i for i in set(live) & set(pinned_links) if live[i] != pinned_links[i]["label"])
        same = not (added or removed or relabelled)
        print(f"  {'ok ' if same else 'NEW'} hudl data specifications article: {len(live)} spec links")
        for drive_id in added:
            findings.append(
                f"statsbomb: new spec link \"{live[drive_id]}\" (https://drive.google.com/file/d/{drive_id}/view)"
                f" on {article}: read it, update docs/statsbomb, then pin it"
            )
        for drive_id in removed:
            spec = pinned_links[drive_id]
            findings.append(
                f"statsbomb: {spec['title']} v{spec['version']} (\"{spec['label']}\", {drive_id}) is no longer"
                f" linked from {article}: find what replaced it ({spec['doc']})"
            )
        for drive_id in relabelled:
            findings.append(
                f"statsbomb: link {drive_id} on {article} is now \"{live[drive_id]}\", was"
                f" \"{pinned_links[drive_id]['label']}\""
            )

    for spec in pins["specs"]:
        served = current["pdfs"][spec["drive_id"]]
        same = served == spec["sha256"]
        print(f"  {'ok ' if same else 'NEW'} {spec['title']} v{spec['version']} ({spec['label']})")
        if same:
            continue
        if len(served) != 64:
            findings.append(f"statsbomb: {spec['title']} v{spec['version']} ({spec['drive_id']}): {served}")
        else:
            findings.append(
                f"statsbomb: {spec['title']} v{spec['version']} PDF changed in place ({spec['drive_id']}):"
                f" read it, update {spec['doc']}, then run --pin-statsbomb"
            )

    for page in pins["guide_pages"]:
        served = current["pages"][page["url"]]
        same = served == page["sha256"]
        print(f"  {'ok ' if same else 'NEW'} live data guide: {page['url']}")
        if not same:
            detail = served if len(served) != 64 else "the page text changed"
            findings.append(f"statsbomb live data guide {page['url']}: {detail} (check {page['doc']})")
    return findings


def pin_statsbomb():
    """Rewrite every sha256 in the pins file from what is served now. Labels and versions stay hand-edited."""
    pins = json.loads(STATSBOMB_PINS.read_text(encoding="utf-8"))
    current = statsbomb_current(pins)
    if current["links"] is not None:
        unpinned = sorted(set(current["links"]) - {spec["drive_id"] for spec in pins["specs"]})
        for drive_id in unpinned:
            print(f"not pinned yet (add it to 'specs' by hand): {current['links'][drive_id]} {drive_id}")
    for spec in pins["specs"]:
        served = current["pdfs"][spec["drive_id"]]
        if len(served) != 64:
            raise SystemExit(f"{spec['title']}: {served}")
        spec["sha256"] = served
    for page in pins["guide_pages"]:
        served = current["pages"][page["url"]]
        if len(served) != 64:
            raise SystemExit(f"{page['url']}: {served}")
        page["sha256"] = served
    STATSBOMB_PINS.write_text(json.dumps(pins, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {STATSBOMB_PINS.relative_to(ROOT)}")
    return 0


def run_live_check(script):
    print(f"\n{script}")
    result = subprocess.run([sys.executable, str(ROOT / "scripts" / script)], capture_output=True, text=True)
    for line in (result.stdout + result.stderr).splitlines():
        print(f"  {line}")
    return [] if result.returncode == 0 else [f"{script} exited {result.returncode}"]


def main():
    if "--pin-statsbomb" in sys.argv[1:]:
        return pin_statsbomb()
    if "--only-statsbomb" in sys.argv[1:]:
        findings = check_statsbomb_specs()
        for line in findings:
            print(f"  - {line}")
        return 1 if findings else 0
    findings = check_packages() + check_specs() + check_derived_truth() + check_statsbomb_specs()
    findings += run_live_check("check_free_sources_live.py")
    findings += run_live_check("check_reep_live.py")
    if findings:
        print("\nTo review:")
        for line in findings:
            print(f"  - {line}")
        return 1
    print("\nEverything upstream matches the docs.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
