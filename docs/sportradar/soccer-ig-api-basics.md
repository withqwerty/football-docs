---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-api-basics
archived_url: https://web.archive.org/web/20261126010254/https://developer.sportradar.com/soccer/docs/soccer-ig-api-basics
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.254Z
---
# Soccer API Basics

Sportradar's Soccer data is delivered as a RESTful B2B (Business-to-Business) API. HTTP requests are made using the [API authentication](https://developer.sportradar.com/getting-started/docs/authentication) access established in [your account](https://developer.sportradar.com/getting-started/docs/your-account). Data can be returned in either JSON or XML format.

The Soccer API is a Sportradar [General Sport API](https://developer.sportradar.com/getting-started/docs/coverage-information#-league-specific--general-sport-apis). It was designed specifically for the sport of soccer, with the aim of providing our media customers with in-depth, intuitive, and speedy soccer statistics.

This page covers the technical foundations of the Soccer API: authentication, URL structure, the path through the feeds, supported languages, pagination, RESTful and Push delivery, and the companion resources available for your integration. [Soccer Fundamentals](https://developer.sportradar.com/soccer/docs/soccer-ig-fundamentals) explains the competitions, seasons, matches, teams, and players those requests return.

<br />

***

## Authentication

Every request is authenticated with your API key, sent in the `x-api-key` request header:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitions.json
x-api-key: YOUR_API_KEY
```

A request with a missing or invalid key returns **HTTP 403** with an HTML body, not a JSON error object, so branch on the status code:

```html 403 Response
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>Authentication Error</title>
        </head>
        <body>
          <p>Authentication Error</p>
        </body>
      </html>
```

If you receive **HTTP 429**, you have exceeded your request quota: slow your request rate and retry, increasing the wait between attempts. See the full [Response Codes](https://developer.sportradar.com/getting-started/docs/response-codes) reference for other statuses.

##### Technical Requirements

To accept data from our API feeds, ensure that your application:

* Supports TLS 1.2 or above
* Can follow an HTTP redirect (used in Push and the Images API)

<br />

***

## Base URL and Path Structure

All Soccer API feeds share one base URL and path shape:

```http
GET https://api.sportradar.com/soccer/{access_level}/v4/{language_code}/{feed}.{format}
x-api-key: YOUR_API_KEY
```

* `access_level` is `trial` or `production`, matching your key.
* `v4` is the current API version.
* `language_code` is a supported language code (see Supported Languages below).
* `format` is `json` or `xml`.

The Soccer Extended API uses the same shape on its own base URL: `https://api.sportradar.com/soccer-extended/{access_level}/v4/{language_code}/...`.

##### Versioning

The Soccer API is on version 4 (v4), featuring our most up-to-date and stable feature set. We recommend all users adopt and build with this version for the best experience. To access Soccer v4, include `v4` in the version parameter of your API requests. No additional configuration is needed.

##### Soccer Extended API

We also provide an additional soccer data API, Soccer Extended.

Our Soccer Extended API provides an expansive array of statistics unavailable in the [Soccer API](https://developer.sportradar.com/soccer/reference/soccer-overview). **100+** unique data points are available, including passes, tackles, dribbles, crosses, blocks, interceptions, chances created, and more!

Over 20 top leagues are available, with **1,000+** total competitions covered. See our [Coverage Matrix](https://coverage-matrix.sportradar.com/) for a detailed breakdown of competitions and data offered.

Additional features include:

* XY coordinates for all events
* Match stats available by period
* AI-driven live text commentary\*
* AI-driven match previews, half summaries, and full time summaries\*

Real-time customers are also offered two delivery [Push Feeds](https://developer.sportradar.com/soccer/reference/soccer-extended-push-feeds) to enhance speed.

An extended [Probabilities](https://developer.sportradar.com/soccer/reference/soccer-extended-probabilities-feeds) package is also offered. This add-on includes in-game probability updates and season outrights.

\*This commentary is AI-generated and provided for informational purposes only.

  ### Soccer API vs. Soccer Extended API

  To learn more about the differences between the Soccer API and the Soccer Extended API, see our [**feature comparison guide**](https://developer.sportradar.com/soccer/docs/soccer-api-vs-soccer-extended-api).

  All concepts covered in this guide apply to both the Soccer API and Soccer Extended API. If a feature or rule applies only to Soccer Extended, we note that explicitly.

<br />

***

## Soccer API Map

The Soccer API organizes its data into logical endpoints, or feeds. For example, to access a team's schedule, retrieve Competitor Schedules. To access a match, retrieve a "Sport Event" feed like Sport Event Timeline or Sport Event Summary.

The Soccer API is separated into 52 distinct feeds, each with a focused purpose to allow for efficient data retrieval. Depending on your specific need, different feeds and pull frequencies are needed. Use our Soccer Endpoints section for feed documentation and an interactive sandbox.

Most feeds require a unique ID or parameter. Parameters can range from season,
... (example cut here; 5 KB in the source page)
```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons.json
x-api-key: YOUR_API_KEY
```
```json Seasons (json)
{
  "generated_at": "2026-12-06T11:16:26+00:00",
  "seasons": [
    {
      "id": "sr:season:118689",
      "name": "Premier League 24/25",
      "start_date": "2024-08-16",
      "end_date": "2025-05-25",
      "year": "24/25",
      "competition_id": "sr:competition:17"
    },
    {
      "id": "sr:season:130281",
      "name": "Premier League 25/26",
      "start_date": "2025-08-15",
      "end_date": "2026-05-24",
      "year": "25/26",
      "competition_id": "sr:competition:17"
    },
    {
      "id": "sr:season:140756",
      "name": "Premier League 26/27",
      "start_date": "2026-08-21",
      "end_date": "2027-05-30",
      "year": "26/27",
      "competition_id": "sr:competition:17"
    }
  ]
}
```
```xml Seasons (xml)
<?xml version="1.0" ?>
<seasons xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-05T17:23:03+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/seasons.xsd">
  <!-- ... omitted for brevity -->
  <season id="sr:season:118689" name="Premier League 24/25" start_date="2024-08-16" end_date="2025-05-25" year="24/25" competition_id="sr:competition:17"/>
  <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17"/>
  <season id="sr:season:140756" name="Premier League 26/27" start_date="2026-08-21" end_date="2027-05-30" year="26/27" competition_id="sr:competition:17"/>
  <!-- ... omitted for brevity -->
</seasons>
```

[Soccer Fundamentals](https://developer.sportradar.com/soccer/docs/soccer-ig-fundamentals) continues from here into stages, groups, rounds, and matches.

##### API Coverage

Our API provides coverage across **a global suite of men's and women's leagues**, including top-tier competitions and emerging markets worldwide. [Learn more here](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers).

To help developers manage varying levels of data detail, the API is logically organized into 9 tiers, with Tier 1 offering the most comprehensive coverage and Tier 9 the most limited. You can explore which competitions fall under each tier using the [Coverage Matrix](https://coverage-matrix.sportradar.com/).

For a specific season, the Season Info endpoint provides valuable metadata about what's included. This includes the availability of:

* Player Transfers
* Missing Players
* Team Squads
* Season Statistics
* Match-level coverage granularity, such as extended, deeper, or basic data packages

This tiered structure helps set accurate expectations around data availability and enables more flexible integration across different levels of competition.

<br />

***

## Supported Languages

The Soccer API supports multiple languages to help you deliver localized experiences to global audiences.

You can request data in various supported languages by including the appropriate language code in your API request:

```http
GET https://api.sportradar.com/soccer/{access_level}/v4/{language_code}/sport_events/{sport_event_id}/timeline.{format}
x-api-key: YOUR_API_KEY
```

This ensures that country names, sport event descriptions, fun facts, and other text-based fields are returned in your preferred language where available.

##### List of Supported Languages

* `da` (Danish)
* `de` (German)
* `el` (Greek)
* `en` (English)
* `es` (Spanish)
* `fi` (Finnish)
* `fr` (French)
* `id` (Indonesian)
* `it` (Italian)
* `ja` (Japanese)
* `nl` (Dutch)
* `pt` (Portuguese)
* `ru` (Russian)
* `sr` (Serbian)
* `sr1` (Serbian Latin)
* `th` (Thai)
* `tr` (Turkish)
* `zh` (Chinese, simplified)
* `zht` (Chinese, traditional)

<br />

***

## Pagination

The Soccer API uses pagination to manage the volume of data returned in a single response. On busy match days, there may be hundreds of events and thousands of statistics provided. Returning all of this at once could lead to performance issues or timeouts.

For details on how pagination works for supported endpoints, refer to our Soccer API endpoint documentation.

<br />

***

## Data Flow: RESTful and Push

Most of our Soccer endpoints are RESTful, but we also include complementary [Push feeds](https://developer.sportradar.com/soccer/docs/soccer-ig-push) available for Realtime customers.

With RESTful feeds, a request must be made whenever a data update is needed. For our Push feeds, one request will open up a streaming connection. Data is then delivered in a continuous stream indefinitely.

Push feeds correlate to the RESTful endpoints, but are not necessarily 1:1 in parity. For example, the Push Events feed follows the same format, and includes nearly all of the same data, as the Sport Event Timeline RESTful endpoint. And Push Statistics correlates to Sport Event Summary.

For increased data speed, and fewer API requests, many customers use Push. Though it is important to note that Push feeds are not meant to replace the RESTful data, but to enhance it. RESTful feeds should always be used as the backbone of the Soccer API. Request them at the cadences in [Update Frequencies](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies).

See our [Push Feeds](https://developer.sportradar.com/soccer/docs/soccer-ig-push) section for more info.

##### Monitoring Data Changes

The Soccer API offers the following feeds to help you track changes to data:

* Sport Events Created: Returns IDs for sport events created in the last 24 hours.
* Sport Events Removed: Returns IDs for sport events that have been removed due to entry errors. These IDs remain available in the feed for 2 weeks.
* Sport Events Updated: Returns IDs for sport events that have been updated in the last 24 hours.

When using the **Sport Events Updated** feed, you can track updates to matches by using the returned `sport_event_id`. This allows you to cross-reference with other feeds, such as stats, lineups, or play-by-play, to identify what has changed. Common updates include stat revisions or event corrections. Comparing the latest data with your previously stored data helps you pinpoint what was impacted.

The [Monitoring Data Changes](https://developer.sportradar.com/soccer/docs/monitoring-data-changes) page walks through the full workflow.

<br />

***

## Integration Resources

##### OpenAPI Specs

* **Soccer**: [Soccer v4 OpenAPI](https://api.sportradar.com/soccer/trial/v4/openapi/swagger/index.html) and [Soccer v4 Probabilities OpenAPI](https://api.sportradar.com/soccer-probabilities/trial/v4/openapi/swagger/index.html)
* **Soccer Extended**: [Soccer Extended v4 OpenAPI](https://api.sportradar.com/soccer-extended/trial/v4/openapi/swagger/index.html) and [Soccer Extended v4 Probabilities OpenAPI](https://api.sportradar.com/soccer-extended-probabilities/trial/v4/openapi/swagger/index.html)

##### Postman Workspace

<a href="https://app.getpostman.com/run-collection/782198-098da692-3ef4-48fd-bb5d-84601f56040f?action=collection%2Ffork&collection-url=entityId%3D782198-098da692-3ef4-48fd-bb5d-84601f56040f%26entityType%3Dcollection%26workspaceId%3Da6193b92-ee53-4979-bbfe-7ffdc589c3fc"><img src="https://run.pstmn.io/button.svg"/></a>

Our entire Media APIs are available on Postman. Click the link above to be taken directly to our Soccer API collection.

Feel free to follow and/or fork any collections to receive updates.

##### Schema Download

Open the zip file below to access our entire Soccer API XSD schema.

[Soccer v4 Schema](https://api-docs.sportradar.us/soccer/Soccer_v4.zip)

##### Simulations

Test your integration by replaying recorded matches on demand using both REST and Push feeds. See the [Simulations](https://developer.sportradar.com/getting-started/docs/simulations) documentation for available recordings, supported endpoints, and session handling.

  ### More Questions?

  Check our Soccer API FAQ or reach out to our support team at [support@sportradar.com](mailto:support@sportradar.com).
