---
source_type: curated
source_url: https://docs.connect.catapultsports.com/reference/getallactivities
archived_url: https://web.archive.org/web/20261201001228/https://docs.connect.catapultsports.com/reference/getallactivities
upstream_version: OpenField Connect v6 API 6.0.0 (OpenAPI 3.0.0)
crawled_at: 2026-12-09
---

# Catapult Data Model

## Resource structure

From the reference pages' category notes and the spec's paths:

```
OpenField account (customer)
├── teams (team id) ── athletes over time (TeamHistory)
├── athletes (athlete id) ── position, tags
├── activities (activity id), at a venue, labelled with tags
│   ├── periods (period id)
│   │   └── period athletes ── sensor, efforts, events per athlete
│   ├── activity athletes ── device info (device id) ── sensor, efforts, events
│   └── annotations (annotation id), grouped by annotation category
├── parameters (metric definitions, slug) ── summary stats via POST /stats
├── tags (tag id) by tag type
├── venues (venue id) ── venue fields
├── threshold sets
└── webhook configs ── webhook events
```

The Activities page says activities are "sometimes referred to as Sessions" and
"represent games/matches or training sessions". Periods are "sometimes referred to
as Drills or Splits". Athletes are "sometimes referred to as Players". Parameters
are "sometimes referred to as Metrics".

## How these tables were made

Catapult's reference pages each embed the OpenAPI definition of one operation, with
every schema written inline and named only by its `title`. The assembled document is
in `specs/catapult/openapi.json`. Each titled object is shown here under its title,
once; a field whose object has a title shows that title as its type. Objects with no
title are shown under the field that holds them.

The tables copy each field's type and the spec's description and enum values. The
spec's example values are left out. Fields marked **Personal data** identify a
person or describe their body or location. Most fields have no description in the
spec.

Time fields: the spec describes the activity list filters `start_time` and
`end_time` as "POSIX time in seconds". Periods and annotations split a time into
`start_time` (seconds) and `start_centiseconds`. `created_at` and `modified_at` are
strings with no format in the spec.

## Activities and periods

An activity is a session (a match or a training session). Periods (drills or splits) make up an activity. `GET /activities` returns `ActivityListItem`; `GET /activities/{id}` returns `Activity`; with `include=all` it returns `DeepActivity`. In `ActivityListItem`, `tags` is an array of strings and `tag_list` is an array of `TagItem`. In `Activity` the two are the other way round. The tables show them as the spec gives them.

## `ActivityListItem`

<!-- generated:catapult-schema-activitylistitem start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `game_id` | `string` |  |  |  |  |
| `name` | `string` |  |  | yes |  |
| `start_time` | `integer` |  |  | yes |  |
| `end_time` | `integer` |  |  | yes |  |
| `owner_id` | `string` |  |  | yes |  |
| `athlete_count` | `integer` |  |  | yes |  |
| `period_count` | `integer` |  |  | yes |  |
| `owner` | `User` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
| `is_deleted` | `integer` |  |  |  | Only returned if deleted activities were requested using deleted=1 in query string Values: `0`, `1` |
| `venue` | `object` |  |  |  |  |
| `periods` | array of `object` |  |  | yes |  |
| `activity_athletes` | array of `object` |  |  |  |  |
| `tags` | array of `string` |  |  | yes |  |
| `tag_list` | array of `TagItem` |  |  | yes |  |
| `actdic_status` | `ActDicStatuses` |  |  |  |  |

`venue` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `width` | `integer` |  |  |  |  |
| `length` | `integer` |  |  |  |  |
| `rotation` | `integer` |  |  |  |  |
| `lat` | `number` |  |  |  |  |
| `lng` | `number` |  |  |  |  |

Each `periods` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `start_time` | `number` |  |  |  |  |
| `end_time` | `number` |  |  |  |  |

Each `activity_athletes` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `athlete_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  | **Personal data.** |
| `tags` | array of `TagItem` |  |  |  |  |
| `tags_list` | array of `string` |  |  |  |  |
<!-- generated:catapult-schema-activitylistitem end -->

## `Activity`

<!-- generated:catapult-schema-activity start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `venue_field_id` | `string` |  |  |  |  |
| `period_depth_type_id` | `string` |  |  |  |  |
| `sport_id` | `string` |  |  |  |  |
| `name` | `string` |  |  | yes |  |
| `start_time` | `integer` |  |  | yes |  |
| `end_time` | `integer` |  |  | yes |  |
| `timezone` | `string` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  | yes |  |
| `process_status` | `string` |  |  |  |  |
| `bake_status` | `string` |  |  |  |  |
| `data_start` | `integer` |  |  |  |  |
| `data_end` | `integer` |  |  |  |  |
| `is_injected` | `integer` |  |  | yes |  |
| `owner_id` | `string` |  |  |  |  |
| `athlete_count` | `integer` |  |  |  |  |
| `period_count` | `integer` |  |  |  |  |
| `owner` | `User` |  |  |  |  |
| `tag_list` | array of `string` |  |  |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
| `home_team` | `Team` |  |  |  |  |
| `teams` | array of `Team` |  |  |  |  |
| `venue` | `object` |  |  |  |  |
| `periods` | array of `Period` |  |  |  |  |
| `athletes` | array of `Athlete` |  |  |  |  |
| `actdic_status` | `ActDicStatuses` |  |  |  |  |

`venue` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `width` | `integer` |  |  |  |  |
| `length` | `integer` |  |  |  |  |
| `rotation` | `integer` |  |  |  |  |
| `lat` | `number` |  |  |  |  |
| `lng` | `number` |  |  |  |  |
<!-- generated:catapult-schema-activity end -->

## `ActivityUpdateRequest`

<!-- generated:catapult-schema-activityupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  | Activity name |
| `venue_field_id` | `string` |  |  |  | Venue Field Id the activity relates to |
<!-- generated:catapult-schema-activityupdaterequest end -->

## `DeleteActivitiesRequest`

<!-- generated:catapult-schema-deleteactivitiesrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `ids` | array of `string` |  |  | yes | List of IDs to delete |
<!-- generated:catapult-schema-deleteactivitiesrequest end -->

## `UpdateActivitiesUserRequest`

<!-- generated:catapult-schema-updateactivitiesuserrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `ids` | array of `string` |  |  |  | Array of activity uuids |
<!-- generated:catapult-schema-updateactivitiesuserrequest end -->

## `Period`

<!-- generated:catapult-schema-period start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `activity_id` | `string` |  |  |  |  |
| `period_depth_id` | `string` |  |  |  |  |
| `name` | `string` |  |  | yes |  |
| `start_time` | `number` |  |  | yes | Epoch Timestamp, seconds since 1970-01-01T00:00:00Z |
| `start_centiseconds` | `number` |  |  |  | Centiseconds part of epoch timestamp (hundredths of a second, a number between 0 and 99) |
| `end_time` | `number` |  |  | yes | Epoch Timestamp, seconds since 1970-01-01T00:00:00Z |
| `end_centiseconds` | `number` |  |  |  | Centiseconds part of epoch timestamp (hundredths of a second, a number between 0 and 99) |
| `lft` | `integer` |  |  |  |  |
| `rgt` | `integer` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `is_injected` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `user_id` | `string` |  | yes |  |  |
| `period_athletes` | array of `PeriodAthlete` |  |  |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
<!-- generated:catapult-schema-period end -->

## `PeriodAthlete`

<!-- generated:catapult-schema-periodathlete start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `athlete_id` | `string` |  |  | yes |  |
| `period_id` | `string` |  |  |  |  |
| `is_injected` | `integer` |  |  | yes |  |
| `rotations` | array of `Rotation` |  |  |  |  |
<!-- generated:catapult-schema-periodathlete end -->

## `Rotation`

<!-- generated:catapult-schema-rotation start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `start_time_ms` | `number` |  |  | yes | The start time of the rotation in milliseconds. |
| `end_time_ms` | `number` |  | yes |  | The end time of the rotation in milliseconds. |
<!-- generated:catapult-schema-rotation end -->

## `ActivityPeriod`

<!-- generated:catapult-schema-activityperiod start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `activity_id` | `string` |  |  |  |  |
| `period_depth_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `start_time` | `number` |  |  |  | Epoch Timestamp, seconds since 1970-01-01T00:00:00Z |
| `start_centiseconds` | `number` |  |  |  | Centiseconds part of epoch timestamp (hundredths of a second, a number between 0 and 99) |
| `end_time` | `number` |  |  |  | Epoch Timestamp, seconds since 1970-01-01T00:00:00Z |
| `end_centiseconds` | `number` |  |  |  | Centiseconds part of epoch timestamp (hundredths of a second, a number between 0 and 99) |
| `lft` | `integer` |  |  |  |  |
| `rgt` | `integer` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `is_injected` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `user_id` | `string` |  | yes |  |  |
| `tag_list` | array of `string` |  |  |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
<!-- generated:catapult-schema-activityperiod end -->

## `ActivityPeriodAthlete`

<!-- generated:catapult-schema-activityperiodathlete start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `activity_id` | `string` |  |  |  |  |
| `period_depth_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `start_time` | `number` |  |  |  | Epoch Timestamp, seconds since 1970-01-01T00:00:00Z |
| `start_centiseconds` | `number` |  |  |  | Centiseconds part of epoch timestamp (hundredths of a second, a number between 0 and 99) |
| `end_time` | `number` |  |  |  | Epoch Timestamp, seconds since 1970-01-01T00:00:00Z |
| `end_centiseconds` | `number` |  |  |  | Centiseconds part of epoch timestamp (hundredths of a second, a number between 0 and 99) |
| `lft` | `integer` |  |  |  |  |
| `rgt` | `integer` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `is_injected` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `user_id` | `string` |  | yes |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
| `period_athletes` | array of `object` |  |  |  |  |

Each `period_athletes` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `athlete_id` | `string` |  |  |  |  |
| `is_injected` | `integer` |  |  |  |  |
<!-- generated:catapult-schema-activityperiodathlete end -->

## `DeepActivity`

<!-- generated:catapult-schema-deepactivity start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `game_id` | `string` |  |  | yes |  |
| `name` | `string` |  |  | yes |  |
| `start_time` | `integer` |  |  | yes |  |
| `end_time` | `integer` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
| `is_injected` | `integer` |  |  |  |  |
| `activity_tag_list` | array of `string` |  |  | yes |  |
| `activity_tags` | array of `TagItem` |  |  | yes |  |
| `owner` | `User` |  |  | yes |  |
| `owner_id` | `string` |  |  | yes |  |
| `athletes` | array of `DeepActivityAthlete` |  |  | yes |  |
| `teams` | array of `Team` |  |  | yes |  |
| `periods` | array of `DeepActivityPeriod` |  |  | yes |  |
| `venue` | `object` |  |  | yes |  |

`venue` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `width` | `integer` |  |  |  |  |
| `length` | `integer` |  |  |  |  |
| `rotation` | `integer` |  |  |  |  |
| `lat` | `number` |  |  |  |  |
| `lng` | `number` |  |  |  |  |
<!-- generated:catapult-schema-deepactivity end -->

## `DeepActivityAthlete`

<!-- generated:catapult-schema-deepactivityathlete start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  | **Personal data.** |
| `athlete_tag_list` | array of `string` |  |  |  |  |
| `athlete_tags` | array of `TagItem` |  |  |  |  |
| `participation` | array of `object` |  |  |  |  |
| `flagged_region` | array of `object` |  |  |  |  |
| `activity_participation` | `object` |  |  |  |  |

Each `participation` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `period_id` | `string` |  |  |  |  |
| `participation_tag_list` | array of `string` |  |  |  |  |
| `participation_tags` | array of `TagItem` |  |  |  |  |

Each `flagged_region` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `period_id` | `string` |  |  |  |  |
| `flagged_region_tag_list` | array of `string` |  |  |  |  |
| `flagged_region_tags` | array of `TagItem` |  |  |  |  |

`activity_participation` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `participation_tag_list` | array of `string` |  |  |  |  |
| `participation_tags` | array of `TagItem` |  |  |  |  |
<!-- generated:catapult-schema-deepactivityathlete end -->

## `DeepActivityPeriod`

<!-- generated:catapult-schema-deepactivityperiod start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `start_time` | `number` |  |  |  |  |
| `end_time` | `number` |  |  |  |  |
| `period_tag_list` | array of `string` |  |  |  |  |
| `period_tags` | array of `TagItem` |  |  |  |  |
| `athletes` | array of `Athlete` |  |  |  |  |
<!-- generated:catapult-schema-deepactivityperiod end -->

## Athletes, teams and positions

An athlete (player) is a tracked participant. The Teams page says athletes are associated with teams "for non-overlapping periods of time"; `TeamHistory` holds those spans. `ActivityAthlete` is the shape returned by the activity, period and team athlete lists.

## `Athlete`

<!-- generated:catapult-schema-athlete start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `first_name` | `string` |  |  | yes | **Personal data.** |
| `last_name` | `string` |  |  | yes | **Personal data.** |
| `gender` | `string` |  | yes | yes | **Personal data.** |
| `jersey` | `string` |  |  |  |  |
| `nickname` | `string` |  |  |  | **Personal data.** |
| `height` | `number` |  |  |  | **Personal data.** |
| `weight` | `number` |  |  |  | **Personal data.** |
| `date_of_birth` | `integer` |  |  |  | **Personal data.** |
| `date_of_birth_date` | `string` |  |  | yes | **Personal data.** |
| `velocity_max` | `number` |  |  |  |  |
| `acceleration_max` | `number` |  |  |  |  |
| `heart_rate_max` | `number` |  |  |  | **Personal data.** |
| `player_load_max` | `number` |  |  |  |  |
| `mechanical_power_max` | `number` |  |  |  | Maximum mechanical power in W/kg. Thresholds the relative Mechanical Power band sets. Only meaningful for accounts with the MultidirectionalLoad.Released module; defaults to 45. |
| `image` | `string` |  |  |  | **Personal data.** |
| `image_url` | `string` |  |  |  | **Personal data.** |
| `icon` | `string` |  |  |  |  |
| `stroke_colour` | `string` |  |  |  |  |
| `fill_colour` | `string` |  |  |  |  |
| `trail_colour_start` | `string` |  |  |  |  |
| `trail_colour_end` | `string` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `is_demo` | `boolean` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `tag_list` | array of `string` |  |  |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
| `current_team_id` | `string` |  |  |  |  |
| `max_player_load_per_minute` | `integer` |  |  |  | Defaults to 12 when the athlete has no stored value. |
| `lead_velocity_threshold` | `number` |  | yes |  | Null when the athlete has no stored value. Only on GET /athletes/{id}, POST and PUT. |
| `collision_threshold` | `number` |  | yes |  | Null when the athlete has no stored value. Only on GET /athletes/{id}, POST and PUT. |
| `fmp_player_load_threshold_medium` | `number` |  |  |  | Football movement profile medium Player Load threshold, defaulting to 0.8. Only for accounts with the FootballMovementProfile module, and only on GET /athletes/{id}, POST and PUT. |
| `fmp_player_load_threshold_high` | `number` |  |  |  | Football movement profile high Player Load threshold, defaulting to 1.7. Only for accounts with the FootballMovementProfile module, and only on GET /athletes/{id}, POST and PUT. |
| `position` | `string` |  |  | yes |  |
| `position_id` | `string` |  |  |  |  |
| `position_name` | `string` |  |  | yes |  |
| `team_history` | array of `TeamHistory` |  |  |  |  |
<!-- generated:catapult-schema-athlete end -->

## `ActivityAthlete`

<!-- generated:catapult-schema-activityathlete start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `first_name` | `string` |  |  |  | **Personal data.** |
| `last_name` | `string` |  |  |  | **Personal data.** |
| `jersey` | `string` |  |  |  |  |
| `nickname` | `string` |  |  |  | **Personal data.** |
| `height` | `integer` |  |  |  | **Personal data.** |
| `weight` | `integer` |  |  |  | **Personal data.** |
| `date_of_birth` | `integer` |  |  |  | **Personal data.** |
| `velocity_max` | `number` |  |  |  |  |
| `acceleration_max` | `number` |  |  |  |  |
| `heart_rate_max` | `integer` |  |  |  | **Personal data.** |
| `player_load_max` | `number` |  |  |  |  |
| `image` | `string` |  |  |  | **Personal data.** |
| `icon` | `string` |  |  |  |  |
| `stroke_colour` | `string` |  |  |  |  |
| `fill_colour` | `string` |  |  |  |  |
| `trail_colour_start` | `string` |  |  |  |  |
| `trail_colour_end` | `string` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `activity_athlete_id` | `string` |  |  |  |  |
| `tag_list` | array of `string` |  |  |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
| `position` | `string` |  |  |  |  |
| `position_id` | `string` |  |  |  |  |
| `position_name` | `string` |  |  |  |  |
| `device_info` | `DeviceInfo` |  |  |  |  |
<!-- generated:catapult-schema-activityathlete end -->

## `TeamHistory`

<!-- generated:catapult-schema-teamhistory start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `team_id` | `string` |  |  | yes |  |
| `athlete_id` | `string` |  |  | yes |  |
| `start_time` | `integer` |  |  | yes |  |
| `end_time` | `integer` |  |  | yes |  |
| `current` | `boolean` |  |  | yes |  |
<!-- generated:catapult-schema-teamhistory end -->

## `AthleteCreationParameters`

<!-- generated:catapult-schema-athletecreationparameters start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `first_name` | `string` |  |  | yes | **Personal data.** |
| `last_name` | `string` |  |  | yes | **Personal data.** |
| `gender` | `string` |  |  | yes | **Personal data.** |
| `jersey` | `string` |  |  | yes |  |
| `team_id` | `string` |  |  | yes |  |
| `position_id` | `string` |  |  | yes |  |
| `date_of_birth` | `integer` |  |  |  | **Personal data.** |
| `date_of_birth_date` | `string` |  |  | yes | **Personal data.** |
| `velocity_max` | `number` |  |  |  |  |
| `heart_rate_max` | `number` |  |  |  | **Personal data.** |
| `mechanical_power_max` | `number` |  |  |  | Maximum mechanical power in W/kg, from 1 to 200. Omit it to use the default for new athletes, which GET /settings returns as AthleteProfileMaxMechanicalPower. Ignored unless the account has the MultidirectionalLoad.Released module. |
| `nickname` | `string` |  |  |  | **Personal data.** |
| `height` | `number` |  |  |  | **Personal data.** |
| `weight` | `number` |  |  |  | **Personal data.** |
| `player_load_max` | `number` |  |  |  |  |
| `image` | `string` |  |  |  | **Personal data.** |
| `icon` | `string` |  |  |  | Defaults to helmet. |
| `stroke_colour` | `string` |  |  |  | Defaults to the team's secondary colour. |
| `fill_colour` | `string` |  |  |  | Defaults to the team's primary colour. |
| `max_player_load_per_minute` | `integer` |  | yes |  | Null or 0 stores nothing. minimum: `0` |
| `lead_velocity_threshold` | `number` |  | yes |  | Null or 0 stores nothing. minimum: `0` maximum: `20` |
| `collision_threshold` | `number` |  | yes |  | Null or 0 stores nothing. |
| `fmp_player_load_threshold_medium` | `number` |  | yes |  | One decimal place, below fmp_player_load_threshold_high. Null stores nothing. Ignored unless the account has the FootballMovementProfile module. minimum: `0.2` maximum: `3` |
| `fmp_player_load_threshold_high` | `number` |  | yes |  | One decimal place, above fmp_player_load_threshold_medium. Null stores nothing. Ignored unless the account has the FootballMovementProfile module. minimum: `0.2` maximum: `3` |
<!-- generated:catapult-schema-athletecreationparameters end -->

## `AthleteUpdateRequest`

<!-- generated:catapult-schema-athleteupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `first_name` | `string` |  |  |  | **Personal data.** |
| `last_name` | `string` |  |  |  | **Personal data.** |
| `gender` | `string` |  |  |  | **Personal data.** |
| `position_id` | `string` |  |  |  |  |
| `team_id` | `string` |  |  |  |  |
| `jersey` | `string` |  |  |  |  |
| `nickname` | `string` |  |  |  | **Personal data.** |
| `height` | `integer` |  |  |  | **Personal data.** |
| `weight` | `integer` |  |  |  | **Personal data.** |
| `date_of_birth` | `integer` |  |  |  | **Personal data.** |
| `date_of_birth_date` | `string` |  |  |  | **Personal data.** Leave out to keep the athlete's DOB. When the account hides DOBs, an empty value or 1970-01-01 is ignored, as an empty or 0 `date_of_birth` is, since GET returns no DOB to send back. |
| `velocity_max` | `number` |  |  |  |  |
| `acceleration_max` | `number` |  |  |  |  |
| `heart_rate_max` | `number` |  |  |  | **Personal data.** |
| `player_load_max` | `number` |  |  |  |  |
| `mechanical_power_max` | `number` |  |  |  | Maximum mechanical power in W/kg. Changing it rescales the athlete's relative Mechanical Power band sets. Ignored unless the account has the MultidirectionalLoad.Released module. |
| `max_player_load_per_minute` | `integer` |  | yes |  | Null, 0 or a value equal to the stored one leaves the stored value alone. minimum: `0` |
| `lead_velocity_threshold` | `number` |  | yes |  | Null, 0 or a value equal to the stored one leaves the stored value alone. minimum: `0` maximum: `20` |
| `collision_threshold` | `number` |  | yes |  | Null, 0 or a value equal to the stored one leaves the stored value alone. |
| `fmp_player_load_threshold_medium` | `number` |  | yes |  | One decimal place, below the high threshold (the one sent, else the stored one). Null or a value equal to the stored one leaves the stored value alone. Ignored unless the account has the FootballMovementProfile module. minimum: `0.2` maximum: `3` |
| `fmp_player_load_threshold_high` | `number` |  | yes |  | One decimal place, above the medium threshold (the one sent, else the stored one). Null or a value equal to the stored one leaves the stored value alone. Ignored unless the account has the FootballMovementProfile module. minimum: `0.2` maximum: `3` |
| `fmp_player_load_threshold_apply_to_all` | `boolean` |  |  |  | Also give both FMP thresholds, which must then be sent, to every athlete currently on the athlete's team (team_id when sent). Ignored unless the account has the FootballMovementProfile module. |
| `image` | `string` |  |  |  | **Personal data.** |
| `icon` | `string` |  |  |  |  |
| `stroke_colour` | `string` |  |  |  |  |
| `fill_colour` | `string` |  |  |  |  |
| `trail_colour_start` | `string` |  |  |  |  |
| `trail_colour_end` | `string` |  |  |  |  |
<!-- generated:catapult-schema-athleteupdaterequest end -->

## `ArchiveAthletesRequest`

<!-- generated:catapult-schema-archiveathletesrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `athlete_ids` | array of `string` | `uuid` |  | yes | Athlete IDs to archive (max 500, must be unique). |
<!-- generated:catapult-schema-archiveathletesrequest end -->

## `UnarchiveAthletesRequest`

<!-- generated:catapult-schema-unarchiveathletesrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `athlete_ids` | array of `string` | `uuid` |  | yes | Athlete IDs to unarchive (max 500, must be unique). |
| `team_id` | `string` | `uuid` |  | yes | The team to move the athletes onto. |
<!-- generated:catapult-schema-unarchiveathletesrequest end -->

## `AthleteArchiveResult`

<!-- generated:catapult-schema-athletearchiveresult start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `moved` | array of `string` | `uuid` |  | yes | The athletes moved, in the order the request listed them. |
| `skipped` | array of `string` | `uuid` |  | yes | The athletes left where they were: on archive, those already on the Archive team; on unarchive, those not on it. Deleted athletes are always skipped. |
<!-- generated:catapult-schema-athletearchiveresult end -->

## `Team`

<!-- generated:catapult-schema-team start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `name` | `string` |  |  | yes | Full name of the team |
| `slug` | `string` |  |  | yes | Team abbreviation or short name maxLength: `4` |
| `sport_id` | `string` | `uuid` |  | yes |  |
| `home` | `integer` |  |  |  |  |
| `sport_name` | `string` |  |  |  |  |
| `created_at` | `string` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
| `is_default` | `boolean` |  |  |  |  |
| `is_additional` | `boolean` |  |  |  |  |
| `acceleration_rhie_bands` | `string` |  |  | yes |  |
| `velocity_rhie_bands` | `string` |  |  | yes |  |
| `rhie_effort_recovery` | `number` |  |  | yes |  |
| `rhie_effort_count` | `integer` |  |  | yes |  |
| `player_load_dwell_time` | `number` |  |  | yes |  |
| `heart_rate_dwell_time` | `number` |  |  | yes |  |
| `acceleration_dwell_time` | `number` |  |  | yes |  |
| `velocity_dwell_time` | `number` |  |  | yes |  |
| `secondary_colour` | `string` |  |  |  |  |
| `primary_colour` | `string` |  |  |  |  |
| `logo` | `string` |  |  |  |  |
| `logo_url` | `string` |  |  |  |  |
| `tag_list` | array of `string` |  |  |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
| `settings` | array of `TeamSetting` |  |  |  |  |
<!-- generated:catapult-schema-team end -->

## `TeamSetting`

<!-- generated:catapult-schema-teamsetting start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `key` | `string` |  |  | yes |  |
| `value` | `number` |  |  | yes | The value as stored. |
| `form_value` | `number` or `string` |  |  |  | Speeds are in the account's speed unit, season starts ({YYYY}SeasonStart) are dd-mm-yyyy dates in the account's timezone, RHIE bands are comma separated. Other settings are the same as value. |
| `created_at` | `string` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
<!-- generated:catapult-schema-teamsetting end -->

## `TeamSimple`

<!-- generated:catapult-schema-teamsimple start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes | Full name of the team |
| `slug` | `string` |  |  | yes | Team abbreviation or short name maxLength: `4` |
| `sport_id` | `string` | `uuid` |  | yes |  |
<!-- generated:catapult-schema-teamsimple end -->

## `Position`

<!-- generated:catapult-schema-position start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `name` | `string` |  |  | yes |  |
| `slug` | `string` |  |  | yes |  |
| `sport_id` | `string` |  |  |  |  |
| `sport_name` | `string` |  |  |  |  |
| `created_at` | `string` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
| `tag_list` | array of `string` |  |  |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
<!-- generated:catapult-schema-position end -->

## `PositionCreateRequest`

<!-- generated:catapult-schema-positioncreaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes | maxLength: `200` |
| `slug` | `string` |  |  | yes | Abbreviation maxLength: `3` |
| `sport_id` | `string` |  |  | yes |  |
<!-- generated:catapult-schema-positioncreaterequest end -->

## Devices and sync status

`DeviceInfo` and `ActivityDictionary` come from `GET /activities/{id}/devices` and from `include=device_info` on `GET /activities/{id}/athletes`. `ActDicStatuses` is returned with `include=actdic_status`. The activities page says 10 Hz sensor data is ready when `actdic_status.sd.munged` shows `synced` above zero and `unsynced` at zero.

## `DeviceInfo`

<!-- generated:catapult-schema-deviceinfo start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `device_id` | `number` |  |  | yes |  |
| `activity_dictionaries` | array of `ActivityDictionary` |  |  | yes |  |
| `athlete_id` | `string` |  |  |  |  |
<!-- generated:catapult-schema-deviceinfo end -->

## `ActivityDictionary`

<!-- generated:catapult-schema-activitydictionary start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `data_type` | `string` |  |  | yes | Values: `bake`, `ballSensor`, `be`, `bs`, `fr`, `highFreq`, `ima`, `oneHz`, `raw`, `sd`, `video` |
| `data_source` | `string` |  |  | yes | Values: `bake`, `live`, `munged`, `recorded` |
| `device_id` | `number` |  |  | yes |  |
| `id` | `number` |  |  | yes |  |
| `created_at` | `string` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
| `name` | `string` |  |  | yes |  |
| `start_time` | `number` |  |  | yes |  |
| `end_time` | `number` |  |  | yes |  |
| `synced_at` | `string` |  |  | yes |  |
| `has_data` | `boolean` |  |  |  |  |
<!-- generated:catapult-schema-activitydictionary end -->

## `ActDicStatuses`

<!-- generated:catapult-schema-actdicstatuses start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `bake` | `object` |  |  |  |  |
| `ballSensor` | `object` |  |  |  |  |
| `be` | `object` |  |  |  |  |
| `bs` | `object` |  |  |  |  |
| `fr` | `object` |  |  |  |  |
| `highFreq` | `object` |  |  |  |  |
| `ima` | `object` |  |  |  |  |
| `oneHz` | `object` |  |  |  |  |
| `raw` | `object` |  |  |  |  |
| `sd` | `object` |  |  |  |  |
| `video` | `object` |  |  |  |  |

`bake` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `bake` | `ActDicSyncStatus` |  |  |  |  |

`ballSensor` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `live` | `ActDicSyncStatus` |  |  |  |  |

`be` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `live` | `ActDicSyncStatus` |  |  |  |  |
| `munged` | `ActDicSyncStatus` |  |  |  |  |

`bs` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `live` | `ActDicSyncStatus` |  |  |  |  |
| `munged` | `ActDicSyncStatus` |  |  |  |  |

`fr` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `live` | `ActDicSyncStatus` |  |  |  |  |

`highFreq` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `munged` | `ActDicSyncStatus` |  |  |  |  |

`ima` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `live` | `ActDicSyncStatus` |  |  |  |  |
| `munged` | `ActDicSyncStatus` |  |  |  |  |

`oneHz` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `live` | `ActDicSyncStatus` |  |  |  |  |
| `munged` | `ActDicSyncStatus` |  |  |  |  |

`raw` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `live` | `ActDicSyncStatus` |  |  |  |  |
| `munged` | `ActDicSyncStatus` |  |  |  |  |

`sd` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `live` | `ActDicSyncStatus` |  |  |  |  |
| `munged` | `ActDicSyncStatus` |  |  |  |  |

`video` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `recorded` | `ActDicSyncStatus` |  |  |  |  |
<!-- generated:catapult-schema-actdicstatuses end -->

## `ActDicSyncStatus`

<!-- generated:catapult-schema-actdicsyncstatus start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `synced` | `integer` |  |  |  |  |
| `unsynced` | `integer` |  |  |  |  |
<!-- generated:catapult-schema-actdicsyncstatus end -->

## Venues

The spec uses the title `Venue` for two different objects. The table below is the `GET /venues` shape. In `ActivityListItem`, `Activity` and `DeepActivity`, `venue` is a different object, with `name`, `width`, `length`, `rotation`, `lat` and `lng`; it is shown under each of those schemas.

## `Venue`

<!-- generated:catapult-schema-venue start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `tag_list` | array of `string` |  |  |  |  |
| `tags` | array of `TagItem` |  |  |  |  |
| `venue_fields` | array of `VenueField` |  |  |  |  |
<!-- generated:catapult-schema-venue end -->

## `VenueField`

<!-- generated:catapult-schema-venuefield start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `field` | `object` |  |  |  |  |
| `venue_field_attributes` | array of `object` |  |  |  |  |
| `venue_field_points` | array of `object` |  |  |  |  |

`field` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |

Each `venue_field_attributes` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `value` | `number` |  |  |  |  |

Each `venue_field_points` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `latitude` | `number` |  |  |  |  |
| `longitude` | `number` |  |  |  |  |
<!-- generated:catapult-schema-venuefield end -->

## `VenueCreateRequest`

<!-- generated:catapult-schema-venuecreaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `field_id` | `string` |  |  | yes |  |
| `attributes` | array of `object` |  |  | yes |  |
| `venue_field_points` | array of `object` |  |  | yes |  |

Each `attributes` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `value` | `number` |  |  |  |  |

Each `venue_field_points` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `latitude` | `number` |  |  |  |  |
| `longitude` | `number` |  |  |  |  |
<!-- generated:catapult-schema-venuecreaterequest end -->

## Tags

Tags label activities, periods, athletes and other entities. Each tag belongs to a tag type. The Tags page lists what tags can be applied to: athletes, athletes in activity, athlete participation (in periods), teams, activities, periods, positions and venues. `EntityTagRequestObject.table_name` names the entity table.

## `TagItem`

<!-- generated:catapult-schema-tagitem start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `tag_type_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `tag_type_name` | `string` |  |  |  |  |
| `tag_name` | `string` |  |  |  |  |
<!-- generated:catapult-schema-tagitem end -->

## `ActivityTag`

<!-- generated:catapult-schema-activitytag start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `tag_type_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `tag_type_name` | `string` |  |  |  |  |
| `entity_tag_table_name` | `string` |  |  |  |  |
| `tag_name` | `string` |  |  |  |  |
| `readonly` | `boolean` |  |  |  |  |
| `tag_type` | `object` |  |  |  |  |

`tag_type` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `locked` | `boolean` |  |  |  |  |
| `entity_max` | `integer` |  | yes |  |  |
<!-- generated:catapult-schema-activitytag end -->

## `Tag`

<!-- generated:catapult-schema-tag start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `tag_type_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `tag_name` | `string` |  |  |  |  |
<!-- generated:catapult-schema-tag end -->

## `Tags`

<!-- generated:catapult-schema-tags start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `tag_type_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
<!-- generated:catapult-schema-tags end -->

## `TagCreationParameters`

<!-- generated:catapult-schema-tagcreationparameters start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `tag_type_id` | `string` |  |  |  |  |
<!-- generated:catapult-schema-tagcreationparameters end -->

## `TagUpdateRequest`

<!-- generated:catapult-schema-tagupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
<!-- generated:catapult-schema-tagupdaterequest end -->

## `TagType`

<!-- generated:catapult-schema-tagtype start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` | `uuid` |  |  |  |
| `name` | `string` |  |  |  |  |
| `readonly` | `integer` |  |  |  | minimum: `0` maximum: `1` |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
<!-- generated:catapult-schema-tagtype end -->

## `TagTypeCreateRequest`

<!-- generated:catapult-schema-tagtypecreaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `readonly` | `integer` |  |  |  | Setting read-only for a tag type restricts the tag type and associated tags *in the cloud UI only*: - Read-only tag types are hidden and cannot be updated - Tags cannot be created for read-only tag types These restrictions do not apply to creating, reading or updating read-only tag types via the API. minimum: `0` maximum: `1` |
<!-- generated:catapult-schema-tagtypecreaterequest end -->

## `TagTypeUpdateRequest`

<!-- generated:catapult-schema-tagtypeupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `readonly` | `integer` |  |  |  | Setting read-only for a tag type restricts the tag type and associated tags *in the cloud UI only*: - Read-only tag types are hidden and cannot be updated - Tags cannot be created for read-only tag types These restrictions do not apply to creating, reading or updating read-only tag types via the API. minimum: `0` maximum: `1` |
<!-- generated:catapult-schema-tagtypeupdaterequest end -->

## `EntityTagRequestObject`

<!-- generated:catapult-schema-entitytagrequestobject start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `table_id` | `string` |  |  |  | Entity id to be tagged |
| `table_name` | `string` |  |  |  | Entity type to be tagged Values: `activity`, `activity_athlete`, `athlete`, `period_athlete`, `period`, `position`, `team`, `venue`, `device` |
| `tag_id` | `string` |  |  |  | Tag ID |
<!-- generated:catapult-schema-entitytagrequestobject end -->

## Parameters and stats

Parameters are the metrics. The Parameters page says `name` can be renamed in OpenField, while `original_name` and `slug` cannot, and `slug` is unique within the account. `StatRow` holds one value per requested parameter, keyed by parameter name (`additionalProperties`), plus `errors`.

## `Parameter`

<!-- generated:catapult-schema-parameter start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` | `uuid` |  | yes |  |
| `parameter_type_id` | `string` | `uuid` |  | yes |  |
| `name` | `string` |  |  | yes |  |
| `original_name` | `string` |  |  | yes |  |
| `base_name` | `string` |  |  |  |  |
| `band` | `number` |  | yes |  |  |
| `aggregation` | `string` |  |  |  |  |
| `group_by` | `string` |  |  |  |  |
| `slug` | `string` |  |  | yes |  |
| `unit_type` | `string` |  |  |  | The type of units that will be used to display this parameter. Empty string indicates arbitrary units, for example player load. Values: ``, `count`, `distance`, `duration`, `percentage`, `speed`, `weight` |
| `calculation` | `string` |  |  |  | Equation that defines how this parameter will be calculated |
| `ctr_order` | `number` |  |  | yes | Position of this parameter in CTR report |
| `created_at` | `string` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
<!-- generated:catapult-schema-parameter end -->

## `ParameterCreateRequest`

<!-- generated:catapult-schema-parametercreaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `calculation` | `string` |  |  | yes | Equation that defines how this parameter will be calculated |
| `unit_type` | `string` |  |  | yes | The type of units that will be used to display this parameter. Empty string indicates arbitrary units, for example player load. Values: ``, `count`, `distance`, `duration`, `percentage`, `speed`, `weight` |
| `ctr_order` | `number` |  |  |  | Position of this parameter in CTR report |
| `aggregation` | `string` |  | yes |  | How reports combine the value, only stored on databases that support it |
| `group_by` | `string` |  | yes |  | What the value is per total, period or activity. Only stored on databases that support it |
<!-- generated:catapult-schema-parametercreaterequest end -->

## `ParameterUpdateRequest`

<!-- generated:catapult-schema-parameterupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `calculation` | `string` |  |  |  | Equation that defines how this parameter will be calculated |
| `unit_type` | `string` |  |  |  | The type of units that will be used to display this parameter. Empty string indicates arbitrary units, for example player load. Values: ``, `count`, `distance`, `duration`, `percentage`, `speed`, `weight` |
| `ctr_order` | `number` |  |  |  | Position of this parameter in CTR report |
| `aggregation` | `string` |  | yes |  | How reports combine the value, only stored on databases that support it |
| `group_by` | `string` |  | yes |  | What the value is per total, period or activity. Only stored on databases that support it |
<!-- generated:catapult-schema-parameterupdaterequest end -->

## `ParameterType`

<!-- generated:catapult-schema-parametertype start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `is_synced` | `integer` |  |  |  |  |
| `is_deleted` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
<!-- generated:catapult-schema-parametertype end -->

## `StatsRequest`

<!-- generated:catapult-schema-statsrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `filters` | array of `StatsFilter` |  |  |  | Limit the stats returned |
| `group_by` | array of `string` |  |  |  | Group by |
| `parameters` | array of `string` |  |  |  | Parameters to include in each row of stats |
| `sorting` | array of `string` |  |  |  | List of parameters to sort by |
| `source` | `string` |  |  |  | Stats source Values: `cached_stats`, `annotation_stats` |
| `requested_only` | `boolean` |  |  |  | Return only the values indicated in parameters input |
<!-- generated:catapult-schema-statsrequest end -->

## `StatsFilter`

<!-- generated:catapult-schema-statsfilter start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  | Field to filter on |
| `comparison` | `string` |  |  |  | Type of comparison to use Values: `=`, `<>`, `>`, `>=`, `<`, `<=` |
| `values` | array of `string` or `number` |  |  |  | Values to apply to the comparison |
<!-- generated:catapult-schema-statsfilter end -->

## `StatRow`

<!-- generated:catapult-schema-statrow start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `errors` | object (map of `object`) |  |  |  | Details of any errors encountered while calculating parameters, *indexed by parameter name* |
<!-- generated:catapult-schema-statrow end -->

## Sensor, efforts and events

These are the per-athlete time-series and event endpoints. Each response is an array with one object per athlete, holding athlete and team identifiers and a `data` member. See Catapult sensor, efforts and events for the field meanings and units.

## `Sensor`

<!-- generated:catapult-schema-sensor start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `athlete_id` | `string` |  |  |  |  |
| `device_id` | `integer` |  |  |  |  |
| `player_id` | `string` |  |  |  |  |
| `athlete_first_name` | `string` |  |  |  | **Personal data.** |
| `athlete_last_name` | `string` |  |  |  | **Personal data.** |
| `jersey` | `string` |  |  |  |  |
| `team_id` | `string` |  |  |  |  |
| `team_name` | `string` |  |  |  |  |
| `stream_type` | `string` |  |  |  |  |
| `data` | array of `SensorData` |  |  |  |  |
<!-- generated:catapult-schema-sensor end -->

## `SensorData`

<!-- generated:catapult-schema-sensordata start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `ts` | `number` |  |  |  | UnixTimestamp (seconds) |
| `cs` | `number` |  |  |  | Centiseconds |
| `lat` | `number` |  |  |  | **Personal data.** Latitude |
| `long` | `number` |  |  |  | **Personal data.** Longitude |
| `o` | `number` |  |  |  | Odometer |
| `v` | `number` |  |  |  | Velocity |
| `a` | `number` |  |  |  | Acceleration |
| `hr` | `number` |  |  |  | **Personal data.** HeartRate |
| `pl` | `number` |  |  |  | Player Load |
| `pli` | `number` |  |  |  | Instantaneous Player Load |
| `mp` | `number` |  |  |  | Metabolic Power, from GPS. Accounts with Gen 2 Metabolic Power get the LPS value on an LPS stream; it is 0 for records without an LPS sample and for activities munged before sd 2.5. |
| `sl` | `number` |  |  |  | Smooth Load |
| `x` | `number` |  |  |  | X Field relative coordinate |
| `y` | `number` |  |  |  | Y Field relative coordinate |
| `id` | `string` |  |  |  | SensorData database identifier |
| `pq` | `number` |  |  |  | Position Quality |
| `ref` | `number` |  |  |  | Number of reference GNSS satellites or RTLS anchors used in a fix |
| `hdop` | `number` |  |  |  | GPS Horizontal Dilution of Precision |
| `rv` | `number` |  |  |  | Raw Velocity |
| `alt` | `number` |  |  |  | Altitude |
| `face` | `number` |  |  |  | Facing |
| `mechp` | `number` |  |  |  | Mechanical Power in W/kg, to 2 decimal places. Only returned when requested, and only for accounts with Multidirectional Load. As with mp, 0 can also mean the value couldn't be computed (for example, when there's no GPS). Reads 0 for activities munged before Multidirectional Load was added to the munger. |
<!-- generated:catapult-schema-sensordata end -->

## `Efforts`

<!-- generated:catapult-schema-efforts start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `athlete_id` | `string` |  |  |  |  |
| `device_id` | `integer` |  |  |  |  |
| `player_id` | `string` |  |  |  |  |
| `athlete_first_name` | `string` |  |  |  | **Personal data.** |
| `athlete_last_name` | `string` |  |  |  | **Personal data.** |
| `jersey` | `string` |  |  |  |  |
| `team_id` | `string` |  |  |  |  |
| `team_name` | `string` |  |  |  |  |
| `data` | `EffortsData` |  |  |  |  |
<!-- generated:catapult-schema-efforts end -->

## `EffortsData`

<!-- generated:catapult-schema-effortsdata start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `velocity_efforts` | array of `object` |  |  |  |  |
| `acceleration_efforts` | array of `object` |  |  |  |  |

Each `velocity_efforts` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `start_time` | `number` |  |  |  |  |
| `end_time` | `number` |  |  |  |  |
| `band` | `string` |  |  |  |  |
| `start_velocity` | `number` |  |  |  |  |
| `end_velocity` | `number` |  |  |  |  |
| `max_velocity` | `number` |  |  |  |  |
| `distance` | `number` |  |  |  |  |

Each `acceleration_efforts` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `start_time` | `number` |  |  |  |  |
| `end_time` | `number` |  |  |  |  |
| `band` | `string` |  |  |  |  |
| `acceleration` | `number` |  |  |  |  |
| `distance` | `number` |  |  |  |  |
<!-- generated:catapult-schema-effortsdata end -->

## `Events`

<!-- generated:catapult-schema-events start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `athlete_id` | `string` |  |  |  |  |
| `device_id` | `integer` |  |  |  |  |
| `player_id` | `string` |  |  |  |  |
| `athlete_first_name` | `string` |  |  |  | **Personal data.** |
| `athlete_last_name` | `string` |  |  |  | **Personal data.** |
| `jersey` | `string` |  |  |  |  |
| `team_id` | `string` |  |  |  |  |
| `team_name` | `string` |  |  |  |  |
| `data` | `EventsData` |  |  |  |  |
<!-- generated:catapult-schema-events end -->

## `EventsData`

<!-- generated:catapult-schema-eventsdata start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `ima_acceleration` | array of `object` |  |  |  |  |
| `ima_jump` | array of `object` |  |  |  |  |
| `goalkeeping_v2` | array of `object` |  |  |  |  |

Each `ima_acceleration` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `start_time` | `number` |  |  |  |  |
| `end_time` | `number` |  |  |  |  |
| `version` | `string` |  |  |  |  |
| `height` | `number` |  |  |  |  |

Each `ima_jump` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `start_time` | `number` |  |  |  |  |
| `end_time` | `number` |  |  |  |  |
| `version` | `string` |  |  |  |  |
| `height` | `number` |  |  |  |  |

Each `goalkeeping_v2` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `start_time` | `number` |  |  |  |  |
| `end_time` | `number` |  |  |  |  |
| `time_to_feet` | `number` |  |  |  |  |
| `pre_event_load` | `number` |  |  |  |  |
| `post_event_load` | `number` |  |  |  |  |
| `load` | `number` |  |  |  |  |
| `impact_load` | `number` |  |  |  |  |
| `direction` | `string` |  |  |  |  |
<!-- generated:catapult-schema-eventsdata end -->

## Annotations

Annotations add context to an activity, often from other systems. The Annotations page says an annotation layer is an annotation whose `parent_id` is empty and whose category is `layer`, and child annotations link to the layer through `parent_id`.

## `Annotation`

<!-- generated:catapult-schema-annotation start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `activity_id` | `string` |  |  |  |  |
| `parent_id` | `string` |  |  |  |  |
| `period_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `start_time` | `number` |  |  |  | Epoch Timestamp, seconds since 1970-01-01T00:00:00Z |
| `start_centiseconds` | `number` |  |  |  | Centiseconds part of epoch timestamp (hundredths of a second, a number between 0 and 99) |
| `end_time` | `number` |  |  |  | Epoch Timestamp, seconds since 1970-01-01T00:00:00Z |
| `end_centiseconds` | `number` |  |  |  | Centiseconds part of epoch timestamp (hundredths of a second, a number between 0 and 99) |
| `draw_color` | `string` |  |  |  | HTML color, e.g. #FF5500, the color to use when displaying this annotation on the timeline |
| `row` | `integer` |  |  |  | Controls vertical position (row) when displaying this annotation on the timeline |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `x` | `number` |  |  |  |  |
| `y` | `number` |  |  |  |  |
| `comment` | `string` |  |  |  |  |
| `imported_id` | `string` |  | yes |  |  |
| `annotation_category` | `AnnotationCategory` |  |  |  |  |
| `annotation_metadata` | array of `AnnotationMetadata` |  |  |  |  |
| `athlete_ids` | array of `string` |  |  |  | Array of athlete ids on annotation |
<!-- generated:catapult-schema-annotation end -->

## `AnnotationCategory`

<!-- generated:catapult-schema-annotationcategory start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  | Display name |
| `import_name` | `string` |  |  |  | Internal name |
| `start_offset` | `integer` |  |  |  | Pre-roll in whole seconds |
| `end_offset` | `integer` |  |  |  | Post-roll in whole seconds |
| `default_color` | `string` |  |  |  | HTML color, e.g. #FF5500, the color to use for annotations of this type |
| `is_bakeable` | `integer` |  |  |  | 0(false) or 1(true) annotation category should be baked. If is_event = 1 then is_bakeable will be 0 |
| `is_event` | `integer` |  |  |  | 0(false) or 1(true). An event might be a single event in time (like a Goal Keeper Save) vs a period of time (like ball in possession) |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `is_editable` | `integer` |  |  |  |  |
<!-- generated:catapult-schema-annotationcategory end -->

## `AnnotationMetadata`

<!-- generated:catapult-schema-annotationmetadata start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `value` | `string` |  |  |  |  |
| `is_visible` | `integer` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `type` | `integer` |  |  |  |  |
<!-- generated:catapult-schema-annotationmetadata end -->

## `AnnotationAthlete`

<!-- generated:catapult-schema-annotationathlete start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `athlete_id` | `string` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `annotation` | `Annotation` |  |  |  |  |
<!-- generated:catapult-schema-annotationathlete end -->

## `AnnotationCreateRequest`

<!-- generated:catapult-schema-annotationcreaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `activity_id` | `string` |  |  | yes |  |
| `period_id` | `string` |  |  |  |  |
| `annotation_category_id` | `string` |  |  | yes |  |
| `name` | `string` |  |  | yes |  |
| `start_time` | `object` |  |  | yes |  |
| `start_centiseconds` | `object` |  |  | yes |  |
| `end_time` | `object` |  |  | yes |  |
| `end_centiseconds` | `object` |  |  | yes |  |
| `athlete_ids` | array of `string` |  |  |  | Array of athlete IDs |
| `parent_id` | `string` |  |  |  | Parent annotation ID |
| `draw_color` | `string` |  |  |  |  |
| `row` | `number` |  |  |  |  |
| `x` | `number` |  |  |  |  |
| `y` | `number` |  |  |  |  |
| `comment` | `string` |  |  |  |  |
| `imported_id` | `string` |  | yes |  |  |
<!-- generated:catapult-schema-annotationcreaterequest end -->

## `AnnotationUpdateRequest`

<!-- generated:catapult-schema-annotationupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `period_id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `start_time` | `object` |  |  |  |  |
| `start_centiseconds` | `object` |  |  |  |  |
| `end_time` | `object` |  |  |  |  |
| `end_centiseconds` | `object` |  |  |  |  |
| `athlete_ids` | array of `string` |  |  |  | Array of athlete IDs |
| `parent_id` | `string` |  |  |  | Parent annotation ID |
| `draw_color` | `string` |  |  |  |  |
| `row` | `number` |  |  |  |  |
| `x` | `number` |  |  |  |  |
| `y` | `number` |  |  |  |  |
| `comment` | `string` |  |  |  |  |
| `imported_id` | `string` |  | yes |  |  |
<!-- generated:catapult-schema-annotationupdaterequest end -->

## `AnnotationCategoryCreateRequest`

<!-- generated:catapult-schema-annotationcategorycreaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `import_name` | `string` |  |  |  | defaults to the value from 'name' when absent |
| `start_offset` | `integer` |  |  |  | Pre-roll in whole seconds |
| `end_offset` | `integer` |  |  |  | Post-roll in whole seconds |
| `default_color` | `string` |  |  |  | HTML color, e.g. #FF5500, the color to use for annotations of this type |
| `is_bakeable` | `integer` |  |  |  | 0(false) or 1(true) annotation category should be baked. If is_event = 1 then is_bakeable will be 0 |
| `is_event` | `integer` |  |  |  | 0(false) or 1(true). An event might be a single event in time (like a Goal Keeper Save) vs a period of time (like ball in possession) |
| `is_editable` | `integer` |  |  |  | 0(false) or 1(true). An event might be a single event in time (like a Goal Keeper Save) vs a period of time (like ball in possession) |
<!-- generated:catapult-schema-annotationcategorycreaterequest end -->

## `AnnotationCategoryUpdateRequest`

<!-- generated:catapult-schema-annotationcategoryupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `import_name` | `string` |  |  |  | defaults to the value from 'name' when absent |
| `start_offset` | `integer` |  |  |  | Pre-roll in whole seconds |
| `end_offset` | `integer` |  |  |  | Post-roll in whole seconds |
| `default_color` | `string` |  |  |  | HTML color, e.g. #FF5500, the color to use for annotations of this type |
| `is_bakeable` | `integer` |  |  |  | 0(false) or 1(true) annotation category should be baked. If is_event = 1 then is_bakeable will be 0 |
| `is_event` | `integer` |  |  |  | 0(false) or 1(true). An event might be a single event in time (like a Goal Keeper Save) vs a period of time (like ball in possession) |
<!-- generated:catapult-schema-annotationcategoryupdaterequest end -->

## Athlete thresholds

Threshold sets drive the coloured alerts in the Vector live iPad app. The Athlete Thresholds page says a set holds up to 10 parameters, and that `parameter_slug` values here can differ from the slugs used by `/stats` and `/parameters`.

## `ThresholdSet`

<!-- generated:catapult-schema-thresholdset start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `name` | `string` |  |  | yes |  |
| `alert` | array of `object` |  |  |  |  |
| `is_deleted` | `integer` |  |  | yes |  |
| `created_at` | `string` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
| `athlete_count` | `integer` |  |  | yes | Number of athletes in the set |
| `thresholdSetAthletes` | array of `ThresholdSetAthlete` |  |  |  |  |

Each `alert` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `colour` | `string` |  |  |  |  |
| `level` | `number` |  |  |  |  |
| `value` | `number` |  |  |  |  |
<!-- generated:catapult-schema-thresholdset end -->

## `ThresholdSetSimple`

<!-- generated:catapult-schema-thresholdsetsimple start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `name` | `string` |  |  | yes |  |
| `is_deleted` | `integer` |  |  | yes |  |
| `created_at` | `string` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
| `athlete_count` | `integer` |  |  | yes | Number of athletes in the set |
<!-- generated:catapult-schema-thresholdsetsimple end -->

## `ThresholdSetAthlete`

<!-- generated:catapult-schema-thresholdsetathlete start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `athlete_id` | `string` |  | yes | yes |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `parameters` | array of `ThresholdSetParameter` |  |  | yes |  |
| `athlete` | `Athlete` |  |  |  |  |
<!-- generated:catapult-schema-thresholdsetathlete end -->

## `ThresholdSetParameter`

<!-- generated:catapult-schema-thresholdsetparameter start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `parameter_slug` | `string` |  |  | yes |  |
| `parameter_value` | `number` |  |  | yes |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
<!-- generated:catapult-schema-thresholdsetparameter end -->

## `CreateThresholdSetRequest`

<!-- generated:catapult-schema-createthresholdsetrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  | The name of the threshold set |
| `alert` | array of `object` |  |  |  |  |

Each `alert` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `colour` | `string` |  |  |  |  |
| `level` | `number` |  |  |  |  |
| `value` | `number` |  |  |  |  |
<!-- generated:catapult-schema-createthresholdsetrequest end -->

## `ThresholdSetUpdateRequest`

<!-- generated:catapult-schema-thresholdsetupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `alert` | array of `object` |  |  |  |  |
| `thresholdSetAthletes` | array of `ThresholdSetAthleteUpdateRequest` |  |  | yes |  |

Each `alert` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `colour` | `string` |  |  |  |  |
| `level` | `number` |  |  |  |  |
| `value` | `number` |  |  |  |  |
<!-- generated:catapult-schema-thresholdsetupdaterequest end -->

## `ThresholdSetAthleteUpdateRequest`

<!-- generated:catapult-schema-thresholdsetathleteupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `athlete_id` | `string` |  | yes | yes |  |
| `parameters` | array of `ThresholdSetParameterUpdateRequest` |  |  | yes |  |
<!-- generated:catapult-schema-thresholdsetathleteupdaterequest end -->

## `ThresholdSetParameterUpdateRequest`

<!-- generated:catapult-schema-thresholdsetparameterupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `parameter_slug` | `string` |  |  | yes |  |
| `parameter_value` | `number` |  |  | yes |  |
<!-- generated:catapult-schema-thresholdsetparameterupdaterequest end -->

## `DeleteThresholdSetsRequest`

<!-- generated:catapult-schema-deletethresholdsetsrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `ids` | array of `string` |  |  | yes | List of IDs to delete |
<!-- generated:catapult-schema-deletethresholdsetsrequest end -->

## `RestoreThresholdSetsRequest`

<!-- generated:catapult-schema-restorethresholdsetsrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `ids` | array of `string` |  |  | yes | List of IDs to delete |
<!-- generated:catapult-schema-restorethresholdsetsrequest end -->

## `ThresholdAlertSettings`

<!-- generated:catapult-schema-thresholdalertsettings start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `green` | `number` |  |  | yes | The green alert threshold |
| `amber` | `number` |  |  | yes | The amber alert threshold |
| `red` | `number` |  |  | yes | The red alert threshold |
<!-- generated:catapult-schema-thresholdalertsettings end -->

## Data injection

Data injection adds values from outside the device to an activity, or creates an activity with periods and athletes. `UpdateInjectedDataRequest` is the `multipart/form-data` body (a CSV file); `UpdateInjectedArrayDataRequest` is the JSON body.

## `UpdateInjectedDataRequest`

<!-- generated:catapult-schema-updateinjecteddatarequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `activity_id` | `string` |  |  | yes | Activity id |
| `csv_file` | `string` | `binary` |  | yes | Populated injection template containing data to be injected |
<!-- generated:catapult-schema-updateinjecteddatarequest end -->

## `UpdateInjectedArrayDataRequest`

<!-- generated:catapult-schema-updateinjectedarraydatarequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `activity_id` | `string` |  |  | yes | Activity id |
| `stats` | array of object (map of `number`) |  |  | yes | Array of data to be injected |

Each `stats` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `athlete_id` | `string` |  |  | yes |  |
| `period_id` | `string` |  |  | yes |  |
| `total_duration` | `number` |  |  | yes |  |
<!-- generated:catapult-schema-updateinjectedarraydatarequest end -->

## `DeleteInjectedDataRequest`

<!-- generated:catapult-schema-deleteinjecteddatarequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `activity_id` | `string` |  |  |  | Activity id |
<!-- generated:catapult-schema-deleteinjecteddatarequest end -->

## `InjectedActivityCreateRequest`

<!-- generated:catapult-schema-injectedactivitycreaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes | maxLength: `50` |
| `start_time` | `number` |  |  | yes |  |
| `end_time` | `number` |  |  | yes |  |
| `home_team_id` | `string` |  |  |  |  |
| `team_ids` | array of `string` |  |  |  | List of team ids for Activity |
| `periods` | array of `object` |  |  | yes |  |

Each `periods` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes | maxLength: `50` |
| `start_time` | `number` |  |  | yes |  |
| `end_time` | `number` |  |  | yes |  |
| `athletes` | array of `string` |  |  | yes | Athlete IDs |
<!-- generated:catapult-schema-injectedactivitycreaterequest end -->

## `InjectedActivityUpdateRequest`

<!-- generated:catapult-schema-injectedactivityupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes | maxLength: `50` |
| `start_time` | `number` |  |  | yes |  |
| `end_time` | `number` |  |  | yes |  |
| `periods` | array of `object` |  |  | yes |  |

Each `periods` item is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes | maxLength: `50` |
| `start_time` | `number` |  |  | yes |  |
| `end_time` | `number` |  |  | yes |  |
| `athletes` | array of `string` |  |  | yes | Athlete IDs |
<!-- generated:catapult-schema-injectedactivityupdaterequest end -->

## `GetInjectionTemplateRequest`

<!-- generated:catapult-schema-getinjectiontemplaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `activity_id` | `string` |  |  | yes | Activity id |
| `parameters` | array of `string` |  |  | yes |  |
<!-- generated:catapult-schema-getinjectiontemplaterequest end -->

## Authentication, users and settings

`OAuthResponse` is returned by both grant endpoints. `User` is the account user that owns activities (`owner`). `Setting` rows are user settings such as units.

## `OAuthResponse`

<!-- generated:catapult-schema-oauthresponse start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `expires` | `integer` |  |  |  |  |
| `expires_at` | `integer` |  |  |  |  |
| `user_id` | `string` |  |  |  |  |
| `token_type` | `string` |  |  |  |  |
| `expires_in` | `integer` |  |  |  |  |
| `access_token` | `string` |  |  |  |  |
| `refresh_token` | `string` |  |  |  |  |
<!-- generated:catapult-schema-oauthresponse end -->

## `PasswordGrantRequest`

<!-- generated:catapult-schema-passwordgrantrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `username` | `string` |  |  |  |  |
| `password` | `string` |  |  |  |  |
| `grant_type` | `string` |  |  |  |  |
| `client_id` | `string` |  |  |  |  |
| `client_secret` | `string` |  |  |  |  |
<!-- generated:catapult-schema-passwordgrantrequest end -->

## `RefreshTokenGrantRequest`

<!-- generated:catapult-schema-refreshtokengrantrequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `refresh_token` | `string` |  |  |  |  |
| `client_id` | `string` |  |  |  |  |
| `client_secret` | `string` |  |  |  |  |
<!-- generated:catapult-schema-refreshtokengrantrequest end -->

## `User`

<!-- generated:catapult-schema-user start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  | yes |  |
| `name` | `string` |  |  | yes | **Personal data.** |
| `full_name` | `string` |  |  | yes | **Personal data.** |
| `account_type_name` | `string` |  |  |  |  |
| `customer_id` | `integer` |  |  | yes |  |
| `default` | `number` |  |  | yes |  |
| `email` | `string` |  |  | yes | **Personal data.** |
| `is_deleted` | `integer` |  |  | yes |  |
| `is_synced` | `integer` |  |  |  |  |
| `timezone` | `string` |  |  |  |  |
| `created_at` | `string` |  |  | yes |  |
| `modified_at` | `string` |  |  | yes |  |
| `software_version` | `object` |  |  | yes |  |
| `require_mfa` | `integer` |  |  |  | Whether the user must carry out MFA in the current session before being fully authenticated. |
| `mfa_message` | `string` |  |  |  | The prompt displayed to the user when asking them to enter an MFA code. This depends on the type of MFA required (SMS or OTP). |
| `mfa_type` | `string` |  |  |  | Values: `sms`, `otp` |
| `need_to_set_password` | `integer` |  |  |  | If present and set to 1, user needs to set their password. |
| `needs_password_update` | `integer` |  |  |  | If present and non-zero, password update is required and the value is the number of days since last password update. |
| `need_to_accept_eula` | `integer` |  |  |  | If present and set to 1, this user needs to accept EULA. |
| `need_to_setup_mfa` | `integer` |  |  |  | If present and set to 1, user needs to be offered MFA setup. |
| `need_to_setup` | `integer` |  |  |  | If present and set to 1, user needs to be finish the account registration setup. |
| `permissions` | array of `string` |  |  |  | Permissions for this user, optional include. |

`software_version` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `major` | `integer` |  |  |  |  |
| `minor` | `integer` |  |  |  |  |
| `subminor` | `integer` |  |  |  |  |
<!-- generated:catapult-schema-user end -->

## `Setting`

<!-- generated:catapult-schema-setting start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `key` | `string` |  |  | yes | The setting key/name |
| `type` | `string` |  |  |  | The type of value |
| `value` | `string` |  |  | yes | The setting value |
| `created_at` | `string` |  |  |  | Created timestamp |
| `modified_at` | `string` |  |  |  | Updated timestamp |
| `user_guid` | `string` |  | yes |  | ID of user, or null if this is the customer-wide setting value |
<!-- generated:catapult-schema-setting end -->

## `AthleteProfileSettings`

<!-- generated:catapult-schema-athleteprofilesettings start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `gender` | `string` |  |  | yes |  |
| `height` | `number` |  |  | yes |  |
| `max_heart_rate` | `number` |  |  | yes |  |
| `max_mechanical_power` | `number` |  |  |  | Default max mechanical power in W/kg for new athletes. Optional - only sent by accounts with the MultidirectionalLoad.Released module. |
| `max_velocity` | `number` |  |  | yes |  |
| `weight` | `number` |  |  | yes |  |
<!-- generated:catapult-schema-athleteprofilesettings end -->

## Webhooks

Webhook configurations and the events they fired. See Catapult API access for the payload sent to a callback.

## `WebhookConfig`

<!-- generated:catapult-schema-webhookconfig start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `topic` | `string` |  |  |  |  |
| `action` | `string` |  |  |  |  |
| `type` | `string` |  |  |  |  |
| `settings` | `object` |  |  |  |  |
| `active` | `boolean` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `customer_id` | `integer` |  |  |  |  |

`settings` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `http` | `object` |  |  |  |  |
| `key` | `object` |  |  |  |  |

`settings.http` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `url` | `string` |  |  |  |  |

`settings.key` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `secret` | `string` |  |  |  |  |
<!-- generated:catapult-schema-webhookconfig end -->

## `WebhookConfigDetail`

<!-- generated:catapult-schema-webhookconfigdetail start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `topic` | `string` |  |  |  |  |
| `action` | `string` |  |  |  |  |
| `type` | `string` |  |  |  |  |
| `settings` | `object` |  |  |  |  |
| `active` | `boolean` |  |  |  |  |

`settings` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `http` | `object` |  |  |  |  |
| `key` | `object` |  |  |  |  |

`settings.http` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `url` | `string` |  |  |  |  |

`settings.key` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `secret` | `string` |  |  |  |  |
<!-- generated:catapult-schema-webhookconfigdetail end -->

## `WebhookConfigCreateRequest`

<!-- generated:catapult-schema-webhookconfigcreaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `topic` | `string` |  |  | yes |  |
| `action` | `string` |  |  | yes |  |
| `active` | `boolean` |  |  |  |  |
| `callback` | `string` |  |  | yes |  |
| `secret` | `string` |  |  |  |  |
<!-- generated:catapult-schema-webhookconfigcreaterequest end -->

## `WebhookConfigUpdateRequest`

<!-- generated:catapult-schema-webhookconfigupdaterequest start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  | yes |  |
| `topic` | `string` |  |  | yes |  |
| `action` | `string` |  |  | yes |  |
| `active` | `boolean` |  |  |  |  |
| `callback` | `string` |  |  | yes |  |
| `secret` | `string` |  |  |  |  |
<!-- generated:catapult-schema-webhookconfigupdaterequest end -->

## `WebhookConfigCreateResponse`

<!-- generated:catapult-schema-webhookconfigcreateresponse start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `webhook` | `WebhookConfig` |  |  |  |  |
| `simulate` | array of `WebhookSimulate` |  |  |  | The keys in 'audit' will be dynamic based on the customer's stored webhook configs. |
<!-- generated:catapult-schema-webhookconfigcreateresponse end -->

## `WebhookConfigUpdateResponse`

<!-- generated:catapult-schema-webhookconfigupdateresponse start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `webhook` | `object` |  |  |  |  |

`webhook` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `topic` | `string` |  |  |  |  |
| `action` | `string` |  |  |  |  |
| `type` | `string` |  |  |  |  |
| `settings` | `object` |  |  |  |  |
| `active` | `boolean` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |
| `customer_id` | `integer` |  |  |  |  |

`webhook.settings` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `http` | `object` |  |  |  |  |
| `key` | `object` |  |  |  |  |

`webhook.settings.http` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `url` | `string` |  |  |  |  |

`webhook.settings.key` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `secret` | `string` |  |  |  |  |
<!-- generated:catapult-schema-webhookconfigupdateresponse end -->

## `WebhookSimulate`

<!-- generated:catapult-schema-webhooksimulate start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `configuration` | `object` |  |  |  |  |
| `payload` | `object` |  |  |  |  |
| `audit` | `object` |  |  |  |  |
| `status` | `string` |  |  |  |  |

`configuration` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `name` | `string` |  |  |  |  |
| `topic` | `string` |  |  |  |  |
| `action` | `string` |  |  |  |  |
| `type` | `string` |  |  |  |  |

`payload` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `system` | `object` |  |  |  |  |
| `customer` | `object` |  |  |  |  |
| `topic` | `string` |  |  |  |  |
| `action` | `string` |  |  |  |  |
| `trigger` | `object` |  |  |  |  |
| `custom` | `string` |  |  |  |  |

`payload.system` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `provider` | `string` |  |  |  |  |
| `service` | `string` |  |  |  |  |
| `host` | `object` |  |  |  |  |

`payload.system.host` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `uri` | `string` |  |  |  |  |

`payload.customer` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `integer` |  |  |  |  |
| `name` | `string` |  |  |  |  |

`payload.trigger` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |

`audit` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `1594090953` | `object` |  |  |  |  |
| `1594090954` | `object` |  |  |  |  |

`audit.1594090953` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `297` | `object` |  |  |  |  |
| `0343` | `object` |  |  |  |  |

`audit.1594090953.297` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `message` | `string` |  |  |  |  |

`audit.1594090953.0343` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `message` | `string` |  |  |  |  |

`audit.1594090954` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `5825` | `object` |  |  |  |  |

`audit.1594090954.5825` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `message` | `string` |  |  |  |  |
| `status` | `string` |  |  |  |  |
<!-- generated:catapult-schema-webhooksimulate end -->

## `WebhookEvent`

<!-- generated:catapult-schema-webhookevent start -->
| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |
| `user_id` | `string` |  |  |  |  |
| `configuration_id` | `string` |  |  |  |  |
| `topic` | `string` |  |  |  |  |
| `action` | `string` |  |  |  |  |
| `type` | `string` |  |  |  |  |
| `settings` | `object` |  |  |  |  |
| `payload` | `object` |  |  |  |  |
| `status` | `string` |  |  |  |  |
| `audit` | `object` |  |  |  |  |
| `created_at` | `string` |  |  |  |  |
| `modified_at` | `string` |  |  |  |  |

`settings` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `http` | `object` |  |  |  |  |
| `key` | `object` |  |  |  |  |

`settings.http` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `url` | `string` |  |  |  |  |

`settings.key` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `secret` | `string` |  |  |  |  |

`payload` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `system` | `object` |  |  |  |  |
| `customer` | `object` |  |  |  |  |
| `topic` | `string` |  |  |  |  |
| `action` | `string` |  |  |  |  |
| `trigger` | `object` |  |  |  |  |
| `custom` | `string` |  | yes |  |  |

`payload.system` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `provider` | `string` |  |  |  |  |
| `service` | `string` |  |  |  |  |
| `host` | `object` |  |  |  |  |

`payload.system.host` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `name` | `string` |  |  |  |  |
| `uri` | `string` |  |  |  |  |

`payload.customer` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `integer` |  |  |  |  |
| `name` | `string` |  |  |  |  |

`payload.trigger` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `id` | `string` |  |  |  |  |

`audit` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `1594090953` | `object` |  |  |  |  |
| `1594090954` | `object` |  |  |  |  |

`audit.1594090953` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `297` | `object` |  |  |  |  |
| `0343` | `object` |  |  |  |  |

`audit.1594090953.297` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `message` | `string` |  |  |  |  |

`audit.1594090953.0343` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `message` | `string` |  |  |  |  |

`audit.1594090954` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `5825` | `object` |  |  |  |  |

`audit.1594090954.5825` is an object with these fields:

| Field | Type | Format | Nullable | Required | Description |
|---|---|---|---|---|---|
| `message` | `string` |  |  |  |  |
| `status` | `string` |  |  |  |  |
<!-- generated:catapult-schema-webhookevent end -->
