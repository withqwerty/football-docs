---
source_url: https://docs.sportmonks.com/football/llms-full.txt
archived_url: https://web.archive.org/web/20261130182242/https://docs.sportmonks.com/v3/llms-full.txt
source_type: llms_txt
upstream_version: v3
crawled_at: 2026-11-30T18:17:11.854Z
---
# Seasons

Gather an overview of all the historical and current seasons available within your subscription. Responses provide you details like the Season ID, Name, League ID, Year and if the Season is Active Yes or No.&#x20;

{% hint style="info" %}
Are you interested in a complete schedule? Then maybe our schedule endpoints are what you’re looking for: [Schedule endpoint](https://docs.sportmonks.com/v3/endpoints-and-entities/endpoints/schedules).
{% endhint %}

Use one of our 3 season endpoints. Per endpoint, you can find the details, including base URL, parameters, includes and more.&#x20;

* **GET All Seasons:** returns all the historical and active seasons that are available within your subscription.&#x20;
* **GET Season by ID:** returns the single-season you’ve requested by ID.
* **GET Seasons by Search by Name:** returns all seasons that match your search query.

<figure><img src="https://3469464275-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F9zsNGu3HAzSnl5DWBD3Y%2Fuploads%2FTB1LHXUO4URzqS0DpSTd%2FSeasons.webp?alt=media&amp;token=1ea1eef8-c4ab-48e6-a6b1-f6a21af984cf" alt=""><figcaption></figcaption></figure>

### Include options

[`sport`](https://docs.sportmonks.com/v3/core-api/) [`league`](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/league-season-schedule-stage-and-round#league) [`teams`](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/team-player-squad-coach-and-referee#team) [`stages`](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/league-season-schedule-stage-and-round#stage) [`currentStage`](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/league-season-schedule-stage-and-round#stage) [`fixtures`](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/fixture#fixture) [`groups`](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/league-season-schedule-stage-and-round#group) [`statistics`](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/statistic#seasonstatistic) [`topscorers`](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/standing-and-topscorer#topscorers)

### **Related Entities:**

Get an overview and explanation of all the fields returned in the API response. The related entities for the seasons endpoints are:

* [Season](https://docs.sportmonks.com/v3/endpoints-and-entities/entities/league-season-schedule-stage-and-round#season)

{% hint style="info" %}
Remember, our historical data will be integrated into the new version of our API gradually. So, the historical data is not yet complete. However, we will be loading more historical data continuously.
{% endhint %}