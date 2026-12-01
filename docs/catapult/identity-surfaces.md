---
source_type: curated
source_url: https://docs.connect.catapultsports.com/reference/getallactivities
archived_url: https://web.archive.org/web/20261201001228/https://docs.connect.catapultsports.com/reference/getallactivities
upstream_version: OpenField Connect v6 API 6.0.0 (OpenAPI 3.0.0)
crawled_at: 2026-11-30
---

# Catapult Identity Surfaces

## ID fields in the Catapult API

From the assembled OpenField Connect v6 spec (`specs/catapult/openapi.json`):

| Entity | ID field | Type in the spec | Where it appears |
|---|---|---|---|
| Activity (session) | `id`, `activity_id` | `string` | `ActivityListItem`, `Activity`, `DeepActivity`; `activity_id` on periods, annotations and injection requests; `{activity_id}` path parameter |
| Period (drill, split) | `id`, `period_id` | `string` | `Period`, `ActivityPeriod`, `PeriodAthlete`, `Annotation`; `{period_id}` path parameter |
| Athlete (player) | `id`, `athlete_id` | `string` | `Athlete`, `TeamHistory`, `DeviceInfo`, sensor, efforts and events responses; `{athlete_id}` path parameter |
| Athlete in an activity | `activity_athlete_id` | `string` | `ActivityAthlete` |
| Device | `device_id` | `number` (`DeviceInfo`, `ActivityDictionary`) or `integer` (`Sensor`, `Efforts`, `Events`) | Devices of an activity, and each per-athlete data response |
| Team | `id`, `team_id`, `current_team_id` | `string` (`format: uuid` on `UnarchiveAthletesRequest.team_id`) | `Team`, `TeamHistory`, `Athlete`, data responses |
| Position | `id`, `position_id` | `string` | `Position`, `Athlete` |
| Venue, venue field | `id`, `venue_field_id` | `string` | `Venue`, `VenueField`, `Activity` |
| Parameter | `id` (`uuid`), `slug` | `string` | `Parameter`; `slug` is the name used in stats |
| Tag, tag type | `id`, `tag_type_id` | `string` (`TagType.id` is `uuid`) | `Tag`, `TagItem`, `TagType` |
| Annotation | `id`, `parent_id`, `imported_id` | `string` | `Annotation` |
| User (activity owner) | `id`, `owner_id`, `user_id` | `string` | `User`, activities, periods, `OAuthResponse` |
| Customer (account) | `customer_id` | `integer` | `User`, `WebhookConfig`, webhook payload `customer.id` |

The spec's example values for these string ids are UUIDs, but the spec sets
`format: uuid` only on the fields noted above. Treat them as opaque strings.

## Other identifiers in responses

- `game_id` on `ActivityListItem` and `DeepActivity` is a `string`. The spec gives
  no description, so it does not say whether it holds an external match id.
- `player_id` on the sensor, efforts and events responses is a `string` with no
  description; its examples are empty strings.
- `imported_id` on annotations has no description. The Annotations page says
  annotations "are often used to represent data from external systems such as play
  data, ball-possession etc.", so a client can keep its own event id there.
- `jersey` is a string on the athlete and data schemas. It is a shirt number, not
  an identifier.
- Parameter `slug` values are unique within an account. Athlete threshold sets use
  their own `parameter_slug` values, which can differ (see Catapult parameters and
  metrics).

## Joining Catapult data to football data providers

The spec has no field that holds an id from a football data provider. To join
Catapult data to match data, a club needs its own mapping:

- Athletes: map `athlete_id` to the club's player ids. Names, date of birth and
  jersey are personal data or not unique; do not use them as join keys.
- Matches: find the activity by time (`start_time`, `end_time`, POSIX seconds) and
  by tags. The FAQ says coaches tag activities and periods to tell matches from
  training.
- Within a match, use periods for halves or drills, and annotations
  (`imported_id`) to carry another system's event ids.

Catapult owns Impect (see Catapult data provenance). The two products' ids are
separate; the Impect docs here describe Impect's own open-data ids.

## Personal data in identity fields

`Athlete`, `ActivityAthlete` and the sensor, efforts and events responses carry the
athlete's first and last name. `Athlete` also carries gender, height, weight, date
of birth and maximum heart rate. `User` carries name and email. These are personal
data; the field tables in Catapult data model mark them.
