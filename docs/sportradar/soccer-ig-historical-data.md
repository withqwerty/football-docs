---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-historical-data
archived_url: https://web.archive.org/web/20261126073128/https://developer.sportradar.com/soccer/docs/soccer-ig-historical-data
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.258Z
---
# Historical Data

This page covers how far back historical Soccer data reaches, how it updates, and how to retrieve the statistics of past seasons and matches.

<br />

***

## Prerequisite: Confirm Season Availability and Coverage

Understanding which seasons are available—and what [level of data coverage is provided](https://developer.sportradar.com/soccer/docs/soccer-ig-data-availability-coverage)—is essential for making reliable and accurate API calls.

* Use the [Seasons](https://developer.sportradar.com/soccer/reference/soccer-seasons) feed to view all available seasons for each competition in the API.
* Reference the [Coverage Matrix](https://coverage-matrix.sportradar.com/) to determine the depth of coverage by competition tier (Tier 1–9).
* Use the [Season Info](https://developer.sportradar.com/soccer/reference/soccer-season-info) feed to confirm what data is available for a given season of the target competition (e.g., player transfers, team squads, stats levels).

Validating coverage and season availability early can help prevent errors and streamline your data integration process.

<br />

***

## Data Availability

**Rule of Thumb**: The Soccer API provides data for the current season plus the two previous seasons for each competition. However, data can extend as far back as 2007, depending on the competition and coverage level.

The Competition Seasons feed returns the seasons available for one competition, here the Premier League:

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
<?xml version="1.0" encoding="UTF-8"?>
<competition_seasons xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:23:55+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competition_seasons.xsd">
  <season id="sr:season:118689" name="Premier League 24/25" start_date="2024-08-16" end_date="2025-05-25" year="24/25" competition_id="sr:competition:17"/>
  <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17"/>
  <season id="sr:season:140756" name="Premier League 26/27" start_date="2026-08-21" end_date="2027-05-30" year="26/27" competition_id="sr:competition:17"/>
</competition_seasons>
```

Soccer data is primarily collected by Sportradar.

<br />

***

## Data Updates

* The datasets are always being enhanced, and as a result, certain stats may be unavailable in past years or versions
* When new data points are added, they are typically available in the most recent API version from that point going forward. Reference the Soccer API Change Log for more specifics on added data

<br />

***

## Data Accessibility

Historical Soccer statistics are available within the Soccer API. There is no separate API or add-on package at this time.

The following Soccer API feeds can be used to retrieve historical statistics by leveraging the `competition_id`, `season_id`, or `player_id` parameters:

* Competition Seasons
* Player Profile
* Season Form Standings
* Season Leaders
* Season Lineups
* Season Links
* Season Missing Players
* Season Over/Under Statistics
* Season Players
* Season Probabilities
* Season Schedule
* Season Standings
* Season Summaries
* Season Transfers
* Season Competitor Players
* Seasonal Competitor Statistics
* Seasons

Use the data retrieval samples below as a starting point to obtain your historical stats.

<br />

### Seasonal Stats by Team

To retrieve team seasonal stats, use the Seasonal Competitor Statistics feed. It provides complete team and player seasonal statistics for a given season:

`https://api.sportradar.com/soccer/{access_level}/v4/{language_code}/seasons/{season_id}/competitors/{competitor_id}/statistics.{format}`

The example below retrieves Aston Villa's stats for the Premier League 25/26 season. To build the request, you need two IDs:

* The unique `season_id` of the 25/26 season of the Premier League, the league Aston Villa competes in. Read the `season.id` from the Seasons feed
* The `competitor.id` of Aston Villa. Use the `season.id` to call the Season Competitors feed and read it there

Once you have the Premier League 25/26 `season.id` and the Aston Villa `competitor.id`, use both to call Seasonal Competitor Statistics:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/competitors/sr:competitor:40/statistics.json
x-api-key: YOUR_API_KEY
```
```json Seasonal Competitor Statistics (json)
{
  "generated_at": "2026-11-27T23:22:57+00:00",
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
    }
  },
  "competitor": {
    "id": "sr:competitor:40",
    "name": "Aston Villa",
    "country": "England",
    "country_code": "ENG",
    "abbreviation": "AVL",
    "gender": "male",
    "statistics": {
      "average_ball_possession": 53.89,
      "cards_given": 59,
      "corner_kicks": 199,
      "free_kicks": 471,
      "goals_by_foot": 48,
      "goals_by_head": 8,
      "goals_conceded": 49,
      "goals_conceded_first_half": 23,
      "goals_conceded_second_half": 26,
      "goals_scored": 56,
      "goals_scored_first_half": 20,
      "goals_scored_second_half": 36,
      "matches_played": 38,
      "offsides": 44,
      "penalties_missed": 0,
      "red_cards": 1,
      "shots_blocked": 125,
      "shots_off_target": 143,
      "shots_on_bar": 6,
      "shots_on_post": 4,
      "shots_on_target": 170,
      "shots_total": 438,
      "yellow_cards": 58,
      "yellow_red_cards": 0
    },
    "players": [
      {
        "id": "sr:player:96538",
        "name": "Digne, Lucas",
        "statistics": {
          "assists": 6,
          "cards_given": 3,
          "corner_kicks": 39,
          "goals_by_head": 0,
          "goals_by_penalty": 0,
          "goals_conceded": 23,
          "goals_scored": 0,
          "matches_played": 31,
          "offsides": 2,
          "own_goals": 0,
          "penalties_missed": 0,
          "red_cards": 0,
          "shots_blocked": 5,
          "shots_off_target": 2,
          "shots_on_target": 7,
          "substituted_in": 10,
          "substituted_out": 11,
          "yellow_cards": 3,
          "yellow_red_cards": 0
        }
      },
      {
        "id": "sr:player:98435",
        "name": "Barkley, Ross",
        "statistics": {
          "assists": 1,
          "cards_given": 1,
          "corner_kicks": 1,
          "goals_by_head": 2,
          "goals_by_penalty": 0,
          "goals_conceded": 15,
          "goals_scored": 3,
          "matches_played": 21,
          "offsides": 0,
          "own_goals": 0,
          "penalties_missed": 0,
          "red_cards": 0,
          "shots_blocked": 3,
          "shots_off_target": 5,
          "shots_on_target": 8,
          "substituted_in": 14,
          "substituted_out": 8,
          "yellow_cards": 1,
          "yellow_red_cards": 0
        }
      }
    ]
  }
}
```
```xml Seasonal Competitor Statistics (xml)
<?xml version="1.0" encoding="UTF-8"?>
<season_competitor_statistics xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:26:45+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_competitor_statistics.xsd">
  <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17">
    <sport id="sr:sport:1" name="Soccer"/>
  </season>
  <competitor id="sr:competitor:40" name="Aston Villa" country="England" country_code="ENG" abbreviation="AVL" gender="male">
    <statistics average_ball_possession="53.89" cards_given="59" corner_kicks="199" free_kicks="471" goals_by_foot="48" goals_by_head="8" goals_conceded="49" goals_conceded_first_half="23" goals_conceded_second_half="26" goals_scored="56" goals_scored_first_half="20" goals_scored_second_half="36" matches_played="38" offsides="44" penalties_missed="0" red_cards="1" shots_blocked="125" shots_off_target="143" shots_on_bar="6" shots_on_post="4" shots_on_target="170" shots_total="438" yellow_cards="58" yellow_red_cards="0"/>
    <players>
      <player id="sr:player:96538" name="Digne, Lucas">
        <statistics assists="6" cards_given="3" corner_kicks="39" goals_by_head="0" goals_by_penalty="0" goals_conceded="23" goals_scored="0" matches_played="31" offsides="2" own_goals="0" penalties_missed="0" red_cards="0" shots_blocked="5" shots_off_target="2" shots_on_target="7" substituted_in="10" substituted_out="11" yellow_cards="3" yellow_red_cards="0"/>
      </player>
      <player id="sr:player:98435" name="Barkley, Ross">
        <statistics assists="1" cards_given="1" corner_kicks="1" goals_by_head="2" goals_by_penalty="0" goals_conceded="15" goals_scored="3" matches_played="21" offsides="0" own_goals="0" penalties_missed="0" red_cards="0" shots_blocked="3" shots_off_target="5" shots_on_target="8" substituted_in="14" substituted_out="8" yellow_cards="1" yellow_red_cards="0"/>
      </player>
      <!-- ... omitted for brevity -->
    </players>
  </competitor>
</season_competitor_statistics>
```

This call returns Aston Villa's seasonal stats for the Premier League 25/26 season. Stats are also broken down by player. The samples are reduced to a selection of the team's statistics and two of its players. You can find all of the data points available in the Seasonal Competitor Statistics feed here.

<br />

### Seasonal Stats by Match

To retrieve historical match statistics, use the "Sport Event" feeds. Depending on your use case, you may want the Sport Event Lineups, Sport Event Summary, or Sport Event Timeline feeds.

To retrieve the match statistics for the entire Premier League 25/26 season, request the Sport Event Summary of every match in it:

`https://api.sportradar.com/soccer/{access_level}/v4/{language_code}/sport_events/{sport_event_id}/summary.{format}`

The request needs the unique `sport_event_id` of each match in the season, which the Season Schedule feed lists. Season Schedule requires the `season_id`, which you can read from the Seasons feed. The Premier League 25/26 Season Schedule, reduced to its first two matches and their core fields:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/schedules.json
x-api-key: YOUR_API_KEY
```
```json Season Schedule (json)
{
  "generated_at": "2026-12-06T12:21:37+00:00",
  "schedules": [
    {
      "sport_event": {
        "id": "sr:sport_event:61300505",
        "start_time": "2025-08-15T19:00:00+00:00",
        "start_time_confirmed": true,
        "date_confirmed": true,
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
            "id": "sr:competitor:60",
            "name": "AFC Bournemouth",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "BOU",
            "qualifier": "away",
            "gender": "male"
          }
        ]
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ended",
        "home_score": 4,
        "away_score": 2,
        "winner_id": "sr:competitor:44",
        "period_scores": [
          {
            "home_score": 1,
            "away_score": 0,
            "type": "regular_period",
            "number": 1
          },
          {
            "home_score": 3,
            "away_score": 2,
            "type": "regular_period",
            "number": 2
          }
        ]
      }
    },
    {
      "sport_event": {
        "id": "sr:sport_event:61300507",
        "start_time": "2025-08-16T11:30:00+00:00",
        "start_time_confirmed": true,
        "date_confirmed": true,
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
            "id": "sr:competitor:39",
            "name": "Newcastle United",
            "country": "England",
            "country_code": "ENG",
            "abbreviation": "NEW",
            "qualifier": "away",
            "gender": "male"
          }
        ]
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ended",
        "home_score": 0,
        "away_score": 0,
        "period_scores": [
          {
            "home_score": 0,
            "away_score": 0,
            "type": "regular_period",
            "number": 1
          },
          {
            "home_score": 0,
            "away_score": 0,
            "type": "regular_period",
            "number": 2
          }
        ],
        "match_tie": true
      }
    }
  ]
}
```
```xml Season Schedule (xml)
<?xml version="1.0" encoding="UTF-8"?>
<season_schedules xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:24:04+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_schedules.xsd">
  <schedule>
    <sport_event id="sr:sport_event:61300505" start_time="2025-08-15T19:00:00+00:00" start_time_confirmed="true" date_confirmed="true">
      <!-- ... omitted for brevity -->
      <competitors>
        <competitor id="sr:competitor:44" name="Liverpool FC" country="England" country_code="ENG" abbreviation="LFC" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:60" name="AFC Bournemouth" country="England" country_code="ENG" abbreviation="BOU" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="4" away_score="2" winner_id="sr:competitor:44">
      <period_scores>
        <period_score home_score="1" away_score="0" type="regular_period" number="1"/>
        <period_score home_score="3" away_score="2" type="regular_period" number="2"/>
      </period_scores>
    </sport_event_status>
  </schedule>
  <schedule>
    <sport_event id="sr:sport_event:61300507" start_time="2025-08-16T11:30:00+00:00" start_time_confirmed="true" date_confirmed="true">
      <!-- ... omitted for brevity -->
      <competitors>
        <competitor id="sr:competitor:40" name="Aston Villa" country="England" country_code="ENG" abbreviation="AVL" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:39" name="Newcastle United" country="England" country_code="ENG" abbreviation="NEW" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ended" home_score="0" away_score="0" match_tie="true">
      <period_scores>
        <period_score home_score="0" away_score="0" type="regular_period" number="1"/>
        <period_score home_score="0" away_score="0" type="regular_period" number="2"/>
      </period_scores>
    </sport_event_status>
  </schedule>
  <!-- ... omitted for brevity -->
</season_schedules>
```

Use each `sport_event.id` in the schedule to retrieve the individual match statistics for every match in that season. The request for the first match above:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/sr:sport_event:61300505/summary.json
x-api-key: YOUR_API_KEY
```

Use this same retrieval method for all Soccer seasons and competitions, and interchange the "Sport Event" feed as necessary depending on your need.

<br />

***

## Historical Retrieval Workflow

  
    Historical Retrieval Workflow
    Find the season, then pull team stats or every match
  
  
    
      Season ID
      Seasons
      or Competition Seasons for one competition
    
    
      Team season
      Season Competitors
      →
      Seasonal Competitor Statistics
      season_id + competitor_id
    
    
      Per match
      Season Schedule
      →
      Sport Event Summary
      one request per sport_event.id in the season
    
    
      Match depth
      Sport Event Lineups
      Sport Event Timeline
      interchange the Sport Event feed as needed
    
  
  Dashed pills = optional depth. Use the same retrieval method for all Soccer seasons and competitions.

<br />

***

## Best Practices

* Confirm which seasons are available, and the coverage of the target competition, before you build historical requests
* Read each ID from its feed: the `season.id` from Seasons or Competition Seasons, the `competitor.id` from Season Competitors, and each `sport_event.id` from Season Schedule
* Request one "Sport Event" feed per `sport_event.id`, and interchange Sport Event Summary, Sport Event Lineups, and Sport Event Timeline depending on your need
* Certain stats may be unavailable in past years: check the Soccer API Change Log for the data points added over time
