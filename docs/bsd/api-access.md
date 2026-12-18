---
source_url: https://sports.bzzoiro.com/docs/conventions/
source_type: curated
upstream_version: football v2
crawled_at: 2026-12-01
---

# BSD football API access

BSD (Bzzoiro Sports Data) is a REST API for football matches, lineups,
incidents, team and player statistics, shot maps with xG, standings, squads,
transfers, managers, referees and venues. These notes cover access to the
football v2 API. They were checked against the public docs and live requests
on 2026-12-01. Odds, predictions and other betting endpoints are out of scope.

## BSD base URL and API families

All BSD APIs share one host. The football v2 API is the current one.

| Family | Base URL |
|---|---|
| Football v2 (current) | `https://sports.bzzoiro.com/api/v2/` |
| Football v1 (legacy) | `https://sports.bzzoiro.com/api/` |
| OpenAPI 3.0 schema | `https://sports.bzzoiro.com/api/schema/` |
| llms.txt | `https://sports.bzzoiro.com/llms.txt` |
| Human docs | `https://sports.bzzoiro.com/docs/` |

Sources: [BSD conventions](https://sports.bzzoiro.com/docs/conventions/),
[OpenAPI schema](https://sports.bzzoiro.com/api/schema/).

## BSD authentication

Every request needs an API token. Registration at
`https://sports.bzzoiro.com/register/` is free; the token is created when the
account's email is verified, and shown on the account dashboard.

| Method | Example | Notes |
|---|---|---|
| Header | `Authorization: Token $BSD_API_TOKEN` | Recommended |
| Header | `Authorization: Bearer $BSD_API_TOKEN` | Accepted for OAuth-style clients |
| Query | `?token=$BSD_API_TOKEN` | Accepted; tokens end up in logs |

A missing or invalid token returns HTTP 401. A valid token on an endpoint that
needs a paid add-on returns HTTP 402.
Source: [BSD authentication](https://sports.bzzoiro.com/docs/authentication/).

```python
import os, requests

BASE = "https://sports.bzzoiro.com/api/v2"
HEADERS = {"Authorization": f"Token {os.environ['BSD_API_TOKEN']}"}

r = requests.get(f"{BASE}/events/", headers=HEADERS,
                 params={"league_id": 1, "status": "finished", "limit": 10})
r.raise_for_status()
for match in r.json()["results"]:
    print(match["event_date"], match["home_team"], match["home_score"],
          match["away_score"], match["away_team"])
```

## BSD access tiers and rate limits

Checked on 2026-12-01. The football REST API is free with a daily quota per
account; other sports are behind a paid add-on and are not covered here.

| Limit | Value | Response when exceeded |
|---|---|---|
| Free football daily quota | 7,500 requests per account per day, reset at midnight UTC | HTTP 429, `"code": "taster_exhausted"`, `Retry-After` = seconds to reset |
| Per-IP burst on cached list endpoints | 25 requests/second, burst 110 | HTTP 429, `"code": "rate_limited"`, `Retry-After: 1` |

The two 429 responses are told apart by `code`. Retrying a
`taster_exhausted` response before `Retry-After` is pointless. A paid plan
removes the daily quota but not the per-IP burst limit.
Source: [BSD rate limits](https://sports.bzzoiro.com/docs/conventions/#rate-limits).

## BSD pagination, dates and IDs

- List endpoints page with `limit` (default 50, maximum 200) and `offset`, and
  return `count`, `next`, `previous` and `results`.
- Timestamps are ISO 8601 in UTC, for example `2026-11-29T16:30:00+00:00`.
  Date filters take `YYYY-MM-DD` (`date_from`, `date_to`). v2 always returns UTC.
- Every entity has a numeric BSD `id`. The same IDs work across the REST API,
  MCP server, WebSockets and the image API. Resolve IDs through list endpoints
  rather than guessing them.

Source: [BSD conventions](https://sports.bzzoiro.com/docs/conventions/).

## BSD match status values

| `status` | Meaning |
|---|---|
| `upcoming` | Not started |
| `live` | In progress |
| `finished` | Ended, result final |
| `cancelled` | Called off before starting |
| `postponed` | Rescheduled to a later date |
| `unresolved` | Kick-off passed, the match was never seen played and no result was recorded; scores stay null |

## BSD unknown query parameters return 400

A `/api/v2/` endpoint rejects any query parameter it does not accept instead of
ignoring it, so a misspelt filter cannot silently return the unfiltered list.
The 400 body lists `unknown_parameters`, `accepted_parameters` and, when it can
guess, `suggestions`. For example `GET /api/v2/events/?league=17` is rejected
and suggests `league_id`. `format` and `token` are always allowed.

Other errors use one envelope: `{"error": true, "status": 404, "detail": "Not found."}`.

## BSD football v2 endpoints

Selected football endpoints, all `GET`, relative to `https://sports.bzzoiro.com`.
Field-level types are in [data-model.md](data-model.md).

| Endpoint | Returns |
|---|---|
| `/api/v2/leagues/` | Competitions with current season and stages |
| `/api/v2/leagues/{id}/` | One competition |
| `/api/v2/leagues/{id}/seasons/` | All seasons of a competition |
| `/api/v2/leagues/{id}/standings/` | League table, including xG for/against |
| `/api/v2/leagues/{id}/top/{stat}/` | Leaderboard; `stat` is `scorers`, `assists`, `yellowcards`, `redcards` or `fouls` |
| `/api/v2/events/` | Matches; filters `league_id`, `season_id`, `team_id`, `team_name`, `status`, `date_from`, `date_to` |
| `/api/v2/events/{id}/` | One match |
| `/api/v2/events/live/` | Matches in progress |
| `/api/v2/events/{id}/incidents/` | Goals, cards, substitutions; goal build-up sequences with coordinates |
| `/api/v2/events/{id}/lineups/` | Starting XI, substitutes, unavailable players |
| `/api/v2/events/{id}/stats/` | Team statistics, shot map with xG, momentum, average positions, xG per minute |
| `/api/v2/events/{id}/player-stats/` | Per-player match statistics |
| `/api/v2/events/{id}/h2h/` | Head-to-head summary |
| `/api/v2/events/{id}/commentary/` | Text commentary |
| `/api/v2/fixtures/changes/` | Recent fixture changes |
| `/api/v2/teams/`, `/api/v2/teams/{id}/` | Teams |
| `/api/v2/teams/{id}/squad/` | Current squad with availability |
| `/api/v2/teams/{id}/fixtures/` | A team's matches |
| `/api/v2/teams/{id}/form/` | Aggregates over the last N matches |
| `/api/v2/players/`, `/api/v2/players/{id}/` | Players |
| `/api/v2/players/{id}/stats/` | A player's per-match statistics |
| `/api/v2/players/{id}/career/` | Per-season totals |
| `/api/v2/players/{id}/transfers/` | Transfer history |
| `/api/v2/transfers/` | Transfer feed |
| `/api/v2/managers/{id}/`, `/api/v2/referees/{id}/`, `/api/v2/venues/{id}/` | Managers, referees, venues |

Source: [OpenAPI schema](https://sports.bzzoiro.com/api/schema/).

## BSD competition coverage

On 2026-12-01 `GET /api/v2/leagues/` returned 110 football competitions. They
include top divisions across Europe, the Americas, Africa and Asia, and lower
or regional divisions such as England's National League, Italy's three Serie C
groups, France's Ligue 3, Portugal's Liga 3 and Campeonato de Portugal, and
Australia's NPL Queensland. Women's competitions include the NWSL, Liga F,
Women's Super League, Frauen-Bundesliga, Première Ligue, Liga MX Femenil,
Northern Super League and UEFA Women's Champions League.

Coverage is per competition and per match: statistics, shot maps, lineups and
player statistics are not available for every match. Check
`/api/v2/events/{id}/` field `has_xg`, or empty arrays in
`/api/v2/events/{id}/stats/`, before relying on them.

## BSD data sources

See [data-provenance.md](data-provenance.md).
