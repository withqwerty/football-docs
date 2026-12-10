---
source_type: curated
source_url: https://developers.statsperform.com/feed-ma21-live-win-probability
upstream_version: null
crawled_at: 2026-12-10
---
# Opta MA21 live win probability and MA27 match momentum feeds

Source: Stats Perform's public knowledge base (June 2026). Not checked against live responses.

This page covers two Opta soccer feeds from the Stats Perform Sports Data API (SDAPI):

- **MA21 Live Win Probability** (`/matchlivewinprobability`). Source: https://developers.statsperform.com/feed-ma21-live-win-probability
- **MA27 Match Momentum** (`/predictions/momentum`). Source: https://developers.statsperform.com/feed-ma27-match-momentum

Both knowledge-base pages show "Published June 25, 2026". Both document the response with XML element names. JSON responses contain similar fields, but some XML-only wrapper nodes are left out or are shown differently.

## Common request rules

- Authentication uses OAuth. See the Stats Perform FAQs, API Overview and Authentication Guide.
- URLs are case-sensitive. The base URL format is `{protocol}://{requestDomain}/{feedResource}`. Remove the `{}` placeholder braces in real calls.
- Start the query string with `?`. Separate parameters with `&`. Use `,` (OR) and `!` (NOT) only where a parameter supports them.
- `_fmt` sets the response format (MA27 gives `xml`, `json` or `jsonp`). If `_fmt=jsonp`, you must also send `_clbk` with a fixed callback name. Override random callback names from frameworks such as jQuery.

## Common elements (both feeds)

The `matchInfo` block and the basic `liveData/matchDetails` block are nearly the same in both feeds. The root is `matchLiveWinProbability` (MA21) or `matchMomentum` (MA27). Paths below start at `matchInfo` or `liveData`.

XML-only notes:

- The root element is XML only. It carries `xmlns:soccerdata` = `http://www.performgroup.com/schema/soccerdata`. In JSON the root element is `matchInfo`.
- `contestants` and `periods` are XML-only wrappers with no attributes. JSON/JSONP return the individual `contestant` and `period` elements.
- In XML, the element value of `sport`, `ruleset`, `country`, `tournamentCalendar`, `stage`, `series` and `venue` is the name. The `name` attribute on these elements is JSON only.
- `description` is an optional string value (for example, the contestant names). It has no attributes.

### matchInfo and child elements

"Req" columns: Y = required, N = optional, - = not listed for that feed. "UUID" means "String; alphanumeric UUID".

| Element | Attribute | Type / format | MA21 | MA27 | Notes |
| --- | --- | --- | --- | --- | --- |
| `matchInfo` | `id` | UUID | Y | Y | Fixture or match ID. |
| `matchInfo` | `coverageLevel` | String; numeric | Y | Y | Coverage level, also known as Tier. |
| `matchInfo` | `opId` / `ocId` | String | N | - | Opta / Opta Core match ID. Returned only if queried by that legacy ID. Empty string if the ID does not exist. (not stated in the source: how to query MA21 by legacy ID) |
| `matchInfo` | `date` | `YYYY-MM-DDZ` | Y | Y | UTC date. |
| `matchInfo` | `time` | `hh:mm:ssZ` | N | N | UTC start time. Can be absent or empty until confirmed. |
| `matchInfo` | `localDate` | `YYYY-MM-DD` | Y | Y | Local date. |
| `matchInfo` | `localTime` | `hh:mm:ss` | N | Y | Local start time. |
| `matchInfo` | `week` | String | N | N | |
| `matchInfo` | `attendanceInfoId` | MA21 String; MA27 Integer | N | N | `1` = Behind Closed Doors; `2` = Limited Audience. |
| `matchInfo` | `attendanceInfo` | String | N | N | For example, Behind Closed Doors or Limited Audience. If either attendance attribute is returned, the `attendance` node under `matchDetailsExtra` is suppressed. (source unclear: MA21 documents no `matchDetailsExtra` element) |
| `matchInfo` | `numberOfPeriods` | Integer | N | Y | A regular match has two periods. |
| `matchInfo` | `periodLength` | Integer | N | Y | A regular period is 45 minutes. |
| `matchInfo` | `overtimeLength` | Integer | N | - | |
| `matchInfo` | `varEnabled` | String; `0`, `1` or absent | N | - | `0` = VAR info not collected; `1` = collected; absent = unknown. |
| `matchInfo` | `var` | Integer | - | Y | Indicates whether VAR is applicable in the match. |
| `matchInfo` | `lastUpdated` | `YYYY-MM-DDThh:mm:ssZ` | Y | Y | UTC time of the last update to the record. |
| `sport`, `ruleset` | `id`, `name` | UUID; String | Y | Y | `name` is JSON only. |
| `competition` | `id` | UUID | Y | Y | |
| `competition` | `opId` / `ocId` | String | N | - | Same legacy-ID rule as `matchInfo`. |
| `competition` | `name` | String | Y | Y | |
| `competition` | `knownName` | String | N | Y | |
| `competition` | `sponsorName` | String | Y | - | |
| `competition` | `competitionCode` | String | Y | Y | "Short three-digit competition code". (source unclear: MA21 calls the contestant `code` "three-character", so "three-digit" may be an error) |
| `competition` | `competitionFormat` | Enum | Y | Y | `Domestic league`, `Domestic cup`, `Domestic super cup`, `International cup`, `International super cup` |
| `competition/country` | `id`, `name` | UUID; String | Y | Y | Country in which the competition is based. |
| `tournamentCalendar` | `id`, `startDate`, `endDate`, `name` | UUID; `YYYY-MM-DDZ`; String | Y | Y | MA21 also lists `opId` / `ocId` (Opta / Opta Core season ID). |
| `stage` | `id`, `formatId`, `startDate`, `endDate`, `name` | UUID; `YYYY-MM-DDZ`; String | Y | Y | Same `formatId` can repeat across seasons; the stage `id` is linked to stage and season. MA21 also lists `opId` / `ocId`. (source unclear: both pages give the `stage` path as `matches/match/...`, copied from another feed) |
| `series` (optional) | `id`, `formatId`, `name` | UUID; String | Y | Y | MA21 also lists `opId` / `ocId` and `horizontal` (String, N: display order for fixtures and standings for groups with the same vertical value). |
| `contestant` | `id` | UUID | Y | Y | Can be absent until the contestants are known. MA21 also lists `opId` / `ocId`. |
| `contestant` | `name`, `officialName` | String | Y | Y | |
| `contestant` | `shortName` | String | N | N | |
| `contestant` | `code` | String | N | N | Three-character code, often used on TV scoreboards. |
| `contestant` | `position` | `home`, `away` | Y | Y | |
| `contestant/country` (optional) | `id`, `name` | UUID; String | Y | Y | Country the contestant is from. |
| `venue` (optional) | `id` | UUID | Y | Y | |
| `venue` | `neutral` | `no`, `yes` | N | N | `yes` = neutral venue. |
| `venue` | `longName` | String | Y | Y | |
| `venue` | `shortName` | String | N | N | MA27 marks it "JSON only". (source unclear: MA27 lists no `name`, and MA21 marks `name` as JSON only; the MA27 entry is probably a mistake) |
| `venue` | `latitude`, `longitude` | String | N | N | |
| `venue` | `name` | String | Y (JSON only) | - | |

### liveData/matchDetails, periods and scores

`liveData` has no attributes. If no live data is available (fixture scheduled, not yet playing or not yet played), the feed can return an empty `liveData` element and leave out sub-elements.

Period ID enum (used where noted below): `1` First half; `2` Second half; `3` Extra time first half; `4` Extra time second half; `5` Penalty shootout; `10` Half time; `11` End of second half before extra time; `12` Extra time half time; `13` End of extra time before penalties; `14` Full time; `16` Pre-match.

| Element | Attribute | Type / format | MA21 | MA27 | Notes |
| --- | --- | --- | --- | --- | --- |
| `matchDetails` | `periodId` | Period ID enum | Y | Y | Current period. MA21 adds "Covers regular time only". (source unclear: MA21 says regular time only but lists extra-time and shoot-out values) |
| `matchDetails` | `matchStatus` | Enum | Y | Y | `Fixture`, `Playing`, `Played`, `Cancelled`, `Postponed`, `Suspended`, `Awarded`. `Awarded` = match did not take place, or one contestant was awarded the match with a result. |
| `matchDetails` | `matchTime` | Integer | N | - | Current minute. Only for certain competitions, and only when `matchStatus="Playing"`. |
| `matchDetails` | `winner` | `home`, `away`, `draw` | N | N | Only when `matchStatus="Played"`. |
| `matchDetails` | `leg` | Integer | N | - | |
| `matchDetails` | `aggregateId` | UUID | N | N | Links both legs of a paired match. |
| `matchDetails` | `previousAggregateIds` | String | N | N | For example `previousRoundAggregateId1`, `previousRoundAggregateId2`. |
| `matchDetails` | `previousMatchIds` | UUID | N | N | |
| `matchDetails` | `advancementAggregateId` | UUID | N | N | Which aggregate winner advances. |
| `matchDetails` | `matchLengthMin`, `matchLengthSec` | Integer | N | N | Full minutes, plus extra seconds, including stoppage time. Only when `matchStatus="Played"`. |
| `matchDetails` | `contestantOfTheMatchId`, `playerOfTheMatchId`, `goalkeeperOfTheMatchId` | UUID | N | - | |
| `matchDetails` | `playerOfTheMatch`, `goalkeeperOfTheMatch` | String | N | - | Names. |
| `period` | `id` | MA21 `1`, `2`; MA27 `1`-`4` | Y | Y | MA21: "Covers regular time only". (source unclear: MA21 `matchDetails/periodId` lists extra-time and shoot-out values) |
| `period` | `start`, `end` | `YYYY-MM-DDThh:mm:ssZ` | Y | Y | UTC. |
| `period` | `lengthMin`, `lengthSec` | Integer | Y | Y | Includes stoppage time. |
| `period` | `announcedInjuryTime` | Integer | Y | Y | In seconds. (source unclear: MA21 gives `suspension/announcedInjuryTime` in minutes) |
| `scores/ht`, `scores/ft`, `scores/total` | `home`, `away` | Integer | Y | Y | Half-time, full-time and total scores. (source unclear: MA21 marks `ft` `away` as "Yes, if element is present" and calls `ft` "full-time, second-half scores") (source unclear: both pages give the `ht` path as `matches/match/...`, copied from another feed) |

`periods`/`period` are returned only if the call includes `live=yes` (not stated in the source: a `live` query parameter; neither page documents one), data is available, and `matchStatus` is `Playing`, `Played`, `Suspended`, `Cancelled` or `Postponed`. `scores` follows the same status rule.

---

## Part 1: MA21 Live Win Probability

### What it measures

The feed gives match win, draw and loss probability data for the two contestants in a fixture. It returns pre-match predictions before kick-off and live predictions after the match starts.

The model predicts goal rates for each team and runs more than 100,000 simulations. The source lists these model inputs:

| Model input | Description (as stated) |
| --- | --- |
| Team quality | Strength signal for the contestant. |
| Opponent quality | Strength signal for the opposing contestant. |
| Home advantage | Adjustment for home-side advantage. |
| Yellow cards | Discipline factor that can affect expected outcome. |
| Red cards | Discipline factor with larger match-state impact. |
| Game state | Current match state used during live updates. |
| Time in match | Elapsed match time used during live prediction updates. |
| Goals | Current scoring state. |
| Penalty calls | Awarded or missed penalty events that can materially affect probability. |
| xG for and against | Expected goals signal for each side. |
| Injury time and stoppage time | Remaining-time and added-time context used in live simulations. |

Outputs and scale:

- Each prediction set has three `prediction` children: `Home`, `Away` and `Draw`.
- The `probability` values in a set add up to 100. Read each value as a percentage.
- Each value "should always be rounded to one decimal place".

Update cadence: live predictions update through the match "based on key events". Each live set carries the match minute and second of the latest delivery.

Availability: currently the English Premier League (EPL) only. Stats Perform can roll it out to more competitions; confirm with an Account Manager.

Methodology article: https://www.theanalyst.com/eu/2021/11/live-win-probability/

### Endpoints

Base URL: `https://api.statsperform.com`. Feed resource: `/sdapi/v1/soccerdata/matchlivewinprobability`.

| Method | Path | Example |
| --- | --- | --- |
| Path parameter | `GET /sdapi/v1/soccerdata/matchlivewinprobability/{fixtureUuid}?{queryParameters}` | `https://api.statsperform.com/sdapi/v1/soccerdata/matchlivewinprobability/{fixtureUuid}?_fmt={dataFormat}` |
| `fx` query parameter | `GET /sdapi/v1/soccerdata/matchlivewinprobability?{queryParameters}` | `https://api.statsperform.com/sdapi/v1/soccerdata/matchlivewinprobability?_fmt={dataFormat}&fx={fixtureUuid}` |

You must query the feed by a fixture or match UUID, in the path or in `fx`.

### Query parameters

| Name | Location | Filter | Accepted values / format | Notes |
| --- | --- | --- | --- | --- |
| `fixtureUuid` | Path | One fixture | String; alphanumeric UUID | Required when you use the path endpoint. |
| `fx` | Query | One fixture | String; alphanumeric UUID | Alternative to the path parameter. |
| `_fmt` | Query | Response format | `{dataFormat}` | Global parameter. |
| `_clbk` | Query | JSONP callback | Fixed callback function name | Required when `_fmt=jsonp`. |

### Polling

Do not exceed the rate that Stats Perform confirms.

| Match phase | Polling frequency |
| --- | --- |
| Pre-match | Once on the morning of match day, based on the scheduled fixture date. |
| Pre-match | Once within 10 days of the fixture start date/time. (source unclear: the relation between the two pre-match rows is not stated) |
| During a live match | Once per minute (every 60 seconds). |

### Response structure

```
matchLiveWinProbability            (XML only; xmlns:soccerdata)
├── matchInfo                      (see "Common elements")
│   ├── description, sport, ruleset
│   ├── competition/country, tournamentCalendar, stage, series
│   ├── contestants/contestant/country
│   └── venue
└── liveData
    ├── matchDetails
    │   ├── periods/period/suspensions/suspension
    │   └── scores/ht, ft, total
    ├── preMatchPredictions/prediction        (Home, Away, Draw)
    ├── livePredictions/prediction            (Home, Away, Draw)
    ├── overallLivePredictions/prediction     (Home, Away, Draw)
    └── events/event
        ├── predictions/prediction            (Home, Away, Draw)
        └── qualifier
```

### Feed-specific elements

**`suspensions/suspension`** (XML only, optional, under `period`) (source unclear: the source gives the `suspensions` and `suspension` paths as `matches/match/...`, copied from another feed):

| Attribute | Required | Type / format | Description |
| --- | --- | --- | --- |
| `start` | No | `YYYY-MM-DDThh:mm:ssZ` | Suspension start, UTC. |
| `end` | No | `YYYY-MM-DDThh:mm:ssZ` | Suspension end, UTC. |
| `announcedInjuryTime` | Yes | Integer | Injury time in minutes. (source unclear: `period/announcedInjuryTime` is in seconds) |
| `reason` | No | One of: clock affecting, early end | Reason for the suspension. |

**Prediction containers.** All three are optional children of `liveData`. In each, the `type` attribute is a String, for example `Win`.

| Element | Attribute | Required | Type / format | Description |
| --- | --- | --- | --- | --- |
| `preMatchPredictions` | `type` | Yes, if present | String; e.g. `Win` | Type of pre-match prediction. |
| `livePredictions` | `type` | Yes, if present | String; e.g. `Win` | Type of prediction. |
| `livePredictions` | `periodId` | Yes, if present | `1`, `2`, `3`, `4` | Period in which the live prediction was delivered. |
| `livePredictions` | `timeMin` | Yes, if present | Integer | Minute in which the live prediction was delivered. |
| `livePredictions` | `timeSec` | Yes, if present | Integer | Second of that minute. |
| `overallLivePredictions` | `type` | Yes, if present | String; e.g. `Win` | Type of prediction. Covers regular time only. |
| `overallLivePredictions` | `periodId` | Yes, if present | `1`, `2` | Regular time only. |
| `overallLivePredictions` | `timeMin`, `timeSec` | Yes, if present | Integer | Minute and second of the latest live prediction. |

`livePredictions` is returned only after the match starts (for example `matchStatus` is `Playing` or `Played`).

**`prediction`** (same shape under `preMatchPredictions`, `livePredictions`, `overallLivePredictions` and `event/predictions`):

| Attribute | Required | Type / format | Description |
| --- | --- | --- | --- |
| `type` | Yes, if present | One of: Home, Away, Draw | Outcome to which the probability applies. |
| `probability` | Yes, if present | String; numeric | Probability rating. Rounded to one decimal place. The three values sum to 100. |

**`events/event`** (optional). `events` has no attributes. It holds key events that can significantly affect the probability, for example red cards, goals, awarded penalties and missed penalties. It is returned only after the match starts.

| Attribute | Required | Type / format | Description |
| --- | --- | --- | --- |
| `id` | Yes | Integer | Event ID, unique across Opta's entire database. |
| `eventId` | Yes | Integer | Event ID, unique within this game. |
| `typeId` | Yes | Integer | Event type. See Event Types and Qualifier Types in the MA3 guide. |
| `periodId` | Yes | Period ID enum | Period in which the event occurred. |
| `timeMin` | Yes, if present | Integer | Minute of the event. |
| `timeSec` | Yes, if present | Integer | Second of that minute. |
| `contestantId` | No | UUID | Team related to the event. |
| `playerId` | No | UUID | Player related to the event. |
| `playerName` | No | String | Player name. |
| `outcome` | No | Integer; `0` or `1` | See the MA3 guide. |
| `x` | No | Decimal; e.g. `73.9` | Pitch length. `0` = defensive goal line, `100` = attacking goal line. Both teams shown as playing left to right. |
| `y` | No | Decimal; e.g. `95.1` | Pitch width. `0` = right-hand touch line nearest the TV camera; `100` = far left-hand touch line. |
| `timestamp` | Yes | `YYYY-MM-DDThh:mm:ssZ` | "UK date/time" when the event was first entered into Opta's database. (source unclear: "UK date/time", but the format ends in `Z` (UTC)) |
| `lastModified` | Yes | `YYYY-MM-DDThh:mm:ssZ` | "UK date/time" of the last change by the data team. (source unclear: "UK date/time", but the format ends in `Z` (UTC)) |

**`event/predictions`** has one attribute, `type` (String, e.g. `Win`). It holds the Home, Away and Draw probabilities recalculated from this event and all previous events.

**`event/qualifier`** (optional; absent for some events):

| Attribute | Required | Type / format | Description |
| --- | --- | --- | --- |
| `id` | Yes, if present | Integer; e.g. `1967623354` | Qualifier ID, unique across Opta's database. |
| `qualifierId` | Yes, if present | Integer | Qualifier type. Use with the event `typeId`. See the MA3 guide. |
| `value` | No | String | Value for the qualifier. |

### Gotchas

- `liveData` can be empty before kick-off. Do not expect `livePredictions` or `events` until `matchStatus` is `Playing` or `Played`.
- `probability` is a string, not a number. Parse it before you do arithmetic.
- `livePredictions` can report extra-time periods (`3`, `4`). `overallLivePredictions` is regular time only (`1`, `2`). The source does not explain further how the two sets differ.
- Event `x`/`y` use the Opta 0-100 grid with both teams attacking left to right.
- Event `typeId`/`qualifierId` need the MA3 event and qualifier type lists.
- `period/announcedInjuryTime` is in seconds. `suspension/announcedInjuryTime` is in minutes.

---

## Part 2: MA27 Match Momentum

Source URL for this part: https://developers.statsperform.com/feed-ma27-match-momentum

### What it measures

The feed describes the swing of a match and which team is predominant during play. It combines momentum prediction values with key events (goals, cards, missed penalties and substitutions). It can also return match metadata, scores, lineups, team officials, attendance and match officials when available.

Outputs and scale:

- Each `predictions` set has `prediction` children of type `Home`, `Away` and `Combined`.
- `Home` is the predicted momentum value for the home team. `Away` is the value for the away team.
- `Combined` is the aggregate, where `Home - Away = Combined`.
- `probability` is given "up to 5 decimal places".
- The source does not state the range or units of the momentum values.

Update cadence: "Every minute while the match is in-flight and at every start or stop of the period."

The source gives no model inputs. Methodology article: https://www.theanalyst.com/eu/2021/11/what-is-match-momentum/

Availability: contact a Stats Perform representative for the full list of competitions.

### Endpoints

Base URL: `https://api.statsperform.com`. Feed resource: `/sdapi/v1/soccerdata/predictions/momentum`.

| Method | Path | Example |
| --- | --- | --- |
| Path parameter | `GET /sdapi/v1/soccerdata/predictions/momentum/{fixtureUuid}?{queryParameters}` | `https://api.statsperform.com/sdapi/v1/soccerdata/predictions/momentum/{fixtureUuid}?_fmt={dataFormat}` |
| `fx` query parameter | `GET /sdapi/v1/soccerdata/predictions/momentum?_fmt={dataFormat}&fx={fixtureUuid}` | `https://api.statsperform.com/sdapi/v1/soccerdata/predictions/momentum?_fmt={dataFormat}&fx={fixtureUuid}` |

You must query the feed by a fixture or match UUID.

### Query parameters

| Name | Location | Filter | Accepted values / format | Notes |
| --- | --- | --- | --- | --- |
| `fixtureUuid` | Path | One fixture | Fixture or match UUID | Required when you use the path endpoint. |
| `fx` | Query | One fixture | Fixture or match UUID; one Opta legacy ID is also supported | Required when you do not use the path endpoint. Do not pass a comma-separated list of legacy IDs. |
| `_fmt` | Query | Response format | `{dataFormat}`, such as `xml`, `json` or `jsonp` | Global parameter. "Yes in examples". |
| `_clbk` | Query | JSONP callback | Fixed callback function name | Required when `_fmt=jsonp`. |

### Polling

- Poll once 1 day before the fixture start date/time.
- Then poll once every 45 seconds after kick-off. (source unclear: the source also says updates come "every minute")

### Response structure

```
matchMomentum                      (XML only; xmlns:soccerdata)
├── matchInfo                      (see "Common elements")
└── liveData
    ├── matchDetails
    │   ├── periods/period
    │   └── scores/ht, ft, total
    ├── predictions/prediction     (Home, Away, Combined)
    ├── goal
    ├── missedPen
    ├── card
    ├── substitute
    ├── lineUp
    │   ├── player
    │   └── teamOfficial
    └── matchDetailsExtra
        └── matchOfficial
```

### Feed-specific elements

**`predictions`** (optional; the source path is `matchMomentum/liveData/Predictions`) (source unclear: the path has a capital P, the heading `<predictions>`; the correct case is unclear):

| Attribute | Required | Type / format | Description |
| --- | --- | --- | --- |
| `type` | Yes | String; e.g. `Momentum` | Prediction type. |
| `timeMin` | Yes | String | Game time in minutes. |
| `timeMinSec` | Yes | String | Game time in seconds. (source unclear: total seconds or seconds within the minute) |
| `periodId` | Yes | String | Current match period. |

**`predictions/prediction`**:

| Attribute | Required | Type / format | Description |
| --- | --- | --- | --- |
| `type` | Yes | `Home`, `Away`, `Combined` | `Combined` = `Home - Away`. |
| `probability` | Yes | String; numeric | Momentum value, up to 5 decimal places. (source unclear: the source calls it a "probability rating", but it is not a probability in the MA21 sense) |

**Key events.** `goal`, `missedPen`, `card` and `substitute` sit directly under `liveData`. All are optional. These attributes are common to all four:

| Attribute | Required | Type / format | Description |
| --- | --- | --- | --- |
| `contestantId` | Yes | UUID | Contestant (for `missedPen`, the contestant whose player missed). |
| `periodId` | Yes | Period ID enum (see the subset below) | Period of the event. |
| `timeMin` | Yes | Integer | Minute of the event. |
| `timeMinSec` | Yes | Integer | Seconds value of the event time. |
| `lastUpdated` | Yes | `YYYY-MM-DDThh:mm:ssZ` | UTC time of the last update. |
| `timestamp` | No | `YYYY-MM-DDThh:mm:ssZ` | UTC time of the event. |

`periodId` values per element:

- `goal`: the full enum (`1`-`5`, `10`-`14`, `16`).
- `missedPen`: `1`-`4` only.
- `card` and `substitute`: `1`-`5` and `10`-`13` (no `14` or `16`).

Element-specific attributes:

| Element | Attribute | Required | Type / format | Description |
| --- | --- | --- | --- | --- |
| `goal` | `type` | Yes | String | Descriptive tag for the goal. |
| `goal` | `scorerId` | Yes | UUID | Scorer. |
| `goal` | `scorerName` | Yes | String | Scorer name. |
| `goal` | `optaEventId` | Yes | Integer | Opta event ID. |
| `goal` | `homeScore`, `awayScore` | Yes | String | Score after the goal. |
| `missedPen` | `type` | Yes | String | Descriptive tag. |
| `missedPen` | `playerId` | Yes | UUID | Player who missed. |
| `missedPen` | `playerName` | Yes | String | Player name. |
| `missedPen` | `optaEventId` | Yes | Integer | Opta event ID. |
| `card` | `type` | Yes | String | Descriptive tag for the card. |
| `card` | `playerId` | Yes | UUID | Player. |
| `card` | `playerName` | Conditional | String | Match name. Present only if the card goes to a player during a match. |
| `card` | `scorerName` | Yes | String | "Player identifier or name as provided by the source." (source unclear: this looks copied from `goal`) |
| `card` | `optaEventId` | Yes | Integer | Opta event ID. |
| `card` | `cardReason` | Yes | String | Reason for the card. |
| `substitute` | `playerOnId`, `playerOffId` | Yes | UUID | Players coming on and going off. |
| `substitute` | `playerOnName`, `playerOffName` | Yes | String | Their names. |
| `substitute` | `subReason` | Yes | String | Reason for the substitution. |

**`lineUp`** (optional), with `player` and `teamOfficial` children:

| Element | Attribute | Required | Type / format |
| --- | --- | --- | --- |
| `lineUp` | `contestantId` | Yes | UUID |
| `lineUp` | `formationUsed` | Yes | Integer |
| `player` | `playerId` | Yes | UUID |
| `player` | `firstName`, `lastName`, `shortFirstName`, `shortLastName`, `matchName` | Yes | String |
| `player` | `shirtNumber` | Yes | Integer |
| `player` | `position`, `positionSide`, `formationPlace` | Yes | String |
| `teamOfficial` | `id` | Yes | UUID |
| `teamOfficial` | `firstName`, `lastName`, `shortFirstName`, `shortLastName` | Yes | String |
| `teamOfficial` | `type` | Yes | String |

**`matchDetailsExtra`** (optional; only if data is available) and its `matchOfficial` child:

| Element | Attribute | Required | Type / format | Notes |
| --- | --- | --- | --- | --- |
| `matchDetailsExtra` | `attendance` | Yes | Integer | Suppressed when `matchInfo` carries `attendanceInfoId` or `attendanceInfo`. |
| `matchOfficial` | `Id` | Yes | UUID | Capital `I` as written in the source. (source unclear: other elements use `id`) |
| `matchOfficial` | `type` | Yes | String | Type of match official. |
| `matchOfficial` | `firstName`, `lastName`, `shortFirstName`, `shortLastName` | Yes | String | Can be absent before the match is played. |

### Gotchas

- `fx` accepts one Opta legacy ID, but not a comma-separated list.
- The time attribute is `timeMinSec`, not `timeSec` as in MA21. Its type is String in `predictions` and Integer in the event elements.
- `Combined` is a difference (`Home - Away`). The source states no sign convention or range beyond the formula.
- `probability` holds a momentum value, not a probability that sums to 100.
- The `card` element carries `scorerName` as a required attribute. (source unclear: this looks copied from `goal`)
- The `periodId` enum changes from element to element (see above).

---

## How the two feeds differ

| Aspect | MA21 Live Win Probability | MA27 Match Momentum |
| --- | --- | --- |
| Feed resource | `/sdapi/v1/soccerdata/matchlivewinprobability` | `/sdapi/v1/soccerdata/predictions/momentum` |
| XML root | `matchLiveWinProbability` | `matchMomentum` |
| Output | Home, Away, Draw probabilities | Home, Away, Combined momentum values |
| Scale | Sum to 100; one decimal place | Up to 5 decimal places; `Combined` = `Home - Away`; range not stated |
| Pre-match output | `preMatchPredictions` | None documented |
| Live containers | `livePredictions`, `overallLivePredictions`, per-event `predictions` | One `predictions` element |
| Time attributes | `timeMin`, `timeSec` | `timeMin`, `timeMinSec` |
| Events | Generic `events/event` with Opta `typeId`, `qualifier`, `x`/`y` | Typed `goal`, `missedPen`, `card`, `substitute` with `optaEventId` |
| Extra data | Suspensions, player/goalkeeper/team of the match | Lineups, team officials, attendance, match officials |
| Legacy IDs | `opId`/`ocId` attributes documented; no legacy-ID parameter documented | `fx` accepts one Opta legacy ID; no `opId`/`ocId` attributes documented |
| Polling | Pre-match on match-day morning and within 10 days; every 60 seconds live | 1 day before; every 45 seconds after kick-off |
| Competitions | EPL (others on request) | Ask Stats Perform |

## Notes on the source

- Both pages say `periods`/`period` need `live=yes`, but neither page documents a `live` query parameter.
- Several nesting paths use `matches/match/...` instead of the feed root: MA21 `stage`, `suspensions`, `suspension` and `ht` (given as alternatives), and MA27 `stage` and `ht`. These look copied from another feed.
- MA27 gives the `predictions` path as `matchMomentum/liveData/Predictions` (capital P), but the heading uses `<predictions>`. The correct case is unclear.
- MA27 `matchOfficial` lists `Id` with a capital `I`. Other elements use `id`.
- MA27 `venue` has no `name` attribute and marks `shortName` as "JSON only". MA21 marks `name` as JSON only. The MA27 entry is probably a mistake.
- MA27 `card` lists a required `scorerName` ("Player identifier or name as provided by the source"). This looks copied from `goal`.
- MA27 `predictions/timeMinSec` is described as "Game time in seconds". It is not clear if this is the total seconds or the seconds within the minute.
- MA27 calls the momentum values a "probability rating", and the attribute is `probability`. The values are not probabilities in the MA21 sense.
- MA21 `matchDetails/periodId` says "Covers regular time only" but lists extra-time and shoot-out values. MA21 `period/id` lists only `1` and `2`.
- MA21 `suspension/announcedInjuryTime` is "in minutes". `period/announcedInjuryTime` is "in seconds".
- MA21 `scores/ft`: `home` is "Yes" but `away` is "Yes, if element is present". The `ft` description says "full-time, second-half scores".
- MA21 event `timestamp` and `lastModified` are "UK date/time", but the format ends in `Z` (UTC).
- MA21 `opId`/`ocId` are "returned only if queried by Opta legacy ID", but MA21 documents no way to query by legacy ID.
- MA21 parameter descriptions say "Get win, draw, and probability data". "Loss" is probably missing.
- MA21 lists two pre-match polling rows (match-day morning, and "within 10 days"). The relation between them is not clear.
- MA27 polling says updates come "every minute", but the advised poll rate is every 45 seconds.
- `competitionCode` is a "Short three-digit competition code" in both pages. MA21 calls the contestant `code` "three-character", so "three-digit" may be an error.
- The two pages disagree on some shared attributes: `attendanceInfoId` type (String vs Integer); required status of `localTime`, `numberOfPeriods`, `periodLength` and `knownName`; `varEnabled` (MA21) vs `var` (MA27); `sponsorName` only in MA21.
- MA21 `matchInfo` notes say the `attendance` node under `matchDetailsExtra` is suppressed, but MA21 documents no `matchDetailsExtra` element.
- The saved copies split some headings across lines (for example `<match` / `LiveWinProbability>`). One MA21 heading is cut off: "`<prediction>` under `<livePredictions>`or``". The nesting row shows it means `overallLivePredictions`.
