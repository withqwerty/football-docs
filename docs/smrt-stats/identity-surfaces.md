---
source_type: curated
source_url: https://public-api.smrtstats.com/docs
upstream_version: SMRT Stats Public API v1 (OpenAPI 1.0.0)
crawled_at: 2026-12-01
---

# SMRT Stats Identity Surfaces

## ID fields in the SMRT Stats API

From the reference pages, read on 2026-12-01. All IDs are SMRT Stats' own integer
IDs. The docs do not map them to any other provider's IDs.

| Entity | Field | Where it appears |
|---|---|---|
| Competition | `competition_id` (path, query), `competitionId`, `competition.id` | competitions, bio, player statistics; a filter on the change feeds |
| Season | `season_id` (path), `seasonId`, `season.id` | fixtures, bio, video fixtures; a filter on the change feeds |
| Year-season | `yearSeasonId` | seasons and `GET /api/v1/datas/year-season`: the calendar label a season belongs to (for example "2026/27") |
| Match | `match_id` / `id` (path), `matchId`, `match.id`, `fixtures[].id` | every per-match endpoint |
| Team | `teams[].id`, `teamId`, `homeTeam` / `awayTeam` | teams, fixtures, squads, statistics |
| Squad | `homeSquadId`, `awaySquadId`, `home.squadId` | fixtures, advanced parameters: a team's squad in a season, separate from the team ID |
| Player | `player_id` (path), `id`, `player.playerId` | players, player search, player statistics, lineups |
| Player in squad | `player.playerInSquadId` | lineups and live analysis: the player's squad entry for one match |
| Country | `countryId` | players (primary nationality), competitions |
| Field (venue pitch) | `fieldId`, `teams[].fields[].id` | fixtures; a field has `dimensionLength` and `dimensionWidth` |
| Statistic parameter | `parameterId` | per-match team and player statistics. The page says it is stable across matches, teams and players: use it, not `parameterName`, to follow one statistic |
| Event marker | `markerId`, `actionId` | event feeds, live analysis (`meta.lastMarkerId`, `goals[].markerId`) |
| Video | `videoId` | video endpoints, video change feed |

## `providerId`

Competitions, teams, players, matches and fixtures carry a `providerId` field
(`string`, `integer` or `null`, by endpoint), described only as "Provider
identifier". The docs do not say which provider it refers to. Do not join it to
another provider's IDs until SMRT Stats documents it.

## Joining to other providers

None of the documented ID fields is another provider's ID. To join SMRT Stats data
to Opta, StatsBomb, Wyscout or Transfermarkt data, match on names and dates, or use
an ID register.
