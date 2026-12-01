---
source_type: curated
source_url: https://www.polar.com/teampro-api/
archived_url: https://web.archive.org/web/20261130234647/https://www.polar.com/teampro-api/#tocSsportprofileaccelerationzones
upstream_version: Polar TeamPro API v1.1.0
crawled_at: 2026-11-30
---

# Polar Team Pro Identity Surfaces

## ID fields in the Polar Team Pro API

From the schemas and path parameters on the TeamPro API v1.1.0 page (read
2026-11-30). Every ID is a `string`.

| Entity | ID field | Where it appears |
|---|---|---|
| Team | `id` in `team` and `teamDetails`; `team_id` | `GET /v1/teams` list; `team_id` on `trainingSession` and `trainingSessionDetails`; `team_id` path parameter |
| Player | `player_id` | `player` (team roster), `participant`; `player_id` path parameter |
| Team training session | `id` in `trainingSession` and `trainingSessionDetails` | `training_session_id` path parameter |
| Player training session | `id` in `playerTrainingSession` and `playerTrainingSessionDetails`; `player_session_id` | `participant`, `playerTeamTrainingSessionDetails`, the phase summaries; `player_session_id` path parameter |

Notes from the page:

- The examples show 8-character alphanumeric IDs for teams, players, team sessions
  and player sessions. The page does not document an ID format.
- A team training session links to each player's session through
  `trainingSessionDetails.participants`, which pairs `player_id` with
  `player_session_id`.
- `GET /v1/players/{player_id}/training_sessions` returns `TEAM` and `INDIVIDUAL`
  sessions. Its `id` values are player session IDs: the same value the player
  session endpoints take as `player_session_id`.
- The page says a player's list holds only sessions "done during time the player
  has been linked to team roster".
- `player_number` (`integer(int32)`) and `role` (`string`) are roster attributes,
  not identifiers. The page does not list `role` values; its examples use
  position names.
- Team training session `type` (`TRAINING`, `DRILL`, `TEST`, `GAME`, `MATCH`,
  `STRENGTH AND CONDITION`, `OTHER`) tells matches from training. The page does not
  say how `GAME` and `MATCH` differ.

## Joining Polar Team Pro data to football data providers

The page documents no field that holds an ID from another provider, no external or
custom player ID, and no fixture or match ID. A club needs its own mapping:

- Players: map `player_id` to the club's own player IDs. `first_name`,
  `last_name` and `player_number` can help a person build the map, but they are
  not stable keys.
- Matches: filter team training sessions on `type` (`MATCH` or `GAME`), then match
  on `start_time` and `end_time` to the fixture's kick-off. `name`, `note` and
  `arena` are free text.
- Time zones: `trimmed_start_time` is described as local time,
  `playerTrainingSession` has a `timezone_offset` with no unit given, and the
  page's `record_start_time` examples carry no UTC offset. Check the offset
  before joining on time.

## Personal data in identity fields

`player` carries `first_name` and `last_name`. These are personal data. Do not use
them as join keys, and keep them out of logs and shared datasets.
