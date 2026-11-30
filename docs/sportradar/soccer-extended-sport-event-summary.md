---
source_url: https://developer.sportradar.com/soccer/reference/soccer-extended-sport-event-summary
archived_url: https://web.archive.org/web/20261126074132/https://developer.sportradar.com/soccer/reference/soccer-extended-sport-event-summary
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-11-30T18:16:45.746Z
---
# Sport Event Summary

**Soccer Extended Sport Event Summary** provides real-time match-level statistics for a given match. Including player and team stats, scoring info, and channel availability. Please note that data returned is determined by coverage level.

  ### Update Frequency

  1s Time To Live / Cache

> 📘 Tracking a Single Match
>
> Learn how to use the Sport Event Summary to follow one match's score and statistics in our [Live Match Updates](https://developer.sportradar.com/soccer/docs/soccer-ig-live-match-retrieval) integration scenario.

***

## Data Points

### Match Stats (Team)

> See our [Extended Statistics FAQ](https://developer.sportradar.com/soccer/reference/soccer-extended-faq#extended-statistics) for in-depth definitions of key data points

| Attribute | Parent Element | Type | Description |
| --------- | -------------- | ---- | ----------- |
| `ball_possession` | `competitor` - `statistics` | Integer | Percentage of team ball possession for a match.<br /><br />ex. `43` |
| `cards_given` | `competitor` - `statistics` | Integer | Total cards given to a team in a match |
| `chances_created` | `competitor` - `statistics` | Integer | Total chances created for a team in a match |
| `clearances` | `competitor` - `statistics` | Integer | Total clearances for a team in a match |
| `corner_kicks` | `competitor` - `statistics` | Integer | Total team corner kicks for a match |
| `crosses_successful` | `competitor` - `statistics` | Integer | Total successful crosses for a team in a match |
| `crosses_total` | `competitor` - `statistics` | Integer | Total crosses for a team in a match |
| `crosses_unsuccessful` | `competitor` - `statistics` | Integer | Total unsuccessful crosses for a team in a match |
| `defensive_blocks` | `competitor` - `statistics` | Integer | Total team defensive blocks for a match |
| `diving_saves` | `competitor` - `statistics` | Integer | Total team diving saves for a match |
| `fouls` | `competitor` - `statistics` | Integer | Total number of fouls awarded against a team (including those which draw cards) |
| `free_kicks` | `competitor` - `statistics` | Integer | Team free kicks for a match. In accordance with the rules, a free kick stat counted for the team who executes a free kick. Direct or indirect free kicks are all counted as free kicks. |
| `goal_kicks` | `competitor` - `statistics` | Integer | Team goal kicks for a match. Total number of kicks awarded to the team as a result of the ball traveling out of bounds over the goal line of the defending team. |
| `injuries` | `competitor` - `statistics` | Integer | Total team injuries for a match |
| `interceptions` | `competitor` - `statistics` | Integer | Total team interceptions for a match |
| `long_passes_successful` | `competitor` - `statistics` | Integer | Total successful long passes for a team in a match |
| `long_passes_total` | `competitor` - `statistics` | Integer | Total long passes for a team in a match |
| `long_passes_unsuccessful` | `competitor` - `statistics` | Integer | Total unsuccessful long passes for a team in a match |
| `offsides` | `competitor` - `statistics` | Integer | Total team offside infringements for a match |
| `own_goals` | `competitor` - `statistics` | Integer | Total team own goals for a match |
| `passes_successful` | `competitor` - `statistics` | Integer | Total successful passes for a team in a match |
| `passes_total` | `competitor` - `statistics` | Integer | Total passes for a team in a match |
| `passes_unsuccessful` | `competitor` - `statistics` | Integer | Total unsuccessful passes for a team in a match |
| `penalties_missed` | `competitor` - `statistics` | Integer | Total team penalty shots missed for a match |
| `red_cards` | `competitor` - `statistics` | Integer | Total team red cards for a match |
| `shots_blocked` | `competitor` - `statistics` | Integer | Total team shots blocked for a match |
| `shots_off_target` | `competitor` - `statistics` | Integer | Total team off-target shots for a match |
| `shots_on_target` | `competitor` - `statistics` | Integer | Total team on-target shots for a match |
| `shots_saved` | `competitor` - `statistics` | Integer | Total number of goal keeper saves attributed to a team for a match |
| `shots_total` | `competitor` - `statistics` | Integer | Total number of shots attributed to a team for a match |
| `substitutions` | `competitor` - `statistics` | Integer | Total number player substitutions in a match |
| `tackles_successful` | `competitor` - `statistics` | Integer | Total successful tackles for a team in a match |
| `tackles_total` | `competitor` - `statistics` | Integer | Total tackles for a team in a match |
| `tackles_unsuccessful` | `competitor` - `statistics` | Integer | Total unsuccessful tackles for a team in a match |
| `throw_ins` | `competitor` - `statistics` | Integer | Total number of throw-in events for a team during a match |
| `was_fouled` | `competitor` - `statistics` | Integer | Number of fouls against a team in a match |
| `yellow_cards` | `competitor` - `statistics` | Integer | Total team yellow cards for a match |
| `yellow_red_cards` | `competitor` - `statistics` | Integer | Total team red cards for a match which resulted from two yellow cards |

Also returns these data points, documented on the page named in brackets: Category & Sport (`soccer-extended-competitor-schedules`), Competition (`soccer-extended-competitor-schedules`), Group (`soccer-extended-competitor-schedules`), Round (`soccer-extended-competitor-schedules`), Season (`soccer-extended-competitor-schedules`), Stage (`soccer-extended-competitor-schedules`), Competitor (`soccer-extended-competitor-schedules`), Player (`soccer-extended-competitor-summaries`), Sport Event (`soccer-extended-competitor-schedules`), Sport Event - Channel (`soccer-extended-competitor-schedules`), Sport Event - Referee (`soccer-extended-competitor-schedules`), Sport Event - Coverage Properties (`soccer-extended-competitor-summaries`), Sport Event Situation (`soccer-extended-competitor-schedules`), Sport Event Status (`soccer-extended-competitor-schedules`), Ball Location (`soccer-extended-competitor-schedules`), Match Stats (Player) (`soccer-extended-competitor-summaries`), Venue (`soccer-extended-competitor-schedules`).
