---
source_type: crawled
source_url: https://public-api.smrtstats.com/docs/players
upstream_version: SMRT Stats Public API v1 (OpenAPI 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats API: List players

Group: Data API · Players.

`GET /api/v1/datas/players`

Returns players available to the authenticated account, each with the team of the latest squad the account can see, ordered by surname, then name.

Bearer authentication required · service: data_api

## Response formats

When `format` is listed below, use `json` for the response documented here, or `csv` and `xml` for downloads. JSON uses camelCase by default; set `case=snake_case` when supported for legacy key names. Nested response fields use dot notation; `[]` denotes an array item and `{key}` a dynamic object key.

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `format` | string | Required | Response format. Allowed: json, csv, xml. |
| `page` | integer | Optional | Page number. Default: 1. Minimum 1. |
| `perPage` | integer | Optional | Items per page. Default: 20. Minimum 1; maximum 100. |
| `case` | string | Optional | JSON response key style. Default: camelCase. Allowed: camelCase, snake_case. |

## Response attributes

| Attribute | Type | Description |
|---|---|---|
| `items` | array | Player records. |
| `items[].id` | integer | Player ID, the same ID as /players/{id}. |
| `items[].name` | string\|null | Given name. |
| `items[].surname` | string\|null | Family name. |
| `items[].middleName` | string\|null | Middle name. |
| `items[].nickname` | string\|null | Player nickname. |
| `items[].birthDate` | string\|null | Birth date (YYYY-MM-DD). |
| `items[].height` | integer\|null | Height in centimeters. |
| `items[].weight` | number\|null | Weight in kilograms. |
| `items[].leg` | string\|null | Preferred foot. |
| `items[].gender` | string\|null | Player gender. |
| `items[].dateCreate` | string\|null | Record creation time (ISO 8601). |
| `items[].dateUpdate` | string\|null | Record update time (ISO 8601). |
| `items[].teamId` | integer | Team of the latest squad the account can see the player in. |
| `items[].teamName` | string\|null | Name of that team. |
| `items[].providerId` | integer\|null | Provider identifier. |
| `meta` | object | Pagination metadata. |
| `meta.currentPage` | integer | Current page number. |
| `meta.perPage` | integer | Requested page size. |
| `meta.total` | integer | Total number of matching records. |
| `meta.lastPage` | integer | Last available page number. |
| `meta.from` | integer\|null | Position of the first item on this page. |
| `meta.to` | integer\|null | Position of the last item on this page. |
| `links` | object | Pagination URLs. |
| `links.first` | string | URL of the first page. |
| `links.last` | string | URL of the last page. |
| `links.previous` | string\|null | URL of the previous page, when available. |
| `links.next` | string\|null | URL of the next page, when available. |

## Response statuses

`200`, `401`, `403`, `404`, `422`.
