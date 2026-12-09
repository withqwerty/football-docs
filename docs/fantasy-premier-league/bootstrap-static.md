---
source_url: https://fantasy.premierleague.com/api/bootstrap-static/
archived_url: https://web.archive.org/web/20261130000010/https://fantasy.premierleague.com/api/bootstrap-static/
source_type: curated
upstream_version: null
crawled_at: 2026-12-09
---

# FPL bootstrap-static: season, gameweeks, chips, positions and teams

Observed on 2026-12-09 (season 2026/27, gameweek 14 current). FPL publishes no
schema, so the tables list what the response contained. The [] notation means an
array element. A listed field is not guaranteed to be present next season.

## bootstrap-static top level

`GET /api/bootstrap-static/` returns one object with the whole game state for the
season. The players (`elements`) are covered in [players.md](players.md).

| JSON path | Observed type | Use |
|---|---|---|
| `events` | array | The season's gameweeks (38 observed) |
| `chips` | array | Chips and the gameweeks each can be played in |
| `element_types` | array | Positions (4 observed) |
| `teams` | array | Clubs (20 observed) |
| `elements` | array | Players (679 observed) |
| `element_stats` | array | Statistic names and labels (26 observed) |
| `phases` | array | Overall, monthly and contest scoring phases (12 observed) |
| `game_settings` | object | Squad, transfer and league rules |
| `game_config` | object | Settings, rules and the scoring table |
| `contests` | array | Short contests with their own phase (1 observed; empty on 2026-11-30) |
| `total_players` | number | Number of registered entries |

Source: [bootstrap-static](https://fantasy.premierleague.com/api/bootstrap-static/).

## Position map: element_type

A player's `element_type` is the `id` of an entry in `element_types`. The observed
season had these four:

| id | singular_name | singular_name_short | squad_select | squad_min_play | squad_max_play |
|---|---|---|---|---|---|
| 1 | Goalkeeper | GKP | 2 | 1 | 1 |
| 2 | Defender | DEF | 5 | 3 | 5 |
| 3 | Midfielder | MID | 5 | 2 | 5 |
| 4 | Forward | FWD | 3 | 1 | 3 |

`squad_select` is how many of the position a 15-player squad holds;
`squad_min_play` and `squad_max_play` bound how many can start. Read the map from
the response each season rather than hard-coding it. The scoring table also
carries manager-scoring keys (`mng_goals_scored`, `mng_win` and others), all zero
in the observed season, with no matching position.

| JSON path | Observed type | Use |
|---|---|---|
| `element_types[].id` | number | Position ID used by `elements[].element_type` |
| `element_types[].singular_name` | string | Position name |
| `element_types[].singular_name_short` | string | Three-letter code (GKP, DEF, MID, FWD) |
| `element_types[].plural_name` | string | Plural name |
| `element_types[].squad_select` | number | Players of this position in a squad |
| `element_types[].squad_min_play` | number | Minimum starters |
| `element_types[].squad_max_play` | number | Maximum starters |
| `element_types[].element_count` | number | Players listed in this position |

## Chips

Each chip appears once per window in which it can be played. In 2026/27 every
chip had two windows, one in each half of the season:

| name | chip_type | Windows (start_event to stop_event) |
|---|---|---|
| wildcard | transfer | 2 to 19, 20 to 38 |
| freehit | transfer | 2 to 19, 20 to 38 |
| bboost | team | 1 to 19, 20 to 38 |
| 3xc | team | 1 to 19, 20 to 38 |

The same names appear in `events[].chip_plays[].chip_name`, in an entry's
`history` chips and in a picks response's `active_chip`. FPL does not label them in
the API; the names suggest Wildcard, Free Hit, Bench Boost and Triple Captain.
Chip names and windows can change between seasons.

| JSON path | Observed type | Use |
|---|---|---|
| `chips[].id` | number | Chip window ID |
| `chips[].name` | string | Chip name |
| `chips[].number` | number | Uses allowed in the window |
| `chips[].start_event` | number | First gameweek the chip can be played |
| `chips[].stop_event` | number | Last gameweek the chip can be played |
| `chips[].chip_type` | string | transfer or team |
| `chips[].overrides` | object | Rule and scoring overrides while active |

## Gameweeks: events

FPL calls a gameweek an event. `events[].id` runs from 1 to 38 and is the
`event_id` in every other endpoint. Deadlines are UTC timestamps ending in Z.

| JSON path | Observed type | Use |
|---|---|---|
| `events[].id` | number | Gameweek number |
| `events[].name` | string | Display name |
| `events[].deadline_time` | string | Transfer deadline, ISO 8601 UTC |
| `events[].deadline_time_epoch` | number | Same deadline in Unix seconds |
| `events[].is_previous` | boolean | The gameweek before the current one |
| `events[].is_current` | boolean | The current gameweek |
| `events[].is_next` | boolean | The gameweek after the current one |
| `events[].finished` | boolean | All fixtures played |
| `events[].data_checked` | boolean | Flag; true for finished gameweeks on the observed date |
| `events[].average_entry_score` | number | Mean entry score |
| `events[].highest_score` | number or null | Highest entry score, null before play |
| `events[].most_selected` | number or null | Element ID |
| `events[].most_captained` | number or null | Element ID |
| `events[].top_element` | number or null | Element ID of the top scorer |
| `events[].top_element_info` | object or null | Top scorer's ID and points |
| `events[].chip_plays[].chip_name` | string | Chip name |
| `events[].chip_plays[].num_played` | number | Times played that gameweek |
| `events[].transfers_made` | number | Transfers made |

Exactly one gameweek had `is_current` true on the observed date. Before the season
starts no gameweek is current; the observation script stops in that case.

## Teams

| JSON path | Observed type | Use |
|---|---|---|
| `teams[].id` | number | Season team ID, 1 to 20, used by `elements[].team` and fixtures |
| `teams[].code` | number | Cross-season team code, used by `elements[].team_code` |
| `teams[].pulse_id` | number | A third team ID; see identity-and-ids.md |
| `teams[].name` | string | Club name |
| `teams[].short_name` | string | Three-letter code |
| `teams[].strength_overall_home` | number | FPL strength rating at home |
| `teams[].strength_overall_away` | number | FPL strength rating away |
| `teams[].strength_attack_home` | number | Zero for every team on the observed date |
| `teams[].strength_defence_home` | number | Zero for every team on the observed date |
| `teams[].played` | number | Zero for every team on the observed date |
| `teams[].points` | number | Zero for every team on the observed date |
| `teams[].position` | number | Did not follow results on the observed date |
| `teams[].unavailable` | boolean | Team flag |

`teams[].played`, `win`, `draw`, `loss`, `points` and all four
`strength_attack_*` and `strength_defence_*` fields were zero for every team in
gameweek 14, so they are not a league table. Use fixtures for results.

## Game settings and scoring

| JSON path | Observed type | Use |
|---|---|---|
| `game_settings.squad_squadsize` | number | 15 |
| `game_settings.squad_squadplay` | number | 11 starters |
| `game_settings.squad_team_limit` | number | 3 players from one club |
| `game_settings.squad_total_spend` | number | Budget, 1000, in `now_cost` units |
| `game_settings.ui_currency_multiplier` | number | 10: divide a cost by this to display it |
| `game_settings.timezone` | string | UTC |
| `game_config.scoring` | object | Points per statistic, by position where it differs |
| `game_config.settings.static_content_url` | string | Static content folder, with the season in its path |

`game_config.scoring` holds points per action, for example `goals_scored` and
`clean_sheets` as objects keyed by GKP, DEF, MID and FWD, and `saves` as a single
number. Read it from the response each season; the rules change.

## Statistic names and phases

`element_stats[].name` lists the statistic keys used in player records and the
live endpoint (26 on the observed date, from `minutes` to `expected_goals_conceded`),
with a display `label`. `phases` lists the Overall phase (gameweeks 1 to 38) and
one phase per month, each with `start_event` and `stop_event`. A contest adds a
phase of its own: on 2026-12-09 phase 12 was "Festive Fixtures", gameweeks 16 to
19.

| JSON path | Observed type | Use |
|---|---|---|
| `element_stats[].name` | string | Statistic key |
| `element_stats[].label` | string | Display label |
| `phases[].id` | number | Phase ID |
| `phases[].name` | string | Overall, a month or a contest |
| `phases[].start_event` | number | First gameweek of the phase |
| `phases[].stop_event` | number | Last gameweek of the phase |

## Contests

`contests` was empty on 2026-11-30. On 2026-12-09 it held one contest, "Festive
Fixtures" (`slug` `festive-fixtures`), scored over phase 12 in league 314, the
Overall league. FPL publishes no description of these fields; the uses below are
read from that one record.

| JSON path | Observed type | Use |
|---|---|---|
| `contests[].id` | number | Contest ID |
| `contests[].name` | string | Display name |
| `contests[].slug` | string | URL-style name |
| `contests[].league` | number | League ID the contest is scored in |
| `contests[].phase` | number | `phases[].id` of the contest's gameweeks |
| `contests[].show_from_event` | number | First gameweek the contest is shown (14 observed; the phase starts at 16) |
| `contests[].show_to_event` | number | Last gameweek the contest is shown (20 observed; the phase ends at 19) |
| `contests[].order` | number | Display order |
