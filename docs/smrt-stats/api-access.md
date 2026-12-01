---
source_type: curated
source_url: https://public-api.smrtstats.com/openapi.json
upstream_version: SMRT Stats Public API v1 (OpenAPI 3.0.0, info.version 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats API Access

## Overview

SMRT Stats (Smrt Stats) is a football video scouting and analysis platform. Its
Public API serves competitions, seasons, fixtures, squads, players, match event
feeds, match and player statistics, a live match analysis, change feeds and match
video data.

- Documentation: https://public-api.smrtstats.com/docs, one reference page per
  endpoint (34 pages). See the SMRT Stats endpoint pages in this index.
- OpenAPI: https://public-api.smrtstats.com/openapi.json, OpenAPI 3.0.0, titled
  "SMRT Stats Public API", `info.version` "1.0.0". The local copy is
  `specs/smrt-stats/openapi.json`. It lists 36 GET operations and their
  parameters. Every successful response points to one generic schema,
  `ApiDocument` (an object with `additionalProperties: true`), so the response
  fields are documented only on the HTML reference pages.
- Read on 2026-12-01.

## Base URL and authentication

- API base: `https://public-api.smrtstats.com/api` (the spec's server is `/api`).
  The health check is at the application root: `GET /up`.
- Authentication: HTTP bearer token. Send `Authorization: Bearer <token>` on every
  request. Every endpoint except the health check needs it.
- Tokens: a signed-in user copies the token from
  https://public-api.smrtstats.com/dashboard/tokens. "Generate new token" replaces
  the previous token at once. How an account gets API access is not stated in the
  docs.
- `GET /api/v1/auth/me` returns the authenticated user.

Example from the spec description:

```http
GET /api/v1/datas/live-analysis/719279?format=json HTTP/1.1
Host: public-api.smrtstats.com
Authorization: Bearer <your token>
```

## Access scope and errors

An account's access can be limited, for example to certain competitions. A request
outside it answers `403`, and list endpoints include only what the account can
reach. The spec's `Error` schema has `message`, `code` and `errors`. The codes it
names:

| Status | `code` |
|---|---|
| 401 | `UNAUTHENTICATED` |
| 403 | `DATA_API_ACCESS_DENIED`, `COMPETITION_ACCESS_DENIED` |
| 404 | `MATCH_NOT_FOUND`, `SEASON_NOT_FOUND` |

The reference pages also list `422` for most endpoints (invalid parameters).

## Common query parameters

| Parameter | Values | Notes |
|---|---|---|
| `format` | `json`, `csv`, `xml` | Required on most endpoints. `json` returns the documented structure; `csv` and `xml` are downloads. |
| `case` | `camelCase` (default), `snake_case` | JSON key style. `snake_case` gives the legacy key names. |
| `page`, `perPage` | integers | Pagination on list endpoints. `perPage` defaults to 20, maximum 100 (500 on `GET /api/v1/datas/competitions` and `GET /api/v1/datas/year-season`). |
| `lang` / `lng` | language code, up to 10 characters | `lang` is required on the change feeds; `lng` is optional (default `en`) on event and match statistics. |

The reference pages describe nested response fields in dot notation: `[]` marks an
array item and `{key}` a dynamic object key.

## Services

Each reference page names the service an endpoint belongs to. An account can have
access to some services and not others.

| Service | Endpoints |
|---|---|
| Data API | `/api/v1/datas/...`: competitions, seasons, fixtures, squads, players, teams, events, statistics, live analysis, change feeds |
| Video API | `/api/v1/videos/...`: match video, video events, fixtures with video |
| Advanced Video API | `/api/v1/advanced-videos/{match_id}` |

## What the API leaves out

Several reference pages say: "xG (expected goals) and all smrtIndex metrics are
excluded from every response format." This applies to the event feed, the live event
feed, event statistics, match statistics, the per-match team and player parameter
statistics, and player statistics in a competition.
