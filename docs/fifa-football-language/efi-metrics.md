---
source_url: https://www.fifatrainingcentre.com/media/native/tournaments/womens-world-cup/2023/FIFA%20Enhanced%20Football%20Intelligence%20%28EFI%29%20Explainations_EN%20v1.1.pdf
archived_url: https://web.archive.org/web/20261130235206/https://www.fifatrainingcentre.com/media/native/tournaments/womens-world-cup/2023/FIFA%20Enhanced%20Football%20Intelligence%20(EFI)%20Explainations_EN%20v1.1.pdf
source_type: curated
upstream_version: Enhanced Football Intelligence Explanation Document v1.1, 11 Jul 2023
crawled_at: 2026-11-30
---

# FIFA Enhanced Football Intelligence (EFI) metrics

FIFA publishes a set of match metrics it calls **Enhanced Football Intelligence (EFI)**. They were first shown at the 2022 FIFA World Cup and were used again at the 2023 FIFA Women's World Cup. This page summarises FIFA's own explanation of each metric and, only where FIFA's text says so, which Football Language terms or data the metric uses. It does not map EFI metrics to other providers' event types. Read on 2026-11-30.

Sources:

- [EFI Explanation Document v1.1](https://www.fifatrainingcentre.com/media/native/tournaments/womens-world-cup/2023/FIFA%20Enhanced%20Football%20Intelligence%20%28EFI%29%20Explainations_EN%20v1.1.pdf) (PDF, dated 11 Jul 2023, 20 pages). This page follows it.
- [EFI Explanation Document](https://www.fifatrainingcentre.com/media/native/world-cup-2022/Enhanced%20Football%20Intelligence%20EN.pdf) (PDF, v1.0, dated 11 Oct 2022, for the 2022 World Cup). The earlier version.
- FIFA Training Centre metric pages for the 2023 Women's World Cup, for example [Line breaks](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/line-breaks.php).

FIFA describes how each metric works but does not publish code, thresholds or model parameters. Where the document names tracking data or an algorithm, the exact method is not documented.

## Metrics and the data FIFA says they use

| EFI metric | What it measures (paraphrased) | Football Language terms or data FIFA names | FIFA page |
|---|---|---|---|
| Possession control | Share and total time of the match in each possession state: team A, team B, in contest, out of play. | The **in contest** state; calculated from the sequence of player events. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/efi-metric--possession-control.php) |
| Phases of play | Share of ball-in-play time each team spends in each in-possession and out-of-possession phase (list below). | Tracking data: player and ball positions, distances, speeds and directions, classified frame by frame. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/phases-of-play.php) |
| Ball recovery time | Time from a team's last ball-control event in one possession to its first in the next. | Possession sequences; the gap can include opposition possession and in-contest time. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/ball-recovery-time.php) |
| Line breaks | How many and which opposition units a pass, cross or ball progression bypasses, attempted and completed. | **Line break** values: total units, deepest unit broken, number of units broken, direction (through, around, over), and inside or outside the **team shape**. Units are groups of players with similar roles at the moment of the action. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/line-breaks.php) |
| Receptions behind midfield and defensive lines | How often a team receives behind the opposition midfield or defensive line, inside or outside the team shape. | **Receiving location** relative to opposition units and **team shape**. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/receptions-behind-midfield-and-defensive-lines.php) |
| Defensive line height and team length | Average height of the deepest line from its own goal, and the distance between deepest and highest outfield players. | Tracking data; outfield players grouped into defenders, midfielders and strikers; split by in or out of possession and by the third the ball is in. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/defensive-line-height-and-team-length.php) |
| Team shape | The shapes a team actually takes in and out of possession over a match. | Tracking data; each player gets a functional role from their position relative to team-mates, then roles are grouped. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/team-shape.php) |
| Final third entries | Number and location of entries into the final third, in five vertical channels. | Successful distribution or carry into the final third; channels: left, left inside, central, right inside, right. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/final-third-entries.php) |
| Forced turnovers | Times a team wins the ball because of its pressure. | A **pressure** on the ball followed by the pressing team gaining possession on the next touch, through a misplaced or intercepted pass, a tackle or a lost carry. Several players can share one turnover; it counts once for the team. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/forced-turnovers.php) |
| Pressure on the ball | How much defensive pressure a ball carrier is under, rated moderate or heavy. | Defenders' distance to the ball, angle to the carrier (pressure from in front scores higher than from behind) and proximity. Pressures at one moment are added up. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/pressure-on-the-ball.php) |
| Expected goals (xG) | Probability, from 0 to 1, that an attempt is scored. | A statistical model on historical shots. Factors FIFA names: distance, angle, players blocking the goal mouth, pressure on the shooter, body part, goalkeeper position. No finishing-skill or goalkeeper-skill variables. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/expected-goals.php) |
| Attempt creation | The events that directly lead to each attempt at goal, for example passes and crosses. | Deterministic rules that go back through the possession sequence; creating events include set plays (corners, free kicks) and distributions (crosses, passes, ball progressions). | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/attempt-creation.php) |
| Player involvement | Each player's share of their team's involvements. | Involvements are **receptions** plus **distribution** actions (passes, crosses, ball progressions) with the ball in play, divided by the team total. | [FIFA](https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/efi-metrics/player-involvement.php) |

The v1.0 document (11 Oct 2022) has eleven metrics. The 2023 v1.1 document adds Attempt creation and Player involvement.

## Phases of play

The v1.1 document lists 20 phases. FIFA's Football Language overview article (24 Nov 2022) also says phases are automated from player tracking data, using how many players are in given areas and how fast they move.

| Group | Phases listed in v1.1 |
|---|---|
| Out of possession (9) | High press, High block, Mid press, Mid-block, Low press, Low block, Counter-press, Recovery, Defensive transition |
| In possession (7) | Build up opposed, Build up unopposed, Progression, Long ball, Final third, Counter-attack, Attacking transition |
| Set play (4) | Corner, Free kick, Throw-in, Penalty |

The document describes only the phases it says are shown live on TV:

| Phase | Short description (paraphrased) |
|---|---|
| Build up | How a team starts an attack, mostly short passes, to move the ball up through the thirds. *Opposed* means the opponent engages with pressure or defensive actions; *unopposed* means little pressure. |
| Progression | Moving the ball into the final third, usually by line-breaking vertical passes or a ball progression. |
| Final third | In possession in the attacking third, aiming to finish the attack. |
| Counter-attack | Attacking quickly and directly straight after winning the ball. |
| High press | Engaging the opponent high up the pitch with aggressive pressure, often during their build-up. |
| Mid-block | An organised, compact shape in the middle third. |
| Low block | An organised, compact shape in the defensive third. |
| Counter-press | Pressing aggressively straight after losing the ball, anywhere on the pitch. |
| Recovery | Running back towards the team's own goal after losing the ball. |

The document gives no description or thresholds for High block, Mid press, Low press, Long ball, Attacking transition or Defensive transition.

## Aggregation and normalisation terms

FIFA's [Data analysis definitions](https://www.fifatrainingcentre.com/en/resources-tools/football-language/data-analysis-definitions.php) page (29 Jul 2024) defines the summary statistics used in its analysis. The normalisations that depend on possession are:

| Term | Short definition (paraphrased) |
|---|---|
| Per match | Team value divided by matches played. |
| Per 90 minutes | Value scaled to a 90-minute match, so extra time and playing time are taken into account. |
| Per 60 minutes ball in play time | Value scaled to 60 minutes of ball-in-play time, which FIFA gives as about what a 90-minute match has. |
| Per 30 minutes in / out of possession | Value scaled to 30 minutes of the team's in-possession or out-of-possession time (half of about 60 minutes in play). |
| Completion rate | Successful actions as a percentage of attempts. |
| Proportion | One category's count as a share of all instances, for example lofted passes out of all passes. |
| Percent / proportion of time | Share of a match or period spent in a phase of play or possession state (in possession, out of possession, in contest). |

The page also defines total, ranking, mean, difference from the mean, median, percentile and standard deviation in their usual statistical sense.
