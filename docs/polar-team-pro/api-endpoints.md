---
source_type: curated
source_url: https://www.polar.com/teampro-api/
archived_url: https://web.archive.org/web/20261130234647/https://www.polar.com/teampro-api/#tocSsportprofileaccelerationzones
upstream_version: Polar TeamPro API v1.1.0
crawled_at: 2026-11-30
---

# Polar Team Pro API Endpoints

## Endpoint inventory

All 9 operations on the TeamPro API v1.1.0 page (read 2026-11-30). Call them on
`https://teampro.api.polar.com`, for example
`https://teampro.api.polar.com/v1/teams`. Every operation needs OAuth2 with the
scope `team_read`. The OAuth2 authorisation and token endpoints are on
`https://auth.polar.com`; see Polar Team Pro API access.

| Method | Path | Group on the page | Summary |
|---|---|---|---|
| `GET` | `/v1/teams` | Team | Get teams |
| `GET` | `/v1/teams/{team_id}` | Team | Get team details |
| `GET` | `/v1/teams/{team_id}/sport-profiles` | Team | Get team sport profiles |
| `GET` | `/v1/teams/{team_id}/training_sessions` | Team training sessions | Get team training sessions |
| `GET` | `/v1/teams/training_sessions/{training_session_id}` | Team training sessions | Get team training session details |
| `GET` | `/v1/players/{player_id}/training_sessions` | Player training sessions | Get player training sessions |
| `GET` | `/v1/training_sessions/{player_session_id}` | Player training sessions | Get player training session details |
| `GET` | `/v1/training_sessions/{player_session_id}/session_summary` | Player training sessions | Get player team training session trimmed values |
| `GET` | `/v1/training_sessions/{player_session_id}/phase_summaries` | Player training sessions | Get player team training session phase summaries |

The page documents no write operations, no webhooks and no live (in-session)
stream.

## `GET /v1/teams`

Lists the teams the authorising user can see.

Parameters:

- `pagination` (query, `paginationQuery`, optional): `page` and `per_page`.

Responses:

- `200` List of teams: `data` is an array of `team`; `page` is a
  `paginationResponse`.

## `GET /v1/teams/{team_id}`

Returns one team with its roster and sport profiles.

Parameters:

- `team_id` (path, string, required): the team id to get.

Responses:

- `200` Team details: `data` is a `teamDetails` (team fields plus `players` and
  `sport_profiles`).
- `404` "Given team_id doesn't match any of user's teams."

## `GET /v1/teams/{team_id}/sport-profiles`

Returns the team's sport profiles: sprint threshold, GPS state, muscle load setting,
and heart-rate, speed, power and acceleration zones.

Parameters:

- `team_id` (path, string, required).

Responses:

- `200` `data` is an array of `teamSportProfile`.
- `404` "Given team_id doesn't match any of user's teams."

## `GET /v1/teams/{team_id}/training_sessions`

Lists a team's training sessions.

Parameters:

- `team_id` (path, string, required).
- `since` (query, date-time, optional): sessions with `record_start_time` greater
  than this value.
- `until` (query, date-time, optional): sessions with `record_start_time` less than
  this value.
- `pagination` (query, `paginationQuery`, optional).

Responses:

- `200` `data` is an array of `trainingSession`; `page` is a `paginationResponse`.
- `404` "Given team_id doesn't match any of users's teams."

## `GET /v1/teams/training_sessions/{training_session_id}`

Returns one team training session with its team totals, participants, markers and
zone summaries. Each participant carries the `player_session_id` used by the player
session endpoints.

Parameters:

- `training_session_id` (path, string, required).

Responses:

- `200` `data` is a `trainingSessionDetails`.
- `404` "Given training_session_id doesn't match any of user's training sessions."

## `GET /v1/players/{player_id}/training_sessions`

Lists one player's training sessions. The page says: "Only training sessions that
are done during time the player has been linked to team roster will be visible
here."

Parameters:

- `player_id` (path, string, required).
- `since` (query, date-time, optional): sessions with `start_time` greater than this
  value.
- `until` (query, date-time, optional): sessions with `start_time` less than this
  value.
- `type` (query, string, optional): `ALL`, `TEAM` or `INDIVIDUAL` ("Return all,
  individual or team training sessions"). The page does not give a default.
- `pagination` (query, `paginationQuery`, optional).

Responses:

- `200` `data` is an array of `playerTrainingSession`; `page` is a
  `paginationResponse`.
- `404` "Given player_id doesn't match any of user's players."

## `GET /v1/training_sessions/{player_session_id}`

Returns one player's training session: summary values, and, when asked for,
time series samples and RR intervals.

Parameters:

- `player_session_id` (path, string, required).
- `samples` (query, string, optional): "Include requested samples in response.
  Possible values are "all" or comma-separated list from "distance", "location",
  "hr", "speed", "cadence", "altitude", "forward_acceleration", "rr"."

Responses:

- `200` `data` is a `playerTrainingSessionDetails`.
- `404` "Given player_session_id doesn't match any of user's training sessions."

The `samples` values are request names, not all of them are column names in the
response. The response's `samples.fields` enum lists `time`, `distance`, `hr`,
`speed`, `cadence`, `lat`, `lon`, `altitude`, `forward_acceleration` and `power`;
RR intervals come back in the separate `rr_intervals` array. The page does not map
`location` to `lat` and `lon`, and lists no `samples` value that asks for `power`.

## `GET /v1/training_sessions/{player_session_id}/session_summary`

The page's summary is "Get player team training session trimmed values". It does
not define the trimming further. The response field `trimmed_start_time` is
described as "Start time of the team training session - local time".

Parameters:

- `player_session_id` (path, string, required).

Responses:

- `200` `data` is a `playerTeamTrainingSessionDetails`.
- `404` "Given player_session_id doesn't match any of user's training sessions."

## `GET /v1/training_sessions/{player_session_id}/phase_summaries`

The page's summary is "Get player team training session phase summaries", and the
response is a "List of player team training phase summaries". Each entry has the
same fields as the `session_summary` response.

Parameters:

- `player_session_id` (path, string, required).

Responses:

- `200` `data` is an array of `playerTeamTrainingSessionPhaseSummary`.
- `404` "Given player_session_id doesn't match any of user's training sessions."

The page does not say how a phase summary links to a `PHASE` marker on the team
session: `playerTeamTrainingSessionPhaseSummary` has no phase name or marker field.
