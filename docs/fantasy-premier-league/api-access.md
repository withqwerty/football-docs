---
source_url: https://fantasy.premierleague.com/api/bootstrap-static/
archived_url: https://web.archive.org/web/20261130000010/https://fantasy.premierleague.com/api/bootstrap-static/
source_type: curated
upstream_version: null
crawled_at: 2026-12-09
---

# Fantasy Premier League API access

Curated observations of the JSON endpoints behind the Fantasy Premier League (FPL)
game, requested on 2026-12-09 during the 2026/27 season (gameweek 14 was the
current gameweek). FPL publishes no API reference, schema or changelog. The API is
unofficial in that sense: it serves the FPL web app and promises nothing to other
clients. Field names, endpoints and IDs can change at any time, and most of all at
the start of each season. Everything in these docs is what the sampled responses
contained.

## Authentication and access status

The public endpoints below returned HTTP 200 JSON with no API key, cookie or login.
FPL publishes no rate limit and no service level. The observation script pauses
1.5 seconds between requests; that is our choice, not an FPL rule.

Team-management endpoints need a logged-in FPL session. Without one,
`/api/my-team/{entry_id}/` returned HTTP 403 with a `detail` message, and
`/api/me/` returned HTTP 200 with `player` set to null. Transfer and team changes
are also login-only. These docs do not cover any login-only endpoint, and the
repository holds no credentials.

Public reachability is not permission to reuse the data. The Premier League's
[terms and conditions](https://www.premierleague.com/terms-and-conditions) bar
commercial use of the website and app, reproducing or redistributing their
content, and creating a database from downloaded material, beyond reasonable
private and personal use (read 2026-11-30). The FPL game's own terms page,
https://fantasy.premierleague.com/help/terms, renders in the browser only. Check the
terms for the intended use. The repository's MIT licence does not license FPL data.

## Endpoint catalogue

All paths are on host fantasy.premierleague.com and end with a slash. Requests
without the trailing slash were not tested.

| Request | Purpose | Doc |
|---|---|---|
| `GET /api/bootstrap-static/` | Season settings, gameweeks, chips, positions, teams, every player | [bootstrap-static.md](bootstrap-static.md), [players.md](players.md) |
| `GET /api/fixtures/` | Every fixture of the season; `?event={event_id}` for one gameweek, `?future=1` for unfinished ones | [fixtures-and-gameweeks.md](fixtures-and-gameweeks.md) |
| `GET /api/element-summary/{element_id}/` | One player's remaining fixtures, this season by gameweek, past seasons | [players.md](players.md) |
| `GET /api/event/{event_id}/live/` | Every player's stats and points for one gameweek | [fixtures-and-gameweeks.md](fixtures-and-gameweeks.md) |
| `GET /api/event-status/` | Whether bonus points and points are final for the current gameweek's days | [fixtures-and-gameweeks.md](fixtures-and-gameweeks.md) |
| `GET /api/dream-team/{event_id}/` | Highest-scoring eleven for one gameweek | [fixtures-and-gameweeks.md](fixtures-and-gameweeks.md) |
| `GET /api/team/set-piece-notes/` | Set-piece notes per team | [fixtures-and-gameweeks.md](fixtures-and-gameweeks.md) |
| `GET /api/entry/{entry_id}/` | One manager's entry and league memberships | [managers-and-leagues.md](managers-and-leagues.md) |
| `GET /api/entry/{entry_id}/history/` | An entry's gameweek history, past seasons and chips played | [managers-and-leagues.md](managers-and-leagues.md) |
| `GET /api/entry/{entry_id}/event/{event_id}/picks/` | An entry's fifteen picks for one gameweek | [managers-and-leagues.md](managers-and-leagues.md) |
| `GET /api/entry/{entry_id}/transfers/` | An entry's transfers this season | [managers-and-leagues.md](managers-and-leagues.md) |
| `GET /api/leagues-classic/{league_id}/standings/` | Classic league standings, 50 rows a page with `?page_standings=` | [managers-and-leagues.md](managers-and-leagues.md) |
| `GET /api/regions/` | Region list used by entries | [managers-and-leagues.md](managers-and-leagues.md) |
| `GET /api/stats/most-valuable-teams/` | Top entries by squad value | [managers-and-leagues.md](managers-and-leagues.md) |
| `GET /api/stats/best-classic-private-leagues/` | Top private classic leagues by average score | [managers-and-leagues.md](managers-and-leagues.md) |

This is the tested set, not a full catalogue. The path `/api/set-piece-notes/`
returned 404; the working path is `/api/team/set-piece-notes/`.

Sources: [bootstrap-static](https://fantasy.premierleague.com/api/bootstrap-static/),
[fixtures](https://fantasy.premierleague.com/api/fixtures/),
[event-status](https://fantasy.premierleague.com/api/event-status/).

## Handling change and missing data

- Check the HTTP status and the JSON shape before parsing. FPL renames, adds and
  drops fields between seasons without notice.
- Many numeric statistics arrive as strings, for example `form`, `ict_index` and
  `expected_goals`. Parse them explicitly.
- Fields can be null, for example `chance_of_playing_next_round`. Never turn a null
  into a zero.
- Element (player), team and fixture IDs are numbered per season. See
  [identity-and-ids.md](identity-and-ids.md) before you store or join them.
- Cache bootstrap-static rather than requesting it often: it held about 1.8 MB on
  the observed date.

An application that needs guaranteed availability needs a licensed data supplier.

## Client libraries

Community clients exist in several languages. Each one wraps the same unofficial
endpoints, so each breaks when FPL changes them. Examples seen on 2026-11-30:
`fpl` on PyPI (Python), `fpl-api` on npm (TypeScript), `fplr` and `fpl_api` on
crates.io (Rust), `fpl` and `ex_fpl` on Hex (Elixir), several packages on
Packagist (PHP), and fplscrapR (R). football-docs does not index these libraries.
