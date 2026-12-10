# Vendor API specifications

Snapshots of **publicly published** OpenAPI specifications, kept so the docs in
`docs/<provider>/` can be validated against the vendor's own definitions rather
than against prose someone wrote from memory. See
[Documentation validation](../README.md#documentation-validation).

Every file here was fetched from a public, unauthenticated URL — no credentials,
no customer portal, no gated download. The source URL for each is below, so
anyone can re-fetch and diff.

| File | Public source | Fetched | Last verified against live |
|---|---|---|---|
| `wyscout/v3-current.yml` | https://apidocs.wyscout.com/assets/specs/prod/current.yml | 2026-08-31 | 2026-08-31 |
| `wyscout/v4-next.yml` | https://apidocs.wyscout.com/assets/specs/prod/next.yml | 2026-08-31 | 2026-08-31 |
| `skillcorner/skillcorner_openapi.json` | https://www.skillcorner.com/apidocs.json | 2026-11-30 | 2026-11-30 |
| `fmdb-pro/openapi.json` | https://api.fmdb.pro/api/openapi | 2026-12-09 | 2026-12-09 |
| `sportradar/soccer-v4-openapi.yaml` | https://api.sportradar.com/soccer/trial/v4/openapi/openapi.yaml | 2026-11-03 | 2026-11-03 |
| `sportradar/soccer-extended-v4-openapi.yaml` | https://api.sportradar.com/soccer-extended/trial/v4/openapi/openapi.yaml | 2026-11-03 | 2026-11-03 |
| `reep/openapi.yaml` | https://reep.football/openapi.yaml | 2026-12-09 | 2026-12-09 |
| `reep/release.json` | https://data.reep.football/releases/2026-11-23.1/release.json (via `latest.json`) | 2026-11-24 | 2026-11-24 |
| `reep/manifest.json` | the `manifest.json` that `reep/release.json` lists | 2026-11-24 | 2026-11-24 |
| `reep/columns.json` | derived: the header line of each table's `.csv.gz` that `reep/release.json` lists | 2026-11-24 | 2026-11-24 |
| `statsports/thirdpartyapi-v5.json` | https://statsportsproseries.com/thirdpartyapi/swagger/v5/swagger.json | 2026-11-16 | 2026-11-16 |
| `statsports/thirdpartyapi-v6.json` | https://statsportsproseries.com/thirdpartyapi/swagger/v6/swagger.json | 2026-11-16 | 2026-11-16 |
| `statsports/thirdpartyapi-v7.json` | https://statsportsproseries.com/thirdpartyapi/swagger/v7/swagger.json | 2026-11-16 | 2026-11-16 |
| `firstbeat/openapi.json` | https://apidocs.firstbeat.com/assets/api-specification/openapi.json | 2026-09-30 | 2026-09-30 |
| `catapult/openapi.json` | https://docs.connect.catapultsports.com/llms.txt (assembled from the reference pages it lists, see below) | 2026-12-09 | 2026-12-09 |
| `football-data/notes.txt` | https://www.football-data.co.uk/notes.txt | 2026-11-16 | 2026-11-16 |
| `hawkin-dynamics/openapi.json` | https://connect.hawkindynamics.com/api (extracted from the page, see below) | 2026-11-03 | 2026-11-03 |
| `hawkin-dynamics/metrics.json` | https://connect.hawkindynamics.com/assets/metrics.json | 2026-09-30 | 2026-09-30 |
| `vald/externaltenants.json` | https://prd-euw-api-externaltenants.valdperformance.com/swagger/v1/swagger.json | 2026-09-30 | 2026-09-30 |
| `vald/externalprofile.json` | https://prd-euw-api-externalprofile.valdperformance.com/swagger/v1/swagger.json | 2026-11-24 | 2026-11-24 |
| `vald/extforcedecks.json` | https://prd-euw-api-extforcedecks.valdperformance.com/openapi/v2019q3.json | 2026-12-09 | 2026-12-09 |
| `vald/externalnordbord.json` | https://prd-euw-api-externalnordbord.valdperformance.com/swagger/v1/swagger.json | 2026-11-30 | 2026-11-30 |
| `vald/externalforceframe.json` | https://prd-euw-api-externalforceframe.valdperformance.com/openapi/v1.json | 2026-12-09 | 2026-12-09 |
| `vald/extsmartspeed.json` | https://prd-euw-api-extsmartspeed.valdperformance.com/swagger/v1/swagger.json | 2026-09-30 | 2026-09-30 |
| `vald/extdynamo.json` | https://prd-euw-api-extdynamo.valdperformance.com/swagger/v1/swagger.json | 2026-09-30 | 2026-09-30 |
| `vald/externalhumantrakv2.json` | https://prd-euw-api-externalhumantrakv2.valdperformance.com/swagger/v2/swagger.json | 2026-09-30 | 2026-09-30 |
| `fifa-connect-id/hashing.json` | https://fci-hashing-beta.azurewebsites.net/swagger/V6/swagger.json | 2026-11-30 | 2026-11-30 |
| `fifa-connect-id/iddirectory.json` | https://fci-iddirectory-beta.azurewebsites.net/swagger/V6/swagger.json | 2026-11-30 | 2026-11-30 |
| `fifa-connect-id/servicebus.json` | https://fci-servicebus-beta.azurewebsites.net/swagger/V3/swagger.json | 2026-12-09 | 2026-12-09 |
| `teamworks-ams/openapi.json` | https://docs.ams.teamworksapp.com/llms.txt (joined from the reference pages it lists, see below) | 2026-12-09 | 2026-12-09 |
| `smrt-stats/openapi.json` | https://public-api.smrtstats.com/openapi.json | 2026-12-01 | 2026-12-01 |

`football-data/notes.txt` is not an API spec: it is football-data.co.uk's key
to its CSV columns, served as plain text. It is stored with LF line ends (the
site serves CRLF; `check_upstream.py` ignores the difference), and
`scripts/gen_football_data_columns.py` builds the tables in
`docs/free-sources/football-data-columns.md` from it.

On 2026-08-31 each snapshot was re-fetched and compared with the copy in this
directory. Wyscout, FMDB Pro, Sportradar and SkillCorner had all changed, so every
snapshot was replaced and the derived truth regenerated.

Wyscout's legacy v2 specification was previously mirrored here as
`wyscout/v2-legacy.yml`. It has been dropped: the docs describe v3 and v4, and no
documented fact is derived from the legacy surface.

## Refreshing

```bash
curl -sL -o specs/wyscout/v3-current.yml https://apidocs.wyscout.com/assets/specs/prod/current.yml
curl -sL -o specs/wyscout/v4-next.yml    https://apidocs.wyscout.com/assets/specs/prod/next.yml
curl -sL -o specs/skillcorner/skillcorner_openapi.json https://www.skillcorner.com/apidocs.json
curl -sL -o specs/fmdb-pro/openapi.json  https://api.fmdb.pro/api/openapi
curl -sL -o specs/sportradar/soccer-v4-openapi.yaml https://api.sportradar.com/soccer/trial/v4/openapi/openapi.yaml
curl -sL -o specs/sportradar/soccer-extended-v4-openapi.yaml https://api.sportradar.com/soccer-extended/trial/v4/openapi/openapi.yaml
curl -sL -o specs/reep/openapi.yaml https://reep.football/openapi.yaml
for v in 5 6 7; do
  curl -sL -o specs/statsports/thirdpartyapi-v$v.json \
    https://statsportsproseries.com/thirdpartyapi/swagger/v$v/swagger.json
done
curl -sL -o specs/firstbeat/openapi.json https://apidocs.firstbeat.com/assets/api-specification/openapi.json
node scripts/extract_hawkin_openapi.mjs --out specs/hawkin-dynamics/openapi.json
node scripts/extract_teamworks_ams_openapi.mjs --out specs/teamworks-ams/openapi.json
curl -sL -o specs/smrt-stats/openapi.json https://public-api.smrtstats.com/openapi.json
node scripts/extract_catapult_openapi.mjs --out specs/catapult/openapi.json
curl -sL -o specs/hawkin-dynamics/metrics.json https://connect.hawkindynamics.com/assets/metrics.json
for s in externaltenants:v1 externalprofile:v1 externalnordbord:v1 \
         extsmartspeed:v1 extdynamo:v1 externalhumantrakv2:v2; do
  curl -sL -o specs/vald/${s%%:*}.json \
    https://prd-euw-api-${s%%:*}.valdperformance.com/swagger/${s##*:}/swagger.json
done
# ForceDecks and ForceFrame moved their specs to /openapi/<version>.json (2026-12):
# each Swagger UI's index.js names the URL it loads.
for s in extforcedecks:v2019q3 externalforceframe:v1; do
  curl -sL -o specs/vald/${s%%:*}.json \
    https://prd-euw-api-${s%%:*}.valdperformance.com/openapi/${s##*:}.json
done
for s in hashing:V6 iddirectory:V6 servicebus:V3; do
  curl -sL -o specs/fifa-connect-id/${s%%:*}.json \
    https://fci-${s%%:*}-beta.azurewebsites.net/swagger/${s##*:}/swagger.json
done
```

Check the STATSports files after a refresh: every path should start `/api/thirdPartyData/`
(see [STATSports](#statsports) below).

The Sportradar specs are the ones the public Swagger UIs at
`https://api.sportradar.com/soccer/trial/v4/openapi/swagger/index.html` and
`https://api.sportradar.com/soccer-extended/trial/v4/openapi/swagger/index.html` load;
both are served unauthenticated from the trial host, and they merge into one truth
file. The Probabilities spec
(`https://api.sportradar.com/soccer-probabilities/trial/v4/openapi/openapi.yaml`) is
left out on purpose: INCLUSION.md keeps betting content out of the index.

Then regenerate the derived truth and re-run the tests:

```bash
pnpm openapi:truth
pnpm test
```

## Wearable and sports-science vendors

STATSports, Firstbeat, Hawkin Dynamics, VALD and Catapult sell measuring devices, and Teamworks
AMS is an athlete management system. Their APIs return a customer's own athlete data. The specifications describe that data: field
names, types, units where stated, and endpoint paths. None of the files holds
athlete data. Several fields they describe are personal or health data (dates of
birth, sex, body weight, heart rate); the docs list those as fields only.

### STATSports

The Swagger UI at https://statsportsproseries.com/thirdpartyapi/index.html lists
three versions, v5, v6 and v7. All three are mirrored, because the docs cover each
one. The specs fetched before 2026-11-16 declare no `servers`; those fetched on
2026-11-16 declare the relative URL `/thirdpartyapi`. The callable base is
`https://statsportsproseries.com/thirdpartyapi`. Its `test` endpoint answered HTTP
200 at `https://statsportsproseries.com/thirdpartyapi/api/thirdPartyData/test` on
2026-09-30. The specs fetched on 2026-11-03 replace it with `health`, which answered
HTTP 200 at `.../api/thirdPartyData/health` that day, and name schemas by .NET full
type name. `scripts/gen_openapi_truth.py --short-schema-names` and
`scripts/gen_vendor_tables.py` use the short names, which the docs use.

The server is not stable in one respect. Repeated fetches of the same file return
path keys with a varying number of leading `/thirdpartyapi` segments
(`/api/thirdPartyData/test`, `/thirdpartyapi/api/thirdPartyData/test`,
`/thirdpartyapi/thirdpartyapi/api/thirdPartyData/test`, and so on); the rest of the
document does not change. The snapshots here keep the form with no prefix, and
`scripts/check_upstream.py` removes the prefix from both sides before it compares.
If a refresh brings back a prefixed copy, fetch again. On 2026-11-03 the v7 file
never came back without a prefix in more than 50 fetches, so the leading
`/thirdpartyapi` segments were removed from its path keys with a text replacement; nothing else in
the file was changed. On 2026-11-16 all three files came back with no prefix on the
first fetch and are stored as served.

The spec's `info.license` is named "Privacy Policy" and links to
`https://statsports.com/apex-pro-series-privacy-policy/`, which returned 404 on
2026-09-30. No other terms for the specification were found.

### Firstbeat

The page https://apidocs.firstbeat.com/api-specification/ embeds a static Redoc
page, `/assets/api-specification/api-spec-static.html`. The OpenAPI file mirrored
here is published beside it, at `/assets/api-specification/openapi.json`. The
variable list the docs use (names, units, descriptions) is on
https://apidocs.firstbeat.com/variables/ and is not part of the specification.

### Hawkin Dynamics

Hawkin publishes no specification file. The reference page
https://connect.hawkindynamics.com/api carries the OpenAPI document inline, as a
`const spec = {...};` literal, and its "Download JSON" button saves
`JSON.stringify(spec, null, 2)`. `scripts/extract_hawkin_openapi.mjs` produces the
same document without a browser: it evaluates only that literal, in an empty `vm`
context. `/openapi.json` on the same host returned 404 on 2026-09-30.

`metrics.json` is the file the page's Metrics tab loads. It lists 18 test types.
The page leaves five of them out: two have no `testTypeName` ("intentionally
excluded from the docs until the data is corrected", per the page script), and
Clean, Snatch and Overhead Lift are "excluded by product decision". The docs follow
the page and do not tabulate those five.

### VALD

VALD publishes one specification per product API, on hosts of the form
`https://prd-<region>-api-<service>.valdperformance.com`. The `euw` copies are
mirrored. On 2026-09-30 all eight were also fetched from the `use` and `aue` hosts
and compared: they differ only in `operationId` values. VALD's server generates
each `operationId` as a new random GUID on every request, so
`scripts/check_upstream.py` ignores `operationId` when it compares.
The ForceDecks, ForceFrame and NordBord specs now use fixed names, such as
`Tests_GetTestRepetitions` (NordBord since the copy fetched on 2026-11-30); the
other five still use GUIDs.

The VALD help centre (`support.vald.com`) returns a bot challenge to
non-browser clients. Nothing from it is mirrored or quoted, and it is not crawled.

### Catapult

Catapult publishes no specification file. `GET /api/v6/docs/spec` on its API hosts
needs a bearer token, and the OpenAPI download on its ReadMe documentation site is
switched off. Each reference page's Markdown form
(`https://docs.connect.catapultsports.com/reference/<slug>.md`) ends with an "OpenAPI
definition" block: an OpenAPI 3.0.0 document holding that one operation, with the
same `info` and `servers` on every page. `scripts/extract_catapult_openapi.mjs`
reads `llms.txt`, fetches each reference page it lists and merges the blocks:
paths in `llms.txt` order, tags and components by name. Two pages that define the
same thing differently stop the script. The 2026-11-30 copy has 92 operations on
64 paths. Category pages carry no block.

The site's robots.txt disallows all crawling. The site is not crawled: the docs in
`docs/catapult/` were written by hand from the spec and from the reference
category pages, and the extractor reads only the pages `llms.txt` lists, as an
explicit fetch of each operation's published definition.

Every schema is written inline, named only by its `title`.
`scripts/gen_openapi_truth.py --titled-components` and `scripts/gen_vendor_tables.py`
move each titled object into `components.schemas` under its title before they read
the spec. One title, `Venue`, names two different objects; the one used most often
(the `GET /venues` shape) takes the name and the other stays inline.

`scripts/check_upstream.py` compares the snapshot with a fresh run of the extractor,
as parsed JSON.

### Generated tables

The large tables in `docs/statsports/`, `docs/firstbeat/`, `docs/hawkin-dynamics/`,
`docs/vald/` and `docs/catapult/` are built from the files above by `scripts/gen_vendor_tables.py`:
schema field tables, the STATSports drill KPI tables, Hawkin's per-test-type metric
tables, VALD's schema and enum tables, and the endpoint tables. Each one sits
between two marker comments:

```markdown
<!-- generated:statsports-drillkpi-v7-accelerations start -->
| Field | Type | Format | In `DrillKpiV6` | In `DrillKpiV5` |
...
<!-- generated:statsports-drillkpi-v7-accelerations end -->
```

A field whose object is defined inline, with no schema name of its own, gets a
second table of its own fields under the first. Constraints the spec sets on a
field (`minLength`, `maximum`, `default`, `readOnly` and others) go in the
Description column.

The script rewrites only the text between markers. Headings, notes and counts
outside them are hand-written. `pnpm ingest` drops the marker lines, so they never
reach the index. `src/__tests__/vendor-tables.test.ts` runs the script with
`--check`, so `pnpm test` fails when a doc and its spec disagree.

The script has two editorial inputs, because no spec gives them: which fields are
marked **Personal data** (`PERSONAL_FIELDS`), and how the 319 `DrillKpiV7` fields
are grouped under headings (`DRILLKPI_GROUPS`). A new drill KPI field that no
group's pattern matches goes under "load, work and other"; one that matches two
patterns stops the script. Firstbeat's variables page is not in any spec, so
`docs/firstbeat/variables.md` stays hand-written.

To refresh a vendor:

1. Fetch the new spec with the commands in [Refreshing](#refreshing).
2. Run `python3 scripts/gen_vendor_tables.py`. It prints each doc it changed.
3. Read the diff. Update the hand-written text the change affects: field counts,
   the version-difference notes, and the notes after each table. Mark any new
   personal-data field in `PERSONAL_FIELDS` and run the script again.
4. Run `pnpm ingest`, then `pnpm test`.

`python3 scripts/gen_vendor_tables.py --check` writes nothing; it prints the diff
and exits 1 if any generated section is out of date.

## FIFA Connect ID

FIFA Connect ID is FIFA's identity service for member associations'
registration systems. Its support portal (https://support.id.ma.services/)
links Swagger UIs for three services on the Beta environment, and says reading
the Beta Swagger documentation needs no login (executing a method does). The
portal's links end `/swagger/ui/index`, which returned 404 on 2026-11-30. Each UI
is now at `https://fci-<service>-beta.azurewebsites.net/swagger/index.html` loads the
spec mirrored here: Hashing V6 and ID Directory V6 at `/swagger/V6/swagger.json`,
Connect Service Bus V3 at `/swagger/V3/swagger.json`. All three are Swagger 2.0
with no `host` or `basePath`; they merge into one truth file. On 2026-11-30 a
second fetch of each was byte-identical to the first.

Only the spec files are mirrored. The Swagger UI's own `index.js` embeds an
OAuth client configuration for the "Try it out" button; nothing from it is
copied here. The specs carry no `info.license`, and the portal publishes no terms
for them. The Preproduction and Production hosts serve no Swagger UI.

## What these are and are not

- They describe each vendor's **API surface** — paths, parameters, schema field
  names, enumerated values. They contain no match data, no customer payloads and
  no credentials.
- They are the vendors' intellectual property. They are reproduced here as
  published, for documentation validation. Each vendor retains all rights in its
  specification, and access to the APIs they describe remains subject to that
  vendor's own commercial terms.
- If a vendor would prefer their specification not be mirrored here, we will
  remove it: `scripts/gen_openapi_truth.py` derives the facts the tests need
  (`data/provider-truth/<provider>.openapi.json`), so validation survives without
  keeping the file itself.

## SkillCorner specification URL

SkillCorner moved its specification. `https://skillcorner.com/api/docs/?format=openapi`
returned it unauthenticated until at least 2026-07-30 and now 404s, and the
documentation UI at `https://skillcorner.com/api/docs/` sits behind a customer
login. The specification itself is still published openly, at
`https://www.skillcorner.com/apidocs.json`, and that is the URL mirrored here.

The format changed with the move: the old snapshot was Swagger 2.0 and the new
one is OpenAPI 3.1, which carries component schemas and enumerated values the old
document did not. The endpoint set is unchanged at 52 paths.

Nothing from behind the login is mirrored here. Every file in this directory is a
public, unauthenticated fetch, and that is the rule that makes mirroring
defensible.

## Note on BeSoccer

BeSoccer is documented from a public Postman collection, which is deliberately
**not** kept here. 86% of that 9.7MB collection is saved response bodies full of
real competition and match data — BeSoccer's data, not their API documentation.
`scripts/gen_postman_truth.py` derives the request surface (base URL, the 57 `req`
values, per-request parameters, access levels) into
`data/provider-truth/besoccer.postman.json` at 12KB, and the tests assert no
response bodies survive into it.

Refresh with:

```bash
curl -sL -o /tmp/besoccer.json \
  https://documenter.gw.postman.com/api/collections/6414020/2s93JwM1t4
pnpm postman:truth /tmp/besoccer.json --provider besoccer --dispatch-param req --group-prefix EN
```

## Note on Driblab

Driblab publishes its API contract as a public Notion page rather than as a
specification, and that page is **not** mirrored here either. Its response samples
are real players, teams and seasons, and its download examples are presigned S3
URLs carrying an AWS access key id — none of which is API documentation.
`scripts/gen_notion_truth.py` reads the page through Notion's own public
`loadPageChunk` endpoint and derives the request surface (59 operations across 58
paths, parameter names, response field and metric names) into
`data/provider-truth/driblab.notion.json`. It keeps key names and never a value,
and the tests assert no sample data survives into it.

Refresh with:

```bash
pnpm notion:truth \
  "https://driblab.notion.site/Driblab-API-1-0-Guide-EN-65ce257f83b5451fb79896b01d41aede" \
  --provider driblab
```

## Note on Impect

Impect is deliberately absent. Its documentation is built solely from the public
[ImpectAPI/open-data](https://github.com/ImpectAPI/open-data) repository, and no
Impect API specification is kept in this repository.

## Reep

Reep is checked against four snapshots: the API spec (`reep/openapi.yaml`, used by
the provider-truth tests) and one release's file list, manifest and table columns
(`reep/release.json`, `reep/manifest.json`, `reep/columns.json`, used by
`src/__tests__/reep.test.ts`). `reep/columns.json` is not a copy of a published
file: `check_reep_live.py` reads the first line of each table's gzipped CSV with
a ranged request and writes the column names. Releases `2026-10-19.1` and
`2026-10-31.1` published no column schema; release `2026-11-23.1` publishes
`schema.json` again, and its columns match the CSV headers. A new release is cut
weekly or less often, so the snapshots are expected to age; what matters is
whether anything the docs state has changed. `latest.json` is a selection and can
move to an older release: on 2026-11-16 it named `2026-10-19.1` after naming
`2026-10-31.1` on 2026-11-03, so the snapshots went back to `2026-10-19.1`. On
2026-11-24 it named `2026-11-23.1`.

To refresh:

1. Run `python3 scripts/check_reep_live.py`. It checks every stable download link
   and every reep.football link in `docs/reep/`, and lists what differs from the
   snapshots. Exit 1 means a broken link, 2 means drift, 0 means current.
2. For each drift line, reread the doc section it names and update `docs/reep/`.
3. Run `python3 scripts/check_reep_live.py --update` to replace the snapshots.
4. If the spec changed, run `bash scripts/gen_all_openapi_truth.sh`.
5. Update the dates in the table above and `crawled_at` in the changed docs, run
   `pnpm test`, then rebuild the index.

Two things no script checks: the key policy and limits on https://reep.football/api,
and the namespace table in `docs/reep/identity-and-ids.md`. Reread the API page, and
compare the namespace table with `SELECT DISTINCT provider, namespace FROM bridges`
on the current DuckDB file.

### Teamworks AMS

Teamworks publishes no specification file. Its ReadMe reference site
(https://docs.ams.teamworksapp.com) has the OpenAPI download turned off. Each
reference page is also served as markdown (the page URL plus `.md`), and each
operation page carries an "OpenAPI definition" block: an OpenAPI 3.1.0 document
holding that one operation and the components it uses.
`scripts/extract_teamworks_ams_openapi.mjs` reads the page list from
`llms.txt`, takes the block from every reference page and joins them. It parses
JSON only. The join fails, rather than choosing, if `openapi`, `info`, `servers` or
`security` differ between pages, or if a component, tag or operation is defined
twice with different content. On 2026-11-30 the 48 operation pages joined cleanly
into 46 paths and 6 component schemas. `check_upstream.py` rebuilds the file from
the live pages and compares it as JSON.

The site publishes no licence for its pages, and the spec has no `license` field
(checked 2026-11-30); its robots.txt allows the reference pages. Most request
bodies and many response bodies are inline objects, and several responses have no
schema, so `data/provider-truth/teamworks-ams.openapi.json` holds paths and
parameters well but only the fields of the six component schemas.

### SMRT Stats

SMRT Stats publishes its OpenAPI document at
https://public-api.smrtstats.com/openapi.json (OpenAPI 3.0.0, `info.version`
1.0.0). It lists 36 GET operations with their parameters, but every successful
response refers to one generic schema, `ApiDocument` (an object with
`additionalProperties: true`). So `data/provider-truth/smrt-stats.openapi.json`
holds paths and parameters, and no response fields. The response fields are on the
HTML reference pages at https://public-api.smrtstats.com/docs/<slug>, which
`scripts/extract_smrt_stats_reference.py` converts into
`docs/smrt-stats/endpoint-*.md` (`--check` to diff only). Those pages are pinned in
`data/upstream-pins.json`. The spec has no `license` field (checked 2026-12-01).
