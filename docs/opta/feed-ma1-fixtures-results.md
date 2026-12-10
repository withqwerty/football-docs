---
source_type: curated
source_url: https://developers.statsperform.com/feed-ma1-detailed-fixtures-results
upstream_version: null
crawled_at: 2026-12-10
---
# Opta MA1 Detailed: fixtures and results feed

Source: Stats Perform's public knowledge base (June 2026). Some values are compared with real responses in "Values seen in real responses".

## What the feed returns

MA1_Detailed ("Fixtures and Results Detailed") returns a fixture list and match-level detail for the soccer competitions you subscribe to. One `match` record can hold:

| Data category | Included data |
| --- | --- |
| Fixture metadata | Date, kick-off time, match UUID, competition, season, stage, series, tournament calendar, venue, coverage level, update timestamp. |
| Contestants | Home and away contestants, contestant UUIDs, names, short names, official names, codes, countries, match positions. |
| Scores and results | Half-time, full-time, extra-time, penalties, total, aggregate and unconfirmed score values. |
| Live events | Goals, assists, penalties, cards, substitutions, VAR reviews, suspensions, match status, match clock, attendance, officials. |
| Lineups | Starting players, substitutes, shirt numbers, captain flag, formation, player positions, team officials. |
| Power Ratings | `currentPowerRating`, `highestSeasonRating`, `lowestSeasonRating`, `averageSeasonRating`, `currentCompetitionRank`, `currentConfederationRank`, `currentGlobalRank`. |

Use MA1_Detailed or the Tournament Calendar feed (`OT2`) to discover fixture, contestant, competition, tournament calendar, stage, series, country and venue UUIDs.

## Endpoints

Base URL: `https://api.statsperform.com`. Feed resource: `/sdapi/v1/soccerdata/matchdetailed`.

| Usage | Pattern |
| --- | --- |
| List of fixtures and results (filtered by query parameters) | `GET /sdapi/v1/soccerdata/matchdetailed?{queryParameters}` |
| One or more fixtures by UUID | `GET /sdapi/v1/soccerdata/matchdetailed?fx={fixtureUuid},{fixtureUuid}&{queryParameters}` |
| One fixture by path UUID | `GET /sdapi/v1/soccerdata/matchdetailed/{fixtureUuid}?{queryParameters}` |
| Fixtures and results in a tournament calendar | `GET /sdapi/v1/soccerdata/matchdetailed?tmcl={tournamentCalendarUuid}&{queryParameters}` |

- You can call the feed with no tournament calendar UUID and no match UUID. It then returns the first page of the full subscribed list, sorted by kick-off time, descending, by default.
- Full example: `GET https://api.statsperform.com/sdapi/v1/soccerdata/matchdetailed?_fmt={dataFormat}&tmcl={tournamentCalendarUuid}`.

## Common request rules

- Authentication uses OAuth. URLs are case-sensitive. Remove the `{}` placeholder braces in real calls.
- Start the query string with `?`, separate parameters with `&`. Use `,` for OR lists and `!` for NOT, only where a parameter supports them.
- Control parameters keep their `_` prefix: `_fmt`, `_clbk`, `_dlt`, `_fld`, `_pgNm`, `_pgSz`, `_ordSrt`, `_lcl`.
- `_fmt=jsonp` needs `_clbk`. Use a fixed callback name.
- Do not poll faster than the rate Stats Perform confirms for your contract.

## Query parameters

### Control parameters

| Parameter | What it does | Accepted values / format | Notes |
| --- | --- | --- | --- |
| `_fmt` | Response format. | `{dataFormat}` (for example `xml`, `json`, `jsonp`) | Global parameter. |
| `_clbk` | JSONP callback name. | Fixed function name. | Required when `_fmt=jsonp`. |
| `_dlt` | Return only assets changed since a date/time. | `{xsd:dateTime}` with timezone, or `{milliseconds}` since the epoch. UTC/GMT form: `YYYY-MM-DDThh:mm:ss%2B00:00`. | See "Delta updates". Combines with `tmcl`, `comp`, `mt.mDt` and other filters. |
| `_fld` | Return only some fields. | Comma-separated field shortcuts, for example `main.da,main.con.con.id,main.com.cou.id`. | Shortcuts follow XML path positions. See below. |
| `_ordSrt` | Sort by match date/time. | `asc`, `desc` | |
| `_pgNm` | Page number. | Integer, indexed from `1`. | Default `1`. Use with `_pgSz`. |
| `_pgSz` | Page size. | Integer: number of match definitions per page. | |
| `_lcl=en-op` | Opta naming in English instead of Opta Core naming. | Fixed value `en-op`. | Do not send a second `_lcl` in the same request. A duplicate `_lcl` returns error code `10203` (ambiguous/invalid request parameters). |

`_fld` shortcuts: take the first two letters of each word in a field name, or the first three letters of a one-word path part. Examples:

- `main.da` = `matchInfo` + `date`.
- `main.con.con.id` = `matchInfo` + `contestant` + `contestant` + `id`.
- `GET https://api.statsperform.com/sdapi/v1/soccerdata/matchdetailed/{fixtureUuid}?_fmt={dataFormat}&_fld=main.da,main.con.con.id,main.com.cou.id`

### Feed-specific filters

| Parameter / combination | What it filters | Accepted values / format | Notes |
| --- | --- | --- | --- |
| `fx` | One or more fixtures. | Single fixture UUID, single legacy Opta match ID, or comma-separated fixture UUID list. | Legacy IDs work only for a single match. Lists accept UUIDs only. |
| `{fixtureUuid}` (path) | One fixture. | `/matchdetailed/{fixtureUuid}` | Returns one fixture. Changes the root element (see "Response structure"). |
| `comp` | One or more competitions. | One competition UUID, or up to 50 in a comma-separated list. | Keep ID types consistent with other ID filters. |
| `comp` + `ctst` | A contestant in a competition. | `comp={competitionUuid}&ctst={contestantUuid}` | |
| `comp` + `mt.mDt` | A competition in a date range. | `mt.mDt=[YYYY-MM-DDTHH:MM:SSZ TO YYYY-MM-DDTHH:MM:SSZ]` | Maximum span one year. Legacy IDs work only when `comp` and `mt.mDt` are used together. |
| `ctst` + `ctstpos` | A contestant's home or away matches. | `ctst={contestantUuid}&ctstpos={home\|away}` | Across all competitions. |
| `ctst` + `ctst2` | Matches between two contestants. | `ctst={contestantUuid}&ctst2={contestantUuid}` | Across all competitions. |
| `ctst` + `ctst2` + `ctstpos` | Matches between two contestants where the first plays home or away. | `ctst={contestantUuid}&ctst2={contestantUuid}&ctstpos={home\|away}` | Across all competitions. |
| `ctst` + `ctst2` + `mt.mDt` | Matches between two contestants in a date range. | Date range in square brackets. | Maximum span one year. |
| `ctst` + `mt.mDt` | A contestant in a date range. | Date range in square brackets. | Maximum span one year. Legacy IDs work only when `ctst` and `mt.mDt` are used together. |
| `mt.mDt` | A match date range. | `[YYYY-MM-DDTHH:MM:SSZ TO YYYY-MM-DDTHH:MM:SSZ]` | Maximum span one year. Combines with `comp`, `ctst`, `srs`, `stg`, `tmcl`. |
| `tmcl` | A tournament calendar. | `tmcl={tournamentCalendarUuid}` | |
| `tmcl` + `ctst` | A contestant in a tournament calendar. | `tmcl={tournamentCalendarUuid}&ctst={contestantUuid}` | |
| `stg` | A stage. | `stg={stageUuid}` | Works with or without `tmcl` (`tmcl={tournamentCalendarUuid}&stg={stageUuid}`). |
| `srs` | A series. | `srs={seriesUuid}` | |
| `week` | A game week. | Integer: `1`, `2`, etc. | |
| `cvlv` | Coverage level (tier). | One value or a comma-separated list, `1` to `15`. | Not supported with a single fixture UUID (`fx` or path). If omitted, all tiers are returned. If nothing matches, the standard no-data error is returned. |
| `live` | Include live data (scores, goals, cards, attendance, officials). | `live={yes\|no}` | Default `live=no`. Empty `liveData` when no live data exists. Completed matches include live data in the default response. (source unclear: the source also says `liveData` is "only returned" with `live=yes`) |
| `lineups` + `live` | Include lineups and substitutes. | `lineups={yes\|no}&live=yes` | `lineups` needs `live=yes`. Data is in `liveData`. Add an entity filter such as `tmcl` or `ctst`. |
| `status` + `live` | Matches with one match status. | `Fixture`, `Played`, `Playing`, `Cancelled`, `Postponed`, `Suspended`, `All` | Needs `live=yes` and an entity filter such as `tmcl={tournamentCalendarUuid}`. One value only. Not case-sensitive. Default `All`. |
| `prsn` + `prsntp` | Matches where a person appears as player or team official. | `prsn={personUuid}&prsntp={player\|teamofficial}` | Needs `live=yes&lineups=yes`. (source unclear: the source example writes `prsntp={personType}`) |

## Delta updates (`_dlt`)

- `_dlt` returns only fixture and result assets created, updated or published after the given date/time that also match the other filters.
- Assets have no versioning system. Stats Perform recommends `_dlt` for update ingestion.
- Set `_dlt` to the time of your previous poll to the same feed. A gap between the poll interval and the `_dlt` window loses updates.
- Pattern: `GET https://api.statsperform.com/sdapi/v1/soccerdata/matchdetailed?_fmt={dataFormat}&_dlt={dateTime}&{queryParameters}`.
- Source example for one fixture: `GET https://api.statsperform.com/sdapi/v1/soccerdata/matchDetailed/bsu6pjne1eqz2hs8r3685vbhl?_fmt=xml&_dlt=2012-06-07T07:00:00%2000:00` (see "Notes on the source") (source unclear: the offset is `%2000:00`, not `%2B00:00` as the format rule says; the resource is `matchdetailed`, lower-case d).

## Polling tiers

The source gives one update trigger: "match time, date, teams, competition, round, season, lineup, card, goal, substitution, assist, or other key-event update". Its tier columns read as follows (the column layout looks shifted; see "Notes on the source"):

| Tier column | Recommendation as printed |
| --- | --- |
| Tier 15 | See Tier 13 (source unclear: the tier columns look shifted, so this text may belong to another tier) |
| Tier 12+14 | Post-match |
| Tier 4 | No more than one URL poll every 60 seconds for `<KO - 1h; KO + 4h>`; up to 1-hour interval for `<KO + 4h; KO + 8h>`; up to 24-hour interval 8h+ after match ending, lasting a maximum of 7 days (source unclear: the tier columns look shifted; these live-match windows may belong to another tier) |
| Tier 11+13 | One poll approximately 12-24 hours after each game ends; timing can vary (source unclear: the tier columns look shifted, so this may belong to another tier) |
| Tier 8+9+10, 6+7, 5, 1+2+3 | Not specified in source |

## Request rules that cause errors

- Wrong case, wrong operators or missing required parameters return an error.
- Mixed ID types in one request return an error. Use all UUIDs, all Opta Core IDs, or all Opta IDs.
  - Valid: `comp={competitionUuid}&stg={stageUuid}`.
  - Invalid: `comp={competitionUuid}&stg=urn:perform:optacore:stage:{ocId}`.
- Legacy IDs work only with `fx` (one match), `comp` + `mt.mDt` together, or `ctst` + `mt.mDt` together. A comma-separated `fx` list with legacy IDs is not supported.
- Two `_lcl` values in one request return error `10203`.
- `cvlv` with a single fixture UUID is not supported. No matches for the tier and criteria returns the standard no-data error.
- `mt.mDt` spans longer than one year are not allowed.

## Response structure

Fields use XML element names. JSON and JSONP contain similar fields, but XML-only containers may be missing or shaped differently.

### Root element

| Format and request | First element |
| --- | --- |
| XML, no path UUID (with or without `fx`) | `matchDetailed`, holding one or more `match` |
| XML, fixture UUID in path | `match` (no `matchDetailed`) |
| JSON/JSONP, no path UUID (with or without `fx`) | `match` (source unclear: the source also says the JSON root "is either match or matchDetailed") |
| JSON/JSONP, fixture UUID in path | `matchInfo` (no `match`) |

### Nesting outline

```
matchDetailed                      (XML only)
  match
    matchInfo
      description
      sport
      ruleset
      competition
        country
      tournamentCalendar
      stage
      series                       (optional)
      contestants                  (XML only)
        contestant
          country
      venue
    liveData                       (live=yes, or completed match)
      matchDetails
        periods                    (XML only)
          period
            suspensions
              suspension
        scores
          ht | ft | et | pen | total | aggregate | totalUnconfirmed
      goal                         (repeats)
      missedPen                    (repeats)
      card                         (repeats)
      substitute                   (repeats)
      VAR                          (repeats)
      penaltyShootout
        penaltyShot                (repeats)
      lineUp                       (live=yes&lineups=yes; one per contestant)
        player
        teamOfficial
      matchDetailsExtra
        attendance
        awayAttendance
        matchOfficials             (XML only)
          matchOfficial
```

In JSON/JSONP, the XML-only containers (`contestants`, `periods`, `matchOfficials`) are replaced by the child elements directly. `teamOfficial` is a list in JSON. In XML, `sport`, `ruleset`, `country`, `tournamentCalendar`, `stage` and `series` carry their name as the element value; in JSON they have a `name` attribute. The `venue` name is the XML element value and `shortName` in JSON.

For fixtures not yet played, many attributes are missing: scores, winners, contestant names, positions and IDs can be unknown until the feed updates.

### Legacy ID attributes

Most elements have an `ocId` (Opta Core ID) and `opId` (Opta ID). Event elements use prefixed forms such as `ocPlayerId`/`opPlayerId`, `ocContestantId`/`opContestantId`, `ocScorerId`/`opScorerId`. These appear only when you query by the matching legacy ID type. The value is an empty string when the ID does not exist. They are not repeated in the tables below. (source unclear: `card.opPlayerId` says "Opta Core legacy ID"; other `op*` attributes say "Opta legacy ID")

### `matchInfo`

| Attribute | Required | Type / format | Notes |
| --- | --- | --- | --- |
| `id` | Yes | UUID | Fixture/match UUID. |
| `coverageLevel` | Yes | String (numeric) | Data collection tier. |
| `optaBetting` | Yes | String | `1` if the game is offered for the Opta Betting product. |
| `date` | Yes | `YYYY-MM-DDZ` | UTC. |
| `time` | No | `hh:mm:ssZ` | UTC kick-off. Can be missing or empty until confirmed. |
| `localDate` | Not stated | `YYYY-MM-DD` | Local date of the match. Not in the source page; it is in kloppy's public MA1 sample. |
| `localTime` | Not stated | `hh:mm:ss` | Local kick-off time. Not in the source page; it is in kloppy's public MA1 sample. |
| `week` | No | String | |
| `attendanceInfoId` | No | String | `1` = Behind Closed Doors, `2` = Limited Audience. When present, `attendance` is suppressed. |
| `attendanceInfo` | No | String | For example `Behind Closed Doors`, `Limited Audience`. When present, `attendance` is suppressed. |
| `numberOfPeriods` | No | Integer | A regular match has 2. |
| `periodLength` | No | Integer | Minutes; regular match 45. |
| `overtimeLength` | No | Integer | |
| `varEnabled` | No | String | `0` = VAR info not collected; `1` = collected; attribute absent = unknown. |
| `nextMatchWinnerId` | No | UUID | Fixture the winner plays next (knockouts). |
| `nextMatchLoserId` | No | UUID | Fixture the loser plays next. |
| `lastUpdated` | Yes | `YYYY-MM-DDThh:mm:ssZ` | UTC. |

`description` (optional) is a string value, for example the contestant names.

### Common entity elements

`sport`, `ruleset`, `competition`, `country`, `tournamentCalendar`, `stage`, `series`, `contestant` and `venue` all have `id` (UUID, required) plus `ocId`/`opId`. Other attributes:

| Element | Attribute | Required | Type / values |
| --- | --- | --- | --- |
| `sport`, `ruleset`, `country`, `tournamentCalendar`, `stage`, `series` | `name` (JSON only) | Yes | String |
| `competition` | `name` | Yes | String |
| `competition` | `knownName` | No | String |
| `competition` | `sponsorName` | Yes | String |
| `competition` | `competitionCode` | Yes | String ("short three-digit competition code") (source unclear: typed String, so "three-character" is probably meant) |
| `competition` | `competitionFormat` | Yes | `Domestic league` \| `Domestic cup` \| `Domestic super cup` \| `International cup` \| `International super cup` |
| `tournamentCalendar`, `stage` | `startDate`, `endDate` | Yes | `YYYY-MM-DDZ` (UTC) |
| `stage` | `formatId` | Yes | UUID. Same format across seasons; `id` is per stage and season. |
| `series` | `formatId` | Yes | UUID of the series format. |
| `series` | `horizontal` | No | String. Display order for groups with the same vertical value. |
| `contestant` | `name`, `officialName` | Yes | String |
| `contestant` | `shortName` | No | String |
| `contestant` | `code` | No | String, 3 characters |
| `contestant` | `position` | Yes | `home` \| `away` |
| `contestant` | `id` | No | UUID. Missing if the contestant is not yet known. |
| `contestant` | `phrase` | No | String describing the probable contestant. Replaced by `probableTeams` when known. |
| `contestant` | `probableTeams` | No | UUID of the probable contestant |
| `contestant/country` | `id`, `name` (JSON only) | Yes | Country the contestant is from |
| `venue` | `neutral` | Yes | `no` \| `yes` (source unclear: the source describes both values as "the venue is associated with one of the contestants") |
| `venue` | `longName` | Yes | String |
| `venue` | `shortName` (JSON only) | Yes | String |
| `venue` | `latitude`, `longitude` | No | String |

### Power Ratings (on `contestant`)

| Attribute | Required | Type | Meaning |
| --- | --- | --- | --- |
| `currentPowerRating` | No | Decimal | Current Power Rating of the team. |
| `highestSeasonRating` | No | Decimal | Highest Power Rating in a season. |
| `lowestSeasonRating` | No | Decimal | Lowest Power Rating in a season. |
| `averageSeasonRating` | No | Decimal | Average Power Rating in a season. |
| `currentCompetitionRank` | No | Integer | Current competition rank. |
| `currentConfederationRank` | No | Integer | Current confederation rank. |
| `currentGlobalRank` | No | Integer | The source describes it as "Current confederation rank" (see notes). (source unclear: the description copies the `currentConfederationRank` line above) |

### `liveData/matchDetails`

| Attribute | Required | Type / values | Notes |
| --- | --- | --- | --- |
| `periodId` | Yes | Integer: `1` First half, `2` Second half, `3` Extra time - first half, `4` Extra time - second half, `5` Penalty shootout, `10` Half time, `11` End of second half - before extra time, `12` Extra time - half time, `13` End of extra time - before penalties, `14` Full time, `16` Pre-match | Current period. |
| `matchStatus` | Yes | `Fixture` \| `Playing` \| `Played` \| `Cancelled` \| `Postponed` \| `Suspended` \| `Awarded` | `Awarded` = match awarded to one contestant with a result. (not stated in the source: a description for `Played`) |
| `matchTime` | No | Dynamic | Current minute. Only some competitions, only while `Playing`. |
| `matchTimeMin` | Yes | Integer | Current match minute. (not stated in the source: the value before kick-off; `matchTime` exists only while `Playing`) |
| `matchTimeSec` | Yes | Integer | Current match second. (not stated in the source: the value before kick-off; `matchTime` exists only while `Playing`) |
| `delay` | No | String, for example `VAR Review` | Shown only during the delay. |
| `varReason` | No | `Goal` \| `No goal` \| `Penalty awarded` \| `Penalty not awarded` \| `Red card given` \| `Card upgrade` \| `Mistaken Identity` \| `Other` | Shown only during a VAR review. (source unclear: the source says `VAR.type` aligns with this value, but the goal values differ: `Goal` vs `Goal awarded`) |
| `playerId`, `contestantId` | No | UUID | Player and team under VAR review. Shown only during the review. |
| `winner` | No | `home` \| `away` \| `draw` | Only when `matchStatus="Played"`. |
| `leg` | No | Integer | Leg of the tie. |
| `relatedMatchId` | No | UUID | Related match. |
| `relatedMatchOpId` | No | String | Opta ID of the related match. |
| `aggregateWinnerId` | Not specified | UUID | Aggregate winner between the two contestants. |
| `aggregateId` | No | UUID | Links both legs of a two-legged tie. |
| `previousAggregateIds` | No | String | Aggregate IDs of previous rounds (for example `previousRoundAggregateId1`, `previousRoundAggregateId2`). |
| `previousMatchIds` | No | UUID | "Previous Match". |
| `advancementAggregateId` | No | UUID | The `aggregateId` whose winner advances. |
| `matchLengthMin`, `matchLengthSec` | No | Integer | Full minutes and extra seconds played, including stoppage time. Only when `Played`. |
| `contestantOfTheMatchId` | No | UUID | Team of the Match. |
| `playerOfTheMatch`, `playerOfTheMatchId` | No | String, UUID | Player of the Match. |
| `goalkeeperOfTheMatch`, `goalkeeperOfTheMatchId` | No | String, UUID | Goalkeeper of the Match. |

### Periods and suspensions

`period` is visible only when `matchStatus` is `Playing`, `Played`, `Suspended`, `Cancelled` or `Postponed`.

| Element | Attribute | Required | Type / values |
| --- | --- | --- | --- |
| `period` | `id` | Yes | Integer: `1` \| `2` \| `3` \| `4` |
| `period` | `start`, `end` | Yes | `YYYY-MM-DDThh:mm:ssZ` (UTC) |
| `period` | `lengthMin`, `lengthSec` | Yes | Integer, includes stoppage time |
| `period` | `announcedInjuryTime` | Yes | Integer, seconds |
| `suspension` | `start`, `end` | Not specified | `YYYY-MM-DDTHH:MM:SSZ` (UTC) |
| `suspension` | `reason` | No | String; listed value: `clock affecting early end` |

### Scores

Each child of `scores` has integer `home` and `away` attributes.

| Element | Meaning | Notes |
| --- | --- | --- |
| `ht` | Half-time score | Only after the first half ends. |
| `ft` | Full-time (second half) score | Source marks `home` as required, `away` as conditional. (source unclear: all other score elements mark both as conditional) |
| `et` | Extra-time score | |
| `pen` | Penalty shootout score | |
| `total` | Total score | |
| `aggregate` | Aggregate score | Two-legged matches only. |
| `totalUnconfirmed` | Unconfirmed goal total | Tier 13 only. See below. |

**Unconfirmed goals (Tier 13).** When analysts first collect a goal and scorer, a `goal` event appears with `unconfirmed="yes"`, and `totalUnconfirmed` appears in `scores`. When all goal details are entered, the score increments by one (source unclear: the source names a "score" element, which does not exist; `scores` is probably meant) and both `unconfirmed` and `totalUnconfirmed` are removed. If the goal is disallowed, the `goal` event and `unconfirmed` are removed. Early goals can be disallowed or have the scorer corrected. Ignore these fields if you only want confirmed scores.

### Events

All event elements below are direct children of `liveData` and repeat. Each has `contestantId` (UUID of the team), `timeMin` (Integer), `timeMinSec` (`mm:ss`), `timestamp` (UTC `YYYY-MM-DDThh:mm:ssZ`) and `lastUpdated` (UTC `YYYY-MM-DDThh:mm:ssZ`), conditional on the element being present. `optaEventId` (String) is optional.

#### `goal`

| Attribute | Required | Type / values | Notes |
| --- | --- | --- | --- |
| `type` | Conditional | `G` (goal) \| `OG` (own goal) \| `PG` (penalty goal) | |
| `scorerId`, `scorerName` | Conditional | UUID, String | |
| `assistPlayerId`, `assistPlayerName` | No | UUID, String | Absent if no assist. |
| `secondAssistPlayerId`, `secondAssistPlayerName` | No | UUID, String | Absent if no assist. |
| `homeScore`, `awayScore` | Conditional | Integer | Score after the goal. |
| `periodId` | Conditional | Integer: `1` \| `2` \| `3` \| `4` | |
| `timestamp` | Conditional | Date/time | Optional for coverage level 3. |
| `unconfirmed` | No | `yes` \| `no` | Tier 13 only; temporary. |
| `varReviewed` | No | String, for example `yes` | Goal awarded after a VAR review. |
| `originalDecision` | No | `Goal awarded` \| `Goal not awarded` | Original decision before VAR. |

The player on a VAR-reviewed goal may not be the scorer. The review can concern another player, for example an offside check.

#### `missedPen`

| Attribute | Required | Type / values |
| --- | --- | --- |
| `type` | Conditional | `PM` (penalty missed) \| `PS` (penalty saved) |
| `playerId`, `playerName` | Conditional | UUID, String: the player who missed or had the penalty saved |
| `periodId` | Conditional | Integer: `1` \| `2` \| `3` \| `4` |

#### `card`

| Attribute | Required | Type / values | Notes |
| --- | --- | --- | --- |
| `type` | Conditional | `YC` (yellow) \| `Y2C` (second yellow) \| `RC` (red) | |
| `playerId`, `playerName` | No | UUID, String | Player who received the card. |
| `teamOfficialId`, `officialName` | No | UUID, String | Only when the card goes to a team official. |
| `cardReason` | Conditional | String, see below | |
| `periodId` | Conditional | Integer: `1` \| `2` \| `3` \| `4` | |

`cardReason` values for `type="YC"`: `Foul`, `Persistent infringement`, `Hand Ball`, `Dangerous play`, `Time wasting`, `Argument`, `Dissent`, `Simulation`, `Excessive celebration`, `Encroachment`, `Leaving field of play`, `Entering field of play`, `Off the ball foul`, `Not Retreating`, `Entering referee review area`, `Excessive usage of review signal`, `Other Reason`.

`cardReason` values for `type="RC"`: `Violent conduct`, `Spitting`, `Professional Foul Last Player`, `Professional Foul Handball`, `Serious Foul`, `Foul and abusive language`, `Entering video operations room`.

The source lists no reasons for `Y2C`.

#### `substitute`

| Attribute | Required | Type / values | Notes |
| --- | --- | --- | --- |
| `playerOnId`, `playerOnName` | Conditional | UUID, String | Player coming on (match name). |
| `playerOffId`, `playerOffName` | Conditional | UUID, String | Player going off (match name). |
| `subReason` | Conditional | `Tactical` \| `Injury` | |
| `periodId` | Conditional | Integer: `1` \| `2` \| `3` \| `4` | |
| `timestamp` | Conditional | Date/time | Optional for coverage level 3. |

Legacy forms here are `ocPlayerOnId`/`opPlayerOnId` and `ocPlayerOffId`/`opPlayerOffId`.

#### `VAR`

Appears only in games with a VAR review. It lists every review and updates during the game.

| Attribute | Required | Type / values | Notes |
| --- | --- | --- | --- |
| `type` | Conditional | `Goal awarded` \| `Goal not awarded` \| `Penalty awarded` \| `Penalty not awarded` \| `Red card given` \| `Card upgrade` \| `Mistaken Identity` \| `Other` | Event or decision under review. |
| `decision` | Conditional | `Confirmed` \| `Cancelled` | Referee decision after review. |
| `outcome` | Conditional | `Goal` \| `No goal` \| `Penalty` \| `No penalty` \| `Red card awarded` \| `No red card` \| `Ref cautions/sends off different player` \| `Player originally cautioned confirmed` | What stands after review. (source unclear: the outcome table below spells three values differently and adds `No change`, `Card upgraded` and `n/a`) |
| `playerId`, `playerName` | Conditional | UUID, String | Player involved. |
| `optaEventUnderReviewId` | No | String | Opta event ID under review. Goals only. Released 12 November 2019. |
| `periodId` | Conditional | Integer: `1` \| `2` \| `3` \| `4` \| `5` | |
| `ownGoal` | No | String, always `yes` | Only on a cancelled own goal: `type="Goal awarded"`, `decision="Cancelled"`, `outcome="No goal"`. |

The source's VAR outcome table (values as printed there):

| `type` | `decision` | `outcome` | Meaning |
| --- | --- | --- | --- |
| `Goal awarded` | `Confirmed` | `Goal` | Original decision not changed |
| `Goal awarded` | `Cancelled` | `No goal` | Original decision changed |
| `Goal not awarded` | `Confirmed` | `No goal` | Not changed |
| `Goal not awarded` | `Cancelled` | `Goal` | Changed |
| `Penalty awarded` | `Confirmed` | `Penalty` | Not changed |
| `Penalty awarded` | `Cancelled` | `No penalty` | Changed |
| `Penalty not awarded` | `Confirmed` | `No penalty` | Not changed |
| `Penalty not awarded` | `Cancelled` | `Penalty` | Changed |
| `Red card given` | `Confirmed` | `Red card` | Not changed (source unclear: the attribute list spells it `Red card awarded`) |
| `Red card given` | `Cancelled` | `No red card` | Changed |
| `Card upgrade` | `Confirmed` | `No change` | Not changed (source unclear: `No change` is not in the `outcome` attribute list) |
| `Card upgrade` | `Cancelled` | `Card upgraded` | Changed (source unclear: `Card upgraded` is not in the `outcome` attribute list) |
| `Mistaken identity` | `Confirmed` | `Player originally cautioned/sent off confirmed` | Not changed (source unclear: the attribute list spells it `Player originally cautioned confirmed`, and the type `Mistaken Identity`) |
| `Mistaken identity` | `Cancelled` | `Ref cautions/sends off a different player` | Changed (source unclear: the attribute list spells it `Ref cautions/sends off different player`, and the type `Mistaken Identity`) |
| `Other` | `Cancelled` | `n/a` | Printed as "not changed" (source unclear: the two `Other` rows look swapped; `n/a` is not in the attribute list) |
| `Other` | `Confirmed` | `n/a` | Printed as "changed" (source unclear: the two `Other` rows look swapped; `n/a` is not in the attribute list) |

VAR data appears in three places:

| Element | Attributes | When |
| --- | --- | --- |
| `matchDetails` | `delay`, `varReason`, `playerId`, `contestantId` | Live flag, only while a review runs. |
| `goal` | `varReviewed`, `originalDecision` | On goals affected by VAR. |
| `VAR` | `type`, `decision`, `outcome`, `playerId`, `playerName`, `optaEventId`, `contestantId`, `periodId`, `timeMin`, `timeMinSec`, `lastUpdated` | Full list of reviews. |

#### `penaltyShootout/penaltyShot`

| Attribute | Required | Type / values |
| --- | --- | --- |
| `outcome` | Conditional | `scored` \| `missed` \| `saved` |
| `playerId` | Conditional | UUID of the taker |
| `scorerName` | Conditional | String, match name of the taker |
| `contestantId` | Conditional | UUID of the team taking the penalty |
| `teamPenaltyNumber` | Conditional | Integer, ordinal number of the team's penalty |

`penaltyShot` has `timeMin`, `timeMinSec`, `timestamp` and `lastUpdated`, but the source lists no `periodId` or `optaEventId` for it. (source unclear: the `penaltyShot.timestamp` description says "when the substitution was made")

### Lineups

`lineUp` appears once per contestant, only with `live=yes&lineups=yes` and when data exists.

| Element | Attribute | Required | Type / values | Notes |
| --- | --- | --- | --- | --- |
| `lineUp` | `contestantId` | Yes | UUID | |
| `lineUp` | `formationUsed` | No | String, for example `4411` | Not on every match. Formations: MA3 guide, Appendix 5. |
| `player` | `playerId` | Yes | UUID | |
| `player` | `firstName`, `lastName` | Yes | String | |
| `player` | `shortFirstName`, `shortLastName`, `birthName`, `knownName` | No | String | |
| `player` | `matchName` | No | String | Not on every player. Prefer it to `firstName`/`lastName` when present. |
| `player` | `shirtNumber` | Yes | Integer | |
| `player` | `position` | Yes | `Goalkeeper` \| `Wing Back` \| `Defender` \| `Defensive Midfielder` \| `Attacking Midfielder` \| `Midfielder` \| `Striker` \| `Substitute` | |
| `player` | `positionSide` | No | `Left` \| `Right` \| `Centre` \| `Left/Centre` \| `Centre/Right` | All positions except `Substitute`. |
| `player` | `subPosition` | No | `Goalkeeper` \| `Defender` \| `Attacker` \| `Midfielder` \| `Striker` \| `Unknown` | Only when `position="Substitute"`. (source unclear: the list has both `Attacker` and `Striker`) |
| `player` | `formationPlace` | Yes | String, for example `1` | Place in the formation. |
| `player` | `captain` | No | String, always `yes` | Starting captain only. Does not change if the armband moves. |
| `teamOfficial` | `id` | Yes | UUID | List type in JSON. |
| `teamOfficial` | `firstName`, `lastName` | Yes | String | `lastName` replaced `secondName`. |
| `teamOfficial` | `shortFirstName`, `shortlastName` | Yes | String | Casing as printed in the source. (source unclear: `player` and `matchOfficial` use `shortLastName`; the true name is not confirmed) |
| `teamOfficial` | `knownName` | No | String | |
| `teamOfficial` | `type` | Yes | String, for example `manager` | |

### `matchDetailsExtra`

| Element | Content | Notes |
| --- | --- | --- |
| `attendance` | Value: attendance of the match | Suppressed when `matchInfo` has `attendanceInfoId`/`attendanceInfo`. |
| `awayAttendance` | Value: number of away fans | England and Scotland only. |
| `matchOfficials/matchOfficial` | Attributes below | `matchOfficials` is XML only. |

| `matchOfficial` attribute | Required | Type / values |
| --- | --- | --- |
| `id` | Yes | UUID |
| `type` | Yes | Examples: `Main` \| `Assistant referee 1` \| `Assistant referee 2` \| `Fourth official` \| `Video Assistant Referee` \| `Assistant VAR Official` (source unclear: the source list ends with a stray `\|`, so it may be cut short) |
| `firstName`, `lastName`, `shortFirstName`, `shortLastName` | Yes | String |
| `knownName` | No | String |

## Values seen in real responses

Reuters Graphics' sportlich client (MIT licence, 2024) has MA1 types that quicktype
generated from real JSON responses of `/soccerdata/match/` (basic MA1, not
MA1_Detailed) for Euro 2020, the 2022 World Cup and Euro 2024. For some fields,
quicktype recorded every value it saw; `sdapi-endpoints.md` lists them. They show
what those tournaments contained, not every value the API can send. Where they
differ from the source text above:

- **`card.cardReason`.** The responses have `Handball`, `Persistent Infringement`,
  `Professional Foul Last Man`, `Foul and Abusive Language`, `Other reason` and
  `Entering field`, where the source has `Hand Ball`, `Persistent infringement`,
  `Professional Foul Last Player`, `Foul and abusive language`, `Other Reason` and
  `Entering field of play`. They also have `Tactical Foul`, `Not visible` and
  `Extra flag to checker`, which the source does not list. Compare reasons without
  case, and do not treat either list as complete.
- **`VAR.outcome`.** The responses have `Card upgraded`, which only the source's
  outcome table lists, not its attribute row.
- **`matchOfficial.type`.** The responses have the six values the source lists, and
  no other.
- **`varReason`, `VAR.type` and `goal.originalDecision`.** quicktype gave the three
  fields one value list: `Card upgrade`, `Goal awarded`, `Goal not awarded`,
  `Penalty awarded` and `Penalty not awarded`. It has no `Goal` or `No goal`. But
  `varReason` shows only while a review runs, so the responses may not include it.
- **JSON layout.** `penaltyShot` is a direct child of `liveData`, with no
  `penaltyShootout` element, and `matchOfficial` is a direct child of
  `matchDetailsExtra`. `matchInfo` can also have a `var` field, which the source
  does not describe.

## Live and lineups behaviour

- Default `live=no` does not return `liveData`, except for completed matches, which include it by default. (source unclear: the source also says `liveData` is "only returned" with `live=yes`)
- `live=yes` adds `liveData`: match details, scores, events, attendance, officials.
- `live=yes&lineups=yes` adds `lineUp`. `lineups` without `live=yes` is not valid.
- With no live data yet (for example a scheduled fixture), `liveData` is empty and some sub-elements are missing. They appear when the feed updates.
- `periods`, `period`, `scores`, `ht` and `total` show only when `matchStatus` is `Playing`, `Played`, `Suspended`, `Cancelled` or `Postponed`.
- Scope live and lineup requests with an entity filter such as `tmcl` or `ctst`. `status` requires one.

## Gotchas

- The root element changes with format and request shape. Parse for `matchDetailed`, `match` or `matchInfo` as the table above shows.
- The four `period.id` values (`1`-`4`) differ from `matchDetails.periodId`, which also uses `5`, `10`-`14` and `16`.
- `status` filter values exclude `Awarded`, but `matchStatus` can be `Awarded`.
- `varReason` uses `Goal`/`No goal`, but `VAR.type` uses `Goal awarded`/`Goal not awarded`.
- The `matchDetails` VAR attributes disappear when the review ends. Use the `VAR` element for history.
- Tier 13 `unconfirmed` goals can vanish. Do not treat them as final.
- `timestamp` on `goal` and `substitute` is optional at coverage level 3.
- Legacy `oc*`/`op*` attributes appear only when you query by that legacy ID type.
- `contestant` can be missing or have only `phrase`/`probableTeams` before the teams are known.

## Notes on the source

- The polling table is misaligned. "Tier 15" says "See Tier 13". The live-match polling windows sit under "Tier 4", and the post-match poll under "Tier 11+13". Four tier columns say "Not specified in source".
- The `_dlt` example writes the offset as `%2000:00` (an encoded space), not `%2B00:00` as the format rule says. It also uses `matchDetailed` with a capital D, but the resource is `matchdetailed` and URLs are case-sensitive.
- The `_fld` rules repeat the "first two letters of each word" rule twice. The three-letter rule for one-word parts is the only extra detail.
- The `matchDetailed` notes say the JSON root "is either match or matchDetailed", then say JSON never returns `matchDetailed`. They also say "matches is the first element", which looks like a typo for `matchDetailed`.
- `venue.neutral` describes both `yes` and `no` as "the venue is associated with one of the contestants".
- `currentGlobalRank` is described as "Current confederation rank of the contestant", a copy of the line above.
- `competitionCode` is "the short three-digit competition code". It is a String, so "three-character" is probably meant.
- `scores/ft` marks `home` as required and `away` as conditional. All other score elements mark both as conditional.
- `card.opPlayerId` says it is returned when queried by "Opta Core legacy ID". Other `op*` attributes say "Opta legacy ID".
- `card` lists `optaEventId` twice.
- `penaltyShot.timestamp` says "when the substitution was made". `penaltyShot.scorerName` reads "the player who the penalty", with a word missing.
- `matchOfficial.type` ends with a trailing `|`, so the list may be cut short.
- The VAR `outcome` attribute values differ from the outcome table: `Red card awarded` vs `Red card`; `Ref cautions/sends off different player` vs `Ref cautions/sends off a different player`; `Player originally cautioned confirmed` vs `Player originally cautioned/sent off confirmed`. `No change`, `Card upgraded` and `n/a` appear only in the table. `Mistaken Identity` is capitalised in the attribute list and `Mistaken identity` in the table.
- The two `Other` rows in the VAR table look swapped: `Cancelled` says "not changed" and `Confirmed` says "changed".
- The VAR usage table says `VAR.type` "aligns with the `varReason` value", but the goal values differ (`Goal` vs `Goal awarded`).
- `liveData` and `matchDetailsExtra` are "Optional (Required with live=yes)". Elsewhere the source says `liveData` is "only returned" with `live=yes`, but also that completed matches include live data by default.
- `matchTimeMin` and `matchTimeSec` are marked required, but `matchTime` exists only while `Playing`. Their behaviour before kick-off is not stated.
- The `totalUnconfirmed` and `unconfirmed` notes say the "score" element increments. No element named `score` exists; `scores` is probably meant.
- `aggregateWinnerId` and `suspension` `start`/`end` have no required flag in the source.
- The `suspensions` path is spelt `matcheDetailed`, and the notes write `live-yes` for `live=yes`.
- `matchStatus` has no description for `Played`. "interurpted" and "missedc" are typos in the source.
- `teamOfficial.shortlastName` uses a lower-case `l`, unlike `shortLastName` on `player` and `matchOfficial`. The true attribute name is not confirmed.
- `subPosition` lists both `Attacker` and `Striker`.
- The `prsn` example writes `prsntp={personType}`, while the values column gives `player` and `teamofficial`.
