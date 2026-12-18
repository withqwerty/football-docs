---
source_url: https://sports.bzzoiro.com/docs/football/events/
source_type: curated
upstream_version: null
crawled_at: 2026-12-01
---

# BSD data provenance

## BSD data sources

**Category:** aggregated; derived (BSD-estimated xG and aggregates).

BSD collects football data from public sources (match-data websites and
feeds) and normalises it under its own IDs. It does not name its upstream
sources. Docs supplied by the provider.

Derived values that BSD computes itself:

| Value | Where it appears | How to tell |
|---|---|---|
| Estimated shot xG | `shotmap[].xg` in `/api/v2/events/{id}/stats/` | `shotmap[].xg_estimated: true` |
| Team xG built from estimated shots | `stats.home.xg`, `stats.away.xg`, `xg_per_minute` | `estimated: true` on the block; root `xg_estimated: true` |
| League-table xG | `standings[].xgf`, `xga`, `xgd` | `xg_games` counts contributing matches |
| Form, head-to-head, manager and referee aggregates | `/teams/{id}/form/`, `/events/{id}/h2h/`, `/managers/{id}/`, `/referees/{id}/` | Computed from matches in BSD's database |

Where the shot feed has no xG for a shot, BSD estimates it from the shot's
geometry and serves it in the same `xg` field. Some competitions have only
estimated shot xG, for example France Ligue 2, England League Two, Liga
Portugal 2 and the NWSL. Treat estimated and measured xG as separate
variables when training or grading models.

Team statistics (`stats.*.total_shots`) and the shot map come from different
feeds and are not reconciled, so their shot counts can differ for the same
match. Use the shot map for per-shot counts.
Source: [BSD events docs](https://sports.bzzoiro.com/docs/football/events/).

## BSD licence for API data

API access is governed by the
[BSD API data usage and license](https://sports.bzzoiro.com/docs/api-license/),
which does not allow redistributing the raw data as a standalone dataset,
feed or API. Logos and player photos served by the image API belong to their
owners and are not covered by the data licence.
