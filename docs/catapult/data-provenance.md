---
source_type: curated
source_url: https://docs.connect.catapultsports.com/reference/sensor-data-10hz
archived_url: https://web.archive.org/web/20261201001358/https://docs.connect.catapultsports.com/reference/sensor-data-10hz
upstream_version: null
crawled_at: 2026-11-30
---

# Catapult data provenance

## Catapult data sources

**Category:** first-party.

The data comes from Catapult's own devices and software. A customer's athletes wear
Catapult devices; OpenField processes the recordings, and OpenField Connect returns
that customer's own data.

Sources, read 2026-11-30:

- The Sensor Data (10Hz) page says sensor endpoints return time series "for
  activities that have been 'full-synced' with OpenField Cloud", with position from
  GPS or from LPS "in the case ClearSky was used to capture position".
- The Events Data page says events are "sports-specific metrics recorded by an
  Athlete", produced by Catapult's inertial (IMA) algorithms and sport plugins, and
  configured per account "by Catapult staff and based on your sport".
- The Parameters page calls parameters "the raw or derived values that quantify
  athletic performance within OpenField". Calculated parameters are derived from
  other parameters (`calculation`).

## Data that is not from the device

- Data injection (`/injection`) adds values from outside the device to an
  activity, or creates an activity with periods and athletes. `is_injected` on
  activities and periods marks it.
- Annotations, the Annotations page says, "are often used to represent data from
  external systems such as play data, ball-possession etc."
- Tags, names and athlete details are entered by the customer.

## Impect

Catapult owns Impect, which football-docs indexes separately (see the Impect docs).
Catapult agreed to buy IMPECT GmbH in October 2025
([Built In, 14 October 2025](https://builtin.com/articles/catapult-sports-acquires-football-intelligence-platform-impect-20251014)).
Impect's event data is a separate product with its own collection; it is not
returned by OpenField Connect.

## What the data is and is not

- It is data about a customer's own athletes and sessions. It is not league-wide or
  match event data.
- It holds personal and health data: names, date of birth, gender, height, weight,
  heart rate and GPS position. Under UK and EU GDPR, health data is special
  category data. A user needs their own lawful basis to process it.
- The docs here describe the API surface only. They contain no athlete data.
