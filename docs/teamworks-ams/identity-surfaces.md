---
source_type: curated
source_url: https://docs.ams.teamworksapp.com/llms.txt
archived_url: https://web.archive.org/web/20261130235040/https://docs.ams.teamworksapp.com/llms.txt
upstream_version: Teamworks AMS API 1.0.0 (OpenAPI 3.1.0, assembled from the reference pages)
crawled_at: 2026-11-30
---

# Teamworks AMS Identity Surfaces

## ID fields in the Teamworks AMS API

From the reference pages' OpenAPI documents, read on 2026-11-30. Every ID is local to
one customer site; none is shared between sites.

| Entity | Field | Type in the spec | Where it appears |
|---|---|---|---|
| User | `userId` | `integer` | v1 bodies (`POST /api/v1/edituser`, groups and roles calls, `userIds` filters); inside a `userId` object on v1 event and profile imports; path parameter of the v3 history calls |
| User | `id` | `integer` (v2 delete, v3 list, login `user.id`) or `string` (`person.id` on `POST /api/v2/person/save`, `-1` to create) | v2 and v3 user calls |
| User | `uuid` | `string` | `POST /api/v1/adduser` ("Optional UUID to assign to the user"), `POST /api/v1/edituser`, `POST /api/v2/person/save`; a lookup key on `POST /api/v1/usersearch` |
| User | `username` | `string` | login, user create and edit, user search; v1 `listgroups` sends the caller's own username as `name` |
| User | `emailAddress` | `string` | user create and edit, user search; on `POST /api/v1/adduser` it "Must be unique across the system" |
| Group | `id` | `integer` | `GroupSummary`, `POST /api/v2/group/save` (`-1` to create); `group_id` path parameter on v3 |
| Group | `name` | `string` | `GroupSummary`; `POST /api/v1/groupmembers` looks a group up by its exact name |
| Role | `id`, `name` | `integer`, `string` | `GroupSummary` items in `groupsAndRoles.role` |
| Application (site) | `applicationId` | `integer` in the login response; `string` in database and v3 profile writes | returned by `POST /api/v2/user/loginUser`; sent on some v2 writes |
| Form | `formName` / `formNames` | `string` | v1 event and profile calls, by exact name |
| Form | `formId`, `form_id`, `databaseFormId` | `integer` (path), `string` in some bodies | v3 forms, events and profiles; database reads |
| Event | `id` / `eventId` / `existingEventId` / `dataId` | `integer` (search results, `deleteevent`, v3 path), `string` (`existingEventId`, `eventIds` on `POST /api/v2/event/deleteAll`) | read from sync or search, sent to update or delete |
| Database entry | `id` | `integer` (find, delete) or `string` (save, `-1` to create) | v2 database calls |
| File | `id`, `name` | `integer`, `string` | `POST /api/v2/fileupload/getUploadStatus`; written to a field as `{id}\|{name}` |
| Dashboard | `id` | `integer` | v3 dashboard calls; the builder ID, with a separate published ID |
| Avatar, organisation | `avatarId`, `organisationId` | `integer` | `GET /api/v3/users` response |

## Which user identifier to store

- `userId` (or `id`) is the key the data calls use. User sync can **merge** two
  users: `mergedUsers` gives `oldId` and `newId`, and the reference says the old ID
  "no longer exists". A client that stores user IDs must apply merges.
- Deleted users come back in `idsOfDeletedUsers`, but only for IDs the client sent in
  `userIds`.
- `uuid` is a field the customer (or an integration) can set on create. The spec does
  not say whether AMS fills it when it is left out, or its format. Its name and
  description suggest an external key, but the documentation does not call it one.
- `username` is the login name. The spec does not say whether it is unique.
  `emailAddress` must be unique "across the system".
- Event IDs are strings in some calls and integers in others. The delete-many page
  says "Event IDs must be provided as **strings**, not integers".

## Forms by name or by ID

v1 calls name forms and fields as text, exactly as the site's builder shows them, so a
renamed form breaks a v1 integration. v3 calls take the numeric form ID instead. Field
keys are names in both. Form and field names are chosen by each club; the same
concept has different names on different sites.

## Joining Teamworks AMS data to football data providers

The API holds no football provider IDs, and no match, fixture, competition or club
IDs. Events carry only dates and times (`startDate`, `startTime`, `finishDate`,
`finishTime`) and the user they belong to. The documentation describes no external-ID
field, other than the optional `uuid` on users.

To join AMS data to match or tracking data, a club needs its own mapping:

- Players: map `userId` (or a `uuid` the club sets) to its player IDs from the data
  provider.
- Matches: match event dates and times to fixtures, or store a fixture ID in a field
  of the club's own form. Whether a form has such a field depends on how the club
  built it.
