---
source_url: https://fantasy.premierleague.com/api/element-summary/1/
archived_url: https://web.archive.org/web/20261130235412/https://fantasy.premierleague.com/api/element-summary/1/
source_type: curated
upstream_version: null
crawled_at: 2026-12-09
---

# FPL players: elements, availability status and element-summary

Observed on 2026-12-09 (season 2026/27, gameweek 14 current). FPL calls a player
an element. The [] notation means an array element. FPL publishes no schema; the
types are as observed.

## Player records in bootstrap-static

`GET /api/bootstrap-static/` lists every player of the season in `elements` (679
on the observed date). The record has more than 100 fields; these are the ones
most integrations need.

| JSON path | Observed type | Use |
|---|---|---|
| `elements[].id` | number | Season element ID, the `element_id` in other endpoints |
| `elements[].code` | number | Cross-season player code; see identity-and-ids.md |
| `elements[].opta_code` | string | The letter p followed by `code` |
| `elements[].element_type` | number | Position: 1 GKP, 2 DEF, 3 MID, 4 FWD (see bootstrap-static.md) |
| `elements[].team` | number | Season team ID (`teams[].id`) |
| `elements[].team_code` | number | Cross-season team code (`teams[].code`) |
| `elements[].first_name` | string | Given name |
| `elements[].second_name` | string | Family name |
| `elements[].web_name` | string | Short display name |
| `elements[].known_name` | string | Preferred name; empty for most players |
| `elements[].photo` | string | Image file name, `code` plus .jpg |
| `elements[].has_temporary_code` | boolean | The code is temporary; the web app then shows a placeholder photo |
| `elements[].now_cost` | number | Price in tenths of the display unit |
| `elements[].status` | string | Availability letter; see the next section |
| `elements[].chance_of_playing_next_round` | number or null | Percentage, or null |
| `elements[].chance_of_playing_this_round` | number or null | Percentage, or null |
| `elements[].news` | string | Availability note, empty when there is none |
| `elements[].news_added` | string or null | Timestamp of the note |
| `elements[].can_select` | boolean | Can be picked in a squad |
| `elements[].removed` | boolean | Flag; false for every player on the observed date |
| `elements[].total_points` | number | Season points |
| `elements[].event_points` | number | Points in the current gameweek |
| `elements[].minutes` | number | Season minutes |
| `elements[].form` | string | Decimal in a string |
| `elements[].points_per_game` | string | Decimal in a string |
| `elements[].selected_by_percent` | string | Decimal in a string |
| `elements[].ep_this` | string | FPL expected points, current gameweek |
| `elements[].ep_next` | string | FPL expected points, next gameweek |
| `elements[].expected_goals` | string | Season xG, decimal in a string |
| `elements[].expected_assists` | string | Season xA, decimal in a string |
| `elements[].expected_goals_per_90` | number | Already a number |
| `elements[].ict_index` | string | FPL ICT index, decimal in a string |
| `elements[].bps` | number | Bonus Points System score |
| `elements[].defensive_contribution` | number | Season defensive contribution count |
| `elements[].penalties_order` | number or null | Penalty taker order, or null |
| `elements[].direct_freekicks_order` | number or null | Direct free-kick order, or null |
| `elements[].corners_and_indirect_freekicks_order` | number or null | Corner taker order, or null |
| `elements[].transfers_in_event` | number | Transfers in this gameweek |
| `elements[].cost_change_start` | number | Price change since the season started |
| `elements[].birth_date` | string or null | Date of birth, or null |
| `elements[].team_join_date` | string or null | Date the player joined the club, or null |

Statistic totals such as `goals_scored`, `assists`, `clean_sheets`, `saves`,
`yellow_cards`, `starts`, `tackles` and `recoveries` are numbers. Note the mix:
`expected_goals` is a string but `expected_goals_per_90` is a number. FPL does not
document the models behind `ep_this`, `ep_next` or the expected-goals fields.

Source: [bootstrap-static](https://fantasy.premierleague.com/api/bootstrap-static/).

## Player availability status codes

`elements[].status` held one of five letters on the observed date. FPL does not
publish what they mean. The table gives what the response showed for each:

| status | Players | chance_of_playing_next_round | news | can_select |
|---|---|---|---|---|
| a | 479 | null or 100 | always empty | true |
| d | 22 | 25, 50 or 75 | always set | true |
| i | 66 | 0 | always set | true |
| s | 6 | 0 | always set | true |
| u | 106 | 0 | always set | false |

On 2026-11-30 one player also had status `n`, with `chance_of_playing_next_round`
0, news set and `can_select` true. No player had it on 2026-12-09, so the letter is
still possible even when the table does not list it.

The same six letters make up the `ElementStatus` type of the `fpl-api` npm package
([source](https://github.com/jeppe-smith/fpl-api/blob/39737230cf1dc03c50faff0d48ef5d7e6c650d7c/src/index.ts)),
which does not define them either. A community OpenAPI description
([mcclowes/fpl-oas](https://github.com/mcclowes/fpl-oas/blob/4781b1bb320bd48d5a69e56e86b128d4d1280f1d/types/Player.omg.md))
reads them as a available, d doubtful, i injured, n not available, s suspended and
u unavailable. That reading is a community one, not FPL's.

What FPL's own web app does (its JavaScript bundle, read 2026-11-30): its
automatic squad picker takes only status a players, and its player list hides
status u players unless the viewer asks for unavailable players.

Use `chance_of_playing_next_round` for the percentage, and treat null as "no
estimate", not as 0 or 100.

## element-summary: one player's fixtures and history

`GET /api/element-summary/{element_id}/` returns three arrays for one player.
`fixtures` holds the player's remaining fixtures (24 in the sample), `history` one
row per played fixture this season (14 in the sample), and `history_past` one row
per earlier FPL season.

| JSON path | Observed type | Use |
|---|---|---|
| `fixtures[].id` | number | Fixture ID (as in /api/fixtures/) |
| `fixtures[].event` | number | Gameweek |
| `fixtures[].is_home` | boolean | Player's team at home |
| `fixtures[].difficulty` | number | FPL fixture difficulty rating |
| `fixtures[].kickoff_time` | string | UTC timestamp |
| `history[].element` | number | Element ID |
| `history[].fixture` | number | Fixture ID |
| `history[].round` | number | Gameweek of the fixture |
| `history[].opponent_team` | number | Season team ID |
| `history[].was_home` | boolean | Home or away |
| `history[].minutes` | number | Minutes played |
| `history[].total_points` | number | FPL points |
| `history[].bps` | number | Bonus Points System score |
| `history[].expected_goals` | string | xG, decimal in a string |
| `history[].value` | number | Price at the time, in `now_cost` units |
| `history[].selected` | number | Entries that held the player |
| `history[].transfers_balance` | number | Transfers in minus out |
| `history[].modified` | boolean | Flag; false in the sample, meaning not documented |
| `history_past[].season_name` | string | Season label, for example 2025/26 |
| `history_past[].element_code` | number | Equals the player's `code` |
| `history_past[].start_cost` | number | Price at season start |
| `history_past[].end_cost` | number | Price at season end |
| `history_past[].total_points` | number | Season points |
| `history_past[].minutes` | number | Season minutes |

In the sample every `history_past[].element_code` equalled the player's `code`
across five seasons, which is why `code`, not `id`, links a player across seasons.
No double gameweek was observed, so the shape of `history` in one is not
verified here.

Source: [element-summary](https://fantasy.premierleague.com/api/element-summary/1/).
