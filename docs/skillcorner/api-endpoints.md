---
source_url: https://www.skillcorner.com/apidocs.json
archived_url: https://web.archive.org/web/20261125124623/https://www.skillcorner.com/apidocs.json
source_type: crawled
upstream_version: SkillCorner API (OpenAPI 3.1)
crawled_at: 2026-08-31
---

# SkillCorner API Endpoints

48 `GET` endpoints (spec fetched on 2026-11-24) under base `https://skillcorner.com/api`. All require auth (Basic or `?token=`; see [api-access.md](api-access.md)). Paths below are relative to `/api`.

## Master data

| Endpoint | Returns |
|---|---|
| `GET /competitions/` | Competitions |
| `GET /competitions/{competition_id}/editions/` | Editions of a competition |
| `GET /competitions/{competition_id}/rounds/` | Rounds of a competition |
| `GET /competition_editions/` | Competition editions (`{id, competition, season, name}`) |
| `GET /seasons/` | Seasons (`{id, start_year, end_year, name}`) |
| `GET /teams/` · `GET /teams/{team_id}/` | Teams (`{id, name, coach, stadium, players}`) |
| `GET /players/` · `GET /players/{player_id}/` | Players (`{id, first_name, last_name, short_name, birthday, trackable_object, gender}`) |
| `GET /roles/` | Player roles (`{id, position_group, name, acronym}`) |
| `GET /matches/` | Matches (rich filters incl. per-product `*_last_modified__gte`) |
| `GET /matches/custom/` | Customer-specific match list |
| `GET /data_collections/` · `GET /data_collections/custom/` | Which data products exist per match |

## Match metadata & tracking

| Endpoint | Returns |
|---|---|
| `GET /match/{match_id}/` | Match metadata (teams, score, lineups, `pitch_length`/`pitch_width`, `home_team_side`, periods, referees) |
| `GET /match/{match_id}/data_collection/` | Data products available for the match |
| `GET /match/{match_id}/tracking/` | **Tracking file** (`file_format` ∈ jsonl/fifa-xml/fifa-data/parquet; `data_version` ∈ 3.0/4.0, default 3.0; `frame_rate` ∈ 10/25, see below) |

### `frame_rate` and tracking data version 4.0

`GET /match/{match_id}/tracking/` and `GET /match/{match_id}/custom/tracking/` take a `frame_rate` query parameter (string, `10` or `25`, default `10`), described as "Resolution of the tracking data in frame per second (fps), only availabe if data_version >= 4.0". The `file_format` description names "a flat parquet (one row per frame per entity, only available for data_version >= 4.0)".

The spec fetched on 2026-11-24 makes these selectable: the `data_version` enum is `3.0` and `4.0` (default still `3.0`, "the current version"), and the `file_format` enum adds `parquet` to `jsonl`, `fifa-xml` and `fifa-data`. The spec fetched on 2026-11-16 described 4.0, 25 fps and parquet but listed only `3.0` and the three older formats.

## Dynamic events (per match, CSV downloads)

`file_format`, `data_version`, `period_starts`, `ignore_dynamic_events_check`.

| Endpoint | Event stream |
|---|---|
| `GET /match/{match_id}/dynamic_events/` | All dynamic events |
| `GET /match/{match_id}/dynamic_events/off_ball_runs/` | Off-ball runs |
| `GET /match/{match_id}/dynamic_events/on_ball_engagements/` | On-ball engagements (pressures/defensive actions) |
| `GET /match/{match_id}/dynamic_events/passing_options/` | Passing options |
| `GET /match/{match_id}/dynamic_events/phases_of_play/` | Phases of play |
| `GET /match/{match_id}/dynamic_events/player_possessions/` | Player possessions |

## Game Intelligence metrics (aggregated JSON)

Aggregated with `group_by`, `average_per`, `order_by`, `variants`, plus the standard entity/date/age filters. Available globally and per-match.

| Endpoint | Metric set |
|---|---|
| `GET /metrics/game_intelligence/in_possession/off_ball_runs/` | Off-ball run metrics |
| `GET /metrics/game_intelligence/in_possession/passes/` | Passing metrics |
| `GET /metrics/game_intelligence/in_possession/passing_options/` | Passing-option metrics |
| `GET /metrics/game_intelligence/in_possession/player_possessions/` | Player-possession metrics |
| `GET /metrics/game_intelligence/out_of_possession/on_ball_engagements/` | On-ball-engagement metrics |
| `GET /match/{match_id}/metrics/game_intelligence/in_possession/off_ball_runs/` | …per match (off_ball_runs) |
| `GET /match/{match_id}/metrics/game_intelligence/in_possession/passes/` | …per match (passes) |
| `GET /match/{match_id}/metrics/game_intelligence/in_possession/passing_options/` | …per match (passing_options) |
| `GET /match/{match_id}/metrics/game_intelligence/in_possession/player_possessions/` | …per match (player_possessions) |
| `GET /match/{match_id}/metrics/game_intelligence/out_of_possession/on_ball_engagements/` | …per match (on_ball_engagements) |

## Physical data

| Endpoint | Returns |
|---|---|
| `GET /physical/` | Aggregated physical metrics (see [physical-data.md](physical-data.md)) |
| `GET /physical/referee/` | Physical v4 main-referee metrics: "one record per main referee and match (data_version 4.0 only)". Cursor-paginated (`after`, `cursor_after`) |
| `GET /match/{match_id}/physical_events/` | Physical v4 physical events of one match (`data_version` `4.0` only): `file_format` ∈ csv (default)/json/sportscode-xml/matchtracker-xml/focus-json; `frame_rate` ∈ 10/25 ("csv and json only"); `period_starts` syncs the video formats |
| `GET /match/{match_id}/physical/` | "The physical data of one match, every player at once", with human-readable column names (`data_version` ∈ 3.0.2/3.0.3/4.0, default 3.0.3; `response_format` ∈ csv/json/nested_json, default `csv`, `nested_json` 4.0 only). Added in the spec fetched on 2026-11-30 |
| `GET /match/{match_id}/custom/physical/` | Customer physical feed for a match (`data_version` ∈ 3.0.2/3.0.3/4.0, default 3.0.3; `response_format` ∈ csv/json/nested_json, default `csv`, `nested_json` 4.0 only; `feed_type` ∈ broadcast/clean_feed/tactical) |
| `GET /match/{match_id}/custom/physical/referee/` | Physical v4 main referee of one match, "with every breakdown at once and no normalisation" (`data_version` `4.0` only; CSV by default) |
| `GET /match/{match_id}/custom/physical_events/` | Physical v4 physical events from the custom provider's feed, in the formats of `physical_events/` |

The spec fetched on 2026-11-16 had dropped `feed_type` from `custom/physical/`; the spec fetched on 2026-11-24 lists it again: "If omitted: tactical, then clean_feed, then broadcast". The same spec drops `small_json` from `custom/physical/` (it remains on `/physical/` for data_version 3.x).

## Custom (per-match, customer-specific)

`GET /match/{match_id}/custom/` and beneath it: `data_collection/`, `tracking/`, `physical/`, `physical/referee/`, `physical_events/`, and `dynamic_events/{off_ball_runs,on_ball_engagements,passing_options,phases_of_play,player_possessions}/`.

## Removed (Game Intelligence V1)

The spec fetched on 2026-11-03 no longer lists the Game Intelligence V1 endpoints: `/beta/out_of_possession/`, `/in_possession/off_ball_runs/`, `/in_possession/on_ball_pressures/`, `/in_possession/passes/`, and their per-match forms under `/match/{match_id}/custom/` (`out_of_possession/` and `in_possession/{off_ball_runs,on_ball_pressures,passes}/`). The earlier spec described V1 as "no longer generated for new matches". Use the V2 `dynamic_events` and `metrics/game_intelligence` endpoints above.
