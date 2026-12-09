---
source_url: https://github.com/hudl/open-data/blob/master/doc/StatsBomb%20Open%20Data%20Specification%20v1.1.pdf
archived_url: https://github.com/hudl/open-data/blob/bc10e73b03383def9e7567849b037bf5652a2d98/doc/StatsBomb%20Open%20Data%20Specification%20v1.1.pdf
source_type: curated
---

# StatsBomb Event Types

StatsBomb uses named event types with numeric IDs. Every event in a match has a `type` object with `id` and `name` fields. Events also carry type-specific nested objects (e.g. a Shot event has a `shot` object with outcome, xG, freeze frame, etc.).

## Event Type Reference

| ID | Name | Description |
|----|------|-------------|
| 2 | Ball Recovery | Player regains possession from a loose ball |
| 3 | Dispossessed | Player loses the ball through opponent action (not a failed dribble) |
| 4 | Duel | Contested situation between two players (aerial or ground) |
| 5 | Camera On | Signals the stop of the camera to capture gameplay for a replay or video cut (deprecated when `off_camera` was added; see the note below the table) |
| 6 | Block | Player blocks a shot, pass, or cross |
| 8 | Offside | Offside infringement resulting from a shot or clearance (non-pass); offsides from passes are recorded as pass outcomes |
| 9 | Clearance | Defensive action to remove the ball from a dangerous area |
| 10 | Interception | Player intercepts an opponent's pass |
| 14 | Dribble | Attempt to beat an opponent with the ball (success or failure) |
| 16 | Shot | Attempt on goal |
| 17 | Pressure | Player applies pressure on an opponent in possession |
| 18 | Half Start | Marks the start of each half/period |
| 19 | Substitution | Player substitution |
| 20 | Own Goal Against | An own goal scored against the team |
| 21 | Foul Won | Player wins a foul from an opponent |
| 22 | Foul Committed | Player commits a foul |
| 23 | Goal Keeper | Goalkeeper-specific actions (saves, punches, claims, etc.) |
| 24 | Bad Behaviour | Disciplinary action not linked to a foul (e.g. dissent) |
| 25 | Own Goal For | An own goal scored for the team |
| 26 | Player On | Player returns to the pitch after a Player Off event (not a substitution) |
| 27 | Player Off | Player goes or is carried off the pitch without a substitution, usually for injury |
| 28 | Shield | Player shields the ball from an opponent |
| 29 | Camera off | Video broadcast leaves gameplay to show a replay, or the video is cut (deprecated when `off_camera` was added; see the note below the table) |
| 30 | Pass | Any pass between players, including crosses, through balls, etc. |
| 33 | 50/50 | Contested loose ball between two players |
| 34 | Half End | Marks the end of each half/period |
| 35 | Starting XI | The players in the starting 11, their positions and the team's formation |
| 36 | Tactical Shift | Formation or positional change during play |
| 37 | Error | Player makes an on-the-ball mistake that leads to a shot on goal |
| 38 | Miscontrol | Player fails to control the ball cleanly |
| 39 | Dribbled Past | Player is beaten by an opponent's dribble |
| 40 | Injury Stoppage | Play stopped due to injury |
| 41 | Referee Ball-Drop | Referee drops the ball to resume play after an injury stoppage |
| 42 | Ball Receipt* | Player receives a pass (the asterisk is part of the name) |
| 43 | Carry | Player moves with the ball at their feet between events |

The two specifications number the camera deprecation differently. The Open Data
Events v4.0.0 change log, which uses the match `metadata.data_version` numbers,
puts it in data version 1.0.3. The change log in the commercial API Events
specification (v11.0.0, and v12.0.0, which keeps the same log) puts the same change
("off_camera variable added. camera_on and camera_off event-types are now
deprecated") under "Data Version 1.4.0". That log numbers its entries differently
throughout (for example, it puts Carry in "Data Version 4.0.0", where the
open-data log has 1.1.0), so read its numbers as a separate scheme. Neither
commercial type list includes 29.

## Commercial API: Events v12.0.0

The ID tables on this page are the vocabulary the open data carries, and the
test suite checks them against it. The field lists also describe the commercial
**Events API v12.0.0** feed (`GET https://data.statsbomb.com/api/v12/events/{match_id}`),
from the "StatsBomb API Events Structure and Data Specification v12.0.0" PDF
(last updated 2 December 2026), linked from
[Hudl's data specifications article](https://support.hudl.com/s/article/data-specifications).
Hudl published v12.0.0 under the same Drive file as v11.0.0, and on 2026-12-09 the
article still labelled the link "v11.0.0". The specification says earlier
versions are reached at `/api/v11/events/{match_id}`. The v11.0.0 specification
gave the host as `data.statsbombservices.com`; v12.0.0 gives `data.statsbomb.com`.

Fields marked *(API v11)* are in the commercial specification and not in the
open-data specification; v12.0.0 keeps all of them ("All nested data frames are
unchanged from v11.0.0"). Fields marked *(API v12)* were added in v12.0.0. The
v11.0.0 release added the Phases of Play fields, the `advantage` attribute on
Offside events and foul type 25 (8 Seconds). Each
match also carries a `metadata.data_version` string (see `data-model.md`); the
exact set of fields on a given match depends on the data version it was
collected under.

---

## Common Event Fields

Every event shares these base fields:

```json
{
  "id": "uuid-string",
  "index": 192,
  "period": 1,
  "timestamp": "00:04:40.798",
  "minute": 4,
  "second": 40,
  "type": { "id": 16, "name": "Shot" },
  "possession": 14,
  "possession_team": { "id": 779, "name": "Argentina" },
  "play_pattern": { "id": 1, "name": "Regular Play" },
  "team": { "id": 779, "name": "Argentina" },
  "player": { "id": 27886, "name": "Alexis Mac Allister" },
  "position": { "id": 15, "name": "Left Center Midfield" },
  "location": [92.4, 30.0],
  "duration": 0.94819,
  "related_events": ["uuid-of-related-event"],
  "under_pressure": true
}
```

- `id` -- UUID v4, globally unique
- `index` -- sequential index within the match (1-based)
- `period` -- 1 = first half, 2 = second half, 3 = first extra, 4 = second extra, 5 = penalties
- `timestamp` -- time within the period (HH:MM:SS.mmm)
- `minute` / `second` -- match clock time
- `possession` -- possession sequence number. The v11.0.0 specification says a new possession starts "after a team demonstrate they've established control of the ball", and that "a new possession can begin even if the same team has possession of the ball" (for example, a blocked pass that goes out for a throw-in to the same team). It is not a count of changes of team.
- `possession_team` -- the team that started this possession in control of the ball. It also appears on opposition events during the possession, such as attempted tackles
- `play_pattern` -- how the current possession began
- `location` -- [x, y] in StatsBomb coordinates (120x80 yards)
- `duration` -- event duration in seconds (0.0 for instantaneous events)
- `related_events` -- UUIDs of causally linked events (e.g. pass -> receipt)
- `under_pressure` -- boolean, present and true when a defender is applying pressure
- `off_camera` -- boolean, present and true only when the event occurred while the camera was off (data then logically inferred)
- `out` -- boolean, present and true when the event's outcome is the ball going out of bounds
- `counterpress` -- boolean, on various defensive events (pressure, dribbled past, 50-50, duel, block, interception, non-offensive foul committed): a pressing action within 5 seconds of an open-play turnover
- `attacking_direction` *(API v11)* -- `"left_to_right"` or `"right_to_left"`: the direction of play for the event's team relative to the camera. Present only when the event has a `team`
- `set_piece_phase` *(API v11)* -- integer, `1` or `2`: which set-piece phase the event is part of. Absent unless the event happened during a set piece. The specification does not define the phases
- `defensive_responsibility` *(API v11)* -- see below
- `players_bypassed`, `defenders_bypassed`, `defenders_bypassed_id` *(API v12)* -- see below

### Phases of Play fields *(API v11)*

Added in Events v11.0.0. **Open play only**: set-piece and dead-ball events are
out of scope.

| Field | Type | Description |
|-------|------|-------------|
| `control_degree` | float | The current degree of stability in possession. It builds towards 1.0 as the team establishes control; 1.0 means established possession. Absent (not null) when the model output is not present |
| `is_transition` | boolean | Present whenever `control_degree` is. `true` when the event occurs while `control_degree` is below 1 (unsettled play) |
| `is_controlled_possession` | boolean | Present whenever `control_degree` is. One value for the whole possession chain: `true` if `control_degree` reached 1 at any point in the possession |
| `possession_directness` | float | 0 to 1. Near 1: the possession is dominated by sustained progression towards goal; near 0: circulation or recycling. The same for every event in a possession |
| `player_possession_directness` | float | Unbounded (log-odds spatial progression) during a player's spell on the ball. Positive = advancement towards goal; negative = regression |
| `location_bucket` | string | The pitch third where the event starts, relative to the possessing team's direction of play: `"defensive_third"`, `"midfield_third"`, `"final_third"`. Absent when the event has no location |

The specification is not consistent: its summary of changes and its field table
list all six fields, but its data-version change log (Appendix 9) lists five and
leaves out `location_bucket`.

### Players bypassed *(API v12)*

Added in Events v12.0.0 as top-level fields. The specification says they show
"what a completed pass or carry does to the opposition's defence". They are
calculated from broadcast tracking data, so they are only present for games with
tracking data, and are available with 360.

| Field | Type | Description |
|-------|------|-------------|
| `players_bypassed` | integer | The number of opponents the event bypassed. An opponent is bypassed if, after the event, they are further from their own goal than the ball, so they can no longer defend the goal directly. Off-camera players are included. A pass or carry that does not move the ball closer to the opponent's goal has 0 |
| `defenders_bypassed` | integer | The number of defenders the event bypassed. Defenders are the last 5 opposition field players in the game situation, plus the goalkeeper |
| `defenders_bypassed_id` | array | The defenders counted in `defenders_bypassed`, one element per defender, each with `player_id` and `team_id` (integers) |

`players_bypassed` is added to completed passes (including passes from corners
and free kicks) and to carries of 2 yards or more, where the end of the pass or
carry can be located in tracking data. It is not added to goal kicks, goalkeeper
throws or goalkeeper carries. The two `defenders_bypassed` fields are added under
the same conditions. The stats endpoints aggregate them; see
`player-match-stats.md`.

### Defensive responsibility *(API v11)*

`defensive_responsibility` predicts how likely each defending player is to make
a defensive response to an attacking event:

| Field | Type | Description |
|-------|------|-------------|
| `categories` | array | One or both of `"pressure_like"` and `"interception_like"`, by the type of predicted defensive response |
| `probability_sum` | float | Sum of all the individual player probabilities |
| `players` | array | One entry per opposition player, in descending order of probability |

Each `players` entry:

| Field | Type | Description |
|-------|------|-------------|
| `player_id` | integer | The player's ID |
| `probability` | float | Probability that this defender would be expected to make a defensive response. The sum of the two components below |
| `pressure_like_probability` | float | The pressure-like component, if any |
| `interception_like_probability` | float | The interception-like component, if any |

### Play pattern: From Counter

The v11.0.0 specification defines play pattern 6 (From Counter) as derived, not
collected: the possession started with an open-play turnover outside the
counter-attacking team's final third, was at least 75% direct towards goal (by
StatsBomb's possession-chain metrics), and travelled at least 18 yards towards
goal.

### On-Ball Value fields

OBV-eligible events carry net/before/after value fields measuring the change in
scoring/conceding likelihood caused by the event:

- `obv_for_after`, `obv_for_before`, `obv_for_net` -- scoring likelihood within the possession chain after/before/net
- `obv_against_after`, `obv_against_before`, `obv_against_net` -- conceding likelihood in the next possession chain
- `obv_total_net` -- net expected goal-difference change over the next two possession chains

OBV is populated only where play is not interrupted by off-ball events.
Eligible types: Carry, Ground/High/Low Pass, Dribble, Shot, Goalkeeper
Collection, Block, Tackle, Interception, Clearance, Goalkeeper Sweep,
Goalkeeper Save, Foul Committed, Goalkeeper Concede. See
`iq-metrics-glossary.md` for the OBV concept and its aggregated forms in the
stats endpoints.

---

## Play Patterns

| ID | Name |
|----|------|
| 1 | Regular Play |
| 2 | From Corner |
| 3 | From Free Kick |
| 4 | From Throw In |
| 5 | Other |
| 6 | From Counter |
| 7 | From Goal Kick |
| 8 | From Keeper |
| 9 | From Kick Off |

---

## Shot (type_id: 16)

The `shot` object is nested within shot events.

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `statsbomb_xg` | float | xG "chance quality" -- likelihood of scoring from the shot situation (location, GK and blocker positions), **not** considering shot execution |
| `gk_save_difficulty_xg` | float | Likelihood of the keeper conceding, given shot placement/velocity and keeper position (on-target, unblocked shots only). The v11.0.0 specification says it "replaces the older statsbomb_xg2 metric" |
| `shot_execution_xg` | float | Likelihood of scoring after execution -- incorporates placement & velocity on top of the `statsbomb_xg` features |
| `shot_execution_xg_uplift` | float | `shot_execution_xg − statsbomb_xg`; how much execution improved (or, if negative, worsened) the chance |
| `gk_positioning_xg_suppression` | float | Goal-scoring threat suppressed by the keeper's positioning vs an average keeper |
| `gk_shot_stopping_xg_suppression` | float | Goals prevented above expectation by the keeper's shot-stopping |
| `end_location` | [x, y] or [x, y, z] | Where the shot ended up. Z is height in yards (present for shots that leave the ground) |
| `key_pass_id` | string | UUID of the pass that assisted this shot |
| `technique` | object | How the shot was struck |
| `body_part` | object | Which body part was used |
| `type` | object | How the shot originated |
| `outcome` | object | Result of the shot |
| `first_time` | boolean | Whether the shot was taken first-time |
| `freeze_frame` | array | Positions of all visible players at the moment of the shot |
| `one_on_one` | boolean | Whether the shooter was one-on-one with the keeper |
| `open_goal` | boolean | Whether the goal was unguarded |
| `follows_dribble` | boolean | Whether the shot followed a successful dribble |
| `redirect` | boolean | Whether the shot was a deflection/redirect |
| `saved_to_post` | boolean | Whether the keeper saved onto the post |
| `saved_off_target` | boolean | Whether the keeper saved to a position off target |
| `deflected` | boolean | *(API v11)* Shot was redirected by another player's touch |
| `kick_off` | boolean | *(API v11)* The shot was taken from kick-off |
| `aerial_won` | boolean | *(API v11)* An aerial duel was contested for the shot |
| `duel_win_probability` | float | *(API v11)* Added if the shot was an aerial duel: the estimated probability of the player winning it, based on the HOPS metric |
| `shot_shot_assist` | boolean | *(API v11; data version 7.0.0)* The shot was an assist to a shot that did not score |
| `shot_goal_assist` | boolean | *(API v11; data version 7.0.0)* The shot was an assist to a goal |

The v11.0.0 change log says data version 5.0.0 added the Z coordinate for shots,
"to indicate the height in yards of the bottom of the ball from the ground at the
moment of impact". It does not say whether "impact" means the strike or the end of
the shot, so it is unclear how that wording relates to the z value in
`end_location`.

### Shot Techniques

| ID | Name |
|----|------|
| 89 | Backheel |
| 90 | Diving Header |
| 91 | Half Volley |
| 92 | Lob |
| 93 | Normal |
| 94 | Overhead Kick |
| 95 | Volley |

### Shot Body Parts

| ID | Name |
|----|------|
| 37 | Head |
| 38 | Left Foot |
| 40 | Right Foot |
| 70 | Other |

### Shot Types

| ID | Name |
|----|------|
| 61 | Corner |
| 62 | Free Kick |
| 87 | Open Play |
| 88 | Penalty |
| 65 | Kick Off |

### Shot Outcomes

| ID | Name |
|----|------|
| 96 | Blocked |
| 97 | Goal |
| 98 | Off T | (Off Target)
| 99 | Post |
| 100 | Saved |
| 101 | Wayward |
| 115 | Saved Off Target |
| 116 | Saved to Post |

### Shot Freeze Frame

Each entry in `freeze_frame` contains:

```json
{
  "location": [101.0, 48.0],
  "player": { "id": 6704, "name": "Theo Hernandez" },
  "position": { "id": 6, "name": "Left Back" },
  "teammate": false
}
```

This is the per-shot freeze frame (available on all shots). Separate from the 360 freeze frame data which covers all events.

---

## Pass (type_id: 30)

The `pass` object is nested within pass events.

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `recipient` | object | Player receiving the pass |
| `length` | float | Pass distance in yards |
| `angle` | float | Pass angle in radians |
| `height` | object | Pass height classification |
| `end_location` | [x, y] | Where the pass was received/ended |
| `assisted_shot_id` | string | UUID of the shot this pass assisted |
| `shot_assist` | boolean | Whether this pass led to a shot |
| `goal_assist` | boolean | Whether this pass directly assisted a goal |
| `cross` | boolean | Whether this pass is a cross |
| `switch` | boolean | Whether this pass switches play to the other side |
| `cut_back` | boolean | Whether this is a cut-back pass |
| `body_part` | object | Body part used |
| `type` | object | Type of pass |
| `outcome` | object | Result of the pass (absent if pass was complete) |
| `technique` | object | Pass technique |
| `through_ball` | boolean | Whether this is a through ball |
| `no_touch` | boolean | Player intended the ball to run through |
| `miscommunication` | boolean | Pass and recipient miscommunicated |
| `backheel` | boolean | Whether the pass was a backheel |
| `deflected` | boolean | Pass was deflected (can occur on complete or incomplete passes) |
| `aerial_won` | boolean | The pass event was also an aerial duel won |
| `pass_cluster_id` | integer | Which of 60 distinct pass clusters this pass is most associated with |
| `pass_cluster_label` | string | Text description of that cluster, combining its starting third, side of the pitch, length (long/short), primary direction, and modal pass height |
| `pass_cluster_probability` | float | Probability the pass belongs to `pass_cluster_id`/`label` |
| `pass_success_probability` | float | Estimated likelihood of the attempted pass being completed, given pitch location, context and target |
| `duel_win_probability` | float | *(API v11)* Added if the pass was an aerial duel: the estimated probability of the player winning it, based on the HOPS metric |
| `xclaim` | float | *(API v11)* Probability (0-1) of the goalkeeper claiming the ball |
| `inswinging` / `outswinging` / `straight` | boolean | *(API v11)* Inswinging, outswinging, or neither, for high/low corner kicks (boolean forms of the technique values) |

The v11.0.0 specification writes the cut-back key as `cut-back`; the open data
uses `cut_back`.

### Pass Types

| ID | Name |
|----|------|
| 61 | Corner |
| 62 | Free Kick |
| 63 | Goal Kick |
| 64 | Interception |
| 65 | Kick Off |
| 66 | Recovery |
| 67 | Throw-in |

Note: Regular open-play passes have no `type` field.

### Pass Heights

| ID | Name |
|----|------|
| 1 | Ground Pass |
| 2 | Low Pass |
| 3 | High Pass |

### Pass Outcomes

| ID | Name |
|----|------|
| 9 | Incomplete |
| 74 | Injury Clearance |
| 75 | Out |
| 76 | Pass Offside |
| 77 | Unknown |

A successful pass has **no** `outcome` field. The absence of `outcome` means the pass was completed.

### Pass Techniques

| ID | Name |
|----|------|
| 104 | Inswinging |
| 105 | Outswinging |
| 107 | Straight |
| 108 | Through Ball |

### Pass Body Parts

| ID | Name |
|----|------|
| 37 | Head |
| 38 | Left Foot |
| 40 | Right Foot |
| 68 | Drop Kick |
| 69 | Keeper Arm |
| 70 | Other |
| 106 | No Touch |

---

## Carry (type_id: 43)

Carries represent a player moving with the ball between two other events. StatsBomb infers carries -- they are not manually tagged.

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `end_location` | [x, y] | Where the carry ended |

The carry `location` is where the preceding event ended (e.g. ball receipt location), and `end_location` is where the next event begins.

---

## Dribble (type_id: 14)

A dribble is an attempt to beat a defender.

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `outcome` | object | Whether the dribble succeeded |
| `overrun` | boolean | Whether the player overran the ball |
| `nutmeg` | boolean | Whether the player nutmegged the defender |
| `no_touch` | boolean | Whether the player used a no-touch dribble |

### Dribble Outcomes

| ID | Name |
|----|------|
| 8 | Complete |
| 9 | Incomplete |

---

## Duel (type_id: 4)

A contest between two players.

### Duel Fields

| Field | Type | Description |
|-------|------|-------------|
| `type` | object | Type of duel (below) |
| `outcome` | object | Outcome of the duel (below) |
| `duel_win_probability` | float | *(API v11)* Added if the duel was aerial: the estimated probability of the player winning it, based on the HOPS metric |
| `hops_raw_rating` | float | *(API v11)* The current player's raw HOPS rating (e.g. 458.7626) |
| `hops_rating` | float | *(API v11)* The current player's HOPS rating, normalised to 0-1 |
| `hops_opponent_raw_rating` | float | *(API v11)* The opponent's raw HOPS rating |
| `hops_opponent_rating` | float | *(API v11)* The opponent's HOPS rating, normalised to 0-1 |

The specifications tie HOPS to aerial duels (aerial duel win probability here,
aerial ratings in the team stats). None of them expands the name.

### Duel Types

| ID | Name |
|----|------|
| 10 | Aerial Lost |
| 11 | Tackle |

### Duel Outcomes

| ID | Name |
|----|------|
| 1 | Lost |
| 4 | Won |
| 13 | Lost In Play |
| 14 | Lost Out |
| 15 | Success |
| 16 | Success In Play |
| 17 | Success Out |

The v11.0.0 specification does not list Lost (1) as a duel outcome. The open
data and kloppy's parser have it.

---

## 50/50 (type_id: 33)

### 50/50 Outcomes

| ID | Name |
|----|------|
| 1 | Lost |
| 2 | Success To Opposition |
| 3 | Success To Team |
| 4 | Won |

The Open Data Events v4.0.0 specification and the commercial API Events v11.0.0
specification both give these outcomes the IDs 108 (Won), 109 (Lost), 147
(Success To Team) and 148 (Success To Opposition). The open data uses 1-4, as
above. It is not confirmed which IDs the commercial feed sends.

---

## Pressure (type_id: 17)

Defensive pressure applied to a player on the ball. Pressure events have `location` and `duration` but no nested object -- they are simple positional records.

Pressure events are used by StatsBomb to flag `under_pressure` on the corresponding on-ball event. They are linked via `related_events`.

---

## Goal Keeper (type_id: 23)

The `goalkeeper` object contains keeper-specific action details.

### Goalkeeper Types

| ID | Name |
|----|------|
| 25 | Collected |
| 26 | Goal Conceded |
| 27 | Keeper Sweeper |
| 28 | Penalty Conceded |
| 29 | Penalty Saved |
| 30 | Punch |
| 31 | Save |
| 32 | Shot Faced |
| 33 | Shot Saved |
| 34 | Smother |
| 109 | Penalty Saved to Post |
| 110 | Saved to Post |
| 113 | Shot Saved Off Target |
| 114 | Shot Saved to Post |

### Goalkeeper Body Parts

| ID | Name |
|----|------|
| 35 | Both Hands |
| 36 | Chest |
| 37 | Head |
| 38 | Left Foot |
| 39 | Left Hand |
| 40 | Right Foot |
| 41 | Right Hand |

### Goalkeeper Techniques

| ID | Name |
|----|------|
| 45 | Diving |
| 46 | Standing |

### Goalkeeper Positions

| ID | Name |
|----|------|
| 42 | Moving |
| 43 | Prone |
| 44 | Set |

### Goalkeeper Outcomes

| ID | Name |
|----|------|
| 1 | Lost |
| 4 | Won |
| 13 | Lost In Play |
| 14 | Lost Out |
| 15 | Success |
| 16 | Success In Play |
| 17 | Success Out |
| 47 | Claim |
| 48 | Clear |
| 49 | Collected Twice |
| 50 | Fail |
| 51 | In Play |
| 52 | In Play Danger |
| 53 | In Play Safe |
| 55 | No Touch |
| 56 | Saved Twice |
| 58 | Touched In |
| 59 | Touched Out |
| 117 | Punched Out |

The v4 events specification deprecates Lost (1), but older matches in the open
data still carry it. The v11.0.0 change log repeats the deprecation (under data
version 2.0.0) and its outcome list leaves Lost out.

### Goalkeeper boolean fields *(API v11)*

The v11.0.0 specification also lists these booleans on the `goalkeeper` object,
alongside the outcome and type values with the same names:

| Field | Description |
|-------|-------------|
| `lost_out` | A smother that knocked the ball out of bounds in favour of the opposition |
| `punched_out` | The keeper punched the ball out of bounds |
| `shot_saved_off_target` | Keeper save from an opposing shot that was going off target |
| `shot_saved_to_post` | A save by the goalkeeper that hits the post |
| `success_in_play` | A smother that knocked the ball to a teammate |
| `success_out` | A smother that knocked the ball out of bounds in favour of the keeper's team |

---

## Interception (type_id: 10)

### Interception Outcomes

| ID | Name |
|----|------|
| 1 | Lost |
| 4 | Won |
| 13 | Lost In Play |
| 14 | Lost Out |
| 15 | Success |
| 16 | Success In Play |
| 17 | Success Out |

---

## Block (type_id: 6)

### Block Fields

| Field | Type | Description |
|-------|------|-------------|
| `deflection` | boolean | Whether the block deflected the ball |
| `offensive` | boolean | Whether this was an offensive block |
| `save_block` | boolean | A block, by an outfield player, of a shot that was definitely going to be on target (v11.0.0 wording) |
| `counterpress` | boolean | Whether this block was part of a counterpress |

---

## Ball Recovery (type_id: 2)

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `offensive` | boolean | Whether the recovery was from the team's own failed action |
| `recovery_failure` | boolean | Whether the recovery attempt failed |

---

## Foul Committed (type_id: 22)

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `card` | object | Card shown (if any) |
| `offensive` | boolean | Whether the foul was committed by the attacking team |
| `type` | object | Type of foul |
| `advantage` | boolean | Whether advantage was played |
| `penalty` | boolean | Whether the foul resulted in a penalty |
| `counterpress` | boolean | Whether the foul was committed during a counterpress |

### Foul Types

| ID | Name |
|----|------|
| 19 | 6 Seconds |
| 20 | Backpass Pick |
| 21 | Dangerous Play |
| 22 | Dive |
| 23 | Foul Out |
| 24 | Handball |
| 25 | 8 Seconds |

Type 25 (the goalkeeper holding the ball for longer than 8 seconds) was added in
API Events v11.0.0. It is in that specification only; the sampled open data does
not carry it.

### Card Types

| ID | Name |
|----|------|
| 5 | Red Card |
| 6 | Second Yellow |
| 7 | Yellow Card |

The same IDs apply to `bad_behaviour.card`. The Open Data Events v4.0.0
specification lists 5 as Yellow Card and 7 as Red Card. The open data itself,
kloppy's StatsBomb parser and the commercial API Events v11.0.0 specification
use 5 = Red Card and 7 = Yellow Card.

---

## Foul Won (type_id: 21)

| Field | Type | Description |
|-------|------|-------------|
| `defensive` | boolean | The foul was won when out of possession |
| `advantage` | boolean | Play continued (the referee played advantage) |
| `penalty` | boolean | A penalty was awarded |

---

## Offside (type_id: 8)

| Field | Type | Description |
|-------|------|-------------|
| `advantage` | boolean | *(API v11)* Play continued (the referee played advantage). Added in v11.0.0 |

---

## Miscontrol (type_id: 38)

| Field | Type | Description |
|-------|------|-------------|
| `aerial_won` | boolean | The miscontrol was an aerial |
| `duel_win_probability` | float | *(API v11)* Added if the miscontrol was part of an aerial duel: the estimated probability of the player winning it, based on the HOPS metric |

---

## Injury Stoppage (type_id: 40)

| Field | Type | Description |
|-------|------|-------------|
| `in_chain` | boolean | The ball was in the injured player's team's possession before the stoppage began |

---

## Half Start (type_id: 18) and Half End (type_id: 34)

| Event | Attribute (as the specifications write it) | Description |
|-------|-------|-------------|
| Half Start | Late Video Start | The match video started after kick-off |
| Half End | Early Video End | The match video ended before the period's final whistle |
| Half End | Match Suspended | The referee decided to end or postpone the match |

Both the Open Data Events v4.0.0 and the API Events v11.0.0 specifications give
these attributes as display names, and the v11.0.0 change log writes them with
hyphens (`late-video-start`). Neither gives the JSON key, so the exact key is not
confirmed here.

---

## Player Off (type_id: 27)

| Field | Type | Description |
|-------|------|-------------|
| Permanent | boolean | The player left the game permanently: no substitutes were left, but the player could not return because of injury |

Both specifications write this attribute as "Permanent"; neither gives the JSON
key.

---

## Clearance (type_id: 9)

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `aerial_won` | boolean | Whether an aerial duel was won as part of the clearance |
| `body_part` | object | Body part used |
| `head` | boolean | Whether the clearance was headed |
| `right_foot` | boolean | Whether the clearance was with right foot |
| `left_foot` | boolean | Whether the clearance was with left foot |
| `other` | boolean | Whether cleared with another body part |
| `duel_win_probability` | float | *(API v11)* Added if the clearance was an aerial duel: the estimated probability of the player winning it, based on the HOPS metric |

### Clearance Body Parts

| ID | Name |
|----|------|
| 37 | Head |
| 38 | Left Foot |
| 40 | Right Foot |
| 70 | Other |

---

## Starting XI (type_id: 35)

Contains `tactics` object with formation and lineup:

```json
{
  "tactics": {
    "formation": 433,
    "lineup": [
      {
        "player": { "id": 6909, "name": "Damian Martinez" },
        "position": { "id": 1, "name": "Goalkeeper" },
        "jersey_number": 23
      }
    ]
  }
}
```

Formation is encoded as an integer: 433 = 4-3-3, 442 = 4-4-2, 352 = 3-5-2, etc.

---

## Substitution (type_id: 19)

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `replacement` | object | Player coming on |
| `outcome` | object | Reason for substitution |

### Substitution Outcomes

| ID | Name |
|----|------|
| 102 | Injury |
| 103 | Tactical |

---

## Tactical Shift (type_id: 36)

Same structure as Starting XI -- contains `tactics` with updated formation and lineup positions.

---

## Positions

StatsBomb uses a fixed set of position IDs across all events:

| ID | Name |
|----|------|
| 0 | Substitute |
| 1 | Goalkeeper |
| 2 | Right Back |
| 3 | Right Center Back |
| 4 | Center Back |
| 5 | Left Center Back |
| 6 | Left Back |
| 7 | Right Wing Back |
| 8 | Left Wing Back |
| 9 | Right Defensive Midfield |
| 10 | Center Defensive Midfield |
| 11 | Left Defensive Midfield |
| 12 | Right Midfield |
| 13 | Right Center Midfield |
| 14 | Center Midfield |
| 15 | Left Center Midfield |
| 16 | Left Midfield |
| 17 | Right Wing |
| 18 | Right Attacking Midfield |
| 19 | Center Attacking Midfield |
| 20 | Left Attacking Midfield |
| 21 | Left Wing |
| 22 | Right Center Forward |
| 23 | Center Forward |
| 24 | Left Center Forward |
| 25 | Secondary Striker |

Position 0 (Substitute) appears in the `position` field of some events in the
open data. Starting XI lineups and shot freeze frames use 1-25 only. The events specification
abbreviates 23 as ST (Striker); the data names it Center Forward. The commercial
Lineups v5.0.0 specification says Secondary Striker (25) "has been deprecated as a
position for future matches".
