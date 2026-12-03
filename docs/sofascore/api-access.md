---
source_type: curated
source_url: https://sofascore.helpscoutdocs.com/article/129-sports-data-api-availability
upstream_version: null
crawled_at: 2026-12-03
---

# Sofascore access and availability

Sofascore is a consumer-facing sports scores and statistics platform. It does
not publish an official developer API, OpenAPI specification, or open-data
licence. Any community-documented web endpoints are unofficial public web
surfaces and can change, break, or block requests without notice.

## Official API policy

Sofascore's official help centre states that it does not provide sports data
through public API endpoints due to agreements with its upstream data providers
protecting partner intellectual property and data integrity.

- Public developer API: none.
- Official web integration path: embeddable widgets for media and websites via
  [Sofascore widgets](https://corporate.sofascore.com/widgets).
- Bookmaker restriction: Sofascore states that it does not supply sports data
  to bookmakers.

Source: [Sports data API availability](https://sofascore.helpscoutdocs.com/article/129-sports-data-api-availability), checked 2026-12-03.

## Unofficial web endpoints and HTTP access behaviour

Sofascore's web application consumes internal JSON endpoints under
`api.sofascore.com/api/v1/...`. These endpoints are undocumented, unsupported,
and subject to change without notice.

Direct unauthenticated HTTP requests using Python's standard `urllib.request`
with a plain identifying `User-Agent` returned `HTTP 403` (`server: Varnish`)
on 2026-12-03 across sampled routes:

- `https://api.sofascore.com/api/v1/sport/football/scheduled-events/2026-12-03` (`403`)
- `https://api.sofascore.com/api/v1/unique-tournament/17` (`403`)
- `https://api.sofascore.com/api/v1/unique-tournament/17/seasons` (`403`)
- `https://api.sofascore.com/api/v1/player/12994` (`403`)

Direct requests to public `www.sofascore.com` entity pages with a minimal HTTP
client also returned `HTTP 403` on 2026-12-03. These docs do not provide
workarounds or bypass recipes for explicit server blocks.

## Terms and reuse considerations

Public visibility on Sofascore's website or app is not permission for automated
extraction, redistribution, or commercial reuse. Users integrating or reading
Sofascore data must review Sofascore's applicable terms of use before building
on it. The `football-docs` repository's MIT licence covers these documentation
notes only, not Sofascore data.

## Third-party open-source readers

For open-source Python tooling that documents its own Sofascore reader, see the
`soccerdata` docs in `football-docs` (`sd.Sofascore` in
`docs/soccerdata/data-sources.md`), noting that third-party scrapers are still
subject to upstream blocks and Sofascore's terms.

## Data availability and timing caveats

Detailed player statistics and Sofascore Ratings are not guaranteed immediately
at full time across all competitions. Sofascore notes that in some leagues,
detailed player stats and ratings may appear several hours or days after a
match depending on upstream data providers and league video coverage, and may
be missing entirely if there is a video-source issue.

Source: [Player stats and ratings availability](https://sofascore.helpscoutdocs.com/article/176-player-stats-and-ratings-availability), checked 2026-12-03.
