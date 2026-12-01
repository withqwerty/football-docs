---
source_type: curated
source_url: https://docs.connect.catapultsports.com/reference/athlete-thresholds
archived_url: https://web.archive.org/web/20261201001513/https://docs.connect.catapultsports.com/reference/athlete-thresholds
upstream_version: OpenField Connect v6 API 6.0.0 (OpenAPI 3.0.0)
crawled_at: 2026-11-30
---

# Catapult Parameters and Metrics

## Parameters in OpenField

From the "Parameters" page: parameters, "sometimes referred to as Metrics", are
"the raw or derived values that quantify athletic performance within OpenField, and
include PlayerLoad, heart rate, banded velocity and acceleration metrics, amongst
many others".

- `GET /parameters` lists the parameters of the account; `GET /parameter_types`
  lists the parameter types.
- A parameter's `name` can be changed in OpenField. `original_name` and `slug`
  cannot, and `slug` "is considered globally unique within your OpenField account".
- A calculated parameter is built from others; `calculation` holds its equation.
- `POST /parameters` creates a parameter, always of the "Custom" type. Only Custom
  parameters can be updated (`PATCH /parameters/{id}`, `403` otherwise) or
  deleted (`DELETE /parameters/{id}`).
- `unit_type` is one of `count`, `distance`, `duration`, `percentage`, `speed`,
  `weight`, or an empty string for arbitrary units such as PlayerLoad.

## Which parameter names to use with `POST /stats`

The Query Stats Data page says `parameters` takes names "from the list supplied
through the /parameters endpoint (e.g. average_player_load)". The full list depends
on the account and is not published. Read it from `GET /parameters` and use each
parameter's `slug`.

## Athlete threshold parameter slugs

The "Athlete Thresholds" page publishes the parameters that can be added to an
athlete threshold set, with the `parameter_slug` to send in
`thresholdSetAthletes[].parameters[]` of `PUT /threshold_sets/{id}`. The page warns
that these slugs "can be **different** to the slug values used in other API
endpoints such as `/stats` or `/parameters`". A threshold set holds up to 10
parameters. The 144 rows below are copied from the page, in its order.

| Athlete threshold `parameter_slug` | Parameter name on the page |
|---|---|
| `max_vel` | Maximum Velocity |
| `total_distance` | Total Distance |
| `player_load` | Player Load |
| `field_time` | Field Time |
| `dist_per_min` | Distance Per Minute |
| `pl_per_min` | Player Load Per Minute |
| `max_hr` | Max Heart Rate |
| `mean_hr` | Mean Heart Rate |
| `hr_duration_band1` | Heart Rate Duration Band 1 |
| `hr_duration_band2` | Heart Rate Duration Band 2 |
| `hr_duration_band3` | Heart Rate Duration Band 3 |
| `hr_duration_band4` | Heart Rate Duration Band 4 |
| `hr_duration_band5` | Heart Rate Duration Band 5 |
| `hr_duration_band6` | Heart Rate Duration Band 6 |
| `hr_duration_band7` | Heart Rate Duration Band 7 |
| `hr_duration_band8` | Heart Rate Duration Band 8 |
| `percentage_hr_max` | Percentage Heart Rate Max |
| `red_zone_minutes` | Heart Rate Red Zone Minutes |
| `percentage_max_vel` | Maximum Velocity (% Max) |
| `velocity_distance_band1` | Velocity Distance Band 1 |
| `velocity_distance_band2` | Velocity Distance Band 2 |
| `velocity_distance_band3` | Velocity Distance Band 3 |
| `velocity_distance_band4` | Velocity Distance Band 4 |
| `velocity_distance_band5` | Velocity Distance Band 5 |
| `velocity_distance_band6` | Velocity Distance Band 6 |
| `velocity_distance_band7` | Velocity Distance Band 7 |
| `velocity_distance_band8` | Velocity Distance Band 8 |
| `velocity_duration_band1` | Velocity Duration Band 1 |
| `velocity_duration_band2` | Velocity Duration Band 2 |
| `velocity_duration_band3` | Velocity Duration Band 3 |
| `velocity_duration_band4` | Velocity Duration Band 4 |
| `velocity_duration_band5` | Velocity Duration Band 5 |
| `velocity_duration_band6` | Velocity Duration Band 6 |
| `velocity_duration_band7` | Velocity Duration Band 7 |
| `velocity_duration_band8` | Velocity Duration Band 8 |
| `velocity_effort_band2` | Velocity Effort Band 2 |
| `velocity_effort_band3` | Velocity Effort Band 3 |
| `velocity_effort_band4` | Velocity Effort Band 4 |
| `velocity_effort_band5` | Velocity Effort Band 5 |
| `velocity_effort_band6` | Velocity Effort Band 6 |
| `velocity_effort_band7` | Velocity Effort Band 7 |
| `velocity_effort_band8` | Velocity Effort Band 8 |
| `velocity_distance_set2_band1` | Velocity Distance Band 1 (Set 2) |
| `velocity_distance_set2_band2` | Velocity Distance Band 2 (Set 2) |
| `velocity_distance_set2_band3` | Velocity Distance Band 3 (Set 2) |
| `velocity_distance_set2_band4` | Velocity Distance Band 4 (Set 2) |
| `velocity_distance_set2_band5` | Velocity Distance Band 5 (Set 2) |
| `velocity_distance_set2_band6` | Velocity Distance Band 6 (Set 2) |
| `velocity_distance_set2_band7` | Velocity Distance Band 7 (Set 2) |
| `velocity_distance_set2_band8` | Velocity Distance Band 8 (Set 2) |
| `velocity_effort_set2_band2` | Velocity Effort Band 2 (Set 2) |
| `velocity_effort_set2_band3` | Velocity Effort Band 3 (Set 2) |
| `velocity_effort_set2_band4` | Velocity Effort Band 4 (Set 2) |
| `velocity_effort_set2_band5` | Velocity Effort Band 5 (Set 2) |
| `velocity_effort_set2_band6` | Velocity Effort Band 6 (Set 2) |
| `velocity_effort_set2_band7` | Velocity Effort Band 7 (Set 2) |
| `velocity_effort_set2_band8` | Velocity Effort Band 8 (Set 2) |
| `dec_1_eff` | Deceleration Effort Band 1 |
| `dec_2_eff` | Deceleration Effort Band 2 |
| `dec_3_eff` | Deceleration Effort Band 3 |
| `acc_1_eff` | Acceleration Effort Band 1 |
| `acc_2_eff` | Acceleration Effort Band 2 |
| `acc_3_eff` | Acceleration Effort Band 3 |
| `acc_1_to_3_efforts` | Acceleration Bands 1-3 Efforts |
| `acc_2_to_3_efforts` | Acceleration Bands 2-3 Efforts |
| `dec_1_to_3_efforts` | Deceleration Bands 1-3 Efforts |
| `dec_2_to_3_efforts` | Deceleration Bands 2-3 Efforts |
| `high_speed_duration` | High Speed Duration |
| `high_speed_duration_percentage` | High Speed Duration % |
| `high_speed_dist` | High Speed Distance |
| `high_speed_dist_percentage` | High Speed Distance % |
| `high_speed_eff` | High Speed Effort |
| `high_speed_eff_percentage` | High Speed Effort % |
| `high_pl_duration` | High Intensity Player Load Duration |
| `high_pl_duration_percentage` | High Intensity Player Load Duration % |
| `high_pl` | High Intensity Player Load |
| `high_pl_percentage` | High Intensity Player Load % |
| `very_high_speed_duration` | Very High Speed Duration |
| `very_high_speed_duration_percentage` | Very High Speed Duration % |
| `very_high_speed_dist` | Very High Speed Distance |
| `very_high_speed_dist_percentage` | Very High Speed Distance % |
| `very_high_speed_eff` | Very High Speed Effort |
| `very_high_speed_eff_percentage` | Very High Speed Effort % |
| `very_high_pl_duration` | Very High Intensity Player Load Duration |
| `very_high_pl_duration_percentage` | Very High Intensity Player Load Duration % |
| `very_high_pl` | Very High Intensity Player Load |
| `very_high_pl_percentage` | Very High Intensity Player Load % |
| `goalie_load` | Goalie Load |
| `goalie_load_per_min` | Goalie Load Per Minute |
| `goalie_down_count` | Goalie Down Count |
| `fmp_very_low_duration` | FMP Very Low Duration |
| `fmp_very_low_duration_percentage` | FMP Very Low Duration % |
| `fmp_low_duration` | FMP Low Duration |
| `fmp_low_duration_percentage` | FMP Low Duration % |
| `fmp_run_med_duration` | FMP Running Medium Duration |
| `fmp_run_med_duration_percentage` | FMP Running Medium Duration % |
| `fmp_run_high_duration` | FMP Running High Duration |
| `fmp_run_high_duration_percentage` | FMP Running High Duration % |
| `fmp_dynamic_med_duration` | FMP Dynamic Medium Duration |
| `fmp_dynamic_med_duration_percentage` | FMP Dynamic Medium Duration % |
| `fmp_dynamic_high_duration` | FMP Dynamic High Duration |
| `fmp_dynamic_high_duration_percentage` | FMP Dynamic High Duration % |
| `fmp_total_run_duration` | FMP Total Running Duration |
| `fmp_total_run_duration_percentage` | FMP Total Running Duration % |
| `fmp_total_dynamic_duration` | FMP Total Dynamic Duration |
| `fmp_total_dynamic_duration_percentage` | FMP Total Dynamic Duration % |
| `metabolic_power_band1_total_distance` | MP Band 1 Total Distance |
| `metabolic_power_band2_total_distance` | MP Band 2 Total Distance |
| `metabolic_power_band3_total_distance` | MP Band 3 Total Distance |
| `metabolic_power_band4_total_distance` | MP Band 4 Total Distance |
| `metabolic_power_band5_total_distance` | MP Band 5 Total Distance |
| `metabolic_power_band6_total_distance` | MP Band 6 Total Distance |
| `metabolic_power_band7_total_distance` | MP Band 7 Total Distance |
| `metabolic_power_band8_total_distance` | MP Band 8 Total Distance |
| `metabolic_power_band1_distance_percentage` | MP Band 1 Total Distance % |
| `metabolic_power_band2_distance_percentage` | MP Band 2 Total Distance % |
| `metabolic_power_band3_distance_percentage` | MP Band 3 Total Distance % |
| `metabolic_power_band4_distance_percentage` | MP Band 4 Total Distance % |
| `metabolic_power_band5_distance_percentage` | MP Band 5 Total Distance % |
| `metabolic_power_band6_distance_percentage` | MP Band 6 Total Distance % |
| `metabolic_power_band7_distance_percentage` | MP Band 7 Total Distance % |
| `metabolic_power_band8_distance_percentage` | MP Band 8 Total Distance % |
| `metabolic_power_band1_total_duration` | MP Band 1 Total Duration |
| `metabolic_power_band2_total_duration` | MP Band 2 Total Duration |
| `metabolic_power_band3_total_duration` | MP Band 3 Total Duration |
| `metabolic_power_band4_total_duration` | MP Band 4 Total Duration |
| `metabolic_power_band5_total_duration` | MP Band 5 Total Duration |
| `metabolic_power_band6_total_duration` | MP Band 6 Total Duration |
| `metabolic_power_band7_total_duration` | MP Band 7 Total Duration |
| `metabolic_power_band8_total_duration` | MP Band 8 Total Duration |
| `metabolic_power_band1_duration_percentage` | MP Band 1 Total Duration % |
| `metabolic_power_band2_duration_percentage` | MP Band 2 Total Duration % |
| `metabolic_power_band3_duration_percentage` | MP Band 3 Total Duration % |
| `metabolic_power_band4_duration_percentage` | MP Band 4 Total Duration % |
| `metabolic_power_band5_duration_percentage` | MP Band 5 Total Duration % |
| `metabolic_power_band6_duration_percentage` | MP Band 6 Total Duration % |
| `metabolic_power_band7_duration_percentage` | MP Band 7 Total Duration % |
| `metabolic_power_band8_duration_percentage` | MP Band 8 Total Duration % |
| `hmld_gen2` | HMLD (Gen 2) |
| `hmld_per_minute_gen2` | HMLD/Min (Gen 2) |
| `peak_meta_power` | Peak Metabolic Power |
| `average_metabolic_power` | Average Metabolic Power |
| `equivalent_distance` | Equivalent Distance |
| `equivalent_distance_index` | Equivalent Distance Index |

The page gives no units or definitions for these parameters, and does not expand
the abbreviations FMP, MP and HMLD.
