---
source_url: https://github.com/hudl/open-data/blob/master/doc/Open%20Data%20Lineups%20v2.0.0.pdf
archived_url: https://github.com/hudl/open-data/blob/958d6c736888e79cb1b48f04d55730f7b16b6c4c/doc/Open%20Data%20Lineups%20v2.0.0.pdf
source_type: curated
---

# StatsBomb Lineups and Team Sheets

## Lineup data surfaces

StatsBomb team-sheet work is a multi-payload join. The separate lineups payload
has the match-day squad and position intervals; the event stream has the
formation and explicit lineup-change events.

| Need | Best StatsBomb surface | Notes |
|---|---|---|
| Match-day squad, shirt numbers, cards | `lineups/{match_id}.json` or `GET /api/v5/lineups/{mid}` | One object per team. The `lineup` array includes starters and substitutes. |
| Position intervals | player `positions[]` inside the lineups payload | Each interval has `from`, `to`, `from_period`, `to_period`, `start_reason`, and `end_reason`. |
| Kickoff formation and slots | event type `35` (`Starting XI`) | The event carries `tactics.formation` and `tactics.lineup[]` with player, position, and jersey number. |
| Substitution events | event type `19` (`Substitution`) plus lineups `positions[]` | Use the explicit substitution event and/or interval boundaries. Do not infer usage from bench membership alone. |
| Tactical shifts | event type `36` (`Tactical Shift`) | Same tactics shape as Starting XI, but describes an in-game formation or position change. |

Open Data and the commercial API use the same conceptual split for these core
entities. Open Data stores them as files; the commercial API exposes lineups via
`/api/v5/lineups/{mid}` and events via `/api/v11/events/{mid}`.

## Building starters, bench, and formation

A practical team-sheet flow:

1. Load the lineups payload and keep every team `lineup[]` player.
2. Mark starters from a position interval whose `start_reason` is `Starting XI`,
   or from the event type `35` `tactics.lineup[]`.
3. Mark bench players as the remaining match-day squad members unless an
   availability field in your licensed feed says otherwise.
4. Read the kickoff formation from event type `35` `tactics.formation`.
5. Use `tactics.lineup[].position` for kickoff position or slot labels.
6. Join substitutions from event type `19` and lineups `positions[]` intervals.
7. Join tactical changes from event type `36` if the chart needs in-game shape,
   not just the kickoff team sheet.

The lineups payload is not just the starting XI. A player can appear in
`lineup[]` with no interval starting at `00:00`, then enter later through an
interval whose `start_reason` is, for example, `Substitution - On (Tactical)`.
Conversely, a starter can have a later interval ending with, for example,
`Substitution - Off (Tactical)` or `Tactical Shift`.

## Position intervals

Each lineups player can carry multiple `positions[]` entries:

| Field | Team-sheet use |
|---|---|
| `position_id` / `position` | Display role for the interval. |
| `from` / `from_period` | Entry time for that role. |
| `to` / `to_period` | Exit time for that role; `null` means through the final whistle or current interval end. |
| `start_reason` | Why the interval started. |
| `end_reason` | Why the interval ended. |

The open-data Lineups Specification v2.0.0 PDF does not document `positions[]`
(or `cards`). The commercial **StatsBomb API Lineups Specification v5.0.0** (last
updated 9 March 2026) does, and lists these values:

- `start_reason`: `Player On`, `Player On (Off Camera)`, `Starting XI`,
  `Tactical Shift`, `Substitution - On`, `Substitution - On (Injury)`,
  `Substitution - On (Off Camera)`, `Substitution - On (Tactical)`.
- `end_reason`: `Final Whistle`, `Player Off`, `Player Off (Off Camera)`,
  `Player Off (Permanent)`, `Starting XI`, `Substitution Off`,
  `Substitution - Off (Injury)`, `Substitution - Off (Off Camera)`,
  `Substitution - Off (Tactical)`, `Tactical Shift`, `Red Card`,
  `Second Yellow Card`.

The v5.0.0 list does not match the open data exactly. It has `Red Card` and
`Second Yellow Card` where the sample below has `Foul Committed (Red Card)`, it
lists `Substitution Off` without a hyphen, and it has no `Substitution - On (…)`
end reasons. Treat neither list as closed.

A sample of 60 open-data lineup files contains these values (examples, not a
closed list):

- `start_reason`: `Starting XI`, `Tactical Shift`, `Substitution - On (Tactical)`,
  `Substitution - On (Injury)`, `Substitution - On (Off Camera)`, `Player On`,
  `Player On (Off Camera)`.
- `end_reason`: `Final Whistle`, `Tactical Shift`, `Substitution - Off (Tactical)`,
  `Substitution - Off (Injury)`, `Substitution - Off (Off Camera)`,
  `Substitution - On (Tactical)`, `Substitution - On (Injury)`, `Player Off`,
  `Player Off (Permanent)`, `Player Off (Off Camera)`, `Foul Committed (Red Card)`.

For a static lineup card, use the interval that starts with `Starting XI`. For a
timeline, formation animation, or minute-specific pitch view, resolve the active
interval by period and timestamp.

## Commercial Lineups API v5.0.0

`GET https://data.statsbomb.com/api/v5/lineups/{match_id}`, from the "StatsBomb
API Lineups Specification v5.0.0" PDF (last updated 9 March 2026), linked from
[Hudl's data specifications article](https://support.hudl.com/s/article/data-specifications).
Earlier versions are reached by changing `v5` to `v4`, `v3`, `v2` or `v1`. Note the
host: Lineups is on `data.statsbomb.com`, not `data.statsbombservices.com`.

v5.0.0 added HOPS player ratings, and corrected the documentation of
`lineup[].country`, `lineup[].stats` and the `counterpart_id`/`counterpart_name`
fields of `positions[]`.

Each team object:

| Field | Type | Description |
|---|---|---|
| `team_id` / `team_name` | integer / string | The team (the specification types `team_name` as Integer, a typo) |
| `lineup` | array | Players on the team sheet |
| `formations` | array | Formation objects: `period`, `timestamp`, `reason` (`Starting XI`, `Tactical Shift`), `formation` (e.g. `433`) |
| `events` | array | Simplified events: fouls that led to cards, period starts and ends, goals, penalties and penalty saves, each with `player_id`, `player_name`, `period`, `timestamp`, `type` and `outcome` |

Each `lineup[]` player, beyond the open-data fields:

| Field | Type | Description |
|---|---|---|
| `player_gender` | string | Gender of the player |
| `player_weight` / `player_height` | number | Weight (kg) / height (cm) |
| `birth_date` | date | Date of birth |
| `country` | object | Nationality, `{id, name}` |
| `stats` | object | `goals`, `assists`, `own_goals`, `penalties_missed`, `penalties_saved`, `penalties_scored` |
| `skills` | object | Map of skill name to scores. Documented key: `"HOPS"`, with `rating` (normalised 0-1, e.g. 0.745) and `raw_rating` (e.g. 436.52) |

`positions[]` intervals add `counterpart_id` and `counterpart_name`: the other
player in a substitution on or off.

Differences from the open-data lineups to allow for:

- The specification gives `from` and `to` in `HH:MM:SS.SSS` format (e.g.
  `00:47:12.234`); the open-data files use `MM:SS` (e.g. `41:20`).
- The specification does not document a per-player `cards` array. Cards appear
  in the team-level `events[]` with outcomes such as `Yellow Card`,
  `Second Yellow` and `Red Card`.
- The specification says Secondary Striker (position 25) "has been deprecated
  as a position for future matches".

## What not to infer

Keep these boundaries explicit:

| Tempting inference | Safer handling |
|---|---|
| Every lineups player is a starter | Starters require `Starting XI` evidence. |
| Every bench player was used | Used substitutes require a `Substitution` event or interval. |
| Team sheets contain player ratings | Ratings are not part of the open-data lineups/events seam. The commercial Lineups v5.0.0 feed adds a HOPS rating per player (`skills.HOPS`), which the specifications tie to aerial duels; do not present it as an overall player rating. Use commercial player stats only when licensed and present. |
| `tactics.formation` is minute-by-minute state | It is tied to Starting XI and Tactical Shift events. Reconstruct state from those events if needed. |
| Position intervals are x/y coordinates | They are role intervals, not explicit pitch coordinates. Use event locations or 360 frames for spatial analysis. |

## Implementation checks

When building an adapter or chart from StatsBomb lineups, include fixtures for:

| Case | Expected handling |
|---|---|
| Substitute appears in `lineup[]` but has no type `19` event | Keep them on the bench / unused. |
| Starter has multiple `positions[]` intervals | Use the first `Starting XI` interval for kickoff; later intervals are tactical state. |
| Tactical Shift event changes formation | Update in-game formation state from type `36`. |
| Missing player rating field (open data, or no `skills.HOPS`) | Render the team sheet without ratings. |
| `to` and `to_period` are `null` | Treat the interval as active through the final whistle or current endpoint. |
