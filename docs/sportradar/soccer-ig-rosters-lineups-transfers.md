---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-rosters-lineups-transfers
archived_url: https://web.archive.org/web/20261126093914/https://developer.sportradar.com/soccer/docs/soccer-ig-rosters-lineups-transfers
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.257Z
---
# Rosters, Lineups, and Transfers

This integration scenario explains how to retrieve **rosters, lineups, transfers, and missing players** using the Sportradar Soccer v4 API. Rosters, lineups, and transfers are key building blocks for delivering accurate and dynamic team and player data in your soccer applications.

This scenario is commonly used to:

* Build team profiles and player lookup from team rosters
* Display formations, track substitutions, and analyze tactics from match lineups
* Follow player movements between clubs, including permanent transfers and loans
* Show which players are unavailable for a match due to suspension, injury, or other reasons

Together, these data types support match previews, live coverage, squad management, and historical insights. The steps below show how to use them in practice.

<br />

***

## Overview

This scenario covers four data types:

* **Rosters** list all players registered to a team for a season or competition. They are ideal for team profiles and player lookup. See step 2.
* **Lineups** show starting players and substitutes for a match. They are used to display formations, track subs, and analyze tactics. See steps 3 and 4.
* **Transfers** record player movements between clubs, impacting roster data and long-term player history. See steps 5 and 6.
* **Missing Players and Injuries** identify which players are unavailable for a given match due to suspension, injury, or other reasons. They are helpful for match previews, fantasy decisions, and squad analysis. See step 7.

<br />

  ### Data Availability Timing

  For information on when roster, lineup, and transfer data is added to the API for Tier 1 competitions and seasons, visit the [**Update Frequencies**](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies) page.

<br />

  ### Understand Every Data Point

  To view all possible data fields returned by an endpoint, including definitions, refer to the Data Points table for that specific endpoint. For example, see the data points for the Seasonal Competitor Players endpoint. These tables are especially helpful for understanding the full range of values you may encounter and for planning your integration accordingly.

  For a complete view of all data fields available across the API, visit the Statistics Summary page for your chosen API. See statistics summaries for:

  * Soccer
  * Soccer Extended

<br />

***

## Relevant Feeds

The following feeds support rosters, lineups, transfers, and player availability.

| Feed                                                                                                                                           | Purpose                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Season Info                                                 | Confirms what data is available for a given season of the target competition (for example, player transfers, team squads, stats levels) |
| Competitor Profile                            | Top-level information for a given team, including the full team roster, manager, home venue, and team colors                            |
| Seasonal Competitor Players | Player roster information for every team from a given season                                                                            |
| Sport Event Lineups                         | Lineup and formation data throughout a match                                                                                            |
| Season Lineups                                        | Match lineups and substitutions for the entire season                                                                                   |
| Season Transfers                                  | All player movements for a given season, including permanent transfers and loans                                                        |
| Season Missing Players                | Injured and/or missing players for a given season                                                                                       |

<br />

***

## High-Level Workflow

A typical roster, lineup, and transfer integration follows this flow:

**Season Context → Rosters → Lineups → Transfers and Loans → Missing Players and Injuries**

  
    Rosters, Lineups, and Transfers Workflow
    Confirm coverage, pull rosters, follow lineups, track movement and availability
  
  
    
      Season context
      Seasons
      Season Info
      →
      season ID and coverage
    
    
      Rosters
      Competitor Profile
      Seasonal Competitor Players
      →
      players per team
      one team / every team
    
    
      Lineups
      Sport Event Lineups
      Season Lineups
      →
      starters, bench, formation
      one match / every match
    
    
      Transfers
      Season Transfers
      →
      transfer_date, from and to teams
    
    
      Loans
      Competitor Profile
      Seasonal Competitor Players
      →
      on_loan, loaned_to_competitor_id
    
    
      Availability
      Season Missing Players
      →
      reason, start_date, status
    
  
  Season Info confirms what data is available for a season before you request it.

<br />

***

## Integration Steps

<br />

### 1. Confirm Season Availability and Coverage

Understanding which seasons are available, and what [level of data coverage is provided](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers), is essential for making reliable and accurate API calls.

* Use the Seasons feed to view all available seasons for each competition in the API.
* Reference the [Coverage Matrix](https://coverage-matrix.sportradar.com/) to determine the depth of coverage by competition tier (Tier 1 to 9).
* Use the Season Info feed to confirm what data is available for a given season of the target competition (for example, player transfers, team squads, stats levels).

Validating coverage and season availability early can help prevent errors and streamline your data integration process.

Season Info reports coverage in its `coverage` block. In the Premier League 25/26 sample below, `competition_properties` includes `team_squads`, `player_transfer_history`, and `missing_players`, and `sport_event_properties` includes `lineups`. The response is shortened to the coverage block and the season:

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
  "season": {
    "id": "sr:season:130281",
    "name": "Premier League 25/26",
    "start_date": "2025-08-15",
    "end_date": "2026-05-24",
    "year": "25/26",
    "competition_id": "sr:competition:17"
  }
}
```
```xml Season Info (xml)
<?xml version="1.0" ?>
<season_info xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:23:59+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_info.xsd">
  <coverage type="competition">
    <competition_properties brackets="false" missing_players="true" player_transfer_history="true" schedules="true" season_player_statistics="true" season_stats_leaders="true" season_team_statistics="true" standings="live" team_squads="true" is_friendly="false"/>
    <sport_event_properties extended_play_by_play="true" extended_player_stats="true" extended_team_stats="true" deeper_play_by_play="true" deeper_team_stats="true" deeper_player_stats="true" basic_play_by_play="true" basic_player_stats="true" basic_team_stats="true" lineups="true" goal_scorers="true" goal_scorers_live="true" scores="live" assists="true"/>
  </coverage>
  <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17">
    <!-- sport, category and competition omitted for brevity -->
  </season>
  <!-- stages omitted for brevity -->
</season_info>
```

<br />

### 2. Retrieve Team Rosters

You can use the following feeds to access team roster data:

* Competitor Profile: Provides top-level information for a given team, including the full team roster, manager, home venue, and team colors.
* Seasonal Competitor Players: Provides player roster information for every team from a given season.

> 📘 Note
>
> The Seasonal Competitor Players endpoint offers a more efficient way to access roster data. Unlike the Competitor Profile feed, it returns data for all teams rather than a specific one.

<TutorialTile backgroundColor="#b6babd" emoji="👕" id="6882516dc1372d7bf2a43b33" link="https://developer.sportradar.com/v4/recipes/acess-rosters-for-a-specific-team" slug="acess-rosters-for-a-specific-team" title="Acess Rosters for a Specific Team" />

<TutorialTile backgroundColor="#52c2ec" emoji="🏃‍♂️" id="688222d836f652a1ba77f2e9" link="https://developer.sportradar.com/v4/recipes/access-rosters-for-all-teams-in-a-season" slug="access-rosters-for-all-teams-in-a-season" title="Access Rosters for All Teams in a Season" />

This example from the Competitor Profile endpoint shows how to access detailed roster data for a specific team, such as DC United. Each player entry includes key attributes like position (`type`), date of birth, nationality, jersey number, height, weight, and preferred foot. You also get team-level context like manager, venue, and jersey details. The response is shortened to the home jersey and the first three players:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitors/sr:competitor:2502/profile.json
x-api-key: YOUR_API_KEY
```
```json Competitor Profile (json)
{
  "generated_at": "2025-07-24T22:25:05+00:00",
  "competitor": {
    "id": "sr:competitor:2502",
    "name": "DC United",
    "short_name": "DC United",
    "country": "USA",
    "country_code": "USA",
    "abbreviation": "DC",
    "gender": "male"
  },
  "category": {
    "id": "sr:category:26",
    "name": "USA",
    "country_code": "USA"
  },
  "sport": {
    "id": "sr:sport:1",
    "name": "Soccer"
  },
  "jerseys": [
    {
      "type": "home",
      "base": "000000",
      "sleeve": "ff0000",
      "number": "ffffff",
      "squares": false,
      "stripes": false,
      "horizontal_stripes": false,
      "split": false,
      "shirt_type": "short_sleeves"
    }
  ],
  "manager": {
    "id": "sr:player:3022414",
    "name": "Flanagan, Kevin",
    "nationality": "United states",
    "country_code": "USA",
    "gender": "male"
  },
  "venue": {
    "id": "sr:venue:27207",
    "name": "Audi Field",
    "capacity": 20000,
    "city_name": "Washington, D.C.",
    "country_name": "USA",
    "map_coordinates": "38.8689,-77.0129",
    "country_code": "USA",
    "timezone": "America/New_York"
  },
  "players": [
    {
      "id": "sr:player:45970",
      "name": "Benteke, Christian",
      "type": "forward",
      "date_of_birth": "1990-12-03",
      "nationality": "Belgium",
      "country_code": "BEL",
      "height": 190,
      "weight": 83,
      "jersey_number": 20,
      "preferred_foot": "right",
      "place_of_birth": "Kinshasa",
      "gender": "male"
    },
    {
      "id": "sr:player:772907",
      "name": "Rowles, Kye",
      "type": "defender",
      "date_of_birth": "1998-06-24",
      "nationality": "Australia",
      "country_code": "AUS",
      "height": 185,
      "weight": 76,
      "jersey_number": 15,
      "preferred_foot": "left",
      "gender": "male"
    },
    {
      "id": "sr:player:808422",
      "name": "Leal, Randall",
      "type": "midfielder",
      "date_of_birth": "1997-01-14",
      "nationality": "Costa rica",
      "country_code": "CRI",
      "height": 169,
      "weight": 70,
      "jersey_number": 11,
      "preferred_foot": "right",
      "gender": "male"
    }
  ]
}
```
```xml Competitor Profile (xml)
<?xml version="1.0" ?>
<competitor_profile xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-25T09:12:00+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competitor_profile.xsd">
  <competitor id="sr:competitor:2502" name="DC United" short_name="DC United" country="USA" country_code="USA" abbreviation="DC" gender="male"/>
  <category id="sr:category:26" name="USA" country_code="USA"/>
  <sport id="sr:sport:1" name="Soccer"/>
  <jerseys>
    <jersey type="home" base="000000" sleeve="ff0000" number="ffffff" squares="false" stripes="false" horizontal_stripes="false" split="false" shirt_type="short_sleeves"/>
    <!-- 3 jersey elements omitted for brevity -->
  </jerseys>
  <manager id="sr:player:3022414" name="Flanagan, Kevin" nationality="United states" country_code="USA" gender="male"/>
  <venue id="sr:venue:27207" name="Audi Field" capacity="20000" city_name="Washington, D.C." country_name="USA" map_coordinates="38.8689,-77.0129" country_code="USA" timezone="America/New_York"/>
  <players>
    <player id="sr:player:45970" name="Benteke, Christian" type="forward" date_of_birth="1990-12-03" nationality="Belgium" country_code="BEL" height="190" weight="83" jersey_number="20" preferred_foot="right" place_of_birth="Kinshasa" gender="male"/>
    <player id="sr:player:772907" name="Rowles, Kye" type="defender" date_of_birth="1998-06-24" nationality="Australia" country_code="AUS" height="185" weight="76" jersey_number="15" preferred_foot="left" gender="male"/>
    <player id="sr:player:808422" name="Leal, Randall" type="midfielder" date_of_birth="1997-01-14" nationality="Costa rica" country_code="CRI" height="169" weight="70" jersey_number="11" preferred_foot="right" gender="male"/>
    <!-- 23 player elements omitted for brevity -->
  </players>
</competitor_profile>
```

The Seasonal Competitor Players endpoint allows you to pull full rosters for every team in a given season, rather than querying each team individually. This is useful when you need to build league-wide features on your platform, like global search, player comparisons, or preloading data for fantasy drafts. You still receive the same detailed player attributes (for example, position, height, jersey number, preferred foot), organized by team. This approach can save you time and reduce the number of API calls when working at the season or competition level.

Replace `{season_id}` with the ID of your season. The response is shortened to two teams with two players each:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/{season_id}/competitor_players.json
x-api-key: YOUR_API_KEY
```
```json Seasonal Competitor Players (json)
{
  "generated_at": "2025-07-25T08:57:02+00:00",
  "season_competitor_players": [
    {
      "id": "sr:competitor:2502",
      "name": "DC United",
      "short_name": "DC United",
      "abbreviation": "DC",
      "players": [
        {
          "id": "sr:player:45970",
          "name": "Benteke, Christian",
          "type": "forward",
          "date_of_birth": "1990-12-03",
          "nationality": "Belgium",
          "country_code": "BEL",
          "height": 190,
          "weight": 83,
          "jersey_number": 20,
          "preferred_foot": "right",
          "place_of_birth": "Kinshasa"
        },
        {
          "id": "sr:player:772907",
          "name": "Rowles, Kye",
          "type": "defender",
          "date_of_birth": "1998-06-24",
          "nationality": "Australia",
          "country_code": "AUS",
          "height": 185,
          "weight": 76,
          "jersey_number": 15,
          "preferred_foot": "left"
        }
      ]
    },
    {
      "id": "sr:competitor:2504",
      "name": "Columbus Crew",
      "short_name": "Columbus",
      "abbreviation": "CLB",
      "players": [
        {
          "id": "sr:player:135777",
          "name": "Camacho, Rudy",
          "type": "defender",
          "date_of_birth": "1991-03-05",
          "nationality": "France",
          "country_code": "FRA",
          "height": 185,
          "weight": 79,
          "jersey_number": 4,
          "preferred_foot": "right"
        },
        {
          "id": "sr:player:149026",
          "name": "Nagbe, Darlington",
          "type": "midfielder",
          "date_of_birth": "1990-07-19",
          "nationality": "United states",
          "country_code": "USA",
          "height": 179,
          "weight": 75,
          "jersey_number": 6,
          "preferred_foot": "right"
        }
      ]
    }
  ]
}
```
```xml Seasonal Competitor Players (xml)
<?xml version="1.0" ?>
<season_competitor_players xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-25T09:29:47+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_competitor_players.xsd">
  <competitor id="sr:competitor:2502" name="DC United" short_name="DC United" abbreviation="DC">
    <players>
      <player id="sr:player:45970" name="Benteke, Christian" type="forward" date_of_birth="1990-12-03" nationality="Belgium" country_code="BEL" height="190" weight="83" jersey_number="20" preferred_foot="right" place_of_birth="Kinshasa"/>
      <player id="sr:player:772907" name="Rowles, Kye" type="defender" date_of_birth="1998-06-24" nationality="Australia" country_code="AUS" height="185" weight="76" jersey_number="15" preferred_foot="left"/>
      <!-- 24 player elements omitted for brevity -->
    </players>
  </competitor>
  <competitor id="sr:competitor:2504" name="Columbus Crew" short_name="Columbus" abbreviation="CLB">
    <players>
      <player id="sr:player:135777" name="Camacho, Rudy" type="defender" date_of_birth="1991-03-05" nationality="France" country_code="FRA" height="185" weight="79" jersey_number="4" preferred_foot="right"/>
      <player id="sr:player:149026" name="Nagbe, Darlington" type="midfielder" date_of_birth="1990-07-19" nationality="United states" country_code="USA" height="179" weight="75" jersey_number="6" preferred_foot="right"/>
      <!-- 27 player elements omitted for brevity -->
    </players>
  </competitor>
  <!-- remaining competitor elements omitted for brevity -->
</season_competitor_players>
```

<br />

  ### Enhance Visuals with the Images API

  Use the Images API to integrate team logos, player headshots, and action images into your match experience.

<br />

### 3. Retrieve Match Lineups

Match lineup data records all team formations and player participation, including starting lineups and bench assignments. This data is valuable for tracking player availability, tactical adjustments, and team strategy throughout the match.

You can use the Sport Event Lineups feed to track lineup and formation data throughout a match.

<TutorialTile backgroundColor="#f4b401" emoji="⚽" id="6878f1ffc97b9f76647c57f2" link="https://developer.sportradar.com/v4/recipes/accessing-lineup-changes" slug="accessing-lineup-changes" title="TAccessing Lineup Changes" />

Each team in the `lineups` block lists its `players` and its `formation`. The response is shortened to three Inter Miami CF players and one Nashville SC player, with the lineup confirmation and the match status:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/sr:sport_event:56690877/lineups.json
x-api-key: YOUR_API_KEY
```
```json Sport Event Lineups (json)
{
  "generated_at": "2025-07-17T12:51:58+00:00",
  "sport_event": {
    "id": "sr:sport_event:56690877",
    "start_time": "2025-07-12T23:45:00+00:00",
    "start_time_confirmed": true,
    "sport_event_conditions": {
      "lineups": {
        "confirmed": true
      }
    }
  },
  "sport_event_status": {
    "status": "closed",
    "match_status": "ended",
    "home_score": 2,
    "away_score": 1,
    "winner_id": "sr:competitor:659691"
  },
  "lineups": {
    "competitors": [
      {
        "id": "sr:competitor:659691",
        "name": "Inter Miami CF",
        "country": "USA",
        "country_code": "USA",
        "abbreviation": "MIA",
        "qualifier": "home",
        "gender": "male",
        "players": [
          {
            "id": "sr:player:2750869",
            "name": "Afonso, Leo",
            "type": "forward",
            "date_of_birth": "2001-07-13",
            "nationality": "Brazil",
            "country_code": "BRA",
            "height": 180,
            "weight": 77,
            "jersey_number": 22,
            "preferred_foot": "right"
          },
          {
            "id": "sr:player:2343043",
            "name": "Rodriguez, Baltasar",
            "type": "midfielder",
            "date_of_birth": "2003-07-09",
            "nationality": "Argentina",
            "country_code": "ARG",
            "height": 173,
            "weight": 63,
            "jersey_number": 11,
            "played": true
          },
          {
            "id": "sr:player:16943",
            "name": "Suarez, Luis",
            "type": "forward",
            "date_of_birth": "1987-01-24",
            "nationality": "Uruguay",
            "country_code": "URY",
            "height": 182,
            "weight": 86,
            "jersey_number": 9,
            "preferred_foot": "right",
            "place_of_birth": "Salto",
            "starter": true,
            "played": true,
            "order": 11,
            "position": "striker"
          }
        ],
        "formation": {
          "type": "4-4-2"
        }
      },
      {
        "id": "sr:competitor:668063",
        "name": "Nashville SC",
        "country": "USA",
        "country_code": "USA",
        "abbreviation": "NSH",
        "qualifier": "away",
        "gender": "male",
        "players": [
          {
            "id": "sr:player:150047",
            "name": "Willis, Joe",
            "type": "goalkeeper",
            "date_of_birth": "1988-08-10",
            "nationality": "United states",
            "country_code": "USA",
            "height": 193,
            "weight": 86,
            "jersey_number": 1,
            "preferred_foot": "left",
            "starter": true,
            "played": true,
            "order": 1,
            "position": "goalkeeper"
          }
        ],
        "formation": {
          "type": "4-3-3"
        }
      }
    ]
  }
}
```
```xml Sport Event Lineups (xml)
<?xml version="1.0" ?>
<sport_event_lineups xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-17T12:55:28+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/sport_event_lineups.xsd">
  <sport_event id="sr:sport_event:56690877" start_time="2025-07-12T23:45:00+00:00" start_time_confirmed="true">
    <!-- sport_event_context, coverage, competitors, venue and channels omitted for brevity -->
    <sport_event_conditions>
      <!-- referees, attendance, weather and ground omitted for brevity -->
      <lineups confirmed="true"/>
    </sport_event_conditions>
  </sport_event>
  <sport_event_status status="closed" match_status="ended" home_score="2" away_score="1" winner_id="sr:competitor:659691">
    <!-- period_scores, ball_locations and match_situation omitted for brevity -->
  </sport_event_status>
  <lineups>
    <competitors>
      <competitor id="sr:competitor:659691" name="Inter Miami CF" country="USA" country_code="USA" abbreviation="MIA" qualifier="home" gender="male">
        <players>
          <!-- 7 player elements omitted for brevity -->
          <player id="sr:player:2750869" name="Afonso, Leo" type="forward" date_of_birth="2001-07-13" nationality="Brazil" country_code="BRA" height="180" weight="77" jersey_number="22" preferred_foot="right"/>
          <player id="sr:player:2343043" name="Rodriguez, Baltasar" type="midfielder" date_of_birth="2003-07-09" nationality="Argentina" country_code="ARG" height="173" weight="63" jersey_number="11" played="true"/>
          <player id="sr:player:16943" name="Suarez, Luis" type="forward" date_of_birth="1987-01-24" nationality="Uruguay" country_code="URY" height="182" weight="86" jersey_number="9" preferred_foot="right" place_of_birth="Salto" starter="true" played="true" order="11" position="striker"/>
          <!-- 10 player elements omitted for brevity -->
        </players>
        <!-- jersey and manager omitted for brevity -->
        <formation type="4-4-2"/>
      </competitor>
      <competitor id="sr:competitor:668063" name="Nashville SC" country="USA" country_code="USA" abbreviation="NSH" qualifier="away" gender="male">
        <players>
          <!-- 19 player elements omitted for brevity -->
          <player id="sr:player:150047" name="Willis, Joe" type="goalkeeper" date_of_birth="1988-08-10" nationality="United states" country_code="USA" height="193" weight="86" jersey_number="1" preferred_foot="left" starter="true" played="true" order="1" position="goalkeeper"/>
        </players>
        <!-- jersey and manager omitted for brevity -->
        <formation type="4-3-3"/>
      </competitor>
    </competitors>
  </lineups>
</sport_event_lineups>
```

In the sample, a starting player carries `starter`, `order`, and `position`. The other two Inter Miami CF players are listed without `starter`, and one of them carries `played`.

<br />

### 4. Retrieve Season Lineups

Season Lineups are match lineups and substitutions for the entire season. You can use the Season Lineups feed to access this data.

The Season Lineups endpoint gives you access to confirmed lineups for every match in a given season, grouped by fixture. This is especially helpful when you want to power match previews and player comparison tools across all games. You can access complete lineup details including starters, jersey numbers, player positions, and formation types, plus contextual data like match time, venue, and referee assignments. This endpoint is ideal for platforms that support season-long coverage, fan engagement features, or pre-match content automation.

Each entry in the `lineups` array is one fixture. The response is shortened to the first fixture, with its season, venue, main referee, and one starting player per team:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:127179/lineups.json
x-api-key: YOUR_API_KEY
```
```json Season Lineups (json)
{
  "generated_at": "2025-07-25T10:00:31+00:00",
  "lineups": [
    {
      "sport_event": {
        "id": "sr:sport_event:56690251",
        "start_time": "2025-02-22T21:45:00+00:00",
        "start_time_confirmed": true,
        "sport_event_context": {
          "season": {
            "id": "sr:season:127179",
            "name": "MLS 2025",
            "start_date": "2025-02-22",
            "end_date": "2025-12-08",
            "year": "2025",
            "competition_id": "sr:competition:242"
          }
        },
        "venue": {
          "id": "sr:venue:27209",
          "name": "BMO Stadium",
          "capacity": 22000,
          "city_name": "Los Angeles, CA",
          "country_name": "USA",
          "map_coordinates": "34.012741, -118.284099",
          "country_code": "USA",
          "timezone": "America/Los_Angeles"
        },
        "sport_event_conditions": {
          "referees": [
            {
              "id": "sr:referee:1560328",
              "name": "Gonzales Jr, Guido",
              "nationality": "USA",
              "country_code": "USA",
              "type": "main_referee"
            }
          ],
          "lineups": {
            "confirmed": true
          }
        }
      },
      "lineups": {
        "competitors": [
          {
            "id": "sr:competitor:402227",
            "name": "Los Angeles FC",
            "country": "USA",
            "country_code": "USA",
            "abbreviation": "LAN",
            "qualifier": "home",
            "gender": "male",
            "players": [
              {
                "id": "sr:player:9048",
                "name": "Lloris, Hugo",
                "type": "goalkeeper",
                "date_of_birth": "1986-12-26",
                "nationality": "France",
                "country_code": "FRA",
                "height": 188,
                "weight": 82,
                "jersey_number": 1,
                "preferred_foot": "left",
                "place_of_birth": "Nizza",
                "starter": true,
                "played": true,
                "order": 1,
                "position": "goalkeeper"
              }
            ],
            "formation": {
              "type": "4-3-3"
            }
          },
          {
            "id": "sr:competitor:41618",
            "name": "Minnesota United FC",
            "country": "USA",
            "country_code": "USA",
            "abbreviation": "MIN",
            "qualifier": "away",
            "gender": "male",
            "players": [
              {
                "id": "sr:player:1709729",
                "name": "St. Clair, Dayne",
                "type": "goalkeeper",
                "date_of_birth": "1997-05-09",
                "nationality": "Canada",
                "country_code": "CAN",
                "height": 191,
                "weight": 75,
                "jersey_number": 97,
                "preferred_foot": "left",
                "starter": true,
                "played": true,
                "order": 1,
                "position": "goalkeeper"
              }
            ],
            "formation": {
              "type": "3-1-4-2"
            }
          }
        ]
      }
    }
  ]
}
```
```xml Season Lineups (xml)
<?xml version="1.0" ?>
<season_lineups xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-25T10:16:15+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_lineups.xsd">
  <lineup>
    <sport_event id="sr:sport_event:56690251" start_time="2025-02-22T21:45:00+00:00" start_time_confirmed="true">
      <sport_event_context>
        <!-- sport, category and competition omitted for brevity -->
        <season id="sr:season:127179" name="MLS 2025" start_date="2025-02-22" end_date="2025-12-08" year="2025" competition_id="sr:competition:242"/>
        <!-- stage, round and groups omitted for brevity -->
      </sport_event_context>
      <!-- coverage and competitors omitted for brevity -->
      <venue id="sr:venue:27209" name="BMO Stadium" capacity="22000" city_name="Los Angeles, CA" country_name="USA" map_coordinates="34.012741, -118.284099" country_code="USA" timezone="America/Los_Angeles"/>
      <!-- channels omitted for brevity -->
      <sport_event_conditions>
        <referees>
          <referee id="sr:referee:1560328" name="Gonzales Jr, Guido" nationality="USA" country_code="USA" type="main_referee"/>
          <!-- 4 referee elements omitted for brevity -->
        </referees>
        <!-- attendance, weather and ground omitted for brevity -->
        <lineups confirmed="true"/>
      </sport_event_conditions>
    </sport_event>
    <!-- sport_event_status omitted for brevity -->
    <lineups>
      <competitors>
        <competitor id="sr:competitor:402227" name="Los Angeles FC" country="USA" country_code="USA" abbreviation="LAN" qualifier="home" gender="male">
          <players>
            <!-- 9 player elements omitted for brevity -->
            <player id="sr:player:9048" name="Lloris, Hugo" type="goalkeeper" date_of_birth="1986-12-26" nationality="France" country_code="FRA" height="188" weight="82" jersey_number="1" preferred_foot="left" place_of_birth="Nizza" starter="true" played="true" order="1" position="goalkeeper"/>
            <!-- 10 player elements omitted for brevity -->
          </players>
          <!-- jersey and manager omitted for brevity -->
          <formation type="4-3-3"/>
        </competitor>
        <competitor id="sr:competitor:41618" name="Minnesota United FC" country="USA" country_code="USA" abbreviation="MIN" qualifier="away" gender="male">
          <players>
            <!-- 9 player elements omitted for brevity -->
            <player id="sr:player:1709729" name="St. Clair, Dayne" type="goalkeeper" date_of_birth="1997-05-09" nationality="Canada" country_code="CAN" height="191" weight="75" jersey_number="97" preferred_foot="left" starter="true" played="true" order="1" position="goalkeeper"/>
            <!-- 10 player elements omitted for brevity -->
          </players>
          <!-- jersey and manager
... (example cut here; 3 KB in the source page)
```

<br />

### 5. Track Transfers

The Season Transfers endpoint is generated from player profile roles. It lists all player movements for a given season, including permanent transfers and loans. Each record includes the `transfer_date`, player details, and the source and destination teams. This data helps track roster changes, power transfer feeds, and maintain up-to-date team compositions.

Transfers may also include youth players newly added to a squad. If no previous club is found within 10 days, the player is considered a free agent and no `from_competitor` is shown. The `transfer_date` is sourced from multiple providers and may vary in accuracy.

**Update Frequency:** Transfers are typically available within 24 hours of official publication. For active seasons, poll the endpoint hourly or less frequently based on your needs.

The response is shortened to three records. The first has no `from_competitor`. The second has `role_type` `player`. The third is a loan from Aston Villa to Crystal Palace, with `role_type` `on_loan`:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/transfers.json
x-api-key: YOUR_API_KEY
```
```json Season Transfers (json)
{
  "generated_at": "2026-12-06T12:25:37+00:00",
  "transfers": [
    {
      "transfer_date": "2026-02-01",
      "role_type": "player",
      "to_competitor": "sr:competitor:42",
      "player": {
        "id": "sr:player:2740907",
        "name": "O'Neill, Ceadach Liam",
        "type": "forward",
        "date_of_birth": "2008-04-10",
        "nationality": "Northern ireland",
        "country_code": "NIR",
        "height": 180,
        "weight": 70,
        "jersey_number": 76,
        "preferred_foot": "right"
      },
      "competitors": [
        {
          "id": "sr:competitor:42",
          "name": "Arsenal FC",
          "country": "England",
          "country_code": "ENG",
          "abbreviation": "ARS",
          "gender": "male"
        }
      ]
    },
    {
      "transfer_date": "2026-01-30",
      "role_type": "player",
      "from_competitor": "sr:competitor:17",
      "to_competitor": "sr:competitor:43",
      "player": {
        "id": "sr:player:1956474",
        "name": "Bobb, Oscar",
        "type": "midfielder",
        "date_of_birth": "2003-07-12",
        "nationality": "Norway",
        "country_code": "NOR",
        "height": 177,
        "weight": 70,
        "jersey_number": 22,
        "preferred_foot": "left",
        "place_of_birth": "Oslo"
      },
      "competitors": [
        {
          "id": "sr:competitor:17",
          "name": "Manchester City",
          "country": "England",
          "country_code": "ENG",
          "abbreviation": "MCI",
          "gender": "male"
        },
        {
          "id": "sr:competitor:43",
          "name": "Fulham FC",
          "country": "England",
          "country_code": "ENG",
          "abbreviation": "FUL",
          "gender": "male"
        }
      ]
    },
    {
      "transfer_date": "2026-01-30",
      "role_type": "on_loan",
      "from_competitor": "sr:competitor:40",
      "to_competitor": "sr:competitor:7",
      "player": {
        "id": "sr:player:1428491",
        "name": "Guessand, Evann",
        "type": "forward",
        "date_of_birth": "2001-07-01",
        "nationality": "Cote d ivoire",
        "country_code": "CIV",
        "height": 188,
        "weight": 79,
        "jersey_number": 22,
        "preferred_foot": "right",
        "place_of_birth": "Ajaccio"
      },
      "competitors": [
        {
          "id": "sr:competitor:40",
          "name": "Aston Villa",
          "country": "England",
          "country_code": "ENG",
          "abbreviation": "AVL",
          "gender": "male"
        },
        {
          "id": "sr:competitor:7",
          "name": "Crystal Palace",
          "country": "England",
          "country_code": "ENG",
          "abbreviation": "CRY",
          "gender": "male"
        }
      ]
    }
  ]
}
```
```xml Season Transfers (xml)
<?xml version="1.0" ?>
<season_transfers xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:25:39+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_transfers.xsd">
  <!-- 33 transfer elements omitted for brevity -->
  <transfer transfer_date="2026-02-01" role_type="player" to_competitor="sr:competitor:42">
    <player id="sr:player:2740907" name="O'Neill, Ceadach Liam" type="forward" date_of_birth="2008-04-10" nationality="Northern ireland" country_code="NIR" height="180" weight="70" jersey_number="76" preferred_foot="right"/>
    <competitors>
      <competitor id="sr:competitor:42" name="Arsenal FC" country="England" country_code="ENG" abbreviation="ARS" gender="male"/>
    </competitors>
  </transfer>
  <!-- 3 transfer elements omitted for brevity -->
  <transfer transfer_date="2026-01-30" role_type="player" from_competitor="sr:competitor:17" to_competitor="sr:competitor:43">
    <player id="sr:player:1956474" name="Bobb, Oscar" type="midfielder" date_of_birth="2003-07-12" nationality="Norway" country_code="NOR" height="177" weight="70" jersey_number="22" preferred_foot="left" place_of_birth="Oslo"/>
    <competitors>
      <competitor id="sr:competitor:17" name="Manchester City" country="England" country_code="ENG" abbreviation="MCI" gender="male"/>
      <competitor id="sr:competitor:43" name="Fulham FC" country="England" country_code="ENG" abbreviation="FUL" gender="male"/>
    </competitors>
  </transfer>
  <transfer transfer_date="2026-01-30" role_type="on_loan" from_competitor="sr:competitor:40" to_competitor="sr:competitor:7">
    <player id="sr:player:1428491" name="Guessand, Evann" type="forward" date_of_birth="2001-07-01" nationality="Cote d ivoire" country_code="CIV" height="188" weight="79" jersey_number="22" preferred_foot="right" place_of_birth="Ajaccio"/>
    <competitors>
      <competitor id="sr:competitor:40" name="Aston Villa" country="England" country_code="ENG" abbreviation="AVL" gender="male"/>
      <competitor id="sr:competitor:7" name="Crystal Palace" country="England" country_code="ENG" abbreviation="CRY" gender="male"/>
    </competitors>
  </transfer>
  <!-- 292 transfer elements omitted for brevity -->
</season_transfers>
```

<br />

### 6. Identify Players on Loan

Players on loan to other teams also appear in the **Competitor Profile** and **Seasonal Competitor Players** endpoints for their teams. They are identified using the following attributes:

* `on_loan`: Boolean value signifying a player is on loan to this team (parent `competitor`) when `true`
* `loaned_to_competitor_id`: The unique ID of the competitor (team) the player is currently loaned to (for example, `sr:competitor:7`)

The loan from step 5 shows both attributes. In the Competitor Profile of Aston Villa (`sr:competitor:40`), the player carries `loaned_to_competitor_id`. The response is shortened to that player:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitors/sr:competitor:40/profile.json
x-api-key: YOUR_API_KEY
```
```json Competitor Profile, Loaned Player (json)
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
  "players": [
    {
      "id": "sr:player:1428491",
      "name": "Guessand, Evann",
      "type": "forward",
      "date_of_birth": "2001-07-01",
      "nationality": "Cote d ivoire",
      "country_code": "CIV",
      "height": 188,
      "weight": 79,
      "jersey_number": 29,
      "preferred_foot": "right",
      "place_of_birth": "Ajaccio",
      "country_of_birth": "France",
      "gender": "male",
      "loaned_to_competitor_id": "sr:competitor:7"
    }
  ]
}
```

In Seasonal Competitor Players, Crystal Palace (`sr:competitor:7`) lists the same player with `on_loan`. The response is shortened to that team and player:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/competitor_players.xml
x-api-key: YOUR_API_KEY
```
```xml Seasonal Competitor Players, Player on Loan (xml)
<?xml version="1.0" ?>
<season_competitor_players xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:24:28+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_competitor_players.xsd">
  <!-- 2 competitor elements omitted for brevity -->
  <competitor id="sr:competitor:7" name="Crystal Palace" short_name="Crystal Palace" abbreviation="CRY">
    <players>
      <!-- 17 player elements omitted for brevity -->
      <player id="sr:player:1428491" name="Guessand, Evann" type="forward" date_of_birth="2001-07-01" nationality="Cote d ivoire" country_code="CIV" height="188" weight="79" jersey_number="29" preferred_foot="right" place_of_birth="Ajaccio" on_loan="true"/>
      <!-- 23 player elements omitted for brevity -->
    </players>
  </competitor>
  <!-- 17 competitor elements omitted for brevity -->
</season_competitor_players>
```

<br />

### 7. Track Missing Players and Injuries

The Season Missing Players endpoint provides a list of injured and/or missing players for a given season. These are players who are unavailable during the season due to injury, suspension, or other reasons.

For the full list of possible reasons for a player to display in the Season Missing Players endpoint, see this FAQ.

For each affected player, you receive their name, the reason for absence, start date, and current status (for example, `missing` or `doubtful`). This is especially useful for powering match previews, keeping fantasy users informed, or dynamically adjusting lineups in predictive models. Integrating this data helps keep your platform in sync with current player availability.

The response is shortened to the first two teams. Their players show the reasons `injured`, `other`, and `suspended`:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/missing_players.json
x-api-key: YOUR_API_KEY
```
```json Season Missing Players (json)
{
  "generated_at": "2026-12-06T12:24:39+00:00",
  "competitors": [
    {
      "id": "sr:competitor:7",
      "name": "Crystal Palace",
      "abbreviation": "CRY",
      "players": [
        {
          "id": "sr:player:1011939",
          "name": "Sarr, Ismaila",
          "start_date": "2026-11-27T23:56:17+00:00",
          "reason": "injured",
          "status": "missing"
        },
        {
          "id": "sr:player:2070773",
          "name": "Riad, Chadi",
          "start_date": "2026-12-04T09:39:42+00:00",
          "reason": "injured",
          "status": "missing"
        }
      ]
    },
    {
      "id": "sr:competitor:14",
      "name": "Nottingham Forest",
      "abbreviation": "NFO",
      "players": [
        {
          "id": "sr:player:1103661",
          "name": "Dominguez, Nicolas",
          "start_date": "2026-11-20T00:58:11+00:00",
          "reason": "other",
          "status": "missing"
        },
        {
          "id": "sr:player:1886706",
          "name": "Delap, Liam",
          "start_date": "2026-12-04T09:53:09+00:00",
          "reason": "suspended",
          "status": "missing"
        }
      ]
    }
  ]
}
```
```xml Season Missing Players (xml)
<?xml version="1.0" ?>
<season_missing_players xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:24:41+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_missing_players.xsd">
  <competitors>
    <competitor id="sr:competitor:7" name="Crystal Palace" abbreviation="CRY">
      <players>
        <player id="sr:player:1011939" name="Sarr, Ismaila" start_date="2026-11-27T23:56:17+00:00" reason="injured" status="missing"/>
        <player id="sr:player:2070773" name="Riad, Chadi" start_date="2026-12-04T09:39:42+00:00" reason="injured" status="missing"/>
      </players>
    </competitor>
    <competitor id="sr:competitor:14" name="Nottingham Forest" abbreviation="NFO">
      <players>
        <player id="sr:player:1103661" name="Dominguez, Nicolas" start_date="2026-11-20T00:58:11+00:00" reason="other" status="missing"/>
        <player id="sr:player:1886706" name="Delap, Liam" start_date="2026-12-04T09:53:09+00:00" reason="suspended" status="missing"/>
      </players>
    </competitor>
    <!-- 14 competitor elements omitted for brevity -->
  </competitors>
</season_missing_players>
```

<br />

  ### Estimated Return Dates: Soccer Extended only

  The Soccer Extended version of this endpoint also returns an optional `estimated_return_date` for missing players. It is an ISO 8601 value representing a date only. The time component is always `00:00:00 UTC`.

  Coverage is focused on top leagues and the date is an estimate that may change, so check whether the attribute is present rather than assuming it. A season with `missing_players="true"` coverage does not guarantee it.

<br />

***

## Common Use Cases

Typical builds on this workflow include:

* **Roster tables**: Visualize roster data pulled from the Competitor Profile endpoint. Each player row can reflect fields like `name`, `jersey_number`, `type` (position), `date_of_birth` (used to calculate age), `height`, `weight`, and `preferred_foot`. You can also display the `manager` name above the roster to highlight coaching staff. Use this structure to present the API data in a clean, sortable table for end users.
* **Formation views**: Use the Sport Event Lineups endpoint to display starting formations, player positions, and roles. The data supports visualizing tactical setups and jersey numbers in a structured formation layout. To add player stats such as goals or cards, use the player statistics in Sport Event Summary.
* **Unavailable player lists**: Use the Season Missing Players endpoint to create a clear, user-friendly view of unavailable players. Each row can present the player's name, the reason, and the status from the API response. Nationality and position are available per player in the roster feeds (step 2). You could further enhance the view by filtering by `reason` (for example, `injured` vs. `suspended`).

<br />

***

## Best Practices

* Validate coverage and season availability with Season Info before you request rosters, lineups, transfers, or missing players.
* Use **Seasonal Competitor Players** when you need rosters for every team in a season. It reduces the number of API calls compared with querying each team individually.
* For active seasons, poll **Season Transfers** hourly or less frequently, based on your needs.
* Treat `from_competitor` as optional on transfer records, and allow for a `transfer_date` that may vary in accuracy.
* Check whether `estimated_return_date` is present rather than assuming it.
* Refer to the Data Points table of each endpoint for the full range of values you may encounter.
* Follow the timing for each feed on the [Update Frequencies](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies) page.
