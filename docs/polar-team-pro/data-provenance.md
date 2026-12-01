---
source_type: curated
source_url: https://www.polar.com/en/developers
archived_url: https://web.archive.org/web/20261130234720/https://www.polar.com/en/developers
upstream_version: null
crawled_at: 2026-11-30
---

# Polar Team Pro data provenance

## Polar Team Pro data sources

**Category:** first-party.

The data comes from Polar's own team system. A team's players wear Polar Team Pro
sensors, and the Polar Team Pro system stores the sessions. The API returns that
team's own data to a client that the team coach has authorised.

Sources, checked 2026-11-30:

- The developers page (https://www.polar.com/en/developers): "Team Pro API provides
  data from Polar team Pro System."
- The Polar API Limited License Agreement
  (https://www.polar.com/en/legal/polar-api-agreement, latest update 22 August
  2025) says the Polar Team Pro API "enables transfer of data from Polar Team Pro
  system to other applications", and that for Polar Team Pro the system's user is
  the data controller and Polar is the data processor.
- The TeamPro API page (https://www.polar.com/teampro-api/) says the coach grants
  access to "team data and team member's exercise data".

Values such as `training_load`, `cardio_load`, `muscle_load`, `training_benefit`,
`running_index` and `recovery_time_ms` are Polar's own calculations on the sensor
data. The API page names them but does not define how they are calculated.

## What the data is and is not

- It is data about one customer's own teams and players. It is not league-wide or
  match event data.
- A player's list can also hold `INDIVIDUAL` sessions. The page describes these
  as "players' personal training session".
- It holds personal data (player names) and health data (heart rate, RR intervals,
  RMSSD, training and recovery loads, and fat, carbohydrate and protein
  percentages). Under UK and EU GDPR, health data is special category data. A user
  needs their own lawful basis to process it.
- The docs here describe the API surface only. They contain no athlete data.
