---
source_type: curated
source_url: https://www.polar.com/teampro-api/
archived_url: https://web.archive.org/web/20261130234647/https://www.polar.com/teampro-api/#tocSsportprofileaccelerationzones
upstream_version: Polar TeamPro API v1.1.0
crawled_at: 2026-11-30
---

# Polar Team Pro API Access

## Overview

Polar Team Pro is a team system of heart-rate and GPS sensors. The Polar TeamPro API
returns a team's data from the Polar Team Pro system: teams and rosters, team
training sessions and each player's session, with summaries, zones and optional
time series samples.

- Documentation: https://www.polar.com/teampro-api/ (title "TeamPro API v1.1.0",
  read 2026-11-30)
- Base URL: `https://teampro.api.polar.com/`. Every operation path starts with
  `/v1`, for example `GET /v1/teams`.
- Authorisation server: `https://auth.polar.com`
- Client registration: https://admin.polaraccesslink.com/ (needs a Polar account)
- Support contact on the page: b2bhelpdesk@polar.com
- Polar publishes the page only. No OpenAPI or Swagger file is served next to it
  (checked 2026-11-30). The page is a Slate rendering of an OpenAPI document, so
  `scripts/gen_slate_truth.py` derives the endpoint and field names from the page
  into `data/provider-truth/polar-team-pro.openapi.json`, and CI checks these docs
  against it.

## Polar Team Pro API and AccessLink are different APIs

The Polar API Limited License Agreement
(https://www.polar.com/en/legal/polar-api-agreement, "Latest update: 22 August
2025") says Polar has two APIs: AccessLink, which transfers data from Polar Flow,
and the Polar Team Pro API, which transfers data from the Polar Team Pro system.
The developers page (https://www.polar.com/en/developers) describes the consumer
"Polar API" as data from Polar consumer devices, and the Team Pro API as data from
the Polar Team Pro system. These docs cover the Team Pro API only.

## Registering a client

The "How to get started?" section of the page lists these steps:

1. Go to https://admin.polaraccesslink.com/ and log in with a Polar account, or
   register a new one.
2. Fill in the application or service information.
3. Leave "Data subscriptions" empty: the page says they "can be left empty for
   Polar Team Pro API".
4. Write down the OAuth2 client id and client secret when the client is created.

The registration portal renders in the browser and its client pages need a login,
so it is not a source for these docs.

## OAuth2 authorisation code flow

The page describes this flow:

1. The client app redirects the end user (the team coach) to the Polar OAuth2
   authorisation endpoint at `https://auth.polar.com`.
2. The coach grants the partner the right to access team data and the team members'
   exercise data.
3. Polar redirects the coach back to the client with an authorisation code.
4. The client exchanges the code for an access token and a refresh token at
   `https://auth.polar.com`.

## Authorisation endpoint

`GET https://auth.polar.com/oauth/authorize?client_id={ClientID}&response_type=code&scope=team_read`

| Query parameter | Required | What the page says |
|---|---|---|
| `client_id` | yes | Client id |
| `response_type` | yes | `code` for the code grant |
| `scope` | yes | Requested scope or a comma-separated list of scopes. "Currently only team_read is supported." |
| `redirect_uri` | no | Must be identical to the one given during registration, when given |
| `state` | no | Opaque value returned to the client in the redirect |

On success the coach sees an authorisation form. After the coach grants access,
Polar redirects to the registered `redirect_uri` with a `code` parameter (and
`state`, when sent). On an error, Polar redirects to the default `redirect_uri` with
an `error` parameter, for example `error=invalid_scope`.

## Token endpoint

`POST https://auth.polar.com/oauth/token`

Request headers:

| Header | Value |
|---|---|
| `Authorization` | `Basic ` + base64 of `client_id:client_secret` |
| `Content-Type` | `application/x-www-form-urlencoded` |

Form parameters:

| Name | Required | What the page says |
|---|---|---|
| `grant_type` | yes | `authorization_code` for the code flow, `refresh_token` for the refresh flow |
| `code` | code flow only | The authorisation code from the authorisation endpoint |
| `refresh_token` | refresh flow only | The refresh token value |
| `redirect_uri` | no | Must be sent if it was sent to the authorisation endpoint (code flow only) |

The response is JSON with `access_token`, `token_type` (`bearer`),
`refresh_token`, `expires_in`, `scope` and `jti`. The page says: "The access token
is valid for 12 hours. A refresh token must be used to get new access token." The
page's example shows `expires_in` as 43199 (seconds, just under 12 hours). The page
does not say how long a refresh token lasts.

## Calling the API

Send the access token as a bearer token. Every operation on the page needs OAuth2
with the scope `team_read`, and every operation is a `GET`.

| Header | Value |
|---|---|
| `Authorization` | `Bearer {access-token}` |
| `Accept` | `application/json` |

Keep the client secret and tokens out of code, for example in
`POLAR_CLIENT_ID`, `POLAR_CLIENT_SECRET` and `POLAR_ACCESS_TOKEN`.

```python
import os, requests

BASE = "https://teampro.api.polar.com"
headers = {"Accept": "application/json",
           "Authorization": f"Bearer {os.environ['POLAR_ACCESS_TOKEN']}"}

teams = requests.get(f"{BASE}/v1/teams", headers=headers, params={"page": 0, "per_page": 100})
teams.raise_for_status()
for team in teams.json()["data"]:
    sessions = requests.get(f"{BASE}/v1/teams/{team['id']}/training_sessions",
                            headers=headers, params={"since": "2026-08-01T00:00:00"})
```

## Rate limiting

From the "Request rate limiting" section of the page (read 2026-11-30):

- Requests are rate limited per authenticated client.
- The basic rate is 1 request per second.
- A "burst bucket" holds up to 100 requests. It fills when requests come faster than
  1 per second, and slowly empties again when requests come slower than 1 per
  second, which allows another burst later.
- When the limit is reached the API returns HTTP `429` (`TOO_MANY_REQUESTS`).

The page documents no daily quota and no rate-limit response headers.

## Pagination

Operations that return lists take a `pagination` parameter, made of `page` and
`per_page` query parameters (the page's example is `?page=3&per_page=20`):

| Query parameter | What the page says |
|---|---|
| `page` | Page number, starting from 0 |
| `per_page` | Elements per page, between 1 and 100. The default is 20 |

List responses carry a `page` object with `per_page`, `total_elements`,
`page_number` and `total_pages`. See Polar Team Pro data model.

## Errors

The page documents these status codes:

| Status | When |
|---|---|
| `200` | Success |
| `404` | The team, training session, player or player session id does not match one of the user's teams or sessions |
| `429` | Rate limit reached |

The page documents no error response body.

## Terms

The page's "License" link goes to the Polar API Limited License Agreement
(https://www.polar.com/en/legal/polar-api-agreement, latest update 22 August 2025,
checked 2026-12-09). A developer accepts it by using the API. It gives a limited
licence to use the API for application development. It says the Polar Team Pro
system user is the data controller and Polar is the data processor, and that data
shown in an application must credit the Polar Ecosystem as its source. Polar says
it has no obligation to provide updates, maintenance or support. The agreement
grants no licence to republish the documentation; these docs are fact tables
written from the public page, not a copy of it.
