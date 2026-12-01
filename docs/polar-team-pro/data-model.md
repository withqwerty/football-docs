---
source_type: curated
source_url: https://www.polar.com/teampro-api/
archived_url: https://web.archive.org/web/20261130234647/https://www.polar.com/teampro-api/#tocSsportprofileaccelerationzones
upstream_version: Polar TeamPro API v1.1.0
crawled_at: 2026-11-30
---

# Polar Team Pro Data Model

## Resource structure

From the operations and schemas on the TeamPro API v1.1.0 page (read 2026-11-30):

```
user (the coach who authorised the client)
└── teams (team.id)
    ├── players (player_id), with player_number and role
    ├── sport profiles (one per sport): thresholds and zones
    └── team training sessions (trainingSession.id)
        ├── team totals, markers and zone summaries
        └── participants (player_id -> player_session_id)
            └── player training session (player_session_id)
                ├── summary values, samples and rr_intervals
                ├── session_summary (trimmed values)
                └── phase_summaries
players (player_id)
└── player training sessions, TEAM or INDIVIDUAL
```

Every response wraps its result in a `data` property. List responses add a `page`
object (`paginationResponse`). Every schema property on the page is marked "not
required", and the page does not say which ones can be missing or null.

The tables below copy each schema's field names, types and descriptions from the
page. The page's example values are left out. `first_name` and `last_name` are
personal data; the heart rate, RR interval, load and body-composition fields are
health data.

## Units and formats

What the page states about units, by field:

| Field | Unit or format on the page |
|---|---|
| `distance` | metres (team session total) |
| `distance_meters` | metres |
| `in_zone_meters` | metres in the zone |
| `out_of_speed_zones` | metres outside the speed zones |
| `walking_distance_meters` | metres |
| `ascent` | metres |
| `descent` | metres |
| `duration_ms` | milliseconds |
| `recovery_time_ms` | milliseconds |
| `walking_duration_ms` | milliseconds |
| `in_zone` | ISO 8601 duration, for example `PT4S` |
| `out_of_heart_rate_zones` | ISO 8601 duration |
| `out_of_power_zones` | ISO 8601 duration |
| `time` | sample time from the start of the session, as an ISO 8601 duration |
| `calories` | kilocalories |
| `kilocalories` | kilocalories |
| `kilo_calories` | kilocalories |
| `speed_avg_kmh` | km/h (by name; the description gives no unit) |
| `speed_max_kmh` | km/h (by name; the description gives no unit) |
| `speed_zones_kmh` | speed zones, km/h by name |
| `limit` | m/s2 (lower boundary of an acceleration zone) |
| `heart_rate` | sport profile heart rate zones, beats per minute |
| `speed` | sport profile speed zones, kilometres per hour |
| `power` | sport profile power zones, watts |
| `lower_limit` | sport profile zones: inclusive |
| `higher_limit` | sport profile zones: exclusive |
| `created` | `date-time`; the page's examples end in `Z` |
| `record_start_time` | `date-time`; the page's examples carry no UTC offset |
| `trimmed_start_time` | `date-time`, "local time" |

The page does not state units for the heart rate summary fields (`heart_rate_avg`,
`heart_rate_max`, `heart_rate_min`, `heart_rate_average`), the RR fields
(`rr_intervals`, `minimum_rr`, `average_rr`, `maximum_rr`, `rmssd`),
`timezone_offset`, `sprint_threshold`, or the acceleration zone thresholds in
sport profiles. Do not assume them.

## `team`

Returned by `GET /v1/teams`.

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Team id |
| `name` | `string` | Team name |
| `organisation` | `string` | Organisation name |
| `created` | `string(date-time)` | Time when the team is created |
| `modified` | `string(date-time)` | Last time modified |

## `teamDetails`

Returned by `GET /v1/teams/{team_id}`.

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Team id |
| `name` | `string` | Team name |
| `organisation` | `string` | Organisation name |
| `created` | `string(date-time)` | Time when the team is created |
| `modified` | `string(date-time)` | Last time modified |
| `players` | `[player]` | Team players |
| `sport_profiles` | `[teamSportProfile]` | Team sport profiles |

## `player`

An entry of `teamDetails.players`. `first_name` and `last_name` are **personal data**.

| Field | Type | Description |
|---|---|---|
| `player_id` | `string` | Player id |
| `player_number` | `integer(int32)` | Player number |
| `role` | `string` | Player role |
| `first_name` | `string` | Player first name |
| `last_name` | `string` | Player last name |

## `teamSportProfile`

Returned by `GET /v1/teams/{team_id}/sport-profiles` and inside `teamDetails.sport_profiles`. The page gives no enum for `sport`; its examples use `SOCCER`. It does not give the unit of `sprint_threshold`, which depends on `sprint_threshold_type`.

| Field | Type | Description |
|---|---|---|
| `sport` | `string` | Sport type |
| `created` | `string(date-time)` | Time when the sport profile was created |
| `modified` | `string(date-time)` | Time when the sport profile was last modified |
| `sprint_threshold_type` | `string` | Sprint threshold type |
| `sprint_threshold` | `number` | Sprint threshold |
| `gps_state` | `string` | GPS state |
| `muscle_load_setting` | `string` | Is muscle load enabled |
| `heart_rate_zone_type` | `string` | Heart rate zone type |
| `speed_zone_type` | `string` | Speed zone type |
| `power_zone_type` | `string` | Power zone type |
| `zones` | `sportProfileZones` | Sport zones created for the sport profile |
| `acceleration_zones` | `sportProfileAccelerationZones` | Acceleration zones for the sport profile |

Enumerated values:

| Value | Property |
|---|---|
| `ACCELERATION` | `sprint_threshold_type` |
| `SPEED` | `sprint_threshold_type` |
| `OFF` | `gps_state` |
| `ON_NORMAL` | `gps_state` |
| `ON_LONG` | `gps_state` |
| `GPS_ON_10_HZ` | `gps_state` |
| `GPS_ON_MEDIUM` | `gps_state` |
| `OFF` | `muscle_load_setting` |
| `ON` | `muscle_load_setting` |
| `DEFAULT` | `heart_rate_zone_type` |
| `FREE` | `heart_rate_zone_type` |
| `THRESHOLD` | `heart_rate_zone_type` |
| `DEFAULT` | `speed_zone_type` |
| `FREE` | `speed_zone_type` |
| `DEFAULT` | `power_zone_type` |
| `FREE` | `power_zone_type` |

## `sportProfileZones`

| Field | Type | Description |
|---|---|---|
| `heart_rate` | `[sportProfileZone]` | Heart rate zones in beats per minute if sport profile has them. |
| `speed` | `[sportProfileZone]` | Speed zones in kilometers per hour if sport profile has them. |
| `power` | `[sportProfileZone]` | Power zones in watts if sport profile has them. |

## `sportProfileZone`

| Field | Type | Description |
|---|---|---|
| `lower_limit` | `number` | Lower limit of the zone (inclusive) |
| `higher_limit` | `number` | Higher limit of the zone (exclusive) |

## `sportProfileAccelerationZones`

The page does not give a unit for these thresholds.

| Field | Type | Description |
|---|---|---|
| `free_acceleration_zones` | `boolean` | Free acceleration zones in use |
| `acceleration_zones` | `[number]` | List of four acceleration zone thresholds from lowest to highest. |
| `deceleration_zones` | `[number]` | List of four deceleration zone thresholds from lowest to highest. |

## `trainingSession`

Returned by `GET /v1/teams/{team_id}/training_sessions`. The page does not say how `record_start_time`/`record_end_time` differ from `start_time`/`end_time`.

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Training session id |
| `team_id` | `string` | Team id |
| `name` | `string` | Training session name |
| `type` | `string` | Training session type |
| `note` | `string` | Notes from training session |
| `created` | `string(date-time)` | Time when the training session is created |
| `modified` | `string(date-time)` | Last time modified |
| `record_start_time` | `string(date-time)` | Training session record start time |
| `record_end_time` | `string(date-time)` | Training session record end time |
| `start_time` | `string(date-time)` | Training session start time |
| `end_time` | `string(date-time)` | Training session end time |
| `latitude` | `number` | Start latitude of the training session |
| `longitude` | `number` | Start longitude of the training session |
| `sport` | `string` | Sport type |

Enumerated values:

| Value | Property |
|---|---|
| `TRAINING` | `type` |
| `DRILL` | `type` |
| `TEST` | `type` |
| `GAME` | `type` |
| `MATCH` | `type` |
| `STRENGTH AND CONDITION` | `type` |
| `OTHER` | `type` |

## `trainingSessionDetails`

Returned by `GET /v1/teams/training_sessions/{training_session_id}`. It has every `trainingSession` field plus team totals and lists. The page lists `type` values for `trainingSession` only. The page does not give a unit for `heart_rate_average`, and does not define `training_load`, `cardio_load` or `cardio_load_interpretation`.

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Training session id |
| `team_id` | `string` | Team id |
| `name` | `string` | Training session name |
| `type` | `string` | Training session type |
| `note` | `string` | Notes from training session |
| `created` | `string(date-time)` | Time when the training session is created |
| `modified` | `string(date-time)` | Last time modified |
| `record_start_time` | `string(date-time)` | Training session record start time |
| `record_end_time` | `string(date-time)` | Training session record end time |
| `start_time` | `string(date-time)` | Training session start time |
| `end_time` | `string(date-time)` | Training session end time |
| `latitude` | `number` | Start latitude of the training session |
| `longitude` | `number` | Start longitude of the training session |
| `sport` | `string` | Sport type |
| `arena` | `string` | Game arena |
| `distance` | `number` | Distance of the training session in meters |
| `kilocalories` | `number` | Calorie consumption of the training session in kilocalories |
| `training_load` | `number` | Training load of the training session |
| `heart_rate_average` | `number` | Average heart rate of the training session |
| `cardio_load` | `number` | Cardio load of the training session |
| `cardio_load_interpretation` | `number` | Cardio load interpretation of the training session |
| `participants` | `[participant]` | [Training session participant.] |
| `markers` | `[marker]` | [Training session marker.i] |
| `heart_rate_zones` | `[team_training_heart_rate_zone]` | List of heart rate zones. |
| `speed_zones_kmh` | `[team_training_speed_zone_kmh]` | List of speed zones. |
| `power_zones` | `[team_training_power_zone]` | List of power zones. |

## `participant`

An entry of `trainingSessionDetails.participants`. `player_session_id` is the id the player session endpoints take.

| Field | Type | Description |
|---|---|---|
| `player_id` | `string` | Player id |
| `player_number` | `integer(int32)` | Player number |
| `role` | `string` | Player role |
| `player_session_id` | `string` | Player training session id |

## `marker`

An entry of `trainingSessionDetails.markers`.

| Field | Type | Description |
|---|---|---|
| `start_time` | `string(date-time)` | Start time of the marker |
| `end_time` | `string(date-time)` | End time of the marker |
| `marker_type` | `string` | Marker type |
| `name` | `string` | Marker name |
| `note` | `string` | Marker note |

Enumerated values:

| Value | Property |
|---|---|
| `PHASE` | `marker_type` |
| `NOTE` | `marker_type` |
| `RECOVERY` | `marker_type` |

## `team_training_heart_rate_zone`

| Field | Type | Description |
|---|---|---|
| `index` | `integer` | Zone list index |
| `lower_limit` | `integer` | Lower heart-rate boundary of the zone |
| `higher_limit` | `integer` | Upper heart-rate boundary of the zone |
| `in_zone` | `string` | Time duration spent in the zone ISO 8601 |
| `in_zone_meters` | `number` | Distance in meters in the zone |

## `team_training_speed_zone_kmh`

| Field | Type | Description |
|---|---|---|
| `index` | `integer` | Zone list index |
| `lower_limit` | `integer` | Lower speed boundary of the zone |
| `higher_limit` | `integer` | Upper speed boundary of the zone |
| `in_zone` | `string` | Time duration spent in the zone ISO 8601 |
| `in_zone_meters` | `number` | Distance in meters in the zone |

## `team_training_power_zone`

| Field | Type | Description |
|---|---|---|
| `index` | `integer` | Zone list index |
| `lower_limit` | `integer` | Lower power boundary of the zone |
| `higher_limit` | `integer` | Upper power boundary of the zone |
| `in_zone` | `string` | Time duration spent in the zone ISO 8601 |
| `in_zone_muscle_load` | `number` | Muscle load in the zone |

## `playerTrainingSession`

Returned by `GET /v1/players/{player_id}/training_sessions`. The page does not give the unit of `timezone_offset`.

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Player training session id |
| `type` | `string` | Type of the training session. TEAM for team training session and INDIVIDUAL for players' personal training session. |
| `created` | `string(date-time)` | Time when the training session is created |
| `modified` | `string(date-time)` | Last time modified |
| `sport` | `string` | Sport type |
| `name` | `string` | Training session name |
| `feeling` | `string` | Training session feeling |
| `note` | `string` | Training session note |
| `latitude` | `number` | Start latitude of the training session |
| `longitude` | `number` | Start longitude of the training session |
| `start_time` | `string(date-time)` | Start time of the training session |
| `stop_time` | `string(date-time)` | End time of the training session |
| `duration_ms` | `number` | Duration in milliseconds |
| `timezone_offset` | `integer` | Timezone offset for training session |

Enumerated values:

| Value | Property |
|---|---|
| `TEAM` | `type` |
| `INDIVIDUAL` | `type` |
| `BAD` | `feeling` |
| `NOT_GOOD` | `feeling` |
| `OKAY` | `feeling` |
| `GREAT` | `feeling` |
| `AWESOME` | `feeling` |

## `playerTrainingSessionDetails`

Returned by `GET /v1/training_sessions/{player_session_id}`. `samples` and `rr_intervals` depend on the `samples` query parameter. The page does not give units for `heart_rate_max`, `heart_rate_avg`, `rr_intervals` or `running_index`, and does not define `training_load`, `cardio_load` or `muscle_load`.

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Player training session id |
| `type` | `string` | Type of the training session. TEAM for team training session and INDIVIDUAL for players personal training session. |
| `created` | `string(date-time)` | Time when the training session is created |
| `modified` | `string(date-time)` | Time when the training session is modified last |
| `name` | `string` | Training session name |
| `feeling` | `string` | Training session feeling |
| `note` | `string` | Training session note |
| `latitude` | `number` | Start latitude of the training session |
| `longitude` | `number` | Start longitude of the training session |
| `start_time` | `string(date-time)` | Start time of the training session |
| `stop_time` | `string(date-time)` | End time of the training session |
| `duration_ms` | `number` | Duration in milliseconds |
| `calories` | `number` | Training session calorie consumption in kilocalories |
| `distance_meters` | `number` | Distance in meters |
| `training_load` | `number` | Training load of the training session |
| `training_benefit` | `string` | Training benefit of the training session |
| `cardio_load` | `number` | Cardio load of the training session |
| `muscle_load` | `number` | Muscle load of the training session |
| `recovery_time_ms` | `number` | Recovery time in milliseconds |
| `fat_percentage` | `integer` | Fat percentage |
| `carbo_percentage` | `integer` | Carbohydrate percentage |
| `protein_percentage` | `integer` | Protein percentage |
| `heart_rate_max` | `integer` | Maximum heart rate of the training session |
| `heart_rate_avg` | `integer` | Average heart rate of the training session |
| `sport` | `string` | Sport type |
| `running_index` | `integer` | Running index value from training session |
| `ascent` | `number` | Ascent in meters |
| `descent` | `number` | Descent in meters |
| `walking_duration_ms` | `number` | Walking duration in milliseconds |
| `walking_distance_meters` | `number` | Walking distance in meters |
| `sprint_counter` | `integer` | Sprint count. |
| `product` | `string` | Product used to save the training session |
| `samples` | `trainingSessionSamples` | Sample model contains two properties, fields and values. Fields contains list of sample types which are available in values. Values contains list of sample value lists. Each sample value list has duration as first item which tells the record time (from the beginning of the training) of the samples. Next values in array contains the sample value itself. |
| `rr_intervals` | `[integer]` | List of rr-intervals. |

Enumerated values:

| Value | Property |
|---|---|
| `TEAM` | `type` |
| `INDIVIDUAL` | `type` |
| `BAD` | `feeling` |
| `NOT_GOOD` | `feeling` |
| `OKAY` | `feeling` |
| `GREAT` | `feeling` |
| `AWESOME` | `feeling` |
| `NONE` | `training_benefit` |
| `RECOVERY_TRAINING` | `training_benefit` |
| `BASIC_TRAINING` | `training_benefit` |
| `BASIC_TRAINING_LONG` | `training_benefit` |
| `BASIC_AND_STEADY_STATE_TRAINING` | `training_benefit` |
| `BASIC_AND_STEADY_STATE_TRAINING_LONG` | `training_benefit` |
| `STEADY_STATE_TRAINING` | `training_benefit` |
| `STEADY_STATE_AND_BASIC_TRAINING` | `training_benefit` |
| `STEADY_STATE_AND_BASIC_TRAINING_LONG` | `training_benefit` |
| `STEADY_STATE_TRAINING_PLUS` | `training_benefit` |
| `STEADY_STATE_AND_TEMPO_TRAINING` | `training_benefit` |
| `TEMPO_AND_STEADY_STATE_TRAINING` | `training_benefit` |
| `TEMPO_TRAINING` | `training_benefit` |
| `TEMPO_TRAINING_PLUS` | `training_benefit` |
| `TEMPO_AND_MAXIMUM_TRAINING` | `training_benefit` |
| `MAXIMUM_TRAINING` | `training_benefit` |
| `MAXIMUM_AND_TEMPO_TRAINING` | `training_benefit` |
| `MAXIMUM_TRAINING_PLUS` | `training_benefit` |

## `trainingSessionSamples`

The time series inside `playerTrainingSessionDetails.samples`. `fields` names the columns; each list in `values` is one sample row in that column order, and the first item is the record time from the start of the session. The page gives no unit for `speed`, `cadence`, `altitude`, `forward_acceleration` or `power` samples, and no sample rate. Its example rows are 0.1 seconds apart (`PT0S`, `PT0.1S`, `PT0.2S`) and carry `null` in some columns. The page does not say when a value is `null`.

| Field | Type | Description |
|---|---|---|
| `fields` | `[string]` | List of sample types which are present in values property. |
| `values` | `[array]` | List of sample value lists. |

Enumerated values:

| Value | Property | Description |
|---|---|---|
| `time` | `fields` | Timestamp of sample in ISO 8601 string format, starting from 0. |
| `distance` | `fields` | Total distance moved in meters, double. |
| `hr` | `fields` | Heart rate, double. |
| `speed` | `fields` | Current speed, double. |
| `cadence` | `fields` | Current cadence, double. |
| `lat` | `fields` | Location latitude coordinate, double. |
| `lon` | `fields` | Location longitude coordinate, double. |
| `altitude` | `fields` | Location altitude, double. |
| `forward_acceleration` | `fields` | Forward acceleration, double. |
| `power` | `fields` | Current power, integer. |

## `playerTeamTrainingSessionDetails`

Returned by `GET /v1/training_sessions/{player_session_id}/session_summary`. Speeds are in km/h by name (`_kmh`). The page does not give units for the heart rate, RR or `rmssd` fields, and does not define the two `_interpretation` fields.

| Field | Type | Description |
|---|---|---|
| `player_session_id` | `string` | Player training session id |
| `created` | `string(date-time)` | Time when the training session is added to team training session |
| `modified` | `string(date-time)` | Time when the team training session is modified last |
| `trimmed_start_time` | `string(date-time)` | Start time of the team training session - local time |
| `duration_ms` | `number` | Duration of the team training session in milliseconds |
| `distance_meters` | `number` | Distance of the training session in meters |
| `kilo_calories` | `number` | Calorie consumption of the training session in kilocalories |
| `heart_rate_max` | `integer` | Maximum heart rate of the training session |
| `heart_rate_avg` | `integer` | Average heart rate of the training session |
| `heart_rate_min` | `integer` | Minimum heart rate of the training session |
| `heart_rate_max_percent` | `integer` | Maximum heart rate percent of the training session |
| `heart_rate_avg_percent` | `integer` | Average heart rate percent of the training session |
| `heart_rate_min_percent` | `integer` | Minimum heart rate percent of the training session |
| `sprint_counter` | `integer` | Sprint count of the training session. |
| `speed_avg_kmh` | `integer` | Average speed of the training session |
| `speed_max_kmh` | `integer` | Maximum speed of the training session |
| `cadence_avg` | `integer` | Average cadence of the training session |
| `cadence_max` | `integer` | Maximum cadence of the training session |
| `training_load` | `number` | Training load of the training session |
| `cardio_load` | `number` | Cardio load of the training session |
| `muscle_load` | `number` | Muscle load of the training session |
| `heart_rate_zones` | `[heart_rate_zone]` | List of heart rate zones. |
| `speed_zones_kmh` | `[speed_zone_kmh]` | List of speed zones. |
| `acceleration_zones_ms2` | `[acceleration_zone_ms2]` | List of acceleration zones. |
| `power_zones` | `[power_zone]` | List of power zones. |
| `out_of_heart_rate_zones` | `string` | Time duration spent outside zones ISO 8601 |
| `out_of_speed_zones` | `number` | Distance in meters outside zones |
| `out_of_power_zones` | `string` | Time duration spent outside zones ISO 8601 |
| `minimum_rr` | `integer` | Minimum RR interval |
| `average_rr` | `integer` | Average RR interval |
| `maximum_rr` | `integer` | Maximum RR interval |
| `rmssd` | `integer` | RMSSD value |
| `cardio_load_interpretation` | `integer` | Cardio load interpretation |
| `muscle_load_interpretation` | `integer` | Muscle load interpretation |

## `playerTeamTrainingSessionPhaseSummary`

Each entry of `GET /v1/training_sessions/{player_session_id}/phase_summaries`. The page lists the same fields as `playerTeamTrainingSessionDetails`.

## `heart_rate_zone`

Used by `playerTeamTrainingSessionDetails` and the phase summaries.

| Field | Type | Description |
|---|---|---|
| `index` | `integer` | Zone list index |
| `lower_limit` | `integer` | Lower heart-rate boundary of the zone |
| `higher_limit` | `integer` | Upper heart-rate boundary of the zone |
| `in_zone` | `string` | Time duration spent in the zone ISO 8601 |

## `speed_zone_kmh`

Used by `playerTeamTrainingSessionDetails` and the phase summaries.

| Field | Type | Description |
|---|---|---|
| `index` | `integer` | Zone list index |
| `lower_limit` | `integer` | Lower speed boundary of the zone |
| `higher_limit` | `integer` | Upper speed boundary of the zone |
| `in_zone_meters` | `number` | Distance in meters in the zone |

## `power_zone`

Used by `playerTeamTrainingSessionDetails` and the phase summaries.

| Field | Type | Description |
|---|---|---|
| `index` | `integer` | Zone list index |
| `lower_limit` | `integer` | Lower power boundary of the zone |
| `higher_limit` | `integer` | Upper power boundary of the zone |
| `in_zone` | `string` | Time duration spent in the zone ISO 8601 |
| `in_zone_muscle_load` | `number` | Muscle load in the zone |

## `acceleration_zone_ms2`

Used by `playerTeamTrainingSessionDetails` and the phase summaries.

| Field | Type | Description |
|---|---|---|
| `limit` | `integer` | Lower acceleration boundary of the zone in m/s2 |
| `counter` | `number` | Acceleration count of current acceleration zone |

## `paginationQuery`

Sent as `?page=...&per_page=...` on list operations. The default page size is 20.

| Field | Type | Description |
|---|---|---|
| `page` | `integer` | Page number, starting from 0 |
| `per_page` | `integer` | Number of elements to be returned per page. Value must be between 1 and 100. |

## `paginationResponse`

The `page` object on list responses.

| Field | Type | Description |
|---|---|---|
| `per_page` | `integer` | Items per page |
| `total_elements` | `integer` | Total number of items |
| `page_number` | `integer` | Number of the current page |
| `total_pages` | `integer` | Total number of pages |
