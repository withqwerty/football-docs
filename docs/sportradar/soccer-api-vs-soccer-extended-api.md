---
source_url: https://developer.sportradar.com/soccer/docs/soccer-api-vs-soccer-extended-api
archived_url: https://web.archive.org/web/20261125182003/https://developer.sportradar.com/soccer/docs/soccer-api-vs-soccer-extended-api
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.255Z
---
# Soccer API vs. Soccer Extended: Feature Comparison

Sportradar offers two primary soccer data APIs:

* Soccer API: Provides comprehensive coverage of global soccer competitions, delivering real-time updates and a wide range of statistics.
* Soccer Extended API: An enhancement of the standard Soccer API, offering deeper insights with advanced statistics and features for a more detailed analysis.

<br />

***

## Feature Comparison

| Feature                                              | Soccer API                                          | Soccer Extended API                                                                              |
| ---------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Coverage                                             | Over 650 competitions worldwide                     | Over 1,000 competitions and enhanced coverage for top-tier leagues.                              |
| Real-Time Updates                                    | Live scores, standings, and basic statistics        | Includes all Soccer API features, plus enriched play-by-play event details and stats             |
| Statistics<br />(Player & Team)<br />(Game & Season) | Basic stats: goals, assists, minutes played         | Advanced stats: passes, tackles, dribbles, crosses, blocks, interceptions, chances created, etc. |
| Event Data                                           | Basic event information                             | Detailed event data with XY coordinates for all events                                           |
| AI-Driven Content                                    | Not available                                       | Live text commentary, match previews, half-time and full-time summaries                          |
| Probabilities Package                                | Pre-match win probabilities                         | In-game probability updates and season outrights                                                 |
| Player Availability                                  | Missing players with reason, status, and start date | Adds `estimated_return_date` for a projected return timeline                                     |

<br />

***

## What's New with Soccer Extended

### More Detailed Play-by-Play

Get a richer view of the match with extended play-by-play coverage, including passes, tackles, dribbles, and interceptions. Each event includes added context like XY location, body part used, and expected goals (xG), giving you deeper insights into every moment.

**Example**: a shot on target in the Extended Timeline, with its XY location (`x` and `y`), the body part used (`body_type`), and expected goals (`xg_value`):

```http
GET https://api.sportradar.com/soccer-extended/trial/v4/en/sport_events/sr:sport_event:61300899/extended_timeline.json
x-api-key: YOUR_API_KEY
```
```json Sport Event Extended Timeline (json)
{
  "generated_at": "2026-12-05T02:39:26+00:00",
  "timeline": [
    {
      "id": 13576332,
      "type": "shot_on_target",
      "time": "2026-01-03T12:32:22+00:00",
      "match_time": 2,
      "match_clock": "1:52",
      "competitor": "home",
      "x": 92,
      "y": 54,
      "period": 1,
      "period_type": "regular_period",
      "players": [
        {
          "id": "sr:player:555386",
          "name": "Watkins, Ollie",
          "type": "shot_taker",
          "competitor_id": "sr:competitor:40"
        },
        {
          "id": "sr:player:1577506",
          "name": "Rogers, Morgan",
          "type": "assist"
        }
      ],
      "body_type": "right_foot",
      "outcome": "on_target",
      "xg_value": 0.3,
      "goalface_x": 52,
      "goalface_y": 24,
      "type_of_play": "open_play"
    }
  ]
}
```
```xml Sport Event Extended Timeline (xml)
<?xml version="1.0" ?>
<sport_event_extended_timeline xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer-extended/v4" generated_at="2026-12-06T12:28:36+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer-extended/v4 https://schemas.sportradar.com/sportsapi/soccer-extended/v4/schemas/sport_event_extended_timeline.xsd">
  <!-- ... omitted for brevity -->
  <timeline>
    <!-- ... omitted for brevity -->
    <event id="13576332" type="shot_on_target" time="2026-01-03T12:32:22+00:00" match_time="2" match_clock="1:52" competitor="home" x="92" y="54" period="1" period_type="regular_period" body_type="right_foot" outcome="on_target" xg_value="0.3" goalface_x="52" goalface_y="24" type_of_play="open_play">
      <players>
        <player id="sr:player:555386" name="Watkins, Ollie" type="shot_taker" competitor_id="sr:competitor:40"/>
        <player id="sr:player:1577506" name="Rogers, Morgan" type="assist"/>
      </players>
    </event>
    <!-- ... omitted for brevity -->
  </timeline>
</sport_event_extended_timeline>
```

### Extended Statistics and Visualizations

We've more than doubled our statistical coverage, from 41 to 100+ datapoints. This update includes period-based breakdowns (1st half, 2nd half, full match) and added positional context, enabling more advanced analysis and visualizations such as:

* **Shot Graphics**: Enriched with XY coordinates for plotting precise goalface locations
* **Pass Maps**: Visualize pass trajectories using start and end XY coordinates
* **xG Charts**: Generate cumulative expected goal charts with event-level granularity

### Enhanced with AI

AI-powered features are now part of your data feed:

* Live text commentary driven by AI, complementing real-time updates
* AI-generated match previews, halftime summaries, and full-time wrap-ups
* Smarter "fun facts" with AI-driven insights to keep your experiences fresh and engaging

<br />

***

## Upgrade Your Insights with Extended Soccer Data

To unlock access to extended data and take advantage of the new endpoints, contact your Sportradar Sales representative or <sales@sportradar.com>.

Explore what's possible with the Soccer Extended API including three extended endpoints:

* Extended Timeline: Get richer event-level detail including XY coordinates and added metadata.
* Extended Summary: Access expanded statistics and contextual match data.
* Seasonal Competitor Extended Statistics: Access extended team and player seasonal statistics for a given season.

Reach out today to get started.
