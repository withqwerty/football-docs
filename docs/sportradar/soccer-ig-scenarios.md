---
source_url: https://developer.sportradar.com/soccer/docs/soccer-ig-scenarios
archived_url: https://web.archive.org/web/20261125134927/https://developer.sportradar.com/soccer/docs/soccer-ig-scenarios
source_type: llms_txt
upstream_version: Soccer v4 / Soccer Extended v4
crawled_at: 2026-12-09T11:47:35.256Z
---
# Integration Scenarios

The pages in this section are step-by-step workflows for the most common Soccer API integrations. They detail how to incorporate live match updates and statistics, manage soccer lineup changes, and keep your platform responsive to real-time Soccer events and updates.

<br />

***

## Scenarios

| Scenario                                                                                                            | What it covers                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [Fixtures (Schedules)](https://developer.sportradar.com/soccer/docs/soccer-ig-fixtures)                             | Season, team, head-to-head, player, daily, and live schedules, and when fixtures are released                       |
| [Live Match Updates](https://developer.sportradar.com/soccer/docs/soccer-ig-live-match-retrieval)                   | Match timelines (play-by-play), substitutions, match statistics, lineups and formations, and the VAR review process |
| [Rosters, Lineups, and Transfers](https://developer.sportradar.com/soccer/docs/soccer-ig-rosters-lineups-transfers) | Team rosters, match and season lineups, transfers and loans, and missing players and injuries                       |
| [Seasonal Statistics](https://developer.sportradar.com/soccer/docs/soccer-ig-seasonal-stats)                        | Team and player statistics for a season, season leaders, and over/under statistics                                  |
| [Tracking Standings](https://developer.sportradar.com/soccer/docs/soccer-ig-tracking-standings)                     | League tables, group tables, live standings, form standings, and FIFA rankings                                      |
| [Tracking Tournaments](https://developer.sportradar.com/soccer/docs/soccer-ig-tracking-tournaments)                 | Tournament structure, brackets from Season Links, and match data through each stage                                 |
| [Monitoring Data Changes](https://developer.sportradar.com/soccer/docs/monitoring-data-changes)                     | Keeping a store in sync with created, updated, and removed sport events                                             |

<br />

***

## Where to Start

| If you are building                | Start with                      | Then add                                    |
| ---------------------------------- | ------------------------------- | ------------------------------------------- |
| A fixtures or results site         | Fixtures (Schedules)            | Monitoring Data Changes                     |
| A live scoreboard or match tracker | Live Match Updates              | Match Status Workflow, Fixtures (Schedules) |
| A team or player page              | Rosters, Lineups, and Transfers | Seasonal Statistics                         |
| A league table                     | Tracking Standings              | Fixtures (Schedules)                        |
| A cup or tournament experience     | Tracking Tournaments            | Fixtures (Schedules), Live Match Updates    |
| A stats archive                    | Seasonal Statistics             | Historical Data, Monitoring Data Changes    |

<br />

***

## Before You Build

* Confirm coverage for the competitions you care about first: [Data Coverage and Tiers](https://developer.sportradar.com/soccer/docs/soccer-ig-data-coverage-tiers).
* Understand the match lifecycle before wiring live logic: [Match Status Workflow](https://developer.sportradar.com/soccer/docs/soccer-ig-match-status-workflow).
* Set your polling cadences from the [Update Frequencies](https://developer.sportradar.com/soccer/docs/soccer-ig-update-frequencies) chart.
* Real-time products should read [Push Feeds](https://developer.sportradar.com/soccer/docs/soccer-ig-push) for the streaming option.
