---
source_url: https://fantasy.premierleague.com/api/bootstrap-static/
archived_url: https://web.archive.org/web/20261130000010/https://fantasy.premierleague.com/api/bootstrap-static/
source_type: curated
upstream_version: null
crawled_at: 2026-11-30
---

# FPL identity: element id vs code, team id vs code, and season resets

Observed on 2026-11-30 (season 2026/27). FPL documents none of its identifiers.
This page states what the responses, FPL's own web app and a public archive of
past seasons show.

## Player IDs: element id and code

A player has two numeric identifiers in bootstrap-static:

| JSON path | Observed type | Use |
|---|---|---|
| `elements[].id` | number | Season element ID: 1 to 675 on the observed date |
| `elements[].code` | number | Player code, unique per player, the same across seasons |
| `elements[].opta_code` | string | The letter p followed by `code`, for all 675 players |
| `elements[].photo` | string | `code` followed by .jpg, for all 675 players |
| `elements[].has_temporary_code` | boolean | The code is temporary (false for all 675) |

Use `id` within one season: every other endpoint (element-summary, the live
endpoint, picks, transfers, fixture stats) refers to players by it. Use `code` to
follow a player across seasons: `history_past[].element_code` in element-summary
equalled the player's `code` in each of five past seasons.

FPL names the field `opta_code`, but does not document what it refers to. The
field name and value are all the API shows; this page does not claim it is an Opta
player ID in any particular feed. The Reep register snapshot that
`resolve_entity` reads (specs/reep in this repository) lists no FPL identifier, so
match FPL players to other providers by name, club and date of birth, and check
the result.

## Element IDs reset each season

Element IDs are reassigned each season. The evidence is the public
[vaastav/Fantasy-Premier-League](https://github.com/vaastav/Fantasy-Premier-League/tree/7ca01d3821a68ced454cd1f2195be40ed697629b/data)
archive, which saved `players_raw.csv` from bootstrap-static each season, compared
on 2026-11-30:

- Of 534 players with the same `code` in 2024-25 and 2025-26, 533 had a different
  `id`.
- Of 483 players with the same `code` in 2025-26 and the live 2026/27 response,
  478 had a different `id`.

Never store an element `id` without the season. Key long-lived records on `code`.

## Team IDs: id, code and pulse_id

| JSON path | Observed type | Use |
|---|---|---|
| `teams[].id` | number | Season team ID, 1 to 20 |
| `teams[].code` | number | Team code, the same across seasons |
| `teams[].pulse_id` | number | A third team number |
| `elements[].team` | number | Season team ID |
| `elements[].team_code` | number | Team code; matched `teams[].code` for every player |

On the observed date the 20 team IDs followed alphabetical order of `teams[].name`.
The same archive's `master_team_list.csv` shows a club's team ID changing between
seasons: Brentford was 3 in 2021-22 and 4 in 2022-23. So `teams[].id` is a
season ID; use `teams[].code` across seasons. FPL does not document `pulse_id`.

Fixtures, `history[].opponent_team`, `favourite_team` and set-piece notes use the
season team ID.

## Fixture IDs

Fixtures have `id` (1 to 380 in the season, used by element-summary and the live
endpoint), `code` (a larger number) and `pulse_id`. FPL documents none of them.
Treat the fixture `id` as a season ID, like the element and team IDs. It was not
compared across seasons.

## Photos and badges in FPL's web app

FPL's own web app (its JavaScript bundle, read 2026-11-30) builds image URLs from
the codes, not from the season IDs:

- Player photo: `https://resources.premierleague.com/premierleague25/photos/players/110x140/{code}.png`,
  or `placeholder.png` in the same folder when `has_temporary_code` is true. The
  URL for one observed code returned an image (HTTP 200, image/png).
- Club badge: `https://resources.premierleague.com/premierleague25/badges/{code}.svg`,
  using `teams[].code` (badges-alt for the dark theme). The URL for one observed
  team code returned an SVG.

The path segment premierleague25 is what the bundle used on the observed date. The
`photo` field's .jpg name does not match the .png the web app requests. These URLs
are not an API, and the images are Premier League content.

## Entry and league IDs

Entry IDs and league IDs number manager entries and leagues. Entry 1 and league 314
(the Overall league) answered on the observed date. Whether entry IDs are reused
across seasons was not tested.
