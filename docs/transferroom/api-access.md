---
source_url: https://www.transferroom.com/api-docs
archived_url: https://web.archive.org/web/20261209145916/https://www.transferroom.com/api-docs
source_type: crawled
upstream_version: null
crawled_at: 2026-12-09
---

# TransferRoom API Access

## Overview

TransferRoom sells commercial APIs for integrating transfer-market, recruitment,
contract and scouting data into internal club systems. The public documentation
has three sets of pages, chosen with a tab and a menu in the docs app:

| Docs set | For | Products |
|---|---|---|
| Clubs & Agencies | Clubs and agencies | Recruitment Intelligence, Advanced Injury Data, Contingency AI, Scout |
| Data Partners | Third-party data buyers | Seven data packages on one API (see "Data Partners packages") |
| Core API (Men) (Legacy) | Existing Core API (Men) subscribers | The original club API, including pitches and requirements |

- Public docs page: `https://www.transferroom.com/api-docs`
- Embedded docs app: `https://proud-island-049eed003.2.azurestaticapps.net/` (loaded in an iframe by the public docs page; it replaced a Vercel-hosted app that is now offline)
- Contact/access page linked by the docs: `https://www.transferroom.com/features/club-api`

The docs app has a "Download as Markdown" button for each docs set. It writes
every endpoint page of that set into one file (for example
`transferroom-api-docs-clubs-agencies.md`), and the file says that the site is the
source of truth.

The docs page says the API is intended to let clubs "extract TransferRoom's unique transfer market data" in JSON format for integration into internal databases.

## Base URLs

Each product has its own host. The paths of one product do not work on another host.

| Product | Base URL | Sign in with |
|---|---|---|
| Recruitment Intelligence | `https://api.intelligence.transferroom.com/api/v1/external` | `POST /Auth/Token` |
| Advanced Injury Data | `https://apiprod.transferroom.com/api/external` | `POST /login` |
| Contingency AI | `https://api.cai.transferroom.com/api/v1` | `POST /Auth/Token` |
| Scout | `https://api.scout.transferroom.com/api/v1/External` | `POST /Auth/Token` |
| Data Partners packages | `https://apiprod.transferroom.com/api/external` | `POST /login` |
| Core API (Men) (Legacy) | `https://apiprod.transferroom.com/api/external` | `POST /login` |

The legacy Core API, Advanced Injury Data and the Data Partners packages share the
`apiprod` host and its endpoints. See [api-endpoints.md](api-endpoints.md).
Contingency AI is in [contingency-ai.md](contingency-ai.md) and Scout is in
[scout.md](scout.md).

## Clubs & Agencies packages

| Package | Pages | Publicly documented data |
|---|---|---|
| Recruitment Intelligence | Competitions, Players, Transfers | Teams, division level, average team and starter rating, transfer windows; TR rating, potential and playing style; xTV, base and book value with history; estimated gross and net salary; contract, agency and GBE; transfers and loans with fees and xTV at date in EUR, GBP and USD. Covers the leagues in your package. |
| Advanced Injury Data (AID) | Competitions, Injuries - Competitions, Injuries - Players | Injury data covering 50 leagues, 25 data points per injury including type, duration, expected return date and recurrence rates, history back to 2017, and predictive metrics including recurrence risk, injury risk rating and fatigue rating. |
| Contingency AI | CAI - Transfers, CAI - Salaries | Fixed fees and contingency fees on transfer contracts; fixed fees, bonuses, contingent salary reviews and contingent salary extensions on salary contracts. Contingent items include trigger status and a 90-day trigger projection. |
| Scout | Player Report, Match Report, Player Assignment, Match Assignment | Player reports with structured ratings and notes, match reports with per-player ratings, player and match scouting assignments. "All Scout data is scoped to your own club". |
| Core API (Men) (Legacy) | Core API (Men) pages | Advanced player data including xTV, estimated salaries, contract information and player ratings; head coach data; team data; transfer history; pitches received on TransferRoom; your club's requirements. |

Contingency AI and Scout return the club's own data (its uploaded contracts, its
scouts' reports and assignments), not TransferRoom market data.

## Data Partners packages

The Data Partners docs list seven packages. All use the `apiprod` host.

| Package | Pages | Publicly documented data |
|---|---|---|
| Global Football Database | Competitions, Players, Head Coaches, Teams | Player identity, current and parent team, contract expiry, positions, height, career history; team ID, name, competition, division level; head coach identity, current team and role, career history, contract expiry. |
| Performance Intelligence | Competitions, Players, Teams | Player TR rating and potential rating, playing style, GBE score and breakdown, percentage of available minutes, points added; team average starter rating, team rating and history. |
| Transfer Intelligence | Competitions, Players, Teams, Transfers | Player xTV, base value, book value, xTV change over 6 and 12 months and history, full transfer history since 2013; team total xTV, base and book value, transfer spend, predicted requirements. |
| Financial Intelligence | Competitions, Players, Teams | Player estimated gross and net salary; team gross and net salary benchmarks and estimated taxation rates. |
| Head Coach Intelligence | Competitions, Players, Head Coaches, Teams | Head coach TR rating and rating change, tactical style, team rating impact, trust in youth, formation, rotation, and three-season average spend. |
| Injury | Competitions, Players, Teams, Injuries - Competitions, Injuries - Players | Player injury risk rating and xAvailability, current workload, minutes played over 3, 6 and 12 months; per injury body part, type, dates, days out, surgery, recurrence, sources and statistical benchmarks. |
| Women | Competitions, Players, Teams, Transfers | Advanced player data for women's football including xTV, estimated salaries, contract information and player ratings; team data; transfer history. |

On the Data Partners pages, competitions, players, teams and transfers carry a
`Male` field: `1` = men's data, `0` = women's data ("Data Partners only").

Availability is documented per data point rather than per endpoint: each endpoint
page carries a table mapping every response field to the packages that include
it. Some fields, such as head coach `Suitability`, are marked club users only.

Naming history: a 2026 revision replaced the earlier "Lite API / Advanced API"
naming with "Market Place Subscribers" (Core API, Advanced Injury Data) and "3rd
Party Subscribers" (six packages). The December 2026 docs replace those groups
with Clubs & Agencies and Data Partners, mark Core API (Men) as legacy, and add the
Women package. Code or notes written against the older names refer to a model the
docs no longer use.

## Authentication

There are two sign-in methods. "A token from one method does not work with the
other." Both send the token in the `Authorization` header as
`Authorization: Bearer <token>`.

| Products | Sign in with | Token lasts |
|---|---|---|
| Recruitment Intelligence, Contingency AI, Scout | `POST https://apiv3.prod.azure.transferroom.com/api/v1/API/Auth/Token` | 72 hours, with a refresh token |
| Advanced Injury Data, Data Partners, Core API (Men) (Legacy) | `POST https://apiprod.transferroom.com/api/external/login` | One month |

### `/Auth/Token` (Recruitment Intelligence, Contingency AI, Scout)

The request body is JSON with `email` and `password`, both required. The response
fields are:

| Field | Meaning |
|---|---|
| `accessToken` | The bearer token to send with data requests. |
| `refreshToken` | Use it to get a new access token without the password. |
| `tokenType` | Always `Bearer`. |
| `expiresAtUtc` | When the access token expires, in UTC. |

```python
import requests

r = requests.post(
    "https://apiv3.prod.azure.transferroom.com/api/v1/API/Auth/Token",
    json={"email": email, "password": password},
)
auth = r.json()
headers = {"Authorization": "Bearer " + auth["accessToken"]}

# Before the token expires (72 hours), get a new one
r = requests.post(
    "https://apiv3.prod.azure.transferroom.com/api/v1/API/Auth/Refresh",
    json={"refreshToken": auth["refreshToken"]},
)
```

`POST .../API/Auth/Refresh` takes the `refreshToken` in a JSON body and returns
the same fields as `/Token`.

Documented notes and errors:

- You can request a token 10 times a minute from one IP address. The docs say to
  get one token and use it until it expires.
- The account must be enabled for API access by TransferRoom Customer Support.
- `400`: the email or password is missing, or the email is not valid.
- `401`: invalid credentials.
- `403`: the account is not permitted to use the API.
- `429`: too many sign-in requests; wait one minute.

`GET https://api.intelligence.transferroom.com/api/v1/HeartBeat/GetCurrentUser`
(Recruitment Intelligence only) shows who the token belongs to. Its response has
`userId`, `userType`, `sessionType`, `squadId`, `clubId` and
`intelligencePackages`; look for `"RecruitmentIntelligence"` in
`intelligencePackages` to confirm the package before you request data.

### `/login` (Advanced Injury Data, Data Partners, Legacy)

The docs show a login call with `email` and `password` as query parameters. It
returns a bearer `token`:

```python
import requests

r = requests.post(
    "https://apiprod.transferroom.com/api/external/login",
    params={"email": email, "password": password},
)
token = r.json()["token"]
headers = {"Authorization": "Bearer " + token}
```

The docs state that bearer tokens expire after one month and must then be
regenerated.

Operational note: because `/login` takes credentials as query parameters, avoid logging request URLs, reverse-proxy access logs, shell history, or monitoring traces that could capture the full login URL.

## Rate limits

- `apiprod` (Advanced Injury Data, Data Partners, Legacy): the public docs state
  **300 requests per minute across all endpoints**.
- `/Auth/Token`: 10 token requests a minute from one IP address.
- Recruitment Intelligence: the data updates once a day, and the docs say you do
  not need to request it more than once a day. No request limit is published.

## Pagination

The products use three paging styles.

| Products | Parameters | Response shape | End of data |
|---|---|---|---|
| Recruitment Intelligence | `position` (first row is 0), `amount` (default `1000`, max `10000`) | `{ "items": [...] }`, no total count, rows in ID order | A page with fewer rows than `amount` |
| Contingency AI | `position` (default `0`), `amount` (default `1000`) | `{ "items": [...] }` | Not stated |
| Scout | `page` (first page is 1), `pageSize` (1 to 500, default `100`) | `{ "items": [...], "page", "pageSize", "totalCount" }` | Use `totalCount` |
| `apiprod` list endpoints | `position` (default `0`), `amount` (default `1000`, max `10000`) | A JSON array | Not stated |

The `apiprod` examples use `position=0&amount=100` or `position=0&amount=1000` for list extracts.

## Public documentation limits

The public docs do not expose a downloadable OpenAPI/Swagger specification. The
Markdown export is the most complete public form. Recruitment Intelligence and
the `/Auth/Token` sign-in document error status codes; the `apiprod` endpoints,
Contingency AI and Scout pages describe fields and parameters but not a full error
contract. The CAI - Salaries page itself says its top-level field names follow the
CAI - Transfers convention and are "worth a quick sanity check against a live pull".
