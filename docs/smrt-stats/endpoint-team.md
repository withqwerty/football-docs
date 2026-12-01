---
source_type: crawled
source_url: https://public-api.smrtstats.com/docs/team
upstream_version: SMRT Stats Public API v1 (OpenAPI 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats API: Get team details

Group: Data API · Teams.

`GET /api/v1/datas/teams/{id}`

Returns one team and its derived current-league and gender information.

Bearer authentication required · service: data_api

## Response formats

When `format` is listed below, use `json` for the response documented here, or `csv` and `xml` for downloads. JSON uses camelCase by default; set `case=snake_case` when supported for legacy key names. Nested response fields use dot notation; `[]` denotes an array item and `{key}` a dynamic object key.

## Path parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | integer | Required | Team ID. Minimum 1. |

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `format` | string | Required | Response format. Allowed: json, csv, xml. |
| `case` | string | Optional | JSON response key style. Default: camelCase. Allowed: camelCase, snake_case. |

## Response attributes

| Attribute | Type | Description |
|---|---|---|
| `id` | integer | Team ID. |
| `name` | string\|null | Team name. |
| `logo` | string\|null | Team logo URL. |
| `shortName` | string\|null | Team short name. |
| `teamType` | string\|null | Team type (for example Club or National). |
| `teamStatus` | string\|null | Team status. |
| `teamColor` | string\|null | Team color. |
| `providerId` | string\|integer\|null | Provider identifier. |
| `currentLeague` | string\|null | Current league name. |
| `teamGender` | string\|null | Derived team gender. |

## Response statuses

`200`, `401`, `403`, `404`, `422`.
