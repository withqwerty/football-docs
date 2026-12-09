---
source_url: https://proud-island-049eed003.2.azurestaticapps.net/
archived_url: https://web.archive.org/web/20261209145916/https://proud-island-049eed003.2.azurestaticapps.net/
source_type: curated
upstream_version: null
crawled_at: 2026-12-09
---

# TransferRoom Scout API

## What Scout returns

Scout is TransferRoom's scouting workflow product. The API exports a club's own
scouting reports and assignments: "All Scout data is scoped to your own club".

| Item | Value |
|---|---|
| Base URL | `https://api.scout.transferroom.com/api/v1/External` |
| Sign in | `POST /Auth/Token`, the same sign-in as Recruitment Intelligence (see [api-access.md](api-access.md)) |
| Access | "exclusive to Scout API Subscribers" |

| Method | Path | Returns |
|---|---|---|
| `GET` | `/Scout/PlayerReport` | Player scouting reports |
| `GET` | `/Scout/MatchReport` | Match scouting reports |
| `GET` | `/Scout/PlayerAssignment` | Player scouting assignments |
| `GET` | `/Scout/MatchAssignment` | Match scouting assignments |

## Paging

All four endpoints page the same way:

| Parameter | Meaning |
|---|---|
| `page` | Page number. The first page is 1. A value below 1 gives a `400` response. Default `1`. |
| `pageSize` | Results per page, from 1 to 500. Default `100`. |

The response is `{ "items": [...], "page", "pageSize", "totalCount" }`.
`totalCount` is the number of results across all pages; request pages until you
have that many items.

## Incremental pulls

Each endpoint takes `updatedAtFrom` and `updatedAtTo`: a UTC date and time, for
example `2026-11-04T10:00:00Z`. Both bounds are inclusive. A `updatedAtTo` earlier
than `updatedAtFrom` gives a `400` response. With either filter, results are
ordered by `updatedAt`, then by ID.

The documented procedure:

1. Keep the latest `updatedAt` you receive.
2. Start the next pull with `updatedAtFrom` set to that time.
3. Match records to your copy by their ID. Records changed at exactly that time
   come back again, so a returned record is an update, not a new record.
4. Run a full pull, with no `updatedAtFrom` or `updatedAtTo`, from time to time.

Limits that make the full pull necessary:

- If a record changes while you pull several pages, the records after it move up
  one place, and one of them can be missed.
- A change to related data does not change `updatedAt`: for example a player's
  name or club, a team, competition or fixture date, or the scout's account
  status. For assignments, a change to the club's assignment attributes in
  settings (renaming or deleting an attribute or an option) also does not change
  it.

Deletions differ by endpoint:

| Endpoint | Deleted records |
|---|---|
| Player reports, player assignments | A record deleted at or after `updatedAtFrom` comes back once, with `deletedAt` set. Remove it from your copy. Without `updatedAtFrom` and `updatedAtTo`, deleted records do not appear. |
| Match reports, match assignments | Deleted records are removed from Scout and the API cannot return them. A record missing from a full pull was deleted. When the match report of an assignment is deleted, an incremental pull does not return the assignment again. |

## Player reports

`GET /Scout/PlayerReport`. Filters: `submittedAtFrom`, `submittedAtTo` (dates),
`updatedAtFrom`, `updatedAtTo`, `page`, `pageSize`.

| Field | Meaning |
|---|---|
| `playerReportId` | Unique ID of the player report. |
| `scoutId`, `scout` | The scout who submitted the report. |
| `submittedAt` | When the report was submitted. |
| `updatedAt` | Last change in UTC: created, edited (any change to fields, ratings or notes) or deleted. |
| `deletedAt` | When the report was deleted, in UTC; null unless deleted. Deleted reports keep their other fields. |
| `notes` | Free-text summary notes on the player. |
| `scoutingType` | How the scout watched the player: `Live`, `Video`, `Data` or `Clips`. Null when not recorded; some older reports loaded from a club's previous system have no value. |
| `playerId` | TransferRoom player ID. Null when the report is on a custom player. |
| `customPlayerId` | ID of a custom player the club created for a player not in the TransferRoom database. Null otherwise. |
| `player`, `birthDate`, `firstPosition`, `secondPosition`, `parentTeamId`, `parentTeam` | Player details, filled in for custom players too. |
| `homeTeamId`, `homeTeam`, `awayTeamId`, `awayTeam`, `matchDate`, `competitionId`, `competition`, `countryId`, `country` | The observed match (flat fields). |
| `fixtures[]` | Every match the report covers. |
| `ratingFields[]` | Structured attribute ratings: `section`, `subSection`, `ratingTemplateName`, `ratingDescription`, `rating`. |
| `textFields[]` | Free-text responses: `section`, `subSection`, `text`. |

`fixtures[]` entries have `fixtureId` and the same match fields as the flat ones.
The array is empty when the report is not linked to a match, and the flat match
fields are then null. When it is not empty, the flat fields repeat the first
entry only, so read `fixtures[]` to get every match.

`rating` is always a string. A rating template can use a numeric scale (`"8"`) or
a named scale (`"Excellent 1"`, `"A"`), so do not assume a number.

## Match reports

`GET /Scout/MatchReport`. Filters: `submittedAtFrom`, `submittedAtTo`,
`updatedAtFrom`, `updatedAtTo`, `page`, `pageSize`.

| Field | Meaning |
|---|---|
| `matchReportId` | Unique ID of the match report. |
| `scoutId`, `scout`, `submittedAt` | The scout and submission time. |
| `updatedAt` | Last change in UTC: when it was written or last edited. |
| `homeTeamId`, `homeTeam`, `awayTeamId`, `awayTeam`, `matchDate`, `competitionId`, `competition`, `countryId`, `country` | The match. |
| `playerRatingFields[]` | One entry per player rated in the match. |

`playerRatingFields[]` entries have `playerId`, `player`, `birthDate`,
`firstPosition`, `secondPosition`, `parentTeamId`, `parentTeam`, `playerNotes` and
`ratings[]` (`name`, `scoreValue`). `playerId` is null when the rated player is
not matched to a TransferRoom player; date of birth and positions are then null
too, but the name, parent club and ratings are given. `scoreValue` is always a
string, numeric or named, as for player reports.

## Player assignments

`GET /Scout/PlayerAssignment`. Filters: `assignedDateFrom`, `assignedDateTo`
(the whole day is included), `updatedAtFrom`, `updatedAtTo`, `page`, `pageSize`.

| Field | Meaning |
|---|---|
| `playerAssignmentId` | Unique ID of the assignment. |
| `assignmentDate` | When the assignment was created, in UTC. Later edits do not change it. |
| `updatedAt` | Last change in UTC: created; deadline, notes, attributes or status changed; or deleted. |
| `deletedAt` | When the assignment was deleted; null unless deleted. A deleted assignment has an empty `attributes` array. |
| `playerId`, `player`, `birthDate`, `firstPosition`, `secondPosition`, `parentTeamId`, `parentTeam` | The player. |
| `assignedScoutId`, `scout` | The assigned scout. |
| `scoutEmail` | Email on the TransferRoom account of the assigned scout, or of the manager when a manager holds the assignment. Still returned after the account is deactivated. |
| `deadline` | Due date, with no time part. |
| `notes` | Notes or instructions. |
| `status` | `Assigned`, `InProgress` or `Completed`. |
| `attributes[]` | Club-configured attributes (below). |

The status changes when a scout saves a report for the assignment: a draft sets
`InProgress` and a submitted report sets `Completed`. A report save that keeps the
status does not change `updatedAt`.

## Match assignments

`GET /Scout/MatchAssignment`. Filters: `matchDateFrom`, `matchDateTo` (when the
match is played), `assignedDateFrom`, `assignedDateTo` (when the assignment was
made), `updatedAtFrom`, `updatedAtTo`, `page`, `pageSize`.

| Field | Meaning |
|---|---|
| `matchAssignmentId` | Unique ID of the assignment. |
| `fixtureId` | Unique ID of the fixture to scout. Null when the assignment uses a custom fixture. |
| `assignmentDate` | When the assignment was created, in UTC. |
| `updatedAt` | See below. |
| `homeTeamId`, `homeTeam`, `awayTeamId`, `awayTeam`, `matchDate`, `competitionId`, `competition`, `countryId`, `country` | The match. |
| `assignedScoutId`, `scout`, `scoutEmail`, `deadline`, `notes`, `status`, `attributes[]` | As for player assignments. |

A match assignment's `updatedAt` is the later of its own last change (created, or
deadline, notes or attributes changed) and the time the assigned scout wrote the
match report that completes it. Editing that report does not change it. If that
report is deleted, the status goes back to `Assigned` and `updatedAt` goes back to
the assignment's own last change, so `updatedAt` can move back in time.

## Assignment attributes

Attributes are configured by each club, so names and options differ between
clubs. Entries are in the club's configured order; the array is empty when no
attributes are set.

| Field | Meaning |
|---|---|
| `attributeId`, `attributeName` | The attribute, for example `Priority`. |
| `optionId`, `label` | The selected option, for example `High`. |
| `color` | Display colour as a 24-bit RGB integer. Convert to hex for CSS: `15026253` becomes `#E5484D`. |

## Identity

`playerId` is the TransferRoom player ID; `customPlayerId` identifies a club-made
player that is not in the TransferRoom database. Use `scoutEmail`, not `scout`,
to match scouts to your own systems: the docs note that "two scouts can share a
name". `fixtureId` is null for custom fixtures, so key match assignments on
`matchAssignmentId`.
