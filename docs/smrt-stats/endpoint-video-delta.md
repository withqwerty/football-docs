---
source_type: crawled
source_url: https://public-api.smrtstats.com/docs/video-delta
upstream_version: SMRT Stats Public API v1 (OpenAPI 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats API: List video changes

Group: Data API · Change feeds.

`GET /api/v1/datas/video-delta`

Returns changed video records in the requested time range; soft-deleted videos are excluded.

Bearer authentication required · service: data_api

## Response formats

When `format` is listed below, use `json` for the response documented here, or `csv` and `xml` for downloads. JSON uses camelCase by default; set `case=snake_case` when supported for legacy key names. Nested response fields use dot notation; `[]` denotes an array item and `{key}` a dynamic object key.

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `format` | string | Required | Response format. Allowed: json, csv, xml. |
| `lang` | string | Required | Language code. Minimum 1; maximum 10 characters. |
| `fromDate` | string | Required | Start of the change range. Format: YYYY-MM-DDTHH:MM. |
| `toDate` | string | Required | End of the change range. Format: YYYY-MM-DDTHH:MM; must not precede fromDate. |
| `seasonId` | integer | Optional | Season filter. Minimum 1. |
| `competitionId` | integer | Optional | Competition filter. Minimum 1. |
| `page` | integer | Optional | Page number. Default: 1. Minimum 1. |
| `perPage` | integer | Optional | Items per page. Default: 20. Minimum 1; maximum 100. |
| `case` | string | Optional | JSON response key style. Default: camelCase. Allowed: camelCase, snake_case. |

## Response attributes

| Attribute | Type | Description |
|---|---|---|
| `items` | array | Changed video records. |
| `items[].id` | integer | Video ID. |
| `items[].match` | integer\|null | Match ID. |
| `items[].link` | string\|null | Video URL. |
| `items[].file` | string\|null | Video file name; present for historical video rows. |
| `items[].changeType` | string\|null | Change type. |
| `items[].changeTimestamp` | string\|null | Change timestamp in ISO 8601 format. |
| `items[].markerId` | integer\|null | Marker ID; present for audit rows. |
| `items[].auditId` | integer\|null | Audit ID; present for audit rows. |
| `items[].historicalId` | integer\|null | Historical record ID; present for historical rows. |
| `items[].source` | string | Source type: audit or historical_video. |
| `items[].historyChangeReason` | string\|null | Historical change reason. |
| `items[].historyUserId` | integer\|null | Historical change user ID. |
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
