---
source_type: curated
source_url: https://sofascore.helpscoutdocs.com/category/61-data-and-statistics
upstream_version: null
crawled_at: 2026-12-03
---

# Sofascore identity surfaces

Sofascore uses provider-scoped numeric identifiers across its public web pages
and consumer-facing endpoints. Because Sofascore is a public web source without
a formal API contract, URL paths and undocumented surfaces can change without
notice.

## Sofascore entity ID fields

| Entity | Identifier scope | Typical public URL surface | Notes |
|---|---|---|---|
| Competition (unique tournament) | Numeric `uniqueTournament` ID | `/football/tournament/{country-slug}/{tournament-slug}/{uniqueTournamentId}` | Stable competition identity across seasons (for example, `17` for the Premier League). |
| Season | Numeric `season` ID | Scoped under a `uniqueTournament` | Distinct numeric ID per competition-season; paired with `uniqueTournamentId` for season stats and standings. |
| Team | Numeric `team` ID | `/football/team/{team-slug}/{teamId}` | Provider-scoped numeric team identifier (for example, `2829` for Real Madrid). |
| Player | Numeric `player` ID | `/football/player/{player-slug}/{playerId}` | Provider-scoped numeric player identifier (for example, `15466` for Luka Modric). |
| Match (event) | Numeric `event` ID | Match page URL with trailing numeric event ID | Represents a single scheduled, live, or finished match. |
| Manager | Numeric `manager` ID | `/football/manager/{manager-slug}/{managerId}` | Provider-scoped numeric coach/manager identifier where exposed. |

## Slugs vs. canonical numeric IDs

URL slugs (such as `real-madrid` or `premier-league`) and display names are
human-readable handles, not canonical identifiers. Slugs and display labels can
change when teams, players, or sponsored competitions are renamed, whereas the
trailing numeric ID is the provider-scoped entity key.

## Cross-provider ID matching

Sofascore numeric IDs are specific to Sofascore and do not match Opta,
StatsBomb, Wyscout, Transfermarkt, or FotMob IDs. When joining Sofascore
entities with other football data providers, map through a dedicated entity
crosswalk (such as the Reep Register indexed in `football-docs`) rather than
matching on display names or URL slugs alone.

## Common entity surfaces

- **Match (event)**: Sofascore event ID, kickoff timestamp, home and away team
  IDs, tournament and season IDs, match status, scoreline, lineups, match
  statistics, and Sofascore Ratings where covered.
- **Team**: team ID, name, country/category, active tournament participations,
  squad roster, and match schedule.
- **Player**: player ID, name, position, nationality, date of birth, current
  team, shirt number, season statistics, and Sofascore Ratings where covered.
- **Competition and season**: `uniqueTournament` ID, category/country, list of
  `season` IDs, standings, and round schedules.
