---
source_url: https://github.com/hudl/open-data/blob/master/doc/StatsBomb%20Open%20Data%20Specification%20v1.1.pdf
archived_url: https://github.com/hudl/open-data/blob/bc10e73b03383def9e7567849b037bf5652a2d98/doc/StatsBomb%20Open%20Data%20Specification%20v1.1.pdf
source_type: curated
---

# StatsBomb Data Model

StatsBomb structures football data into four primary entities: **competitions**, **matches**, **lineups**, and **events**. A fifth entity, **360 freeze frames**, is available for select matches and gives the positions of the players visible to the camera for most, but not all, events in those matches.

## Data Hierarchy

```
competitions.json
  └── matches/{competition_id}/{season_id}.json
        ├── lineups/{match_id}.json
        ├── events/{match_id}.json
        └── three-sixty/{match_id}.json  (optional, select matches)
```

---

## Competitions

File: `competitions.json` (single file, all competitions)

```json
{
  "competition_id": 43,
  "season_id": 106,
  "country_name": "International",
  "competition_name": "FIFA World Cup",
  "competition_gender": "male",
  "competition_youth": false,
  "competition_international": true,
  "season_name": "2022",
  "match_updated": "2023-08-21T14:00:00.000",
  "match_updated_360": "2023-08-21T14:00:00.000",
  "match_available_360": "2023-08-21T14:00:00.000",
  "match_available": "2023-08-21T14:00:00.000"
}
```

Key fields:
- `competition_id` + `season_id` together form the unique key
- `match_available_360` -- non-null when 360 data is available for that season
- `competition_gender` -- `"male"` or `"female"`
- `competition_international` -- true for national team competitions

The commercial endpoint is `GET https://data.statsbombservices.com/api/v4/competitions`
("StatsBomb API Competitions Specification v4.0.0", last updated 19 August 2021;
Hudl's article links it as "Matches in Competition"). It returns the same fields.
The specification defines the timestamps:

- `match_updated` -- when a match in this competition-season was last updated
- `match_updated_360` -- when the 360 data for a match was last updated
- `match_available` -- when an available match was updated, or a match was made available, whichever is more recent
- `match_available_360` -- the same, for 360 data

---

## Matches

File: `matches/{competition_id}/{season_id}.json`

```json
{
  "match_id": 3869685,
  "match_date": "2022-12-18",
  "kick_off": "15:00:00.000",
  "competition": {
    "competition_id": 43,
    "country_name": "International",
    "competition_name": "FIFA World Cup"
  },
  "season": {
    "season_id": 106,
    "season_name": "2022"
  },
  "home_team": {
    "home_team_id": 779,
    "home_team_name": "Argentina",
    "home_team_gender": "male",
    "home_team_group": "Group C",
    "country": { "id": 11, "name": "Argentina" },
    "managers": [
      {
        "id": 5677,
        "name": "Lionel Scaloni",
        "nickname": null,
        "dob": "1978-05-16",
        "country": { "id": 11, "name": "Argentina" }
      }
    ]
  },
  "away_team": { ... },
  "home_score": 3,
  "away_score": 3,
  "match_status": "available",
  "match_status_360": "available",
  "last_updated": "2023-08-21T14:00:00.000",
  "last_updated_360": "2023-08-21T14:00:00.000",
  "metadata": {
    "data_version": "1.1.0",
    "shot_fidelity_version": "2",
    "xy_fidelity_version": "2"
  },
  "match_week": 7,
  "competition_stage": { "id": 26, "name": "Final" },
  "stadium": { "id": 5164, "name": "Lusail Stadium", "country": { "id": 185, "name": "Qatar" } },
  "referee": { "id": 833, "name": "Szymon Marciniak", "country": { "id": 181, "name": "Poland" } }
}
```

### Data Quality Flags

`metadata` (object on each match; child attributes are optional and the object
is empty for matches not yet `available`):

- `data_version` -- the event-data collection version applied to this match (e.g. `1.0.0`, `1.0.1`, `1.0.2`, `1.0.3`, `1.1.0`). Which optional event fields are populated depends on this value; `1.1.0` is the fullest.
- `shot_fidelity_version` -- `"1"` (basic) or `"2"` (high-fidelity x/y on shots, freeze frames and shot-paired events)
- `xy_fidelity_version` -- `"1"` (standard location granularity) or `"2"` (high-precision x/y coordinates)

### Match status

The open-data specs (Open Data Specification v1.1 and Matches v3.0.0) document
only `match_status`. The commercial **API Matches Specification v6.0.0** (last
updated 10 July 2023) documents four status fields:

| Field | Values |
|---|---|
| `match_status` | `available`, `deleted`, `scheduled`. The final status is `available`, at which point event data can be obtained; only `available` matches are present in the Open Data repository. |
| `match_status_360` | `available`, `scheduled`, `unscheduled`. Not every competition receives 360 data, so a match can be `unscheduled`; `scheduled` means awaiting 360 frames; `available` means ready to download. |
| `play_status` | `Normal`, `Postponed`, `Cancelled`, `Abandoned`, `Forfeited`. `Normal` when the game has been or will be played as planned. |
| `collection_status` | Added in Matches v6.0.0; see the table below. |

Open-data match files also carry `match_status_360` and `last_updated_360`.
Values seen in the open-data match files include `available`, `scheduled`, and
`processing`; `processing` is not in the v6.0.0 list.

`last_updated_360` is the time the match's 360 data was last updated. The v6.0.0
specification says that when QA updates happen this timestamp changes, which
tells customers to download the new data.

`collection_status` values (Matches v6.0.0, Appendix 3):

| Value | Meaning |
|---|---|
| `Unassigned` | Collection has not started |
| `InProgress` | Collection started |
| `WithoutLocation` | Raw collection is done; events are being located on the pitch |
| `WithoutFreezeFrame` | In, or about to be in, the shot freeze-frame collection phase |
| `PendingValidation`, `Validating`, `Invalid`, `WithoutDirection` | Validation phase |
| `Complete` | Collection is done |
| `Postponed` | The match will be played at a later date, not yet defined |
| `NoVidError` | Match footage could not be sourced |
| `IncVidError` | Footage is not complete |
| `PoorVidError` | Poor video quality |
| `ErrorAbandoned` | The match was abandoned mid-game |
| `ErrorCancelled` | The match did not start and the score is not settled for either team |
| `ErrorForfeit` | The match did not start and the score is settled for one team |

### Commercial match fields

The v6.0.0 specification
(`GET https://data.statsbombservices.com/api/v6/competitions/{competition_id}/seasons/{season_id}/matches`)
also lists fields the open-data example above does not show:

| Field | Type | Description |
|---|---|---|
| `attendance` | integer | The number of people in the crowd |
| `behind_closed_doors` | boolean | The game was played behind closed doors, with no spectators |
| `neutral_ground` | boolean | The game was played at a neutral ground |
| `home_team_youth` / `away_team_youth` | boolean | Whether the team is a youth team |
| `home_team_country` / `away_team_country` | `{id, name}` | The team's country of origin |
| `stadium_country` | string | The country the stadium is in |
| `referee_country` | `{id, name}` | The referee's country |
| `home_team_manager` / `away_team_manager` | object | `id`, `name`, `nickname`, `dob`, `country` (`{id, name}`) |

The specification presents the match as a flat list (`home_team`,
`home_team_gender`, `home_team_manager`, `referee_name`, and so on), and calls the
manager a "Data Frame", which is how an R client sees it. The open-data files
nest the same data (`home_team.home_team_id`, `home_team.managers[]`). This page
has not confirmed which shape the commercial JSON uses; check a live response.

Use `last_updated` / `last_updated_360` per match (and the Competitions
`match_updated*` / `match_available*` timestamps) to drive incremental sync —
see `api-endpoints.md`.

### Competition stages

`competition_stage` is an `{id, name}` pair. Stage IDs (from Matches/Events
specs): 1 Regular Season, 2 Play-In Round, 6 Europa League Play-offs –
Semi-finals, 8 MLS Cup – Conference Semi-finals, 9 3rd Qualifying Round,
10 Group Stage, 11 Quarter-finals, 12 Europa League Play-offs – Finals,
13 16th Finals, 14 Promotion Play-offs – Final, 15 Semi-finals, 18 Promotion
Play-offs – Semi-finals, 19 Preliminary Round, 20 2nd Round, 21 Europa League
Play-offs – Quarter-finals, 22 2nd Qualifying Round, 23 MLS Cup – Conference
Finals, 24 Promotion Play-offs – 1st Round, 25 3rd Place Final, 26 Final,
27 Promotion Play-offs – 2nd Round, 28 Play-offs, 29 1st Qualifying Round,
31 Preliminary Round – Semi-finals, 33 8th Finals, 34 1st Phase, 35 Preliminary
Round – Final.

---

## Lineups

File: `lineups/{match_id}.json`

Array of two team objects, each containing the full squad list:

```json
{
  "team_id": 771,
  "team_name": "France",
  "lineup": [
    {
      "player_id": 3009,
      "player_name": "Kylian Mbappe Lottin",
      "player_nickname": "Kylian Mbappe",
      "jersey_number": 10,
      "country": { "id": 78, "name": "France" },
      "cards": [
        {
          "time": "86:24",
          "card_type": "Yellow Card",
          "reason": "Foul Committed",
          "period": 2
        }
      ],
      "positions": [
        {
          "position_id": 23,
          "position": "Center Forward",
          "from": "00:00",
          "to": "41:20",
          "from_period": 1,
          "to_period": 1,
          "start_reason": "Starting XI",
          "end_reason": "Tactical Shift"
        },
        {
          "position_id": 21,
          "position": "Left Wing",
          "from": "41:20",
          "to": null,
          "from_period": 1,
          "to_period": null,
          "start_reason": "Tactical Shift",
          "end_reason": "Final Whistle"
        }
      ]
    }
  ]
}
```

Key details:
- `positions` array tracks every positional change throughout the match
- `to: null` and `to_period: null` mean the player was in that position until the end of the match
- `start_reason` / `end_reason` explain why the position changed (Starting XI, Tactical Shift, Substitution, etc.)
- `cards` array records all cards received during the match
- The lineup includes all players in the squad, not just starters (substitutes have positions starting later)

The commercial Lineups API (v5.0.0) carries more than this open-data shape: team
`formations[]` and `events[]` arrays, and per-player `stats`, `skills` (HOPS) and
substitution counterparts. It does not document `cards`. See
`charting-lineups.md`.

---

## Events

File: `events/{match_id}.json`

Array of all match events, ordered by `index`. See `event-types.md` for the full event type reference.

### Core Event Structure

Every event has these base fields:

```json
{
  "id": "uuid-v4",
  "index": 1,
  "period": 1,
  "timestamp": "00:00:00.000",
  "minute": 0,
  "second": 0,
  "type": { "id": 35, "name": "Starting XI" },
  "possession": 1,
  "possession_team": { "id": 779, "name": "Argentina" },
  "play_pattern": { "id": 1, "name": "Regular Play" },
  "team": { "id": 779, "name": "Argentina" }
}
```

On-ball events additionally have:
- `player` -- the player performing the action
- `position` -- the player's position at the time
- `location` -- [x, y] coordinates on the pitch
- `duration` -- how long the event lasted in seconds
- `related_events` -- UUIDs linking to causally related events
- `under_pressure` -- true if a defender is pressuring the player

### Possession Model

StatsBomb tracks possession sequences. All events within a possession share the same `possession` number and `possession_team`. The counter is not simply incremented each time the ball changes team: the API Events v11.0.0 specification says a new possession starts after a team has shown it has established control of the ball, and "can begin even if the same team has possession of the ball" (for example, a blocked pass that goes out for a throw-in to the same team). `possession_team` is the team that started the possession in control of the ball, and it also appears on opposition events during the possession.

The `play_pattern` describes how the possession began:
- Regular Play, From Corner, From Free Kick, From Throw In, From Goal Kick, From Keeper, From Kick Off, From Counter, Other

### Event Relationships

Events are linked via `related_events` (array of UUIDs). Common relationships:
- Pass -> Ball Receipt (the receipt of the pass)
- Shot -> Goal Keeper (keeper's response to the shot)
- Foul Committed -> Foul Won (the same incident from both perspectives)
- Pressure -> on-ball event (the event being pressured)
- Dribble -> Dribbled Past (the defender's perspective)

### Type-Specific Objects

Each event type can have a nested object with the same lowercase name as the type:
- Shot events have `shot: { ... }`
- Pass events have `pass: { ... }`
- Duel events have `duel: { ... }`
- Carry events have `carry: { ... }`
- Goalkeeper events have `goalkeeper: { ... }`
- Interception events have `interception: { ... }`
- Dribble events have `dribble: { ... }`

---

## 360 Freeze Frames

File: `three-sixty/{match_id}.json`

Available for select matches (primarily 2020+ competitions). This is separate from the per-shot freeze frames embedded in shot events.

```json
{
  "event_uuid": "f651a6c4-55e3-4e0f-a178-59414ba83d6a",
  "visible_area": [
    8.98, 80.0, 41.46, 0.0, 80.34, 0.0, 113.33, 80.0, 8.98, 80.0
  ],
  "freeze_frame": [
    {
      "teammate": true,
      "actor": false,
      "keeper": false,
      "location": [39.21, 44.77]
    },
    {
      "teammate": false,
      "actor": false,
      "keeper": true,
      "location": [118.5, 40.2]
    }
  ]
}
```

### 360 Fields

| Field | Type | Description |
|-------|------|-------------|
| `event_uuid` | string | Links to the `id` of an event in the events file |
| `visible_area` | number[] | Polygon vertices [x1,y1, x2,y2, ...] defining the camera's visible area. It can be empty when the camera was not on the pitch |
| `freeze_frame` | array | Positions of the visible players |

### 360 Freeze Frame Entry

| Field | Type | Description |
|-------|------|-------------|
| `teammate` | boolean | Whether this player is on the same team as the actor |
| `actor` | boolean | Whether this is the player performing the event |
| `keeper` | boolean | Whether this player is a goalkeeper |
| `location` | [x, y] | Player position in StatsBomb coordinates, oriented like the linked event (the actor's team attacks 0 to 120 on x) |
| `player_id` | long | Commercial 360 v3.0.0 only: the StatsBomb player ID, where available |

### Commercial 360 API (v2.0.0 and v3.0.0)

The commercial endpoint is
`GET https://data.statsbombservices.com/api/v3/360-frames/{match_id}`, from the
"StatsBomb API 360 Frames Specification v3.0.0" PDF (last updated 28 October
2026). v3.0.0 added `player_id` to each freeze-frame player where available.
v2.0.0 (12 September 2022, `/api/v2/360-frames/{match_id}`) added these keys to
each frame:

| Field | Type | Description |
|-------|------|-------------|
| `line_breaking_pass` | boolean | `true` if the event was a pass, crossed a defensive line (a row of sufficiently closely spaced defenders), and made sufficient progression towards the centre of the goal |
| `num_defenders_on_goal_side_of_actor` | integer | Count of the visible opposing players whose distance from the goal in the x direction is less than the actor's |
| `distance_to_nearest_defender` | float | Distance (in standard pitch coordinates) from the actor to the nearest visible opponent |
| `ball_receipt_in_space` | boolean | The event was a ball receipt in an area of radius at least 2 yards free of defenders |
| `ball_receipt_exceeds_distance` | integer | 2, 5 or 10: the ball receipt happened in an area of at least that many yards' radius |
| `visible_player_counts` | array | `{team_id, count}` per team: the number of visible players |
| `distances_from_edge_of_visible_area` | array | `{point_id, distance}` per player: distance from the closest edge of the visible area |

The v2.0.0 summary of changes calls one key `ball_receipt_space`; its field
table, and v3.0.0, have `ball_receipt_in_space` and
`ball_receipt_exceeds_distance`. The open-data example above shows none of these
keys.

Caveats from the specification (360 data is mostly collected from broadcast
video):

- Not all 22 players will be visible in a frame.
- `visible_area` is not available for every frame, and can be empty.
- Not every event in a match receives a 360 frame.
- Some events lack a player marked as `actor`.
- In rare cases `keeper` refers to the keeper on the actor's own team without
  that player being marked as a `teammate`.
- Player locations can lie outside the visible area where a collector placed
  them by hand.

### 360 vs Shot Freeze Frame

| Feature | Shot Freeze Frame | 360 Freeze Frame |
|---------|-------------------|-------------------|
| Available on | Shot events only | Most events, for 360 matches (not every event gets a frame) |
| Player identity | Named (player id + name) | Open data: anonymous (teammate/actor/keeper flags only). Commercial v3.0.0: `player_id` where available |
| Position info | Includes position name | No position info |
| File location | Embedded in `shot.freeze_frame` | Separate `three-sixty/` file |
| Visible area | Not provided | Polygon defining camera coverage |

---

## What Makes StatsBomb Data Unique

### 1. Carries
StatsBomb infers "carry" events between other on-ball events, creating a continuous chain of possession. Most other providers only record discrete actions (pass, shot, tackle) without the movements between them.

### 2. Possession Chains
Every event is tagged with a `possession` sequence number and `possession_team`, making it easy to reconstruct full possession sequences without custom logic.

### 3. 360 Freeze Frames
For supported matches, most events have an associated freeze frame showing the visible player positions -- not just shots. The 360 specification says not every event receives a frame. This enables spatial analysis of pressing, defensive shape, and passing options.

### 4. Shot Freeze Frames
Even without 360 data, all shots include freeze frames showing every player's position at the moment of the shot. This is critical for their xG model and enables advanced shot analysis.

### 5. Pressure Events
StatsBomb explicitly records defensive pressure events, allowing analysis of pressing intensity and pressing triggers.

### 6. Detailed Positional Tracking
Lineups track every positional change (tactical shifts, substitutions) with precise timestamps, enabling formation analysis at any point in the match.

### 7. High-Precision Coordinates
Version 2 data (`xy_fidelity_version: "2"`) provides high-precision x/y coordinates on the StatsBomb 120x80 yard pitch.

### 8. Play Pattern Attribution
Every event is tagged with how the current possession started (counter-attack, set piece, etc.), enabling analysis by attacking pattern.

---

## Data Versions

Each match's `metadata` reports the collection versions applied to it. The
values you may see, side by side:

| Field | Value | What this match contains |
|-------|-------|--------------------------|
| `data_version` | `1.0.0` | Core event set, no carry events |
| `data_version` | `1.1.0` | Full event set including carries and the additional event attributes described on this page and in `event-types.md` |
| `shot_fidelity_version` | `"1"` | Shots at standard location granularity |
| `shot_fidelity_version` | `"2"` | Shots, their freeze frames, and shot-paired events at high-precision x/y |
| `xy_fidelity_version` | `"1"` | Standard x/y location granularity |
| `xy_fidelity_version` | `"2"` | High-precision x/y coordinates |

The commercial Matches v6.0.0 specification lists `data_version` values `1.0.0`
to `1.1.0` and `shot_fidelity_version` `1` and `2` in its metadata history. It
does not mention `xy_fidelity_version`.

Two numbering schemes exist for the event-data change log. The Open Data Events
v4.0.0 specification numbers it like `metadata.data_version` (Carry arrives in
1.1.0). The commercial API Events specification (v11.0.0 and v12.0.0), in its
"Data Version Change Log", numbers the same history like the Events API
versions: Carry in "Data Version 4.0.0", the camera deprecation in "1.4.0", the
OBV fields in "6.0.0", the shot Z coordinate in "5.0.0", the Phases of Play
fields in "11.0.0" and the players-bypassed fields in "12.0.0". The log says its data version "is found in the API Events
Feed", but the specification does not name a field for it. Do not compare the
two schemes' numbers directly.
