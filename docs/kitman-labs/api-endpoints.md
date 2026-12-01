---
source_type: curated
source_url: https://www.kitmanlabs.com/wp-content/uploads/2025/05/KL_API_Endpoints_2.pdf
archived_url: https://web.archive.org/web/20261130234823/https://www.kitmanlabs.com/wp-content/uploads/2025/05/KL_API_Endpoints_2.pdf
upstream_version: "KL_API_Endpoints_2.pdf (5 pages, PDF created 2026-06-12)"
crawled_at: 2026-11-30
---

# Kitman Labs API Endpoints

## About this endpoint list

Kitman Labs publishes one public list of its API endpoints: a five-page PDF headed
"API Endpoints" under the iP: Intelligence Platform logo,
https://www.kitmanlabs.com/wp-content/uploads/2025/05/KL_API_Endpoints_2.pdf
(read 2026-11-30; the PDF's creation date is 2026-06-12).

The PDF gives, for each endpoint, the HTTP method, the path and a short name. It
gives no base URL, parameters, request bodies or response schemas. Those are in
the customer documentation, which is not public (see Kitman Labs API access).

The tables below copy every endpoint in the PDF, in its order. Paths are as printed,
with line breaks removed. The PDF has 68 entries in four sections: 62 `GET`, 3
`POST`, 1 `PUT` and 2 `PATCH`. Two entries repeat other paths (see "Injury
occurrences" below), so there are 66 distinct method and path pairs.

All paths start with `/api/external/`. Most are scoped by
`/organisations/{organisation_id}/`; some are scoped by
`/associations/{association_id}/`. The PDF uses the British spelling
`organisations` in paths.

## Core platform: athlete users

Section "Core Platform Endpoints". The PDF describes the group as "Information about
registered athletes."

| Method | Path | Name in the PDF |
|---|---|---|
| `GET` | `/api/external/associations/{association_id}/athlete_users` | List athlete users by association |
| `GET` | `/api/external/associations/{association_id}/athlete_users/{athlete_user_id}` | Get athlete user by association |
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users` | List athlete users |
| `POST` | `/api/external/organisations/{organisation_id}/athlete_users` | Add athlete user |
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{id}` | Get athlete user |
| `PUT` | `/api/external/organisations/{organisation_id}/athlete_users/{id}` | Update athlete user |
| `PATCH` | `/api/external/organisations/{organisation_id}/athlete_users/{id}/activate` | Activates athlete user |
| `PATCH` | `/api/external/organisations/{organisation_id}/athlete_users/{id}/deactivate` | Deactivate athlete user |

## Core platform: questionnaires

Group description: "Forms and structured questions used for data collection."

| Method | Path | Name in the PDF |
|---|---|---|
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_user_id}/questionnaires` | List questionnaires by athlete |
| `POST` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_user_id}/questionnaires` | Add questionnaire |
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_user_id}/questionnaires/{questionnaire_id}` | Get questionnaire |

## Core platform: staff, squads and positions

Group descriptions: staff, "Details about staff members."; squads, "Team and squad
information."; positions, "Player position data."

| Group | Method | Path | Name in the PDF |
|---|---|---|---|
| Staff | `GET` | `/api/external/organisations/{organisation_id}/staff/{id}` | Get staff user |
| Staff | `GET` | `/api/external/organisations/{organisation_id}/staff` | List staff users |
| Squads | `GET` | `/api/external/organisations/{organisation_id}/squads/{id}` | Get squad |
| Squads | `GET` | `/api/external/organisations/{organisation_id}/squads` | List squads |
| Positions | `GET` | `/api/external/organisations/{organisation_id}/positions` | List positions |
| Positions | `GET` | `/api/external/organisations/{organisation_id}/positions/{id}` | Get position |

## Core platform: questionnaire answers and templates

Group description: "Responses to questionnaires and predefined templates."

| Method | Path | Name in the PDF |
|---|---|---|
| `GET` | `/api/external/organisations/{organisation_id}/squads/{squad_id}/questionnaire_templates/{questionnaire_template_id}/answers` | List answers by questionnaire template |
| `GET` | `/api/external/organisations/{organisation_id}/questionnaire_templates` | List questionnaire templates |
| `GET` | `/api/external/organisations/{organisation_id}/questionnaire_templates/{id}` | Get questionnaire template |

## Core platform: training variables and organisations

Group descriptions: training variables, "Key training attributes."; organizations,
"Details about organizations using the platform."

| Group | Method | Path | Name in the PDF |
|---|---|---|---|
| Training variables | `GET` | `/api/external/organisations/{organisation_id}/training_variables/{id}` | Get training variable |
| Training variables | `GET` | `/api/external/organisations/{organisation_id}/training_variables` | List training variables |
| Organizations | `GET` | `/api/external/organisations/{id}` | Get organisation |
| Organizations | `GET` | `/api/external/organisations` | List organisations |

## Core platform: training variable answers

Group description: "Data related to training variable responses."

| Method | Path | Name in the PDF |
|---|---|---|
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_user_id}/training_variable_answers` | List training variable answers by athlete |
| `POST` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_user_id}/training_variable_answers` | Add training variable answers |
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_user_id}/training_variable_answers/{training_variable_answer_id}` | Get training variable answer by athlete |
| `GET` | `/api/external/organisations/{organisation_id}/training_variable_answers` | List training variable answers |
| `GET` | `/api/external/organisations/{organisation_id}/training_variable_answers/{training_variable_answer_id}` | Get training variable answer |
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_user_id}/questionnaires/{questionnaire_id}/training_variable_answers` | Get training variable answers by questionnaire |

## Performance medicine: illnesses and injuries

Section "Performance Medicine Endpoints" ("These endpoints handle medical and
health-related data"). The medical paths use `{athlete_id}`, not
`{athlete_user_id}`.

| Group in the PDF | Method | Path | Name in the PDF |
|---|---|---|---|
| Illness/Illnesses Occurrences | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/illness_occurrences/{id}` | Get illness occurrence |
| Illness/Illnesses Occurrences | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/illness_occurrences` | List illness occurrences |
| Illness/Illnesses | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/illnesses/{id}` | Get illness |
| Illness/Illnesses | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/illnesses` | List illnesses |
| Injury/Injuries | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/injuries/{id}` | Get injury |
| Injury/Injuries | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/injuries` | List injuries |

Group descriptions: illness occurrences, "Recorded instances of illnesses.";
illnesses, "Medical conditions affecting athletes."; injuries, "Injuries tracked
within the system."

## Performance medicine: injury occurrences

The PDF has a group "Injury/Injuries Occurrences" ("Specific injury events affecting
athletes."). Its two entries are printed with the same names and paths as the
illness occurrence group:

| Method | Path as printed | Name as printed |
|---|---|---|
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/illness_occurrences/{id}` | Get illness occurrence |
| `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/illness_occurrences` | List illness occurrences |

The PDF does not list an `injury_occurrences` path of its own. The segment
`injury_occurrences/{injury_occurrence_id}` appears only inside the conditional
answers path (below). Whether the API has get and list endpoints for injury
occurrences is not public.

## Performance medicine: chronic issues, issue statuses and availability

| Group in the PDF | Method | Path | Name in the PDF |
|---|---|---|---|
| Chronic Issues | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/chronic_issues/{id}` | Get chronic issue |
| Chronic Issues | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/chronic_issues` | List chronic issues |
| Issue Statuses | `GET` | `/api/external/organisations/{organisation_id}/issue_statuses` | List issue statuses |
| Issue Statuses | `GET` | `/api/external/organisations/{organisation_id}/issue_statuses/{id}` | Get issue status |
| Athlete Availabilities | `GET` | `/api/external/organisations/{organisation_id}/athletes/availabilities` | List athlete availabilities |
| Chronic Issues Occurrences | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/chronic_issue_occurrences/{id}` | Get chronic issue occurrence |
| Chronic Issues Occurrences | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/chronic_issue_occurrences` | List chronic issue occurrences |
| Conditional Answers | `GET` | `/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/injury_occurrences/{injury_occurrence_id}/conditional_answers` | List conditional answers by injury occurrence |

Group descriptions: chronic issues, "Long-term medical concerns."; issue statuses,
"Status updates for medical conditions or injuries."; athlete availabilities,
"Records of athlete participation availability."; chronic issue occurrences,
"Tracking of chronic issue events."; conditional answers, "Logic-based responses
used in assessments."

The availability path uses `athletes`, not `athlete_users`, and takes no athlete
ID.

## Coaching and performance: sessions

Section "Coaching & Performance Endpoints" ("These endpoints focus on training and
performance tracking").

| Group in the PDF | Method | Path | Name in the PDF |
|---|---|---|---|
| Sessions Participants | `GET` | `/api/external/organisations/{organisation_id}/sessions/{session_id}/participants` | List participants by session |
| Sessions Participants | `GET` | `/api/external/organisations/{organisation_id}/sessions/participants` | List participants |
| Sessions | `GET` | `/api/external/organisations/{organisation_id}/sessions` | List sessions |
| Sessions | `GET` | `/api/external/organisations/{organisation_id}/sessions/{id}` | Get session |

Group descriptions: session participants, "Athletes or staff involved in
sessions."; sessions, "Training or match sessions."

## Coaching and performance: third-party sources and metrics

| Group in the PDF | Method | Path | Name in the PDF |
|---|---|---|---|
| Metric Names | `GET` | `/api/external/organisations/{organisation_id}/third_party_sources/{third_party_source_id}/metric_names` | List metric names |
| Metric Names | `GET` | `/api/external/organisations/{organisation_id}/squads/{squad_id}/third_party_sources/{third_party_source_id}/metric_names` | List metric names by squad |
| Third-Party Sources | `GET` | `/api/external/organisations/{organisation_id}/third_party_sources` | List third party sources by organisation |
| Third-Party Sources | `GET` | `/api/external/organisations/{organisation_id}/squads/{squad_id}/third_party_sources` | List third party sources by squad |
| Third-Party Metrics | `GET` | `/api/external/organisations/{organisation_id}/squads/{squad_id}/third_party_metrics` | List third party metrics |

Group descriptions: metric names, "Names of recorded performance metrics.";
third-party sources, "Data sources for performance tracking."; third-party
metrics, "External performance metrics integrated into the system (i.e GPS,
Vald)".

## League operations: fixtures

Section "League Operations Endpoints" ("These endpoints track official league
operations and schedules"). Group description: "Match and event schedules."

| Method | Path | Name in the PDF |
|---|---|---|
| `GET` | `/api/external/associations/{association_id}/fixtures/{id}/activities` | List association fixture activities |
| `GET` | `/api/external/associations/{association_id}/fixtures/{fixture_id}/lineups` | List association lineups |
| `GET` | `/api/external/associations/{association_id}/fixtures/{id}` | Get association fixture |
| `GET` | `/api/external/associations/{association_id}/fixtures` | List association fixtures |
| `GET` | `/api/external/organisations/{organisation_id}/fixtures/{fixture_id}/activities` | List organisation fixture activities |
| `GET` | `/api/external/organisations/{organisation_id}/fixtures/{fixture_id}/lineups` | List organisation lineups |
| `GET` | `/api/external/organisations/{organisation_id}/fixtures/{id}` | Get organisation fixture |
| `GET` | `/api/external/organisations/{organisation_id}/fixtures` | List organisation fixtures |

The association activities path uses `{id}` for the fixture; the organisation
activities path uses `{fixture_id}`.

## League operations: fixture participants and competitions

Group descriptions: fixtures participants, "Players and staff involved in
matches."; competitions, "Tournament or league event data."

| Group in the PDF | Method | Path | Name in the PDF |
|---|---|---|---|
| Fixtures Participants | `GET` | `/api/external/organisations/{organisation_id}/fixtures/{fixture_id}/participants` | List organisation participants by fixture |
| Fixtures Participants | `GET` | `/api/external/associations/{association_id}/fixtures/{fixture_id}/participants` | List association participants by fixture |
| Fixtures Participants | `GET` | `/api/external/organisations/{organisation_id}/fixtures/participants` | List organisation fixtures participants |
| Competitions | `GET` | `/api/external/organisations/{organisation_id}/squads/{squad_id}/competitions` | List competitions |
| Competitions | `GET` | `/api/external/organisations/{organisation_id}/squads/{squad_id}/competitions/{id}` | Get competition |

Competitions are listed per squad, not per association.

## What the endpoint list does not say

- No base URL or host.
- No query parameters, so no documented filters by date, squad or athlete on the
  list endpoints, and no pagination.
- No request or response bodies, so no field names, types, enums or ID formats.
- Which endpoints each Solution or role unlocks. The product page says access
  follows the organisation's enabled Solutions; the PDF does not map endpoints to
  Solutions.
- Rate limits, errors and versioning.
