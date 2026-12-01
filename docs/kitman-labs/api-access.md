---
source_type: curated
source_url: https://www.kitmanlabs.com/platform/sports-data-integration-api/
archived_url: https://web.archive.org/web/20261130234633/https://www.kitmanlabs.com/platform/sports-data-integration-api/
upstream_version: null
crawled_at: 2026-11-30
---

# Kitman Labs API Access

## Overview

Kitman Labs sells iP: Intelligence Platform, an athlete management, medical and
performance system for clubs, leagues and governing bodies. The "API for iP:
Intelligence Platform" (also called the Sports Data Integration API) gives a
customer programmatic access to the data its own organisation holds in iP.

- Product page: https://www.kitmanlabs.com/platform/sports-data-integration-api/
- Launch post (2 June 2025): https://www.kitmanlabs.com/blog/api-intelligence-platform/
- Public endpoint list (PDF):
  https://www.kitmanlabs.com/wp-content/uploads/2025/05/KL_API_Endpoints_2.pdf
  (see Kitman Labs API endpoints)

All three were read on 2026-11-30.

## What is public and what is not

Kitman Labs gives the technical documentation to customers only. The product page
says: "Once your organization has been provisioned with API access, your team will
receive credentials and a link to our technical documentation."

What the public sources show:

- endpoint paths, HTTP methods and a one-line name for each endpoint (the PDF)
- the endpoint groups and the iP Solutions they belong to
- the access model, in outline (below)

What the public sources do not show:

- the base URL or host name (the PDF gives paths only, each starting `/api/external/`)
- request bodies, query parameters, pagination and filters
- response schemas, field names and types
- the authentication flow (how a token is issued, its header, its lifetime)
- rate limits, error codes and versioning

These docs therefore list paths and purposes only. Do not infer field names from
the endpoint names.

## Who can use the API

From the product page FAQ, read 2026-11-30:

| Question | What the page says |
|---|---|
| Do I need iP? | "Yes. The API is an add-on to the Platform." |
| Free tier? | "While there is no free tier, our team is happy to walk you through its capabilities". The page calls the API "a paid, enterprise-grade product". |
| Pricing | "Pricing depends on the Solutions you've enabled and the scope of access required." No prices are published. |
| Which endpoints? | "You'll only access endpoints relevant to your current configuration". Access follows the Solutions the organisation has enabled in iP. |

The launch post names the Solutions the API covers: iP Core, Performance Medicine,
Performance Optimization, Coaching & Development and League Operations.

## Authentication and permissions

The product page says, without further detail:

- "Access is managed through authentication tokens and role-based permissions".
- "Access is provisioned through secure authentication credentials tied to the
  Solutions your organization has enabled in iP."
- The customer documentation "includes detailed instructions, endpoint
  descriptions, authentication guidelines, and sample requests".

The token type, how to request one and which roles exist are not public.

## Format and intended use

- The product page describes a RESTful API with "Standard HTTP methods, JSON
  formatting, and clearly defined endpoints".
- The API is for export into the customer's own environment. The FAQ says it "is
  not intended for direct connections to external analytics, visualization, or
  business intelligence tools", and that data goes first into "your organization's
  owned internal environment, such as a data warehouse or database".
- The FAQ says: "Once data is exported, Kitman Labs is no longer the data
  processor, and your organization assumes responsibility for its use and
  management."
- The public PDF also lists write endpoints (`POST`, `PUT`, `PATCH`) for athlete
  users, questionnaires and training variable answers, so the API is not read-only.

## Personal and health data

iP holds athlete profiles, medical records (injuries, illnesses, chronic issues),
availability and questionnaire answers. These are personal and health data. These
docs describe the API surface only and contain no athlete data.

## Use in football

- The Premier League announced on 25 October 2023 that Kitman Labs provides a
  Football Intelligence Platform to all Premier League and EFL club academies:
  https://www.premierleague.com/en/news/3750826
- Kitman Labs announced on 24 July 2024 that PGMOL deploys the Intelligence Platform
  for match officials and performance support staff:
  https://www.kitmanlabs.com/news/pgmol-to-deploy-intelligence-platform-for-match-officials

These announcements concern iP. They do not say which organisations use the API.
