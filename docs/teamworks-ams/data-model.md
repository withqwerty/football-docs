---
source_type: curated
source_url: https://docs.ams.teamworksapp.com/docs/understanding-ams-data-structures.md
archived_url: https://web.archive.org/web/20261130235148/https://docs.ams.teamworksapp.com/docs/understanding-ams-data-structures.md
upstream_version: Teamworks AMS API 1.0.0 (OpenAPI 3.1.0); guide page updatedAt 2026-05-13
crawled_at: 2026-12-09
---

# Teamworks AMS Data Model

## Everything is customer-configured

AMS is a no-code platform. Each club's administrators build their own forms, so the
API has no fixed list of data fields. The "Understanding AMS Data Structures" guide
says "you will not find terms like 'Training Sessions' or 'Athlete Classifications'
anywhere in this documentation, because those are labels your organisation has
applied to generic AMS constructs".

- Forms and fields are named by the customer. One club's `"GPS Session"` form is
  another's `"Catapult Data"` (the guide's example).
- The v1 calls address forms and fields **by exact name**. The guide says names are
  case-sensitive and must match the AMS builder.
- The v3 calls address forms by numeric ID (`formId`, `form_id`). The "Pushing Data
  to AMS" recipe says a form ID "is stable for the life of the form".
- To learn a site's forms, call `GET /api/v3/forms/summaries` (every form the
  account can access, with `id` and `type`), then
  `GET /api/v3/forms/{form_type}/{form_id}` for one form's sections and field
  definitions. The spec gives no schema for either response.
- Calculated fields can derive values from earlier events (the "Bulk Importing
  Events" recipe names rolling averages, season totals and ACWR). Saving an event
  starts recalculation.

So a client must discover form and field names per site; this index cannot list
them.

## Users and groups

From the same guide: "Every piece of data in AMS is saved against a User." Users are
athletes and staff alike.

- Users belong to **groups**. A user is an athlete in some groups and a coach in
  others, and also has **roles**. `groupsAndRoles` holds `athleteGroups`,
  `coachGroups` and `role`, each an array of `GroupSummary` (`id`, `name`).
- Groups form a hierarchy: `POST /api/v2/subgroup/save` sets a parent
  (`parentGroupId`, `subgroupId`), and `GET /api/v3/group-athletes/top-level` lists
  groups with no parent.
- What an API account can read depends on the groups it coaches.
- `POST /api/v1/adduser` creates **inactive** users, who can have data saved
  against them but cannot log in. `POST /api/v2/person/save` can set `active`.
- The "Managing User Accounts at Scale" recipe says updates through
  `POST /api/v2/person/save` must send back the `__mtime__` value from the last
  read; a save is rejected if the user changed in between.
- That recipe also says "you cannot create or rename groups or roles via the API",
  but the reference documents `POST /api/v2/group/save` ("Creates or updates a
  group"). The two pages disagree.

## The three form types

All data sits in one of three form types. The type sets which calls apply.
`form_type` path values are `event`, `profile` and `database`.

| Type | What it holds (from the guide) | Saved against | Read | Write |
|---|---|---|---|---|
| Event | "time-stamped records saved against a user", for example training sessions, wellness checks, GPS sessions, injury assessments | a user, with start and finish date and time | `POST /api/v1/synchronise`, `POST /api/v1/eventsearch`, `POST /api/v1/filteredeventsearch`, `GET /api/v3/forms/event/{formId}/data/{dataId}` | `POST /api/v1/eventimport`, `POST /api/v1/eventsimport`, `PATCH /api/v3/forms/event/{formId}/data/{dataId}` |
| Profile | "only one record per user"; no entry date; for data that does not change over time (the guide names emergency contacts, passport details, shoe size) | a user, one record per form | `POST /api/v1/profilesearch` | `POST /api/v1/profileimport`, `POST /api/v3/forms/profile/{formId}/data` |
| Database | "managed lookup lists", for example injury types, exercise names, medication codes; other forms use them as a question type | the application, not a user or date | `POST /api/v2/userdefineddatabase/findTableByDatabaseFormId`, `POST /api/v2/userdefineddatabase/findById` | `POST /api/v2/userdefineddatabase/save` |

Facts that change how data is written:

- Events: many events of one form can exist per user, and one event can have many
  rows ("multi-row entry").
- `POST /api/v1/eventimport` with `existingEventId` **replaces** the event: the
  "Pushing Data to AMS" recipe says "any fields or rows you omit will be cleared".
  `PATCH /api/v3/forms/event/{formId}/data/{dataId}` changes only the fields sent.
- Profile writes overwrite the whole record. "There is no merge."
- Database entries: `entryMode` `0` with `id` `-1` creates; `entryMode` `1` with an
  existing `id` updates.
- Elsewhere, "When saving a new object, set the `id` field to `-1`. Using a specific
  ID may override an existing object." (spec description).

## Writing event and profile values: rows and pairs

v1 writes (`POST /api/v1/eventimport`, `POST /api/v1/eventsimport`,
`POST /api/v1/profileimport`) send a `rows` array of `EventRow`: a `row` index
(0-based) and `pairs` of `key` (the exact field name) and `value`.

- Every `value` is a string, "even for fields that look numeric".
- A file field's value is `{file_id}|{file_name}` from
  `POST /api/v2/fileupload/getUploadStatus`. The ID alone links the file but leaves
  it unnamed in the AMS app.
- The v1 event body also has `formName`, `startDate`, `finishDate`, `startTime`,
  `finishTime`, `userId` (an object holding the integer `userId`),
  `enteredByUserId` (defaults to the API account) and `existingEventId`.

Other writes use different shapes:

- `POST /api/v3/forms/profile/{formId}/data`: `rows` is an object keyed by row index
  as a string (`"0"`), each an object of field name to value. `@type` must be the
  literal `"Profile"`; `formId` and `userId` are strings.
- `POST /api/v2/userdefineddatabase/save`: `event.rows` is an object keyed by row
  index; `entryMode`, `applicationId`, `formId` and `id` are strings.
- `PATCH /api/v3/forms/event/{formId}/data/{dataId}`: `data` is an object of field
  name to value. The spec calls this schema "best-effort".

<!-- generated:teamworks-ams-schema-eventrow start -->
| Field | Type | Description |
| --- | --- | --- |
| `row` | `integer` | Row index (0-based). Use multiple rows for forms that support multi-row entry. |
| `pairs` | array of `object` |  |

Each `pairs` item is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `key` | `string` | The exact field name as configured in the AMS form builder |
| `value` | `string` | The value to set for this field. For file fields, use `{file_id}\|{file_name}` as returned by `getUploadStatus`. |
<!-- generated:teamworks-ams-schema-eventrow end -->

## Reading event and user data back

The spec gives the paging fields of the read responses but not the records. What the
guides show, read on 2026-11-30:

| Call | Records | Change tracking |
|---|---|---|
| `POST /api/v1/synchronise` | `export.events`, each with an `id` (the "Error Handling" guide and the sync recipe) | `idsOfDeletedEvents`; `lastSynchronisationTimeOnServer` |
| `POST /api/v1/usersynchronise` | `users`, each keyed by `userId` in the sync recipe | `mergedUsers` (each with `oldId` and `newId`); `idsOfDeletedUsers` (only for IDs sent in `userIds`); `lastSynchronisationTimeOnServer` |
| `POST /api/v1/eventsearch` | `events`, each with an integer `id` (spec) | none; `nextCursor` |
| `POST /api/v1/usersearch` | `results`, one entry per query with `search` and `results`; `groupsAndRoles` only when one user is returned (spec) | none |
| `GET /api/v3/users` | `objects` (`id`, names, `username`, `emailAddress`, `dateOfBirth`, `sex`, `avatarId`, `organisationId`), `totalCount`, `message` (spec) | none |

The field names inside an event record, other than `id`, are not documented. File
attachments appear in an event's `attachmentUrl` array as objects with
`attachmentUrl`, `name` and `description` (from the "(v2) Download a File" page).
A coach account's user sync does not return users who were removed from the coach's
groups but are still on the server; the reference says to use
`POST /api/v1/listgroups` and `POST /api/v1/groupmembers` for those.

## Date and time formats

The formats differ by call. From the spec's field descriptions:

| Where | Format | Spec example |
|---|---|---|
| Event `startDate`, `finishDate` (v1 import and search) | `dd/MM/yyyy` (also written `dd/mm/yyyy`) | `30/04/2026` |
| Event `startTime`, `finishTime` | `h:mm AM/PM` | `9:00 AM` |
| `dob` (`POST /api/v1/adduser`, `POST /api/v1/edituser`) | `dd/mm/yyyy` | `01/01/2000` |
| `dateOfBirth` (v2 and v3 users) | `yyyy-MM-dd` | `2000-07-10` |
| `currentDateOnClient` (session step 1) | `DD-MM-yyyy HH:mm` | `30-04-2026 09:00` |
| `clientTime` (session step 2) | `YYYY-MM-DDTHH:mm` | `2026-04-30T09:00` |
| `lastSynchronisationTimeOnServer` | a number | `1714000000000` |

The login page says dates in responses are "human-readable strings (e.g.
`"30/04/2026"`) — not ISO 8601 or Unix timestamps". If `finishTime` is left out of a
single event import, it "defaults to one hour after `startTime`". Time zones are not
documented beyond the `timezone` field on the login user object.

## Shared schemas

The spec's component schemas. Most request and response bodies are defined inline
instead; their fields are listed under each call in Teamworks AMS API endpoints.

### `GroupSummary`

<!-- generated:teamworks-ams-schema-groupsummary start -->
| Field | Type |
| --- | --- |
| `id` | `integer` |
| `name` | `string` |
<!-- generated:teamworks-ams-schema-groupsummary end -->

### `SuccessMessage`

The body of `POST /api/v1/edituser` on success.

<!-- generated:teamworks-ams-schema-successmessage start -->
| Field | Type |
| --- | --- |
| `message` | `string` |
| `state` | `string` |
<!-- generated:teamworks-ams-schema-successmessage end -->

### `PhoneNumber`

Items of `phoneNumbers` on `POST /api/v1/edituser`. The spec lists no allowed
values for `type`; its example is `OTHER`.

<!-- generated:teamworks-ams-schema-phonenumber start -->
| Field | Type | Description |
| --- | --- | --- |
| `type` | `string` |  |
| `countryCode` | `string` |  |
| `prefix` | `string` | **Personal data.** |
| `number` | `string` | **Personal data.** |
<!-- generated:teamworks-ams-schema-phonenumber end -->

### `Address`

Items of `addresses` on `POST /api/v1/edituser`. The spec lists no allowed values
for `type`; its example is `ALTERNATIVE`.

<!-- generated:teamworks-ams-schema-address start -->
| Field | Type | Description |
| --- | --- | --- |
| `type` | `string` |  |
| `address` | `string` | **Personal data.** |
| `suburb` | `string` | **Personal data.** |
| `city` | `string` | **Personal data.** |
| `country` | `string` |  |
| `postcode` | `string` | **Personal data.** |
<!-- generated:teamworks-ams-schema-address end -->

### `ErrorV3`

The error body of v3 calls.

<!-- generated:teamworks-ams-schema-errorv3 start -->
| Field | Type |
| --- | --- |
| `status` | `integer` |
| `href` | `string` |
| `errors` | array of `object` |

Each `errors` item is an object with these fields:

| Field | Type | Nullable |
| --- | --- | --- |
| `errorCode` | `string` |  |
| `message` | `string` |  |
| `metaData` | `object` | yes |
<!-- generated:teamworks-ams-schema-errorv3 end -->

### `PersonV2`

A person record from `POST /api/v2/person/get`, read from its `objects` array.
`POST /api/v2/person/delete` takes one unchanged under `obj`, so `__mtime__` must
be kept. The spec allows other fields than these (`additionalProperties`).

<!-- generated:teamworks-ams-schema-personv2 start -->
| Field | Type | Format | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | `integer` |  | yes | The numeric AMS person ID. |
| `__mtime__` | `integer` | `int64` | yes | Record modification timestamp used for concurrency checks. |
| `username` | `string` |  |  | **Personal data.** The person's login username. |
| `firstName` | `string` |  |  | **Personal data.** The person's first name. |
| `lastName` | `string` |  |  | **Personal data.** The person's last name. |
| `emailAddress` | `string` |  |  | **Personal data.** The person's email address. |
| `active` | `boolean` |  |  | Whether the person's account is active. |
<!-- generated:teamworks-ams-schema-personv2 end -->

### `RpcErrorV2`

The failure body of `POST /api/v2/person/get` and `POST /api/v2/person/delete`. It
comes with HTTP 200, so check `__is_rpc_exception__` before reading the result.

<!-- generated:teamworks-ams-schema-rpcerrorv2 start -->
| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `__is_rpc_exception__` | `boolean` | yes | When true, the request failed regardless of HTTP status. |
| `type` | `string` |  | The RPC exception type. |
| `value` | `object` |  | Exception details, when supplied by the server. |
<!-- generated:teamworks-ams-schema-rpcerrorv2 end -->
