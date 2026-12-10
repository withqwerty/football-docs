---
source_url: https://socceraction.readthedocs.io/en/stable/documentation/spadl/spadl.html
archived_url: https://web.archive.org/web/20261125140755/https://socceraction.readthedocs.io/en/stable/documentation/spadl/spadl.html
source_type: curated
---

# SPADL (Soccer Player Action Description Language)

A standardised action format from the DTAI Sports Analytics Lab. Converts provider-specific event streams into a unified representation for cross-provider analysis.

## Action attributes

The `SPADLSchema` produced by `convert_to_actions` has 17 columns:

| Attribute | Type | Description |
|-----------|------|-------------|
| game_id | any | Match identifier |
| original_event_id | any | Identifier of the source event this action was derived from (nullable) |
| action_id | int | Sequential identifier of the action within the game |
| period_id | int | Game period (1=first half, 2=second half) |
| time_seconds | float | Timestamp in seconds from period start |
| team_id | any | Player's team |
| player_id | any | Player performing the action |
| start_x | float | Starting X coordinate (0-105m) |
| start_y | float | Starting Y coordinate (0-68m) |
| end_x | float | Ending X coordinate (0-105m) |
| end_y | float | Ending Y coordinate (0-68m) |
| bodypart_id | int | Numeric ID of the body part used (see below) |
| bodypart_name | string | foot, head, other, head/other, foot_left, foot_right |
| type_id | int | Numeric ID of the action type (see below) |
| type_name | string | One of 23 types (see below) |
| result_id | int | Numeric ID of the result (see below) |
| result_name | string | success, fail, offside, owngoal, yellow_card, red_card |

## Coordinate system

- Pitch dimensions: 105m x 68m
- Origin: bottom-left corner
- X-axis: 0 = own goal line, 105 = opponent's goal line
- Y-axis: 0 = bottom touchline, 68 = top touchline
- Use `play_left_to_right()` to standardise attack direction

## Action types (23)

| Type | Description |
|------|-------------|
| pass | Short or medium pass |
| cross | Cross into the box |
| throw_in | Throw-in |
| freekick_crossed | Free kick crossed into the box |
| freekick_short | Short free kick pass |
| corner_crossed | Corner kick crossed |
| corner_short | Short corner |
| take_on | Dribble attempt past opponent |
| foul | Foul committed |
| tackle | Tackle attempt |
| interception | Intercepting opponent's pass |
| shot | Shot at goal |
| shot_penalty | Penalty kick |
| shot_freekick | Direct free kick shot |
| keeper_save | Goalkeeper save |
| keeper_claim | Goalkeeper claims the ball |
| keeper_punch | Goalkeeper punches the ball |
| keeper_pick_up | Goalkeeper picks up the ball |
| clearance | Defensive clearance |
| bad_touch | Miscontrol / bad touch |
| non_action | Non-action filler event |
| dribble | Successful carry (ball movement without pass) |
| goalkick | Goal kick |

## Result values

| Result | Description |
|--------|-------------|
| success | Action completed successfully |
| fail | Action failed |
| offside | Offside |
| owngoal | Own goal scored |
| yellow_card | Yellow card received |
| red_card | Red card received |

## Atomic-SPADL

A variant that removes the `result` attribute and splits compound actions into separate initiation and completion events.

- A pass becomes two actions: "pass" (by the passer) and "receival" (by the receiver)
- Uses 15 attributes (the `AtomicSPADLSchema` columns): single x/y position plus dx/dy deltas instead of start/end pairs
- Enables finer-grained player attribution (credit passer and receiver separately)

## Converting from providers

```python
import socceraction.spadl as spadl

# From StatsBomb
from socceraction.data.statsbomb import StatsBombLoader
loader = StatsBombLoader(getter="remote", creds={"user": "", "passwd": ""})
events = loader.events(game_id=12345)
actions = spadl.statsbomb.convert_to_actions(events, home_team_id=123)

# From Wyscout
from socceraction.data.wyscout import PublicWyscoutLoader
loader = PublicWyscoutLoader()
events = loader.events(game_id=12345)
actions = spadl.wyscout.convert_to_actions(events, home_team_id=123)

# From Opta
from socceraction.data.opta import OptaLoader
loader = OptaLoader(root="path/to/f24/files", parser="xml")
events = loader.events(game_id=12345)
actions = spadl.opta.convert_to_actions(events, home_team_id=123)

# From any kloppy-supported provider
from socceraction.spadl.kloppy import convert_to_actions
import kloppy
dataset = kloppy.load_statsbomb(event_data=..., lineup_data=...)
actions = convert_to_actions(dataset)
```

### OptaLoader parsers and default file names

`OptaLoader(root, parser="xml", feeds=None)` reads feed files from a local folder.
The `parser` value decides which feeds it reads. If you do not give `feeds`, it
looks for these file names under `root`:

| `parser` | Feeds | Default `feeds` patterns |
|---|---|---|
| `"xml"` (default) | F7, F24 | `f7-{competition_id}-{season_id}-{game_id}.xml`, `f24-{competition_id}-{season_id}-{game_id}.xml` |
| `"json"` | F1, F9, F24 | `f1-{competition_id}-{season_id}.json`, `f9-{competition_id}-{season_id}-{game_id}.json`, `f24-{competition_id}-{season_id}-{game_id}.json` |
| `"statsperform"` | MA1, MA3 | `ma1-{competition_id}-{season_id}.json`, `ma3-{competition_id}-{season_id}-{game_id}.json` |
| `"whoscored"` | WhoScored match JSON | `{competition_id}-{season_id}-{game_id}.json` |
| a dict | your own `OptaParser` subclasses, keyed by feed name | the keys of `feeds` must match the keys of the dict |

Any other `parser` value raises `ValueError`. If your files have other names, pass
`feeds` as a dict of feed name to file pattern, with the placeholders
`{competition_id}`, `{season_id}` and `{game_id}`.

The loader returns dataframes that follow `OptaCompetitionSchema`, `OptaGameSchema`,
`OptaTeamSchema`, `OptaPlayerSchema` and `OptaEventSchema` (methods `competitions()`,
`games()`, `teams()`, `players()` and `events()`).

## kloppy bridge caveats for VAEP runtimes

The `socceraction.spadl.kloppy.convert_to_actions` bridge is useful when an application
already parses provider feeds through kloppy, but treat provider coverage carefully:

- **StatsBomb is the safe open-data training path.** socceraction's StatsBomb loaders
  and SPADL converter are the best-supported route for training public VAEP examples or
  self-hosted models on open data.
- **Opta via kloppy is a runtime compatibility path, not a universal guarantee.** It can
  emit the same standard SPADL columns and the same 105m x 68m coordinate frame, but
  Opta support through the generic kloppy bridge may lag specific kloppy/socceraction
  versions. Smoke-test `convert_to_actions` against the pinned library versions before
  relying on it in production.
- **Keep training and rating distributions explicit.** A common self-hosted pattern is
  to train on StatsBomb open data, store the model's `trained_on`/corpus metadata, and
  rate a private Opta-derived feed only after converting both sources to the same SPADL
  action/result/bodypart vocabulary and pitch frame.
- **Non-actions are dropped.** Substitutions, cards, stoppages, VAR delays, and other
  match-structure events are usually not valued actions; preserve them separately if the
  user interface needs audit or story context.
