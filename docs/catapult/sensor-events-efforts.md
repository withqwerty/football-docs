---
source_type: curated
source_url: https://docs.connect.catapultsports.com/reference/sensor-data-10hz
archived_url: https://web.archive.org/web/20261201001358/https://docs.connect.catapultsports.com/reference/sensor-data-10hz
upstream_version: OpenField Connect v6 API 6.0.0 (OpenAPI 3.0.0)
crawled_at: 2026-11-30
---

# Catapult Sensor, Efforts and Events

## Sensor data fields (10 Hz)

From the "Sensor Data (10Hz)" page and the `parameters` description in the spec.
Sensor data comes from activities that have been "full-synced" with OpenField
Cloud. The `parameters` query parameter picks which of these each sample carries:

| Field | Meaning on the page or in the spec |
|---|---|
| `id` | SensorData database identifier |
| `ts` | Timestamp second of the record (Unix seconds) |
| `cs` | Timestamp centiseconds of the record |
| `lat` | Latitude |
| `long` | Longitude |
| `o` | Odometer, accumulated |
| `v` | Velocity, instantaneous |
| `a` | Acceleration, instantaneous |
| `hr` | Heart rate, instantaneous |
| `pl` | PlayerLoad, accumulated |
| `pli` | Instantaneous PlayerLoad (in the spec; not in the page's list) |
| `mp` | Metabolic power |
| `sl` | Smooth load, instantaneous |
| `pq` | Positional quality, as a percentage |
| `ref` | Reference points: number of satellites (GPS) or ClearSky receivers (LPS) for the record |
| `hdop` | Horizontal dilution of precision (GPS only) |
| `rv` | Raw velocity, instantaneous |
| `alt` | Altitude |
| `face` | Facing direction |
| `xy` | Field co-ordinates; returned as `x` and `y` in `SensorData` |
| `mechp` | Mechanical power (W/kg) |

The spec adds for `mechp`: it is to 2 decimal places, returned only when requested
and only for accounts with Multidirectional Load, and `0` can mean it could not be
computed. Units for velocity, acceleration and distance are not stated per field.
The Authentication page says integration tokens follow the user's unit settings.

`lat`, `long` and `hr` are personal data about the athlete wearing the device.

## Field x,y co-ordinates

From the "Sensor Data (10Hz)" page:

- x,y are produced for every sample when the stream has positional data.
- Each activity is linked to a field, configured with a centre and a bottom-left
  latitude and longitude.
- By default x,y are distances from the field's bottom-left corner to the sample's
  latitude and longitude.
- `xy_middle=1` measures from the field centre instead.
- `lps_field=1` uses a generalised LPS field in place of the activity's field. The
  page gives its settings as width 141.0, length 160.0, rotation 0.0, centre
  latitude -37.830257415771484, centre longitude 144.95399475097656.
- For LPS data the page says `lps_field` with `xy_middle=1` is needed to get the
  expected x,y "if the Clearsky system has been surveyed where the centre location
  has an x,y co-ordinate of 0,0".
- The spec also takes `field_centre_latitude`, `field_centre_longitude`,
  `field_rotation`, `field_length` and `field_width` as overrides.

The docs do not state the units of x and y.

## Effort types

From the "Efforts Data" page. Efforts are acceleration and velocity efforts. The
page gives each attribute with a short key; the spec's response uses the long name.

| Effort type | Attribute (page key) | Unit or range on the page |
|---|---|---|
| velocity | `start_time` (`dt`) | UNIX timestamp, with milliseconds |
| velocity | `end_time` (`et`) | UNIX timestamp, with milliseconds |
| velocity | `band` (`bnum`) | integer 1 to 8, one per velocity band |
| velocity | `start_velocity` (`sval`) | metres per second |
| velocity | `end_velocity` (`eval`) | metres per second |
| velocity | `max_velocity` (`mval`) | metres per second |
| velocity | `distance` (`dist`) | metres |
| acceleration | `start_time` (`dt`) | UNIX timestamp, with milliseconds |
| acceleration | `end_time` (`et`) | UNIX timestamp, with milliseconds |
| acceleration | `band` (`bnum`) | integer -3 to 3, one per acceleration band |
| acceleration | `acceleration` (`mval`) | metres per second per second |
| acceleration | `distance` (`dist`) | metres |

The spec types `band` as a string, while the page calls it an integer. The
`acceleration_bands` parameter says bands -3 to 3 match deceleration and
acceleration bands 1 to 3 in OpenField Cloud, "including 0".

## Event types

From the "Events Data" page. The page says the events available in an account "are
configured by Catapult staff and based on your sport". Each type comes from an
algorithm version or a sport plugin, named in brackets on the page.

| Event type | Plugin or version on the page | Attributes and units |
|---|---|---|
| `ima_acceleration` | IMA v2.0 and v2.1 | `intensity` (m/s, peak area); `direction` (1/12 of a circle; divide by 12 and multiply by 360 for degrees) |
| `ima_jump` | IMA v2.0 | `height` (metres) |
| `ima_impact` | IMA v2.0, or v2.3 from the impacts plugin | `impact` (g); `direction` (0 side / horizontal, 1 vertical) |
| `goalkeeping_v1` | gkv1 | `intensity` (g, negative for left dives); `time_to_feet` (seconds) |
| `goalkeeping_v2` | gkv2 | `direction` (left 10, right 4, middle 0); `load`; `time_to_feet` (seconds); `pre_event_load`, `impact_load`, `post_event_load` (dive load units) |
| `football_movement_analysis` | movementmetrics | `movement_type`: 0 Very_Low_Intensity (not reported), 1 Low_Intensity, 2 Running_Medium_Intensity, 3 Running_High_Intensity, 4 Dynamic_Medium_Intensity, 5 Dynamic_High_Intensity |
| `free_running` | movementmetrics | `burst_duration` (seconds); `stride_count`; `burst_load` (accumulated PlayerLoad); `burst_distance` (metres) |
| `running_symmetry` | runningsymmetry64 | `foostrikes` (count, spelt so on the page); `imbalance` (%); `distance` (metres); `line_deviation` (%); `avg_velocity`, `max_velocity` (m/s) |

The page also lists event types for other sports: `cricket_delivery_au`,
`cricket_delivery`, `ice_hockey_mp`, `ice_hockey_stride`, `ice_hockey_bout`,
`baseball_pitch_v1`, `baseball_pitch`, `baseball_swing_v1`, `baseball_swing`,
`baseball_throw`, `rugby_union_scrum`, `rugby_union_contact_involvement`,
`rugby_union_kick`, `rugby_union_lineout`, `rugby_league_tackle`,
`us_football_lineman_contact`, `us_football_throw`, `us_football_impact`,
`basketball` and `tennis`.

## Events in the spec

The spec's `EventsData` names only three arrays: `ima_acceleration`, `ima_jump` and
`goalkeeping_v2`. Its item schema for `ima_acceleration` lists `start_time`,
`end_time`, `version` and `height`, the same as `ima_jump`, not the `intensity` and
`direction` the Events page gives. The `event_types` parameter accepts numbers as
well as names, but neither the spec nor the page maps the numbers to types.
