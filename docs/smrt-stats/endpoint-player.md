---
source_type: crawled
source_url: https://public-api.smrtstats.com/docs/player
upstream_version: SMRT Stats Public API v1 (OpenAPI 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats API: Get player details

Group: Data API · Players.

`GET /api/v1/datas/players/{id}`

Returns one player profile.

Bearer authentication required · service: data_api

## Response formats

When `format` is listed below, use `json` for the response documented here, or `csv` and `xml` for downloads. JSON uses camelCase by default; set `case=snake_case` when supported for legacy key names. Nested response fields use dot notation; `[]` denotes an array item and `{key}` a dynamic object key.

## Path parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | integer | Required | Player ID. Minimum 1. |

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `format` | string | Required | Response format. Allowed: json, csv, xml. |
| `case` | string | Optional | JSON response key style. Default: camelCase. Allowed: camelCase, snake_case. |

## Response attributes

| Attribute | Type | Description |
|---|---|---|
| `id` | integer | Player ID. |
| `name` | string\|null | Given name. |
| `surname` | string\|null | Family name. |
| `middleName` | string | Middle name. |
| `nickname` | string | Player nickname. |
| `birthDate` | string\|null | Birth date (YYYY-MM-DD). |
| `height` | integer\|null | Height in centimeters. |
| `weight` | number\|null | Weight in kilograms. |
| `leg` | string\|null | Preferred foot. |
| `gender` | string\|null | Player gender. |
| `dateCreate` | string\|null | Record creation date. |
| `dateUpdate` | string\|null | Record update date. |
| `logo` | string\|null | Player image URL. |
| `countryId` | integer\|null | Primary nationality ID. |
| `countryName` | string\|null | Primary nationality name. |
| `position1` | string\|null | Primary position. |
| `position2` | string\|null | Secondary position. |
| `position3` | string\|null | Third position. |
| `providerId` | string\|null | Provider identifier. |
| `club` | object\|null | Current club. |
| `club.id` | integer | Club team ID. |
| `club.name` | string\|null | Club team name. |
| `nationalTeam` | object\|null | National team. |
| `nationalTeam.id` | integer | National team ID. |
| `nationalTeam.name` | string\|null | National team name. |

## Response statuses

`200`, `401`, `403`, `404`, `422`.
