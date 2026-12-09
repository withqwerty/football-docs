---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-id-handling
archived_url: https://web.archive.org/web/20261126103722/https://developer.sportradar.com/soccer/docs/soccer-ig-id-handling
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.255Z
---
# ID Handling

The Soccer API features a number of unique identifiers. Some IDs are needed to request feeds, while others signify unique data.

IDs can be attributed to competitions, seasons, competitors, players, venues, sport events (matches), referees, and many other variables. This page covers each ID family, how IDs behave over time, and how Soccer IDs connect to other Sportradar products.

<br />

***

## The ID Families

##### SR IDs

**SR IDs (Sportradar Identifiers)** is the ID type attributed to a variety of variables in the Soccer API. Other APIs use a combination of SR IDs and UUIDs (see [UUIDs in Other Sportradar Products](#uuids-in-other-sportradar-products)).

These IDs correlate to our General Sport APIs. They can have a varying structure but always begin with `sr:` and end with a number.

| ID family         | Identifies                    | Example on this page                      |
| ----------------- | ----------------------------- | ----------------------------------------- |
| `sr:sport:`       | A sport                       | `sr:sport:1` (Soccer)                     |
| `sr:category:`    | A category, such as a country | `sr:category:1` (England)                 |
| `sr:competition:` | A competition                 | `sr:competition:17` (Premier League)      |
| `sr:season:`      | One season of a competition   | `sr:season:130281` (Premier League 25/26) |
| `sr:sport_event:` | A match                       | `sr:sport_event:61300899`                 |
| `sr:competitor:`  | A team                        | `sr:competitor:44` (Liverpool FC)         |
| `sr:player:`      | A player                      | `sr:player:159665` (Salah, Mohamed)       |
| `sr:venue:`       | A venue                       | `sr:venue:579` (Anfield)                  |

Competitor Profile opens with three of these families: the team, its category, and its sport.

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitors/sr:competitor:44/profile.json
x-api-key: YOUR_API_KEY
```
```json Competitor Profile (json)
{
  "competitor": {
    "id": "sr:competitor:44",
    "name": "Liverpool FC",
    "short_name": "Liverpool",
    "country": "England",
    "country_code": "ENG",
    "abbreviation": "LFC",
    "gender": "male"
  },
  "category": {
    "id": "sr:category:1",
    "name": "England",
    "country_code": "ENG"
  },
  "sport": {
    "id": "sr:sport:1",
    "name": "Soccer"
  }
}
```
```xml Competitor Profile (xml)
<competitor_profile xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-06-30T09:41:11+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competitor_profile.xsd">
  <competitor id="sr:competitor:44" name="Liverpool FC" short_name="Liverpool" country="England" country_code="ENG" abbreviation="LFC" gender="male"/>
  <category id="sr:category:1" name="England" country_code="ENG"/>
  <sport id="sr:sport:1" name="Soccer"/>
  <!-- ... omitted for brevity -->
</competitor_profile>
```

<br />

##### UUIDs in Other Sportradar Products

UUIDs follow a specific structure: `XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX`

You'll see these UUIDs in league specific APIs like the NFL API. In the NFL sample below, the team's `id` is a UUID and its `sr_id` is an SR ID.

```xml UUID Sample
<team id="c5a59daa-53a7-4de0-851f-fb12be893e9e" name="Lions" market="Detroit" alias="DET" reference="4985" sr_id="sr:competitor:4419"></team>
```

SR IDs may appear as an `id` or a `sr_id` in various league-specific APIs. The sample above carries the SR ID as a `sr_id`. Here the same SR ID is the `id`:

`<competitor id="sr:competitor:4419"  name="Detroit Lions" country="USA" country_code="USA" abbreviation="DET"/>`

  ### Mappings SR IDs to UUIDs

  Use the Mapping API for on-demand, entity-level lookups that translate Soccer SR IDs to external ID systems used by other Sportradar products and partners. The legacy Soccer Competitor Mappings and Player Mappings feeds remain available for bulk competitor and player mappings. See the [Mapping API](#mapping-api) section below for details.

<br />

***

## Event (Match) IDs

Each Soccer match will have its own unique identifier under `sport_event_id`. In a feed, this is the `id` of the match's `sport_event`. The sample below is taken from the Daily Schedules endpoint. Beside the match ID, the entry carries the IDs of the match's sport, category, competition, and season in `sport_event_context`.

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
        }
      }
    }
  ]
}
```
```xml Daily Schedules (xml)
<schedule_schedules xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:26:12+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/schedule_schedules.xsd">
  <!-- ... omitted for brevity -->
  <schedule>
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
    </sport_event>
    <!-- ... omitted for brevity -->
  </schedule>
  <!-- ... omitted for brevity -->
</schedule_schedules>
```

Once created, match IDs are unchanging, except in the rare case that a match is [postponed](https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow#postponed), or a match is mistakenly created twice (the duplicated ID would be removed).

<br />

##### Event ID Updates

The following endpoints are useful for tracking changes to `sport_event_id` values over time:

* Use the Sport Events Created endpoint to identify new `sport_event_id`s generated in the past 24 hours.
* Use the Sport Events Removed endpoint to detect and remove duplicate or invalid events.
* Use the Sport Events Updated endpoint to monitor matches that have been updated in the past 24 hours.

Sport Events Removed lists the match IDs to drop from your store:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/sport_events/removed.json
x-api-key: YOUR_API_KEY
```
```json Sport Events Removed (json)
{
  "generated_at": "2026-12-06T12:27:51+00:00",
  "sport_events_removed": [
    {
      "id": "sr:sport_event:72177008"
    },
    {
      "id": "sr:sport_event:74037464"
    },
    {
      "id": "sr:sport_event:77099904"
    },
    {
      "id": "sr:sport_event:73631328"
    }
  ]
}
```
```xml Sport Events Removed (xml)
<sport_events_removed xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:18:16+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/sport_events_removed.xsd">
  <sport_event_removed id="sr:sport_event:72177008"/>
  <sport_event_removed id="sr:sport_event:74037464"/>
  <sport_event_removed id="sr:sport_event:77099904"/>
  <sport_event_removed id="sr:sport_event:73631328"/>
  <!-- ... omitted for brevity -->
</sport_events_removed>
```

<br />

***

## Competitor (Team) IDs

Each soccer team has a unique identifier available in the `competitor.id` field. To retrieve all active teams for a given season of a competition, use the Season Competitors endpoint.

```json Season Competitors (json)
{
  "season_competitors": [
    {
      "id": "sr:competitor:3",
      "name": "Wolverhampton Wanderers",
      "short_name": "Wolverhampton",
      "abbreviation": "WOL",
      "gender": "male"
    },
    {
      "id": "sr:competitor:7",
      "name": "Crystal Palace",
      "short_name": "Crystal Palace",
      "abbreviation": "CRY",
      "gender": "male"
    },
    {
      "id": "sr:competitor:14",
      "name": "Nottingham Forest",
      "short_name": "Nottingham",
      "abbreviation": "NFO",
      "gender": "male"
    }
  ]
}
```
```xml Season Competitors (xml)
<season_competitors xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-06-30T08:37:29+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/season_competitors.xsd">
  <competitor id="sr:competitor:3" name="Wolverhampton Wanderers" short_name="Wolverhampton" abbreviation="WOL" gender="male"/>
  <competitor id="sr:competitor:7" name="Crystal Palace" short_name="Crystal Palace" abbreviation="CRY" gender="male"/>
  <competitor id="sr:competitor:14" name="Nottingham Forest" short_name="Nottingham" abbreviation="NFO" gender="male"/>
  <!-- ... omitted for brevity -->
</season_competitors>
```

<br />

##### Competitor Merges

Use the Competitor Merge Mappings endpoint to identify teams that have merged. This allows you to map old competitor IDs to a new, unified team ID and maintain accurate historical data alignment.

<br />

##### TBD Teams

The `competitor.id` may occasionally represent a placeholder team labeled as TBD when the matchup is not yet determined. This unique ID allows match information to be included even when the participating team is still unknown.

`<competitor id="sr:competitor:333" name="TBD" short_name="TBD" abbreviation="TBD" gender="male"/>`

<br />

***

## Player IDs

Each Soccer player will have their own unique identifier under `player.id`. You can locate all players on a given team in the Competitor Profile endpoint, and retrieve detailed player biographical info and stats in the Player Profile endpoint.

Player IDs will not change once created.

Competitor Profile lists the team's players. Each `player` carries its own `id`:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitors/sr:competitor:44/profile.xml
x-api-key: YOUR_API_KEY
```
```xml Competitor Profile: players (xml)
<competitor_profile xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-06-30T09:41:11+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competitor_profile.xsd">
  <competitor id="sr:competitor:44" name="Liverpool FC" short_name="Liverpool" country="England" country_code="ENG" abbreviation="LFC" gender="male"/>
  <!-- ... omitted for brevity -->
  <players>
    <player id="sr:player:143040" name="Endo, Wataru" type="midfielder" date_of_birth="1993-02-09" nationality="Japan" country_code="JPN" height="178" weight="76" jersey_number="3" preferred_foot="right" place_of_birth="Yokohama" gender="male"/>
    <player id="sr:player:151545" name="Van Dijk, Virgil" type="defender" date_of_birth="1991-07-08" nationality="Netherlands" country_code="NLD" height="195" weight="92" jersey_number="4" preferred_foot="right" place_of_birth="Breda" gender="male"/>
    <player id="sr:player:159665" name="Salah, Mohamed" type="forward" date_of_birth="1992-06-15" nationality="Egypt" country_code="EGY" height="175" weight="71" jersey_number="11" preferred_foot="left" place_of_birth="Basyoun, El Gharbia" gender="male"/>
    <!-- ... omitted for brevity -->
  </players>
</competitor_profile>
```

Player Profile takes one of those IDs. The `roles` list is shortened here to its first and last entries:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/players/sr:player:159665/profile.json
x-api-key: YOUR_API_KEY
```
```json Player Profile (json)
{
  "player": {
    "id": "sr:player:159665",
    "name": "Salah, Mohamed",
    "type": "forward",
    "date_of_birth": "1992-06-15",
    "nationality": "Egypt",
    "country_code": "EGY",
    "height": 175,
    "weight": 71,
    "jersey_number": 11,
    "preferred_foot": "left",
    "place_of_birth": "Basyoun, El Gharbia",
    "gender": "male"
  },
  "competitors": [
    {
      "id": "sr:competitor:4758",
      "name": "Egypt",
      "country": "Egypt",
      "country_code": "EGY",
      "abbreviation": "EGY",
      "gender": "male"
    },
    {
      "id": "sr:competitor:44",
      "name": "Liverpool FC",
      "country": "England",
      "country_code": "ENG",
      "abbreviation": "LFC",
      "gender": "male"
    }
  ],
  "roles": [
    {
      "type": "player",
      "active": true,
      "competitor": {
        "id": "sr:competitor:4758",
        "name": "Egypt",
        "country": "Egypt",
        "country_code": "EGY",
        "abbreviation": "EGY",
        "gender": "male"
      },
      "jersey_number": 10
    },
    {
      "type": "player",
      "active": true,
      "competitor": {
        "id": "sr:competitor:44",
        "name": "Liverpool FC",
        "country": "England",
        "country_code": "ENG",
        "abbreviation": "LFC",
        "gender": "male"
      },
      "start_date": "2017-07-01 00:00:00",
      "jersey_number": 11
    }
  ]
}
```

<br />

##### Player Merges

Use the Player Merge Mappings endpoint to track players whose profiles have been merged. This helps ensure continuity when a player's data has been consolidated under a new player ID. Each mapping pairs a `merged_id` with the `retained_id` that replaces it:

```http
GET https://api.sportradar.com/soccer/trial/v4/en/players/merge_mappings.json
x-api-key: YOUR_API_KEY
```
```json Player Merge Mappings (json)
{
  "generated_at": "2026-12-06T08:00:01+00:00",
  "mappings": [
    {
      "merged_id": "sr:player:2665703",
      "retained_id": "sr:player:19231",
      "name": "Scarlatache, Adrian"
    },
    {
      "merged_id": "sr:player:872738",
      "retained_id": "sr:player:32149",
      "name": "Putilo, Anton"
    },
    {
      "merged_id": "sr:player:837613",
      "retained_id": "sr:player:37355",
      "name": "Hagerup, Adrian"
    }
  ]
}
```
```xml Player Merge Mappings (xml)
<player_merge_mappings xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2026-12-06T12:27:46+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/player_merge_mappings.xsd">
  <mapping merged_id="sr:player:2665703" retained_id="sr:player:19231" name="Scarlatache, Adrian"/>
  <mapping merged_id="sr:player:872738" retained_id="sr:player:32149" name="Putilo, Anton"/>
  <mapping merged_id="sr:player:837613" retained_id="sr:player:37355" name="Hagerup, Adrian"/>
  <!-- ... omitted for brevity -->
</player_merge_mappings>
```

<br />

##### Access All Player IDs

Iterate through the past Season Players feeds for each season and team to obtain all player IDs in the Soccer API.

Alternately, request the Sport Event Lineups endpoint for every Soccer match to capture every player who has appeared on a team roster.

<br />

***

## Season IDs

Each Soccer season will have its own unique identifier under `season.id`. You can locate all historical seasons in the Seasons feed. Each season names its competition in `competition_id`.

Season IDs will not change once created.

```http
GET https://api.sportradar.com/soccer/trial/v4/en/seasons.json
x-api-key: YOUR_API_KEY
```
```json Seasons (json)
{
  "seasons": [
    {
      "id": "sr:season:92261",
      "name": "UEFA Euro 2024",
      "start_date": "2024-06-14",
      "end_date": "2024-07-14",
      "year": "2024",
      "competition_id": "sr:competition:1"
    },
    {
      "id": "sr:season:58428",
      "name": "UEFA Euro 2020",
      "start_date": "2021-06-11",
      "end_date": "2021-07-11",
      "year": "2021",
      "competition_id": "sr:competition:1"
    },
    {
      "id": "sr:season:12170",
      "name": "UEFA Euro 2016",
      "start_date": "2016-06-10",
      "end_date": "2016-07-11",
      "year": "2016",
      "competition_id": "sr:competition:1"
    }
  ]
}
```
```xml Seasons (xml)
<seasons xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-06-30T10:18:25+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/seasons.xsd">
  <season id="sr:season:92261" name="UEFA Euro 2024" start_date="2024-06-14" end_date="2024-07-14" year="2024" competition_id="sr:competition:1"/>
  <season id="sr:season:58428" name="UEFA Euro 2020" start_date="2021-06-11" end_date="2021-07-11" year="2021" competition_id="sr:competition:1"/>
  <season id="sr:season:12170" name="UEFA Euro 2016" start_date="2016-06-10" end_date="2016-07-11" year="2016" competition_id="sr:competition:1"/>
  <!-- ... omitted for brevity -->
</seasons>
```

<br />

***

## Venue IDs

Each soccer venue will have its own unique identifier under `venue.id`. You can locate a team's home venue in the Competitor Profile, and each Sport Event feed will include the venue ID for that matchup.

Venue IDs will not change once created.

```http
GET https://api.sportradar.com/soccer/trial/v4/en/competitors/sr:competitor:44/profile.json
x-api-key: YOUR_API_KEY
```
```json Competitor Profile: venue (json)
{
  "competitor": {
    "id": "sr:competitor:44",
    "name": "Liverpool FC",
    "short_name": "Liverpool",
    "country": "England",
    "country_code": "ENG",
    "abbreviation": "LFC",
    "gender": "male"
  },
  "venue": {
    "id": "sr:venue:579",
    "name": "Anfield",
    "capacity": 61276,
    "city_name": "Liverpool",
    "country_name": "England",
    "map_coordinates": "53.430622,-2.960919",
    "country_code": "ENG",
    "timezone": "Europe/London"
  }
}
```
```xml Competitor Profile: venue (xml)
<competitor_profile xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://schemas.sportradar.com/sportsapi/soccer/v4" generated_at="2025-06-30T09:41:11+00:00" xsi:schemaLocation="http://schemas.sportradar.com/sportsapi/soccer/v4 https://schemas.sportradar.com/sportsapi/soccer/v4/schemas/competitor_profile.xsd">
  <competitor id="sr:competitor:44" name="Liverpool FC" short_name="Liverpool" country="England" country_code="ENG" abbreviation="LFC" gender="male"/>
  <!-- ... omitted for brevity -->
  <venue id="sr:venue:579" name="Anfield" capacity="61276" city_name="Liverpool" country_name="England" map_coordinates="53.430622,-2.960919" country_code="ENG" timezone="Europe/London"/>
</competitor_profile>
```

[Sportradar IDs](https://developer.sportradar.com/getting-started/docs/id-types#sr-ids) are consistent across sports and leagues, where available, so these venue IDs are consistent across APIs.

<br />

***

## Soccer IDs in Other Sportradar Products

##### Odds

The Odds APIs include Soccer odds data, and are based on the `sr_id` system, with IDs that look like: `sr:competitor:4792` or `sr:sport_event:51133377`.

  ### Access

  Please note that you will need access to the Odds APIs in **[your account](https://console.sportradar.com/)** to make use of these endpoints.

<br />

##### Images & Editorial

Our Images and Editorial APIs include both UUID and SR IDs within image and article entries (under `entity_id`). This allows you to sync player, team, and sport event IDs to this content.

In an image manifest, each asset lists the players, teams, matches, and competitions it shows under `refs`. Each `ref` holds an `entity_id` with `origin="SR"` for the SR ID. Where the entity also has a UUID, a second `entity_id` with `origin="SD"` holds it. Match and competition references in these entries are written with the `sr:match:` and `sr:tournament:` prefixes.

<br />

##### Widgets

Our [Soccer Widgets](https://developer.sportradar.com/widgets/docs/soccer-getting-started) often will require the input of a unique match, team, player, or season ID.

<br />

***

## Mapping API

The Mapping API provides on-demand, entity-level lookups that translate Soccer SR IDs (for example, `sr:season:131129`) to external ID systems used by other Sportradar products and partners. Rather than paginating through large mapping feeds, submit a supported SR ID and retrieve its mappings in a single targeted request.

> 📘 Legacy Soccer Mapping Feeds
>
> The Soccer Competitor Mappings, Player Mappings, Competitor Merge Mappings, and Player Merge Mappings endpoints remain available and supported. Use the Mapping API for new integrations that need on-demand lookups for specific entities; continue using the legacy feeds when you need bulk mappings or merge history.

<br />

##### Soccer-Relevant Endpoints

Each endpoint accepts an SR ID and returns mappings to Sportradar UUIDs by default.

| Mapping Type | Endpoint                        | Input                 |
| ------------ | ------------------------------- | --------------------- |
| Competition  | Sport Competition Mappings      | `sport_id`            |
| Competitor   | Season Competitor Mappings      | `season_id`           |
| Competitor   | Sport Event Competitor Mappings | `sport_event_id`      |
| Player       | Season Player Mappings          | `season_id`           |
| Player       | Sport Event Player Mappings     | `sport_event_id`      |
| Season       | Competition Season Mappings     | `competition_id`      |
| Sport Event  | Daily Sport Event Mappings      | `sport_id` and `date` |
| Sport Event  | Season Sport Event Mappings     | `season_id`           |
| Sport Event  | Sport Event Mappings            | `sport_event_id`      |

<br />

##### Sample Workflow

Link Soccer entities to the IDs used by other Sportradar products or external partners. For example, retrieve partner-specific IDs for every match in a given season.

1. Retrieve a Soccer `season.id` (SR ID) from the Seasons endpoint. For example, `sr:season:131129` (UEFA Champions League 25/26).
2. Submit the SR ID to the Season Sport Event Mappings endpoint. Results return up to 100 events per page; paginate using the `start` parameter.
3. The response maps each Soccer SR ID (`id`) to the corresponding ID in another system (`external_id`).
4. Use the returned IDs in the downstream product or system that requires them.

The first page of step 2, and the response of step 3:

```http
GET https://api.sportradar.com/mapping/trial/v2/en/seasons/sr:season:131129/sport_event_mappings.json?start=0
x-api-key: YOUR_API_KEY
```
```json Season Sport Event Mappings (json)
{
  "generated_at": "2026-03-27T20:00:44+00:00",
  "sport_events": [
    {
      "id": "sr:match:63290531",
      "mappings": [
        {
          "bookmaker_id": "sr:book:10358",
          "external_id": "75e97ab9-6335-4320-906a-ed279bd561cb"
        }
      ]
    },
    {
      "id": "sr:match:63290533",
      "mappings": [
        {
          "bookmaker_id": "sr:book:10358",
          "external_id": "f047c913-bdb2-455f-a4c6-fea3ae924d97"
        }
      ]
    }
  ]
}
```

The next page starts at `start=100`:

```http
GET https://api.sportradar.com/mapping/trial/v2/en/seasons/sr:season:131129/sport_event_mappings.json?start=100
x-api-key: YOUR_API_KEY
```

<br />

***

## Best Practices

* **Cache mappings locally** when your application repeatedly references the same entities. Storing results reduces repeat lookups, improves performance, and lessens dependence on real-time mapping calls.
* **Use entity-level lookups** for known IDs instead of re-fetching full mapping feeds. Request only the IDs you need.
* **Reconcile merged teams and players** using the Competitor Merge Mappings and Player Merge Mappings endpoints to maintain accurate historical alignment after Sportradar consolidates duplicate entities.
* **Paginate season-level requests** with the `start` or `offset` parameter. Season Sport Event Mappings and similar endpoints return a maximum of 100 records per page.
* **Request additional ID system mappings** by contacting the [Support Team](mailto:support@sportradar.com).
* **Track match ID changes** with the three endpoints under [Event ID Updates](#event-id-updates). [Monitoring Data Changes](https://developer.sportradar.com/soccer/docs/monitoring-data-changes) covers the workflow built on them.
