---
source_type: curated
source_url: https://www.kitmanlabs.com/wp-content/uploads/2025/05/KL_API_Endpoints_2.pdf
archived_url: https://web.archive.org/web/20261130234823/https://www.kitmanlabs.com/wp-content/uploads/2025/05/KL_API_Endpoints_2.pdf
upstream_version: "KL_API_Endpoints_2.pdf (5 pages, PDF created 2026-06-12)"
crawled_at: 2026-11-30
---

# Kitman Labs Identity Surfaces

## ID path parameters in the Kitman Labs API

The only public view of Kitman Labs IDs is the path parameters in its endpoint PDF
(read 2026-11-30). The PDF gives no types, formats or examples, so whether an ID is
an integer, a UUID or a string is not public.

| Path parameter | What it identifies (from the path) | Where it appears |
|---|---|---|
| `{association_id}` | An association (the PDF does not define the term) | `/associations/{association_id}/athlete_users`, `/associations/{association_id}/fixtures` |
| `{organisation_id}` | An organisation (the PDF describes organisations as "using the platform") | Nearly every path: `/organisations/{organisation_id}/...` |
| `{athlete_user_id}` | An athlete user | Association athlete user get, questionnaires, training variable answers |
| `{athlete_id}` | An athlete, on medical paths | `/athlete_users/{athlete_id}/illnesses`, `injuries`, `chronic_issues` and their occurrences |
| `{squad_id}` | A squad | Questionnaire template answers, third-party sources and metrics, metric names, competitions |
| `{session_id}` | A training or match session | `/sessions/{session_id}/participants` |
| `{fixture_id}` | A fixture | Lineups, organisation fixture activities, fixture participants |
| `{questionnaire_id}` | A questionnaire | Get questionnaire; training variable answers by questionnaire |
| `{questionnaire_template_id}` | A questionnaire template | Answers by questionnaire template |
| `{training_variable_answer_id}` | A training variable answer | Get training variable answer |
| `{third_party_source_id}` | A connected third-party data source | Metric names |
| `{injury_occurrence_id}` | An injury occurrence | Conditional answers |
| `{id}` | The resource named by the path segment before it | Get endpoints, for example `/organisations/{id}`, `/squads/{id}`, `/fixtures/{id}` |

The "what it identifies" column comes from the path and the endpoint name only.

## Athlete IDs: athlete_user_id and athlete_id

The PDF uses three names for an athlete in a path:

- `{id}` after `athlete_users/` on the organisation athlete user endpoints
- `{athlete_user_id}` on the association athlete user endpoint, questionnaires and
  training variable answers
- `{athlete_id}` on the performance medicine endpoints, which still sit under
  `/athlete_users/`

All three sit in the `athlete_users` path segment, but the PDF does not say they are
the same ID. The availability endpoint uses a different segment,
`/organisations/{organisation_id}/athletes/availabilities`, with no athlete ID in the
path. Confirm with the customer documentation before treating these as one key.

## Organisation and association scope

Two scopes appear in the paths:

- Organisation scope (`/organisations/{organisation_id}/`): athlete users, staff,
  squads, positions, questionnaires, training variables, medical data, sessions,
  third-party data, fixtures and competitions.
- Association scope (`/associations/{association_id}/`): athlete users and
  fixtures (with activities, lineups and participants) only.

The PDF does not say how an association relates to its organisations, or whether
an athlete user ID is the same in both scopes.

## Joining Kitman Labs data to football data providers

The public sources show no field that holds an ID from a football data provider
(such as Opta, StatsBomb or Wyscout) for players, fixtures or competitions. The
response schemas are not public, so it is not known whether such fields exist.

The PDF lists third-party sources and metrics ("External performance metrics
integrated into the system (i.e GPS, Vald)") under `{third_party_source_id}`. How a
metric links back to the source vendor's own athlete or session IDs is not public.

To join Kitman Labs data to match data, plan for a club-maintained mapping from
Kitman athlete, fixture and competition IDs to the other provider's IDs, using
fixture dates and squad lists.

## Personal data in identity fields

Athlete users, staff and medical records are personal and health data. Do not use
names or dates of birth as join keys, and do not copy athlete records into shared
or public places.
