---
source_type: curated
source_url: https://docs.connect.catapultsports.com/reference/authentication-1
archived_url: https://web.archive.org/web/20261201001031/https://docs.connect.catapultsports.com/reference/authentication-1
upstream_version: OpenField Connect v6 API 6.0.0 (OpenAPI 3.0.0)
crawled_at: 2026-11-30
---

# Catapult API Access

## Overview

Catapult sells GPS and inertial wearables (Vector) and the OpenField software that
processes their data (OpenField Console on a laptop, OpenField Cloud on the web).
OpenField Connect is the REST API over a customer's OpenField Cloud database. The
reference describes version 6.

- Documentation: https://docs.connect.catapultsports.com/ (a ReadMe site; every page
  is listed in https://docs.connect.catapultsports.com/llms.txt and has a `.md` form)
- Spec: OpenAPI 3.0.0, `info.title` "OpenField Connect v6 API", `info.version`
  "6.0.0". Each reference page embeds the definition of its own operation; the
  assembled document is `specs/catapult/openapi.json` (see `specs/README.md`).
- `GET /docs/spec` returns the whole specification, but it needs a bearer token
  (it answered `401` without one on 2026-11-30).
- Read 2026-11-30. Page dates in the `.md` frontmatter: reference pages 2026-05-27,
  FAQ 2025-09-16.

## Regional base URLs

From the spec's `servers`:

| Region in the spec | Base URL |
|---|---|
| Asia Pacific | `https://connect-au.catapultsports.com/api/v6` |
| Europe, Middle East and Africa | `https://connect-eu.catapultsports.com/api/v6` |
| North and South America | `https://connect-us.catapultsports.com/api/v6` |
| China | `https://connect-cn.catapultsports-cn.com/api/v6` |

The changelog entry "New API host in China" gives the OpenField URL for China as
`https://cn.catapultsports-cn.com`. The docs do not say how to find which region an
account is on; the webhook payload example names its host
(`https://connect-eu.catapultsports.com`, URI `/api/v6`).

## Who can use the API

The docs do not describe a sign-up, a plan or a price. Access is to a customer's
own OpenField database:

- An OpenField Cloud administrator creates integration tokens (below).
- Client credentials for short-lived tokens come from OpenField Support: the
  Authentication page says "if you have been supplied these by OpenField Support".
- The Authentication page notes that most third-party products that already ingest
  Catapult data support long-lived integration tokens, and asks integrators of an
  existing product to check which methods it supports.

## Authentication

The spec declares one scheme, `BearerAuth` (HTTP bearer): "Use a Bearer JWT obtained
either from password authentication or API token administration". Send
`Authorization: Bearer <token>`. The Authentication page describes two kinds of
token.

### Long-lived Connect integration tokens

From the Authentication page:

- Created in OpenField Cloud by an administrator, under *Settings > API Tokens*.
- Each token has a name, an expiry (never, or a chosen date and time) and a scope.
- Scopes, "as configured specifically for each OpenField database":
  - Summary Data: "activity and athlete metadata and all summary stats"
  - Sensor Data (10Hz): "time-series positional and inertial metrics,
    sports-specific events and efforts"
- The token is shown once, when it is created.
- "Integration tokens are connected to the user who generated them, and respect
  relevant user settings such as velocity and distance units."
- "Integration tokens cannot be refreshed programmatically." The page asks for a
  separate token per integration and says to treat it like a password.

### Short-lived access tokens

The page says these expire after 60 minutes and need a client ID and client secret
from OpenField Support plus the user's OpenField username and password.

| Operation | Body (`application/json`) | Notes from the spec |
|---|---|---|
| `POST /oauth/token` | `username`, `password`, `grant_type`, `client_id`, `client_secret` | The request example sets `grant_type` to `password`. The operation also lists `Accept` and `Content-Type` header parameters (e.g. `application/json`). |
| `POST /oauth/refresh` | `refresh_token`, `client_id`, `client_secret` | Returns a new token for the user. |

Both return an `OAuthResponse`: `access_token`, `refresh_token`, `token_type`,
`expires_in`, `expires`, `expires_at` and `user_id`. In the response example
`token_type` is `Bearer` and `expires_in` is `3600`. Neither operation declares a
security requirement. A `401` means the credentials were refused.

Keep tokens and client secrets out of code:

```python
import os, requests

BASE = "https://connect-eu.catapultsports.com/api/v6"  # the account's region
headers = {"Authorization": f"Bearer {os.environ['CATAPULT_TOKEN']}"}
activities = requests.get(f"{BASE}/activities", headers=headers,
                          params={"page": 1, "page_size": 50, "sort": "-start_time"}).json()
```

### OAuth scopes inside operations

The spec mentions OAuth scopes in some response descriptions, for example
`DELETE /teams/{id}` answers `401` when "the token lacks the `teams-update` OAuth"
scope. The docs give no full list of scopes.

## Rate limits and timeouts

From the FAQ:

- Rate limiting applies to all endpoints, "on a per-minute basis".
- Over the limit, every route answers HTTP `429` "until the current minute has
  passed".
- The `X-RateLimit-Limit` and `X-RateLimit-Remaining` response headers show the
  allowance and what is left.
- The docs give no number for the limit.
- `POST /stats` has a 60-second timeout.

## Webhooks

From the Webhooks page:

- OpenField can notify an external system when data changes, "currently limited to
  Activities". Webhooks are set up through the API (`/webhook_configs`) or in the
  OpenField Cloud UI.
- Topics and actions: `activity` with `created`, `updated` or `deleted`; `stats`
  with `updated` (summary stats were updated).
- The payload has `system` (`provider`, `service`, `host`), `customer` (`id`,
  `name`), `topic`, `action` and `trigger`. `trigger.id` is the activity id. For
  `updated`, `trigger.updated` lists what changed: `activity`, `periods`, `tags`,
  `summary-data` or `sensor-data`.
- Each config has a `secret`. A request header carries an HMAC SHA256 signature of
  the payload made with that secret. The page does not name the header.
- Period, activity and tag edits fire an "Activity Updated" webhook "on a 5 minute
  schedule". Reprocessing in the cloud fires one immediately, with `summary-data`.
  The page warns that several webhooks can arrive for the same activity in a short
  time, and recommends using the `updated` array to decide which calls to make.
- `GET /webhook_events` and `GET /webhook_events/{webhook_config_id}` list the
  events fired.

## Terms

The documentation site shows no licence or terms of use, and the spec's `info` has
no `license` or `termsOfService` (checked 2026-11-30). Catapult's
https://www.catapult.com/standard-terms lists versions of its customer Terms and
Conditions and Privacy Policy; they govern the products, not the documentation.
