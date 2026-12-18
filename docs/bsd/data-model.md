---
source_url: https://sports.bzzoiro.com/api/schema/
source_type: curated
upstream_version: football v2
crawled_at: 2026-12-01
---

# BSD football API v2 data model

Selected BSD (Bzzoiro Sports Data) football v2 response fields, checked on 2026-12-01.
**Table types are the types observed in the sampled responses, not exhaustive
schemas or non-null guarantees.** A field seen only as null is listed as null.
`[]` marks an array element, and paths start at the response root.

Sources: the public [OpenAPI schema](https://sports.bzzoiro.com/api/schema/),
the [BSD docs](https://sports.bzzoiro.com/docs/) and the structural evidence in
`data/bsd-observations.json`. No raw API responses are reproduced. Odds,
predictions and other betting endpoints are out of scope.

## BSD paginated list envelope

BSD football v2 list endpoints such as `GET /api/v2/leagues/`, `/api/v2/events/`, `/api/v2/teams/` and `/api/v2/transfers/` wrap results in a limit/offset envelope. Types observed on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `count` | integer | Total rows matching the filters |
| `next` | string | URL of the next page; null on the last page |
| `previous` | null | URL of the previous page; observed only as null on the first page |
| `results` | array | Page of objects |

Page with `limit` (default 50, maximum 200) and `offset`. Some sub-resources use their own keys instead of `results`, for example `events` on `/api/v2/events/live/`, `players` on `/api/v2/teams/{id}/squad/` and `player_stats` on `/api/v2/events/{id}/player-stats/`.

## BSD leagues and seasons

`GET /api/v2/leagues/{id}/` returns a competition with its current season and stages. Types observed for league 1 (Premier League) on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `id` | integer | BSD league ID |
| `name` | string | Competition name |
| `country` | string | Country or region name |
| `is_women` | boolean | Women's competition flag |
| `is_active` | boolean | Whether the competition is currently synced |
| `current_season.id` | integer | BSD season ID |
| `current_season.name` | string | Season name |
| `current_season.year` | integer | Season start year |
| `current_season.start_date` | string | Season start date |
| `current_season.end_date` | string | Season end date |
| `current_season.is_current` | boolean | Current-season flag |
| `current_season.stages[].stage` | string | Stage key, for example `regular-season` |
| `current_season.stages[].stage_name` | string | Stage display name |
| `current_season.stages[].matches` | integer | Matches in the stage |
| `current_season.stages[].rounds` | integer | Rounds in the stage |
| `current_season.stages[].start_date` | string | Stage start date |
| `current_season.stages[].end_date` | string | Stage end date |

`GET /api/v2/leagues/{id}/seasons/` lists every season of the competition in `seasons[]` with the same season fields.

## BSD league standings

`GET /api/v2/leagues/{id}/standings/` returns the table for the current season. Types observed for league 1 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `league_id` | integer | BSD league ID |
| `season.id` | integer | Season the table belongs to |
| `grouped` | boolean | True when the competition has group tables |
| `zones[].key` | string | Zone key |
| `zones[].label` | string | Zone label, for example a qualification or relegation place |
| `zones[].from` | integer | First table position in the zone |
| `zones[].to` | integer | Last table position in the zone |
| `standings[].position` | integer | Table position |
| `standings[].team_id` | integer | BSD team ID |
| `standings[].team_name` | string | Team name |
| `standings[].played` | integer | Matches played |
| `standings[].won` | integer | Wins |
| `standings[].drawn` | integer | Draws |
| `standings[].lost` | integer | Losses |
| `standings[].gf` | integer | Goals for |
| `standings[].ga` | integer | Goals against |
| `standings[].gd` | integer | Goal difference |
| `standings[].pts` | integer | Points |
| `standings[].xgf` | number | Expected goals for |
| `standings[].xga` | number | Expected goals against |
| `standings[].xgd` | number | Expected goal difference |
| `standings[].xg_games` | integer | Matches that contributed xG to `xgf` and `xga` |
| `standings[].form` | string | Recent results string |
| `standings[].live` | boolean | True while the team has a match in progress |
| `standings[].zone` | null / object | Zone object, or null outside any zone |

## BSD match (event) object

`GET /api/v2/events/{id}/` returns one football match. List items in `GET /api/v2/events/` have the same shape. Types observed for event 209645 (a finished Premier League match) on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `id` | integer | BSD event ID |
| `league_id` | integer | BSD league ID |
| `season_id` | integer | BSD season ID |
| `home_team_id` | integer | Home team BSD ID |
| `home_team` | string | Home team name |
| `away_team_id` | integer | Away team BSD ID |
| `away_team` | string | Away team name |
| `home_coach_id` | integer | Home manager BSD ID |
| `away_coach_id` | integer | Away manager BSD ID |
| `referee_id` | integer | Referee BSD ID |
| `venue_id` | integer | Venue BSD ID |
| `event_date` | string | Kick-off, ISO 8601 UTC |
| `status` | string | `upcoming`, `live`, `finished`, `cancelled`, `postponed` or `unresolved` |
| `replaced_by` | null | Event ID of the rescheduled match when this one was replaced; null otherwise |
| `round_number` | integer | Round number |
| `round_name` | string | Round name; empty string for league matchdays |
| `stage` | string | Stage key |
| `round_label` | string | Display label combining stage and round |
| `period` | string | Match period, for example `FT` |
| `current_minute` | integer | Last match minute seen |
| `home_score` | integer | Home goals |
| `away_score` | integer | Away goals |
| `home_score_ht` | integer | Home goals at half-time |
| `away_score_ht` | integer | Away goals at half-time |
| `penalty_shootout` | null | Shoot-out score, or null |
| `extra_time_score` | null | Extra-time score, or null |
| `is_local_derby` | boolean | Local derby flag |
| `is_neutral_ground` | boolean | Neutral venue flag |
| `travel_distance_km` | integer | Away team travel distance in km |
| `weather.description` | string | Weather description at kick-off |
| `weather.temperature_c` | integer | Temperature in °C |
| `weather.wind_speed` | number | Wind speed |
| `attendance` | null | Attendance; null when not reported |
| `live_websocket` | boolean | Match is covered by the live WebSocket feed |
| `websocket_plus` | boolean | Match has per-action live coverage with pitch coordinates |
| `highlights[].url` | string | Video highlight URL |
| `head_to_head.total_matches` | integer | Previous meetings counted in the head-to-head summary |
| `has_xg` | boolean | Match has xG data |
| `previous_leg_event_id` | null | First-leg event ID in two-legged ties; null otherwise |

Filter `GET /api/v2/events/` with `league_id`, `season_id`, `team_id`, `team_name`, `status`, `date_from` and `date_to`. A v2 endpoint returns HTTP 400 for any query parameter it does not accept, and lists the accepted ones in `accepted_parameters`.

## BSD live matches

`GET /api/v2/events/live/` returns matches in progress in `events[]`, in a compact shape. Types observed on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `count` | integer | Number of live matches |
| `events[].id` | integer | BSD event ID |
| `events[].league_name` | string | Competition name |
| `events[].status` | string | Match status |
| `events[].period` | string | Current period |
| `events[].current_minute` | integer | Current minute |
| `events[].home_score` | integer | Home goals |
| `events[].away_score` | integer | Away goals |
| `events[].last_updated` | string | Last update time, ISO 8601 UTC |

## BSD match incidents

`GET /api/v2/events/{id}/incidents/` returns goals, cards, substitutions and other incidents in `incidents[]`. Different incident types carry different fields. Types observed for event 209645 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `incidents[].type` | string | Incident type |
| `incidents[].minute` | integer | Match minute |
| `incidents[].added_time` | integer / null | Added-time minute, or null |
| `incidents[].is_home` | boolean | True for the home side |
| `incidents[].player` | string | Player name |
| `incidents[].player_id` | integer / null | BSD player ID, or null |
| `incidents[].home_score` | integer | Home score after the incident |
| `incidents[].away_score` | integer | Away score after the incident |
| `incidents[].card_type` | string | Card type on card incidents |
| `incidents[].goal_type` | string | Goal type on goal incidents |
| `incidents[].assist` | string | Assisting player name |
| `incidents[].player_in_id` | integer | Player coming on (substitutions) |
| `incidents[].player_out_id` | integer | Player going off (substitutions) |
| `incidents[].sequence` | array | Build-up actions before a goal, with pitch coordinates |
| `incidents[].sequence[].pid` | integer | BSD player ID of the action |
| `incidents[].sequence[].event` | string | Action type |
| `incidents[].sequence[].pos.x` | number | Action origin, length axis |
| `incidents[].sequence[].pos.y` | number | Action origin, width axis |

## BSD match lineups

`GET /api/v2/events/{id}/lineups/` returns starting players, substitutes and unavailable players per side. Types observed for event 209645 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `lineup_status` | string | Lineup state, for example `confirmed` |
| `lineups.home.team_id` | integer | BSD team ID |
| `lineups.home.formation` | string | Formation string, for example `4-2-3-1` |
| `lineups.home.players[].id` | integer | BSD player ID |
| `lineups.home.players[].name` | string | Player name |
| `lineups.home.players[].position` | string | Position code: `G`, `D`, `M` or `F` |
| `lineups.home.players[].jersey_number` | integer | Shirt number |
| `lineups.home.players[].captain` | boolean | Captain flag |
| `lineups.home.substitutes[].id` | integer | BSD player ID of a substitute |
| `unavailable_players.home[].id` | integer | BSD player ID of an unavailable player |
| `unavailable_players.home[].status` | string | Availability status |
| `unavailable_players.home[].reason` | string | Reason, for example the injury |
| `updated_at` | string | Last lineup update, ISO 8601 UTC |

The `away` side has the same fields as `home`.

## BSD match team statistics

`GET /api/v2/events/{id}/stats/` returns team statistics per side in `stats.home` and `stats.away`, and per half in `stats.first_half` and `stats.second_half`. Selected fields, observed for event 209645 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `stats.home.ball_possession` | integer | Possession, percent |
| `stats.home.total_shots` | integer | Total shots |
| `stats.home.shots_on_target` | integer | Shots on target |
| `stats.home.shots_off_target` | integer | Shots off target |
| `stats.home.blocked_shots` | integer | Blocked shots |
| `stats.home.hit_woodwork` | integer | Shots that hit the woodwork |
| `stats.home.expected_goals` | number | Team xG |
| `stats.home.xg.actual` | number | Team xG |
| `stats.home.xg.estimated` | boolean | True when the team xG is BSD's own estimate, false when measured |
| `stats.home.big_chances` | integer | Big chances |
| `stats.home.corner_kicks` | integer | Corners |
| `stats.home.fouls` | integer | Fouls |
| `stats.home.yellow_cards` | integer | Yellow cards |
| `stats.home.passes` | integer | Passes |
| `stats.home.accurate_passes` | integer | Accurate passes |
| `stats.home.pass_accuracy_pct` | number | Pass accuracy, percent |
| `stats.home.crosses.value` | integer | Successful crosses |
| `stats.home.crosses.total` | integer | Attempted crosses |
| `stats.home.crosses.pct` | integer | Cross accuracy, percent |
| `stats.home.distance_covered` | string | Distance covered, as a string with unit |
| `stats.home.dangerous_attack` | integer | Dangerous attacks |
| `xg_estimated` | boolean | True when any xG in the response is BSD's estimate |

`total_shots = shots_on_target + shots_off_target + blocked_shots + hit_woodwork`. Statistics coverage varies by competition; missing statistics are absent rather than zero.

## BSD shot map, momentum and average positions

The same `GET /api/v2/events/{id}/stats/` response carries per-shot, per-minute and per-player spatial arrays. Types observed for event 209645 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `shotmap[].player_id` | integer | BSD player ID of the shooter |
| `shotmap[].home` | boolean | True for a home-team shot |
| `shotmap[].min` | integer | Match minute |
| `shotmap[].added` | integer | Added-time minute |
| `shotmap[].type` | string | `goal`, `save`, `miss`, `block` or `post` |
| `shotmap[].sit` | string | Situation, for example `regular`, `assisted`, `corner`, `fast-break`, `free-kick`, `set-piece` |
| `shotmap[].body` | string | `left-foot`, `right-foot`, `head` or `other` |
| `shotmap[].pos.x` | integer / number | Shot origin, length axis (see coordinate system) |
| `shotmap[].pos.y` | integer / number | Shot origin, width axis |
| `shotmap[].gm.y` | integer / number | Goal-mouth crossing point, width axis |
| `shotmap[].gm.z` | integer / number | Goal-mouth crossing point, height axis |
| `shotmap[].gml` | string | Goal-mouth zone label, for example `low-left` |
| `shotmap[].xg` | number | Shot xG |
| `shotmap[].xgot` | null / number | xG on target; null for off-target shots |
| `shotmap[].xg_estimated` | boolean | True when this shot's xG is BSD's estimate |
| `momentum[].m` | integer / number | Match minute |
| `momentum[].v` | integer | Pressure index; positive favours the home side |
| `average_positions.home[].player_id` | integer | BSD player ID |
| `average_positions.home[].x` | number | Average position, length axis |
| `average_positions.home[].y` | number | Average position, width axis |
| `average_positions.home[].n` | integer | Touches the average is built from |
| `xg_per_minute[].m` | integer | Match minute |
| `xg_per_minute[].xg_home` | number | Home xG in that minute |
| `xg_per_minute[].cum_home` | number | Cumulative home xG |
| `xg_per_minute[].estimated` | boolean | True when any shot in that minute has estimated xG |

Shot-level data exists only for covered competitions; elsewhere the arrays are empty. Penalty shoot-out attempts appear in `shotmap` with `sit: "shootout"` and `xg: null`, and are excluded from every xG total. `momentum[].v` has no fixed scale: normalise per match.

## BSD player match statistics

`GET /api/v2/events/{id}/player-stats/` returns one row per player who appeared, in `player_stats[]`. `GET /api/v2/players/{id}/stats/` returns the same row shape for one player across matches. Selected fields, observed for event 209645 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `player_stats[].player_id` | integer | BSD player ID |
| `player_stats[].team_id` | integer | BSD team ID |
| `player_stats[].minutes_played` | integer | Minutes played |
| `player_stats[].rating` | null / number | Match rating, or null |
| `player_stats[].goals` | integer | Goals |
| `player_stats[].goal_assist` | integer | Assists |
| `player_stats[].expected_goals` | null / number | xG, or null |
| `player_stats[].expected_assists` | null / number | xA, or null |
| `player_stats[].total_shots` | integer | Shots |
| `player_stats[].key_pass` | integer | Key passes |
| `player_stats[].total_pass` | integer | Passes attempted |
| `player_stats[].accurate_pass` | integer | Passes completed |
| `player_stats[].touches` | integer | Touches |
| `player_stats[].duel_won` | integer | Duels won |
| `player_stats[].total_tackle` | integer | Tackles |
| `player_stats[].interception` | integer | Interceptions |
| `player_stats[].saves` | integer | Goalkeeper saves |
| `player_stats[].goals_prevented` | null / number | Goals prevented, or null |
| `player_stats[].progressive_ball_carries_count` | integer | Progressive carries |
| `player_stats[].market_value_eur` | integer | Player market value in EUR at the time |

## BSD head-to-head

`GET /api/v2/events/{id}/h2h/` summarises previous meetings between the two teams of a match. Types observed for event 209645 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `total_matches` | integer | Previous meetings counted |
| `home_wins` | integer | Wins for this match's home team |
| `draws` | integer | Draws |
| `away_wins` | integer | Wins for this match's away team |
| `avg_total_goals` | number | Average goals per meeting |
| `recent_matches[].event_id` | integer | BSD event ID of the meeting |
| `recent_matches[].home_team_id` | integer | Home team BSD ID in that meeting |
| `recent_matches[].home_score` | integer | Home goals in that meeting |
| `recent_matches[].away_score` | integer | Away goals in that meeting |
| `recent_matches[].score` | string | Score string |

Team names in `recent_matches[]` are stored as they were at the time and can differ between rows for the same club; use the team IDs.

## BSD fixture change feed

`GET /api/v2/fixtures/changes/` lists recent changes to fixtures, such as kick-off moves and status changes. Types observed on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `since` | string | Window start, ISO 8601 UTC |
| `until` | string | Window end |
| `count` | integer | Changes returned |
| `truncated` | boolean | True when the window held more changes than returned |
| `changes[].change` | string | Change kind |
| `changes[].changed_at` | string | When the change was seen |
| `changes[].event_id` | integer | BSD event ID |
| `changes[].league_id` | integer | BSD league ID |
| `changes[].old_value` | string | Previous value |
| `changes[].new_value` | string | New value |

## BSD teams and squads

`GET /api/v2/teams/{id}/` returns `id`, `name`, `short_name`, `country`, `country_code` and `venue_id`. `GET /api/v2/teams/{id}/squad/` returns the current squad. Squad types observed for team 18 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `team_id` | integer | BSD team ID |
| `count` | integer | Players in the squad |
| `players[].id` | integer | BSD player ID |
| `players[].name` | string | Player name |
| `players[].position` | string | Position code |
| `players[].jersey_number` | integer | Shirt number |
| `players[].nationality` | string | Nationality |
| `players[].date_of_birth` | string | Date of birth |
| `players[].availability` | string | Availability status |
| `players[].injury_type` | string | Injury, when unavailable |
| `players[].injury_expected_return` | null / string | Expected return date, or null |
| `players[].last_played_at` | string | Last appearance |
| `players[].apps_365d` | integer | Appearances in the last 365 days |

## BSD team form

`GET /api/v2/teams/{id}/form/` aggregates a team's last N matches, overall and split home and away. Types observed for team 18 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `team_id` | integer | BSD team ID |
| `matches` | integer | Matches aggregated |
| `from_date` | string | First match date in the window |
| `to_date` | string | Last match date in the window |
| `overall.won` | integer | Wins |
| `overall.drawn` | integer | Draws |
| `overall.lost` | integer | Losses |
| `overall.goals_for` | integer | Goals for |
| `overall.goals_against` | integer | Goals against |
| `overall.form` | string | Results string |
| `overall.points_per_match` | number | Points per match |
| `overall.stats` | object | Per-statistic aggregates over the window |

`home` and `away` have the same shape as `overall`.

## BSD player profile

`GET /api/v2/players/{id}/` returns a player's profile. Selected fields, observed for player 447 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `id` | integer | BSD player ID |
| `name` | string | Player name |
| `position` | string | Position code |
| `specific_position` | string | Detailed position |
| `date_of_birth` | string | Date of birth |
| `height_cm` | integer | Height in cm |
| `preferred_foot` | string | Preferred foot |
| `nationality` | string | Nationality |
| `current_team.id` | integer | Current club BSD ID |
| `national_team.id` | integer | National team BSD ID |
| `market_value_eur` | integer | Market value in EUR |
| `contract_until` | string | Contract end date |
| `availability` | string | Availability status |

## BSD player career and transfers

`GET /api/v2/players/{id}/career/` returns per-season totals in `seasons[]` (`season_id`, `league_id`, `team_id`, `matches`, `minutes`, `goals`, `assists`, `avg_rating`). `GET /api/v2/players/{id}/transfers/` returns the transfer history. Transfer types observed for player 447 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `transfers[].transfer_date` | string | Transfer date |
| `transfers[].from_team_id` | integer / null | Selling club BSD ID, or null |
| `transfers[].from_team_name` | string | Selling club name |
| `transfers[].to_team_id` | integer | Buying club BSD ID |
| `transfers[].to_team_name` | string | Buying club name |
| `transfers[].fee_eur` | integer | Fee in EUR |
| `transfers[].fee_description` | string | Fee text, for example a loan |
| `transfers[].transfer_type` | integer | Transfer type code |

`GET /api/v2/transfers/` is a league-wide feed with the same fields plus a `player` object. Some rows carry future dates (loan returns, scheduled moves); cap `transfer_date` at today for recent-transfer queries.

## BSD managers

`GET /api/v2/managers/{id}/` returns a manager with aggregate match statistics. Types observed for manager 488 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `id` | integer | BSD manager ID |
| `name` | string | Name |
| `country` | string | Country |
| `preferred_formation` | string | Most used formation |
| `current_team_id` | integer | Current team BSD ID |
| `matches_total` | integer | Matches counted |
| `wins` | integer | Wins |
| `draws` | integer | Draws |
| `losses` | integer | Losses |
| `win_pct` | number | Win rate, percent |
| `avg_goals_scored` | number | Goals scored per match |
| `avg_goals_conceded` | number | Goals conceded per match |
| `avg_possession` | number | Average possession |
| `clean_sheet_pct` | number | Clean-sheet rate, percent |

## BSD referees

`GET /api/v2/referees/{id}/` returns referee discipline statistics. Types observed for referee 2151 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `id` | integer | BSD referee ID |
| `name` | string | Name |
| `country` | string | Country |
| `matches` | integer | Matches in BSD data |
| `avg_yellow_per_match` | number | Yellow cards per match |
| `avg_red_per_match` | number | Red cards per match |
| `avg_fouls_per_match` | number | Fouls per match |
| `career_games` | integer | Career matches |
| `career_yellow_cards` | integer | Career yellow cards |

## BSD venues

`GET /api/v2/venues/{id}/` returns a stadium. Types observed for venue 18 on 2026-12-01.

| Field path | Observed type(s) | Meaning |
|---|---|---|
| `id` | integer | BSD venue ID |
| `name` | string | Stadium name |
| `city` | string | City |
| `country_code` | string | Country code |
| `capacity` | integer | Capacity |
| `latitude` | number | Latitude |
| `longitude` | number | Longitude |
| `pitch_length_m` | integer | Pitch length in metres |
| `pitch_width_m` | integer | Pitch width in metres |
| `built_year` | integer | Year built |
| `home_team_id` | integer | Home team BSD ID |
