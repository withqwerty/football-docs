---
source_url: https://fantasy.premierleague.com/api/fixtures/
archived_url: https://web.archive.org/web/20261115031010/https://fantasy.premierleague.com/api/fixtures/
source_type: curated
upstream_version: null
crawled_at: 2026-12-09
---

# FPL fixtures, gameweeks and live points

Observed on 2026-12-09 (season 2026/27, gameweek 14 current and finished). FPL
publishes no schema; the types are as observed. A path that starts with [] belongs
to a response whose top level is an array.

## How gameweeks relate to fixtures

A gameweek is an event, numbered 1 to 38 (`events[].id` in bootstrap-static). Each
fixture carries the gameweek it counts for in `event`. On the observed date all
380 fixtures had a numeric `event`, with exactly 10 in each gameweek, so there was
no blank or double gameweek yet. A double gameweek would show as one team with
two fixtures in the same `event`; a blank as a team with none. Neither was
observed, and the value of `event` for a fixture without a date was not observed.

The API gives no guarantee that a fixture's `event` stays fixed. Re-read the
fixtures rather than caching the fixture-to-gameweek map for a whole season.

## Fixture list

`GET /api/fixtures/` returns every fixture of the season as an array. Two query
parameters were tested:

- `?event=14` returned only the 10 fixtures of gameweek 14.
- `?future=1` returned only the 240 fixtures not yet finished. Their `stats`
  arrays were empty.

| JSON path | Observed type | Use |
|---|---|---|
| `[].id` | number | Season fixture ID, used by element-summary and the live endpoint |
| `[].code` | number | A second, larger fixture number |
| `[].pulse_id` | number | A third fixture ID; see identity-and-ids.md |
| `[].event` | number | Gameweek the fixture counts for |
| `[].kickoff_time` | string | UTC timestamp |
| `[].provisional_start_time` | boolean | Kick-off time not yet confirmed |
| `[].team_h` | number | Home team, season team ID |
| `[].team_a` | number | Away team, season team ID |
| `[].team_h_score` | number or null | Null until played |
| `[].team_a_score` | number or null | Null until played |
| `[].team_h_difficulty` | number | FPL difficulty rating for the home team (2 to 4 observed) |
| `[].team_a_difficulty` | number | FPL difficulty rating for the away team |
| `[].started` | boolean | Kicked off |
| `[].finished` | boolean | Finished flag (true for the 120 played fixtures) |
| `[].finished_provisional` | boolean | Provisional finished flag (also true for the 120 played fixtures) |
| `[].minutes` | number | 90 for each finished fixture, 0 for unplayed ones |
| `[].stats` | array | Per-statistic lists of players |
| `[].stats[].identifier` | string | Statistic key |
| `[].stats[].h[].element` | number | Home player, element ID |
| `[].stats[].h[].value` | number | Count for that player |
| `[].stats[].a[].element` | number | Away player, element ID |
| `[].stats[].a[].value` | number | Count for that player |

`stats[].identifier` took these values: goals_scored, assists, own_goals,
penalties_saved, penalties_missed, yellow_cards, red_cards, saves, bonus, bps and
defensive_contribution. The live and in-progress state of a fixture was not
sampled.

Sources: [all fixtures](https://fantasy.premierleague.com/api/fixtures/),
[one gameweek](https://fantasy.premierleague.com/api/fixtures/?event=14),
[unfinished fixtures](https://fantasy.premierleague.com/api/fixtures/?future=1).

## Live gameweek points: event live

`GET /api/event/{event_id}/live/` returns one row per player (679 for gameweek 14),
with the gameweek's statistics and the points each one earned.

| JSON path | Observed type | Use |
|---|---|---|
| `elements[].id` | number | Element ID |
| `elements[].stats.minutes` | number | Minutes in the gameweek |
| `elements[].stats.total_points` | number | FPL points in the gameweek |
| `elements[].stats.bonus` | number | Bonus points |
| `elements[].stats.bps` | number | Bonus Points System score |
| `elements[].stats.expected_goals` | string | xG, decimal in a string |
| `elements[].stats.in_dreamteam` | boolean | Dream team flag |
| `elements[].stats.can_auto_sub_out` | boolean | Automatic substitution flag |
| `elements[].stats.can_auto_sub_in` | boolean | Automatic substitution flag |
| `elements[].explain` | array | Points breakdown, one entry per fixture |
| `elements[].explain[].fixture` | number | Fixture ID |
| `elements[].explain[].stats[].identifier` | string | Statistic key |
| `elements[].explain[].stats[].value` | number | Statistic count |
| `elements[].explain[].stats[].points` | number | Points from that statistic |
| `elements[].explain[].stats[].points_modification` | number | Adjustment to those points |
| `elements[].modified` | boolean | Flag; meaning not documented |

In gameweek 14 every player had one `explain` entry, matching their team's one
fixture. Sum `explain[].stats[].points` per fixture to rebuild the breakdown.

Source: [gameweek 14 live](https://fantasy.premierleague.com/api/event/14/live/).

## Points status: event-status

`GET /api/event-status/` reports, for each date in the current gameweek, whether
bonus points are added and how final the points are. Gameweek 14 had two dates
(gameweek 12 had three).

| JSON path | Observed type | Use |
|---|---|---|
| `status[].event` | number | Gameweek |
| `status[].date` | string | Date, YYYY-MM-DD |
| `status[].bonus_added` | boolean | Bonus points included |
| `status[].points` | string | One-letter points state |
| `leagues` | string | League table state (Updated on the observed date) |

Only `points` value r was observed. The `fpl-api` npm package names three values in
its `EventStatusDayPoints` enum: l (LIVE), p (PROVISIONAL) and r (CONFIRMED)
([source](https://github.com/jeppe-smith/fpl-api/blob/39737230cf1dc03c50faff0d48ef5d7e6c650d7c/src/index.ts)).
FPL itself does not document the letters.

Source: [event-status](https://fantasy.premierleague.com/api/event-status/).

## Dream team

`GET /api/dream-team/{event_id}/` returns the gameweek's highest-scoring eleven.

| JSON path | Observed type | Use |
|---|---|---|
| `top_player.id` | number | Element ID of the top scorer |
| `top_player.points` | number | Their points |
| `team[].element` | number | Element ID |
| `team[].points` | number | Points in the gameweek |
| `team[].position` | number | Slot 1 to 11 |

Source: [gameweek 14 dream team](https://fantasy.premierleague.com/api/dream-team/14/).

## Set-piece notes

`GET /api/team/set-piece-notes/` returns notes per team (20 teams, one note each
on the observed date). The path without team/ returned 404.

| JSON path | Observed type | Use |
|---|---|---|
| `last_updated` | string | UTC timestamp |
| `teams[].id` | number | Season team ID |
| `teams[].notes[].info_message` | string | Note text |
| `teams[].notes[].source_link` | string | Link, may be empty |
| `teams[].notes[].external_link` | boolean | Whether the link leaves FPL |

The per-player order is in bootstrap-static: `penalties_order`,
`direct_freekicks_order` and `corners_and_indirect_freekicks_order` (see
players.md).

Source: [set-piece notes](https://fantasy.premierleague.com/api/team/set-piece-notes/).
