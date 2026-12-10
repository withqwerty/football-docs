---
source_type: curated
source_url: https://penaltyblog.readthedocs.io/en/latest/matchflow/opta.html
upstream_version: null
crawled_at: 2026-12-10
---

# Opta feed index: every Stats Perform soccer feed code we know of

Stats Perform publishes no public list of all its soccer feeds. This index joins
the codes that public sources name, and says which source names each one. Use it
to find the right feed for a task, then read the feed's own page if this index
has one.

Sources (codes and names):

- **PB**: penaltyblog's Opta client, which names the feed code for each method
  ([docs](https://penaltyblog.readthedocs.io/en/latest/matchflow/opta.html)).
- **FL**: Flowics's guide to its Stats Perform SDAPI soccer connector
  ([guide](https://support.flowics.com/en_US/sports/working-with-data-connectors-stats-perform-sdapi-soccer)).
- **KB**: Stats Perform's public knowledge base (`developers.statsperform.com`).
- **SW**: the SDAPI soccer OpenAPI spec in Reuters Graphics' sportlich client (MIT
  licence, 2024). It tags each endpoint with a feed code and name. Paths and
  query parameters for every SW feed are in `sdapi-endpoints.md`.
- **Lib**: the open-source parsers documented in this index (kloppy, socceraction,
  databallpy, fast-forward).

There are probably more feeds than these. A row marked "not confirmed" has a code
that only one source names without a description. Names follow the earliest
source; where SW gives a different name, the row says so.

## Reference data (OT)

| Feed | Name | Use | Named by |
|---|---|---|---|
| OT2 | Tournament Calendars | The seasons (editions) of each competition. Start here to get tournament calendar UUIDs | PB, FL, KB, SW |
| OT3 | Venues | Venue details | PB, SW |
| OT4 | Areas | Countries and regions | PB, SW |

## Fixtures and matches (MA)

| Feed | Name | Use | Named by | Page here |
|---|---|---|---|---|
| MA0 | Tournament Schedule | The matches of one season, filtered by coverage level | PB, FL, SW | |
| MA1 | Fixtures and Results (Basic and Detailed) | Fixtures, scores, key events, lineups, officials, VAR; Detailed adds Power Ratings. SW tags the detailed endpoint `MA1_Detailed` | PB, FL, KB, SW | `feed-ma1-fixtures-results.md` |
| MA2 | Match Stats | Team and player totals for a match: possession, fouls, cards, substitutions, lineups | PB, FL, SW | |
| MA3 | Match Events | The full event stream with typeIds and qualifiers (the successor to F24) | PB, FL, KB, SW | `event-types.md`, `qualifiers.md` |
| MA4 | Pass Matrix and Average Formation | Completed passes between each pair of players, and their average x/y positions | PB, FL, SW | |
| MA5 | Possession | Possession and territorial advantage, for the match and by time period | PB, FL, SW | |
| MA6 | Commentary | Text commentary for a match | SW | |
| MA8 | Match Preview | Head-to-head history and each team's last 5 league matches | FL, SW | |
| MA9 | Match Facts | Match facts | SW | |
| MA12 | Match Expected Goals | Expected goals for a match (the Opta Analyst site calls this endpoint for xG and xGOT per shot) | SW | `api-access.md` |
| MA13 | Possession Events | Possession events. databallpy reads MA13 events (XML) with MA2 metadata | SW, Lib | |
| MA15 | Match Facts Betting | Automated betting match facts | SW | |
| MA16 | Match Facts All | All match facts | SW | |
| MA19 | Match Penalties Preview | A preview of penalties data | SW | |
| MA20 | Match Player Ratings | Player ratings for a match | SW | |
| MA21 | Live Win Probability | Win, draw and loss probabilities before and during a match | KB, SW | `feeds-win-probability-momentum.md` |
| MA22 | NLG Match Preview | A natural language generation (NLG) match preview | SW | |
| MA23 | Automated Insights | Real-time insights and comments for a match | SW | |
| MA24 | Match Fitness | Match fitness data | SW | |
| MA25 | Tracking | Player and ball positions (SportVU text format), read with MA1 metadata. SW name: Match Tracking | SW, Lib | kloppy and fast-forward docs |
| MA26 | NLG Match Recap | A natural language generation (NLG) match recap | SW | |
| MA27 | Match Momentum | Which team is on top during the match | KB | `feeds-win-probability-momentum.md` |
| MA30 | Match Possession Value | Possession value totals per team and player, by category | KB, SW | `possession-value.md` |
| MA31 | TV Listing | Broadcast information for one match or many | SW | |
| MA32 | Match Events Possession Value | Possession value on each event; also holds the event type table | KB, SW | `possession-value.md`, `event-types.md` |
| MA33 | Shape In-Venue | The shapes and formations a team played in during a match (in-venue) | SW | |
| MA34 | Shape Remote | Shapes and formations (remote) | SW | |
| MA35 | Enriched Soccer Events Remote | Enriched soccer events (remote). SW also tags In Venue Aggregated Fitness MA35; one of the two codes is wrong | SW | |
| MA36 | Enriched Soccer Events In-Venue | Enriched soccer events (in-venue). This index also cites its event type table (August 2025) | SW, Lib | `event-types.md` |
| MA39 | Remote Aggregated Events | Aggregated events (remote) | SW | |
| MA40 | In Venue Aggregated Events | Aggregated events (in-venue) | SW | |
| MA41 | Remote Pressure Timeline | Pressure timeline (remote) | SW | |
| MA42 | In Venue Pressure Timelines | Pressure timelines (in-venue) | SW | |
| MA43 | Match Playtime | Playing time in a match | SW | |
| MA44 | Remote Aggregated Fitness | Aggregated fitness (remote). SW tags the in-venue version MA35 (see that row) | SW | |
| MA46 | Match Provisional Lineups | Provisional lineups for one match or many | SW | |
| MA47 | Match Corners Preview | A preview of corners data | SW | |
| MA48 | In-Venue Match Tracking EPTS | Tracking data in the EPTS format (in-venue) | SW | |
| MA49 | Remote Match Tracking EPTS | Tracking data in the EPTS format (remote) | SW | |
| MA50 | Manager Preview | Manager preview for a match | SW | |

## Teams and seasons (TM)

| Feed | Name | Use | Named by | Page here |
|---|---|---|---|---|
| TM1 | Teams | Team names, codes and country | PB, FL, SW | |
| TM2 | Team Standings | League tables: total, home, away, form, half-time and more | PB, FL, SW | |
| TM3 | Squads | Squad lists with player details and status | PB, FL, SW | |
| TM4 | Seasonal Stats | Season totals per player and per team | PB, FL, SW | |
| TM7 | Transfers | Player transfers | PB, SW | |
| TM8 | Trophies | Winners of each competition season | FL, SW | |
| TM9 | Season Expected Goals | Expected goals for a season | SW | |
| TM10 | Season Player Ratings | Player ratings for a season | SW | |
| TM11 | Tournament Simulations | Tournament outcome probabilities (the knowledge base shows it for other sports only) | KB | |
| TM12 | Season Simulations | Predicted final positions and the chance of each finish | KB | `feeds-season-predictions.md` |
| TM14 | Season Power Rankings | Team ratings and ranks: global, confederation, league | KB, SW | `feeds-season-predictions.md` |
| TM15 | Team Player Predictions | Predicted team and player stats for a fixture, before and during the match. SW name: Team and Player Forecast | KB, SW | `feeds-season-predictions.md` |
| TM16 | Contestant Participation | The competitions and seasons a team took part in | PB, SW | |
| TM17 | Season Playtime | Playing time over a season | SW | |
| TM18 | Season and Tournament Simulations | Season and tournament simulations, at one endpoint | SW | |

## People (PE)

| Feed | Name | Use | Named by |
|---|---|---|---|
| PE2 | Player Career | Each player's clubs and seasons | PB, SW |
| PE3 | Referees | Referees for a season or stage | PB, FL, SW |
| PE4 | Rankings | Players, teams and matches ranked by stat category in a season | PB, FL, SW |
| PE6 | Top Performers | Season leaders, for example top scorers | FL, SW |
| PE7 | Injuries | Player injuries | PB, SW |
| PE8 | Suspensions | Suspended players | SW |
| PE9 | NLG Dynamic Player Bios | A summary of top-level player information | SW |
| PE10 | Player Possession Value | Possession values of a player | SW |
| PE12 | Player Contract | Contract information for a player | SW |
| PE13 | Referee Stats | Referee statistics | SW |

## Utility endpoints

| Feed | Name | Use | Named by |
|---|---|---|---|
| MAR | Match Reference | Match references for MA3 or MA13 data (`type`), from a date/time (`_rdlt`) | SW |
| MAP | Mappings | ID mappings for a list of IDs (`idList`, `idType`) | SW |
| DEL | Deletions | Deleted matches, teams or players (`type`, `_dlt`) | SW |
| DEC | Decode | Code tables: `type` takes `GroupFormat`, `RoundFormat`, `Eventtype`, `Period`, `Qualifier`, `InjuryType`, `RankStatus` or `Broadcaster`. The spec describes it as UUID mappings, which does not match these values | SW |

## Older XML feeds (F)

| Feed | Use | Read by |
|---|---|---|
| F1 | Fixtures | socceraction (`json` parser) |
| F7 | Match results and lineups. Layout: `f24-f7-xml-format.md` | socceraction (`xml` parser), kloppy |
| F9 | Match stats | socceraction (`json` parser) |
| F24 | Events. MA3 uses the same typeIds and qualifiers. Layout: `f24-f7-xml-format.md` | socceraction, kloppy |

## Endpoints that the Opta Analyst site calls

The Opta Analyst site calls `matchexpectedgoals` (MA12: xG and xGOT per shot,
qualifiers 321 and 322) and `commentary` (MA6: text commentary). See
`api-access.md`.
