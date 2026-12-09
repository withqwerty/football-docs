---
source_url: https://fantasy.premierleague.com/api/entry/1/
archived_url: https://web.archive.org/web/20261130235325/https://fantasy.premierleague.com/api/entry/1/
source_type: curated
upstream_version: null
crawled_at: 2026-12-09
---

# FPL manager entries, picks, transfers and leagues

Observed on 2026-12-09 (season 2026/27, gameweek 14). FPL calls a manager's team
an entry. The samples used public IDs only to see the response shape: entry 1 and
classic league 314 (the Overall league). These docs record field names and types,
never a manager's name or other personal values.

## Personal data in entry and league responses

Entry and league responses are public without a login, but they carry personal
data: `player_first_name`, `player_last_name` and `player_region_name` in an entry,
and `player_name` and `entry_name` in league standings. Treat them as personal
data under the law that applies to you. Do not publish or retain names you do not
need; store the entry ID instead.

## Entry

`GET /api/entry/{entry_id}/` returns one entry for the current season.

| JSON path | Observed type | Use |
|---|---|---|
| `id` | number | Entry ID |
| `name` | string | Team name chosen by the manager |
| `player_first_name` | string | Manager's given name (personal data) |
| `player_last_name` | string | Manager's family name (personal data) |
| `player_region_id` | number | Region ID (see regions) |
| `player_region_iso_code_short` | string | Two-letter region code |
| `favourite_team` | number | Season team ID |
| `joined_time` | string | UTC timestamp |
| `started_event` | number | First gameweek played this season |
| `current_event` | number | Current gameweek |
| `entered_events` | array | Gameweeks entered |
| `years_active` | number | Seasons played |
| `summary_overall_points` | number | Season points |
| `summary_overall_rank` | number | Overall rank |
| `summary_event_points` | number | Current gameweek points |
| `summary_event_rank` | number | Current gameweek rank |
| `last_deadline_bank` | number | Money in the bank at the last deadline |
| `last_deadline_value` | number | Squad value at the last deadline |
| `last_deadline_total_transfers` | number | Transfers made by the last deadline |
| `leagues.classic` | array | Classic leagues the entry is in |
| `leagues.classic[].id` | number | League ID |
| `leagues.classic[].league_type` | string | One-letter league type |
| `leagues.classic[].scoring` | string | One-letter scoring type |
| `leagues.classic[].entry_rank` | number | Entry's rank in the league |
| `leagues.classic[].entry_last_rank` | number | Previous rank |
| `leagues.h2h` | array | Head-to-head leagues (empty in the sample) |
| `leagues.cup` | object | Cup status |

`league_type` took values s and x in the sample, and `scoring` took c. FPL does not
document the letters. League 314, the Overall league, had type s.

Source: [entry](https://fantasy.premierleague.com/api/entry/1/).

## Entry history

`GET /api/entry/{entry_id}/history/` returns three arrays: `current` (one row per
gameweek this season), `past` (one row per earlier season) and `chips` (chips
played this season).

| JSON path | Observed type | Use |
|---|---|---|
| `current[].event` | number | Gameweek |
| `current[].points` | number | Gameweek points |
| `current[].total_points` | number | Running total |
| `current[].rank` | number | Gameweek rank |
| `current[].overall_rank` | number | Overall rank after the gameweek |
| `current[].bank` | number | Money in the bank |
| `current[].value` | number | Squad value (1000 to 1025 in the sample, the scale of `now_cost`) |
| `current[].event_transfers` | number | Transfers made |
| `current[].event_transfers_cost` | number | Transfer cost in points |
| `current[].points_on_bench` | number | Points left on the bench |
| `past[].season_name` | string | Season label |
| `past[].total_points` | number | Season points |
| `past[].rank` | number | Final overall rank |
| `chips[].name` | string | Chip name, as in bootstrap-static chips |
| `chips[].event` | number | Gameweek played |
| `chips[].time` | string | UTC timestamp |

Source: [entry history](https://fantasy.premierleague.com/api/entry/1/history/).

## Gameweek picks

`GET /api/entry/{entry_id}/event/{event_id}/picks/` returns an entry's 15 picks
for one gameweek. Only a finished gameweek was tested; a gameweek whose deadline
has not passed was not.

| JSON path | Observed type | Use |
|---|---|---|
| `picks[].element` | number | Element ID |
| `picks[].position` | number | Slot: 1 to 11 starting, 12 to 15 bench |
| `picks[].multiplier` | number | Points multiplier |
| `picks[].is_captain` | boolean | Captain |
| `picks[].is_vice_captain` | boolean | Vice-captain |
| `picks[].element_type` | number | Position ID |
| `active_chip` | null | Chip played that gameweek; null in the sample |
| `automatic_subs` | array | Automatic substitutions (empty in the sample) |
| `entry_history.points` | number | Gameweek points |
| `entry_history.event_transfers_cost` | number | Transfer cost in points |

In the sample, with no chip active, the captain had multiplier 2, the other
starters 1 and the four bench slots 0. Multipliers while a chip is active were
not observed.

Source: [gameweek 14 picks](https://fantasy.premierleague.com/api/entry/1/event/14/picks/).

## Transfers

`GET /api/entry/{entry_id}/transfers/` returns the entry's transfers this season as
an array, newest first in the sample.

| JSON path | Observed type | Use |
|---|---|---|
| `[].entry` | number | Entry ID |
| `[].event` | number | Gameweek the transfer counts for |
| `[].time` | string | UTC timestamp |
| `[].element_in` | number | Element ID bought |
| `[].element_in_cost` | number | Price paid, in `now_cost` units |
| `[].element_out` | number | Element ID sold |
| `[].element_out_cost` | number | Sale price |

Source: [transfers](https://fantasy.premierleague.com/api/entry/1/transfers/).

## Classic league standings and pagination

`GET /api/leagues-classic/{league_id}/standings/` returns the league and one page
of standings. The query parameter `page_standings` selects the page: page 1 held
ranks 1 to 50 and page 2 ranks 51 to 100, 50 rows each (on 2026-11-30, with
ties, they held ranks 1 to 49 and 51 to 96). Follow
`standings.has_next` rather than computing a page count.

| JSON path | Observed type | Use |
|---|---|---|
| `league.id` | number | League ID |
| `league.name` | string | League name |
| `league.league_type` | string | One-letter league type |
| `league.scoring` | string | One-letter scoring type |
| `league.code_privacy` | string | One-letter privacy code (p for league 314) |
| `league.start_event` | number | First gameweek counted |
| `standings.page` | number | Returned page |
| `standings.has_next` | boolean | Another page exists |
| `standings.results[].entry` | number | Entry ID |
| `standings.results[].entry_name` | string | Team name |
| `standings.results[].player_name` | string | Manager's name (personal data) |
| `standings.results[].rank` | number | Rank, shared on ties |
| `standings.results[].rank_sort` | number | Unique sort order |
| `standings.results[].last_rank` | number | Previous rank |
| `standings.results[].event_total` | number | Gameweek points |
| `standings.results[].total` | number | Season points |
| `new_entries.results` | array | New entries list (empty in the sample) |
| `last_updated_data` | string | UTC timestamp |

Head-to-head leagues were not tested.

Sources: [page 1](https://fantasy.premierleague.com/api/leagues-classic/314/standings/?page_standings=1),
[page 2](https://fantasy.premierleague.com/api/leagues-classic/314/standings/?page_standings=2).

## Regions and game-wide statistics

`GET /api/regions/` lists 255 regions; `player_region_id` in an entry is a region
`id`. `GET /api/stats/most-valuable-teams/` and
`GET /api/stats/best-classic-private-leagues/` each returned 10 rows.

| JSON path | Observed type | Use |
|---|---|---|
| `[].id` | number | Region ID |
| `[].name` | string | Region name |
| `[].iso_code_short` | string | Two-letter code |
| `[].iso_code_long` | string | Three-letter code |
| `[].entry` | number | Entry ID (most valuable teams) |
| `[].value_with_bank` | number | Squad value plus bank |
| `[].total_transfers` | number | Transfers made |
| `[].league` | number | League ID (best private leagues) |
| `[].entries` | number | League size |
| `[].average_score` | string | Decimal in a string |

Sources: [regions](https://fantasy.premierleague.com/api/regions/),
[most valuable teams](https://fantasy.premierleague.com/api/stats/most-valuable-teams/),
[best private leagues](https://fantasy.premierleague.com/api/stats/best-classic-private-leagues/).

## Login-only endpoints

`/api/my-team/{entry_id}/`, and making transfers or team changes, need a
logged-in FPL session. Without one, my-team returned HTTP 403
and `/api/me/` returned `player` null. These docs do not describe them.
