---
source_type: curated
source_url: https://github.com/ML-KULeuven/socceraction/blob/v1.5.3/socceraction/data/opta/parsers/f24_xml.py
upstream_version: null
crawled_at: 2026-12-10
---
# Opta F24 and F7 XML format

F24 (event details) and F7 (match results and line-ups) are the older Opta XML
feeds. The SDAPI feeds MA3 and MA1 replace them (see `feeds-index.md`), but many
archives and clubs still hold F24 and F7 files.

Sources (all public):

- socceraction 1.5.3 parsers `f24_xml.py` and `f7_xml.py`: the attributes a parser
  reads.
- kloppy 3.19.1 test files `opta_f24.xml` and `opta_f7.xml` (BSD licence).
- The 2011/12 F24 and F7 pair in the public repository
  [imrankhan17/Parsing-Opta-files](https://github.com/imrankhan17/Parsing-Opta-files/tree/02702fef7133b31beee99274b890ca6de2b332b6)
  (`Bolton_ManCityF24.xml`, `Bolton_ManCityF7.xml`): the only public sample here
  with `Goal`, `Booking`, `Substitution`, `MatchOfficial` and `Venue`.

This page lists element and attribute names only. Every name appears in at least
one of these sources. Current feeds can carry more attributes than this page
lists: a parser must ignore attributes it does not know.

## F24: event details

```
Games
└── Game                      one match
    └── Event                 one on-ball or match event, in order
        └── Q                 one qualifier of the event
```

### `Game` attributes

| Attribute | Meaning |
|---|---|
| `id` | Opta match ID (integer). The same number is the F7 `SoccerDocument@uID` without its `f` prefix |
| `competition_id`, `competition_name` | Opta competition ID and name |
| `season_id`, `season_name` | Season ID (the start year, for example `2011`) and name (`Season 2011/2012`) |
| `matchday` | Round number |
| `game_date` | Kick-off, `YYYY-MM-DDTHH:MM:SS`, no time zone |
| `home_team_id`, `home_team_name`, `away_team_id`, `away_team_name` | Team IDs (integers, no `t` prefix) and names |
| `home_score`, `away_score` | Final score. socceraction reads them; the 2011/12 sample does not have them |
| `period_1_start`, `period_2_start` | Time each half started |

### `Event` attributes

| Attribute | Meaning |
|---|---|
| `id` | Event ID, unique across Opta's event database. F7 `Goal@EventID`, `Booking@EventID` and `Substitution@EventID` give this ID |
| `event_id` | Event number, counted for each team. Both teams use the same numbers, so `event_id` alone is not unique in a match: use `id`, or `team_id` with `event_id` |
| `type_id` | Event type. See `event-types.md` |
| `period_id` | Period. See the period IDs in `event-types.md` (16 is pre-match, 14 is full time) |
| `min`, `sec` | Match clock. In the 2011/12 sample `min` continues across halves (second-half events start at 45) |
| `team_id` | Team of the event (integer, no `t` prefix) |
| `player_id` | Player (integer, no `p` prefix). Not present on team events |
| `outcome` | `1` or `0`. The meaning depends on `type_id`: see `event-types.md` |
| `x`, `y` | Start location, 0 to 100, in the direction the team attacks. See `coordinate-system.md` |
| `timestamp` | Wall-clock time of the event, with milliseconds |
| `timestamp_utc` | The same time in UTC (in the kloppy sample, not in the 2011/12 sample) |
| `last_modified` | When Opta last changed the event |
| `version` | Event version number (in the kloppy sample, not in the 2011/12 sample) |
| `keypass` | `1` when the pass led to a shot. Left out when false (socceraction reads a missing value as 0) |
| `assist` | `1` when the pass led to a goal. Left out when false |

End locations are not attributes: they are qualifiers 140 and 141 (pass end x and
y). socceraction uses the start location when an event has no end qualifiers.

### `Q` attributes

| Attribute | Meaning |
|---|---|
| `id` | Qualifier record ID |
| `qualifier_id` | The qualifier. See `qualifiers.md` and `qualifiers-full.md` |
| `value` | The value, when the qualifier has one. Not present for flag qualifiers |

## F7: match results and line-ups

```
SoccerFeed
└── SoccerDocument            Type="Result", uID="f<match id>"
    ├── Competition           uID="c<competition id>"
    │   ├── Country, Name
    │   └── Stat              Type = season_id, season_name, symid, matchday, ...
    ├── MatchData
    │   ├── MatchInfo         MatchType, Period, PostMatch, TimeFrameLengthId, TimeStamp
    │   │   ├── Attendance
    │   │   ├── Date
    │   │   └── Result        Type, Winner
    │   ├── MatchOfficial     uID
    │   │   ├── OfficialData/OfficialRef   Type
    │   │   └── OfficialName/First, Last
    │   ├── Stat              Type = match_time, first_half_start, ...
    │   └── TeamData          one per team: Side, Score, TeamRef, Formation
    │       ├── Goal          (with Assist)
    │       ├── Booking
    │       ├── Substitution
    │       └── PlayerLineUp/MatchPlayer
    ├── Team                  one per team: uID="t<team id>"
    │   ├── Name, Country
    │   ├── Kit               id, type, colour1
    │   ├── Player            uID="p<player id>", Position
    │   │   └── PersonName/First, Last, Known
    │   └── TeamOfficial      uID, Type
    │       └── PersonName/First, Last
    └── Venue                 uID="v<venue id>"
        └── Country, Name
```

**IDs in F7 carry a one-letter prefix** (`f`, `c`, `t`, `p`, `man`, `o`, `v`).
F24 uses the bare numbers. Remove the prefix to join F7 to F24.

### `MatchData` elements

| Element | Attributes | Notes |
|---|---|---|
| `MatchInfo` | `MatchType`, `Period`, `PostMatch`, `TimeFrameLengthId`, `TimeStamp` | `Period` is the match state, for example `FullTime` |
| `MatchInfo/Result` | `Type`, `Winner` | `Type` values in the samples: `NormalResult`, `PenaltyShootout`. `Winner` is a team `uID` |
| `MatchInfo/Date` | none | Kick-off, `YYYYMMDDTHHMMSS+hhmm` |
| `MatchOfficial` | `uID` | `OfficialData/OfficialRef@Type`, for example `Main` |
| `Stat` | `Type` | Period times: `first_half_start`, `first_half_stop`, `first_half_time`, the same for `second_half` and the `_extra_` periods, and `match_time` |
| `TeamData` | `Side`, `Score`, `TeamRef`, `Formation` | `Side` is `Home` or `Away`. `Formation` is a string such as `442` |
| `TeamData/Goal` | `uID`, `EventID`, `EventNumber`, `Period`, `PlayerRef`, `Time`, `TimeStamp`, `Type` | `Assist@PlayerRef` child when there is an assist. `EventID` is the F24 event `id` (checked on the 2011/12 pair) |
| `TeamData/Booking` | `uID`, `EventID`, `EventNumber`, `Period`, `PlayerRef`, `Time`, `TimeStamp`, `Card`, `CardType`, `Reason` | socceraction reads `CardType` (`Yellow`, `SecondYellow`, `Red`) |
| `TeamData/Substitution` | `uID`, `EventID`, `EventNumber`, `Period`, `Time`, `TimeStamp`, `SubOff`, `SubOn`, `SubstitutePosition`, `Reason` | `SubOff` and `SubOn` are player `uID`s |
| `PlayerLineUp/MatchPlayer` | `PlayerRef`, `Position`, `ShirtNumber`, `Status`, `Formation_Place`, `Captain`, `SubPosition` | `Status` is `Start` or `Sub`. `Position` is `Goalkeeper`, `Defender`, `Midfielder`, `Striker` or `Substitute`. `Formation_Place` is 1 to 11 for starters and 0 for substitutes (kloppy sample; socceraction reads 0 as "not a starter") |

**`Period` has two forms in the same 2011/12 file.** `Goal` and `Booking` use
names (`FirstHalf`, `SecondHalf`); `Substitution` uses a number (`2`). Accept both.

`Time` is the match minute. socceraction derives minutes played from
`Substitution@Time` and from `Booking@CardType` (a red card ends a player's match).

## Notes on the sources

- The kloppy samples have most `Game` and `SoccerDocument` attributes removed, and
  no `Goal`, `Booking` or `Substitution` elements. The 2011/12 pair is complete
  but old.
- The 2011/12 F24 events have no `version` or `timestamp_utc`. The kloppy F24
  sample (2018) has both.
