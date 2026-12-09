---
source_type: curated
source_url: https://support.hudl.com/s/article/data-specifications
archived_url: https://web.archive.org/web/20261130174448/https://support.hudl.com/s/article/data-specifications?language=en_US
upstream_version: null
crawled_at: null
---

# StatsBomb IQ Metrics Glossary

Definitions of the derived metrics that recur across the StatsBomb commercial
stats endpoints (`player-match-stats`, `player-season-stats`,
`team-match-stats`, `team-season-stats`) and, for OBV/xG, the Events feed.
These concepts are referenced by many column names — read this alongside the
per-endpoint catalogues.

These metrics are commercial-only unless noted. OBV and the xG-decomposition
fields also appear on individual events; everything else is delivered
pre-aggregated by the stats endpoints.

## On-Ball Value (OBV)

OBV models the change in the likelihood of scoring/conceding caused by an event,
expressed in expected-goal-difference units.

On an **event** (Events v11) it appears decomposed as:
- `obv_for_after` / `obv_for_before` — probability of scoring within the
  possession chain after / before the event.
- `obv_for_net` — net change in scoring likelihood from the event.
- `obv_against_after` / `obv_against_before` / `obv_against_net` — same for the
  likelihood of conceding in the next possession chain.
- `obv_total_net` — net change in expected goal difference (scoring change minus
  conceding change) over the next two possession chains.

OBV is only populated where the sequence of play is not interrupted by off-ball
events. Event types eligible for OBV: Carry, Ground/High/Low Pass, Dribble,
Shot, Goalkeeper Collection, Block, Tackle, Interception, Clearance, Goalkeeper
Sweep, Goalkeeper Save, Foul Committed, Goalkeeper Concede.

In the **stats** endpoints OBV is aggregated and split by action family:
`*_obv` (total), `*_obv_pass`, `*_obv_shot`, `*_obv_defensive_action`,
`*_obv_dribble_carry`, `*_obv_gk`. Team stats add `*_obv_*_conceded` (opponent
OBV). Season uses `_90` / `_pg` suffixes.

## xGChain and xGBuildup

Both attribute the xG of a possession's final shot to **every player involved in
that possession**, not just the shooter/assister.

- **xGChain** — credits all players who touched the ball during a possession
  that ended in a shot, with the shot's xG.
- **xGBuildup** — the same, but **excludes** the shooter and the assisting
  (key) pass, isolating contribution to build-up play prior to the chance.

Variants across the stats endpoints: `xgchain` / `xgbuildup`, `op_*` (open play
only), `*_per_possession`, and `_90` / `_pg` season forms.

## xG, npxG, xA and combined measures

- `np_xg` — non-penalty expected goals (xG excluding penalty shots).
- `np_xg_per_shot` — shot-quality proxy: average npxG per shot taken.
- `xa` / `op_xa` / `sp_xa` — expected assists: the xG of the shot a player's
  pass set up (all / open play / set piece).
- `npxgxa` (season) — non-penalty xG + xA combined goal contribution.
- `over_under_performance` (season) — actual goal contribution minus expected
  (xG+xA): finishing/creation over- or under-performance.
- `conversion_ratio` / `penalty_conversion_ratio` — % of (non-penalty / penalty)
  shots converted to goals.

## Post-Shot xG (PSxG) and goalkeeping value

PSxG models goal probability **after** the shot is struck, using placement and
velocity — only defined for on-target, unblocked shots. Used to value
goalkeeping.

- `np_psxg` — non-penalty PSxG earned from a player's on-target shots.
- `npot_psxg_faced` / `np_psxg_faced_90` — non-penalty on-target PSxG faced by a
  goalkeeper.
- `gsaa` (Goals Saved Above Average) — goals the keeper saved/conceded versus
  expectation (PSxG faced minus goals conceded). `gsaa_ratio` expresses it as a
  share of shots faced. `xs_ratio` (season) — expected save % given PSxG faced.
- `save_ratio` — % of on-target shots saved.
- `gk_positioning_error` / `np_optimal_gk_dlength` — average distance of the
  keeper from the modelled optimal position for facing a shot.
- `da_aggressive_distance` — average distance from goal at which the keeper
  performs defensive actions (sweeping tendency).
- `ccaa` / `clcaa` — Claimable Collection Attempts over Average: how often the
  keeper attempts to claim a claimable pass vs the average keeper.
- `claim_success` — % of claim attempts that succeed.
- `goals_conceded` (player-match) — goals conceded by the keeper, excluding
  penalties and own goals.

The Events v11 shot object decomposes shot xG into: `statsbomb_xg` (chance
quality — pre-strike situation including GK/defender positions),
`shot_execution_xg` (incorporates placement & velocity),
`shot_execution_xg_uplift` (`shot_execution_xg − statsbomb_xg`; can be
negative), `gk_save_difficulty_xg` (renamed from `statsbomb_xg2`; difficulty for
the keeper given placement/velocity/position), `gk_positioning_xg_suppression`
and `gk_shot_stopping_xg_suppression` (threat suppressed by keeper positioning /
shot-stopping). See `xg-model.md`.

## PPDA — Passes Per Defensive Action

`ppda` (team stats) — how many passes a team allows the opponent before making a
defensive action (tackle, interception, foul). Lower = more intense pressing.
StatsBomb defines it in attacking areas: from 40% of pitch length away from the
pressing team's own goal and forward. `defensive_distance_ppda` is the average
distance from a team's own goal at which it makes those defensive actions.

## Pressing and counterpressing

- `pressures` — times a player/team pressures an opponent in possession.
- `counterpressures` — pressures within 5 seconds of the team losing the ball
  (an open-play turnover).
- `pressure_regains` / `counterpressure_regains` /
  `defensive_action_regains` — ball won back within 5 seconds of a pressure /
  counterpressure / any defensive action.
- `pressured_action_fails` — times the player failed to win the ball back within
  5 seconds of pressuring an opponent (Player Match Stats v8.0.0 wording).
  `counterpressured_action_fails` — counterpressures attempted that failed.
- `aggressive_actions` — tackles, pressures and fouls within 2 seconds of an
  opposition ball receipt. `aggression` — the proportion of an opponent's pass
  receipts so contested.
- `fhalf_*` — restricted to the opposition (final) half of the pitch;
  `fhalf_*_ratio` expresses it as a share of the player's/team's total.
- `defensive_distance` — average distance from a team's own goal at which it
  makes defensive actions (higher = higher defensive line / more proactive).

## Possession-adjusted defensive metrics (padj_*)

`padj_clearances`, `padj_interceptions`, `padj_pressures`, `padj_tackles`,
`padj_tackles_and_interceptions` (season, per-90) — raw counts adjusted
proportionally to the team's possession volume, so low-possession teams' high
raw defensive counts are normalised for fair cross-team comparison.

## Progression and territory

- `deep_progressions` — passes, dribbles and carries into the opposition final
  third.
- `deep_completions` — successful passes within ~20 m of the opposition goal.
- `passes_into_box` / `op_passes_into_box` — successful passes into the box from
  outside it (all / open play).
- `passes_inside_box` — passes completed both starting and ending in the box.
- `directness` (team) — distance gained towards goal during a shot-ending
  possession divided by total distance travelled in the build-up (1.0 = perfectly
  direct). Not the same as the newer `possession_directness` (see Phases of
  Play below), which covers every open-play possession, not only shot-ending
  ones.
- `pace_towards_goal` (team) — average build-up speed (m/s) from start of
  possession to shot, for shot-ending possessions.
- `pass_length` family — `s_pass_length` (avg completed), `p_pass_length` /
  `ps_pass_length` (under pressure), `pass_length_ratio` (completed length ÷
  attempted length), `pressured_change_in_pass_length`.
- Pass-direction proportions (season) — `forward_pass_proportion`,
  `backward_pass_proportion`, `sideways_pass_proportion` (and `op_f3_*`
  variants). Direction is defined by radian arcs of the pass-angle circle:
  forwards = 11π/6→π/6, backwards = 5π/6→7π/6, sideways = the two remaining
  arcs, where angle 0 = no change in y (towards the opponent goal line).

## Line-Breaking Passes (LBP) — requires 360 data

A pass is line-breaking when it crosses a defensive line (a row of sufficiently
close defenders) and makes enough progression toward the centre of the goal.
360 data also carries this as a per-event `line_breaking_pass` boolean. The
stats endpoints expose a large LBP suite:

- `lbp` / `lbp_completed` / `lbp_ratio` — attempted / completed / success %.
- `fhalf_*` and `f3_*` — restricted to opposition half / final third.
- `obv_lbp` — pass-OBV from line-breaking passes.
- `lbp_received` — line-breaking passes received.
- `lbp_to_space_{2,5,10}` — completed LBPs whose recipient had >2/5/10 m of
  space; `*_received` variants; `average_lbp_to_space_distance` /
  `*_received_distance` — average space of the recipient.

These (and the `ball_receipts_in_space_{2,5,10}`,
`average_space_received_in`, `*_passes_360`, `*_ball_receipts_360`,
`360_minutes`) metrics are derived from 360 data and only populated for matches
that have it. **Per-90 conversion for 360-derived player-season metrics uses
`player_season_360_minutes`, not `player_season_minutes`** — see
`player-season-stats.md`. Team Season Stats v4.0.0 has no 360 metrics and no
360-minutes field.

## Ball receipts in space (360)

- `average_space_received_in` — average value of space for all ball receipts
  (`fhalf_` / `f3_` variants for opposition half / final third).
- `ball_receipts_in_space_{2,5,10}` — share of ball receipts made with more than
  2/5/10 m of space. The 5 m set is a subset of the 2 m set; the 10 m set is a
  subset of both.

## Outcome / involvement scores

- `positive_outcome_score` — how frequently the player is involved, while on the
  pitch, in sequences that resolve with a positive outcome (a shot, a free kick
  in the attacking half, or a corner).
- `positive_outcome` (season count) — possessions that connected through the
  player and ended in such an outcome.
- `defensive_actions` — tackles, pressure events and fouls recorded
  (`_90` per-90 in season).
- `shot_touch_ratio` — shots taken as a proportion of touches.
- `challenge_ratio` — % of duels entered where the player makes a tackle rather
  than being dribbled past. `dribble_faced_ratio` — % of faced dribbles that
  were stopped.
- `change_in_passing_ratio` (season) — pressured pass % minus overall pass %.

## Set-piece breakdown (team stats)

Team stats split attacking and conceding output by set-piece type: `corner`,
`free_kick` (indirect), `direct_free_kick`, `throw_in`, and aggregate `sp`.
For each: counts, `*_xg`, `xg_per_*`, `shots_from_*`, `goals_from_*`, and
`*_shot_ratio` / `*_goal_ratio`, each with a `_conceded` mirror. Also
`counter_attacking_shots` (shots within 15 s of a possession from own half),
`high_press_shots` (shots from possessions won within 5 s of a defensive action
in the opposition half), `shots_in_clear` (only the keeper between shooter and
goal) — all with `_conceded` mirrors.

Team Match/Season Stats v4.0.0 also list an `indirect_free_kick` family
(`indirect_free_kicks`, `indirect_free_kick_xg`, `xg_per_indirect_free_kick`,
`shots_from_indirect_free_kicks`, `goals_from_indirect_free_kicks`,
`indirect_free_kick_shot_ratio`, `indirect_free_kick_goal_ratio`, each with a
`_conceded` mirror), separate from the `free_kick` family that the same
specifications also describe as indirect. They do not say how the two differ.

## Phases of Play: control, transition and directness

Added in Events v11.0.0, Player Match Stats v8.0.0, Player Season Stats v7.0.0
and Team Match/Season Stats v4.0.0 (all dated 29 July 2026). **Open play only.**

- `control_degree` (event) — the degree of stability in possession, building
  towards 1.0 as the team establishes control. 1.0 = established possession
  (the **control** state); below 1 = unsettled play (the **transition** state,
  flagged by `is_transition`). `is_controlled_possession` marks a whole
  possession that reached 1 at any point.
- **In Possession Transition** / **Out of Possession Transition** — the stats
  specifications' names for the transition state from the attacking and the
  defending side. `transition_xg` / `transition_obv` are xG / OBV generated in
  the In Possession Transition state; the team `_conceded` mirrors are what the
  team allows in its own Out of Possession Transition state.
- `transition_possession_rate` — the share of possessions that stay in the
  transition state (never reach `control_degree` = 1).
- `time_in_transition` / `time_in_control` (team) — milliseconds of on-ball event
  duration (passes, shots, carries) in each state.
- `possession_directness` (event; team averages `avg_team_possession_directness`)
  — 0 to 1 per possession: near 1 = sustained progression towards goal, near 0 =
  circulation or recycling.
- `player_possession_directness` (event; player averages
  `avg_player_possession_directness`) — unbounded log-odds spatial progression
  during a player's spell on the ball; positive = towards goal, negative =
  backwards. `_in_control` / `_in_transition` variants filter to settled /
  unsettled play.

The specifications do not publish the model behind `control_degree`.

## Defensive responsibility

Added in Events v11.0.0 (event field) and the player stats endpoints (Player
Match Stats 6.0.0-7.0.0, Player Season Stats 5.0.0-6.0.0 in their change logs).

- `defensive_responsibility` (event) — for an attacking event, the predicted
  probability that each defending player makes a defensive response, split into
  pressure-like and interception-like components.
- `defensive_responsibility_actions` — defensive actions a player made in
  response to attacking events.
- `expected_defensive_actions` — the responsibility-based expectation of how many
  defensive actions the player should be involved in, given the situations faced
  (defensive opportunity / load).
- `defensive_actions_above_expectation` — actual minus expected: defensive
  aggressiveness or passivity relative to opportunity.
- `obv_conceded_responsibility_weighted` — OBV conceded, weighted by the player's
  defensive responsibility probability for each attacking event.

## Players bypassed

Added in Events v12.0.0 (event fields) and in Player Match Stats v9.0.0, Player
Season Stats v8.0.0 and Team Match/Season Stats v5.0.0 (all dated 2 December
2026). Calculated from broadcast tracking data, so only present for games with
tracking data, and available with 360.

- `players_bypassed` (event) — how many opponents a completed pass or carry takes
  out of the space between the ball and the goal. An opponent is bypassed if,
  after the event, they are further from their own goal than the ball. A pass or
  carry that does not move the ball closer to goal has 0.
- `defenders_bypassed` (event) — the same count over the defenders only: the last
  5 opposition field players plus the goalkeeper. `defenders_bypassed_id` lists
  them.
- `total_players_bypassed`, `total_defenders_bypassed`,
  `total_players_bypassed_by_pass` — sums over a player's or team's qualifying
  actions (`_90` for player seasons, `_pg` for team seasons).
- `players_bypassed_per_pass`, `_per_forward_pass`, `_per_ground_pass`,
  `_per_carry` — averages per qualifying action. Backward and sideways actions
  score 0 but still count.

See `event-types.md` for which events carry the fields.

## HOPS (aerial duels)

The specifications use HOPS scores for aerial duels and do not expand the name.

- Events v11.0.0: `duel_win_probability` on aerial duels (pass, shot, clearance,
  miscontrol and duel events), and `hops_rating` / `hops_raw_rating` (and the
  opponent's) on duel events. `hops_rating` is normalised to 0-1.
- Lineups v5.0.0: `skills.HOPS.rating` (0-1) and `raw_rating` per player.
- Player stats: `predicted_headers` — predicted headers won, based on the
  difficulty of each duel.
- Team Match Stats v4.0.0: `aerial_duel_difficulty` (average win % of aerial
  duels contested), `aerial_unit_rating` (top 5 aerial players on the pitch) and
  `aerial_team_rating` (all 11), each time-weighted.

## Suffix conventions

- `op_` — open play only (excludes set pieces).
- `np_` — non-penalty (excludes penalty shots/goals).
- `sp_` — set piece only.
- `fhalf_` — opposition (final) half of the pitch.
- `f3_` — final third.
- `padj_` — possession-adjusted.
- `_90` — per 90 minutes (player-season; uses `360_minutes` for 360 metrics).
- `_pg` — per game (team-season).
- `_conceded` — the value allowed to/by the opponent (team stats).
- `*_ratio` — a percentage or proportion.
