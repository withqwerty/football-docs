---
source_type: crawled
source_url: https://public-api.smrtstats.com/docs/live-events
upstream_version: SMRT Stats Public API v1 (OpenAPI 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats API: Get live match events

Group: Data API · Events.

`GET /api/v1/datas/events/live/{id}`

Returns the live event feed for one match. xG (expected goals) and all smrtIndex metrics are excluded from every response format.

Bearer authentication required · service: data_api

## Response formats

When `format` is listed below, use `json` for the response documented here, or `csv` and `xml` for downloads. JSON uses camelCase by default; set `case=snake_case` when supported for legacy key names. Nested response fields use dot notation; `[]` denotes an array item and `{key}` a dynamic object key.

## Path parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | integer | Required | Match ID. Minimum 1. |

## Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `format` | string | Required | Response format. Allowed: json, csv, xml. |
| `case` | string | Optional | JSON response key style. Default: camelCase. Allowed: camelCase, snake_case. |

## Response attributes

| Attribute | Type | Description |
|---|---|---|
| `id` | integer | Match ID. |
| `homeTeam` | object | Home-team live data. |
| `homeTeam.id` | integer | Home team ID. |
| `homeTeam.params` | array | Home-team statistic groups. |
| `homeTeam.params[].{statistic}` | number\|string\|null | A live statistic keyed by its source label. |
| `awayTeam` | object | Away-team live data. |
| `awayTeam.id` | integer | Away team ID. |
| `awayTeam.params` | array | Away-team statistic groups. |
| `awayTeam.params[].{statistic}` | number\|string\|null | A live statistic keyed by its source label. |
| `playersParams` | object | Live player statistics grouped by team. |
| `playersParams.homeTeam.playersStat` | array | Home-player statistics. |
| `playersParams.awayTeam.playersStat` | array | Away-player statistics. |
| `events` | object | Live events grouped by team. |
| `events.homeTeam.events` | array | Home-team events. |
| `events.awayTeam.events` | array | Away-team events. |
| `events.{team}.events[].id` | integer | Event ID. |
| `events.{team}.events[].eventType` | string\|null | Event type. |

## Response statuses

`200`, `401`, `403`, `404`, `422`.
