---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-seasonal-stats
archived_url: https://web.archive.org/web/20261126031447/https://developer.sportradar.com/soccer/docs/soccer-ig-seasonal-stats
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.257Z
---
# Seasonal Statistics

This integration scenario explains how to retrieve **seasonal statistics** using the Sportradar Soccer v4 API and the Soccer Extended v4 API. Seasonal statistics offer a cumulative view of team and player performance over a full season. Use this data to power leaderboards, comparisons, and performance tracking across your platform.

This scenario is commonly used to:

* Build team and player season statistics pages
* Power leaderboards and top scorers tables
* Compare team and player performance across a season
* Add advanced metrics for in-depth analysis, tactical breakdowns, and scouting
* Track over/under goal trends for predictive models and betting logic

<br />

***

## Overview

Seasonal statistics come from three feeds: team and player statistics for one team, ranked leaders for a season, and over/under goal counts for every team in a season. Soccer Extended adds a richer set of team and player statistics and an enhanced leaders feed.

<br />

  ### Data Availability and Timing

  As a general rule, the Soccer API provides data for the current season and the two preceding seasons of each competition. However, coverage may extend as far back as 2007, depending on the competition and its data depth.

  Seasonal Statistics are updated in realtime for Tier 1 competitions and seasons. For more information on when data is updated, visit the [**Update Frequencies**](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies) page.

<br />

> 👍 Understand Every Data Point
>
> To view all possible data fields returned by an endpoint, including definitions, refer to the Data Points table for that specific endpoint. For example, see the data points for the **Seasonal Competitor Statistics** endpoint. These tables are especially helpful for understanding the full range of values you may encounter and for planning your integration accordingly.
>
> For a complete view of all data fields available across the API, visit the Statistics Summary page for your chosen API. See statistics summaries for:
>
> * **Soccer**
> * **Soccer Extended**

<br />

***

## Relevant Feeds

The following feeds support season statistics pages, leaderboards, and over/under views.

| Feed                                                                                                                                                                                                 | Purpose                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Seasons                                                                                                                   | View all available seasons and retrieve the `season_id` the other feeds take                                         |
| Season Info                                                                                                       | Confirm what data is available for a season, including its seasonal statistics coverage                              |
| Seasonal Competitor Statistics                                              | Season-level statistics for a single competitor (team), along with performance metrics for each player on the roster |
| Seasonal Competitor Statistics (Soccer Extended) | The extended version of the feed, with significantly richer data for both teams and players                          |
| Season Leaders                                                                                              | Ranked lists of the top-performing players across key statistics for a season                                        |
| Season Leaders (Soccer Extended)                                                 | The enhanced version of Season Leaders, for a deeper look at top performers                                          |
| Season Over/Under Statistics                                                     | Over and under counts per goal line for all teams in a given season                                                  |

<br />

***

## High-Level Workflow

  
    Seasonal Statistics Workflow
    Confirm the season, then pull statistics, leaders, and over/under counts
  
  
    
      Season context
      Seasons
      Season Info
      season_id and seasonal statistics coverage
    
    
      Team and players
      Seasonal Competitor Statistics
      one team per call: team statistics and every player
    
    
      More depth
      Soccer Extended
      crosses, long passes, defensive actions, dribbles
    
    
      Leaders
      Season Leaders
      ranked players per statistic; ties share a rank
    
    
      Over/under
      Season Over/Under Statistics
      goal lines 0.5 to 5.5 for every team
    
  
  Seasonal Statistics are updated in realtime for Tier 1 competitions and seasons; the Update Frequencies page lists every feed.

<br />

***

## Integration Steps

<br />

### 1. Establish Season Context

Each feed in this scenario is requested for a season, so start by confirming which seasons are available and what data each one carries.

Understanding which seasons are available—and what [level of data coverage is provided](https://developer.sportradar.com/soccer/docs/soccer-ig-data-availability-coverage)—is essential for making reliable and accurate API calls.

* Use the [Seasons](https://developer.sportradar.com/soccer/reference/soccer-seasons) feed to view all available seasons for each competition in the API.
* Reference the [Coverage Matrix](https://coverage-matrix.sportradar.com/) to determine the depth of coverage by competition tier (Tier 1–9).
* Use the [Season Info](https://developer.sportradar.com/soccer/reference/soccer-season-info) feed to confirm what data is available for a given season of the target competition (e.g., player transfers, team squads, stats levels).

Validating coverage and season availability early can help prevent errors and streamline your data integration process.

<br />

The Seasons feed lists the `season_id` of every available season. The Season Info feed then confirms what a season carries. For this scenario, read `season_team_statistics`, `season_player_statistics`, and `season_stats_leaders` in the `competition_properties` of its coverage.

The example below is the Premier League 25/26 season (`sr:season:130281`). It shows the competition-level coverage properties and the season details:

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
    }
  },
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
  }
}
```
```xml Season Info (xml)
<?xml version="1.0" encoding="UTF-8"?>
<season_info xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:23:59+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_info.xsd">
  <coverage type="competition">
    <competition_properties brackets="false" missing_players="true" player_transfer_history="true" schedules="true" season_player_statistics="true" season_stats_leaders="true" season_team_statistics="true" standings="live" team_squads="true" is_friendly="false"/>
    <!-- sport_event_properties omitted for brevity -->
  </coverage>
  <season id="sr:season:130281" name="Premier League 25/26" start_date="2025-08-15" end_date="2026-05-24" year="25/26" competition_id="sr:competition:17">
    <sport id="sr:sport:1" name="Soccer"/>
    <category id="sr:category:1" name="England" country_code="ENG"/>
    <competition id="sr:competition:17" name="Premier League" gender="men" alternative_name="English Premier League"/>
  </season>
  <!-- stages omitted for brevity -->
</season_info>
```

<br />

### 2. Retrieve Team and Player Statistics

You can access team and player seasonal statistics using the Seasonal Competitor Statistics feed. This feed provides season-level statistics for a single competitor (team), along with performance metrics for each player on the roster. Request it with the `season_id` and the team's `competitor_id`.

The example below is DC United (`sr:competitor:2502`) in the MLS 2025 season (`sr:season:127179`). It shows the team's statistics and the first two of its 27 players:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:127179/competitors/sr:competitor:2502/statistics.json
x-api-key: YOUR_API_KEY
```
```json Seasonal Competitor Statistics (json)
{
  "generated_at": "2025-07-25T16:55:48+00:00",
  "season": {
    "id": "sr:season:127179",
    "name": "MLS 2025",
    "start_date": "2025-02-22",
    "end_date": "2025-12-08",
    "year": "2025",
    "competition_id": "sr:competition:242",
    "sport": {
      "id": "sr:sport:1",
      "name": "Soccer"
    }
  },
  "competitor": {
    "id": "sr:competitor:2502",
    "name": "DC United",
    "country": "USA",
    "country_code": "USA",
    "abbreviation": "DC",
    "gender": "male",
    "statistics": {
      "average_ball_possession": 46.54,
      "cards_given": 62,
      "corner_kicks": 110,
      "free_kicks": 262,
      "goals_by_foot": 14,
      "goals_by_head": 6,
      "goals_conceded": 45,
      "goals_conceded_first_half": 23,
      "goals_conceded_second_half": 22,
      "goals_scored": 20,
      "goals_scored_first_half": 11,
      "goals_scored_second_half": 9,
      "matches_played": 24,
      "offsides": 28,
      "penalties_missed": 1,
      "red_cards": 0,
      "shots_blocked": 42,
      "shots_off_target": 82,
      "shots_on_bar": 4,
      "shots_on_post": 3,
      "shots_on_target": 82,
      "shots_total": 206,
      "yellow_cards": 61,
      "yellow_red_cards": 1
    },
    "players": [
      {
        "id": "sr:player:45970",
        "name": "Benteke, Christian",
        "statistics": {
          "assists": 0,
          "cards_given": 3,
          "goals_by_head": 3,
          "goals_by_penalty": 1,
          "goals_conceded": 74,
          "goals_scored": 7,
          "matches_played": 16,
          "offsides": 8,
          "own_goals": 0,
          "penalties_missed": 1,
          "red_cards": 0,
          "shots_blocked": 4,
          "shots_off_target": 16,
          "shots_on_target": 25,
          "substituted_in": 2,
          "substituted_out": 6,
          "yellow_cards": 3,
          "yellow_red_cards": 0
        }
      },
      {
        "id": "sr:player:772907",
        "name": "Rowles, Kye",
        "statistics": {
          "assists": 0,
          "cards_given": 7,
          "goals_by_head": 0,
          "goals_by_penalty": 0,
          "goals_conceded": 110,
          "goals_scored": 0,
          "matches_played": 21,
          "own_goals": 0,
          "penalties_missed": 0,
          "red_cards": 0,
          "shots_off_target": 1,
          "substituted_in": 1,
          "substituted_out": 0,
          "yellow_cards": 7,
          "yellow_red_cards": 0
        }
      }
    ]
  }
}
```
```xml Seasonal Competitor Statistics (xml)
<?xml version="1.0" encoding="UTF-8"?>
<season_competitor_statistics xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-25T17:45:42+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_competitor_statistics.xsd">
  <season id="sr:season:127179" name="MLS 2025" start_date="2025-02-22" end_date="2025-12-08" year="2025" competition_id="sr:competition:242">
    <sport id="sr:sport:1" name="Soccer"/>
  </season>
  <competitor id="sr:competitor:2502" name="DC United" country="USA" country_code="USA" abbreviation="DC" gender="male">
    <statistics average_ball_possession="46.54" cards_given="62" corner_kicks="110" free_kicks="262" goals_by_foot="14" goals_by_head="6" goals_conceded="45" goals_conceded_first_half="23" goals_conceded_second_half="22" goals_scored="20" goals_scored_first_half="11" goals_scored_second_half="9" matches_played="24" offsides="28" penalties_missed="1" red_cards="0" shots_blocked="42" shots_off_target="82" shots_on_bar="4" shots_on_post="3" shots_on_target="82" shots_total="206" yellow_cards="61" yellow_red_cards="1"/>
    <players>
      <player id="sr:player:45970" name="Benteke, Christian">
        <statistics assists="0" cards_given="3" goals_by_head="3" goals_by_penalty="1" goals_conceded="74" goals_scored="7" matches_played="16" offsides="8" own_goals="0" penalties_missed="1" red_cards="0" shots_blocked="4" shots_off_target="16" shots_on_target="25" substituted_in="2" substituted_out="6" yellow_cards="3" yellow_red_cards="0"/>
      </player>
      <player id="sr:player:772907" name="Rowles, Kye">
        <statistics assists="0" cards_given="7" goals_by_head="0" goals_by_penalty="0" goals_conceded="110" goals_scored="0" matches_played="21" own_goals="0" penalties_missed="0" red_cards="0" shots_off_target="1" substituted_in="1" substituted_out="0" yellow_cards="7" yellow_red_cards="0"/>
      </player>
      <!-- 25 more players omitted for brevity -->
    </players>
  </competitor>
</season_competitor_statistics>
```

<br />

The response holds two levels of statistics:

* **Team-level data** (`competitor.statistics`) includes totals and averages such as goals scored, ball possession, shots, fouls, and disciplinary actions.
* **Player-level statistics** (the `statistics` of each entry in `competitor.players`) include appearances, goals, assists, substitutions, cards, shots, and more. They are ideal for season summaries, leaderboards, or performance insights.

The statistics in a player's entry vary by player. In this response the first player's entry includes `offsides`, `shots_blocked`, and `shots_on_target`, and the second player's entry has none of the three. Guard for absent fields when you read a player's statistics.

<br />

### 3. Add Depth with Soccer Extended

The extended version of the Seasonal Competitor Statistics endpoint delivers significantly richer data for both teams and players. It is part of the **Soccer Extended API**, so requests go to the `soccer-extended` base URL.

  ### Level-Up Seasonal Stats with Soccer Extended

  Get beyond the basics: use the **Soccer Extended API** to access a richer set of seasonal statistics, including advanced metrics like successful vs. unsuccessful crosses, dribbles completed, loss of possession, and more. Perfect for powering in-depth analysis, tactical breakdowns, and scouting insights.

<br />

The example below is the same team and season as step 2. It shows the team's statistics and the first of its 27 players, who is also the first player in step 2:

```http
GET https://api.sportradar.com/soccer-extended/trial/v4/en/seasons/sr:season:127179/competitors/sr:competitor:2502/statistics.json
x-api-key: YOUR_API_KEY
```
```json Seasonal Competitor Statistics, Soccer Extended (json)
{
  "generated_at": "2025-07-25T08:55:48+00:00",
  "season": {
    "id": "sr:season:127179",
    "name": "MLS 2025",
    "start_date": "2025-02-22",
    "end_date": "2025-12-08",
    "year": "2025",
    "competition_id": "sr:competition:242",
    "sport": {
      "id": "sr:sport:1",
      "name": "Soccer"
    }
  },
  "competitor": {
    "id": "sr:competitor:2502",
    "name": "DC United",
    "country": "USA",
    "country_code": "USA",
    "abbreviation": "DC",
    "gender": "male",
    "statistics": {
      "average_ball_possession": 46.54,
      "cards_given": 62,
      "chances_created": 180,
      "clearances": 884,
      "corner_kicks": 110,
      "crosses_successful": 124,
      "crosses_total": 462,
      "crosses_unsuccessful": 338,
      "defensive_blocks": 122,
      "diving_saves": 23,
      "dribbles": 64,
      "free_kicks": 262,
      "goals_by_foot": 14,
      "goals_by_head": 6,
      "goals_conceded": 45,
      "goals_conceded_first_half": 23,
      "goals_conceded_second_half": 22,
      "goals_scored": 20,
      "goals_scored_first_half": 11,
      "goals_scored_second_half": 9,
      "interceptions": 122,
      "long_passes_successful": 225,
      "long_passes_total": 822,
      "long_passes_unsuccessful": 597,
      "loss_of_possession": 505,
      "matches_played": 24,
      "offsides": 28,
      "passes_successful": 7498,
      "passes_total": 8514,
      "passes_unsuccessful": 1016,
      "penalties_missed": 1,
      "red_cards": 0,
      "shots_blocked": 42,
      "shots_off_target": 82,
      "shots_on_bar": 4,
      "shots_on_post": 3,
      "shots_on_target": 82,
      "shots_total": 206,
      "tackles_successful": 175,
      "tackles_total": 207,
      "tackles_unsuccessful": 32,
      "was_fouled": 230,
      "yellow_cards": 61,
      "yellow_red_cards": 1
    },
    "players": [
      {
        "id": "sr:player:45970",
        "name": "Benteke, Christian",
        "statistics": {
          "assists": 0,
          "cards_given": 3,
          "chances_created": 11,
          "clean_sheets": 19,
          "clearances": 10,
          "crosses_successful": 0,
          "crosses_total": 2,
          "defensive_blocks": 0,
          "dribbles_completed": 3,
          "fouls_committed": 0,
          "fouls_won": 0,
          "goals_by_head": 3,
          "goals_by_penalty": 1,
          "goals_conceded": 0,
          "goals_scored": 7,
          "interceptions": 3,
          "long_passes_successful": 1,
          "long_passes_total": 3,
          "long_passes_unsuccessful": 2,
          "loss_of_possession": 28,
          "matches_played": 16,
          "minutes_played": 1118,
          "offsides": 8,
          "own_goals": 0,
          "passes_successful": 161,
          "passes_total": 230,
          "passes_unsuccessful": 69,
          "penalties_missed": 1,
          "red_cards": 0,
          "shots_blocked": 4,
          "shots_faced": 0,
          "shots_off_target": 16,
          "shots_on_target": 25,
          "substituted_in": 2,
          "substituted_out": 6,
          "tackles_successful": 1,
          "tackles_total": 3,
          "yellow_cards": 3,
          "yellow_red_cards": 0
        }
      }
    ]
  }
}
```
```xml Seasonal Competitor Statistics, Soccer Extended (xml)
<?xml version="1.0" encoding="UTF-8"?>
<season_competitor_statistics xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer-extended/v4" generated_at="2025-07-25T17:59:00+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer-extended/v4 https://schemas.sportradar.com/sportsapi/soccer-extended/v4/schemas/season_competitor_statistics.xsd">
  <season id="sr:season:127179" name="MLS 2025" start_date="2025-02-22" end_date="2025-12-08" year="2025" competition_id="sr:competition:242">
    <sport id="sr:sport:1" name="Soccer"/>
  </season>
  <competitor id="sr:competitor:2502" name="DC United" country="USA" country_code="USA" abbreviation="DC" gender="male">
    <statistics average_ball_possession="46.54" cards_given="62" chances_created="180" clearances="884" corner_kicks="110" crosses_successful="124" crosses_total="462" crosses_unsuccessful="338" defensive_blocks="122" diving_saves="23" dribbles="64" free_kicks="262" goals_by_foot="14" goals_by_head="6" goals_conceded="45" goals_conceded_first_half="23" goals_conceded_second_half="22" goals_scored="20" goals_scored_first_half="11" goals_scored_second_half="9" interceptions="122" long_passes_successful="225" long_passes_total="822" long_passes_unsuccessful="597" loss_of_possession="505" matches_played="24" offsides="28" passes_successful="7498" passes_total="8514" passes_unsuccessful="1016" penalties_missed="1" red_cards="0" shots_blocked="42" shots_off_target="82" shots_on_bar="4" shots_on_post="3" shots_on_target="82" shots_total="206" tackles_successful="175" tackles_total="207" tackles_unsuccessful="32" was_fouled="230" yellow_cards="61" yellow_red_cards="1"/>
    <players>
      <player id="sr:player:45970" name="Benteke, Christian">
        <statistics assists="0" cards_given="3" chances_created="11" clean_sheets="19" clearances="10" crosses_successful="0" crosses_total="2" defensive_blocks="0" dribbles_completed="3" fouls_committed="0" fouls_won="0" goals_by_head="3" goals_by_penalty="1" goals_conceded="0" goals_scored="7" interceptions="3" long_passes_successful="1" long_passes_total="3" long_passes_unsuccessful="2" loss_of_possession="28" matches_played="16" minutes_played="1118" offsides="8" own_goals="0" passes_successful="161" passes_total="230" passes_unsuccessful="69" penalties_missed="1" red_cards="0" shots_blocked="4" shots_faced="0" shots_off_target="16" shots_on_target="25" substituted_in="2" substituted_out="6" tackles_successful="1" tackles_total="3" yellow_cards="3" yellow_red_cards="0"/>
      </player>
      <!-- 26 more players omitted for brevity -->
    </players>
  </competitor>
</season_competitor_statistics>
```

<br />

In addition to standard season metrics like goals, cards, and match appearances, the extended feed provides advanced stats such as **loss of possession**, **successful vs. unsuccessful crosses and long passes**, **defensive actions** (for example, clearances, blocks, interceptions), and **dribble completions**. In these two responses the team's statistics grow from 24 fields to 44, and the first player's from 18 to 39.

These enhanced fields offer deeper tactical insights and performance evaluation, ideal for building advanced dashboards, scouting tools, or match analysis features. Use this endpoint when you need a more granular, context-rich view of how teams and individual players are performing over the course of a season.

<br />

### 4. Retrieve Season Leaders

You can access a list of leaders for a given season with the Season Leaders endpoint. This feed returns the top-performing players across key statistics, including points, goals, assists, cards, and minutes played.

**Soccer Extended:** For a deeper look at top performers, upgrade to Soccer Extended to access the enhanced version of the Season Leaders endpoint.

The example below is the Premier League 25/26 season (`sr:season:130281`):

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/leaders.json
x-api-key: YOUR_API_KEY
```
```json Season Leaders (json)
{
  "generated_at": "2026-12-06T12:22:21+00:00",
  "lists": [
    {
      "type": "points",
      "leaders": [
        {
          "rank": 1,
          "players": [
            {
              "id": "sr:player:991181",
              "name": "Haaland, Erling",
              "competitors": [
                {
                  "id": "sr:competitor:17",
                  "name": "Manchester City",
                  "abbreviation": "MCI",
                  "datapoints": [
                    {
                      "type": "goals",
                      "value": 27
                    },
                    {
                      "type": "assists",
                      "value": 8
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "rank": 2,
          "players": [
            {
              "id": "sr:player:288205",
              "name": "Fernandes, Bruno",
              "competitors": [
                {
                  "id": "sr:competitor:35",
                  "name": "Manchester United",
                  "abbreviation": "MUN",
                  "datapoints": [
                    {
                      "type": "goals",
                      "value": 9
                    },
                    {
                      "type": "assists",
                      "value": 21
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "rank": 3,
          "players": [
            {
              "id": "sr:player:2232678",
              "name": "Thiago, Igor",
              "competitors": [
                {
                  "id": "sr:competitor:50",
                  "name": "Brentford FC",
                  "abbreviation": "BRE",
                  "datapoints": [
                    {
                      "type": "goals",
                      "value": 22
                    },
                    {
                      "type": "assists",
                      "value": 1
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```
```xml Season Leaders (xml)
<?xml version="1.0" encoding="UTF-8"?>
<season_leaders xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:24:18+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_leaders.xsd">
  <list type="points">
    <leaders>
      <leader rank="1">
        <players>
          <player id="sr:player:991181" name="Haaland, Erling">
            <competitors>
              <competitor id="sr:competitor:17" name="Manchester City" abbreviation="MCI">
                <datapoints>
                  <datapoint type="goals" value="27"/>
                  <datapoint type="assists" value="8"/>
                </datapoints>
              </competitor>
            </competitors>
          </player>
        </players>
      </leader>
      <leader rank="2">
        <players>
          <player id="sr:player:288205" name="Fernandes, Bruno">
            <competitors>
              <competitor id="sr:competitor:35" name="Manchester United" abbreviation="MUN">
                <datapoints>
                  <datapoint type="goals" value="9"/>
                  <datapoint type="assists" value="21"/>
                </datapoints>
              </competitor>
            </competitors>
          </player>
        </players>
      </leader>
      <leader rank="3">
        <players>
          <player id="sr:player:2232678" name="Thiago, Igor">
            <competitors>
              <competitor id="sr:competitor:50" name="Brentford FC" abbreviation="BRE">
                <datapoints>
                  <datapoint type="goals" value="22"/>
                  <datapoint type="assists" value="1"/>
                </datapoints>
              </competitor>
            </competitors>
          </player>
        </players>
      </leader>
      <leader rank="4">
        <players>
          <player id="sr:player:1480070" name="Semenyo, Antoine" multiple_competitors="true">
            <competitors>
              <competitor id="sr:competitor:17" name="Manchester City" abbreviation="MCI">
                <datapoints>
                  <datapoint type="goals" value="17"/>
                  <datapoint type="assists" value="4"/>
                </datapoints>
              </competitor>
            </competitors>
          </player>
        </players>
      </leader>
      <leader rank="5">
        <players>
          <player id="sr:player:552884" name="Bowen, Jarrod">
            <competitors>
              <competitor id="sr:competitor:37" name="West Ham United" abbreviation="WHU">
                <datapoints>
                  <datapoint type="goals" value="9"/>
                  <datapoint type="assists" value="11"/>
                </datapoints>
              </competitor>
            </competitors>
          </player>
          <player id="sr:player:555386" name="Watkins, Ollie">
... (example cut here; 4 KB in the source page)
```

<br />

Use the **Season Leaders** feed to retrieve a ranked list of top-performing players across a season. The response holds one list per statistic, named by its `type`. This response holds seven lists: `points`, `goals`, `assists`, `red_cards`, `yellow_red_cards`, `yellow_cards`, and `own_goals`.

Each entry includes the player's **name**, **team**, and key **performance stats** like **goals**, **assists**, and **points**. The stats are carried as `datapoints`: an entry in the `points` list carries two, `goals` and `assists`.

Players are ranked by stat type, and ties are supported when players have matching totals. Tied players share one entry and its `rank`. The JSON tab shows the first three entries of the `points` list. The XML tab continues to rank 5, which two players share; the entry after it in the full response is rank 7.

This feed is ideal for showcasing **season standouts**, powering **leaderboards**, and highlighting **individual achievements** across teams.

You can use the Season Leaders feed to generate leaderboard views such as a top scorers table. The `goals` list ranks players by their goals across the season, the total of the `goals_scored` stat in each player's match data, and each entry carries that total as a `goals` datapoint.

<br />

  ### Accessing Images

  To access images in the Soccer API, use the **Images API**.

<br />

### 5. Retrieve Season Over/Under Statistics

Over/under statistics track whether a team's or player's cumulative performance (for example, goals scored or points earned) is over or under a predefined threshold. These stats are often used for betting markets, projections, and performance tracking against expected outcomes.

> 📘 How Over/Under Thresholds Are Set
>
> The over/under threshold is typically set by oddsmakers at sportsbooks, based on a combination of historical performance, player rosters, injuries, schedule strength, and advanced statistical models. For non-betting contexts, analysts or teams may define custom thresholds using similar data to benchmark performance or forecast season outcomes.

You can access season over/under statistics for all teams in a given season using the Season Over/Under Statistics feed.

The example below is the Premier League 25/26 season (`sr:season:130281`). It shows the first of the season's 20 teams:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:130281/over_under_statistics.json
x-api-key: YOUR_API_KEY
```
```json Season Over/Under Statistics (json)
{
  "generated_at": "2026-12-06T12:24:42+00:00",
  "competitors": [
    {
      "id": "sr:competitor:3",
      "name": "Wolverhampton Wanderers",
      "competitor_over_under_statistics": [
        {
          "type": "full_time_total",
          "statistics": [
            {
              "goals": 0.5,
              "over": 36,
              "under": 2
            },
            {
              "goals": 1.5,
              "over": 30,
              "under": 8
            },
            {
              "goals": 2.5,
              "over": 17,
              "under": 21
            },
            {
              "goals": 3.5,
              "over": 9,
              "under": 29
            },
            {
              "goals": 4.5,
              "over": 3,
              "under": 35
            },
            {
              "goals": 5.5,
              "over": 0,
              "under": 38
            }
          ]
        }
      ]
    }
  ]
}
```
```xml Season Over/Under Statistics (xml)
<?xml version="1.0" encoding="UTF-8"?>
<season_over_under_statistics xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:24:44+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_over_under_statistics.xsd">
  <competitors>
    <competitor id="sr:competitor:3" name="Wolverhampton Wanderers">
      <competitor_over_under_statistics>
        <over_under_statistics_list type="full_time_total">
          <statistics>
            <statistic goals="0.5" over="36" under="2"/>
            <statistic goals="1.5" over="30" under="8"/>
            <statistic goals="2.5" over="17" under="21"/>
            <statistic goals="3.5" over="9" under="29"/>
            <statistic goals="4.5" over="3" under="35"/>
            <statistic goals="5.5" over="0" under="38"/>
          </statistics>
        </over_under_statistics_list>
        <over_under_statistics_list type="first_period_total">
          <statistics>
            <statistic goals="0.5" over="25" under="13"/>
            <statistic goals="1.5" over="14" under="24"/>
            <statistic goals="2.5" over="6" under="32"/>
            <statistic goals="3.5" over="2" under="36"/>
            <statistic goals="4.5" over="0" under="38"/>
            <statistic goals="5.5" over="0" under="38"/>
          </statistics>
        </over_under_statistics_list>
        <over_under_statistics_list type="second_period_total">
          <statistics>
            <statistic goals="0.5" over="29" under="9"/>
            <statistic goals="1.5" over="13" under="25"/>
            <statistic goals="2.5" over="6" under="32"/>
            <statistic goals="3.5" over="0" under="38"/>
            <statistic goals="4.5" over="0" under="38"/>
            <statistic goals="5.5" over="0" under="38"/>
          </statistics>
        </over_under_statistics_list>
      </competitor_over_under_statistics>
    </competitor>
    <!-- 19 more competitors omitted for brevity -->
  </competitors>
</season_over_under_statistics>
```

<br />

Use the Season Over/Under Statistics endpoint to track how often teams finish matches over or under specific goal thresholds across the full match (`full_time_total`), first period (`first_period_total`), or second period (`second_period_total`). The JSON tab shows the team's `full_time_total` list, and the XML tab shows all three lists.

Each entry gives you the number of times a team hit over or under for common goal lines like 0.5, 1.5, up to 5.5, helping you quantify consistency and risk. You can use this data to power predictive models, support betting logic, or identify scoring trends, for example, how often a team's matches end with over 2.5 goals. In this response, 17 of Wolverhampton Wanderers' matches finished over 2.5 goals and 21 finished under.

<br />

***

## Common Use Cases

* **Season summaries and performance insights**: Seasonal Competitor Statistics for a team's statistics and each player's line.
* **Leaderboards**: Season Leaders for season standouts, top scorers tables, and individual achievements across teams.
* **Comparisons and performance tracking**: team and player statistics for the same season, side by side across your platform.
* **Advanced dashboards, scouting tools, and match analysis**: the Soccer Extended statistics for tactical breakdowns and performance evaluation.
* **Predictive models and betting logic**: Season Over/Under Statistics to identify scoring trends and quantify consistency and risk.

<br />

***

## Best Practices

* Validate season availability and coverage early; it helps prevent errors and streamlines your data integration.
* Refer to each endpoint's Data Points table and to the Statistics Summary page to understand the full range of values before you plan your integration.
* Guard for absent fields: the statistics in a player's entry vary by player.
* Read every player in a Season Leaders entry, since players with matching totals share one entry and its `rank`.
* Use Soccer Extended when you need a more granular, context-rich view of how teams and individual players are performing over the course of a season.
* Use the Images API for the images in your leaderboard and statistics views.
* Check the [Update Frequencies](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies) page for when each feed is updated.
