---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-fundamentals
archived_url: https://web.archive.org/web/20261209120309/https://developer.sportradar.com/soccer/docs/soccer-ig-fundamentals
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.254Z
---
# Soccer Fundamentals

This page explains how the Soccer API models the sport: competitions and seasons, the stages, groups, and rounds inside a season, the sport events (matches) played in them, the competitors and players involved, and the coverage each match receives. [Soccer API Basics](https://developer.sportradar.com/soccer/docs/soccer-ig-api-basics) covers authentication and URL structure. The samples on this page come from the Soccer API, and the same concepts apply to the Soccer Extended API.

<br />

***

## The Competition and Season Model

Two containers organize the API. A **competition** is a league or tournament, such as the Premier League or the UEFA Champions League. A **season** is one edition of a competition, such as Premier League 25/26. Competitions lists the competitions, each inside a `category`:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitions.json
x-api-key: YOUR_API_KEY
```
```json Competitions (json)
{
  "generated_at": "2026-12-06T06:00:02+00:00",
  "competitions": [
    {
      "id": "sr:competition:1",
      "name": "UEFA Euro",
      "gender": "men",
      "category": {
        "id": "sr:category:4",
        "name": "International"
      }
    },
    {
      "id": "sr:competition:7",
      "name": "UEFA Champions League",
      "gender": "men",
      "category": {
        "id": "sr:category:393",
        "name": "International Clubs"
      }
    },
    {
      "id": "sr:competition:17",
      "name": "Premier League",
      "gender": "men",
      "category": {
        "id": "sr:category:1",
        "name": "England",
        "country_code": "ENG"
      },
      "alternative_name": "English Premier League"
    }
  ]
}
```
```xml Competitions (xml)
<?xml version="1.0" ?>
<competitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T03:59:44+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competitions.xsd">
  <competition id="sr:competition:1" name="UEFA Euro" gender="men">
    <category id="sr:category:4" name="International"/>
  </competition>
  <competition id="sr:competition:7" name="UEFA Champions League" gender="men">
    <category id="sr:category:393" name="International Clubs"/>
  </competition>
  <!-- ... omitted for brevity -->
  <competition id="sr:competition:17" name="Premier League" gender="men" alternative_name="English Premier League">
    <category id="sr:category:1" name="England" country_code="ENG"/>
  </competition>
  <!-- ... omitted for brevity -->
</competitions>
```

A domestic competition sits in the category of its country, which carries a `country_code`. International competitions sit in categories such as `International` and `International Clubs`. Men's and women's competitions are separate entries, told apart by `gender`.

  
    The Soccer Data Model
    One Premier League match, from category to sport event
  
  
    
      Category
      sr:category:1
      England
    
    
      Competition
      sr:competition:17
      Premier League
    
    
      Season
      sr:season:130281
      Premier League 25/26
    
    
      Stage
      league
      phase: regular season
    
    
      Group
      sr:league:95139
      20 competitors, 38 rounds
    
    
      Sport event
      sr:sport_event:61300899
      Aston Villa vs Nottingham Forest, round 20
    
  
  Each level supplies the ID for the next: a competition leads to its seasons, a season to its schedule, and a sport event ID to the match feeds.

Competition Seasons returns the seasons of one competition:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitions/sr:competition:17/seasons.json
x-api-key: YOUR_API_KEY
```
```json Competition Seasons (json)
{
  "generated_at": "2026-12-05T07:06:21+00:00",
  "seasons": [
    {
      "id": "sr:season:118689",
      "name": "Premier League 24/25",
      "start_date": "2024-08-16",
      "end_date": "2025-05-25",
      "year": "24/25",
      "competition_id": "sr:competition:17"
    },
    {
      "id": "sr:season:130281",
      "name": "Premier League 25/26",
      "start_date": "2025-08-15",
      "end_date": "2026-05-24",
      "year": "25/26",
      "competition_id": "sr:competition:17"
    },
    {
      "id": "sr:season:140756",
      "name": "Premier League 26/27",
      "start_date": "2026-08-21",
      "end_date": "2027-05-30",
      "year": "26/27",
      "competition_id": "sr:competition:17"
    }
  ]
}
```
```xml Competition Seasons (xml)
<?xml version="1.0" ?>
<competition_seasons xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:23:55+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competition_seasons.xsd">
  <season id="sr:season:118689" name="Premier League 24/25" start_date="2024-08-16" end_date="2025-05-25" year="24/25" competition_id="sr:competition:17"/>
  <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17"/>
  <season id="sr:season:140756" name="Premier League 26/27" start_date="2026-08-21" end_date="2027-05-30" year="26/27" competition_id="sr:competition:17"/>
</competition_seasons>
```

Each season has its own `id`, a `name`, a `year` label, a `start_date` and `end_date`, and the `competition_id` it belongs to. Season-scoped feeds such as schedules, standings, statistics, and lineups take the season `id`. Seasons returns the same entries for every competition in one response.

As a rule of thumb, the Soccer API provides data for the current season plus the two previous seasons for each competition: see [Historical Data](https://developer.sportradar.com/soccer/docs/soccer-ig-historical-data). Future seasons that have not yet been enabled are listed in Seasons Disabled.

<br />

***

## Stages, Groups, and Rounds

A season is divided into **stages**, and each stage holds one or more **groups** of competitors. Season Info returns that structure. A league season has one stage with one group:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/info.json
x-api-key: YOUR_API_KEY
```
```json Season Info (json)
{
  "generated_at": "2026-12-06T12:23:57+00:00",
  "season": {
    "id": "sr:season:130281",
    "name": "Premier League 25/26",
    "start_date": "2025-08-15",
    "end_date": "2026-05-24",
    "year": "25/26",
    "competition_id": "sr:competition:17",
    "sport": {
      "id": "sr:sport:1",
      "name": "Soccer"
    },
    "category": {
      "id": "sr:category:1",
      "name": "England",
      "country_code": "ENG"
    },
    "competition": {
      "id": "sr:competition:17",
      "name": "Premier League",
      "gender": "men",
      "alternative_name": "English Premier League"
    }
  },
  "stages": [
    {
      "order": 1,
      "type": "league",
      "phase": "regular season",
      "start_date": "2025-08-15",
      "end_date": "2026-05-24",
      "year": "25/26",
      "groups": [
        {
          "id": "sr:league:95139",
          "name": "Premier League",
          "competitors": [
            {
              "id": "sr:competitor:34",
              "name": "Leeds United",
              "country": "England",
              "country_code": "ENG",
              "abbreviation": "LEE",
              "gender": "male"
            },
            {
              "id": "sr:competitor:17",
              "name": "Manchester City",
              "country": "England",
              "country_code": "ENG",
              "abbreviation": "MCI",
              "gender": "male"
            }
          ],
          "max_rounds": 38
        }
      ],
      "phase_type": "regular_season"
    }
  ]
}
```
```xml Season Info (xml)
<?xml version="1.0" ?>
<season_info xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:23:59+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_info.xsd">
  <!-- ... omitted for brevity -->
  <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17">
    <sport id="sr:sport:1" name="Soccer"/>
    <category id="sr:category:1" name="England" country_code="ENG"/>
    <competition id="sr:competition:17" name="Premier League" gender="men" alternative_name="English Premier League"/>
  </season>
  <stages>
    <stage order="1" type="league" phase="regular season" start_date="2025-08-15" end_date="2026-05-24" year="25/26" phase_type="regular_season">
      <groups>
        <group id="sr:league:95139" name="Premier League" max_rounds="38">
          <competitors>
            <competitor id="sr:competitor:34" name="Leeds United" country="England" country_code="ENG" abbreviation="LEE" gender="male"/>
            <competitor id="sr:competitor:17" name="Manchester City" country="England" country_code="ENG" abbreviation="MCI" gender="male"/>
            <!-- ... omitted for brevity -->
          </competitors>
          <!-- ... omitted for brevity -->
        </group>
      </groups>
    </stage>
  </stages>
</season_info>
```

The Premier League 25/26 season is a single `league` stage in the `regular season` phase. Its one group lists the 20 competitors (two shown above) and a `max_rounds` of 38.

Cup and tournament seasons use several stages. Season Info for the UEFA Champions League 25/26 season (`sr:season:131129`) lists four:

| `order` | `type`   | `phase`          | `phase_type`    | Group                                                           | Competitors |
| ------- | -------- | ---------------- | --------------- | --------------------------------------------------------------- | ----------- |
| 1       | `cup`    | `qualification`  | `qualification` | `sr:cup:182795` (UEFA Champions League 25/26, Qualification)    | 49          |
| 2       | `cup`    | `qualification`  | `qualification` | `sr:cup:182793` (UEFA Champions League 25/26, Playoff Round)    | 14          |
| 3       | `league` | `regular season` | `group_stage`   | `sr:league:95133` (UEFA Champions League 25/26), `max_rounds` 8 | 36          |
| 4       | `cup`    | `playoffs`       | `playoffs`      | `sr:cup:182791` (UEFA Champions League 25/26, Knockout stage)   | 24          |

* **`type`** is `league` for a stage played as a table and `cup` for a knockout stage. Group IDs follow the same split: `sr:league:` for league groups and `sr:cup:` for cup groups.
* **`phase` and `phase_type`** place the stage in the competition: qualification, the league or group phase, and the playoffs.
* **Groups** hold the competitors of a stage. A group stage has one group per table: in the UEFA Euro 2024 season, each group carries a `group_name` from `A` to `F`.

### Rounds

Every match states its place in the season in `sport_event_context`. In a league stage, `round` holds a `number`: the match in the Sport Events section below is round 20 of 38. In a cup stage, `round` holds a `name` and the fields that describe the tie:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:131129/schedules.json
x-api-key: YOUR_API_KEY
```
```json Season Schedule (json)
{
  "generated_at": "2026-12-06T12:25:51+00:00",
  "schedules": [
    {
      "sport_event": {
        "id": "sr:sport_event:69348496",
        "start_time": "2026-03-10T17:45:00+00:00",
        "start_time_confirmed": true,
        "date_confirmed": true,
        "sport_event_context": {
          "stage": {
            "order": 4,
            "type": "cup",
            "phase": "playoffs",
            "start_date": "2026-02-17",
            "end_date": "2026-05-30",
            "year": "25/26"
          },
          "round": {
            "name": "round_of_16",
            "other_sport_event_id": "sr:sport_event:69348494",
            "cup_round_sport_event_number": 1,
            "cup_round_number_of_sport_events": 2,
            "cup_round_id": "sr:cup_round:2536368"
          },
          "groups": [
            {
              "id": "sr:cup:182791",
              "name": "UEFA Champions League 25/26, Knockout stage"
            }
          ]
        }
      }
    }
  ]
}
```
```xml Season Schedule (xml)
<?xml version="1.0" ?>
<season_schedules xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:28:19+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_schedules.xsd">
  <!-- ... omitted for brevity -->
  <schedule>
    <sport_event id="sr:sport_event:69348496" start_time="2026-03-10T17:45:00+00:00" start_time_confirmed="true" date_confirmed="true">
      <sport_event_context>
        <!-- ... omitted for brevity -->
        <stage order="4" type="cup" phase="playoffs" start_date="2026-02-17" end_date="2026-05-30" year="25/26"/>
        <round name="round_of_16" other_sport_event_id="sr:sport_event:69348494" cup_round_sport_event_number="1" cup_round_number_of_sport_events="2" cup_round_id="sr:cup_round:2536368"/>
        <groups>
          <group id="sr:cup:182791" name="UEFA Champions League 25/26, Knockout stage"/>
        </groups>
      </sport_event_context>
      <!-- ... omitted for brevity -->
    </sport_event>
    <!-- ... omitted for brevity -->
  </schedule>
  <!-- ... omitted for brevity -->
</season_schedules>
```

* `name` is the round. The Champions League 25/26 schedule uses `qualification_round_1`, `qualification_round_2`, `qualification_round_3`, `playoff_round`, `round_of_16`, `quarterfinal`, `semifinal`, and `final`.
* `cup_round_id` identifies the tie, and `cup_round_number_of_sport_events` is the number of matches that decide it.
* `cup_round_sport_event_number` is the position of this match in the tie, and `other_sport_event_id` points at the other match of a two-legged tie.

Season Links connects the cup rounds into a bracket. [Tracking Tournaments](https://developer.sportradar.com/soccer/docs/soccer-ig-tracking-tournaments) walks through it.

<br />

***

## Sport Events

A match is a **sport event**. Match feeds describe it with two objects: `sport_event` says what the match is, and `sport_event_status` says where it stands. Sport Event Summary returns both:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/sr:sport_event:61300899/summary.json
x-api-key: YOUR_API_KEY
```
```json Sport Event Summary (json)
{
  "generated_at": "2026-12-06T10:45:00+00:00",
  "sport_event": {
    "id": "sr:sport_event:61300899",
    "start_time": "2026-01-03T12:30:00+00:00",
    "start_time_confirmed": true,
    "date_confirmed": true,
    "sport_event_context": {
      "sport": {
        "id": "sr:sport:1",
        "name": "Soccer"
      },
      "category": {
        "id": "sr:category:1",
        "name": "England",
        "country_code": "ENG"
      },
      "competition": {
        "id": "sr:competition:17",
        "name": "Premier League",
        "gender": "men",
        "alternative_name": "English Premier League"
      },
      "season": {
        "id": "sr:season:130281",
        "name": "Premier League 25/26",
        "start_date": "2025-08-15",
        "end_date": "2026-05-24",
        "year": "25/26",
        "competition_id": "sr:competition:17"
      },
      "stage": {
        "order": 1,
        "type": "league",
        "phase": "regular season",
        "start_date": "2025-08-15",
        "end_date": "2026-05-24",
        "year": "25/26"
      },
      "round": {
        "number": 20
      },
      "groups": [
        {
          "id": "sr:league:95139",
          "name": "Premier League 25/26"
        }
      ]
    },
    "competitors": [
      {
        "id": "sr:competitor:40",
        "name": "Aston Villa",
        "country": "England",
        "country_code": "ENG",
        "abbreviation": "AVL",
        "qualifier": "home",
        "gender": "male"
      },
      {
        "id": "sr:competitor:14",
        "name": "Nottingham Forest",
        "country": "England",
        "country_code": "ENG",
        "abbreviation": "NFO",
        "qualifier": "away",
        "gender": "male"
      }
    ]
  },
  "sport_event_status": {
    "status": "closed",
    "match_status": "ended",
    "home_score": 3,
    "away_score": 1,
    "winner_id": "sr:competitor:40",
    "period_scores": [
      {
        "home_score": 1,
        "away_score": 0,
        "type": "regular_period",
        "number": 1
      },
      {
        "home_score": 2,
        "away_score": 1,
        "type": "regular_period",
        "number": 2
      }
    ]
  }
}
```
```xml Sport Event Summary (xml)
<?xml version="1.0" ?>
<sport_event_summary xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:25:48+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/sport_event_summary.xsd">
  <sport_event id="sr:sport_event:61300899" start_time="2026-01-03T12:30:00+00:00" start_time_confirmed="true" date_confirmed="true">
    <sport_event_context>
      <sport id="sr:sport:1" name="Soccer"/>
      <category id="sr:category:1" name="England" country_code="ENG"/>
      <competition id="sr:competition:17" name="Premier League" gender="men" alternative_name="English Premier League"/>
      <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17"/>
      <stage order="1" type="league" phase="regular season" start_date="2025-08-15" end_date="2026-05-24" year="25/26"/>
      <round number="20"/>
      <groups>
        <group id="sr:league:95139" name="Premier League 25/26"/>
      </groups>
    </sport_event_context>
    <!-- ... omitted for brevity -->
    <competitors>
      <competitor id="sr:competitor:40" name="Aston Villa" country="England" country_code="ENG" abbreviation="AVL" qualifier="home" gender="male"/>
      <competitor id="sr:competitor:14" name="Nottingham Forest" country="England" country_code="ENG" abbreviation="NFO" qualifier="away" gender="male"/>
    </competitors>
    <!-- ... omitted for brevity -->
  </sport_event>
  <sport_event_status status="closed" match_status="ended" home_score="3" away_score="1" winner_id="sr:competitor:40">
    <period_scores>
      <period_score home_score="1" away_score="0" type="regular_period" number="1"/>
      <period_score home_score="2" away_score="1" type="regular_period" number="2"/>
    </period_scores>
    <!-- ... omitted for brevity -->
  </sport_event_status>
  <!-- ... omitted for brevity -->
</sport_event_summary>
```

* `sport_event` carries the match `id`, the `start_time` in UTC, the `sport_event_context` (sport, category, competition, season, stage, round, and groups), and the two `competitors`, each with a `qualifier` of `home` or `away`.
* `sport_event_status` carries two status fields. `status` is the overall state of the match: before it starts, during live play, and after it ends. `match_status` is the detailed phase. This match is `closed` and `ended`, with the final score, the `winner_id`, and one `period_scores` entry per half.

[Match Status Workflow](https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow) lists every `status` and `match_status` value and the feed to request at each one.

### The Match Feed Set

The sport event `id` addresses every match feed. IDs come from the schedule feeds: see [Fixtures (Schedules)](https://developer.sportradar.com/soccer/docs/soccer-ig-fixtures).

| Feed                                                                                                                                                                            | Returns                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Sport Event Summary                                                          | `sport_event`, `sport_event_status`, and `statistics` with totals for each team and its players                                        |
| Sport Event Timeline                                                       | The summary objects plus `timeline`, the list of match events                                                                          |
| Sport Event Lineups                                                          | `sport_event`, `sport_event_status`, and `lineups` for each competitor                                                                 |
| Sport Event Fun Facts                                                    | `facts`, a list of statements about the match                                                                                          |
| Sport Event Extended Summary (Soccer Extended)    | `statistics` with `totals` and a `periods` breakdown                                                                                   |
| Sport Event Extended Timeline (Soccer Extended) | A `timeline` with extended play-by-play, including passes, tackles, dribbles, and interceptions, and added context such as XY location |

Live Summaries, Daily Summaries, and Season Summaries return the same `sport_event` and `sport_event_status` pair for many matches in one response. [Live Match Updates](https://developer.sportradar.com/soccer/docs/soccer-ig-live-match-retrieval) covers the feeds in play.

<br />

***

## Competitors and Players

Teams are **competitors**. Clubs and national teams use the same object and the same `sr:competitor:` IDs. Competitor Profile returns the team, its manager, its venue, and its players:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitors/sr:competitor:40/profile.json
x-api-key: YOUR_API_KEY
```
```json Competitor Profile (json)
{
  "generated_at": "2026-12-05T07:41:03+00:00",
  "competitor": {
    "id": "sr:competitor:40",
    "name": "Aston Villa",
    "short_name": "Aston Villa",
    "country": "England",
    "country_code": "ENG",
    "abbreviation": "AVL",
    "gender": "male"
  },
  "manager": {
    "id": "sr:player:53062",
    "name": "Emery, Unai",
    "date_of_birth": "1971-11-03",
    "nationality": "Spain",
    "country_code": "ESP",
    "gender": "male"
  },
  "venue": {
    "id": "sr:venue:815",
    "name": "Villa Park",
    "capacity": 43205,
    "city_name": "Birmingham",
    "city_id": "sr:city:235",
    "country_name": "England",
    "map_coordinates": "52.509212, -1.885288",
    "country_code": "ENG",
    "timezone": "Europe/London"
  },
  "players": [
    {
      "id": "sr:player:98435",
      "name": "Barkley, Ross",
      "type": "midfielder",
      "date_of_birth": "1993-12-05",
      "nationality": "England",
      "country_code": "ENG",
      "height": 189,
      "weight": 87,
      "jersey_number": 6,
      "preferred_foot": "right",
      "place_of_birth": "Liverpool",
      "country_of_birth": "England",
      "gender": "male"
    },
    {
      "id": "sr:player:100390",
      "name": "Bizot, Marco",
      "type": "goalkeeper",
      "date_of_birth": "1991-03-10",
      "nationality": "Netherlands",
      "country_code": "NLD",
      "height": 193,
      "weight": 85,
      "jersey_number": 40,
      "preferred_foot": "right",
      "place_of_birth": "Hoorn",
      "country_of_birth": "Netherlands",
      "gender": "male"
    }
  ]
}
```
```xml Competitor Profile (xml)
<?xml version="1.0" ?>
<competitor_profile xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T08:03:11+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competitor_profile.xsd">
  <competitor id="sr:competitor:40" name="Aston Villa" short_name="Aston Villa" country="England" country_code="ENG" abbreviation="AVL" gender="male"/>
  <!-- ... omitted for brevity -->
  <manager id="sr:player:53062" name="Emery, Unai" date_of_birth="1971-11-03" nationality="Spain" country_code="ESP" gender="male"/>
  <venue id="sr:venue:815" name="Villa Park" capacity="43205" city_name="Birmingham" city_id="sr:city:235" country_name="England" map_coordinates="52.509212, -1.885288" country_code="ENG" timezone="Europe/London"/>
  <players>
    <player id="sr:player:98435" name="Barkley, Ross" type="midfielder" date_of_birth="1993-12-05" nationality="England" country_code="ENG" height="189" weight="87" jersey_number="6" preferred_foot="right" place_of_birth="Liverpool" country_of_birth="England" gender="male"/>
    <player id="sr:player:100390" name="Bizot, Marco" type="goalkeeper" date_of_birth="1991-03-10" nationality="Netherlands" country_code="NLD" height="193" weight="85" jersey_number="40" preferred_foot="right" place_of_birth="Hoorn" country_of_birth="Netherlands" gender="male"/>
    <!-- ... omitted for brevity -->
  </players>
</competitor_profile>
```

Player names are written last name first. `type` is the player's position: `goalkeeper`, `defender`, `midfielder`, and `forward`. The manager carries an `sr:player:` ID like the players do.

Player Profile returns one player with the competitors and roles tied to that player:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/players/sr:player:158263/profile.json
x-api-key: YOUR_API_KEY
```
```json Player Profile (json)
{
  "generated_at": "2026-12-06T11:17:09+00:00",
  "player": {
    "id": "sr:player:158263",
    "name": "Martinez, Emiliano",
    "type": "goalkeeper",
    "date_of_birth": "1992-09-02",
    "nationality": "Argentina",
    "country_code": "ARG",
    "height": 195,
    "weight": 89,
    "jersey_number": 23,
    "preferred_foot": "right",
    "place_of_birth": "Mar del Plata",
    "country_of_birth": "Argentina",
    "gender": "male"
  },
  "competitors": [
    {
      "id": "sr:competitor:38",
      "name": "Chelsea FC",
      "country": "England",
      "country_code": "ENG",
      "abbreviation": "CFC",
      "gender": "male"
    },
    {
      "id": "sr:competitor:4819",
      "name": "Argentina",
      "country": "Argentina",
      "country_code": "ARG",
      "abbreviation": "ARG",
      "gender": "male"
    }
  ],
  "roles": [
    {
      "type": "player",
      "active": true,
      "competitor": {
        "id": "sr:competitor:4819",
        "name": "Argentina",
        "country": "Argentina",
        "country_code": "ARG",
        "abbreviation": "ARG",
        "gender": "male"
      },
      "jersey_number": 23
    }
  ]
}
```
```xml Player Profile (xml)
<?xml version="1.0" ?>
<player_profile xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:26:56+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/player_profile.xsd">
  <player id="sr:player:158263" name="Martinez, Emiliano" type="goalkeeper" date_of_birth="1992-09-02" nationality="Argentina" country_code="ARG" height="195" weight="89" jersey_number="23" preferred_foot="right" place_of_birth="Mar del Plata" country_of_birth="Argentina" gender="male"/>
  <competitors>
    <competitor id="sr:competitor:38" name="Chelsea FC" country="England" country_code="ENG" abbreviation="CFC" gender="male"/>
    <competitor id="sr:competitor:4819" name="Argentina" country="Argentina" country_code="ARG" abbreviation="ARG" gender="male"/>
  </competitors>
  <roles>
    <role type="player" active="true" jersey_number="23">
      <competitor id="sr:competitor:4819" name="Argentina" country="Argentina" country_code="ARG" abbreviation="ARG" gender="male"/>
    </role>
    <!-- ... omitted for brevity -->
  </roles>
</player_profile>
```

A player can belong to more than one competitor at once. This profile lists a club and a national team under `competitors`, and each `roles` entry names the competitor it applies to. [Rosters, Lineups, and Transfers](https://developer.sportradar.com/soccer/docs/soccer-ig-rosters-lineups-transfers) covers squads, transfers, and loans.

### Sportradar IDs

Every object above is addressed by a Sportradar ID. These IDs can have a varying structure but always begin with `sr:` and end with a number. The samples on this page use these ID types:

| Object       | ID prefix         | Example on this page                                          |
| ------------ | ----------------- | ------------------------------------------------------------- |
| Sport        | `sr:sport:`       | `sr:sport:1` (Soccer)                                         |
| Category     | `sr:category:`    | `sr:category:1` (England)                                     |
| Competition  | `sr:competition:` | `sr:competition:17` (Premier League)                          |
| Season       | `sr:season:`      | `sr:season:130281` (Premier League 25/26)                     |
| League group | `sr:league:`      | `sr:league:95139` (Premier League)                            |
| Cup group    | `sr:cup:`         | `sr:cup:182791` (UEFA Champions League 25/26, Knockout stage) |
| Cup round    | `sr:cup_round:`   | `sr:cup_round:2536368` (round\_of\_16)                        |
| Sport event  | `sr:sport_event:` | `sr:sport_event:61300899` (Aston Villa vs Nottingham Forest)  |
| Competitor   | `sr:competitor:`  | `sr:competitor:40` (Aston Villa)                              |
| Player       | `sr:player:`      | `sr:player:158263` (Martinez, Emiliano)                       |
| Venue        | `sr:venue:`       | `sr:venue:815` (Villa Park)                                   |

[ID Handling](https://developer.sportradar.com/soccer/docs/soccer-ig-id-handling) covers how to store and map them.

<br />

***

## Coverage

Coverage is declared at three levels: competition, group, and sport event. Season Info carries the first two:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/info.json
x-api-key: YOUR_API_KEY
```
```json Season Info (json)
{
  "generated_at": "2026-12-06T12:23:57+00:00",
  "coverage": {
    "type": "competition",
    "competition_properties": {
      "brackets": false,
      "missing_players": true,
      "player_transfer_history": true,
      "schedules": true,
      "season_player_statistics": true,
      "season_stats_leaders": true,
      "season_team_statistics": true,
      "standings": "live",
      "team_squads": true,
      "is_friendly": false
    },
    "sport_event_properties": {
      "extended_play_by_play": true,
      "extended_player_stats": true,
      "extended_team_stats": true,
      "deeper_play_by_play": true,
      "deeper_team_stats": true,
      "deeper_player_stats": true,
      "basic_play_by_play": true,
      "basic_player_stats": true,
      "basic_team_stats": true,
      "lineups": true,
      "goal_scorers": true,
      "goal_scorers_live": true,
      "scores": "live",
      "assists": true
    }
  },
  "stages": [
    {
      "order": 1,
      "type": "league",
      "phase": "regular season",
      "start_date": "2025-08-15",
      "end_date": "2026-05-24",
      "year": "25/26",
      "groups": [
        {
          "id": "sr:league:95139",
          "name": "Premier League",
          "coverage": {
            "type": "group",
            "group_properties": {
              "brackets": false,
              "cup": false,
              "league": true,
              "missing_players": true,
              "qualification": false,
              "schedules": true,
              "results": true,
              "standings": "live",
              "group_stage": false
            },
            "sport_event_properties": {
              "basic_play_by_play": true,
              "basic_player_stats": true,
              "basic_team_stats": true,
              "lineups": true,
              "extended_player_stats": true,
              "extended_team_stats": true,
              "deeper_team_stats": true,
              "deeper_player_stats": true,
              "deeper_play_by_play": true,
              "goal_scorers": true,
              "scores": "live"
            }
          }
        }
      ],
      "phase_type": "regular_season"
    }
  ]
}
```
```xml Season Info (xml)
<?xml version="1.0" ?>
<season_info xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:23:59+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_info.xsd">
  <coverage type="competition">
    <competition_properties brackets="false" missing_players="true" player_transfer_history="true" schedules="true" season_player_statistics="true" season_stats_leaders="true" season_team_statistics="true" standings="live" team_squads="true" is_friendly="false"/>
    <sport_event_properties extended_play_by_play="true" extended_player_stats="true" extended_team_stats="true" deeper_play_by_play="true" deeper_team_stats="true" deeper_player_stats="true" basic_play_by_play="true" basic_player_stats="true" basic_team_stats="true" lineups="true" goal_scorers="true" goal_scorers_live="true" scores="live" assists="true"/>
  </coverage>
  <!-- ... omitted for brevity -->
  <stages>
    <stage order="1" type="league" phase="regular season" start_date="2025-08-15" end_date="2026-05-24" year="25/26" phase_type="regular_season">
      <groups>
        <group id="sr:league:95139" name="Premier League" max_rounds="38">
          <!-- ... omitted for brevity -->
          <coverage type="group">
            <group_properties brackets="false" cup="false" league="true" missing_players="true" qualification="false" schedules="true" results="true" standings="live" group_stage="false"/>
            <sport_event_properties basic_play_by_play="true" basic_player_stats="true" basic_team_stats="true" lineups="true" extended_player_stats="true" extended_team_stats="true" deeper_team_stats="true" deeper_player_stats="true" deeper_play_by_play="true" goal_scorers="true" scores="live"/>
          </coverage>
        </group>
      </groups>
    </stage>
  </stages>
</season_info>
```

* `competition_properties` states what is available for the season: schedules, standings, team squads, missing players, player transfer history, season statistics, and season leaders.
* `group_properties` states the same for one group of one stage. Cup competitions vary from round to round, so read the `coverage` of each group in a cup season.
* `sport_event_properties` states the depth of match data. The `basic_`, `deeper_`, and `extended_` prefixes mark three levels of play-by-play, player statistics, and team statistics. The `extended_` level is the data delivered through the Soccer Extended API.
* `standings` is `live` when the table is recalculated in play and `post` when it updates only after matches finish.

Each match also carries its own `coverage` inside `sport_event`:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/sr:sport_event:61300899/summary.json
x-api-key: YOUR_API_KEY
```
```json Sport Event Summary (json)
{
  "generated_at": "2026-12-06T10:45:00+00:00",
  "sport_event": {
    "id": "sr:sport_event:61300899",
    "start_time": "2026-01-03T12:30:00+00:00",
    "start_time_confirmed": true,
    "date_confirmed": true,
    "coverage": {
      "type": "sport_event",
      "sport_event_properties": {
        "lineups": true,
        "formations": true,
        "venue": true,
        "lineups_availability": "pre",
        "ballspotting": true,
        "commentary": true,
        "fun_facts": true,
        "game_clock": true,
        "goal_scorers": true,
        "goal_scorers_live": true,
        "scores": "live",
        "basic_play_by_play": true,
        "basic_player_stats": true,
        "basic_team_stats": true,
        "deeper_play_by_play": true,
        "deeper_player_stats": true,
        "deeper_team_stats": true,
        "extended_play_by_play": true,
        "extended_player_stats": true,
        "extended_team_stats": true
      }
    }
  }
}
```
```xml Sport Event Summary (xml)
<?xml version="1.0" ?>
<sport_event_summary xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:25:48+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/sport_event_summary.xsd">
  <sport_event id="sr:sport_event:61300899" start_time="2026-01-03T12:30:00+00:00" start_time_confirmed="true" date_confirmed="true">
    <!-- ... omitted for brevity -->
    <coverage type="sport_event">
      <sport_event_properties lineups="true" formations="true" venue="true" lineups_availability="pre" ballspotting="true" commentary="true" fun_facts="true" game_clock="true" goal_scorers="true" goal_scorers_live="true" scores="live" basic_play_by_play="true" basic_player_stats="true" basic_team_stats="true" deeper_play_by_play="true" deeper_player_stats="true" deeper_team_stats="true" extended_play_by_play="true" extended_player_stats="true" extended_team_stats="true"/>
    </coverage>
    <!-- ... omitted for brevity -->
  </sport_event>
  <!-- ... omitted for brevity -->
</sport_event_summary>
```

The sport event level describes the data depth of a specific match. Read it ahead of a match to decide which feeds to request.

[Data Coverage and Tiers](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers) explains the 9 coverage tiers and the Coverage Matrix. See the Coverage section of the FAQ for how to read each level, and the Season Info data dictionary for the definition of each coverage property.

<br />

***

## Soccer in the Data

| Concept                                              | What it means for your integration                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Two halves, then extra time and penalties**        | `period_scores` carries one `regular_period` entry per half. A knockout match that is tied after regular time goes to extra time and, if still tied, to penalties. Those matches end with a `match_status` of `aet` (ended after extra time) or `ap` (ended after penalties), and `period_scores` adds `overtime` and `penalties` entries ([Match Status Workflow](https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow))                                                                          |
| **A draw is a result**                               | A drawn match carries `match_tie` set to `true` and no `winner_id`. Season Standings states the points for each result in `points_win`, `points_draw`, and `points_loss`, and each row counts `win`, `draw`, and `loss` ([Tracking Standings](https://developer.sportradar.com/soccer/docs/soccer-ig-tracking-standings))                                                                                                                                                                                                  |
| **Home and away**                                    | Each competitor in a match carries a `qualifier` of `home` or `away`, and scores are reported as `home_score` and `away_score`                                                                                                                                                                                                                                                                                                                                                                                             |
| **Two-legged ties**                                  | A cup tie can be played over two matches. The `round` object pairs them with `cup_round_id` and `other_sport_event_id`, and Season Links names the winner of the tie ([Tracking Tournaments](https://developer.sportradar.com/soccer/docs/soccer-ig-tracking-tournaments))                                                                                                                                                                                                                                                 |
| **Postponed matches are replaced**                   | A match delayed more than 48 hours is `postponed`. If it is restarted from the beginning or resumes after 48 hours, it receives a new sport event ID, and the original entry carries `replaced_by` with that ID. The Premier League 25/26 Season Schedule lists 395 sport events: 380 `closed` matches and 15 `postponed` entries that each carry `replaced_by`. Follow `replaced_by` so a fixture is counted once ([Match Status Workflow](https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow)) |
| **Fixtures are schedules, matches are sport events** | The guide says fixture and match. The feeds say schedule and sport event: a fixture list is a schedule feed, and each entry in it is a `sport_event`                                                                                                                                                                                                                                                                                                                                                                       |
| **Times are UTC**                                    | `start_time` carries a `+00:00` offset. The venue carries a `timezone` (`Europe/London` for Villa Park) for local display                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Clubs and national teams**                         | Both are competitors, and a player can be tied to one of each: the Player Profile above lists a club and a national team for the same player                                                                                                                                                                                                                                                                                                                                                                               |
