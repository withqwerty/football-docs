---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-fixtures
archived_url: https://web.archive.org/web/20261125134405/https://developer.sportradar.com/soccer/docs/soccer-ig-fixtures
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.256Z
---
# Fixtures (Schedules)

This integration scenario explains how to retrieve soccer fixtures (schedules) using the Sportradar Soccer API. It covers how to pull every match of a season, list the matches of a given day, display a team's schedule, show the upcoming matches between two teams, showcase recent results, and display a player's recent matches.

This scenario is commonly used to:

* Display the full list of matches for a season, with scoring and match coverage
* Display a specific team's schedule across the leagues in which it participates
* Preview upcoming matches between two teams
* Showcase recent matches with dates and final scores
* Display a player's recent matches
* Obtain the event IDs you need to retrieve live match data

<br />

***

## Overview

Accessing the schedule is fundamental to your integration and essential in critical scenarios. For instance, if you need to [retrieve live match data](https://developer.sportradar.com/soccer/docs/soccer-ig-live-match-retrieval), you first need to pull a schedule feed to obtain the event IDs for the specific matches you are targeting.

  ### Fixtures = Schedules

  In both global soccer terminology and in our Soccer API documentation, fixtures and schedules are interchangeable terms that refer to upcoming matches, whether for a team, player, or competition.

<br />

### Fixture Releases

Match schedules are published within four hours of official confirmation and may appear up to one month in advance, depending on competition priority and availability.

##### Lineups

Starting lineups are announced approximately one hour before kickoff and may be updated up to the start of the match. We aim to deliver this data during that window, with the latest expected availability being 15 minutes into the match.

<br />

***

## Relevant Feeds

You can access Soccer scheduling data using the following feeds:

| Feed                                                                                                                                    | Purpose                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seasons                                                      | Retrieve the `season_id` for a tournament season your target team or player is participating in                                                                                                                                                                |
| Season Schedule                              | Provides basic match information for all matches for a given season, including scoring (for previous games) and match coverage                                                                                                                                 |
| Daily Schedules                              | Provides a list of scheduled matches for a given day                                                                                                                                                                                                           |
| Live Schedules                                 | Provides match information for all currently live matches. This feed updates in real time as matches are played. Matches appear a few minutes before kick-off and disappear a few minutes after the match reaches an `ended` status                            |
| Season Competitors                     | Access the `competitor_id` of the teams in a season                                                                                                                                                                                                            |
| Competitor Schedules               | Provides all upcoming scheduled matches and results for the past 30 matches for a given team                                                                                                                                                                   |
| Competitor vs. Competitor | Provides previous and upcoming matches between two teams including scoring information, player and team match statistics                                                                                                                                       |
| Season Players                                 | Access the `player_id` of the players in a season                                                                                                                                                                                                              |
| Player Schedules                           | Provides schedules and results of the last 10 matches played for a given player                                                                                                                                                                                |
| Seasons Disabled                           | Provides a list of currently disabled seasons, including future seasons that have not yet been enabled. Request this to obtain IDs for seasons not yet available in the feeds above. Season details and availability are subject to change prior to enablement |

<br />

***

## High-Level Workflow

**Seasons → Season Schedule → Daily and Live Schedules → Competitor Schedules → Competitor vs. Competitor → Player Schedules**

  
    Fixture Retrieval Workflow
    Confirm the season, pull its fixtures, then narrow to a day, a team, a pairing, or a player
  
  
    
      Season
      Seasons
      →
      pick the season_id
      confirm availability and coverage
    
    
      Season fixtures
      Season Schedule
      all matches, scoring, match coverage
    
    
      Day view
      Daily Schedules
      Live Schedules
      a given day, or currently live
    
    
      Team
      Season Competitors
      →
      Competitor Schedules
      upcoming matches and past 30 matches
    
    
      Two teams
      Competitor vs. Competitor
      previous and upcoming meetings
    
    
      Player
      Season Players
      →
      Player Schedules
      last 10 matches played
    
    
      Future seasons
      Seasons Disabled
      IDs of seasons not yet enabled
    
  
  Pull a schedule feed first: it returns the event IDs you need to retrieve live match data.

<br />

***

## Integration Steps

<br />

### 1. Confirm Season Availability and Coverage

Understanding which seasons are available—and what [level of data coverage is provided](https://developer.sportradar.com/soccer/docs/soccer-ig-data-availability-coverage)—is essential for making reliable and accurate API calls.

* Use the [Seasons](https://developer.sportradar.com/soccer/reference/soccer-seasons) feed to view all available seasons for each competition in the API.
* Reference the [Coverage Matrix](https://coverage-matrix.sportradar.com/) to determine the depth of coverage by competition tier (Tier 1–9).
* Use the [Season Info](https://developer.sportradar.com/soccer/reference/soccer-season-info) feed to confirm what data is available for a given season of the target competition (e.g., player transfers, team squads, stats levels).

Validating coverage and season availability early can help prevent errors and streamline your data integration process.

The season, team, and player workflows on this page all start from a `season_id`. Call the Seasons endpoint to retrieve the `season_id` for a tournament season your target team or player is participating in:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons.json
x-api-key: YOUR_API_KEY
```
```json Seasons (json)
{
  "generated_at": "2026-12-06T11:16:26+00:00",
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
```xml Seasons (xml)
<?xml version="1.0" encoding="UTF-8"?>
<seasons xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-05T17:23:03+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/seasons.xsd">
  <!-- ... omitted for brevity -->
  <season id="sr:season:118689" name="Premier League 24/25" start_date="2024-08-16" end_date="2025-05-25" year="24/25" competition_id="sr:competition:17"/>
  <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17"/>
  <season id="sr:season:140756" name="Premier League 26/27" start_date="2026-08-21" end_date="2027-05-30" year="26/27" competition_id="sr:competition:17"/>
  <!-- ... omitted for brevity -->
</seasons>
```

The response is shown with the three seasons of one competition, the Premier League (`competition_id` of `sr:competition:17`). The `id` of a season is the `season_id` that the season feeds take. Each request on this page is shown for JSON; change the extension to `.xml` for the XML shown in the last tab.

Seasons Disabled provides a list of currently disabled seasons, including future seasons that have not yet been enabled. Request it to obtain IDs for seasons not yet available in the other feeds. Season details and availability are subject to change prior to enablement.

<br />

### 2. Retrieve the Season Schedule

You can use the Season Schedule endpoint to retrieve basic match information for all matches for a given season, including scoring and match coverage.

1. Call the Seasons endpoint to retrieve the `season_id` for a tournament season your target team is participating in.
2. Call the Season Schedule endpoint using the `season_id` to access the list of matches for that season.

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:118689/schedules.json
x-api-key: YOUR_API_KEY
```
```json Season Schedule (json)
{
  "generated_at": "2025-07-16T13:34:00+00:00",
  "schedules": [
    {
      "sport_event": {
        "id": "sr:sport_event:50849967",
        "start_time": "2024-08-16T19:00:00+00:00",
        "start_time_confirmed": true,
        "sport_event_context": {
          "competition": {
            "id": "sr:competition:17",
            "name": "Premier League",
            "gender": "men"
          },
          "season": {
            "id": "sr:season:118689",
            "name": "Premier League 24/25",
            "start_date": "2024-08-16",
            "end_date": "2025-05-25",
            "year": "24/25",
            "competition_id": "sr:competition:17"
          }
        },
        "coverage": {
          "type": "sport_event",
          "sport_event_properties": {
            "lineups": true,
            "formations": false,
            "venue": true,
            "extended_play_by_play": true,
            "extended_player_stats": true,
            "extended_team_stats": true,
            "lineups_availability": "pre",
            "ballspotting": true,
            "commentary": true,
            "fun_facts": true,
            "goal_scorers": true,
            "goal_scorers_live": true,
            "scores": "live",
            "game_clock": true,
            "deeper_play_by_play": true,
            "deeper_player_stats": true,
            "deeper_team_stats": true,
            "basic_play_by_play": true,
            "basic_player_stats": true,
            "basic_team_stats": true
          }
        },
        "competitors": [
          {
            "id": "sr:competitor:35",
            "name": "Manchester United",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "MUN",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:43",
            "name": "Fulham FC",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "FUL",
            "qualifier": "away",
            "gender": "male"
          }
        ],
        "venue": {
          "id": "sr:venue:9",
          "name": "Old Trafford",
          "capacity": 75635,
          "city_name": "Manchester",
          "country_name": "England",
          "map_coordinates": "53.463150,-2.291444",
          "country_code": "ENG",
          "timezone": "Europe/London"
        }
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ended",
        "home_score": 1,
        "away_score": 0,
        "winner_id": "sr:competitor:35",
        "period_scores": [
          {
            "home_score": 0,
            "away_score": 0,
            "type": "regular_period",
            "number": 1
          },
          {
            "home_score": 1,
            "away_score": 0,
            "type": "regular_period",
            "number": 2
          }
        ]
      }
    },
    {
      "sport_event": {
        "id": "sr:sport_event:50849971",
        "start_time": "2024-08-17T14:00:00+00:00",
        "start_time_confirmed": true,
        "competitors": [
          {
            "id": "sr:competitor:42",
            "name": "Arsenal FC",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "ARS",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:3",
            "name": "Wolverhampton Wanderers",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "WOL",
            "qualifier": "away",
            "gender": "male"
          }
        ]
      }
    }
  ]
}
```
```xml Season Schedule (xml)
<?xml version="1.0" encoding="UTF-8"?>
<season_schedules xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-16T13:34:07+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_schedules.xsd">
  <schedule>
    <sport_event id="sr:sport_event:50849967" start_time="2024-08-16T19:00:00+00:00" start_time_confirmed="true">
      <sport_event_context>
        <competition id="sr:competition:17" name="Premier League" gender="men"/>
        <season id="sr:season:118689" name="Premier League 24/25" start_date="2024-08-16" end_date="2025-05-25" year="24/25" competition_id="sr:competition:17"/>
        <!-- ... omitted for brevity -->
      </sport_event_context>
      <coverage type="sport_event">
        <sport_event_properties lineups="true" formations="false" venue="true" extended_play_by_play="true" extended_player_stats="true" extended_team_stats="true" lineups_availability="pre" ballspotting="true" commentary="true" fun_facts="true" goal_scorers="true" goal_scorers_live="true" scores="live" game_clock="true" deeper_play_by_play="true" deeper_player_stats="true" deeper_team_stats="true" basic_play_by_play="true" basic_player_stats="true" basic_team_stats="true"/>
      </coverage>
      <competitors>
        <competitor id="sr:competitor:35" name="Manchester United" country="England" country_code="ENG" abbreviation="MUN" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:43" name="Fulham FC" country="England" country_code="ENG" abbreviation="FUL" qualifier="away" gender="male"/>
      </competitors>
      <venue id="sr:venue:9" name="Old Trafford" capacity="75635" city_name="Manchester" country_name="England" map_coordinates="53.463150,-2.291444" country_code="ENG" timezone="Europe/London"/>
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="1" away_score="0" winner_id="sr:competitor:35">
      <period_scores>
        <period_score home_score="0" away_score="0" type="regular_period" number="1"/>
        <period_score home_score="1" away_score="0" type="regular_period" number="2"/>
      </period_scores>
    </sport_event_status>
  </schedule>
  <!-- ... omitted for brevity -->
  <schedule>
    <sport_event id="sr:sport_event:50849971" start_time="2024-08-17T14:00:00+00:00" start_time_confirmed="true">
      <competitors>
        <competitor id="sr:competitor:42" name="Arsenal FC" country="England" country_code="ENG" abbreviation="ARS" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:3" name="Wolverhampton Wanderers" country="England" country_code="ENG" abbreviation="WOL" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <!-- ... omitted for brevity -->
  </schedule>
</season_schedules>
```

The response is shown with two matches of the Premier League 24/25 season. The first carries its competition context, match coverage, venue, and result. The second, Arsenal FC against Wolverhampton Wanderers, is shown with its competitors only. You can use the data in the `schedules` array to power Arsenal FC's match display across Premier League fixtures.

Reading a schedule entry:

* `sport_event.id` is the event ID you need to [retrieve live match data](https://developer.sportradar.com/soccer/docs/soccer-ig-live-match-retrieval)
* `start_time` is the scheduled start of the match
* `coverage` carries the match coverage
* `sport_event_status` carries the match status and, for previous games, the scoring (`home_score`, `away_score`, and `period_scores`)

<br />

### 3. Follow the Day and Live Matches

Daily Schedules provides a list of scheduled matches for a given day. The date is part of the request path:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/schedules/2026-01-03/schedules.json
x-api-key: YOUR_API_KEY
```
```json Daily Schedules (json)
{
  "generated_at": "2026-12-06T12:26:09+00:00",
  "schedules": [
    {
      "sport_event": {
        "id": "sr:sport_event:61300899",
        "start_time": "2026-01-03T12:30:00+00:00",
        "start_time_confirmed": true,
        "date_confirmed": true,
        "sport_event_context": {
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
        "winner_id": "sr:competitor:40"
      }
    },
    {
      "sport_event": {
        "id": "sr:sport_event:61300901",
        "start_time": "2026-01-03T15:00:00+00:00",
        "start_time_confirmed": true,
        "date_confirmed": true,
        "sport_event_context": {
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
        "competitors": [
          {
            "id": "sr:competitor:30",
            "name": "Brighton & Hove Albion",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "BRI",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:6",
            "name": "Burnley FC",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "BUR",
            "qualifier": "away",
            "gender": "male"
          }
        ]
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ended",
        "home_score": 2,
        "away_score": 0,
        "winner_id": "sr:competitor:30"
      }
    }
  ]
}
```
```xml Daily Schedules (xml)
<?xml version="1.0" encoding="UTF-8"?>
<schedule_schedules xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:26:12+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/schedule_schedules.xsd">
  <!-- ... omitted for brevity -->
  <schedule>
    <sport_event id="sr:sport_event:61300899" start_time="2026-01-03T12:30:00+00:00" start_time_confirmed="true" date_confirmed="true">
      <sport_event_context>
        <category id="sr:category:1" name="England" country_code="ENG"/>
        <competition id="sr:competition:17" name="Premier League" gender="men" alternative_name="English Premier League"/>
        <!-- ... omitted for brevity -->
      </sport_event_context>
      <competitors>
        <competitor id="sr:competitor:40" name="Aston Villa" country="England" country_code="ENG" abbreviation="AVL" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:14" name="Nottingham Forest" country="England" country_code="ENG" abbreviation="NFO" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="3" away_score="1" winner_id="sr:competitor:40">
      <!-- ... omitted for brevity -->
    </sport_event_status>
  </schedule>
  <!-- ... omitted for brevity -->
  <schedule>
    <sport_event id="sr:sport_event:61300901" start_time="2026-01-03T15:00:00+00:00" start_time_confirmed="true" date_confirmed="true">
      <sport_event_context>
        <category id="sr:category:1" name="England" country_code="ENG"/>
        <competition id="sr:competition:17" name="Premier League" gender="men" alternative_name="English Premier League"/>
        <!-- ... omitted for brevity -->
      </sport_event_context>
      <competitors>
        <competitor id="sr:competitor:30" name="Brighton &amp; Hove Albion" country="England" country_code="ENG" abbreviation="BRI" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:6" name="Burnley FC" country="England" country_code="ENG" abbreviation="BUR" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="2" away_score="0" winner_id="sr:competitor:30">
      <!-- ... omitted for brevity -->
    </sport_event_status>
  </schedule>
  <!-- ... omitted for brevity -->
</schedule_schedules>
```

The response is shown with two Premier League matches played on January 3, 2026.

Live Schedules provides match information for all currently live matches. This feed updates in real time as matches are played. Matches appear a few minutes before kick-off and disappear a few minutes after the match reaches an `ended` status.

<br />

### 4. Display a Team's Schedule

You can use the Competitor Schedules endpoint to display a specific team's schedule on your platform.

1. Call the Seasons endpoint to retrieve the `season_id` for a tournament season your target team is participating in. This ID is required to access the team's schedule data for a specified season.
2. Call the Season Competitors endpoint using the `season_id` to access the `competitor_id`.
3. Call the Competitor Schedules endpoint using the `competitor_id`. This endpoint returns the team's upcoming matches and past 30 matches across all leagues in which they participate.
4. (Optional) Filter the data for the league(s) you are interested in.

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitors/sr:competitor:659691/schedules.json
x-api-key: YOUR_API_KEY
```
```json Competitor Schedules (json)
{
  "generated_at": "2025-06-30T16:28:34+00:00",
  "schedules": [
    {
      "sport_event": {
        "id": "sr:sport_event:57490697",
        "start_time": "2025-06-29T16:00:00+00:00",
        "start_time_confirmed": true,
        "sport_event_context": {
          "competition": {
            "id": "sr:competition:357",
            "name": "FIFA Club World Cup",
            "gender": "men"
          }
        },
        "competitors": [
          {
            "id": "sr:competitor:1644",
            "name": "Paris Saint-Germain",
            "country": "France",
            "country_code": "FRA",
            "abbreviation": "PSG",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:659691",
            "name": "Inter Miami CF",
            "country": "USA",
            "country_code": "USA",
            "abbreviation": "MIA",
            "qualifier": "away",
            "gender": "male"
          }
        ]
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ended",
        "home_score": 4,
        "away_score": 0,
        "winner_id": "sr:competitor:1644"
      }
    },
    {
      "sport_event": {
        "id": "sr:sport_event:56690813",
        "start_time": "2025-06-28T23:30:00+00:00",
        "start_time_confirmed": true,
        "sport_event_context": {
          "competition": {
            "id": "sr:competition:242",
            "name": "MLS",
            "gender": "men"
          }
        },
        "competitors": [
          {
            "id": "sr:competitor:659691",
            "name": "Inter Miami CF",
            "country": "USA",
            "country_code": "USA",
            "abbreviation": "MIA",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:305920",
            "name": "Atlanta United FC",
            "country": "USA",
            "country_code": "USA",
            "abbreviation": "ATL",
            "qualifier": "away",
            "gender": "male"
          }
        ],
        "replaced_by": "sr:sport_event:61472753"
      },
      "sport_event_status": {
        "status": "postponed",
        "match_status": "postponed"
      }
    },
    {
      "sport_event": {
        "id": "sr:sport_event:56189293",
        "start_time": "2025-06-24T01:00:00+00:00",
        "start_time_confirmed": true,
        "sport_event_context": {
          "competition": {
            "id": "sr:competition:357",
            "name": "FIFA Club World Cup",
            "gender": "men"
          }
        },
        "competitors": [
          {
            "id": "sr:competitor:659691",
            "name": "Inter Miami CF",
            "country": "USA",
            "country_code": "USA",
            "abbreviation": "MIA",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:1963",
            "name": "SE Palmeiras SP",
            "country": "Brazil",
            "country_code": "BRA",
            "abbreviation": "PAL",
            "qualifier": "away",
            "gender": "male"
          }
        ]
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ended",
        "home_score": 2,
        "away_score": 2,
        "match_tie": true
      }
    }
  ]
}
```
```xml Competitor Schedules (xml)
<?xml version="1.0" encoding="UTF-8"?>
<competitor_schedules xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-06-30T16:32:02+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competitor_schedules.xsd">
  <schedule>
    <sport_event id="sr:sport_event:57490697" start_time="2025-06-29T16:00:00+00:00" start_time_confirmed="true">
      <sport_event_context>
        <competition id="sr:competition:357" name="FIFA Club World Cup" gender="men"/>
        <!-- ... omitted for brevity -->
      </sport_event_context>
      <competitors>
        <competitor id="sr:competitor:1644" name="Paris Saint-Germain" country="France" country_code="FRA" abbreviation="PSG" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:659691" name="Inter Miami CF" country="USA" country_code="USA" abbreviation="MIA" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="4" away_score="0" winner_id="sr:competitor:1644">
      <!-- ... omitted for brevity -->
    </sport_event_status>
  </schedule>
  <schedule>
    <sport_event id="sr:sport_event:56690813" start_time="2025-06-28T23:30:00+00:00" start_time_confirmed="true" replaced_by="sr:sport_event:61472753">
      <sport_event_context>
        <competition id="sr:competition:242" name="MLS" gender="men"/>
        <!-- ... omitted for brevity -->
      </sport_event_context>
      <competitors>
        <competitor id="sr:competitor:659691" name="Inter Miami CF" country="USA" country_code="USA" abbreviation="MIA" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:305920" name="Atlanta United FC" country="USA" country_code="USA" abbreviation="ATL" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="postponed" match_status="postponed"/>
  </schedule>
  <schedule>
    <sport_event id="sr:sport_event:56189293" start_time="2025-06-24T01:00:00+00:00" start_time_confirmed="true">
      <sport_event_context>
        <competition id="sr:competition:357" name="FIFA Club World Cup" gender="men"/>
        <!-- ... omitted for brevity -->
      </sport_event_context>
      <competitors>
        <competitor id="sr:competitor:659691" name="Inter Miami CF" country="USA" country_code="USA" abbreviation="MIA" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:1963" name="SE Palmeiras SP" country="Brazil" country_code="BRA" abbreviation="PAL" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="2" away_score="2" match_tie="true">
      <!-- ..
... (example cut here; 3 KB in the source page)
```

The response is shown with three of the team's matches: two in the FIFA Club World Cup and one in MLS. You can use the data in the `schedules` array to power Inter Miami CF's upcoming match schedule across multiple competitions. Filtering the entries where the `competitor.id` matches Inter Miami's ID (`sr:competitor:659691`) and `sport_event_status.status` is not `closed` enables you to highlight future fixtures within the team's schedule data.

The example below demonstrates one way to render Competitor Schedules data on your site. It filters the response above for Inter Miami CF matches in the MLS competition (`sr:competition:242`) whose status is not `closed`. One entry passes the filter, a `postponed` match:

  
    Inter Miami CF Schedule
    MLS
  
  
    
      2025-06-28 23:30
      Inter Miami CF vs Atlanta United FC
      postponed
    
  
  The row comes from Competitor Schedules: start_time (UTC), competitors, and sport_event_status.status. Times are UTC; localize before display.

<br />

  ### Accessing Images

  To access images in the Soccer API, use the **Images API**.

<br />

### 5. Display Upcoming Matches Between Two Teams

To display upcoming matches between two teams, use the Competitor vs. Competitor endpoint.

1. Call the Seasons endpoint to retrieve the `season_id` for a tournament season your target teams are participating in. This ID is required to access the teams' schedule data for a specified season.
2. Call the Season Competitors endpoint using the `season_id` to access the `competitor_id` for both teams.
3. Call the Competitor vs. Competitor endpoint using the `competitor_id` for both teams. This endpoint returns the upcoming matches between the two teams **including scoring information, player and team match statistics.**

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitors/sr:competitor:44/versus/sr:competitor:42/summaries.json
x-api-key: YOUR_API_KEY
```
```json Competitor vs. Competitor (json)
{
  "competitors": [
    {
      "id": "sr:competitor:44",
      "name": "Liverpool FC",
      "country": "England",
      "country_code": "ENG",
      "abbreviation": "LFC",
      "gender": "male"
    },
    {
      "id": "sr:competitor:42",
      "name": "Arsenal FC",
      "country": "England",
      "country_code": "ENG",
      "abbreviation": "ARS",
      "gender": "male"
    }
  ],
  "next_meetings": [
    {
      "sport_event": {
        "id": "sr:sport_event:61300919",
        "start_time": "2026-01-07T20:00:00+00:00",
        "start_time_confirmed": true,
        "sport_event_context": {
          "competition": {
            "id": "sr:competition:17",
            "name": "Premier League",
            "gender": "men"
          },
          "season": {
            "id": "sr:season:130281",
            "name": "Premier League 25/26",
            "start_date": "2025-08-15",
            "end_date": "2026-05-24",
            "year": "25/26",
            "competition_id": "sr:competition:17"
          }
        },
        "coverage": {
          "type": "sport_event",
          "sport_event_properties": {
            "lineups": true,
            "formations": false,
            "venue": true,
            "extended_play_by_play": true,
            "extended_player_stats": true,
            "extended_team_stats": true,
            "lineups_availability": "pre",
            "ballspotting": false,
            "commentary": true,
            "fun_facts": true,
            "goal_scorers": true,
            "goal_scorers_live": true,
            "scores": "live",
            "game_clock": true,
            "deeper_play_by_play": false,
            "deeper_player_stats": false,
            "deeper_team_stats": false,
            "basic_play_by_play": true,
            "basic_player_stats": true,
            "basic_team_stats": true
          }
        },
        "competitors": [
          {
            "id": "sr:competitor:42",
            "name": "Arsenal FC",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "ARS",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:44",
            "name": "Liverpool FC",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "LFC",
            "qualifier": "away",
            "gender": "male"
          }
        ],
        "venue": {
          "id": "sr:venue:624",
          "name": "Emirates Stadium",
          "capacity": 60704,
          "city_name": "London",
          "country_name": "England",
          "map_coordinates": "51.555050,-0.108046",
          "country_code": "ENG",
          "timezone": "Europe/London"
        }
      },
      "sport_event_status": {
        "status": "not_started",
        "match_status": "not_started"
      }
    },
    {
      "sport_event": {
        "id": "sr:sport_event:61300553",
        "start_time": "2025-08-30T14:00:00+00:00",
        "start_time_confirmed": true,
        "competitors": [
          {
            "id": "sr:competitor:44",
            "name": "Liverpool FC",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "LFC",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:42",
            "name": "Arsenal FC",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "ARS",
            "qualifier": "away",
            "gender": "male"
          }
        ]
      },
      "sport_event_status": {
        "status": "not_started",
        "match_status": "not_started"
      }
    }
  ]
}
```
```xml Competitor vs. Competitor (xml)
<?xml version="1.0" encoding="UTF-8"?>
<competitor_versus_summaries xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-02T14:01:02+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competitor_versus_summaries.xsd">
  <competitors>
    <competitor id="sr:competitor:44" name="Liverpool FC" country="England" country_code="ENG" abbreviation="LFC" gender="male"/>
    <competitor id="sr:competitor:42" name="Arsenal FC" country="England" country_code="ENG" abbreviation="ARS" gender="male"/>
  </competitors>
  <next_meetings>
    <summary>
      <sport_event id="sr:sport_event:61300919" start_time="2026-01-07T20:00:00+00:00" start_time_confirmed="true">
        <sport_event_context>
          <competition id="sr:competition:17" name="Premier League" gender="men"/>
          <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17"/>
          <!-- ... omitted for brevity -->
        </sport_event_context>
        <coverage type="sport_event">
          <sport_event_properties lineups="true" formations="false" venue="true" extended_play_by_play="true" extended_player_stats="true" extended_team_stats="true" lineups_availability="pre" ballspotting="false" commentary="true" fun_facts="true" goal_scorers="true" goal_scorers_live="true" scores="live" game_clock="true" deeper_play_by_play="false" deeper_player_stats="false" deeper_team_stats="false" basic_play_by_play="true" basic_player_stats="true" basic_team_stats="true"/>
        </coverage>
        <competitors>
          <competitor id="sr:competitor:42" name="Arsenal FC" country="England" country_code="ENG" abbreviation="ARS" qualifier="home" gender="male"/>
          <competitor id="sr:competitor:44" name="Liverpool FC" country="England" country_code="ENG" abbreviation="LFC" qualifier="away" gender="male"/>
        </competitors>
        <venue id="sr:venue:624" name="Emirates Stadium" capacity="60704" city_name="London" country_name="England" map_coordinates="51.555050,-0.108046" country_code="ENG" timezone="Europe/London"/>
        <!-- ... omitted for brevity -->
      </sport_event>
      <sport_event_status status="not_started" match_status="not_started"/>
    </summary>
    <summary>
      <sport_event id="sr:sport_event:61300553" start_time="2025-08-30T14:00:00+00:00" start_time_confirmed="true">
        <competitors>
          <competitor id="sr:competitor:44" name="Liverpool FC" country="England" country_code="ENG" abbreviation="LFC" qualifier="home" gender="male"/>
          <competitor id="sr:competitor:42" name="Arsenal FC" country="England" country_code="ENG" abbreviation="ARS" qualifier="away" gender="male"/>
        </competitors>
        <!-- ... omitted for brevity -->
      </sport_eve
... (example cut here; 3 KB in the source page)
```

The response is shown with two upcoming meetings; the second carries its competitors and status only. In this example, the data highlights future meetings between Liverpool FC and Arsenal FC during the 2025/26 Premier League season. Each entry includes key match metadata such as start time, venue, competition, and coverage details. You can use this to power match previews, team comparison modules, or fan-facing schedule pages that focus on direct rivalries between clubs.

<br />

### 6. Showcase Recent Matches by Team

In addition to listing upcoming matches, the Competitor Schedules and Competitor vs. Competitor feeds also provide data for **recent matches**. You can use entries where status is `closed` or `ended` to display dates and final scores.

The example below renders the two `closed` entries of the Competitor Schedules response in step 4, each with its date and final score:

  
    Inter Miami CF Recent Matches
    closed
  
  
    
      2025-06-29
      Paris Saint-Germain 4-0 Inter Miami CF
      FIFA Club World Cup
    
    
      2025-06-24
      Inter Miami CF 2-2 SE Palmeiras SP
      FIFA Club World Cup
    
  
  Rows come from Competitor Schedules entries with status closed: start_time, competitors, home_score and away_score, and sport_event_context.competition.

<br />

### 7. Display a Player's Recent Matches

You can use the Player Schedules endpoint to display a specific player's 10 recent matches on your platform.

1. Call the Seasons endpoint to retrieve the `season_id` for a tournament season your target player is participating in. This ID is required to access the player's schedule data for a specified season.
2. Call the Season Players endpoint using the `season_id` to access the `player_id`.
3. Call the Player Schedules endpoint using the `player_id`. This endpoint returns the player's 10 most recent matches across all leagues they are participating in.
4. (Optional) Filter the data for the league(s) you are interested in.

```http
GET https://api.sportradar.com/soccer/trial/v4/en/players/{player_id}/schedules.json
x-api-key: YOUR_API_KEY
```
```json Player Schedules (json)
{
  "schedules": [
    {
      "sport_event": {
        "id": "sr:sport_event:50850645",
        "start_time": "2025-04-22T19:00:00+00:00",
        "start_time_confirmed": true,
        "sport_event_context": {
          "competition": {
            "id": "sr:competition:17",
            "name": "Premier League",
            "gender": "men"
          },
          "season": {
            "id": "sr:season:118689",
            "name": "Premier League 24/25",
            "start_date": "2024-08-16",
            "end_date": "2025-05-25",
            "year": "24/25",
            "competition_id": "sr:competition:17"
          }
        },
        "competitors": [
          {
            "id": "sr:competitor:17",
            "name": "Manchester City",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "MCI",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:40",
            "name": "Aston Villa",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "AVL",
            "qualifier": "away",
            "gender": "male"
          }
        ],
        "venue": {
          "id": "sr:venue:606",
          "name": "Etihad Stadium",
          "capacity": 55097,
          "city_name": "Manchester",
          "country_name": "England",
          "map_coordinates": "53.484592,-2.202695",
          "country_code": "ENG",
          "timezone": "Europe/London"
        },
        "channels": [
          {
            "name": "Sky Sports Main Event HD - Astra 2A/2B/2D (28.2E)",
            "url": "http://www.skysports.com/watch/sport-on-sky",
            "country": "Great Britain",
            "country_code": "GBR"
          },
          {
            "name": "Sky Sport Uno HD - Hot Bird 1/2/3/4/6 (13.0E)",
            "url": "https://guidatv.sky.it/sport-e-calcio?vista=griglia",
            "country": "Italy",
            "country_code": "ITA"
          }
        ]
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ended",
        "home_score": 2,
        "away_score": 1,
        "winner_id": "sr:competitor:17"
      }
    },
    {
      "sport_event": {
        "id": "sr:sport_event:50850621",
        "start_time": "2025-04-19T14:00:00+00:00",
        "start_time_confirmed": true,
        "competitors": [
          {
            "id": "sr:competitor:48",
            "name": "Everton FC",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "EVE",
            "qualifier": "home",
            "gender": "male"
          },
          {
            "id": "sr:competitor:17",
            "name": "Manchester City",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "MCI",
            "qualifier": "away",
            "gender": "male"
          }
        ]
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ended",
        "home_score": 0,
        "away_score": 2,
        "winner_id": "sr:competitor:17"
      }
    }
  ]
}
```
```xml Player Schedules (xml)
<?xml version="1.0" encoding="UTF-8"?>
<player_schedules xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-02T13:27:25+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/player_schedules.xsd">
  <schedule>
    <sport_event id="sr:sport_event:50850645" start_time="2025-04-22T19:00:00+00:00" start_time_confirmed="true">
      <sport_event_context>
        <competition id="sr:competition:17" name="Premier League" gender="men"/>
        <season id="sr:season:118689" name="Premier League 24/25" start_date="2024-08-16" end_date="2025-05-25" year="24/25" competition_id="sr:competition:17"/>
        <!-- ... omitted for brevity -->
      </sport_event_context>
      <competitors>
        <competitor id="sr:competitor:17" name="Manchester City" country="England" country_code="ENG" abbreviation="MCI" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:40" name="Aston Villa" country="England" country_code="ENG" abbreviation="AVL" qualifier="away" gender="male"/>
      </competitors>
      <venue id="sr:venue:606" name="Etihad Stadium" capacity="55097" city_name="Manchester" country_name="England" map_coordinates="53.484592,-2.202695" country_code="ENG" timezone="Europe/London"/>
      <channels>
        <channel name="Sky Sports Main Event HD - Astra 2A/2B/2D (28.2E)" url="http://www.skysports.com/watch/sport-on-sky" country="Great Britain" country_code="GBR"/>
        <channel name="Sky Sport Uno HD - Hot Bird 1/2/3/4/6 (13.0E)" url="https://guidatv.sky.it/sport-e-calcio?vista=griglia" country="Italy" country_code="ITA"/>
        <!-- ... omitted for brevity -->
      </channels>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="2" away_score="1" winner_id="sr:competitor:17">
      <!-- ... omitted for brevity -->
    </sport_event_status>
  </schedule>
  <schedule>
    <sport_event id="sr:sport_event:50850621" start_time="2025-04-19T14:00:00+00:00" start_time_confirmed="true">
      <competitors>
        <competitor id="sr:competitor:48" name="Everton FC" country="England" country_code="ENG" abbreviation="EVE" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:17" name="Manchester City" country="England" country_code="ENG" abbreviation="MCI" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="0" away_score="2" winner_id="sr:competitor:17">
      <!-- ... omitted for brevity -->
    </sport_event_status>
  </schedule>
  <!-- ... omitted for brevity -->
</player_schedules>
```

Replace `{player_id}` in the request with the `player_id` from Season Players. The response is shown with two matches; the first carries two of its 13 broadcasting channels and the second its competitors and result only.

This response showcases Carson Scott's most recently played matches across all competitions. Each `sport_event` entry includes rich metadata about the match, such as the competition (e.g., Premier League), season, venue, broadcasting channels, and competitors. You can use this data to render a player's recent match history, useful for powering stat summaries, match recaps, or player performance tracking across rounds.

<br />

***

## Common Use Cases

* **Season fixture list**: Season Schedule for every match of a season, with scoring for previous games and match coverage.
* **Matchday view**: Daily Schedules for the matches of a given day, and Live Schedules for the matches that are currently live.
* **Team schedule page**: Competitor Schedules for a team's upcoming matches and past 30 matches, filtered to the league(s) you are interested in.
* **Match previews and rivalry pages**: Competitor vs. Competitor for the meetings between two teams.
* **Recent results**: Competitor Schedules or Competitor vs. Competitor entries with a `closed` or `ended` status, displayed with dates and final scores.
* **Player match history**: Player Schedules for a player's 10 most recent matches, for stat summaries, match recaps, or performance tracking across rounds.

<br />

***

## Best Practices

* Confirm season availability and coverage before you request schedules (step 1).
* Pull a schedule feed first whenever you need live match data: it returns the event IDs for the matches you are targeting.
* Filter Competitor Schedules and Player Schedules to the league(s) you are interested in; both return matches across all leagues.
* Check `sport_event_status.status` when you filter for future fixtures: in the step 4 response, the one entry that is not `closed` is `postponed`.
* Request Seasons Disabled when you need IDs for seasons that are not yet enabled, and expect their details and availability to change prior to enablement.
* To keep stored fixtures in step with changes, see [Monitoring Data Changes](https://developer.sportradar.com/soccer/docs/monitoring-data-changes).
* For how often each schedule feed is refreshed and the recommended call intervals, see [Update Frequencies](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies).
