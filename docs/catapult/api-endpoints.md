---
source_type: curated
source_url: https://docs.connect.catapultsports.com/llms.txt
archived_url: https://web.archive.org/web/20261201001127/https://docs.connect.catapultsports.com/llms.txt
upstream_version: OpenField Connect v6 API 6.0.0 (OpenAPI 3.0.0)
crawled_at: 2026-12-09
---

# Catapult API Endpoints

## Endpoint inventory

All 92 operations on the 64 paths of the OpenField Connect v6 API, as the reference
pages listed in `llms.txt` define them (read 2026-11-30). Paths are relative to a
regional base URL such as `https://connect-eu.catapultsports.com/api/v6` (see
Catapult API access), so `GET /activities` is called as
`https://connect-eu.catapultsports.com/api/v6/activities`. Every operation needs a
bearer token except `POST /oauth/token` and `POST /oauth/refresh`.

<!-- generated:catapult-endpoint-inventory start -->
| Method | Path | Tag | Summary |
|---|---|---|---|
| `GET` | `/activities` | Activities | Get List of Activities |
| `DELETE` | `/activities` | Activities | Delete activities |
| `GET` | `/activities/{id}` | Activities | Get Activity Details |
| `PUT` | `/activities/{id}` | Activities | Update an activity |
| `GET` | `/activities/{id}/athletes` | Activities | Get all Athletes for an Activity |
| `GET` | `/activities/{id}/periods` | Activities | Get all Periods for an Activity |
| `GET` | `/activities/{id}/tags` | Activities | Get all Tags for an Activity |
| `GET` | `/activities/{id}/devices` | Activities | Get devices for an Activity |
| `GET` | `/activities/{id}?include=all` | Activities | Get Deep Activity Details |
| `PUT` | `/activities/user/{user_id}` | Activities | Update user for activity ids |
| `GET` | `/activities/{id}/annotations` | Annotations | Get all Annotations For an Activity |
| `GET` | `/periods/{id}/annotations` | Annotations | Get all Annotations For a Period |
| `GET` | `/athletes/{id}/annotations` | Annotations | Get all Athlete Annotations For an Athlete |
| `POST` | `/annotations` | Annotations | Create an Annotation |
| `GET` | `/annotations/{id}` | Annotations | Get an Annotation |
| `PATCH` | `/annotations/{id}` | Annotations | Update an annotation |
| `DELETE` | `/annotations/{id}` | Annotations | Delete an annotation |
| `GET` | `/annotation_categories` | Annotations | Get all Annotation Categories |
| `POST` | `/annotation_categories` | Annotations | Create an Annotation Category |
| `PATCH` | `/annotation_categories/{id}` | Annotations | Update an Annotation Category |
| `DELETE` | `/annotation_categories/{id}` | Annotations | Delete an unused Annotation Category |
| `GET` | `/annotation_categories/{idOrName}` | Annotations | Get an Annotation Category by Id or name |
| `GET` | `/athletes/{athlete_id}/annotations/{annotation_athlete_id}` | Annotations | Get an Athlete Annotation |
| `GET` | `/threshold_sets` | Athlete Thresholds | List threshold sets |
| `POST` | `/threshold_sets` | Athlete Thresholds | Create a threshold set |
| `DELETE` | `/threshold_sets` | Athlete Thresholds | Delete threshold sets |
| `GET` | `/threshold_sets/{id}` | Athlete Thresholds | Show a threshold set |
| `PUT` | `/threshold_sets/{id}` | Athlete Thresholds | Update a threshold set |
| `POST` | `/threshold_sets/restore` | Athlete Thresholds | Restore (undelete) threshold sets |
| `GET` | `/threshold_alerts` | Athlete Thresholds | Get threshold alert settings |
| `PUT` | `/threshold_alerts` | Athlete Thresholds | Update threshold alert settings |
| `GET` | `/athletes` | Athletes | Get List of Athletes |
| `POST` | `/athletes` | Athletes | Create an Athlete |
| `GET` | `/athletes/{id}` | Athletes | Get Athlete Details |
| `PUT` | `/athletes/{id}` | Athletes | Update an Athlete |
| `PUT` | `/athletes/archive` | Athletes | Archive athletes |
| `PUT` | `/athletes/unarchive` | Athletes | Unarchive athletes |
| `POST` | `/oauth/token` | Authentication | Get Token for a User |
| `POST` | `/oauth/refresh` | Authentication | Get Token for a User using a refresh token |
| `POST` | `/injection` | Data Injection | Update injected data |
| `DELETE` | `/injection` | Data Injection | Delete injected data |
| `POST` | `/injection/activities` | Data Injection | Create activity |
| `PUT` | `/injection/activities/{id}` | Data Injection | Update activity |
| `POST` | `/injection/template` | Data Injection | Get template |
| `GET` | `/periods/{period_id}/athletes/{athlete_id}/efforts` | Efforts Data | Get Efforts Data For Athlete in Period |
| `GET` | `/activities/{activity_id}/athletes/{athlete_id}/efforts` | Efforts Data | Get Efforts Data for Athlete in Activity |
| `DELETE` | `/entity_tags` | EntityTags | Delete EntityTag |
| `POST` | `/entity_tags/batch` | EntityTags | Create EntityTag |
| `DELETE` | `/entity_tags/batch` | EntityTags | Delete Multiple Tag Entities |
| `GET` | `/activities/{activity_id}/athletes/{athlete_id}/events` | Events Data | Get Events Data for Athlete in Activity |
| `GET` | `/periods/{period_id}/athletes/{athlete_id}/events` | Events Data | Get Events Data For Athlete in Period |
| `GET` | `/docs/spec` | Open API Specification | OAS in JSON format |
| `GET` | `/parameters` | Parameters | Get all Parameters |
| `POST` | `/parameters` | Parameters | Create a parameter |
| `GET` | `/parameters/{id}` | Parameters | Get Parameter Details |
| `PATCH` | `/parameters/{id}` | Parameters | Update a parameter |
| `DELETE` | `/parameters/{id}` | Parameters | Delete a parameter |
| `GET` | `/parameter_types` | Parameters | Get All Parameter Types |
| `GET` | `/periods` | Periods | Get all Periods |
| `GET` | `/periods/{id}` | Periods | Get Period Details |
| `GET` | `/periods/{id}/athletes` | Periods | Get all Athletes in a Period |
| `GET` | `/positions` | Positions | Get All Positions |
| `POST` | `/positions` | Positions | Create a Position |
| `GET` | `/activities/{activity_id}/athletes/{athlete_id}/sensor` | Sensor Data (10Hz) | Get Dual Stream 10Hz Sensor Data for Athlete in Activity |
| `GET` | `/periods/{period_id}/athletes/{athlete_id}/sensor` | Sensor Data (10Hz) | Get Dual Stream 10hz Sensor Data for Athlete in Period |
| `GET` | `/settings` | Settings | Get User Settings |
| `POST` | `/settings/default` | Settings | Create default athlete profile settings |
| `POST` | `/stats` | Stats | Query Stats Data |
| `GET` | `/tags` | Tags | Get all Tags |
| `POST` | `/tags` | Tags | Create an Tag |
| `PUT` | `/tags/{id}` | Tags | Update a Tag |
| `GET` | `/tags/{tag_type}` | Tags | Get All Tags Of TagType |
| `GET` | `/tagtype` | TagTypes | Get all Tag Types |
| `POST` | `/tagtype` | TagTypes | Create an Tag Type |
| `GET` | `/tagtype/{id}` | TagTypes | Get TagType Details |
| `PUT` | `/tagtype/{id}` | TagTypes | Update a Tag Type |
| `GET` | `/teams` | Teams | Get list of Teams |
| `POST` | `/teams` | Teams | Create a new Team |
| `GET` | `/teams/{id}` | Teams | Get Team Details |
| `PATCH` | `/teams/{id}` | Teams | Update a team |
| `GET` | `/teams/{id}/athletes` | Teams | Get all Athletes For a Team |
| `PATCH` | `/teams/{id}/athletes` | Teams | Move athletes to team |
| `GET` | `/venues` | Venues | List venues |
| `POST` | `/venues` | Venues | Create a venue |
| `GET` | `/venues/{id}` | Venues | Get one venue |
| `GET` | `/webhook_configs` | Webhooks | Get the list of Webhook Configurations |
| `POST` | `/webhook_configs` | Webhooks | Create Webhook Config |
| `GET` | `/webhook_configs/{webhook_config_id}` | Webhooks | Get Webhook Config Details |
| `DELETE` | `/webhook_configs/{webhook_config_id}` | Webhooks | Delete Webhook Configuration |
| `PUT` | `/webhook_configs/{webhook_config_id}` | Webhooks | Update Webhook Configuration |
| `GET` | `/webhook_events` | Webhooks | Get the list of Webhook Events |
| `GET` | `/webhook_events/{webhook_config_id}` | Webhooks | Get Webhook Events for Webhook Config |
<!-- generated:catapult-endpoint-inventory end -->

Two quirks of the spec as published:

- The deep activity operation is defined on the path key `/activities/{id}?include=all`.
  It is the same URL as `GET /activities/{id}` with `include=all`.
- `GET /periods/{id}` has no `operationId`, and the period events operation declares
  its `period_id` and `athlete_id` path parameters at path level, not on the
  operation.

## Listing activities

`GET /activities` query parameters, from the spec:

| Parameter | Type | Description in the spec |
|---|---|---|
| `page` | integer | Page number for pagination |
| `page_size` | integer | Number of items per page for pagination |
| `sort` | string | `start_time`, `name`, `duration`, `modified_at` or `owner_name`; prefix `-` for descending |
| `deleted` | integer | Set to 1 to return deleted activities instead |
| `include` | array | `actdic_status`, `activity_athletes`, comma separated |
| `start_time` | integer | Filter out activities with start time less than this value (POSIX time in seconds) |
| `end_time` | integer | Filter out activities with end time greater than this value (POSIX time in seconds) |
| `query` | string | Filter activities by name |
| `tags` | array | Filter activities by tags |
| `team_ids` | array | Filter activities by team ids |

The spec gives no default or maximum for `page_size`.

`GET /activities/{id}` takes `include` with `actdic_status`, `home_team`, `owner`,
`periods.period_athletes`, `periods.period_athletes.rotations`, `venue_field` and
`periods.tags`, or `all` for the deep activity. `GET /activities/{id}/athletes` takes
`include=device_info`.

The FAQ says activities and periods are told apart as matches or training by their
tags: "Activities and periods can be tagged within OpenField Console and Cloud and
these are regularly used by coaches for this purpose."

## Summary stats: `POST /stats`

The body is a `StatsRequest` (see Catapult data model):

| Field | Meaning, from the spec and the Query Stats Data page |
|---|---|
| `parameters` | Parameter names to return, from `GET /parameters` (the page's example is `average_player_load`) |
| `filters` | Array of `StatsFilter`: `name`, `comparison`, `values`. All filters must match. |
| `group_by` | Parameters to group by. Grouping adds the id and name of each group, for example `activity_id` and `activity_name`. |
| `sorting` | Parameters to sort by |
| `source` | `cached_stats` (data summarised for periods) or `annotation_stats` (data summarised for annotations) |
| `requested_only` | Return only the values indicated in `parameters` |

`StatsFilter.comparison` is one of `=`, `<>`, `>`, `>=`, `<`, `<=` in the spec. The
page's prose lists `!=` for "not equal" instead of `<>`.

The response is an array of `StatRow`: one value per parameter, keyed by name. A
failed calculation gives `null`, and `errors` holds `type` (`DIV_ZERO`, `NO_EQ`,
`NO_SET`, `NO_VAR`, `PARSE` or `UNSPECIFIED`), `message` and `calculation` for that
parameter.

The FAQ says activity and period stats need separate calls, results are not limited
by the number of activities, and the endpoint has a 60-second timeout "which you may
experience for overly complex combinations of groupings".

## 10 Hz sensor data

`GET /activities/{activity_id}/athletes/{athlete_id}/sensor` and
`GET /periods/{period_id}/athletes/{athlete_id}/sensor` take the same query
parameters:

| Parameter | Type | Description in the spec |
|---|---|---|
| `start_time`, `end_time` | integer | Time window |
| `page` | integer | Page number when paginating |
| `page_size_seconds` | integer | Page size in seconds; 10 gives about 100 rows (10 records per second) |
| `stream_type` | string | `gps` or `lps` only |
| `data_source` | string | `live` instead of the default post-activity sync workflow (`munged`) |
| `nulls` | integer | `1` returns null for invalid positional data instead of zero |
| `lps_field` | string | `1` returns field x,y correctly for LPS activities |
| `xy_middle` | string | `1` puts the x,y origin at the field middle instead of bottom left |
| `frequency` | number | Resampling frequency in Hz, up to 20. Default `0.0` means no resampling. Above the source rate it interpolates, so it "does not add measured detail". |
| `parameters` | string | Comma-separated sample fields to return (see `SensorData`) |
| `field_centre_latitude`, `field_centre_longitude`, `field_rotation`, `field_length`, `field_width` | number | Optional field overrides |

The reference page says that when `stream_type` is not given, GPS or LPS data is
returned "according to the stream type applied to the period or activity in
OpenField". Field meanings and the x,y method are in Catapult sensor, efforts and
events.

## Efforts and events

Efforts: `GET /activities/{activity_id}/athletes/{athlete_id}/efforts` and
`GET /periods/{period_id}/athletes/{athlete_id}/efforts`.

| Parameter | Description in the spec |
|---|---|
| `effort_types` (required) | `acceleration`, `velocity` or both, comma separated |
| `start_time`, `end_time` | UNIX timestamp in seconds |
| `velocity_bands` | Comma-separated bands 1 to 8; all bands if not given |
| `acceleration_bands` | Comma-separated bands -3 to 3; if not given, -3, -2, -1, 1, 2 and 3 |

Events: `GET /activities/{activity_id}/athletes/{athlete_id}/events` and
`GET /periods/{period_id}/athletes/{athlete_id}/events`.

| Parameter | Description in the spec |
|---|---|
| `event_types` (required) | Comma-separated event types, as numbers, names or both (the spec's example: `5,6,7,ima_acceleration,ima_jump`) |
| `start_time`, `end_time` | Time window (integer) |
| `ima_acceleration_intensity_threshold` | Return only events with an intensity above this value |

The spec does not list which number stands for which event type.

## Writing data

Write operations in the spec, grouped:

- Activities: `PUT /activities/{id}` changes the name (and `venue_field_id`);
  `DELETE /activities` deletes by `ids`; `PUT /activities/user/{user_id}` moves
  activities to another user.
- Athletes: `POST /athletes`, `PUT /athletes/{id}`, `PUT /athletes/archive` and
  `PUT /athletes/unarchive` (which return `moved` and `skipped` ids).
- Teams: `POST /teams`, `PATCH /teams/{id}` (updates a team; fields left out keep
  their values, a `multipart/form-data` body can also replace the logo, and the
  user needs the Team Settings permission) and `PATCH /teams/{id}/athletes`. The
  spec fetched on 2026-12-09 no longer has a delete operation for a team.
- Annotations and annotation categories, parameters (custom ones only), positions,
  tags, tag types, entity tags, venues, threshold sets, webhook configs.
- Data injection: `POST /injection/activities` creates an activity with periods and
  athletes; `POST /injection` adds values from a CSV file or a JSON array;
  `POST /injection/template` returns a CSV template; `DELETE /injection` removes
  injected data.

`PUT /activities/user/{user_id}` and `POST /injection/activities` can return `503`
when another update to an athlete's device mappings is running.
