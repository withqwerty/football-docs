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
3. Derived truth. BeSoccer (a Postman collection), Driblab (a Notion page) and
   Polar Team Pro (a Slate page rendered from a spec it does not serve) publish no
   spec to mirror, so their truth files are regenerated from the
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
5. Re-crawled docs. Each provider in the `recrawl` list of data/upstream-pins.json
   is crawled again with `src/crawl.ts --out-dir` into a temporary directory, and
   each crawled doc is compared with the committed one, frontmatter ignored (so
   crawled_at does not count). It reports docs whose text changed, docs a crawl
   would add, and docs a crawl no longer writes. docs/ is never written. Only
   providers whose committed docs are exactly what the crawler writes today are
   listed; the file says why the others are not.
6. Source pages. Every source_url in docs/ is watched here, covered by another
   section, or excluded by a rule with its reason, all in data/upstream-pins.json;
   a source in none of these is reported. A watched page is pinned by a sha256 of
   what it serves: the raw bytes of a PDF, canonical JSON, or the visible text of
   an HTML page. A page that renders in the browser and serves an almost empty
   document is listed to check by hand, with its URL. A Hudl support article
   (support.hudl.com/s/article/...) is such a page, so its body is read through
   the Aura endpoint described in 4 and its visible text is hashed. Refresh the
   hashes with `python3 scripts/check_upstream.py --pin` after reading the
   changed pages.
7. Metric card quotes: scripts/check-metric-sources.ts (`pnpm metrics:sources`).
8. Live checks. scripts/check_free_sources_live.py, scripts/check_reep_live.py and
   scripts/check_fpl_live.py (Fantasy Premier League field paths against
   data/fpl-observations.json).
9. Provider manifests. Each provider with a `provider_manifest` in providers.json
   has its /.well-known/football-docs.json fetched and checked against
   schemas/provider-manifest.schema.json (by hand, to stay standard library
   only). It reports a manifest that cannot be fetched or is invalid,
   documentation URLs the manifest lists that are not in the provider's
   `sources` (new), and source URLs the manifest no longer lists (removed).
   See INCLUSION.md, "Provider manifest".

Run some sections alone with `--only`, a comma-separated list of: packages,
specs, derived, statsbomb, recrawl, pages, metrics, free-sources, reep, fpl,
manifests.

A finding is a list of things to review, not an error in itself: bump the pin,
refresh the snapshot or fix the doc, then run the tests.

Exit status: 1 if anything needs review, 0 if everything is current.
Standard library only. No keys are used. Sections 5 and 7 run the repository's
TypeScript through node_modules/.bin/tsx, so run `pnpm install` first.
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
from concurrent.futures import ThreadPoolExecutor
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


def _extract_catapult():
    # The spec is assembled from every reference page llms.txt lists, so the
    # fetched llms.txt alone is not the comparison; the extractor fetches the pages.
    result = subprocess.run(
        ["node", str(ROOT / "scripts" / "extract_catapult_openapi.mjs")],
        capture_output=True, check=True,
    )
    return result.stdout


def _extract_teamworks_ams(_index_bytes):
    # The spec is joined from every reference page the index lists, so the script
    # fetches them itself; the index fetched by check_specs only proves it answers.
    result = subprocess.run(
        ["node", str(ROOT / "scripts" / "extract_teamworks_ams_openapi.mjs")],
        capture_output=True, check=True,
    )
    return result.stdout


def comparable(path, local_bytes, remote_bytes):
    """Both sides of a snapshot comparison, made stable where the publisher's output is not.

    Most specs are compared byte for byte. Five are not stable or not a file:
    VALD regenerates every operationId as a random GUID on each request, the
    STATSports server varies the path prefix, Hawkin publishes its spec inline
    in an HTML page, Teamworks AMS publishes one small spec per reference
    page, and Catapult's is assembled from one block per reference
    page (see specs/README.md).
    """
    if path == "hawkin-dynamics/openapi.json":
        remote_bytes = _extract_hawkin(remote_bytes)
    if path == "teamworks-ams/openapi.json":
        return json.loads(local_bytes), json.loads(_extract_teamworks_ams(remote_bytes))
    if path == "catapult/openapi.json":
        return json.loads(local_bytes), json.loads(_extract_catapult())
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
# Polar renders its TeamPro OpenAPI document into a Slate page and serves no spec file.
POLAR_TEAMPRO_PAGE = "https://www.polar.com/teampro-api/"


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
    findings += compare_regenerated(
        "polar-team-pro",
        "polar-team-pro.openapi.json",
        [sys.executable, "scripts/gen_slate_truth.py", POLAR_TEAMPRO_PAGE, "--provider", "polar-team-pro"],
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


def hudl_article_body(url_name):
    """The HTML body of a Hudl support article, read through the guest Aura endpoint as the page does."""
    page_path = f"/s/article/{url_name}"
    page = fetch(HUDL_SITE + page_path).decode("utf-8")
    version_id = _aura(page, page_path, ARTICLE_VERSION_ACTION, {"urlName": url_name, "language": "en_US"})
    record = _aura(page, page_path, RECORD_FIELDS_ACTION,
                   {"recordId": version_id, "fields": ["Knowledge__kav.Content__c"]})
    return record["fields"]["Content__c"]["value"]


def hudl_article_links(url_name):
    """{drive_id: link label} from the Hudl article body."""
    body = hudl_article_body(url_name)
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


UPSTREAM_PINS = ROOT / "data" / "upstream-pins.json"
DOCS = ROOT / "docs"
TSX = ROOT / "node_modules" / ".bin" / "tsx"
CRAWLED_TYPES = ("crawled", "llms_txt")


def doc_sources():
    """[(doc path relative to the repo, source_url, source_type)] for every doc in docs/."""
    sources = []
    for path in sorted(DOCS.rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        match = re.match(r"---\n(.*?)\n---\n", text, re.S)
        block = match[1] if match else ""
        fields = dict(re.findall(r"^(\w+):[ \t]*(.*?)[ \t]*$", block, re.M))
        url = fields.get("source_url", "").strip("'\"")
        sources.append((str(path.relative_to(ROOT)), url if url.startswith("http") else None,
                        fields.get("source_type") or None))
    return sources


def _body(text):
    """A doc's text without its frontmatter, so crawled_at and archived_url do not count."""
    match = re.match(r"---\n.*?\n---\n", text, re.S)
    return (text[match.end():] if match else text).strip()


def check_recrawl():
    """Re-crawl each provider in the pins file's 'recrawl' list into a temporary directory, compare with docs/."""
    print("\nRe-crawled docs")
    pins = json.loads(UPSTREAM_PINS.read_text(encoding="utf-8"))
    providers = list(pins["recrawl"]["providers"])
    findings = []
    with tempfile.TemporaryDirectory() as tmp:
        runs = {
            name: subprocess.Popen(
                [str(TSX), "src/crawl.ts", "--provider", name, "--out-dir", tmp],
                cwd=ROOT, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
            )
            for name in providers
        }
        for name, run in runs.items():
            log = run.communicate()[0]
            fresh_dir = Path(tmp) / name
            fresh = {p.name: _body(p.read_text(encoding="utf-8")) for p in fresh_dir.glob("*.md")}
            if run.returncode != 0 or not fresh:
                detail = (log.strip().splitlines() or ["no output"])[-1]
                print(f"  ??? {name}: the crawl wrote nothing ({detail})")
                findings.append(f"{name}: re-crawl failed or wrote nothing ({detail}); run pnpm crawl -- --provider"
                                f" {name} --out-dir /tmp/x by hand")
                continue
            committed = {}
            for path in (DOCS / name).glob("*.md"):
                text = path.read_text(encoding="utf-8")
                if re.search(r"^source_type:[ \t]*(crawled|llms_txt)[ \t]*$", text[:2000], re.M):
                    committed[path.name] = _body(text)
            changed = sorted(n for n in committed.keys() & fresh.keys() if committed[n] != fresh[n])
            added = sorted(fresh.keys() - committed.keys())
            gone = sorted(committed.keys() - fresh.keys())
            same = not (changed or added or gone)
            counts = f"{len(committed)} docs" + ("" if same else
                                                 f": {len(changed)} changed, {len(added)} new, {len(gone)} gone")
            print(f"  {'ok ' if same else 'NEW'} {name}: {counts}")
            for label, names in (("changed upstream", changed), ("a crawl would add", added),
                                 ("no longer produced by a crawl", gone)):
                if names:
                    shown = ", ".join(names[:12]) + (f" and {len(names) - 12} more" if len(names) > 12 else "")
                    print(f"        {label}: {shown}")
                    findings.append(f"{name}: {len(names)} doc(s) {label} ({shown}); re-crawl with"
                                    f" pnpm crawl -- --provider {name}, review the diff, then pnpm permalinks")
    return findings


def _github_raw(url):
    """A github.com blob URL as its raw file, so the bytes are compared, not the page around them."""
    match = re.match(r"https://github\.com/([^/]+/[^/]+)/blob/(.+)$", url)
    return f"https://raw.githubusercontent.com/{match[1]}/{match[2]}" if match else url


# A page whose HTML holds less visible text than this is a client-side shell: its content arrives by script.
SHELL_TEXT_CHARS = 400
SHELL_REASON = "renders in the browser; the HTML has almost no text"


def page_fingerprint(url, fetch_url=None):
    """(kind, sha256) of what a page serves now: raw bytes for a PDF, canonical JSON, or visible text.

    kind is "shell" for a page that renders in the browser and serves an almost empty document.
    A Hudl support article is such a shell, so its body is read through the Aura endpoint instead.
    """
    article = re.match(r"https://support\.hudl\.com/s/article/([\w-]+)$", url)
    if article and not fetch_url:
        parser = _VisibleText()
        parser.feed(hudl_article_body(article[1]))
        return "html", hashlib.sha256(" ".join(" ".join(parser.parts).split()).encode("utf-8")).hexdigest()
    body = fetch(fetch_url or _github_raw(url))
    if body.startswith(b"%PDF-"):
        return "pdf", hashlib.sha256(body).hexdigest()
    head = body.lstrip()[:1]
    if head in (b"{", b"["):
        try:
            canonical = json.dumps(json.loads(body), sort_keys=True, ensure_ascii=False)
        except ValueError:
            pass
        else:
            return "json", hashlib.sha256(canonical.encode("utf-8")).hexdigest()
    if b"<html" in body[:4000].lower() or b"<!doctype html" in body[:4000].lower():
        parser = _VisibleText()
        parser.feed(body.decode("utf-8", errors="replace"))
        text = " ".join(" ".join(parser.parts).split())
        if len(text) < SHELL_TEXT_CHARS:
            return "shell", hashlib.sha256(text.encode("utf-8")).hexdigest()
        return "html", hashlib.sha256(text.encode("utf-8")).hexdigest()
    text = " ".join(body.decode("utf-8", errors="replace").split())
    return "text", hashlib.sha256(text.encode("utf-8")).hexdigest()


def _fingerprints(pages):
    """{url: (kind, sha256) or ("error", message)}, fetched a few at a time."""
    def one(page):
        try:
            return page["url"], page_fingerprint(page["url"], page.get("fetch"))
        except Exception as error:  # noqa: BLE001 - a page that fails is a finding, not a crash
            return page["url"], ("error", f"fetch failed ({error})")

    with ThreadPoolExecutor(max_workers=6) as pool:
        return dict(pool.map(one, pages))


def covered_elsewhere(pins):
    """{url: section} for sources another section of this script already watches."""
    covered = {}
    table = (ROOT / "specs" / "README.md").read_text(encoding="utf-8")
    for _path, url in re.findall(r"^\| `([^`]+)` \| (https?://\S+)", table, re.M):
        covered[url] = "Spec snapshots"
    statsbomb = json.loads(STATSBOMB_PINS.read_text(encoding="utf-8"))
    covered[statsbomb["article"]["url"]] = "StatsBomb specs"
    for page in statsbomb["guide_pages"]:
        covered[page["url"]] = "StatsBomb specs"
    covered["https://documenter.getpostman.com/view/6414020/2s93JwM1t4"] = "Derived truth (BeSoccer)"
    covered[DRIBLAB_PAGE] = "Derived truth (Driblab)"
    covered[POLAR_TEAMPRO_PAGE] = "Derived truth (Polar Team Pro)"
    spec_script = SKILLCORNER_SPEC_SCRIPT.read_text(encoding="utf-8")
    covered[re.search(r'SPEC_URL =\s*"([^"]+)"', spec_script)[1]] = "Derived truth (SkillCorner spec PDF)"
    recrawled = set(pins["recrawl"]["providers"])
    for doc, url, kind in doc_sources():
        if url and kind in CRAWLED_TYPES and doc.split("/")[1] in recrawled:
            covered.setdefault(url, "Re-crawled docs")
        elif url and doc.startswith("docs/metric-cards/"):
            # A card's sources are quoted, and the metric card section checks each quote against them.
            covered.setdefault(url, "Metric card quotes")
    return covered


def classify_sources(pins):
    """Every distinct source_url in docs/, sorted into watched, covered, excluded and unclassified."""
    watched = {page["url"] for page in pins["pages"]}
    covered = covered_elsewhere(pins)
    rules = [(re.compile(rule["pattern"]), rule["reason"]) for rule in pins["excluded"]]
    by_url = {}
    no_source = []
    for doc, url, _kind in doc_sources():
        if url:
            by_url.setdefault(url, []).append(doc)
        else:
            no_source.append(doc)
    result = {"watched": {}, "covered": {}, "excluded": {}, "unclassified": {}, "no_source": no_source}
    for url, docs in sorted(by_url.items()):
        if url in watched:
            result["watched"][url] = docs
        elif url in covered:
            result["covered"][url] = (covered[url], docs)
        elif reason := next((r for pattern, r in rules if pattern.search(url)), None):
            result["excluded"][url] = (reason, docs)
        else:
            result["unclassified"][url] = docs
    return result


def check_pages():
    print("\nSource pages")
    pins = json.loads(UPSTREAM_PINS.read_text(encoding="utf-8"))
    sources = classify_sources(pins)
    docs_for = {url: docs for url, docs in sources["watched"].items()}
    findings = []
    served = _fingerprints([page for page in pins["pages"] if not page.get("by_hand")])
    for page in pins["pages"]:
        url = page["url"]
        docs = ", ".join(docs_for.get(url) or page.get("docs") or ["no doc cites it yet"])
        if page.get("by_hand"):
            print(f"  --- {url}: check by hand ({page['by_hand']})")
            continue
        kind, digest = served[url]
        if kind == "error":
            print(f"  ??? {url}: {digest}")
            findings.append(f"{url}: {digest} (cited by {docs})")
        elif kind == "shell":
            print(f"  ??? {url}: now serves an empty page that renders in the browser")
            findings.append(f"{url}: serves only a client-side shell now; open it by hand ({docs}), then mark it"
                            " by_hand in data/upstream-pins.json")
        elif digest != page.get("sha256"):
            print(f"  NEW {url}")
            findings.append(f"{url}: the page changed ({kind}); read it against {docs}, then run --pin")
        else:
            print(f"  ok  {url}")
    for url, docs in sources["unclassified"].items():
        print(f"  ??? {url}: not watched and not excluded")
        findings.append(f"{url} (cited by {', '.join(docs)}): add it to 'pages' or 'excluded' in"
                        " data/upstream-pins.json")
    print(f"  {len(sources['watched'])} watched here, {len(sources['covered'])} covered by other sections,"
          f" {len(sources['excluded'])} excluded, {len(sources['unclassified'])} unclassified;"
          f" {len(sources['no_source'])} docs have no source_url")
    return findings


def pin_pages():
    """Rewrite each watched page's sha256 from what is served now, and mark client-side shells by hand."""
    pins = json.loads(UPSTREAM_PINS.read_text(encoding="utf-8"))
    served = _fingerprints(pins["pages"])
    failed = []
    for page in pins["pages"]:
        kind, digest = served[page["url"]]
        if kind == "error":
            # A page already listed by hand (one that refuses scripts, say) stays as it is.
            if not page.get("by_hand"):
                failed.append(f"{page['url']}: {digest}")
            continue
        if kind == "shell":
            page["by_hand"] = page.get("by_hand") or SHELL_REASON
            page.pop("sha256", None)
            page.pop("kind", None)
            continue
        page.pop("by_hand", None)
        page["kind"], page["sha256"] = kind, digest
    UPSTREAM_PINS.write_text(json.dumps(pins, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {UPSTREAM_PINS.relative_to(ROOT)}")
    for line in failed:
        print(f"  not pinned, kept the old hash: {line}")
    unclassified = classify_sources(pins)["unclassified"]
    for url in unclassified:
        print(f"  not watched and not excluded (add it to 'pages' or 'excluded'): {url}")
    return 1 if failed else 0


MANIFEST_KEYS = {"schema_version", "provider", "contact", "documentation", "licence", "provenance",
                 "provenance_notes", "updated"}
MANIFEST_REQUIRED = MANIFEST_KEYS - {"provenance_notes"}
MANIFEST_DOC_TYPES = {"openapi", "llms_txt", "reference", "data_dictionary", "changelog"}
MANIFEST_PROVENANCE = {"first-party", "licensed", "aggregated", "derived"}


def validate_manifest(manifest):
    """Problems with a manifest against schemas/provider-manifest.schema.json; empty when it is valid."""
    if not isinstance(manifest, dict):
        return ["not a JSON object"]
    problems = [f"missing {key}" for key in sorted(MANIFEST_REQUIRED - manifest.keys())]
    problems += [f"unknown field {key}" for key in sorted(manifest.keys() - MANIFEST_KEYS)]

    def text(value):
        return isinstance(value, str) and value.strip() != ""

    def https(value):
        return isinstance(value, str) and re.fullmatch(r"https://\S+", value) is not None

    if "schema_version" in manifest and (manifest["schema_version"] != 1 or isinstance(manifest["schema_version"], bool)):
        problems.append("schema_version must be 1")
    if "provider" in manifest and not text(manifest["provider"]):
        problems.append("provider must be a non-empty string")
    if "contact" in manifest and not (
            isinstance(manifest["contact"], str) and re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", manifest["contact"])):
        problems.append("contact must be an email address")
    if "documentation" in manifest:
        docs = manifest["documentation"]
        if not isinstance(docs, list) or not docs:
            problems.append("documentation must be a non-empty list")
        else:
            for index, doc in enumerate(docs):
                where = f"documentation[{index}]"
                if not isinstance(doc, dict):
                    problems.append(f"{where} must be an object")
                    continue
                problems += [f"{where}: unknown field {key}" for key in sorted(doc.keys() - {"url", "type", "description"})]
                if not https(doc.get("url")):
                    problems.append(f"{where}.url must be an https URL")
                if doc.get("type") not in MANIFEST_DOC_TYPES:
                    problems.append(f"{where}.type must be one of {', '.join(sorted(MANIFEST_DOC_TYPES))}")
                if "description" in doc and not isinstance(doc["description"], str):
                    problems.append(f"{where}.description must be a string")
    if "licence" in manifest:
        licence = manifest["licence"]
        if not isinstance(licence, dict):
            problems.append("licence must be an object")
        else:
            problems += [f"licence: unknown field {key}" for key in sorted(licence.keys() - {"statement", "url"})]
            if not text(licence.get("statement")):
                problems.append("licence.statement must be a non-empty string")
            if "url" in licence and not https(licence["url"]):
                problems.append("licence.url must be an https URL")
    if "provenance" in manifest:
        provenance = manifest["provenance"]
        if (not isinstance(provenance, list) or not provenance or len(set(map(str, provenance))) != len(provenance)
                or any(item not in MANIFEST_PROVENANCE for item in provenance)):
            problems.append(f"provenance must be a non-empty list of distinct values from {', '.join(sorted(MANIFEST_PROVENANCE))}")
    if "provenance_notes" in manifest and not isinstance(manifest["provenance_notes"], str):
        problems.append("provenance_notes must be a string")
    if "updated" in manifest and not (
            isinstance(manifest["updated"], str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", manifest["updated"])):
        problems.append("updated must be a date (YYYY-MM-DD)")
    return problems


def _comparable_url(url):
    """A URL with its fragment and trailing slash removed, so equivalent spellings compare equal."""
    parts = urllib.parse.urlsplit(url.strip())
    return urllib.parse.urlunsplit((parts.scheme.lower(), parts.netloc.lower(), parts.path.rstrip("/"), parts.query, ""))


def compare_manifest(manifest, sources):
    """(new, removed): manifest documentation URLs not in sources, and source URLs not in the manifest."""
    listed = {_comparable_url(doc["url"]): doc["url"] for doc in manifest["documentation"]}
    registered = {_comparable_url(source["url"]): source["url"] for source in sources if source.get("url")}
    new = [listed[key] for key in sorted(listed.keys() - registered.keys())]
    removed = [registered[key] for key in sorted(registered.keys() - listed.keys())]
    return new, removed


def check_manifests(providers=None, load=None):
    """Section 9. `providers` and `load` (URL -> parsed JSON) are for tests; by default the registry and the web."""
    if providers is None:
        providers = json.loads((ROOT / "providers.json").read_text(encoding="utf-8"))["providers"]
    load = load or (lambda url: json.loads(fetch(url)))
    print("\nProvider manifests")
    registered = {name: entry for name, entry in providers.items() if entry.get("provider_manifest")}
    if not registered:
        print("  no manifests registered")
        return []
    findings = []
    for name, entry in registered.items():
        url = entry["provider_manifest"]
        try:
            manifest = load(url)
        except Exception as error:  # noqa: BLE001 - report and carry on
            print(f"  ??? {name}: unreachable ({error})")
            findings.append(f"{name}: provider manifest unreachable at {url} ({error})")
            continue
        problems = validate_manifest(manifest)
        if problems:
            print(f"  BAD {name}: invalid manifest at {url}")
            for problem in problems:
                print(f"      {problem}")
            findings.append(f"{name}: provider manifest invalid ({'; '.join(problems)})")
            continue
        new, removed = compare_manifest(manifest, entry.get("sources") or [])
        if not new and not removed:
            print(f"  ok  {name}: manifest matches the registered sources")
            continue
        print(f"  NEW {name}: manifest at {url} differs from the registered sources")
        for doc_url in new:
            print(f"      new (in the manifest, not in sources): {doc_url}")
            findings.append(f"{name}: manifest lists {doc_url}, which is not in its sources")
        for source_url in removed:
            print(f"      removed (in sources, not in the manifest): {source_url}")
            findings.append(f"{name}: source {source_url} is not in its manifest")
    return findings


def run_live_check(script, command=None):
    print(f"\n{script}")
    command = command or [sys.executable, str(ROOT / "scripts" / script)]
    result = subprocess.run(command, capture_output=True, text=True, cwd=ROOT)
    for line in (result.stdout + result.stderr).splitlines():
        print(f"  {line}")
    return [] if result.returncode == 0 else [f"{script} exited {result.returncode}"]


SECTIONS = {
    "packages": check_packages,
    "specs": check_specs,
    "derived": check_derived_truth,
    "statsbomb": check_statsbomb_specs,
    "recrawl": check_recrawl,
    "pages": check_pages,
    "metrics": lambda: run_live_check(
        "check-metric-sources.ts (pnpm metrics:sources)", [str(TSX), "scripts/check-metric-sources.ts"]),
    "free-sources": lambda: run_live_check("check_free_sources_live.py"),
    "reep": lambda: run_live_check("check_reep_live.py"),
    "fpl": lambda: run_live_check("check_fpl_live.py"),
    "manifests": check_manifests,
}


def main():
    args = sys.argv[1:]
    if "--pin-statsbomb" in args:
        return pin_statsbomb()
    if "--pin" in args:
        return pin_pages()
    if "--only-statsbomb" in args:
        args = ["--only", "statsbomb"]
    selected = list(SECTIONS)
    if "--only" in args:
        index = args.index("--only")
        selected = args[index + 1].split(",") if index + 1 < len(args) else []
        unknown = [name for name in selected if name not in SECTIONS]
        if unknown or not selected:
            raise SystemExit(f"--only takes a comma-separated list of: {', '.join(SECTIONS)}")
    findings = []
    for name in selected:
        findings += SECTIONS[name]()
    if findings:
        print("\nTo review:")
        for line in findings:
            print(f"  - {line}")
        return 1
    print("\nEverything upstream matches the docs.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
