#!/usr/bin/env bash
# Regenerate data/provider-truth/*.openapi.json from the specs in specs/.
# Provenance and refresh instructions for those specs: specs/README.md
set -euo pipefail
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO"

# Wyscout docs span v3 and v4, so both merge into one truth file.
python3 scripts/gen_openapi_truth.py \
  specs/wyscout/v3-current.yml specs/wyscout/v4-next.yml \
  --provider wyscout
python3 scripts/gen_openapi_truth.py specs/skillcorner/skillcorner_openapi.json --provider skillcorner
python3 scripts/gen_openapi_truth.py specs/fmdb-pro/openapi.json --provider fmdb-pro
python3 scripts/gen_openapi_truth.py \
  specs/sportradar/soccer-v4-openapi.yaml specs/sportradar/soccer-extended-v4-openapi.yaml \
  --provider sportradar
python3 scripts/gen_openapi_truth.py specs/reep/openapi.yaml --provider reep
# STATSports publishes v5, v6 and v7 of its third-party API; clients still call all three.
# Its schema ids are .NET full type names; the docs use the short names.
python3 scripts/gen_openapi_truth.py \
  specs/statsports/thirdpartyapi-v5.json specs/statsports/thirdpartyapi-v6.json \
  specs/statsports/thirdpartyapi-v7.json \
  --provider statsports --short-schema-names
python3 scripts/gen_openapi_truth.py specs/firstbeat/openapi.json --provider firstbeat
python3 scripts/gen_openapi_truth.py specs/hawkin-dynamics/openapi.json --provider hawkin-dynamics
# Catapult inlines every schema and names it only by title (see specs/README.md).
python3 scripts/gen_openapi_truth.py specs/catapult/openapi.json --provider catapult --titled-components
# VALD publishes one specification per product API, each on its own host.
python3 scripts/gen_openapi_truth.py \
  specs/vald/externaltenants.json specs/vald/externalprofile.json \
  specs/vald/extforcedecks.json specs/vald/externalnordbord.json \
  specs/vald/externalforceframe.json specs/vald/extsmartspeed.json \
  specs/vald/extdynamo.json specs/vald/externalhumantrakv2.json \
  --provider vald
# FIFA Connect ID publishes one Swagger spec per service (Hashing, ID Directory, Service Bus).
python3 scripts/gen_openapi_truth.py \
  specs/fifa-connect-id/hashing.json specs/fifa-connect-id/iddirectory.json \
  specs/fifa-connect-id/servicebus.json \
  --provider fifa-connect-id
# Teamworks AMS publishes one spec per reference page; specs/README.md says how they are joined.
python3 scripts/gen_openapi_truth.py specs/teamworks-ams/openapi.json --provider teamworks-ams
# Polar serves no TeamPro spec file, only a Slate page rendered from one; derive from the page.
python3 scripts/gen_slate_truth.py https://www.polar.com/teampro-api/ --provider polar-team-pro
# SMRT Stats: paths and parameters only; response fields come from the reference pages (specs/README.md).
python3 scripts/gen_openapi_truth.py specs/smrt-stats/openapi.json --provider smrt-stats
