---
source_type: curated
source_url: https://public-api.smrtstats.com/openapi.json
upstream_version: SMRT Stats Public API v1 (OpenAPI 3.0.0, info.version 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats API endpoints

## Endpoint inventory

All 36 operations in the OpenAPI document, read on 2026-12-01. Every operation is a
GET. The paths include the `/api` server prefix, except the health check at the
application root. The last column names the doc in this index that holds the
endpoint's parameters and response fields, from its reference page.

| Endpoint | Tag | Summary | Reference |
|---|---|---|---|
| `GET /up` | Health | Check application health | no reference page |
| `GET /api/v1/auth/me` | Authentication | Get the authenticated user | no reference page |
| `GET /api/v1/datas/advanced-parameters/{id}` | Live analysis, Data API | Get advanced match parameters | SMRT Stats API: page `endpoint-advanced-parameters` |
| `GET /api/v1/datas/bio/{competition_id}/{season_id}` | Data API | Get competition and season biographies | SMRT Stats API: page `endpoint-competition-bio` |
| `GET /api/v1/datas/competition` | Data API | Get a competition by query parameter | SMRT Stats API: page `endpoint-competition-by-query` |
| `GET /api/v1/datas/competition-delta` | Data API | List competition changes | SMRT Stats API: page `endpoint-competition-delta` |
| `GET /api/v1/datas/competition-null` | Data API | List matches without a competition | SMRT Stats API: page `endpoint-competition-null` |
| `GET /api/v1/datas/competitions` | Data API | List competitions | SMRT Stats API: page `endpoint-competitions` |
| `GET /api/v1/datas/competitions/{competition_id}` | Data API | Get a competition by ID | SMRT Stats API: page `endpoint-competition` |
| `GET /api/v1/datas/countries` | Data API | List countries | SMRT Stats API: page `endpoint-countries` |
| `GET /api/v1/datas/db` | Data API | Get database health status | SMRT Stats API: page `endpoint-database-health` |
| `GET /api/v1/datas/events/live/{id}` | Live analysis, Data API | Get live match events | SMRT Stats API: page `endpoint-live-events` |
| `GET /api/v1/datas/events/stats/{match_id}` | Data API | Get event statistics | SMRT Stats API: page `endpoint-event-statistics` |
| `GET /api/v1/datas/events/{id}` | Data API | Get match event feed | SMRT Stats API: page `endpoint-events` |
| `GET /api/v1/datas/fixtures/{season_id}` | Data API | List fixtures for a season | SMRT Stats API: page `endpoint-fixtures` |
| `GET /api/v1/datas/live-analysis/{id}` | Live analysis, Data API | Get the live analysis of a match | SMRT Stats API: page `endpoint-live-analysis` |
| `GET /api/v1/datas/match-delta` | Data API | List match changes | SMRT Stats API: page `endpoint-match-delta` |
| `GET /api/v1/datas/player-delta` | Data API | List player changes | SMRT Stats API: page `endpoint-player-delta` |
| `GET /api/v1/datas/player-statistics/{match_id}` | Data API | Get player parameter statistics for a match | SMRT Stats API: page `endpoint-match-player-statistics` |
| `GET /api/v1/datas/player-stats/{player_id}/{competition_id}` | Data API | Get player statistics in a competition | SMRT Stats API: page `endpoint-player-statistics` |
| `GET /api/v1/datas/players` | Data API | List players | SMRT Stats API: page `endpoint-players` |
| `GET /api/v1/datas/players/search` | Data API | Search players | SMRT Stats API: page `endpoint-player-search` |
| `GET /api/v1/datas/players/{id}` | Data API | Get player details | SMRT Stats API: page `endpoint-player` |
| `GET /api/v1/datas/season-delta` | Data API | List season changes | SMRT Stats API: page `endpoint-season-delta` |
| `GET /api/v1/datas/squad/{match_id}` | Data API | Get a match squad | SMRT Stats API: page `endpoint-squad` |
| `GET /api/v1/datas/stats/{id}/{entity}` | Data API | Get match statistics | SMRT Stats API: page `endpoint-match-statistics` |
| `GET /api/v1/datas/team-delta` | Data API | List team changes | SMRT Stats API: page `endpoint-team-delta` |
| `GET /api/v1/datas/team-statistics/{match_id}` | Data API | Get team parameter statistics for a match | SMRT Stats API: page `endpoint-match-team-statistics` |
| `GET /api/v1/datas/teams` | Data API | List teams | SMRT Stats API: page `endpoint-teams` |
| `GET /api/v1/datas/teams/{id}` | Data API | Get team details | SMRT Stats API: page `endpoint-team` |
| `GET /api/v1/datas/video-delta` | Data API | List video changes | SMRT Stats API: page `endpoint-video-delta` |
| `GET /api/v1/datas/year-season` | Data API | List year seasons | SMRT Stats API: page `endpoint-year-seasons` |
| `GET /api/v1/advanced-videos/{match_id}` | Advanced Video API | Get advanced match video data | SMRT Stats API: page `endpoint-advanced-match-video` |
| `GET /api/v1/videos/events/video/{match_id}` | Video API | Get video events for a match | SMRT Stats API: page `endpoint-video-events` |
| `GET /api/v1/videos/fixturesv/{season_id}` | Video API | List fixtures with available videos | SMRT Stats API: page `endpoint-video-fixtures` |
| `GET /api/v1/videos/{match_id}` | Video API | Get match video data | SMRT Stats API: page `endpoint-match-video` |

## Where to start

- **Competitions and seasons:** `GET /api/v1/datas/competitions` lists what the
  account can reach. `GET /api/v1/datas/year-season` lists year-season records.
  `GET /api/v1/datas/bio/{competition_id}/{season_id}` returns the competition,
  season, teams and player biographies for one season.
- **Fixtures:** `GET /api/v1/datas/fixtures/{season_id}` returns the season, its
  teams and paginated fixtures, with `matchStatus` (see the match status codes in
  the fixtures page).
- **One match:** `GET /api/v1/datas/squad/{match_id}` (lineups and formations),
  `GET /api/v1/datas/events/{id}` (event markers with pitch coordinates),
  `GET /api/v1/datas/team-statistics/{match_id}` and
  `GET /api/v1/datas/player-statistics/{match_id}` (every calculated parameter,
  by half, 15-minute period and pitch zone).
- **Live:** `GET /api/v1/datas/live-analysis/{id}` returns the live analysis as one
  document; its `include` parameter picks the sections (`momentum`, `timeline`,
  `dynamics`, `possession`, `lineups`, `players`, `goals`, `discipline`,
  `attacking`). `GET /api/v1/datas/events/live/{id}` is the raw live event feed.
- **Incremental sync:** the change feeds (`competition-delta`, `season-delta`,
  `match-delta`, `team-delta`, `player-delta`, `video-delta`) take `fromDate` and
  `toDate` as `YYYY-MM-DDTHH:MM`. The player, team and video feeds exclude
  soft-deleted records.
- **Video:** `GET /api/v1/videos/{match_id}` (video sources and offsets),
  `GET /api/v1/videos/events/video/{match_id}` (events with video links) and
  `GET /api/v1/advanced-videos/{match_id}` (video with lineups, positions and event
  classifications). `startSec` and `endSec` cut a clip.
