---
source_type: curated
source_url: https://www.statsperform.com/opta-event-definitions/
upstream_version: null
crawled_at: 2026-12-09
---

# Opta event definitions (collection rules)

Stats Perform publishes the rules that Opta analysts use when they log events:
[Opta Event Definitions](https://www.statsperform.com/opta-event-definitions/).
The same rules apply in every data collection centre, so a count from one league
is comparable with a count from another. Opta Analyst publishes a similar list,
[Opta Football Stats Definitions](https://theanalyst.com/articles/opta-football-stats-definitions)
(dated 23 July 2024), which also defines derived metrics such as PPDA,
progressive passes, carries, high turnovers and build-up attacks. The metric
cards quote that page.

This page summarises the collection rules that change how you count or join
events. For the numeric `typeId` values see `event-types.md`; for qualifier IDs
see `qualifiers.md`. Both pages were read in a browser on 2026-12-09: scripts
get "Access Denied" from statsperform.com and a bot check from theanalyst.com.

## Shots

| Rule | What Opta does |
|---|---|
| Shot on target | Includes goals, shots saved by the goalkeeper, and shots blocked by a last-line defender (a clearance off the line). |
| Shot off target | Misses the target with no player contact that took it off target. A shot that hits the frame and does not go in is off target. |
| Blocked shot | An attempt blocked by an outfield player with other defenders or the goalkeeper behind them. Includes a shot blocked by the shooter's own teammate. A blocked shot is never also a shot off target. |
| Shot location | The position of the ball when the shot is taken. An event on a line counts as inside that area: a shot on the 18-yard line is inside the box. |
| Body part | Four values: Right Foot, Left Foot, Head, Other. "Foot" includes any contact with the leg. Opta Analyst adds that Other is between hip and shoulders. |
| Big chance | A chance a player should reasonably be expected to score (usually one-on-one or very close range, clear path, low to moderate pressure). Penalties are always big chances. |
| Chance missed | A big chance with no shot at all, for example an air shot, or a player who chooses not to shoot. |
| Hit woodwork | Counted once per attempt, even if the ball hits the frame more than once. Attacking team only. |

The two pages give different ratios. Stats Perform's chance conversion is goals
divided by shots, excluding blocked attempts and own goals. Opta Analyst's shot
conversion is total goals divided by total shots attempted. Both define shooting
accuracy as shots on target divided by all shots, excluding blocked shots and own
goals.

### Pattern of play

Each attempt gets exactly one of seven values: Regular, Set piece, Throw in,
Direct free kick, Corner (with Direct corner for a goal scored straight from the
corner), Fast break, Penalty. A set play continues until the phase of play breaks
down into open play: a corner that is cleared and put straight back into the box
is still a set play, because the defence is still set for it. A follow-up shot
after a penalty is Set piece, not Penalty. A passed penalty is Penalty.

## Assists and chances

| Rule | What Opta does |
|---|---|
| Goal assist | The final touch from a teammate before the goal. A deflected assist still counts if the ball was going to the scorer. No assist for an own goal, a direct free-kick goal, a direct corner goal or a penalty (unless the taker passes it). |
| Fantasy assist | Credit for goal contributions outside the strict assist rule. Stats Perform lists eight types: pass lost (a single defensive touch that is not a pass), handball, blocked shot or miss, attempt saved, post, free kick won, own goal, penalty won. |
| Full or fantasy | A pass that reaches the intended target, or a slight deflection that does not change its path, is a full assist. A deflection that changes the situation makes it a fantasy assist (pass lost). |
| Second assist | The pass or cross that sets up the assist, for example a corner to a player who then assists. |
| Key pass | The final pass before a shot that does not score. |
| Chances created | Assists plus key passes. |

## Passes

- A pass is an attempted delivery to a teammate with any legal body part. It
  includes open-play passes, goal kicks, corners and free kicks played as a pass.
  **Crosses, keeper throws and throw-ins are not passes.**
- A completed (accurate) pass reaches a teammate directly, with no touch from an
  opponent.
- Pass completion is successful passes divided by attempted passes, for whichever
  set of passes you select. It usually excludes crosses; crossing success is
  counted separately.
- A cross is a ball from a wide position to a teammate in a central area near the
  goal, with some lateral movement from wide to central.
- Each pass has start and end x/y coordinates, so you can filter by zone, length
  and direction. Pass qualifiers include chipped, headed, launch, flick-on,
  pull-back, lay-off, through ball and tap pass. A tap pass cannot have an
  unsuccessful outcome.

## Defending and duels

| Rule | What Opta does |
|---|---|
| Tackle | A legal, ground-level challenge that takes the ball from a player in controlled possession. Won if the tackler's team keeps the ball or the ball goes safely out of play; lost if the ball goes to the opponent. Both are tackles. |
| Tackle or blocked pass | If the pass was already cleanly played and on its path, the event is a blocked pass (and an incomplete pass). If the defender moved into the ball or the player to take possession, it is a tackle. |
| Interception | The player reads a pass and moves into its line. |
| Blocked pass | Any attempt to cut out a pass, with less reading of the pass than an interception. |
| Block | An outfield player blocks a shot. No block if the shot was going wide. |
| Clearance | Gets the ball away from danger with no target recipient. |
| Ball recovery | Possession changes team in open play; the first player with full control gets it. |
| Duel | A 50-50 contest. Every duel won has a matching duel lost. Pairs: aerial won/lost; take-on/challenge lost; tackle/unsuccessful take-on or dispossessed; smother/unsuccessful take-on; foul won/foul conceded. In an aerial contest with more than two players, the player nearest the winner gets the aerial lost. |
| Take-on | An attempt to beat an opponent with the ball. Opta Analyst notes that total dribbles excludes take-ons with the "defensive 1-vs-1" qualifier; those are always unsuccessful. |

## Fouls, cards and set pieces

- A foul conceded needs a free kick or penalty. Offsides are not fouls. If the
  referee plays advantage, Opta logs no foul, but logs the card if one is given.
- No foul won is logged for handball, dive, back pass, illegal restart, dissent,
  goalkeeper six-second violation or obstruction.
- Offside goes to the most active player in an offside position. Offside provoked
  goes to the deepest defender.
- Out means a goal kick or throw-in; corners are separate. Corner won/lost and
  corner taken use different rules, so their totals can differ.
- Cards are checked against the referee's report where possible.
- Disciplinary points: 1 per foul conceded, 3 per yellow, 6 per red; referee
  tables also add 3 per penalty awarded.

## Goalkeepers

- A save is against an intentional attempt by an opponent. It also counts against
  an accidental or misplaced effort on target by the keeper's own teammate, unless
  the keeper only collects the ball routinely. If a teammate's action after the keeper's
  touch is what stops the goal, the teammate gets a block, not the keeper a save.
  If the ball goes behind, the officials must give a corner for it to be a save.
- Save attributes: body part (Hands, Feet, Body, Fist), type (Caught, Collected,
  Parried Safe, Parried Danger, Fumble, Fingertip) and movement (Diving, Standing,
  Sliding, Reaching, Stooping).
- When the referee misses a goalkeeper's touch, Opta follows the referee's
  decision: a shot off target and a goal kick, not a save and a corner.
- High balls: catch, punch (clenched fist, to clear), drop, cross not claimed.
  Catch success is (catches + punches) divided by all high balls the keeper came for.
- Keeper sweeper: the keeper rushes out to at least the edge of the area, under
  some pressure, to cut out a pass or close down a forward.

## Sequences and possessions

A sequence is a passage of play by one team, ended by a defensive action, a
stoppage or a shot. A possession is one or more sequences in a row by the same
team, ended when the opponent gains control. Sequence measures: time, passes,
progress (metres towards the opponent's goal line), length, speed (length /
time), direct speed (progress / time), width, absolute width, and player
involvement (at least one touch in the sequence).

## Match events and VAR

- Start delay and end delay mark stoppages, for example injuries or a VAR review.
- Events that VAR overturns are deleted or amended, including events after an
  infringement in the build-up to a disallowed goal. A card can stay.
- Simultaneous substitutions are paired by, in order of priority: the fourth
  official's board, the physical swap between players, broadcast graphics, then
  the expected positional change.

## xG and xA

Stats Perform's page describes xG by its inputs (assist type, shot angle and
distance, header or not, big chance) and xA as the chance that a completed pass
becomes an assist (type of pass, end point, length). Opta Analyst's page
describes xG as the probability of scoring, trained on nearly one million shots,
on a scale of 0 to 1. See the `xg` and `xa` metric cards for the full Opta
definitions and how they differ from other providers.
