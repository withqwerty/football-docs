---
source_type: curated
source_url: https://developers.statsperform.com/feed-ma30-match-possession-value
upstream_version: null
crawled_at: 2026-12-10
---

# Opta possession value feeds: MA30 and MA32

Source: Stats Perform's public knowledge base (June 2026): [MA30 Match Possession
Value](https://developers.statsperform.com/feed-ma30-match-possession-value) and
[MA32 Match Events Possession Value](https://developers.statsperform.com/feed-ma32-match-events-possession-value).
Not checked against live responses.

Opta Possession Value (PV) measures how an action changes the likelihood that the
team in possession scores a goal **in the next 10 seconds**. Both feeds link to Opta
Analyst's explainer, "What is possession value?"
(`https://www.theanalyst.com/eu/2021/03/what-is-possession-value/`).

| Feed | Resource | Gives |
|---|---|---|
| MA30 Match Possession Value | `/sdapi/v1/soccerdata/matchpossessionvalues` | PV totals per team and per lineup player, split into positive and negative categories |
| MA32 Match Events Possession Value | `/sdapi/v1/soccerdata/matcheventspossessionvalues` | `pvValue` and `pvAdded` on each event, with the event's type, time, player and coordinates |

Base URL for both: `https://api.statsperform.com`. Authentication is OAuth. Poll
once per minute while the match is live.

## Common request rules

- URLs, parameters and operators are case-sensitive. Start query parameters with
  `?`, separate them with `&`. Use `,` only where a parameter accepts OR values.
- Underscore-prefixed global parameters keep the `_`: `_fmt` (`xml`, `json`,
  `jsonp`), `_clbk` (required with `_fmt=jsonp`; use a fixed callback name), `_lcl`
  (locale).
- `fx` accepts **one** legacy ID only. A comma-separated list is not supported.
- Response fields are documented by XML element name. JSON has similar fields but
  can omit XML-only wrapper elements (for example `matchPossessionValues`, `events`).
- `_lcl=en-op` returns Opta names in English instead of Opta Core names. Do not
  send it together with another `_lcl` value: MA32 returns error `10203`.

## MA30: Match Possession Value

### Requests

```
GET /sdapi/v1/soccerdata/matchpossessionvalues/{fixtureUuid}?_fmt={dataFormat}
GET /sdapi/v1/soccerdata/matchpossessionvalues?fx=urn:perform:opta:fixture:optamatchid&_fmt={dataFormat}
```

| Parameter | Location | Meaning | Values |
|---|---|---|---|
| `{fixtureUuid}` | path | The fixture, by UUID (the canonical method) | Fixture UUID |
| `fx` | query | The fixture, by Opta legacy fixture ID | One ID, for example `urn:perform:opta:fixture:optamatchid` |
| `_lcl` | query | Locale. The page says a valid locale is required. | Global locale values |
| `live`, `lineups` | query | Both `live=yes` and `lineups=yes` are needed to get the `player` elements | `yes` |

### Response outline

```
matchPossessionValues            (XML only)
  matchInfo                      id, opId, ocId, coverageLevel, date, time, localDate,
                                 localTime, week, postMatch, attendanceInfoId,
                                 attendanceInfo, numberOfPeriods, periodLength,
                                 overtimeLength, varEnabled, lastUpdated
    description, sport, ruleset, competition (+ country), tournamentCalendar,
    stage, series, contestants/contestant (+ country), venue
    (source unclear: MA30 prints the series path as matches/match/matchInfo/series, copied from another feed)
  possessionValue
    contestant                   id, opId, ocId
      pvCategories               team totals (below)
      lineUp
        player                   playerId, opPlayerId, ocPlayerId, firstName, lastName,
                                 birthName, matchName, shirtNumber, position,
                                 positionSide, formationPlace
          pvCategories           timeMin, timeSec, periodId + player totals (below)
```

`opId`/`ocId` (and `opPlayerId`/`ocPlayerId`) appear only when the request used an
Opta or Opta Core legacy ID. They are empty strings when no such ID exists.

### `pvCategories` attributes

The team element and each player element have the same totals. All are optional
and typed as strings.

| Attribute | Meaning |
|---|---|
| `totalPossessionValue` | Aggregate PV |
| `totalPlusPV` / `totalMinusPV` | Sum of all positive / all negative PV |
| `totalPlusPass` / `totalMinusPass` | Positive / negative PV from passes |
| `totalPlusCross` / `totalMinusCross` | Positive / negative PV from crosses |
| `totalPlusTakeOns` / `totalMinusTakeOn` | Positive / negative PV from take-ons (note the plural and singular names) |
| `totalPlusSetPlaysTaken` / `totalMinusSetPlayTaken` | Positive / negative PV from set plays taken: corners, free kicks and throw-ins |
| `totalPlusSetPlaysDrawn` | Positive PV from set plays drawn (won) |
| `totalMinusSetPlayConceded` | Negative PV from set plays conceded |
| `totalPlusRegains` | Positive PV from regaining possession |
| `totalMinusLosingPossession` | Negative PV from losing possession |

Player `pvCategories` also has `timeMin` and `timeSec` (when the value was last
updated) and a required `periodId`: `1` first half, `2` second half, `3` extra time
first half, `4` extra time second half, `5` penalty shoot-out, `10` half time, `11`
end of second half before extra time, `12` extra-time half time, `13` end of extra
time before penalties, `14` full time, `16` pre-match.

Player `position` values: `Goalkeeper`, `Wing Back`, `Defender`, `Defensive
Midfielder`, `Attacking Midfielder`, `Midfielder`, `Striker`, `Substitute`.
`positionSide` (all but `Substitute`): `Left`, `Right`, `Centre`, `Left/Centre`,
`Centre/Right`. `formationPlace` follows MA3 Appendix 5 (formations).

## MA32: Match Events Possession Value

### Requests

```
GET /sdapi/v1/soccerdata/matcheventspossessionvalues/{fixtureUuid}?_fmt={dataFormat}
GET /sdapi/v1/soccerdata/matcheventspossessionvalues?_fmt={dataFormat}&fx={fixtureUuid}
GET /sdapi/v1/soccerdata/matcheventspossessionvalues/{fixtureUuid}?_fmt={dataFormat}&ctst={contestantUuid}&prsn={personUuid}&type={typeId},{typeId}
```

| Parameter | Location | Meaning | Values |
|---|---|---|---|
| `{fixtureUuid}` | path | The fixture, by UUID | Fixture UUID |
| `fx` | query | The fixture, by UUID or one legacy ID | One value |
| `type` | query | Only these event types | One `typeId`, or up to 20 comma-separated |
| `ctst`, `prsn` | query | Contestant and person UUIDs. They appear in the page's examples, but the page does not describe them. | UUID |
| `_lcl=en-op` | query | Opta English names | Not with another `_lcl` |

Find fixture UUIDs with the Tournament Calendar (`OT2`) or Fixtures and Results
(`MA1`) feeds.

### Response outline

```
matchEventsPossessionValues
  matchInfo ...                  as in MA30
  liveData                       empty when the match has not started
    matchDetails                 periodId, matchStatus, matchTime, winner, leg,
                                 aggregateId, previousAggregateIds, previousMatchIds,
                                 advancementAggregateId, matchLengthMin, matchLengthSec,
                                 contestantOfTheMatchId, playerOfTheMatch(Id),
                                 goalkeeperOfTheMatch(Id)
      periods/period, suspensions/suspension, scores (ht, ft, et, pen, total)
    events                       (XML only; in JSON, event is an array)
      event                      see below
        possessionValue          pvValue, pvAdded
```

`matchStatus` values: `Fixture`, `Playing`, `Played`, `Cancelled`, `Postponed`,
`Suspended`, `Awarded`. `winner` (only when `Played`): `home`, `away`, `draw`.

### `event` attributes

| Attribute | Required | Meaning |
|---|---|---|
| `id` | yes | Unique ID of the event across Opta's whole database (integer) |
| `eventId` | yes | Sequence number of the event for its contestant in this match, from 1. Use it with `contestantId` to identify an action in a match. |
| `typeId` | yes | Event type (see `event-types.md`) |
| `periodId` | yes | Period, same values as above |
| `timeMin`, `timeSec` | yes | Game time |
| `contestantId`, `opContestantId` | no | Team UUID / Opta team ID |
| `playerId`, `opPlayerId`, `playerName` | no | Player UUID / Opta player ID / name |
| `outcome` | no | 0 or 1; meaning depends on `typeId` |
| `assist` | no | Present only if the event led directly to a goal |
| `keyPass` | no | Present only if the event led directly to a shot off target, blocked or saved |
| `x` | yes | 0 = the team's own goal line, 100 = the attacking goal line, for both teams in both halves (string, for example `73.9`) |
| `y` | yes | 0 = right touchline (nearest the TV camera), 100 = left touchline (string) |
| `timestamp` | yes | UTC time the event was first entered |
| `lastModified` | yes | UTC time Opta last changed the event |

### `possessionValue` attributes

| Attribute | Meaning (as the source states it) |
|---|---|
| `pvValue` | "The possession value on that event" |
| `pvAdded` | "The aggregated prediction value on that event" |

The page does not say how `pvValue` and `pvAdded` relate (for example whether
`pvAdded` is the change in PV across the event). Check with a sample before you sum
either one. MA30's team and player totals are the documented aggregates.

## Notes on the source

- MA30 marks `_lcl` as required; MA32 lists it as optional. MA32's examples always
  include `_fmt`.
- MA30's `series` element shows the nesting `matches/match/matchInfo/series`, which
  is copied from another feed; in MA30 it sits under `matchPossessionValues/matchInfo`.
- The MA32 page also has Opta's event type table and a table of metric recipes. See
  `event-types.md` and `metric-recipes.md`.
