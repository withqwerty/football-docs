---
source_type: curated
source_url: https://docs.ams.teamworksapp.com/docs/understanding-ams-data-structures.md
archived_url: https://web.archive.org/web/20261130235148/https://docs.ams.teamworksapp.com/docs/understanding-ams-data-structures.md
upstream_version: null
crawled_at: 2026-11-30
---

# Teamworks AMS data provenance

## Teamworks AMS data sources

**Category:** first-party (the customer's own data, held in a platform Teamworks
runs).

Teamworks AMS stores what each customer records in it. The "Understanding AMS Data
Structures" guide says the customer's administrators and builders "have configured
its data structures — not Teamworks", and every record is saved against one of the
customer's users. Data arrives by entry in the AMS web and mobile apps, by import
through the API (for example `POST /api/v1/eventimport`), or from other integrations
a club connects. Teamworks does not supply football data of its own.

Some values are derived. Event forms "can include calculated fields that derive values
from historical data" (the guide); the "Bulk Importing Events" recipe names rolling
averages, season totals and ACWR as examples. The formulas are set by each customer,
not documented by Teamworks.

Checked 2026-11-30.

## What the data is and is not

- It is one club's own data about its own athletes and staff. It is not league-wide,
  match event or tracking data, and it holds no data provider IDs.
- Its content depends on the club's forms. Two clubs' AMS sites can hold quite
  different data under different names.
- It commonly holds personal data and health data: names, email addresses, dates of
  birth, sex, phone numbers and addresses on user records, and whatever wellness,
  medical or injury forms a club builds (the guide's examples include injury
  assessments, wellness checks, emergency contacts and passport details). Under UK
  and EU GDPR, health data is special category data. A user needs their own lawful
  basis to process it.
- The docs here describe the API surface only: field names and types. They contain no
  athlete data and no sample values from a real site.
