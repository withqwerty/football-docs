---
source_type: curated
source_url: https://www.kitmanlabs.com/blog/api-intelligence-platform/
archived_url: https://web.archive.org/web/20261130234841/https://www.kitmanlabs.com/blog/api-intelligence-platform/
upstream_version: null
crawled_at: 2026-11-30
---

# Kitman Labs data provenance

## Kitman Labs data sources

**Category:** first-party (the customer's own data), with third-party device data
the customer connects.

The API returns data that the customer organisation holds in iP: Intelligence
Platform: athlete profiles, squads, questionnaire answers, training variables,
medical records, sessions and fixtures. The launch post calls it "the structured
data already captured in iP". The public sources describe no dataset that Kitman
Labs itself supplies through the API.

Source: [Your Data, Your Way: Introducing API for iP: Intelligence Platform](https://www.kitmanlabs.com/blog/api-intelligence-platform/)
(2 June 2025, read 2026-11-30): the API "allows teams to securely access structured
data and utilize it in external systems", covering "athlete profiles, staff, squads,
training variables, and survey results" (iP Core), medical data (Performance
Medicine), "load, output, and assessment metrics" (Performance Optimization),
coaching and development data, and "schedules, fixtures, and competition data"
(League Operations).

## Third-party data inside iP

The endpoint PDF lists "Third-Party Metrics", described as "External performance
metrics integrated into the system (i.e GPS, Vald)", with third-party sources and
metric names. These values come from other vendors' devices that the customer
connects to iP, not from Kitman Labs. Name the source vendor when you use them.
The [product page](https://www.kitmanlabs.com/platform/sports-data-integration-api/)
says the API exports "internal and third-party performance data".

## What the data is and is not

- It is one organisation's (or one association's) own operational data. It is not
  league-wide event or tracking data.
- Fixtures and competitions describe the customer's schedule. The public sources do
  not say where fixture data comes from or whether it carries a league's or data
  provider's IDs.
- The public sources make no claim about modelled outputs (such as injury risk)
  being available through the API. The endpoint list has none.
- The product page says that once data is exported, "Kitman Labs is no longer the
  data processor, and your organization assumes responsibility for its use and
  management."
