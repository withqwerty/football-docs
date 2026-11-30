---
source_type: curated
source_url: https://support.hudl.com/s/article/data-specifications
archived_url: https://web.archive.org/web/20261130174448/https://support.hudl.com/s/article/data-specifications?language=en_US
upstream_version: "0.1.2"
crawled_at: null
---

# StatsBomb Live Analysis Platform (live data API)

Hudl StatsBomb's live product is a separate API from the commercial REST feeds
in `api-endpoints.md`. It is a **GraphQL** API with queries and subscriptions,
its own authentication, and its own field names and event vocabulary. Access is
licensed separately; Hudl says to discuss it with its Sales or Customer Success
teams.

Sources, both read on 30 November 2026:

1. **"Hudl Statsbomb Live Analysis Platform Data Specification"** PDF (Drive
   title "Statsbomb Live Data API Glossary"), last updated 13 November 2024,
   API v0.1.2. Hudl's
   [data specifications article](https://support.hudl.com/s/article/data-specifications)
   links it as "Live Data Specification".
2. **"Hudl Statsbomb Live Analysis Platform Guide"** at
   <https://live-data-api-guide.statsbomb.com/>, including its raw schema
   export (`api-reference/live-data-api-schema.html`) and its annotated
   `live_match_event` page (`api-reference/live-match-event-graph-schema.html`,
   called "the event graph page" below). The guide has no version or date
   stamp.

Where the two disagree, this page says so.

## Access

| Item | Value |
|---|---|
| GraphQL endpoint | `https://live-api.statsbomb.com/v1/graphql` |
| Subscriptions | `wss://live-api.statsbomb.com/v1/graphql` (the guide's Python example, `gql` `WebsocketsTransport`) |
| Token endpoint | `POST https://live-api.statsbomb.com/v1/token`, JSON body `{"client_id": "...", "client_secret": "..."}` |
| Token response | `{"access_token": "...", "token_type": "Bearer", "expires_in": 86400}` |
| Request header | `Authorization: Bearer <access_token>` on every request |

- The client ID and secret come from Hudl StatsBomb Customer Success and are
  unique to each customer.
- A token lasts 24 hours (`expires_in` 86400 seconds). Get a new one each day;
  the guide does not describe a refresh token.
- The guide does not name the websocket subprotocol. Its Python example passes
  the `Authorization` header to the websocket transport. The PDF suggests
  `subscriptions-transport-ws` for JavaScript subscriptions and `graphql-tag` for
  queries, and `graphql-python/gql` for Python (the guide pins `gql` v3.0.0a5).
  It says R's `ghql` can query but knows of no R subscription support.
- The schema export shows a Hasura-style API (`*_bool_exp`, `*_order_by`,
  `*_select_column` types and a `@cached` directive described as "Hasura Cloud
  only").

## Root fields

The schema export's `query_root` and `subscription_root` both have these ten
fields:

| Field | What it holds |
|---|---|
| `live_area` | `area_id`, `area_code`, `area_name` (used to represent match locations) |
| `live_competition_season` | The competitions and seasons you have access to |
| `live_match` | Scheduled and played matches |
| `live_lineup` | Players in match line-ups, with identity and profile fields |
| `live_match_event` | Every event of live and played matches |
| `live_player_match_aggregated_stat` | Per-player, per-match statistics |
| `live_player_season_aggregated_stat` | Per-player, per-season statistics |
| `live_player_team_season_aggregated_stat` | Per-player, per-team, per-season statistics |
| `live_team_match_aggregated_stat` | Per-team, per-match statistics |
| `live_team_season_aggregated_stat` | Per-team, per-season statistics |

The guide also documents:

- **`live_squad`** — "the players currently playing for each team, even those
  not in a current match lineup", with example queries. It is **not** in the
  schema export, so it is unclear whether it is still available.
- **`live_simulate_match(args: {match_id, kickoff, speed})`** — a subscription
  that replays a match's events as if it were being played from `kickoff`
  (`speed` 1.0 = real time, 2.0 = twice as fast). The guide says it "is not
  currently an exact replica" of a live game: events may arrive incomplete and
  be updated later, or be deleted and replaced. It is also not in the schema
  export.

The guide's overview page describes `live_lineup` as "match schedules and general
information about each match (attendance, weather, etc)", which is what
`live_match` holds; its own line-up page describes `live_lineup` as line-up and
identity data. The schema matches the line-up page.

## Querying

Hasura-style arguments on every root field: `where`, `order_by`, `limit`,
`offset`, `distinct_on`.

- `where` operators: `_eq`, `_neq`, `_gt`, `_lt`, `_gte`, `_lte`, `_in`, `_nin`,
  `_is_null`, `_like`, `_nlike`, `_ilike`, `_nilike`, `_similar`, `_nsimilar`,
  `_regex`, `_nregex`, `_iregex`, `_inregex`, combined with `_and`, `_or`,
  `_not`.
- **`_eq` and `_neq` do not return rows with null values.** Use `_is_null` to
  match nulls.
- `distinct_on: player_id` is the guide's way to get one row per player from
  `live_lineup`, because a player appears in every line-up they were in.

Limits stated by the guide:

| Limit | Value |
|---|---|
| Events per query | 4,200 (enough for a whole match) |
| Rows per aggregated-stats query | 200 |
| Events per subscription update | 50 by default; set `limit` to change it |

The guide states no rate limit. Some fields (player, team and match metadata)
are not available in subscriptions, and requesting them returns an error.

## How events are delivered

The guide's points on near-real-time delivery:

- Events are published as early as possible and **updated later** as more data
  arrives (for example `xg` on a shot). Corrections are rarer but happen during
  and soon after a match. An event can also be **deleted and replaced**.
- `status` is null until the event has all its accompanying data, then
  `"COMPLETE"`. The event graph page says it is "either null or COMPLETE"; the
  raw schema types it as a custom scalar `event_status`.
- `finished` is `true` when the event is `COMPLETE` **and** every earlier event
  in that match period is complete. The latest `finished` event marks the point
  up to which the match is fully captured.
- `index` **resets to 1 at the start of each period** and **can change**,
  because events can arrive out of order. Order by `period` and `index` for
  match sequence; order by `updated_at` to see which events changed (most
  useful with subscriptions).
- A subscription update returns the latest events up to its limit, which can
  include events already received.
- The PDF (v0.1.2) adds `match_clock_paused` on stoppage events: when `true`,
  the match clock (`timestamp`) resumes from the stoppage event's timestamp.

## `live_match_event`

Fields in the schema export (types as given there):

| Group | Fields |
|---|---|
| Identity | `id` (uuid), `match_id`, `competition_id`, `season_id`, `team_id`, `opposition_id`, `player_id`, `recipient_id`, `replacement_id` |
| Sequence and time | `period` (smallint), `index`, `minute`, `second`, `timestamp` (time), `next_period`, `match_clock_paused`, `created_at`, `updated_at` |
| Delivery | `status` (`event_status`), `finished` |
| Classification | `name`, `type`, `outcome`, `technique`, `body_part`, `height`, `card`, `position`, `formation` |
| Location | `start_x`, `start_y`, `start_z`, `end_x`, `end_y`, `end_z` (Float), `distance_to_own_goal`, `distance_to_opponents_goal`, `duration` |
| Shot | `xg` (float8), `freeze_frame` (jsonb), `first_time`, `aerial_won`, `from_open_play`, `from_set_piece`, `from_corner`, `from_free_kick`, `from_throw_in` |
| Line-ups | `lineup` (jsonb) |
| Scores | `goal_for`, `goal_against` (team IDs) |
| Flags | `advantage`, `assist`, `backheel`, `defensive`, `deflection`, `key_pass`, `no_touch`, `nutmeg`, `off_camera`, `offensive`, `overrun`, `penalty`, `recovery_failure`, `save_block` |
| Zone flags | `in_*`, `inside_*`, `into_*` and `from_*` (below) |

Field notes from the PDF and the guide:

- `period`: 1 first half, 2 second half, 3 third period, 4 fourth period,
  5 penalty shoot-out. `minute` resets to 45 at half-time and 90 at the start of
  extra time.
- `created_at` and `updated_at` are UTC: when StatsBomb recorded and last
  updated the event (for example, `updated_at` changes if a pass's `key_pass`
  attribute is modified).
- `period` 3 and 4 are the first and second halves of extra time (event graph
  page).
- `end_x`, `end_y` and `duration` apply only to pass and shot events, and
  `end_z` only to shots (event graph page). `start_z` is a height in yards.
- `duration`: the PDF says seconds; the event graph page says "length in
  milliseconds". The unit is therefore unclear; check a live response.
- `key_pass`: "true if the pass directly led to a shot". `assist`: "true if the
  pass or shot was an assist to a goal" (event graph page).
- `offensive`: the event graph page limits it to block, ball-recovery and
  foul-committed events, performed while in possession.
- `goal_for` is the team scoring a goal (or whose opponent scored an own goal);
  `goal_against` is the team conceding. The PDF offers these "for the purpose of
  score calculations".
- `off_camera`: "true if the broadcast video feed wasn't usable for this part
  of the game". The event graph page says such events "are inferred by
  collectors on a best-efforts basis ... but should not be relied upon for
  analysis purposes".
- `xg` is the "Hudl Statsbomb expected goals value calculated for the shot".
- `freeze_frame` objects: the PDF (Appendix 3) lists `x`, `y`, `player` (the
  player's name, a string), `teammate` and `goalkeeper`; the event graph page
  lists `x`, `y`, `teammate` and `goalkeeper` only.
- `lineup` objects: the PDF (Appendix 4) lists `player-id` (with a hyphen) and
  `position` (a string such as `"RWB"`); the event graph page lists
  `position` and `player_id`.
- The event graph page also lists `match`, `player` and `team` JSON objects
  (`match_id`, `match_name`, `match_date`, home and away team IDs; `player_id`,
  `player_name`; `team_id`, `team_name`), "not available in a subscription".
  They are not in the raw schema export.
- `formation` is a string in the schema; the PDF's example is `4-4-2`.
- Coordinates use the 120 × 80 StatsBomb pitch (PDF Appendix 2, which is an
  image). The PDF types `start_x`/`start_y`/`start_z` as integer; the schema
  types them as Float, and the guide's example has `start_x: 52.95`.

### Zone flags (v0.1.1)

| Pattern | Meaning |
|---|---|
| `in_<zone>` | The event started or ended in the zone |
| `inside_<zone>` | The event started and ended in the zone |
| `into_<zone>` | The event started outside the zone and ended inside it |
| `from_penalty_box`, `from_six_yard_box` | The event started in that box |

Zones: `final_third`, `attacking_half`, `defensive_half`, `defensive_third`
(all relative to the team), and `penalty_box`, `six_yard_box` (the opposition's).
The schema has `into_attacking_half`; the PDF does not list it. The PDF gives
`inside_defensive_half` the same description as `into_defensive_half` ("started
outside ... and ended inside it"), which looks like a copying error.

Shot context flags (v0.1.1): `from_set_piece`, `from_corner`, `from_free_kick`,
`from_throw_in` — `true` if the shot "occurred shortly after" that kind of set
piece. The PDF does not define "shortly". The schema and guide also have
`from_open_play`, which the PDF does not describe.

### Event names

`name` is kebab-case, not the regular API's `{id, name}` type object. The PDF
and the guide list the same 30 names:

| Name | Description |
|---|---|
| `bad-behaviour` | A player receives a card due to an infringement outside of play |
| `ball-receipt` | The receipt or intended receipt of a pass |
| `ball-recovery` | An attempt to recover a loose ball |
| `block` | Blocking the ball by standing in its path |
| `clearance` | A defending player clears the danger without intending to find a teammate |
| `dispossessed` | Player loses the ball to a tackle without attempting a dribble |
| `dribble` | An attempt to beat an opponent |
| `dribble-past` | Player is dribbled past by an opponent |
| `duel` | A 50-50 contest between two opposing players |
| `end-stoppage` | The end of a stoppage |
| `fifty-fifty` | Two players challenging to recover a loose ball |
| `foul-committed` | Any infringement penalised as foul play by a referee |
| `foul-won` | A player wins a free kick or penalty after being fouled |
| `goal-keeper` | Goalkeeper actions |
| `half-end` | Referee whistle to end a match period |
| `half-start` | Referee whistle to start a match period |
| `interception` | Preventing an opponent's pass from reaching a teammate |
| `miscontrol` | Player loses the ball due to a bad touch |
| `out` | Ball goes out of play |
| `own-goal-against` | An own goal scored against the team |
| `own-goal-for` | An own goal scored for the team |
| `pass` | Ball passed between teammates |
| `player-off` | A player goes or is carried off without a substitution |
| `player-on` | A player returns after a `player-off` |
| `referee-ball-drop` | Referee drops the ball after an injury stoppage |
| `shot` | An attempt to score a goal |
| `starting-xi` | The starting 11, their positions and the formation |
| `stoppage` | A stop in play due to an injury or review |
| `substitution` | A player is replaced |
| `tactical-shift` | A change of formation or positions |

The guide's Python example output also contains `match-status` events, which
neither list includes. The regular API's `carry`, `pressure` and `shield`
events have no equivalent in either list.

### Attribute values by event (PDF)

Values are kebab-case strings, not `{id, name}` objects. The PDF writes a few
in other cases (`Touched In`, `Recovery`, `Throw-in`); those are copied as
printed.

| Event | Attribute | Values |
|---|---|---|
| `bad-behaviour`, `foul-committed` | `card` | `no-card`, `yellow-card`, `second-yellow`, `red-card` |
| `ball-receipt` | `outcome` | `complete` |
| `ball-recovery` | `offensive`, `recovery_failure` | booleans |
| `block` | `deflection`, `offensive`, `save_block` | booleans |
| `clearance` | `body_part` | `head`, `left-foot`, `right-foot`, `other` |
| `dribble` | `outcome` | `complete` (only value listed) |
| `dribble` | `no_touch`, `nutmeg`, `overrun` | booleans |
| `duel` | `type` | `aerial-lost`, `tackle` |
| `duel` | `outcome` | `lost`, `won`, `lost-in-play`, `lost-out`, `success`, `success-in-play`, `success-out` |
| `fifty-fifty` | `outcome` | `success-to-opposition`, `success-to-team`, `won` (the PDF says `won` "returns 2 players": the first won, the second lost) |
| `foul-committed` | `type` | `backpass-pick`, `dangerous-play`, `dive`, `foul-out`, `handball`, `offside`, `open-play`, `regular`, `six-seconds` |
| `foul-committed` | `offensive`, `advantage`, `penalty` | booleans |
| `foul-won` | `advantage`, `defensive`, `penalty` | booleans |
| `goal-keeper` | `position` | `moving`, `prone`, `set` |
| `goal-keeper` | `technique` | `diving`, `standing` |
| `goal-keeper` | `body_part` | `both-hands`, `chest`, `head`, `left-foot`, `left-hand`, `right-foot`, `right-hand` |
| `goal-keeper` | `type` | `collected`, `goal-conceded`, `keeper-sweeper`, `penalty-conceded`, `penalty-saved`, `penalty-saved-to-post`, `punch`, `save`, `shot-faced`, `shot-saved`, `shot-saved-off-target`, `shot-saved-to-post`, `smother` |
| `goal-keeper` | `outcome` | `claim`, `clear`, `fail`, `lost-in-play`, `lost-out`, `no-touch`, `punched-out`, `saved-twice`, `second-effort`, `success`, `success-in-play`, `Touched In`, `Touched Out`, `Won` |
| `half-end` | `next_period` | `1`-`5` |
| `stoppage` | `type` | `injury`, `other`, `review`, `stoppage` |
| `interception` | `outcome` | `lost-in-play`, `lost-out`, `success-in-play`, `success-out`, `won` |
| `miscontrol` | `aerial_won` | boolean |
| `pass` | `body_part` | `drop-kick`, `head`, `keeper-arm`, `left-foot`, `no-touch`, `other`, `right-foot` |
| `pass` | `height` | `ground`, `low`, `high` |
| `pass` | `outcome` | `complete`, `incomplete`, `out`, `pass-offside` |
| `pass` | `type` | `aerial-won`, `corner`, `first-time`, `free-kick`, `goal-kick`, `handball`, `interception`, `kick-off`, `open-play`, `Recovery`, `regular`, `Throw-in` |
| `pass` | `technique` | `inswinging`, `outswinging`, `straight`, `through-ball` |
| `pass` | `assist`, `backheel`, `deflection` | booleans; `recipient` is the player ID of the (intended) recipient |
| `shot` | `body_part` | `head`, `left-foot`, `other`, `right-foot` |
| `shot` | `technique` | `backheel`, `diving-header`, `half-volley`, `lob`, `normal`, `overhead-kick`, `volley` |
| `shot` | `type` | `corner`, `first-time`, `free-kick`, `kick-off`, `open-play`, `penalty`, `redirect`, `save-attempt` |
| `shot` | `outcome` | `blocked`, `fail`, `goal`, `off-t`, `post`, `saved`, `saved-off-t`, `saved-to-post`, `wayward`, `won` |
| `substitution` | `replacement_id` | the player coming on |
| `tactical-shift` | `lineup`, `formation` | new positions and formation |

Spec quirks to allow for:

- Several values have no description in the PDF (for example `success`,
  `open-play`, `regular`, `fail`, `won` on shots, `redirect`, `save-attempt`),
  so their meaning is not documented.
- The PDF describes `shot-saved-off-target` as a save from a shot "that was
  going on target", the opposite of the regular API's wording.
- The PDF lists `assist` under `pass` only ("Added if the pass was an assist to
  a goal"), and does not describe `key_pass`; the event graph page defines both
  (see the field notes above).
- The PDF writes the location fields as `start-x`, `start-y`, `start-z` in one
  table; the schema uses `start_x`, `start_y`, `start_z`.

Appendix 1 of the PDF lists the same positions as the regular API:

| Number | Abbreviation | Position |
|---|---|---|
| 1 | GK | Goalkeeper |
| 2 | RB | Right Back |
| 3 | RCB | Right Center Back |
| 4 | CB | Center Back |
| 5 | LCB | Left Center Back |
| 6 | LB | Left Back |
| 7 | RWB | Right Wing Back |
| 8 | LWB | Left Wing Back |
| 9 | RDM | Right Defensive Midfield |
| 10 | CDM | Center Defensive Midfield |
| 11 | LDM | Left Defensive Midfield |
| 12 | RM | Right Midfield |
| 13 | RCM | Right Center Midfield |
| 14 | CM | Center Midfield |
| 15 | LCM | Left Center Midfield |
| 16 | LM | Left Midfield |
| 17 | RW | Right Wing |
| 18 | RAM | Right Attacking Midfield |
| 19 | CAM | Center Attacking Midfield |
| 20 | LAM | Left Attacking Midfield |
| 21 | LW | Left Wing |
| 22 | RCF | Right Center Forward |
| 23 | ST | Striker |
| 24 | LCF | Left Center Forward |
| 25 | SS | Secondary Striker |

`live_match_event.position` is **not** the player's position: the event graph
page defines it as the goalkeeper's positioning before a shot (`moving`,
`prone`, `set`), the same values the PDF lists for `goal-keeper` events. Player
positions appear in `lineup` objects, as strings such as `"RWB"`.

## `live_match`

Schema fields: `match_id`, `match_name`, `match_date` (date),
`match_local_kick_off` (time), `match_week`, `competition_id`, `season_id`,
`license_competition_id`, `license_season_id`, `round_id`, `round_type_name`,
`match_home_team_id`, `match_home_team_name`, `match_away_team_id`,
`match_away_team_name`, `match_home_score`, `match_away_score`,
`match_home_penalty_score`, `match_away_penalty_score`, `match_attendance`,
`match_behind_closed_doors`, `match_neutral_ground`, `match_play_status`
(e.g. `"Normal"` in the guide), `match_weather`, `stadium_id`, `stadium_name`.

Scores are null before the match in the guide's examples.

## `live_lineup` and `live_competition_season`

`live_lineup` schema fields: `match_id`, `team_id`, `team_name`, `player_id`,
`player_name`, `player_firstname`, `player_lastname`, `player_nickname`,
`player_date_of_birth`, `player_country_of_birth` (Int), `player_nationality`
(Int, a country ID), `player_height`, `player_weight`, `player_preferred_foot`
(e.g. `"Right"`, `"Both"`), `player_is_female`, `player_lineup_selection_type`,
`lineup_jersey`, `license_competition_id`, `license_season_id`. The guide
recommends filtering by `match_id` for speed. The meaning and values of
`player_lineup_selection_type` are not documented.

`live_competition_season` schema fields: `competition_id`, `competition_name`,
`competition_is_female`, `season_id`, `season_name`, `area_id`,
`license_competition_id`, `license_season_id`.

## Aggregated statistics

All five aggregated-stat tables are long-format rows: `competition_id`,
`season_id`, the relevant subset of `match_id`, `player_id` and `team_id`,
`stat_name` (String) and `value` (float8). `value` is "the sum or ratio" for the
statistic; ratios are 0-1 (the guide's example has `pass-success-ratio`
0.8966 and `possession` 0.7845).

The guide's examples use these `stat_name` values: `passes-attempted`,
`pass-success-ratio`, `goals`, `possession`, `shots`. **No source lists every
`stat_name` key.** The PDF lists the statistics by display name only, as
"calculated about each match in real-time split by player and team". Its table
has 33 rows:

| Statistic | Kind | Category | PDF description |
|---|---|---|---|
| Accurate Passes | count | Passes and ball progression | Completed passes |
| Aerial Success | ratio | Duels | Ratio of successful aerials |
| Aerials Won | count | Duels | Aerial challenges won |
| Clearances | count | Defensive | Clearances |
| Corner Accuracy | ratio | Set pieces, passes and ball progression | Ratio of corners that went to one of the taker's teammates |
| Corners | count | Set Pieces | Corners awarded (team) |
| Defensive Aerials | count | Defensive | Aerials in the defensive half |
| Dispossessed | count | Ball Losses, Dribbles | Dispossessions |
| Dribble Attempted | count | Dribbles | Attempted dribbles |
| Dribble Success | ratio | Dribbles | Ratio of successful dribbles |
| Dribbled Past | count | Defensive, Dribbles, Duels | Times a player was dribbled past (player) |
| Fouls | count | Defensive, Fouls | Fouls (team) |
| Fouls won/committed | count | Defensive, Fouls | Fouls won or committed (player) |
| Goals | count | Goals | Goals |
| Interceptions | count | Defensive | Interceptions |
| Key Passes | count | Passes and ball progression | Passes that led directly to a shot or goal (player) |
| Offensive Aerials | count | Duels | Aerials in the attacking half |
| Offsides | count | Ball Losses, Dribbles | Offsides |
| Pass Success | ratio | Passes and ball progression | Ratio of successful passes |
| Possession | — | Passes and ball progression | Team passes ÷ all passes (team) |
| Red cards | count | Fouls, Cards | Red cards |
| Shots | count | Shots | Shots, excluding own goals |
| Shots blocked | count | Shots | Blocked shots |
| Shots off target | count | Shots | Off-target shots |
| Shots on Target | count | Shots | On-target shots |
| Shots on woodwork | count | Shots | Shots that hit the bar or post |
| Successful Dribble | count | Dribbles | Completed dribbles |
| Successful Tackles | count | Defensive | Successful tackles |
| Tackle Success | ratio | Defensive | Ratio of successful tackles |
| Tackles Attempted | count | Defensive | All tackles attempted |
| Total Passes | count | Passes and ball progression | All passes attempted |
| Touches | count | (none given) | All touches of the ball |
| Yellow cards | count | Fouls, Cards | Yellow cards |

"(team)" or "(player)" marks the rows the PDF describes for one side only; the
rest say "for each team/player". The PDF table header separates counts from
ratios; Possession sits in the count column but is described as a ratio. Live
possession is a share of passes, not of time, so it may not match a
time-based possession figure.

## Version history (PDF Appendix 5)

| Version | Change |
|---|---|
| 0.1.2 | `match_clock_paused` on stoppage events |
| 0.1.1 | Shot attributes (`from_set_piece`, `from_corner`, `from_free_kick`, `from_throw_in`) and the zone flags |
| 0.1.0 | Initial version |

The PDF says the data version "is found in the API Match Feed", but neither
source names a version field.

## Open questions

These are not answered by either source:

- **Are live IDs the same as the regular API's IDs?** The guide calls them
  Hudl StatsBomb unique IDs. Its examples have `competition_id` 2 with
  `season_id` 235, and an MLS match with `competition_id` 44 and `season_id` 106,
  which look like regular-API numbering, but player IDs such as 20, 24 and 381.
  The commercial Player Mapping endpoint (`player-mapping.md`) crosswalks a
  "StatsBomb Live system" ID space (`live_player_id`, `live_team_id`,
  `live_match_id`) and an offline one; neither source says whether that Live
  system is this platform.
- **What are `license_competition_id` and `license_season_id`?** They sit on
  `live_match`, `live_lineup` and `live_competition_season` beside
  `competition_id` and `season_id`, and the guide filters squads by
  `license_competition_id: 2`, but no definition is given.
- **Is `live_squad` still available?** It is in the guide but not in the schema
  export.
- **What is `match-status`?** It appears in a guide example but in neither event
  list.
- **What are the full `stat_name` keys?** Only five appear in examples; the PDF
  gives display names.
- **What does `player_lineup_selection_type` hold?** Not documented.
- **Which websocket subprotocol do subscriptions use, and is the token sent in
  the connection headers or a `connection_init` payload?** The guide shows
  headers only.

## Stale parts of the guide

- The JavaScript and R pages contain an unfilled template placeholder for the
  endpoint (`<%= config[:endpoint] %>`) and older root-field names
  (`live_competition`, `statsbomb_competition`) that are not in the schema
  export. The line-up page's team examples use `statsbomb_team`, also not in
  the export.
- The aggregated-stats page says a player "has completed 18 passes" for a
  `passes-attempted` value of 18.
- Some date-range examples have the bounds the wrong way round (`_lt:
  "2021-10-15"` with `_gte: "2021-10-16"`).
