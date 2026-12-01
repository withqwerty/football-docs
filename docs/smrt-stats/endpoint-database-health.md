---
source_type: crawled
source_url: https://public-api.smrtstats.com/docs/database-health
upstream_version: SMRT Stats Public API v1 (OpenAPI 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats API: Database health

Group: Data API · Reference.

`GET /api/v1/datas/db`

Returns the health status of the public data database connection.

Bearer authentication required · service: data_api

## Response formats

When `format` is listed below, use `json` for the response documented here, or `csv` and `xml` for downloads. JSON uses camelCase by default; set `case=snake_case` when supported for legacy key names. Nested response fields use dot notation; `[]` denotes an array item and `{key}` a dynamic object key.

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `case` | string | Optional | JSON response key style. Default: camelCase. Allowed: camelCase, snake_case. |

## Response attributes

| Attribute | Type | Description |
|---|---|---|
| `status` | string | success when the database health check passes; error otherwise. |

## Response statuses

`200`, `401`, `403`, `422`.
