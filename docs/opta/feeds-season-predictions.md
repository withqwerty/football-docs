---
source_type: curated
source_url: https://developers.statsperform.com/feed-tm15-team-player-predictions
upstream_version: null
crawled_at: 2026-12-10
---
# Opta season and match prediction feeds: TM12, TM14 and TM15

Source: Stats Perform's public knowledge base (June 2026). Not checked against live responses.

This page covers three Stats Perform (Opta) Soccer Data API feeds that carry model outputs:

| Feed | Name | Scope | Resource |
| --- | --- | --- | --- |
| TM12 | Season Simulations | One tournament calendar | `/sdapi/v1/soccerdata/predictions/seasonsimulations` |
| TM14 | Season Power Rankings | Global, confederation or tournament calendar | `/sdapi/v1/soccerdata/seasonpowerrankings` |
| TM15 | Team Player Predictions | One fixture | `/sdapi/v1/soccerdata/teamplayerpredictions` |

## Common request rules

- Base URL: `https://api.statsperform.com` (TM15 also documents `https://api.performfeeds.com`). Authentication is OAuth.
- URLs, parameters and operators are case-sensitive. Start the query with `?`, separate parameters with `&`, use `,` for OR values and `!` for NOT, only where a parameter supports them.
- Global parameters keep their `_` prefix: `_fmt` (data format, for example XML, JSON or JSONP) and `_clbk` (JSONP callback).
- `_fmt=jsonp` needs `_clbk`. Use a fixed callback name, not a framework-generated random one.
- Remove the `{}` placeholder braces in real calls. Fields are documented with XML element names; JSON uses similar fields, but XML-only nodes can be missing or different.

## Common elements across the three feeds

The ID format "UUID" below means `String; alphanumeric UUID`. Dates are `YYYY-MM-DDZ` (UTC) unless stated.

| Element / attribute | TM12 | TM14 | TM15 | Notes |
| --- | --- | --- | --- | --- |
| `competition@id` | Yes | Yes | Yes | UUID |
| `competition@name` | Yes | Yes | Yes | String |
| `competition@sponsorName` | - | Yes (required) | - | String |
| `competition@knownName` | - | - | Optional | String |
| `competition@competitionCode` | - | - | Yes | String, "short three-digit competition code" (source unclear: "three-digit", but typed String) |
| `competition@competitionFormat` | - | - | Yes | `Domestic league` \| `Domestic cup` \| `Domestic super cup` \| `International cup` \| `International super cup` |
| `tournamentCalendar@id` | Yes | Yes | Yes | UUID |
| `tournamentCalendar@startDate`, `@endDate` | Yes | Yes | Yes | `YYYY-MM-DDZ` |
| `tournamentCalendar@name` | Yes | Yes (JSON only) | Yes (JSON only) | XML carries the name as the element value |
| `tournamentCalendar@ocId`, `@opId` | - | Optional | - | Opta Core / Opta legacy IDs; only when queried by legacy ID; empty string if no value |
| Contestant `id` | `ranking@contestantId` | `ranking@contestantId` | `contestant@id` | UUID |
| Contestant name | `contestantName` | `contestantName` | `name` | String |
| Contestant short name | `contestantShortName` | `contestantShortName` | `shortName` | String |
| Club / official name | `contestantClubName` | `contestantClubName` | `officialName` | String |
| Contestant code | `contestantCode` | `contestantCode` | `code` | String, three-character code "often used on TV scoreboards" |
| `sport@id`, `ruleset@id` | Yes | - | Yes | UUID; TM15 adds `name` (JSON only) |
| `stage@id`, `@formatId`, `@startDate`, `@endDate`, `@name` | Yes | - | Yes | `formatId` identifies a stage type and can repeat across seasons; stage `id` is tied to one stage and season. TM15 `name` is JSON only |

In TM12 and TM14 the contestant fields are attributes of `<ranking>`. They are required in TM12 and optional (except `contestantId`) in TM14.

---

## Part 1: TM12 Season Simulations

Source: https://developers.statsperform.com/feed-tm12-season-simulations

### What it predicts

The feed gives season simulation data for one tournament calendar. It combines a league table with probability outputs "delivered before and during matches".

- Table data: position, points, matches played, wins, losses, draws, goals scored, goals conceded, goal difference.
- Simulation outputs: the likelihood that a team wins the league, is relegated, finishes in a specific table position, qualifies for competitions such as the Champions League or Europa League, and "other season outcomes".
- Two prediction lists per team: `finishPredictions` (one value per final table position) and `rankPredictions` (one value per outcome such as `Relegation`).

The source does not state the model inputs, the number of simulations, or the scale of `value` (percentage or 0-1). The update cadence is only implied by the polling rule below.

### Endpoint

```
GET https://api.statsperform.com/sdapi/v1/soccerdata/predictions/seasonsimulations?tmcl={tournamentCalendarUuid}&{queryParameters}
```

Example: `GET https://api.statsperform.com/sdapi/v1/soccerdata/predictions/seasonsimulations?_fmt={dataFormat}&tmcl={tournamentCalendarUuid}`

### Query parameters

| Parameter | Required | Description | Format |
| --- | --- | --- | --- |
| `tmcl` | Yes | Season simulations for the tournament calendar. The feed must be queried by a specific tournament calendar UUID. (source unclear: the source says this refers to the `/teamStandings` feed; it looks copied from the standings feed) | `{tournamentCalendarUuid}` |
| `_fmt` | Conditional | Response format. Present in all examples. | `{dataFormat}` (XML, JSON, JSONP) |
| `_clbk` | Conditional | JSONP callback. | Required when `_fmt=jsonp` |

### Polling

| Tier 15 | Tier 13 |
| --- | --- |
| Once 7 days prior to fixture start date/time; then once every 30 seconds upon kick-off thereafter. (not stated in the source: when 30-second polling stops, or what happens between fixtures) | Same as Tier 15. |

Do not exceed the rate that Stats Perform confirms for your account.

### Response structure

```
teamStandings                      (@lastUpdated, @xmlns:soccerdata; XML)
├── sport                          (@id)
├── ruleset                        (@id)
├── competition                    (@id, @name)
├── tournamentCalendar             (@id, @startDate, @endDate, @name)
└── stages
    └── stage                      (@id, @formatId, @name, @vertical, @startDate, @endDate)
        └── divisions
            └── division           (@type)
                └── ranking        (table row + contestant fields)
                    ├── finishPredictions
                    │   └── finishPrediction   (@position, @value)
                    └── rankPredictions
                        └── rankPrediction     (@rankStatus, @rankId, @value)
```

#### Root and stage

| Element | Attribute | Req. | Type / values |
| --- | --- | --- | --- |
| `teamStandings` | `lastUpdated` | Yes | Date/Time in format `YYYY-MM-DDZ`. XML only, not JSON. (source unclear: called "Date/Time", but the format is date only) |
| `teamStandings` | `xmlns:soccerdata` | Yes | `http://www.performgroup.com/schema/soccerdata` (XML only) |
| `stage` | `vertical` | No | Integer. Competition chronology: the order in which rounds or groups are played. Use it to put Group A or Group 1 first, not ID or start date. Rounds with different `vertical` values are generally not played at the same time. |
| `division` | `type` | Yes | `total`, `home`, `away`, `form-total`, `form-home`, `half-time-total`, `half-time-home`, `half-time-away`, `attendance`, `over-under` |

#### `<ranking>` (one per team per division)

| Attribute | Req. | Type | Description |
| --- | --- | --- | --- |
| `rank` | Yes | Integer | Rank or position in the division |
| `rankStatus` | Yes | String | "Ranking position of the given team" (source unclear: typed String with a `rankId`, so it looks like an outcome label, not a position) |
| `rankId` | Yes | UUID | ID of the rank status |
| `achievementStatus`, `achievementType` | No | Integer | Achievement status and type for the ranking |
| `achievementStatus1` ... `achievementStatus5` | No | Integer | Achievement status 1 to 5 |
| `achievementType1` ... `achievementType5` | No | Integer | Achievement type 1 to 5 |
| `lastRank` | Yes | Integer | "Value of the last rank in the ranking" |
| `contestantId`, `contestantName`, `contestantShortName`, `contestantClubName`, `contestantCode` | Yes | See common table | |
| `points` | Yes | Dynamic; usually Integer | Points |
| `matchesPlayed`, `matchesWon`, `matchesLost`, `matchesDrawn` | Yes | Integer | |
| `goalsFor`, `goalsAgainst` | Yes | Integer | Goals scored and conceded |
| `goalDifference` | Yes | String | Signed, for example `+1`, `-2`, `0` |
| `lastSix` | No | String | Last six results in the competition: `W`, `D`, `L` (for example `WLLWDD`) |

#### Prediction elements

| Element | Attribute | Req. | Type | Description |
| --- | --- | --- | --- | --- |
| `finishPredictions` | (none) | Yes | | Wrapper |
| `finishPrediction` | `position` | Yes | Integer | Final table position |
| `finishPrediction` | `value` | Yes | String | Value of the finish prediction (not stated in the source: the scale, percentage or probability) |
| `rankPredictions` | (none) | Yes | | Wrapper |
| `rankPrediction` | `rankStatus` | Yes | String | Season outcome. Examples: `Promotion`, `Promotion Play-off`, `Relegation`, `Relegation Play-off`, `UEFA Champions League`, `UEFA Europe League` (source unclear: the overview says "Europa League"; the string the feed sends is not confirmed) |
| `rankPrediction` | `rankId` | Yes | String | ID of the rank status. Example: `Relegation` has rank UUID `1xsy07o6mnddbc0p9a02jhojx` |
| `rankPrediction` | `value` | Yes | String | Value of the prediction (not stated in the source: the scale, percentage or probability) |

### Gotchas

- The resource sits under `/predictions/`. TM14 and TM15 do not.
- `rankStatus` values are examples, not a closed list. Key on `rankId`, not on the label.
- `value` is a String. Parse it yourself; the scale is not documented.
- The root is `teamStandings`, the same name as the standings feed. Do not route responses by root element name alone.
- `lastUpdated` exists in XML only.
- `division@type` lists ten table types. The source does not say which ones carry predictions.

---

## Part 2: TM14 Season Power Rankings

Source: https://developers.statsperform.com/feed-tm14-season-power-rankings

### What it predicts

The feed gives season-based Power Rankings for contestants globally, by confederation and for one tournament calendar.

- Ranking data: rank, points (source unclear: the schema has no `points` attribute), contestant IDs, names, short names, club names and codes.
- Power-rating metrics: current rating, highest season rating, lowest season rating, season average rating, current confederation rank and current global rank, at division level.
- League-level metrics: competition rank within its confederation and globally, "measured by average team rating".
- Men's rankings by default; women's rankings with `type=women`.

The source does not state the rating model, its inputs or the rating scale. The update cadence is not stated; polling is once in 24 hours.

Note: the overview lists "points", but no `points` attribute is documented in the output schema.

### Endpoint

```
GET https://api.statsperform.com/sdapi/v1/soccerdata/seasonpowerrankings?{queryParameters}
```

### Query parameters

| Parameter | Description | Format | Notes |
| --- | --- | --- | --- |
| `confed` | Filter or group by confederation | `yes` | Alone or in supported combinations |
| `rank` | Filter by rank range or rank value | `{1TON}` (not stated in the source: the range syntax) | Global, confederation or tournament-calendar rank, depending on the other parameters |
| `tmcl` | Filter by tournament calendar | `{tournamentCalendarUuid}` | Must be active unless a date parameter is also sent |
| `rankDt` | Filter by ranking date | `YYYY-MM-DD` or `{Date}` (source unclear: one example shows `{YYYY-MM-DD}`, another `{Date}`) | For an inactive `tmcl`, the date must fall inside that tournament calendar |
| `type` | Ranking type | `men`, `women` | Defaults to men. Not allowed with `tmcl` |
| `_fmt` | Response format | `{dataFormat}` | Global; present in all examples |
| `_clbk` | JSONP callback | Fixed name | Required when `_fmt=jsonp` |

#### Documented combinations

Only these combinations are documented. Each example starts `https://api.statsperform.com/sdapi/v1/soccerdata/seasonpowerrankings?_fmt={dataFormat}&`.

| Combination | Purpose | Query string after `_fmt` |
| --- | --- | --- |
| `confed` | By confederation | `confed=yes` |
| `confed` + `rank` | By confederation and rank | `confed=yes&rank={1TON}` |
| `tmcl` + `rank` | By tournament calendar and rank | `tmcl={tournamentCalendarUuid}&rank={1TON}` |
| `tmcl` | By tournament calendar | `tmcl={tournamentCalendarUuid}` |
| `rankDt` | By rank date | `rankDt={YYYY-MM-DD}` |
| `rank` | By global rank | `rank={1TON}` |
| `tmcl` + `rank` + `confed` | By tournament calendar, confederation and rank | `tmcl={tournamentCalendarUuid}&rank={1TON}&confed=yes` |
| `tmcl` + `rank` + `rankDt` + `confed` | By tournament calendar, confederation, rank and date | `tmcl={tournamentCalendarUuid}&rank={1TON}&confed=yes&rankDt={Date}` |
| `type` | By type | `type={men\|women}` |

#### Constraints

- `tmcl` alone pulls data for today's date. The tournament calendar must be active on the request date.
- To use an inactive `tmcl`, add a date parameter that falls during that tournament calendar.
- No `type`, or `type=men`, returns men's rankings. Women's rankings need `type=women`.
- `type` + `tmcl` is restricted. With `type`, send `type` alone or with one of these non-`tmcl` combinations: `confed`; `confed` + `rank`; `rank`; `rankDt`. (source unclear: the type-constraint table says these should use "documented supported combinations only", but this list allows them)

### Polling

Once in 24 hours, for every tier (15; 12+14; 4; 11+13; 8+9+10; 6+7; 5; 1+2+3).

### Response structure

```
seasonPowerRankings          (@lastUpdated; XML only)
├── competition              (@id, @name, @sponsorName)
├── tournamentCalendar       (@id, @ocId, @opId, @startDate, @endDate, league rating attributes, @name)
└── division                 (@type)
    └── ranking              (contestant, league and rating attributes)
```

In JSON there is no `seasonPowerRankings` element. The root attribute is `lastUpdated` and the root element is `competition`.

#### Root and division

| Element | Attribute | Req. | Type / values |
| --- | --- | --- | --- |
| `seasonPowerRankings` | `lastUpdated` | Yes | Date/Time `YYYY-MM-DDThh:mm:ssZ` |
| `division` | `type` | No | String (no values listed) (not stated in the source: how global or confederation queries, with many competitions, map to this one-competition shape) |

#### `<tournamentCalendar>` rating attributes

| Attribute | Req. | Type | Description |
| --- | --- | --- | --- |
| `highestTeamRating` | No | Decimal | "Highest Power Rating of the team in a tournament calendar" (source unclear: says "of the team", but it sits on the tournament calendar) |
| `lowestTeamRating` | No | Decimal | "Lowest Power Rating of the team in a tournament calendar" (source unclear: says "of the team", but it sits on the tournament calendar) |
| `averageTeamRating` | No | Decimal | "Average Power Rating of the team in a tournament calendar" (source unclear: says "of the team", but it sits on the tournament calendar) |
| `confederationCompRank` | No | Integer | Rank within a confederation, based on current power rating in a tournament calendar (source unclear: the source calls it "Rank of a team", but it sits on the tournament calendar) |
| `globalCompRank` | No | Integer | Global rank, based on current power rating in a tournament calendar (source unclear: the source calls it "Rank of a team", but it sits on the tournament calendar) |

#### `<ranking>` (optional; one per contestant)

| Attribute | Req. | Type | Description |
| --- | --- | --- | --- |
| `leagueUuid` | No | UUID | Competition the team plays in |
| `countryUuid` | No | UUID | Country the team belongs to |
| `confederationUuid` | No | UUID | Confederation where the team is based |
| `leagueConfederationRank` | No | String | Competition rank within its confederation, by average team rating |
| `leagueGlobalRank` | No | String | Competition global rank, by average team rating |
| `rank` | Yes | Integer | Rank in the division |
| `contestantId` | Yes | UUID | Contestant |
| `contestantName`, `contestantShortName`, `contestantClubName`, `contestantCode` | No | String | See common table |
| `currentRating` | No | Decimal | Current power rating of a team |
| `highestSeasonRating` | No | Decimal | "Rating of the best team in the league" (source unclear: the overview calls it the team's own season metric) |
| `lowestSeasonRating` | No | Decimal | "Rating of the worst team in the league" (source unclear: the overview calls it the team's own season metric) |
| `seasonAverageRating` | No | Decimal | "Average rating of the teams in the league" (source unclear: the overview calls it the team's own season metric) |
| `currentConfederationRank` | No | Integer | Current confederation rank of the contestant |
| `currentGlobalRank` | No | Integer | Current global rank of the contestant |

### Gotchas

- The resource has no `/predictions/` segment, unlike TM12.
- `tmcl` without a date fails for finished seasons. Add `rankDt` inside the season.
- `type` cannot go with `tmcl`. Women's rankings by tournament calendar are therefore not documented.
- `leagueConfederationRank` and `leagueGlobalRank` are Strings. The contestant ranks are Integers.
- The JSON root differs from XML (see above).
- `ocId` and `opId` appear only when you query by the legacy Opta IDs.

---

## Part 3: TM15 Team Player Predictions

Source: https://developers.statsperform.com/feed-tm15-team-player-predictions

### What it predicts

The feed returns predicted statistics for the teams and players in one fixture.

- Key events: goals, cards and penalties. (source unclear: penalties are not in the `stat` list)
- Team-statistic totals: shots, saves, red cards, yellow cards and corners. (source unclear: corners are not in the `stat` list)
- Statistics and predictions for individual lineup players.
- Season averages for the supported statistics, at team and player level.

Each prediction is a `stat` element with a `type`, a `target` ("target score") and a `seasonAvg`.

| Prediction type | Availability | Recalculation |
| --- | --- | --- |
| Team and fixture predictions | Available for the entire season | Once per day |
| Player predictions | Available for the team's next upcoming match | Once per minute after kick-off while the match is being played |

The source does not state the model inputs. It does not say if `target` is an expected value, a mean or a threshold.

**Limited availability:** the feed launched with limited competition coverage. Confirm competition availability and commercial/legal terms with your Stats Perform account manager before integration.

### Endpoints

| Method | Path |
| --- | --- |
| Fixture UUID in path | `GET /sdapi/v1/soccerdata/teamplayerpredictions/{fixtureUUID}?{queryParameters}` |
| Fixture UUID in `fx` | `GET /sdapi/v1/soccerdata/teamplayerpredictions?fx={fixtureUUID}&{queryParameters}` |
| Detailed (outlet authentication) | `GET /soccerdata/teamplayerpredictions/{outletAuthKey}?fx={fixtureUUID}&detailed={yes\|no}&_rt={mode}&_fmt={dataFormat}` |

Examples:

```
GET https://api.statsperform.com/sdapi/v1/soccerdata/teamplayerpredictions/{fixtureUUID}?_fmt={dataFormat}
GET https://api.statsperform.com/sdapi/v1/soccerdata/teamplayerpredictions?fx={fixtureUUID}&_fmt={dataFormat}
GET https://api.statsperform.com/sdapi/v1/soccerdata/teamplayerpredictions?fx={fixtureUUID}&min={mm}&_fmt={dataFormat}
GET https://api.statsperform.com/sdapi/v1/soccerdata/teamplayerpredictions?fx={fixtureUUID}&min={mm}&stat={statvalue}&_fmt={dataFormat}
GET https://api.performfeeds.com/soccerdata/teamplayerpredictions/{outletAuthKey}?fx={fixtureUUID}&detailed={yes|no}&_rt={mode}&_fmt={dataFormat}
```

The detailed path is on `api.performfeeds.com` and has no `/sdapi/v1` prefix.

### Query parameters

You must give the fixture (match) UUID, in the path or in `fx`.

| Parameter | Location | Description | Values |
| --- | --- | --- | --- |
| `{fixtureUUID}` | Path | Predictions for this fixture | Fixture UUID |
| `fx` | Query | Predictions for this fixture | Fixture UUID |
| `detailed` | Query | Detailed predictions for the fixture | `yes`, `no` (not stated in the source: what `detailed=yes` adds) |
| `min` | Query | Prediction values at a point in match time | `{mm}`, `{mm},{mm}` or `-1` |
| `stat` | Query | Limit the response to one statistic or an array of statistics | `yellow_cards`, `fouls`, `saves`, `red_cards`, `assists`, `minutes`, `shots`, `goals`, `passes` (not stated in the source: the separator for several values) (source unclear: the overview names penalties and corners, which are not listed) |
| `_fmt` | Query | Response format | XML, JSON, JSONP |
| `_clbk` | Query | JSONP callback | Required when `_fmt=jsonp`; fixed name |
| `_rt` | Query | "Runtime or mode parameter" | `{mode}`; used with the `api.performfeeds.com` detailed pattern (not stated in the source: the values of `_rt` and `{mode}`) |

`min` behaviour:

| Value | Response |
| --- | --- |
| `min={mm}` | Prediction values valid at minute `{mm}` |
| `min={mm},{mm}` | All prediction values in the range, grouped by minute |
| `min=-1` | All available data for the match |

### Polling

| Tier 15 | Tier 13 |
| --- | --- |
| Once per day up until fixture start date/time, then once every minute after kick-off. | Same as Tier 15. |

### Response structure

```
match                                   (XML only; @xmlns:soccerdata. JSON root is matchInfo)
├── matchInfo                           (@id, @coverageLevel, @date, @time, @localDate, @localTime, @week,
│   │                                    @numberOfPeriods, @periodLength, @lastUpdated)
│   ├── description                     (value: for example the contestant names)
│   ├── sport, ruleset
│   ├── competition
│   │   └── country                     (@id; name as value in XML)
│   ├── tournamentCalendar
│   ├── stage
│   ├── contestants                     (XML only)
│   │   └── contestant                  (optional until known; @position home|away)
│   │       └── country
│   └── venue                           (optional)
└── liveData                            (empty if no live data yet)
    ├── matchDetails
    │   ├── periods (XML only) / period
    │   └── scores
    │       ├── ht, ft, total           (@home, @away)
    ├── goal, card, substitute, VAR
    ├── lineUp                          (@contestantId, @formationUsed)
    │   ├── teamOfficial
    │   ├── preMatchPredictions
    │   │   ├── players/player          (no stat child documented)
    │   │   └── team/stat               (@target, @seasonAvg, @type)
    │   └── livePredictions
    │       └── livePrediction          (@timeMin, @timeSec, @periodId)
    │           ├── players/player/stat (@type, @target, @seasonAvg)
    │           └── team/stat           (@type, @target, @seasonAvg)
    └── matchDetailsExtra
        ├── attendance                  (value: Integer)
        └── matchOfficials/matchOfficial
```

### Prediction elements (feed-specific)

#### `stat` elements

| Path | Attribute | Req. | Type | Description |
| --- | --- | --- | --- | --- |
| `lineUp/preMatchPredictions/team/stat` | `target` | Yes | String | The target score of the team |
| | `seasonAvg` | Yes | **Integer** | The season average of the team |
| | `type` | Yes | String | The type of the statistics |
| `lineUp/livePredictions/livePrediction/players/player/stat` | `type` | Yes | String | The type of the statistics |
| | `target` | Yes | String | The target score of the player |
| | `seasonAvg` | Yes | String | The season average of the player |
| `lineUp/livePredictions/livePrediction/team/stat` | `type` | Yes | String | The type of the statistics |
| | `target` | Yes | String | Target score of the team |
| | `seasonAvg` | Yes | String | Season average of the team |

`stat@type` values are not listed. The `stat` query parameter values are the likely set, but the source does not say so.

#### `livePrediction`

| Attribute | Req. | Type | Description |
| --- | --- | --- | --- |
| `timeMin` | Yes | Integer | "The minute taken" |
| `timeSec` | Yes | Integer | "The minute taken in seconds" (source unclear: seconds within the minute or total seconds) |
| `periodId` | Yes | Integer | The current match period |

#### `player` in predictions

| Attribute | Pre-match | Live | Type | Description / values |
| --- | --- | --- | --- | --- |
| `playerId` | Yes | Yes | UUID | |
| `firstName`, `lastName` | Yes | Yes | String | |
| `birthName` | No | No | String | |
| `matchName` | No | No | String | Not returned for every player. When present, use it instead of `firstName` and `lastName` (for example 'Neymar') |
| `shirtNumber` | Yes | Yes | Integer | |
| `position` | Yes | Yes | String | `Goalkeeper` \| `Wing Back` \| `Defender` \| `Defensive Midfielder` \| `Attacking Midfielder` \| `Midfielder` \| `Striker` \| `Substitute` |
| `positionSide` | No | No | String | `Left`, `Right`, `Centre`, `Left/Centre`, `Centre/Right` |
| `formationPlace` | Yes | Yes | Integer | |
| `isInjured` | Yes | - | Integer | `0` \| `1` |

#### `lineUp` and `teamOfficial`

| Element | Attribute | Req. | Type / values |
| --- | --- | --- | --- |
| `lineUp` | `contestantId` | Yes | UUID |
| `lineUp` | `formationUsed` | No | String |
| `teamOfficial` | `id` | Yes | UUID |
| `teamOfficial` | `firstName`, `lastName` | Yes | String (`lastName` replaced `secondName`) (source unclear: the page never shows `secondName`) |
| `teamOfficial` | `shortFirstName`, `shortLastName`, `knownName` | No | String |
| `teamOfficial` | `type` | Yes | String, for example 'manager' |

### Match context elements

#### `matchInfo`, `contestant`, `venue`

| Element | Attribute | Req. | Type / values |
| --- | --- | --- | --- |
| `matchInfo` | `id` | Yes | UUID |
| | `coverageLevel` | Yes | String |
| | `date` | Yes | `YYYY-MM-DDZ` (UTC) |
| | `time` | No | `hh:mm:ssZ` (UTC) |
| | `localDate` | Yes | `YYYY-MM-DD` |
| | `localTime` | No | `hh:mm:ss` |
| | `week` | No | String |
| | `numberOfPeriods` | No | Integer (regular match: two) |
| | `periodLength` | No | Integer (regular match: 45 minutes) |
| | `lastUpdated` | Yes | `YYYY-MM-DDThh:mm:ssZ` |
| `contestant` | `position` | Yes | `home` \| `away` |
| `contestant/country`, `competition/country` | `id` | Yes | UUID; `name` JSON only (source unclear: the source marks these elements, and `tournamentCalendar`, "XML only" but gives them a JSON-only `name`) |
| `venue` | `id` | Yes | UUID |
| | `neutral` | Yes | `no` \| `yes` (source unclear: the source says both values mean "the venue is associated with one of the contestants") |
| | `longName` | Yes | String |
| | `latitude`, `longitude` | No | String |
| | `shortName` | Yes | String, JSON only (XML gives the name as the element value) |

#### `matchDetails`

| Attribute | Req. | Type | Values |
| --- | --- | --- | --- |
| `periodId` | Yes | Integer | `1` First half, `2` Second half, `3` Extra time - first half, `4` Extra time - second half, `5` Penalty shootout, `10` Half time, `11` End of second half - before extra time, `12` Extra time half time, `13` End of extra time - before penalties, `14` Full time, `16` Pre-match |
| `matchStatus` | Yes | String | `Fixture` \| `Playing` \| `Played` \| `Cancelled` \| `Postponed` \| `Suspended` \| `Awarded` (`Awarded`: match not played, or one side is awarded the match with a result) |
| `winner` | No | String | `home` \| `away` \| `draw`; only when `matchStatus="Played"` |
| `leg` | No | Integer | Leg of the tie |
| `aggregateId` | No | UUID | Links both legs of a two-legged tie |
| `previousAggregateIds` | No | String | Aggregate IDs of previous rounds (for example previousRoundAggregateId1, previousRoundAggregateId2) |
| `previousMatchIds` | No | UUID | 'Previous Match' |
| `advancementAggregateId` | No | UUID | The `aggregateId` whose winner advances |
| `matchLengthMin`, `matchLengthSec` | No | Integer | Full minutes and extra seconds played, stoppage time included; only when `Played` |
| `contestantOfTheMatchId` | No | UUID | 'Team of the Match' |
| `playerOfTheMatch`, `goalkeeperOfTheMatch` | No | String | Names |
| `playerOfTheMatchId`, `goalkeeperOfTheMatchId` | No | UUID | |

`period` (`id`: `1` \| `2` \| `3` \| `4`; `start`, `end` as `YYYY-MM-DDThh:mm:ssZ`; `lengthMin`, `lengthSec`, optional `announcedInjuryTime`, all Integer). `periods`, `period` and `scores` appear only when `matchStatus` is `Playing`, `Played`, `Suspended`, `Cancelled` or `Postponed`. In JSON there is no `periods` wrapper. `ht`, `ft` and `total` each carry `home` and `away` (Integer). (source unclear: the source describes `ft` as "full-time (second half)" scores)

#### Events: `goal`, `card`, `substitute`, `VAR`

All four sit directly under `liveData`. All carry `contestantId` (UUID), `periodId` (Conditional), `timeMin` (Integer), `timeMinSec` (String), `lastUpdated` (Yes) and `timestamp` (No), both `YYYY-MM-DDThh:mm:ssZ`.

| Element | Attribute | Req. | Type / values |
| --- | --- | --- | --- |
| `goal` | `type` | Yes | String, "The type of prediction that describes the goal" (source unclear: this looks like a copy error; no values are listed) |
| | `scorerId`, `scorerName` | Yes | UUID, String |
| | `assistPlayerId`, `assistPlayerName` | No | Absent if no assist |
| | `optaEventId` | Yes | String |
| | `homeScore`, `awayScore` | Yes | Integer |
| | `periodId` | Cond. | `1` \| `2` \| `3` \| `4` |
| `card` | `type` | Yes | `YC` (yellow) \| `Y2C` (second yellow) \| `RC` (red) |
| | `playerId`, `playerName` | Yes | UUID, String |
| | `optaEventId` | Yes | Integer |
| | `cardReason` | Cond. | `YC`: `Foul` \| `Persistent infringement` \| `Hand Ball` \| `Dangerous play` \| `Time wasting` \| `Argument` \| `Dissent` \| `Simulation` \| `Excessive celebration` \| `Encroachment` \| `Leaving field of play` \| `Entering field of play` \| `Off the ball foul` \| `Not Retreating` \| `Entering referee review area` \| `Excessive usage of review signal` \| `Other Reason`. `RC`: `Violent conduct` \| `Spitting` \| `Professional Foul Last Player` \| `Professional Foul Handball` \| `Serious Foul` \| `Foul and abusive language` \| `Entering video operations room` |
| | `periodId` | Cond. | `1` \| `2` \| `3` \| `4` |
| `substitute` | `playerOnId`, `playerOnName`, `playerOffId`, `playerOffName` | Yes | UUID, String |
| | `subReason` | Yes | `Tactical` \| `Injury` |
| | `periodId` | Cond. | `1` \| `2` \| `3` \| `4` |
| `VAR` | `type` | Cond. | `Goal awarded` \| `Goal not awarded` \| `Penalty awarded` \| `Penalty not awarded` \| `Red card given` \| `Card upgrade` \| `Mistaken Identity` \| `Other` |
| | `decision` | Yes | `Confirmed` \| `Cancelled` |
| | `outcome` | Cond. | `Goal` \| `No goal` \| `Penalty` \| `No penalty` \| `Red card awarded` \| `No red card` \| `Ref cautions/sends off different player` \| `Player originally cautioned confirmed` |
| | `playerId`, `playerName` | Yes | UUID, String |
| | `optaEventId` | Yes | Integer |
| | `periodId` | Cond. | `1` \| `2` \| `3` \| `4` \| `5` |

`VAR` was added in the June 2019 update. It appears only in a game with a VAR review, and "only if the call includes the parameter-value live=yes". (not stated in the source: a `live` parameter for this feed)

#### `matchOfficial`

| Attribute | Req. | Type / values |
| --- | --- | --- |
| `id` | Yes | UUID |
| `type` | Yes | Examples: `Main` \| `Assistant referee 1` \| `Assistant referee 2` \| `Fourth official` \| `Video Assistant Referee` \| `Assistant VAR Official` (source unclear: the source list ends with a stray `\|`, so it may be cut short) |
| `firstName`, `lastName` | Yes | String |

### Gotchas

- Predictions sit inside each `lineUp`, so there is one set per team. They are not at match level.
- Team predictions refresh daily. Player predictions exist only for the team's next match and refresh each minute in play.
- Use `min` to get one minute, a range or (`-1`) the full history of `livePrediction` snapshots.
- `seasonAvg` is an Integer in pre-match team stats but a String in live stats. `target` is always a String.
- `optaEventId` is a String on `goal` and an Integer on `card` and `VAR`.
- `contestant` and many `liveData` children are absent before kick-off. `liveData` can be empty.
- In JSON, `match`, `contestants` and `periods` wrappers are not present; the root is `matchInfo`.
- The detailed pattern uses a different host, an `{outletAuthKey}` in the path and `_rt`.

---

## Notes on the source

TM12:

- `teamStandings@lastUpdated` is called "Date/Time" but the stated format is `YYYY-MM-DDZ` (date only).
- The page itself says it "refers to querying the `/teamStandings` feed by tournament calendar UUID", while the endpoint is `/predictions/seasonsimulations`. It looks copied from the standings feed.
- The root element is described as "Required or optional".
- `rankPrediction@rankStatus` gives `UEFA Europe League`; the overview says "Europa League". Which string the feed sends is not confirmed.
- `ranking@rankStatus` is described as "Ranking position of the given team", but is typed String and has a `rankId`. It looks like an outcome label, not a position.
- No scale (percentage or probability) is given for `finishPrediction@value` and `rankPrediction@value`. No model inputs or simulation count are given.
- The polling rule does not say when the 30-second polling stops, or what happens between fixtures.

TM14:

- `highestSeasonRating`, `lowestSeasonRating` and `seasonAverageRating` sit on each team's `<ranking>`, but are described as the best, worst and average team "in the league". The overview calls them the team's own season metrics. The two readings conflict.
- The `tournamentCalendar` rating attributes say "of the team", but they sit on the tournament calendar. `confederationCompRank` and `globalCompRank` are described as "Rank of a team".
- The overview lists "points"; the schema has no `points` attribute.
- `{1TON}` (for `rank`) is not explained beyond "rank range or rank value". The range syntax is not given.
- `rankDt` is shown as `{YYYY-MM-DD}` in one example and `{Date}` in another.
- The type-constraint table says `type` + `confed`, `type` + `rank` and `type` + `rankDt` should use "documented supported combinations only", but the next list allows exactly these.
- `tournamentCalendar@name` is marked "JSON only", while XML gives the name as the element value.
- `division` is a sibling of `competition` and `tournamentCalendar`. The source does not say how global or confederation queries (many competitions) map to this one-competition shape.

TM15:

- The overview names penalties and corners as predicted. Neither is in the `stat` list, and no `stat@type` values are listed.
- `preMatchPredictions/players/player` has no documented `stat` child, though the overview says pre-match player predictions exist. This part of the schema looks truncated.
- `detailed=yes` is not explained. `_rt` and `{mode}` have no values.
- The separator for several `stat` values ("an array of statistics") is not given.
- `goal@type` is described as "The type of prediction that describes the goal". It looks like a copy error; no values are listed.
- `VAR` needs `live=yes`, but `live` is not a documented parameter of this feed.
- `venue@neutral` says both `yes` and `no` mean "the venue is associated with one of the contestants".
- `tournamentCalendar`, `competition/country` and `contestant/country` are marked "XML only" but carry a JSON-only `name`.
- `<ft>` is described as "full-time (second half)" scores.
- `livePrediction@timeSec` is "The minute taken in seconds". It is not clear if this is seconds within the minute or total seconds.
- `competitionCode` is called a "three-digit" code but typed String.
- The `matchOfficial@type` list ends with a stray `|`. The `matchOfficial` description is a broken sentence.
- `teamOfficial@lastName` "replaced secondName" refers to a field this page never shows.
