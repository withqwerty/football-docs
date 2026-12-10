# Opta / Perform API Access

## theanalyst.com Feed

The public Opta Analyst website (theanalyst.com) uses a static feed key that provides access to Perform's soccerdata API.

| Detail | Value |
|--------|-------|
| Base URL | `https://api.performfeeds.com/soccerdata` |
| Required headers | `Referer: https://theanalyst.com/`, `Origin: https://theanalyst.com` |
| Response format | JSONP (wrapped in `cb(...)`) or JSON with `_fmt=json` |

## Available Endpoints

### Season-level (aggregate)

| Endpoint | Path | Notes |
|----------|------|-------|
| Tournament calendar | `/tournamentcalendar/{token}/active` | Lists active seasons |
| All seasons | `/tournamentcalendar/{token}?comp={compId}` | Full season history |
| Matches | `/match/{token}?tmcl={seasonId}&live=yes&_pgSz=380` | All fixtures + scores |
| Standings | `/standings/{token}?tmcl={seasonId}` | League tables (11 views) |
| Squads | `/squads/{token}?tmcl={seasonId}` | Full rosters |
| Top performers | `/topperformers/{token}?tmcl={seasonId}` | Season leaderboards |

### Per-match (fixture-level)

| Endpoint | Path | Size | Notes |
|----------|------|------|-------|
| Match stats | `/matchstats/{token}?fx={matchId}` | ~70KB | Team + player stats, lineups |
| Match events | `/matchevent/{token}?fx={matchId}` | ~1.6MB | Full F24 event stream |
| Pass matrix | `/passmatrix/{token}?fx={matchId}` | ~100KB | Passing networks |
| Expected goals (MA12) | `/matchexpectedgoals/{token}?fx={matchId}` | ~154KB | Per-shot xG and xGOT |
| Possession | `/possession/{token}?fx={matchId}` | ~17KB | 5-min possession waves |
| Commentary (MA6) | `/commentary/{token}?fx={matchId}` | ~54KB | Text commentary |

## Official Stats Perform API (SDAPI)

Licensed clients use Stats Perform's own API, documented on its public knowledge
base (`https://developers.statsperform.com`, June 2026):

| Detail | Value |
|--------|-------|
| Base URL | `https://api.statsperform.com`, resources under `/sdapi/v1/soccerdata/{feed}` |
| Authentication | OAuth (see "OAuth token request" below) |
| Older URL form | `https://api.performfeeds.com/soccerdata/{feed}/{outletAuthKey}?...` (shown for TM15). The `{token}` in the paths above is this outlet authentication key |
| Format | `_fmt=xml`, `json` or `jsonp` (`jsonp` needs a fixed `_clbk`). sportlich's spec gives `xml` as the default |
| Mode | `_rt=b` or `c`. sportlich's client sends `_rt=b` (B2B) on every request, including the token request |
| Incremental polling | `_dlt` (MA1): only assets changed after a date/time |

### OAuth token request

No Stats Perform page in this index shows the token request. Reuters
Graphics' sportlich client (MIT licence, 2024) does it this way
(`src/utils/auth.ts`):

1. Compute the SHA-512 hex digest of the outlet authentication key, the current
   time in milliseconds and the secret key, joined with no separator.
2. `POST https://api.performfeeds.com/oauth/token/{outletAuthKey}?_rt=b&_fmt=json`
   with the form body `grant_type=client_credentials&scope=b2b-feeds-auth` and the
   headers `Authorization: Basic {digest}` and `Timestamp: {milliseconds}` (the
   same time as in step 1).
3. Read `access_token` from the response, and send it as
   `Authorization: Bearer {access_token}` on each feed request.

This is working client code, not Stats Perform's documentation.

### Endpoints and parameters

`sdapi-endpoints.md` lists every soccer endpoint in sportlich's OpenAPI spec,
with its feed code, paths and query parameters. `feeds-index.md` lists the feed
codes.

Feed pages in this index: `feed-ma1-fixtures-results.md` (MA1),
`possession-value.md` (MA30, MA32), `feeds-win-probability-momentum.md` (MA21,
MA27) and `feeds-season-predictions.md` (TM12, TM14, TM15). ID rules are in
`identity-surfaces.md`.

## Premier League Competition ID

`2kwbbcootiqqgmrzs6o5inle5`

## Data Availability

- Premier League seasons available back to 1901/02
- Per-match detail is **not** uniform across that range. How far back structured
  per-match data goes varies by competition and era: top-flight European leagues
  reach full per-match detail much later than their earliest listed season, and
  continental, international, lower-tier and youth competitions later still or not
  at all. Probe the specific competition-season you need rather than assuming
  parity with the earliest season shown
- xG (q321) and xGOT (q322) available on `matchexpectedgoals` endpoint only (NOT on standard `matchevent`)
- Pass matrix includes average positions for all players

## Limitations

- This is an unofficial access path via theanalyst.com's frontend key
- No SLA or guaranteed uptime
- Token could be rotated at any time
- xG is not on `matchevent`; use q321 from `matchexpectedgoals` (q213 is the pass angle, not xG)
- Data redistribution likely prohibited under Stats Perform terms
