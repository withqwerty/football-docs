---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow
archived_url: https://web.archive.org/web/20261127001459/https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.255Z
---
# Match Status Workflow

> 🚧 Live Coverage Requirement
>
> The workflows described on this page apply only to matches with **live coverage**. Matches in lower tiers, such as **Tier 9**, do not receive live updates and are therefore excluded from these workflows. Always check the coverage level before applying event-based logic.
>
> See **[Data Coverage and Tiers](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers)** for more information on coverage levels.

Every soccer match progresses through a series of statuses during its lifecycle. Use the `status` and `match_status` fields to determine the appropriate endpoint to call at each stage.

  ### Difference Between `status` and `match_status`

  The `status` field indicates the overall state of the match: before it starts, during live play, and after it ends.

  Once the match is live, you can use the `match_status` field to get more detailed sub-statuses that describe the specific phase of the live match (e.g., `halftime`, `overtime`, `penalties`).

<br />

***

## Where Status Lives

The `status` is available in every **Schedule** endpoint. To retrieve a match's initial status and schedule information, request the Season Schedule, Daily Schedules, Competitor Schedules, or Player Schedules endpoints.

A Season Schedule entry carries both fields in `sport_event_status`. Here the match reads `closed` with a `match_status` of `ended`. The samples on this page are shortened to the fields discussed.

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:118689/schedules.json
x-api-key: YOUR_API_KEY
```
```json Season Schedule entry (json)
{
  "sport_event": {
    "id": "sr:sport_event:50849967",
    "start_time": "2024-08-16T19:00:00+00:00",
    "start_time_confirmed": true,
    "sport_event_context": {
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
        "id": "sr:competitor:35",
        "name": "Manchester United",
        "qualifier": "home"
      },
      {
        "id": "sr:competitor:43",
        "name": "Fulham FC",
        "qualifier": "away"
      }
    ]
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
}
```
```xml Season Schedule entry (xml)
<schedule>
  <sport_event id="sr:sport_event:50849967" start_time="2024-08-16T19:00:00+00:00" start_time_confirmed="true">
    <sport_event_context>
      <!-- ... omitted for brevity -->
      <season id="sr:season:118689" name="Premier League 24/25" start_date="2024-08-16" end_date="2025-05-25" year="24/25" competition_id="sr:competition:17"/>
      <!-- ... omitted for brevity -->
    </sport_event_context>
    <!-- ... omitted for brevity -->
    <competitors>
      <competitor id="sr:competitor:35" name="Manchester United" country="England" country_code="ENG" abbreviation="MUN" qualifier="home" gender="male"/>
      <competitor id="sr:competitor:43" name="Fulham FC" country="England" country_code="ENG" abbreviation="FUL" qualifier="away" gender="male"/>
    </competitors>
    <!-- ... omitted for brevity -->
  </sport_event>
  <sport_event_status status="closed" match_status="ended" home_score="1" away_score="0" winner_id="sr:competitor:35">
    <period_scores>
      <period_score home_score="0" away_score="0" type="regular_period" number="1"/>
      <period_score home_score="1" away_score="0" type="regular_period" number="2"/>
    </period_scores>
  </sport_event_status>
</schedule>
```

The `match_status` field is most useful during live matches and is typically accessed through **Event** endpoints that also provide live details such as statistics and play-by-play events. To monitor a match's live status, we recommend using the Sport Event Lineups, Sport Event Summary, or Sport Event Timeline endpoints.

Sport Event Summary for a match in play, where `status` is `live` and `match_status` is `1st_half`:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/sr:sport_event:72055056/summary.json
x-api-key: YOUR_API_KEY
```
```json Sport Event Summary: live (json)
{
  "generated_at": "2026-07-25T03:58:05+00:00",
  "sport_event": {
    "id": "sr:sport_event:72055056",
    "start_time": "2026-07-25T03:00:00+00:00",
    "start_time_confirmed": true,
    "date_confirmed": true,
    "competitors": [
      {
        "id": "sr:competitor:36525",
        "name": "Club Tijuana de Caliente",
        "qualifier": "home"
      },
      {
        "id": "sr:competitor:36534",
        "name": "Club Leon",
        "qualifier": "away"
      }
    ]
  },
  "sport_event_status": {
    "status": "live",
    "match_status": "1st_half",
    "home_score": 0,
    "away_score": 0,
    "period_scores": [
      {
        "home_score": 0,
        "away_score": 0,
        "type": "regular_period",
        "number": 1
      }
    ],
    "clock": {
      "played": "45:00",
      "stoppage_time_played": "11:09"
    }
  }
}
```
```xml Sport Event Summary: live (xml)
<sport_event_summary xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-07-25T03:58:08+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/sport_event_summary.xsd">
  <sport_event id="sr:sport_event:72055056" start_time="2026-07-25T03:00:00+00:00" start_time_confirmed="true" date_confirmed="true">
    <!-- ... omitted for brevity -->
    <competitors>
      <competitor id="sr:competitor:36525" name="Club Tijuana de Caliente" country="Mexico" country_code="MEX" abbreviation="TIJ" qualifier="home" gender="male"/>
      <competitor id="sr:competitor:36534" name="Club Leon" country="Mexico" country_code="MEX" abbreviation="LEO" qualifier="away" gender="male"/>
    </competitors>
    <!-- ... omitted for brevity -->
  </sport_event>
  <sport_event_status status="live" match_status="1st_half" home_score="0" away_score="0">
    <period_scores>
      <period_score home_score="0" away_score="0" type="regular_period" number="1"/>
    </period_scores>
    <!-- ... omitted for brevity -->
    <clock played="45:00" stoppage_time_played="11:12"/>
  </sport_event_status>
  <!-- ... omitted for brevity -->
</sport_event_summary>
```

<br />

***

## Coverage Levels

The Soccer API is organized into 9 tiers, with Tier 1 offering the most comprehensive data and Tier 9 the least. Tiers determine the level of detail available for a given competition, such as player transfers, missing players, team squads, and season statistics.

  ### Note

  Coverage details for a season or competition include whether features like **Player Transfers**, **Missing Players**, **Team Squads**, and **Season Statistics** are available. You'll also see how each match is covered (at the **basic**, **deeper**, or **extended** level), helping you determine the granularity of the data available for your integration.

For more about accessing competition-level coverage details, see [Data Coverage and Tiers](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers).

<br />

***

## Status Definitions

##### `status`

These are the overall status values the Soccer API returns in the `status` attribute. Reference these definitions for details on what each sport event state signifies.

* `not_started` – The match is scheduled to be played
* `started` - The match has begun
* `live` – The match is currently in progress
* `postponed` – The match has been postponed to a future date
* `suspended` - The match has been suspended
* `delayed` – The match has been temporarily delayed and will be continued. Typically appears prior to match start
* `interrupted` – The match began, but coverage has stopped for a short time. Note that match scores may not be updated during this period; the last recorded match score will be displayed instead. Any interrupted match that remains in this status for more than 48 hours will receive limited coverage upon resumption; coverage up to the point of interruption remains at the level originally specified for the match.
* `cancelled` – The match has been cancelled and will not be played
* `ended` – The match is over
* `closed` – The match results have been confirmed
* `abandoned` - The match has been abandoned

<br />

##### `match_status`

These are the valid `match_status` values you may encounter in the Soccer API. Use these definitions to understand the specific phases of a match while it is in a live state.

* `not_started` – The match is scheduled to be played
* `started` - The match has begun
* `1st_half` – The match is in the first half
* `2nd_half` – The match is in the second half
* `overtime` – The match is in overtime
* `1st_extra` – The match is in the first extra period
* `2nd_extra` – The match is in the second extra period
* `awaiting_penalties` – Waiting for announcement of penalties
* `penalties` – Penalties are ongoing
* `awaiting_extra_time` – Waiting on referee to announce extra time
* `interrupted` – The match has been interrupted
* `abandoned` – The match has been abandoned
* `postponed` – The match has been postponed to a future date
* `start_delayed` – The match has been temporarily delayed and will be continued
* `cancelled` – The match has been cancelled and will not be played
* `halftime` – The match is in halftime
* `extra_time_halftime` – The match is in extra time halftime
* `ended` – The match has ended
* `aet` – The match has ended after extra time
* `ap` – The match has ended after penalties

<br />

***

## Status Lifecycle

The cards below show the common status flows, with context around each update.

##### Standard Match

The overall status of a typical soccer match flows from `not_started` to `closed`.

  
    Standard Match
    not_started to closed, with what each status signals
  
  
    
      1. Scheduled
      not_started
      The match is scheduled to be played.
    
    
      2. In play
      live
      The match is currently in progress.
    
    
      3. Match over
      ended
      The match is over.
    
    
      4. Confirmed
      closed
      The match results have been confirmed.
    
  
  While status is live, match_status names the phase of play: 1st_half, halftime, then 2nd_half.

<br />

***

## How a Match Progresses

The walkthrough below follows one match through Sport Event Summary, from before kickoff to the confirmed result.

<br />

##### 1. Scheduled

Before kickoff, the match sits at `not_started`. Its `sport_event_status` holds the two status fields and nothing else:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/sr:sport_event:66299294/summary.json
x-api-key: YOUR_API_KEY
```
```json Sport Event Summary: not_started (json)
{
  "generated_at": "2026-07-25T23:00:27+00:00",
  "sport_event": {
    "id": "sr:sport_event:66299294",
    "start_time": "2026-07-26T00:30:00+00:00",
    "start_time_confirmed": true,
    "date_confirmed": true,
    "competitors": [
      {
        "id": "sr:competitor:2508",
        "name": "Houston Dynamo",
        "qualifier": "home"
      },
      {
        "id": "sr:competitor:772256",
        "name": "Austin FC",
        "qualifier": "away"
      }
    ]
  },
  "sport_event_status": {
    "status": "not_started",
    "match_status": "not_started"
  }
}
```

<br />

##### 2. Live

After kickoff, `status` moves to `live` and `match_status` names the phase of play. This match went through `1st_half`, `halftime`, and `2nd_half`. While the match is live, `sport_event_status` also holds the score, `period_scores`, and `clock`. The same request at halftime, with the home team leading 3-0:

```json Sport Event Summary: live, halftime (json)
{
  "generated_at": "2026-07-26T01:31:04+00:00",
  "sport_event": {
    "id": "sr:sport_event:66299294"
  },
  "sport_event_status": {
    "status": "live",
    "match_status": "halftime",
    "home_score": 3,
    "away_score": 0,
    "period_scores": [
      {
        "home_score": 3,
        "away_score": 0,
        "type": "regular_period",
        "number": 1
      }
    ],
    "clock": {
      "played": "45:00"
    }
  }
}
```

<br />

##### 3. Ended, then closed

A match that is over reads `ended`, and it settles at `closed` once the match results have been confirmed. In the closed response below, `match_status` reads `ended`, `winner_id` names the winning team, and `period_scores` holds one entry per half:

```json Sport Event Summary: closed (json)
{
  "generated_at": "2026-07-26T02:36:44+00:00",
  "sport_event": {
    "id": "sr:sport_event:66299294"
  },
  "sport_event_status": {
    "status": "closed",
    "match_status": "ended",
    "home_score": 3,
    "away_score": 0,
    "winner_id": "sr:competitor:2508",
    "period_scores": [
      {
        "home_score": 3,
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
    ]
  }
}
```

<br />

***

## Interruptions and Delays

Postponed and suspended matches each follow their own flow.

### Postponed

In the Soccer API, postponed matches are handled based on a few key rules:

* Matches delayed more than 48 hours are considered `postponed`.
* If the match resumes from the interruption point within 48 hours, it retains the same `sport_event` ID.
* If a match is restarted from the beginning or resumes after 48 hours, it receives a new `sport_event` ID. The original match is marked with a `replaced_by` tag referencing the new ID.

A postponed match in Sport Event Timeline, where `replaced_by` names the new match:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/sr:sport_event:41762865/timeline.json
x-api-key: YOUR_API_KEY
```
```json Sport Event Timeline: postponed (json)
{
  "generated_at": "2025-07-16T09:39:42+00:00",
  "sport_event": {
    "id": "sr:sport_event:41762865",
    "start_time": "2023-08-19T14:00:00+00:00",
    "start_time_confirmed": true,
    "competitors": [
      {
        "id": "sr:competitor:72",
        "name": "Luton Town",
        "qualifier": "home"
      },
      {
        "id": "sr:competitor:6",
        "name": "Burnley FC",
        "qualifier": "away"
      }
    ],
    "replaced_by": "sr:sport_event:43618043"
  },
  "sport_event_status": {
    "status": "postponed",
    "match_status": "postponed"
  }
}
```
```xml Sport Event Timeline: postponed (xml)
<sport_event_timeline xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-16T09:37:35+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/sport_event_timeline.xsd">
  <sport_event id="sr:sport_event:41762865" start_time="2023-08-19T14:00:00+00:00" start_time_confirmed="true" replaced_by="sr:sport_event:43618043">
    <!-- ... omitted for brevity -->
    <competitors>
      <competitor id="sr:competitor:72" name="Luton Town" country="England" country_code="ENG" abbreviation="LUT" qualifier="home" gender="male"/>
      <competitor id="sr:competitor:6" name="Burnley FC" country="England" country_code="ENG" abbreviation="BUR" qualifier="away" gender="male"/>
    </competitors>
    <!-- ... omitted for brevity -->
  </sport_event>
  <sport_event_status status="postponed" match_status="postponed"/>
</sport_event_timeline>
```

The flow of a `postponed` match is below. Once a new match is created and scheduled, it follows the [Standard Match](https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow#standard-match) flow.

  
    Postponed Match
    a new match can replace the original under a new ID
  
  
    
      Postponed
      postponed
      The match has been postponed to a future date.
    
    
      New match
      not_started
      A match restarted from the beginning, or resumed after 48 hours, receives a new sport_event ID. The original match points to it with replaced_by.
    
  
  Matches delayed more than 48 hours are considered postponed.

<br />

### Suspended

The flow of a `suspended` match is below. Once a suspended match moves back to `live`, it follows the [Standard Match](https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow#standard-match) flow.

  
    Suspended Match
    play stops, then picks up again
  
  
    
      In play
      live
      The match is currently in progress.
    
    
      Stopped
      suspended
      The match has been suspended.
    
    
      Resumed
      live
      The match is currently in progress.
    
  
  Once a suspended match moves back to live, it follows the Standard Match flow.

<br />

***

## Special Match Outcomes

A knockout match must produce a winner, so it can continue past regular time. `match_status` names each added phase and records how the match ended.

### Knockout (Extra Time)

If the match is tied at the end of regular time and it is a knockout match (a winner must be determined), the match enters extra time:

  
    Knockout Match: Extra Time
    match_status values after a tie at the end of regular time
  
  
    
      Tied
      awaiting_extra_time
      Waiting on referee to announce extra time.
    
    
      First period
      1st_extra
      The match is in the first extra period.
    
    
      Break
      extra_time_halftime
      The match is in extra time halftime.
    
    
      Second period
      2nd_extra
      The match is in the second extra period.
    
    
      Decided
      aet
      The match has ended after extra time.
    
  
  The pills are match_status values. A match still tied after extra time proceeds to penalties.

<br />

### Knockout (Extra Time w/ Penalties)

If the match is still tied after extra time, it proceeds to penalties:

  
    Knockout Match: Penalties
    match_status values after a tie at the end of extra time
  
  
    
      Still tied
      awaiting_penalties
      Waiting for announcement of penalties.
    
    
      Shootout
      penalties
      Penalties are ongoing.
    
    
      Decided
      ap
      The match has ended after penalties.
    
  
  The pills are match_status values.

A final decided on penalties, as a Season Schedule entry. `status` is `closed` and `match_status` is `ap`. The score stays level at 1-1, `winner_id` names the winning team, and `period_scores` add
... (example cut here; 3 KB in the source page)
```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons/sr:season:131129/schedules.json
x-api-key: YOUR_API_KEY
```
```json Season Schedule entry: decided on penalties (json)
{
  "generated_at": "2026-12-06T12:25:51+00:00",
  "schedules": [
    {
      "sport_event": {
        "id": "sr:sport_event:69339514",
        "start_time": "2026-05-30T16:00:00+00:00",
        "start_time_confirmed": true,
        "date_confirmed": true,
        "sport_event_context": {
          "season": {
            "id": "sr:season:131129",
            "name": "UEFA Champions League 25/26",
            "start_date": "2025-07-08",
            "end_date": "2026-05-30",
            "year": "25/26",
            "competition_id": "sr:competition:7"
          },
          "round": {
            "name": "final",
            "cup_round_sport_event_number": 1,
            "cup_round_number_of_sport_events": 1,
            "cup_round_id": "sr:cup_round:2536394"
          }
        },
        "competitors": [
          {
            "id": "sr:competitor:1644",
            "name": "Paris Saint-Germain",
            "qualifier": "home"
          },
          {
            "id": "sr:competitor:42",
            "name": "Arsenal FC",
            "qualifier": "away"
          }
        ]
      },
      "sport_event_status": {
        "status": "closed",
        "match_status": "ap",
        "home_score": 1,
        "away_score": 1,
        "home_normaltime_score": 1,
        "away_normaltime_score": 1,
        "home_overtime_score": 0,
        "away_overtime_score": 0,
        "winner_id": "sr:competitor:1644",
        "period_scores": [
          {
            "home_score": 0,
            "away_score": 1,
            "type": "regular_period",
            "number": 1
          },
          {
            "home_score": 1,
            "away_score": 0,
            "type": "regular_period",
            "number": 2
          },
          {
            "home_score": 0,
            "away_score": 0,
            "type": "overtime"
          },
          {
            "home_score": 4,
            "away_score": 3,
            "type": "penalties"
          }
        ]
      }
    }
  ]
}
```
```xml Season Schedule entry: decided on penalties (xml)
<season_schedules xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:28:19+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_schedules.xsd">
  <!-- ... omitted for brevity -->
  <schedule>
    <sport_event id="sr:sport_event:69339514" start_time="2026-05-30T16:00:00+00:00" start_time_confirmed="true" date_confirmed="true">
      <sport_event_context>
        <!-- ... omitted for brevity -->
        <season id="sr:season:131129" name="UEFA Champions League 25/26" start_date="2025-07-08" end_date="2026-05-30" year="25/26" competition_id="sr:competition:7"/>
        <!-- ... omitted for brevity -->
        <round name="final" cup_round_sport_event_number="1" cup_round_number_of_sport_events="1" cup_round_id="sr:cup_round:2536394"/>
        <!-- ... omitted for brevity -->
      </sport_event_context>
      <!-- ... omitted for brevity -->
      <competitors>
        <competitor id="sr:competitor:1644" name="Paris Saint-Germain" country="France" country_code="FRA" abbreviation="PSG" qualifier="home" gender="male"/>
        <competitor id="sr:competitor:42" name="Arsenal FC" country="England" country_code="ENG" abbreviation="ARS" qualifier="away" gender="male"/>
      </competitors>
      <!-- ... omitted for brevity -->
    </sport_event>
    <sport_event_status status="closed" match_status="ap" home_score="1" away_score="1" home_normaltime_score="1" away_normaltime_score="1" home_overtime_score="0" away_overtime_score="0" winner_id="sr:competitor:1644">
      <period_scores>
        <period_score home_score="0" away_score="1" type="regular_period" number="1"/>
        <period_score home_score="1" away_score="0" type="regular_period" number="2"/>
        <period_score home_score="0" away_score="0" type="overtime"/>
        <period_score home_score="4" away_score="3" type="penalties"/>
      </period_scores>
    </sport_event_status>
  </schedule>
</season_schedules>
```

<br />

***

## Cancelled

A cancelled match will remain in `cancelled` status.

  
    Cancelled Match
    a status the match does not leave
  
  
    
      Scheduled
      not_started
      The match is scheduled to be played.
    
    
      Called off
      cancelled
      The match has been cancelled and will not be played.
    
  
  A cancelled match remains in cancelled status.

A cancelled match in Sport Event Timeline. In this response, `sport_event_status` holds `status` alone:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/sr:sport_event:51567551/timeline.json
x-api-key: YOUR_API_KEY
```
```json Sport Event Timeline: cancelled (json)
{
  "generated_at": "2025-07-16T10:43:40+00:00",
  "sport_event": {
    "id": "sr:sport_event:51567551",
    "start_time": "2025-04-21T13:00:00+00:00",
    "start_time_confirmed": true,
    "competitors": [
      {
        "id": "sr:competitor:458499",
        "name": "TuS Bovinghausen 04",
        "qualifier": "home"
      },
      {
        "id": "sr:competitor:5839",
        "name": "VfL Bochum II",
        "qualifier": "away"
      }
    ]
  },
  "sport_event_status": {
    "status": "cancelled"
  }
}
```
```xml Sport Event Timeline: cancelled (xml)
<sport_event_timeline xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-07-16T10:44:49+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/sport_event_timeline.xsd">
  <sport_event id="sr:sport_event:51567551" start_time="2025-04-21T13:00:00+00:00" start_time_confirmed="true">
    <!-- ... omitted for brevity -->
    <competitors>
      <competitor id="sr:competitor:458499" name="TuS Bovinghausen 04" abbreviation="BOV" qualifier="home" gender="male"/>
      <competitor id="sr:competitor:5839" name="VfL Bochum II" country="Germany" country_code="DEU" abbreviation="BOC" qualifier="away" gender="male"/>
    </competitors>
    <!-- ... omitted for brevity -->
  </sport_event>
  <sport_event_status status="cancelled"/>
</sport_event_timeline>
```

<br />

***

## General Data Workflows and Production Timelines

Here is what you can expect for common data processes in the Soccer API:

* **Schedule Releases and Tournament Creation:** Fixtures are typically created within 4 hours of schedule announcement or up to 1 month in advance, depending on priority.
* **Lineups Information:** Starting lineups are announced roughly 1 hour before kickoff and can change until the match begins. The latest expected availability is 15 minutes into the match.
* **Player Transfers and Rosters:** Transfer data is updated within 24 hours of official confirmation, based on priority.
* **Translated Terms:** New teams or competitions are translated within 4 weeks of creation.
* **Corrections:** Most corrections occur during live coverage, with post-match validation to ensure data accuracy.
* **Resulting:** Match results are finalized and published within 5 minutes of match completion.

<br />

***

## Simulations

To help you test your integration against the match statuses and workflows described on this page, use our [Simulations](https://developer.sportradar.com/getting-started/docs/simulations) tool. Simulations let you replay recorded soccer matches on demand using both REST and Push feeds, so you can validate how your application handles status transitions (such as `live`, `halftime`, `ended`, and `closed`) without waiting for a live match.

This is especially useful for testing edge cases like extra time, penalties, and live statistics updates. See the [Simulations documentation](https://developer.sportradar.com/getting-started/docs/simulations) for available recordings, supported endpoints, and session handling.

<br />

***

## Status-Driven Polling

Let the status decide which endpoint you call:

* `not_started`: read the match's status and schedule information from the Schedule endpoints (Season Schedule, Daily Schedules, Competitor Schedules, or Player Schedules).
* `live`: follow the match through Sport Event Lineups, Sport Event Summary, or Sport Event Timeline, and read `match_status` for the phase of play.
* `ended`: the match is over. Keep reading the match until it reaches `closed`.
* `closed`: the match results have been confirmed. Stop live polling.

Per-feed cadences are in [Update Frequencies](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies).
