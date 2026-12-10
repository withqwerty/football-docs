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
- **Lib**: the open-source parsers documented in this index (kloppy, socceraction,
  databallpy, fast-forward).

There are probably more feeds than these. A row marked "not confirmed" has a code
that only one source names without a description.

## Reference data (OT)

| Feed | Name | Use | Named by |
|---|---|---|---|
| OT2 | Tournament Calendars | The seasons (editions) of each competition. Start here to get tournament calendar UUIDs | PB, FL, KB |
| OT3 | Venues | Venue details | PB |
| OT4 | Areas | Countries and regions | PB |

## Fixtures and matches (MA)

| Feed | Name | Use | Named by | Page here |
|---|---|---|---|---|
| MA0 | Tournament Schedule | The matches of one season, filtered by coverage level | PB, FL | |
| MA1 | Fixtures and Results (Basic and Detailed) | Fixtures, scores, key events, lineups, officials, VAR; Detailed adds Power Ratings | PB, FL, KB | `feed-ma1-fixtures-results.md` |
| MA2 | Match Stats | Team and player totals for a match: possession, fouls, cards, substitutions, lineups | PB, FL | |
| MA3 | Match Events | The full event stream with typeIds and qualifiers (the successor to F24) | PB, FL, KB | `event-types.md`, `qualifiers.md` |
| MA4 | Pass Matrix and Average Formation | Completed passes between each pair of players, and their average x/y positions | PB, FL | |
| MA5 | Possession | Possession and territorial advantage, for the match and by time period | PB, FL | |
| MA8 | Match Preview | Head-to-head history and each team's last 5 league matches | FL | |
| MA13 | (events, XML) | databallpy reads MA13 events with MA2 metadata. Name not confirmed | Lib | |
| MA21 | Live Win Probability | Win, draw and loss probabilities before and during a match | KB | `feeds-win-probability-momentum.md` |
| MA25 | Tracking | Player and ball positions (SportVU text format), read with MA1 metadata | Lib | kloppy and fast-forward docs |
| MA27 | Match Momentum | Which team is on top during the match | KB | `feeds-win-probability-momentum.md` |
| MA30 | Match Possession Value | Possession value totals per team and player, by category | KB | `possession-value.md` |
| MA32 | Match Events Possession Value | Possession value on each event; also holds the event type table | KB | `possession-value.md`, `event-types.md` |
| MA36 | (event types) | This index cites its event type table (August 2025). Other content not confirmed | Lib | `event-types.md` |

## Teams and seasons (TM)

| Feed | Name | Use | Named by | Page here |
|---|---|---|---|---|
| TM1 | Teams | Team names, codes and country | PB, FL | |
| TM2 | Team Standings | League tables: total, home, away, form, half-time and more | PB, FL | |
| TM3 | Squads | Squad lists with player details and status | PB, FL | |
| TM4 | Seasonal Stats | Season totals per player and per team | PB, FL | |
| TM7 | Transfers | Player transfers | PB | |
| TM8 | Trophies | Winners of each competition season | FL | |
| TM11 | Tournament Simulations | Tournament outcome probabilities (the knowledge base shows it for other sports only) | KB | |
| TM12 | Season Simulations | Predicted final positions and the chance of each finish | KB | `feeds-season-predictions.md` |
| TM14 | Season Power Rankings | Team ratings and ranks: global, confederation, league | KB | `feeds-season-predictions.md` |
| TM15 | Team Player Predictions | Predicted team and player stats for a fixture, before and during the match | KB | `feeds-season-predictions.md` |
| TM16 | Contestant Participation | The competitions and seasons a team took part in | PB | |

## People (PE)

| Feed | Name | Use | Named by |
|---|---|---|---|
| PE2 | Player Career | Each player's clubs and seasons | PB |
| PE3 | Referees | Referees for a season or stage | PB, FL |
| PE4 | Rankings | Players, teams and matches ranked by stat category in a season | PB, FL |
| PE6 | Top Performers | Season leaders, for example top scorers | FL |
| PE7 | Injuries | Player injuries | PB |

## Older XML feeds (F)

| Feed | Use | Read by |
|---|---|---|
| F1 | Fixtures | socceraction (`json` parser) |
| F7 | Match results and lineups. Layout: `f24-f7-xml-format.md` | socceraction (`xml` parser), kloppy |
| F9 | Match stats | socceraction (`json` parser) |
| F24 | Events. MA3 uses the same typeIds and qualifiers. Layout: `f24-f7-xml-format.md` | socceraction, kloppy |

## Endpoints without a confirmed code

The Opta Analyst site calls `matchexpectedgoals` (xG and xGOT per shot, qualifiers
321 and 322) and `commentary` (text commentary). See `api-access.md`. No public
source names their feed codes.
