---
source_type: curated
source_url: https://docs.ams.teamworksapp.com/llms.txt
archived_url: https://web.archive.org/web/20261130235040/https://docs.ams.teamworksapp.com/llms.txt
upstream_version: Teamworks AMS API 1.0.0 (OpenAPI 3.1.0, assembled from the reference pages)
crawled_at: 2026-12-09
---

# Teamworks AMS API Endpoints

## Endpoint inventory

All 49 operations in the Teamworks AMS API reference, read on 2026-12-09. The
reference has one page per operation; each page carries an OpenAPI 3.1.0 document
for that operation (`info.version` "1.0.0"). `specs/teamworks-ams/openapi.json`
joins them (see `specs/README.md`).

Every path is relative to the customer's own site URL,
`https://{amsServer}/{amsAppName}`. For example, `POST /api/v1/synchronise` is
called as `https://{amsServer}/{amsAppName}/api/v1/synchronise?informat=json&format=json`.
See Teamworks AMS API access for the server, site name and authentication.

<!-- generated:teamworks-ams-endpoint-inventory start -->
| Method | Path | Tag | Summary | Auth |
|---|---|---|---|---|
| `POST` | `/api/v1/userauthentication` | Authentication | (v1) Authenticate User | HTTP Basic |
| `POST` | `/api/v2/application/getApplicationDescription` | Authentication | (v2) Get Session ID | HTTP Basic |
| `POST` | `/api/v2/user/loginUser` | Authentication | (v2) Authenticate User | HTTP Basic |
| `POST` | `/api/v2/user/logout` | Authentication | (v2) Log Out | v2/v3 session |
| `POST` | `/api/v1/usersynchronise` | Users | (v1) Synchronise Users | HTTP Basic |
| `POST` | `/api/v1/usersearch` | Users | (v1) Search for a User | HTTP Basic |
| `POST` | `/api/v1/adduser` | Users | (v1) Create a User | HTTP Basic |
| `POST` | `/api/v1/edituser` | Users | (v1) Edit a User | HTTP Basic |
| `POST` | `/api/v2/person/save` | Users | (v2) Create or Edit User | v2/v3 session |
| `POST` | `/api/v3/users` | Users | (v3) Create User | v2/v3 session |
| `GET` | `/api/v3/users` | Users | (v3) Get Users | v2/v3 session |
| `POST` | `/api/v2/person/get` | Users | (v2) Get User Records | v2/v3 session |
| `POST` | `/api/v2/person/delete` | Users | (v2) Delete User | v2/v3 session |
| `POST` | `/api/v1/addusergroupsandroles` | Users | (v1) Add to User's Roles and Groups | HTTP Basic |
| `POST` | `/api/v1/removeusergroupsandroles` | Users | (v1) Remove User Groups and Roles | HTTP Basic |
| `GET` | `/api/v3/users/{userId}/history/forms` | Users | (v3) Get User Form History | v2/v3 session |
| `GET` | `/api/v3/users/{userId}/history/dashboards` | Users | (v3) Get User Dashboard History | v2/v3 session |
| `POST` | `/api/v1/listgroups` | Groups | (v1) Get All Groups | HTTP Basic |
| `POST` | `/api/v1/groupmembers` | Groups | (v1) Get Group Members | HTTP Basic |
| `GET` | `/api/v3/group-athletes` | Groups | (v3) Get Groups and Athletes | v2/v3 session |
| `GET` | `/api/v3/group-athletes/{group_id}` | Groups | (v3) Get Group Members | v2/v3 session |
| `GET` | `/api/v3/group-athletes/current` | Groups | (v3) Get Current User's Groups | v2/v3 session |
| `GET` | `/api/v3/group-athletes/top-level` | Groups | (v3) Get Top-Level Groups | v2/v3 session |
| `POST` | `/api/v2/group/save` | Groups | (v2) Create or Edit Group | v2/v3 session |
| `POST` | `/api/v2/subgroup/save` | Groups | (v2) Assign Group as Subgroup | v2/v3 session |
| `GET` | `/api/v3/forms/summaries` | Forms | (v3) Get Forms | v2/v3 session |
| `GET` | `/api/v3/forms/{form_type}/{form_id}` | Forms | (v3) Get Form Schema | v2/v3 session |
| `GET` | `/api/v3/forms/summaries/{form_type}` | Forms | (v3) Get Forms by Type | v2/v3 session |
| `POST` | `/api/v1/synchronise` | Events | (v1) Synchronise Event Data | HTTP Basic |
| `POST` | `/api/v1/eventsearch` | Events | (v1) Search Event Data | HTTP Basic |
| `POST` | `/api/v1/filteredeventsearch` | Events | (v1) Filter Event Data | HTTP Basic |
| `POST` | `/api/v1/eventimport` | Events | (v1) Import Event Data | HTTP Basic |
| `POST` | `/api/v1/eventsimport` | Events | (v1) Bulk Import Event Data | HTTP Basic |
| `POST` | `/api/v1/deleteevent` | Events | (v1) Delete Single Event | HTTP Basic |
| `POST` | `/api/v2/event/deleteAll` | Events | (v2) Delete Multiple Events | v2/v3 session |
| `GET` | `/api/v3/forms/event/{formId}/data/{dataId}` | Events | (v3) Get Single Event Record | v2/v3 session |
| `PATCH` | `/api/v3/forms/event/{formId}/data/{dataId}` | Events | (v3) Update Event Record | v2/v3 session |
| `POST` | `/api/v1/profilesearch` | Profiles | (v1) Get Profile Data | HTTP Basic |
| `POST` | `/api/v1/profileimport` | Profiles | (v1) Import Profile Data | HTTP Basic |
| `POST` | `/api/v3/forms/profile/{formId}/data` | Profiles | (v3) Create or Update Profile Data | v2/v3 session |
| `POST` | `/api/v2/userdefineddatabase/findTableByDatabaseFormId` | Databases | (v2) Get Database | v2/v3 session |
| `POST` | `/api/v2/userdefineddatabase/findById` | Databases | (v2) Get Database Entry | v2/v3 session |
| `POST` | `/api/v2/userdefineddatabase/save` | Databases | (v2) Save Database Entry | v2/v3 session |
| `POST` | `/api/v2/userdefineddatabase/delete` | Databases | (v2) Delete Database Entry | v2/v3 session |
| `GET` | `/x/FileDownloadServlet` | Files | (v2) Download a File | HTTP Basic |
| `POST` | `/fileupload` | Files | (v2) Upload a File | HTTP Basic |
| `POST` | `/api/v2/fileupload/getUploadStatus` | Files | (v2) Retrieve Upload Status and File ID | HTTP Basic |
| `GET` | `/api/v3/dashboards/history/{id}` | Dashboards | (v3) Get Dashboard History | v2/v3 session |
| `GET` | `/api/v3/dashboards/{id}/published-id` | Dashboards | (v3) Get Dashboard Published ID | v2/v3 session |
<!-- generated:teamworks-ams-endpoint-inventory end -->

## Operations the reference mentions but does not document

Some guide pages and operation descriptions name calls that have no reference page,
so they are not in the inventory above and their request shapes are not documented:

- The "Pushing Data to AMS" recipe creates an event through a v3 call, which it names
  "(v3) Create Event Record", by posting to `/api/v3/forms/event/{formId}/data/-1`
  with a flat payload (no `rows` or `pairs`). The reference documents only GET and
  PATCH on that path.
- The description of "(v3) Get Dashboard History" points to a dashboard version
  call at `/api/v3/dashboards/{id}/version/{versionId}`. It has no reference page.
- The "API Versions" guide lists "Retrieving event change history" under v3, but no
  reference page documents an event history call.
- The same guide says a v4 API "is in development, designed as a fully public REST
  API with OpenAPI 3.1 documentation". Nothing about v4 was published on 2026-11-30.

## Which endpoint to use

What the reference pages recommend, read on 2026-11-30:

| Task | Recommended | Alternatives and notes |
|---|---|---|
| List users | `POST /api/v1/usersynchronise`, cached, then incremental with `lastSynchronisationTimeOnServer` | `GET /api/v3/users` needs `userType=ADMIN`; `POST /api/v1/usersearch` for one user by username, UUID or email |
| Read event data | `POST /api/v1/synchronise`, cached, then incremental | `POST /api/v1/eventsearch` for date-range filtering on the server; `POST /api/v1/filteredeventsearch` to match a field value |
| Write event data | `POST /api/v1/eventimport` | `POST /api/v1/eventsimport` for many events (all or nothing); `PATCH /api/v3/forms/event/{formId}/data/{dataId}` changes only the fields sent |
| Read profile data | `POST /api/v1/profilesearch` | Returns nothing (not an error) if `userIds` is empty |
| Write profile data | `POST /api/v1/profileimport` | `POST /api/v3/forms/profile/{formId}/data`; both replace the whole record |
| Find forms and field names | `GET /api/v3/forms/summaries`, then `GET /api/v3/forms/{form_type}/{form_id}` | `GET /api/v3/forms/summaries/{form_type}` |
| Groups | `POST /api/v1/listgroups` and `POST /api/v1/groupmembers` | `GET /api/v3/group-athletes/top-level` to walk the hierarchy |
| Create a user who can log in | `POST /api/v2/person/save` with `active: true` | `POST /api/v1/adduser` creates inactive users |

## Pagination and incremental sync

- `POST /api/v1/usersynchronise` and `POST /api/v1/synchronise` take a nested
  `pagination` object (`paginate`, `cursor`, `pageSize`). The default page is 100
  records, and `pageSize` is "clamped to a maximum of 5000". The response holds
  `pagination.cursor` while more pages remain; the object is left out on the final
  page.
- `POST /api/v1/usersearch` takes the same nested object, with a default page of
  500 users.
- `POST /api/v1/eventsearch` takes `paginate`, `cursor` and `pageSize` at the top
  level and returns `nextCursor`. `POST /api/v1/filteredeventsearch` takes
  `paginate` and `cursor` at the top level; its description names the next-page
  field `next_cursor` and its response schema names it `cursor`.
- `POST /api/v2/userdefineddatabase/findTableByDatabaseFormId` uses `limit` and
  `offset`.
- `GET /api/v3/users` takes `cursor` (a database ID; records with a greater ID are
  returned), `limit` and `offset`.
- For the two synchronise calls, keep the `lastSynchronisationTimeOnServer` you
  started with on every page, and store only the final page's value for the next
  run. The reference says never to hard-code it to `0` or a fixed value after the
  first sync, because a full history scan "causes server-level memory exhaustion
  under concurrent load".
- Several pages say a future AMS release will reject unpaginated requests on
  high-volume endpoints. No date is given.

## Files: upload, attach and download

From the Files reference pages and the "Uploading and Attaching Files" recipe:

1. `POST /fileupload` as `multipart/form-data` with `session-token` (the login
   response's `skypeName`), `filename`, `processorkey` (`document-key`) and
   `filedata`. It needs Basic Auth **and** the v2 session cookie. Without the cookie
   it "still returns HTTP 200 with an empty body, but the file is never stored".
2. `POST /api/v2/fileupload/getUploadStatus` with an empty body. It returns the most
   recent upload in the current session: `uploadStatus` (`error`, `finished`,
   `progress`, `message`) and `data[0].value` (`id`, `name`, `url`, `size`,
   `created`).
3. Write `{id}|{name}` as the value of a file field with `POST /api/v1/eventimport`,
   or as a user avatar with `POST /api/v2/person/save`.

Do not interleave uploads across sessions: step 2 only sees the last upload of its
own session. To download, `GET /x/FileDownloadServlet` takes `id` (from an event's
`attachmentUrl`) and `token` (the `skypeName`).

## Other behaviour stated on the reference pages

- `POST /api/v1/adduser` creates users as inactive; `POST /api/v2/person/save` sets
  `active`, and `POST /api/v3/users` defaults `active` to `false`.
- `POST /api/v1/edituser`: omitted optional fields are left unchanged only for users
  that already have a value; the page suggests sending the full user object from
  user sync.
- `POST /api/v1/listgroups` needs the caller's own username in the body as `name`.
- `POST /api/v1/eventsimport` is all or nothing: one malformed item fails the whole
  request, and the response does not say which item. The recipe says returned IDs
  are in request order.
- `POST /api/v2/event/deleteAll` takes event IDs as strings.
- `POST /api/v2/person/delete` removes a person from the current site, and deletes
  the account only when the person belongs to no other site. It needs a site
  administrator, and takes the record from a fresh `POST /api/v2/person/get`
  unchanged under `obj` (an `id` alone is not enough). HTTP 200 does not prove
  deletion: success is the JSON boolean `true`, and a failure has
  `__is_rpc_exception__: true`. The page calls deletion irreversible, says it is
  not a complete data-erasure workflow, and suggests `POST /api/v2/person/save`
  with `active: false` for offboarding.
- `GET /api/v3/users` needs `userType=ADMIN`; other values return 422.
- Three v3 pages (`POST /api/v3/users`,
  `PATCH /api/v3/forms/event/{formId}/data/{dataId}`,
  `POST /api/v3/forms/profile/{formId}/data`) say their schema details are
  "best-effort".

<!-- generated:teamworks-ams-endpoints start -->
## `POST /api/v1/userauthentication`

(v1) Authenticate User. Tag: Authentication. Auth in the spec: HTTP Basic.

The reference page begins: "Authenticates a user using HTTP Basic Auth to verify that the account can use API v1."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `username` | `string` | yes | The AMS username of the user attempting to authenticate |
| `password` | `string` | yes | The password of the user attempting to authenticate |

Responses:

- `200` Authentication succeeded.
- `401` Invalid credentials. AMS returns HTTP 401 for authentication failures on this endpoint — not HTTP 200. Fields below.

`401` response fields:

| Field | Type | Description |
| --- | --- | --- |
| `userId` | `integer` |  |
| `firstName` | `string` | **Personal data.** |
| `lastName` | `string` | **Personal data.** |
| `username` | `string` |  |
| `emailAddress` | `string` | **Personal data.** |
| `uuid` | `string` |  |
| `groupsAndRoles` | `object` |  |

`groupsAndRoles` is an object with these fields:

| Field | Type |
| --- | --- |
| `coachGroups` | array of `GroupSummary` |
| `athleteGroups` | array of `GroupSummary` |
| `role` | array of `GroupSummary` |

## `POST /api/v2/application/getApplicationDescription`

(v2) Get Session ID. Tag: Authentication. Auth in the spec: HTTP Basic.

The reference page begins: "Generates a session ID to be used in all subsequent v2 and v3 calls."

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `appName` | `string` | yes | The site name from your AMS URL (e.g. `smartabase.com/appName`) |
| `currentDateOnClient` | `string` |  | Current date/time on the client in `DD-MM-yyyy HH:mm` format |

Responses:

- `200` Session ID generated. Capture the `session-header` value from the response headers for use in the next step.

## `POST /api/v2/user/loginUser`

(v2) Authenticate User. Tag: Authentication. Auth in the spec: HTTP Basic. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Authenticates a user using the session ID obtained from `POST /api/v2/application/getApplicationDescription`."

Request body (required), `application/json`:

| Field | Type | Required |
| --- | --- | --- |
| `username` | `string` | yes |
| `password` | `string` | yes |
| `loginProperties` | `object` | yes |

`loginProperties` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `appName` | `string` | yes | The site name from your AMS URL |
| `clientTime` | `string` | yes | Current date/time in `YYYY-MM-DDTHH:mm` format |

Responses:

- `200` Authentication result. AMS returns HTTP 200 for both success and failure — always check the body. A failed auth returns an object with `"__is_rpc_exception__": true` and a `type` field such as `"LoginException"`. A successful auth returns the user object below. Fields below.

`200` response fields:

| Field | Type | Description |
| --- | --- | --- |
| `__is_rpc_exception__` | `boolean` | Present and `true` on failure. If set, check `type` and `value.detailMessage` for the error detail. |
| `type` | `string` | Error type on failure, e.g. `"LoginException"`. Only present when `__is_rpc_exception__` is `true`. |
| `isAthlete` | `boolean` |  |
| `isCoach` | `boolean` |  |
| `isAdmin` | `boolean` |  |
| `applicationId` | `integer` | Application ID — required for some v2 write operations |
| `user` | `object` |  |

`user` is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `integer` |  |
| `username` | `string` |  |
| `firstName` | `string` | **Personal data.** |
| `lastName` | `string` | **Personal data.** |
| `emailAddress` | `string` | **Personal data.** |
| `skypeName` | `string` | A CSRF check passed as `session-token` on file upload requests. Not a session identifier — file uploads still require the session cookie. |
| `timezone` | `string` |  |

## `POST /api/v2/user/logout`

(v2) Log Out. Tag: Authentication. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Logs the current user out and invalidates the session."

Responses:

- `200` Successfully logged out.

## `POST /api/v1/usersynchronise`

(v1) Synchronise Users. Tag: Users. Auth in the spec: HTTP Basic.

The reference page begins: "Returns a list of users the authenticated account has access to."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lastSynchronisationTimeOnServer` | `number` | yes | Server timestamp to limit results to users created or updated since this time. Set to `0` to return all users. On subsequent calls, pass the value returned by the previous call. When paging, keep this value unchanged on every page request and persist only the final page's returned value for the next sync run. |
| `userIds` | array of `integer` |  | Optional list of user IDs to check for deletions or merges. |
| `pagination` | `object` |  | Optional. Omit entirely to return all users unpaginated (not recommended for large datasets). |

`pagination` is an object with these fields:

| Field | Type | Nullable | Description |
| --- | --- | --- | --- |
| `paginate` | `boolean` |  | Set to `true` to enable cursor pagination (100 users per page by default) |
| `cursor` | `string` | yes | Cursor from a previous paginated response. Omit or pass `null` on the first page. |
| `pageSize` | `integer` |  | Optional records per page. Defaults to 100 and is clamped to a maximum of 5000. Values of 0 or less are rejected. minimum: `1` default: `100` |

Responses:

- `200` List of users matching the sync criteria. Fields below.

`200` response fields:

| Field | Type | Description |
| --- | --- | --- |
| `lastSynchronisationTimeOnServer` | `number` | Persist this value and pass it as `lastSynchronisationTimeOnServer` on the next call to retrieve only changed records. While paging, keep the timestamp you started the sync with on every page request and persist only the final page's value for the next run. |
| `pagination` | `object` |  |

`pagination` is an object with these fields:

| Field | Type | Nullable | Description |
| --- | --- | --- | --- |
| `cursor` | `string` | yes | Present when more pages are available. Pass this value as `pagination.cursor` on the next request. The `pagination` object is omitted on the final page. |

## `POST /api/v1/usersearch`

(v1) Search for a User. Tag: Users. Auth in the spec: HTTP Basic.

The reference page begins: "Search for a specific user by username, UUID, or email address."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `identification` | array of `object` | yes | An array containing one identification object — use one of `username`, `uuid`, or `emailAddress` |
| `pagination` | `object` |  | Optional. Omit entirely to return all matching users unpaginated (not recommended for large datasets). |

Each `identification` item is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `username` | `string` | AMS username. Omit if using uuid or emailAddress. |
| `uuid` | `string` | User UUID. Omit if using username or emailAddress. |
| `emailAddress` | `string` | **Personal data.** Email address. Omit if using username or uuid. |

`pagination` is an object with these fields:

| Field | Type | Nullable | Description |
| --- | --- | --- | --- |
| `paginate` | `boolean` |  | Set to `true` to enable cursor pagination (500 users per page by default) |
| `cursor` | `string` | yes | Cursor from a previous paginated response. Omit or pass `null` on the first page. |
| `pageSize` | `integer` |  | Optional records per page. Defaults to 500 and is clamped to a maximum of 5000. Values of 0 or less are rejected. minimum: `1` default: `500` |

Responses:

- `200` Matching user record(s). Fields below.

`200` response fields:

| Field | Type | Description |
| --- | --- | --- |
| `results` | array of `object` | Query results. Without pagination there is one entry per identification query, in the order supplied; with pagination the page's users are returned in a single entry. |
| `pagination` | `object` | Present in a paginated response while more pages are available; omitted on the final page. |

Each `results` item is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `search` | `object` | The identification query this entry answers, echoed from the request. |
| `results` | array of `object` | Users matching the query. `groupsAndRoles` is only included when a single user is returned. |

`pagination` is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `cursor` | `string` | Pass this value as `pagination.cursor` on the next request. |

## `POST /api/v1/adduser`

(v1) Create a User. Tag: Users. Auth in the spec: HTTP Basic.

The reference page begins: "Creates a new user account."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `identification` | `object` | yes |  |
| `password` | `string` |  | Password to set for the new account |

`identification` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `firstName` | `string` | yes | **Personal data.** |
| `lastName` | `string` | yes | **Personal data.** |
| `username` | `string` | yes |  |
| `emailAddress` | `string` | yes | **Personal data.** Must be unique across the system |
| `dob` | `string` | yes | **Personal data.** Date of birth in `dd/mm/yyyy` format |
| `uuid` | `string` |  | Optional UUID to assign to the user |

Responses:

- `200` User created successfully.

## `POST /api/v1/edituser`

(v1) Edit a User. Tag: Users. Auth in the spec: HTTP Basic.

The reference page begins: "Edits an existing user account."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `userId` | `integer` | yes | The ID of the user to update |
| `firstName` | `string` | yes | **Personal data.** |
| `lastName` | `string` | yes | **Personal data.** |
| `middleName` | `string` |  | **Personal data.** |
| `knownAs` | `string` |  | **Personal data.** |
| `username` | `string` | yes |  |
| `emailAddress` | `string` | yes | **Personal data.** |
| `dob` | `string` |  | **Personal data.** Date of birth in `dd/mm/yyyy` format |
| `sex` | `string` |  | **Personal data.** Values: `MALE`, `FEMALE`, `UNSPECIFIED` |
| `uuid` | `string` |  |  |
| `phoneNumbers` | array of `PhoneNumber` |  | **Personal data.** |
| `addresses` | array of `Address` |  | **Personal data.** |

Responses:

- `200` User updated successfully. Body: `SuccessMessage`.

## `POST /api/v2/person/save`

(v2) Create or Edit User. Tag: Users. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Creates or updates a user account."

Request body (required), `application/json`:

| Field | Type | Required |
| --- | --- | --- |
| `person` | `object` | yes |

`person` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `integer` or `string` | yes | Set to `-1` to create a new user. Set to an existing user ID to update. Accepts the integer ID returned by `(v2) Get User Records` or its string form. |
| `firstName` | `string` | yes | **Personal data.** |
| `lastName` | `string` | yes | **Personal data.** |
| `knownAs` | `string` |  | **Personal data.** |
| `language` | `string` |  |  |
| `middleNames` | `string` |  | **Personal data.** |
| `username` | `string` | yes |  |
| `emailAddress` | `string` | yes | **Personal data.** |
| `uuid` | `string` |  |  |
| `dateOfBirth` | `string` |  | **Personal data.** Date of birth in `yyyy-MM-dd` format. The saved `person` object in the response returns `dateOfBirth` in the same `yyyy-MM-dd` format. |
| `password` | `string` |  |  |
| `active` | `boolean` |  | Whether the user can log in. Set to `true` to activate the account. |

Responses:

- `200` Returns the saved `person` object, including the assigned `id` and an `__mtime__` value required for any later update. **Date formats:** the returned `dateOfBirth` is in `yyyy-MM-dd` format. **Error semantics:** AMS returns HTTP 200 for both success and failure — always inspect the response body rather than relying on the status code.

## `POST /api/v3/users`

(v3) Create User. Tag: Users. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Creates a new user account."

Request body (required), `application/json`:

| Field | Type | Required |
| --- | --- | --- |
| `person` | `object` | yes |

`person` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `firstName` | `string` | yes | **Personal data.** |
| `lastName` | `string` | yes | **Personal data.** |
| `username` | `string` | yes |  |
| `emailAddress` | `string` | yes | **Personal data.** |
| `dateOfBirth` | `string` |  | **Personal data.** Date of birth in `yyyy-MM-dd` format |
| `active` | `boolean` |  | Whether the account is active on creation. Defaults to `false` if omitted. |

Responses:

- `200` User created successfully.

## `GET /api/v3/users`

(v3) Get Users. Tag: Users. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns a list of users accessible to the authenticated account."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `cursor` | query | `integer` |  | Database ID as starting point for cursor-based pagination (returns records with ID greater than this value) |
| `limit` | query | `integer` |  | Maximum number of results to return |
| `offset` | query | `integer` |  | Number of records to skip before returning results |
| `filter` | query | `string` |  | Filter expression. Example: `filter=in(id,1,2,3)` |
| `sortDir` | query | `string` |  | Sort direction Values: `asc`, `desc` |
| `sortName` | query | `string` |  | Field name to sort by |
| `userType` | query | `string` | yes | User type to return. Currently only `ADMIN` is supported — other values return 422. Additional user types will be enabled in a future release. Values: `ADMIN` |

Responses:

- `200` List of users accessible to the authenticated account. Fields below.

`200` response fields:

| Field | Type |
| --- | --- |
| `objects` | array of `object` |
| `totalCount` | `integer` |
| `message` | `string` |

Each `objects` item is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `integer` |  |
| `firstName` | `string` | **Personal data.** |
| `middleNames` | `string` | **Personal data.** |
| `lastName` | `string` | **Personal data.** |
| `username` | `string` |  |
| `knownAs` | `string` | **Personal data.** |
| `emailAddress` | `string` | **Personal data.** |
| `dateOfBirth` | `string` | **Personal data.** Date of birth in `yyyy-MM-dd` format |
| `sex` | `string` | **Personal data.** Values: `MALE`, `FEMALE`, `UNSPECIFIED` |
| `avatarId` | `integer` |  |
| `organisationId` | `integer` |  |

## `POST /api/v2/person/get`

(v2) Get User Records. Tag: Users. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns accessible person records matching a filter, including the `__mtime__` value needed for a later update or deletion."

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `filter` | `object` | yes | Serialised person filter. The example matches one numeric person ID: `op: "0"` joins branches with AND and `comp: "1"` tests membership in `valueInteger`. `limit` caps returned records and `offset` skips records; use 1 and 0 for a single-ID lookup. Keep the ID comparison when deleting. |

Responses:

- `200` Matching person records, or an RPC exception on failure. Body: `object` or `RpcErrorV2`.

## `POST /api/v2/person/delete`

(v2) Delete User. Tag: Users. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Removes a person from the current AMS site."

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `obj` | `PersonV2` | yes | The person object from `objects[0]` of a fresh `(v2) Get User Records` response, including its unchanged `id`, `__mtime__`, and other returned fields. |

Responses:

- `200` JSON boolean `true` on successful removal, `false` if no deletion was performed, or an RPC exception on failure. Always inspect the response body and verify the user is no longer in the current site. Body: `boolean` or `RpcErrorV2`.

## `POST /api/v1/addusergroupsandroles`

(v1) Add to User's Roles and Groups. Tag: Users. Auth in the spec: HTTP Basic.

The reference page begins: "Adds a user to one or more groups (as athlete or coach) and/or roles."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `userId` | `integer` | yes | The ID of the user whose groups and roles are being updated |
| `groupsAndRoles` | `object` | yes |  |

`groupsAndRoles` is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `athleteGroups` | array of `GroupSummary` | Groups to add the user to as an athlete |
| `coachGroups` | array of `GroupSummary` | Groups to add the user to as a coach |
| `role` | array of `GroupSummary` | Roles to assign to the user |

Responses:

- `200` User groups and roles updated.

## `POST /api/v1/removeusergroupsandroles`

(v1) Remove User Groups and Roles. Tag: Users. Auth in the spec: HTTP Basic.

The reference page begins: "Removes a user from one or more groups (as athlete or coach) and/or roles."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `userId` | `integer` | yes | The ID of the user whose groups and roles are being updated |
| `groupsAndRoles` | `object` | yes |  |

`groupsAndRoles` is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `athleteGroups` | array of `GroupSummary` | Groups to remove the user from as an athlete |
| `coachGroups` | array of `GroupSummary` | Groups to remove the user from as a coach |
| `role` | array of `GroupSummary` | Roles to remove from the user |

Responses:

- `200` User groups and roles updated.

## `GET /api/v3/users/{userId}/history/forms`

(v3) Get User Form History. Tag: Users. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns an audit trail of form **schema** changes made by a specific user — i.e. changes they made to form definitions in the Builder (adding fields, modifying sections, etc.)."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `userId` | path | `integer` | yes | The AMS user ID |

Responses:

- `200` Form change history for the specified user.
- `404` The specified user was not found. Body: `ErrorV3`.

## `GET /api/v3/users/{userId}/history/dashboards`

(v3) Get User Dashboard History. Tag: Users. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns an audit trail of dashboard changes made by a specific user — i.e. dashboards they modified in the Dashboard Builder."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `userId` | path | `integer` | yes | The AMS user ID |

Responses:

- `200` Dashboard change history for the specified user.
- `404` The specified user was not found. Body: `ErrorV3`.

## `POST /api/v1/listgroups`

(v1) Get All Groups. Tag: Groups. Auth in the spec: HTTP Basic.

The reference page begins: "Returns a list of all groups the authenticated user has coach access to."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | yes | The AMS username of the authenticated user |

Responses:

- `200` List of accessible groups.

## `POST /api/v1/groupmembers`

(v1) Get Group Members. Tag: Groups. Auth in the spec: HTTP Basic.

The reference page begins: "Returns the list of users who are members of a specified group."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | yes | The exact name of the group. Use `(v1) Get All Groups` to retrieve group names. |

Responses:

- `200` List of users in the group.

## `GET /api/v3/group-athletes`

(v3) Get Groups and Athletes. Tag: Groups. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns all groups and their athlete members that the authenticated user has access to."

Responses:

- `200` List of accessible groups and their athletes.

## `GET /api/v3/group-athletes/{group_id}`

(v3) Get Group Members. Tag: Groups. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns all athletes in a specific group."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `group_id` | path | `integer` | yes | The group ID. Usually returned from `GET /api/v3/group-athletes`. |

Responses:

- `200` Athletes in the specified group.
- `404` Group not found. Body: `ErrorV3`.
- `422` No valid group ID provided. Body: `ErrorV3`.

## `GET /api/v3/group-athletes/current`

(v3) Get Current User's Groups. Tag: Groups. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns all groups the currently authenticated user belongs to as an athlete."

Responses:

- `200` Groups the authenticated user belongs to as an athlete.

## `GET /api/v3/group-athletes/top-level`

(v3) Get Top-Level Groups. Tag: Groups. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns all top-level groups (groups with no parent group) that the authenticated user has coach access to."

Responses:

- `200` Top-level groups accessible to the authenticated user.

## `POST /api/v2/group/save`

(v2) Create or Edit Group. Tag: Groups. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Creates or updates a group."

Request body (required), `application/json`:

| Field | Type | Required |
| --- | --- | --- |
| `group` | `object` | yes |

`group` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `integer` | yes | Set to `-1` to create a new group |
| `applicationId` | `integer` | yes | The application ID returned by `(v2) Authenticate User` |
| `name` | `string` | yes |  |
| `description` | `string` |  |  |

Responses:

- `200` Group created or updated successfully.

## `POST /api/v2/subgroup/save`

(v2) Assign Group as Subgroup. Tag: Groups. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Assigns a group as a subgroup of a parent group."

Request body (required), `application/json`:

| Field | Type | Required |
| --- | --- | --- |
| `subgroup` | `object` | yes |

`subgroup` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `integer` | yes | Set to `-1` for a new assignment |
| `subgroupId` | `integer` | yes | The ID of the group to assign as a subgroup |
| `parentGroupId` | `integer` | yes | The ID of the parent group |

Responses:

- `200` Subgroup assignment saved.

## `GET /api/v3/forms/summaries`

(v3) Get Forms. Tag: Forms. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns all forms the authenticated user has access to, including Events, Profiles, and Databases."

Responses:

- `200` List of accessible forms with summary information.

## `GET /api/v3/forms/{form_type}/{form_id}`

(v3) Get Form Schema. Tag: Forms. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns the full schema of a specific form, including form-level properties, section names, and all field definitions (types, options, validation rules, etc.)."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `form_type` | path | `string` | yes | The type of form Values: `event`, `profile`, `database` |
| `form_id` | path | `integer` | yes | The unique form ID, returned by `GET /api/v3/forms/summaries` |

Responses:

- `200` Form schema including all field definitions.
- `404` The specified form was not found. Body: `ErrorV3`.

## `GET /api/v3/forms/summaries/{form_type}`

(v3) Get Forms by Type. Tag: Forms. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns all forms of a specific type that the authenticated user has access to."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `form_type` | path | `string` | yes | The type of form to return Values: `event`, `profile`, `database` |
| `as` | query | `string` |  | Access context. `builder` returns all forms on the application and the full Form object (requires builder access). `admin` behaves similarly. Omit to return only forms the user has explicit access to. Values: `builder`, `admin` |
| `incLinkedEntryOnly` | query | `boolean` |  | Event forms only. Set to `false` to exclude forms with "Entry Mode — linked only". Defaults to `true`. default: `true` |

Responses:

- `200` List of forms of the specified type.

## `POST /api/v1/synchronise`

(v1) Synchronise Event Data. Tag: Events. Auth in the spec: HTTP Basic.

The reference page begins: "Returns a list of events for a specified form."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `formName` | `string` | yes | The exact name of the Event Form as configured in AMS |
| `lastSynchronisationTimeOnServer` | `number` | yes | Server timestamp to limit results to events created or updated since this time. Set to `0` on first call to return all events. On subsequent calls, pass the value returned by the previous response. When paging, keep this value unchanged on every page request and persist only the final page's returned value for the next sync run. |
| `userIds` | array of `integer` |  | List of user IDs to return events for |
| `pagination` | `object` |  | Optional. Omit entirely to return all results unpaginated (not recommended for large datasets — see pagination warning above). |

`pagination` is an object with these fields:

| Field | Type | Nullable | Description |
| --- | --- | --- | --- |
| `paginate` | `boolean` |  | Set to `true` to enable cursor pagination (100 events per page by default) |
| `cursor` | `string` | yes | Cursor from previous paginated response. Omit or pass `null` on the first page. |
| `pageSize` | `integer` |  | Optional records per page. Defaults to 100 and is clamped to a maximum of 5000. Values of 0 or less are rejected. minimum: `1` default: `100` |

Responses:

- `200` List of events matching the sync criteria. Fields below.

`200` response fields:

| Field | Type | Description |
| --- | --- | --- |
| `lastSynchronisationTimeOnServer` | `number` | Persist this value and pass it as `lastSynchronisationTimeOnServer` on the next call to retrieve only changed records. While paging, keep the timestamp you started the sync with on every page request and persist only the final page's value for the next run. |
| `pagination` | `object` |  |

`pagination` is an object with these fields:

| Field | Type | Nullable | Description |
| --- | --- | --- | --- |
| `cursor` | `string` | yes | Present when more pages are available. Pass this value in `pagination.cursor` on the next request. The `pagination` object is omitted on the final page. |

## `POST /api/v1/eventsearch`

(v1) Search Event Data. Tag: Events. Auth in the spec: HTTP Basic.

The reference page begins: "Searches for events matching date range and user criteria."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Nullable | Required | Description |
| --- | --- | --- | --- | --- |
| `formNames` | array of `string` |  | yes | List of form names to return data for. Names must match exactly as they appear in AMS. |
| `startDate` | `string` |  |  | Return events on or after this date. Format `dd/mm/yyyy`. Omit to return events with any start date. |
| `finishDate` | `string` |  |  | Return events on or before this date. Format `dd/mm/yyyy`. Omit to return events with any finish date. |
| `startTime` | `string` |  |  | Filter by start time. Format `h:mm AM/PM` (e.g. `12:00 AM`). |
| `finishTime` | `string` |  |  | Filter by finish time. Format `h:mm AM/PM` (e.g. `11:59 PM`). |
| `resultsPerUser` | `integer` |  |  | Maximum number of results to return per user |
| `userIds` | array of `integer` |  |  |  |
| `paginate` | `boolean` |  |  | Set to `true` to enable cursor pagination (100 events per page by default) |
| `cursor` | `string` | yes |  | Cursor from previous paginated response. Omit or pass `null` on the first page. |
| `pageSize` | `integer` |  |  | Optional events per page. Defaults to 100 and is clamped to a maximum of 5000. Values of 0 or less are rejected. minimum: `1` default: `100` |

Responses:

- `200` Events matching the search criteria. Fields below.

`200` response fields:

| Field | Type | Nullable | Description |
| --- | --- | --- | --- |
| `events` | array of `object` |  | Event records matching the search criteria |
| `nextCursor` | `string` | yes | Present when more pages are available. Pass this value as `cursor` on the next request. Omitted on the final page. |

Each `events` item is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `integer` | Unique ID of the event record |

## `POST /api/v1/filteredeventsearch`

(v1) Filter Event Data. Tag: Events. Auth in the spec: HTTP Basic.

The reference page begins: "Returns events that match specific field-level data criteria, allowing server-side filtering on form field values."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Nullable | Required | Description |
| --- | --- | --- | --- | --- |
| `filter` | array of `object` |  | yes |  |
| `resultsPerUser` | `integer` |  |  |  |
| `userIds` | array of `integer` |  |  | User IDs to search. When omitted, every user the account can access is searched, which is significantly slower. |
| `startDate` | `string` |  |  | Start of the date range. Format `dd/mm/yyyy`. |
| `finishDate` | `string` |  |  | End of the date range. Format `dd/mm/yyyy`. |
| `startTime` | `string` |  |  | Start time. Format `h:mm AM/PM` (e.g. `9:00 AM`). |
| `finishTime` | `string` |  |  | End time. Format `h:mm AM/PM` (e.g. `5:00 PM`). |
| `paginate` | `boolean` |  |  | Set to `true` to enable cursor pagination (100 events per page) |
| `cursor` | `string` | yes |  | Cursor from previous paginated response. Omit or pass `null` on the first page. |

Each `filter` item is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `formName` | `string` | yes | Exact form name as it appears in AMS |
| `filterSet` | array of `object` |  |  |

Each `filter.filterSet` item is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `key` | `string` | The field name to filter on |
| `value` | `string` | The value to match |
| `filterCondition` | `integer` | Filter type. `1` = match all results. |

Responses:

- `200` Events matching the filter criteria. Fields below.

`200` response fields:

| Field | Type | Nullable | Description |
| --- | --- | --- | --- |
| `cursor` | `string` | yes | Present when more pages are available. Pass this value as `cursor` on the next request. `null` on the final page. |

## `POST /api/v1/eventimport`

(v1) Import Event Data. Tag: Events. Auth in the spec: HTTP Basic.

The reference page begins: "Creates new events or updates existing events."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `formName` | `string` | yes | Exact form name as it appears in AMS |
| `startDate` | `string` | yes | Event start date in `dd/MM/yyyy` format |
| `finishDate` | `string` | yes | Event finish date in `dd/MM/yyyy` format |
| `startTime` | `string` | yes | Event start time in `h:mm AM/PM` format (e.g. `9:00 AM`) |
| `finishTime` | `string` |  | Event finish time in `h:mm AM/PM` format. If omitted, defaults to one hour after `startTime`. |
| `userId` | `object` | yes |  |
| `enteredByUserId` | `integer` |  | The user ID to set as the 'entered by' user. Defaults to the authenticated account. |
| `existingEventId` | `string` |  | The ID of an existing event to update. Omit to create a new event. |
| `rows` | array of `EventRow` | yes |  |

`userId` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `userId` | `integer` | yes | The ID of the user this event is being saved against |

Responses:

- `200` Event created or updated successfully.

## `POST /api/v1/eventsimport`

(v1) Bulk Import Event Data. Tag: Events. Auth in the spec: HTTP Basic.

The reference page begins: "Bulk version of `POST /api/v1/eventimport`."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `events` | array of `object` | yes | Array of events to create or update. Each item follows the same structure as a single `eventimport` request body. |

Each `events` item is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `formName` | `string` | yes | Exact form name as it appears in AMS |
| `startDate` | `string` | yes | Event start date in `dd/MM/yyyy` format |
| `finishDate` | `string` | yes | Event finish date in `dd/MM/yyyy` format |
| `startTime` | `string` | yes | Event start time in `h:mm AM/PM` format (e.g. `9:00 AM`) |
| `finishTime` | `string` | yes | Event finish time in `h:mm AM/PM` format (e.g. `10:00 AM`) |
| `userId` | `object` | yes |  |
| `enteredByUserId` | `integer` |  | The user ID to set as the 'entered by' user. Defaults to the authenticated account. |
| `existingEventId` | `string` |  | The ID of an existing event to update. Omit to create a new event. |
| `rows` | array of `EventRow` | yes |  |

`events.userId` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `userId` | `integer` | yes | The ID of the user this event is being saved against |

Responses:

- `200` Bulk import completed. Fields below.

`200` response fields:

| Field | Type |
| --- | --- |
| `result` | `object` |
| `eventImportResultForForm` | array of `object` |

`result` is an object with these fields:

| Field | Type |
| --- | --- |
| `state` | `string` |

Each `eventImportResultForForm` item is an object with these fields:

| Field | Type |
| --- | --- |
| `formName` | `string` |
| `eventImportResults` | `object` |

`eventImportResultForForm.eventImportResults` is an object with these fields:

| Field | Type |
| --- | --- |
| `state` | `string` |
| `message` | `string` |
| `ids` | array of `integer` |

## `POST /api/v1/deleteevent`

(v1) Delete Single Event. Tag: Events. Auth in the spec: HTTP Basic.

The reference page begins: "Permanently deletes a single event by its ID."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `eventId` | `integer` | yes | The event ID to delete. Returned by event search/synchronise endpoints. |

Responses:

- `200` Event deleted successfully.

## `POST /api/v2/event/deleteAll`

(v2) Delete Multiple Events. Tag: Events. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Permanently deletes multiple events in a single call."

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `eventIds` | array of `string` | yes | Array of event IDs to delete |

Responses:

- `200` Events deleted successfully.

## `GET /api/v3/forms/event/{formId}/data/{dataId}`

(v3) Get Single Event Record. Tag: Events. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns a single event record by its ID."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `formId` | path | `integer` | yes | The form ID |
| `dataId` | path | `integer` | yes | The event record ID |

Responses:

- `200` The event record.
- `404` Event not found. Body: `ErrorV3`.

## `PATCH /api/v3/forms/event/{formId}/data/{dataId}`

(v3) Update Event Record. Tag: Events. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Partially updates an existing event record."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `formId` | path | `integer` | yes | The form ID |
| `dataId` | path | `integer` | yes | The event record ID to update |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | `object` | yes | Key/value pairs of fields to update. Only included fields are changed. Field names must match exactly as configured in AMS. |

Responses:

- `200` Event record updated successfully.
- `404` Event not found. Body: `ErrorV3`.

## `POST /api/v1/profilesearch`

(v1) Get Profile Data. Tag: Profiles. Auth in the spec: HTTP Basic.

The reference page begins: "Returns profile form data for specified users."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `formNames` | array of `string` | yes | List of profile form names to return data for. Names must match exactly as they appear in AMS. Required — must contain at least one form name. |
| `userIds` | array of `integer` |  | List of user IDs to return profile data for. Optional — if omitted or empty, the request still succeeds but no profile data is returned. |

Responses:

- `200` Profile data for the specified users and forms. Returns an empty object if `userIds` is omitted or empty, or if none of the specified users have a submission for the requested form(s).

## `POST /api/v1/profileimport`

(v1) Import Profile Data. Tag: Profiles. Auth in the spec: HTTP Basic.

The reference page begins: "Creates or updates profile data for a user."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `informat` | query | `string` | yes | Values: `json` |
| `format` | query | `string` | yes | Values: `json` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `formName` | `string` | yes | Exact profile form name as it appears in AMS |
| `userId` | `object` | yes |  |
| `enteredByUserId` | `integer` |  | User ID to record as the data entry user. Defaults to the authenticated account. |
| `rows` | array of `EventRow` | yes |  |

`userId` is an object with these fields:

| Field | Type | Required |
| --- | --- | --- |
| `userId` | `integer` | yes |

Responses:

- `200` Profile data saved successfully.

## `POST /api/v3/forms/profile/{formId}/data`

(v3) Create or Update Profile Data. Tag: Profiles. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Creates or updates a profile record for a user."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `formId` | path | `integer` | yes | The profile form ID |
| `as` | query | `string` |  | Pass `as=api_user` when authenticating as an API user account (one created via Integrations Manager) that does not have explicit profile form permissions. Omitting this param causes the request to be treated as a normal user and may result in a permission error. Values: `api_user` |

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `@type` | `string` | yes | Jackson type discriminator required by the API. Must be the literal string `"Profile"`. Values: `Profile` |
| `formId` | `string` | yes | The profile form ID (same value as the `formId` path parameter, passed as a string). |
| `applicationId` | `string` |  | The numeric application ID for the AMS instance. Obtain from the `(v2) Authenticate User` response (`applicationId` field). |
| `userId` | `string` | yes | The ID of the user whose profile record to create or update. Passed as a string. |
| `changed` | `boolean` |  | Set to `true` to mark the record as changed. |
| `rows` | object (map of object (map of `string`)) | yes | Map of row index (as a string key) to an object of field key/value pairs. Profile forms typically have one row (`"0"`). |

Responses:

- `200` Profile record created or updated successfully.
- `404` The specified profile form was not found. Body: `ErrorV3`.

## `POST /api/v2/userdefineddatabase/findTableByDatabaseFormId`

(v2) Get Database. Tag: Databases. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns the entries from a database form, with offset-based pagination."

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `databaseFormId` | `integer` | yes | The ID of the database form. Use `GET /api/v3/forms/summaries` to find it. |
| `limit` | `integer` |  | Maximum number of entries to return |
| `offset` | `integer` |  | Number of entries to skip (for pagination) |

Responses:

- `200` Paginated list of database entries for the specified form.

## `POST /api/v2/userdefineddatabase/findById`

(v2) Get Database Entry. Tag: Databases. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns a single database entry by its ID."

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `integer` | yes | The ID of the database entry. Returned by `(v2) Get Database`. |

Responses:

- `200` The database entry with all field values.

## `POST /api/v2/userdefineddatabase/save`

(v2) Save Database Entry. Tag: Databases. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Creates or updates a database entry."

Request body (required), `application/json`:

| Field | Type | Required |
| --- | --- | --- |
| `event` | `object` | yes |

`event` is an object with these fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `entryMode` | `string` | yes | `0` = new entry (set id to -1). `1` = update existing entry (provide record id). Values: `0`, `1` |
| `applicationId` | `string` | yes | The application ID returned by `(v2) Authenticate User` |
| `formId` | `string` | yes | The database form ID |
| `id` | `string` | yes | Set to `-1` for new entries. Set to existing record ID for updates. |
| `rows` | `object` | yes | An object keyed by row index (0-based), with field name/value pairs |

Responses:

- `200` Database entry saved.

## `POST /api/v2/userdefineddatabase/delete`

(v2) Delete Database Entry. Tag: Databases. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Permanently deletes a single database entry."

Request body (required), `application/json`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `integer` | yes | The ID of the database entry to delete. Returned by `(v2) Get Database`. |

Responses:

- `200` Database entry deleted.

## `GET /x/FileDownloadServlet`

(v2) Download a File. Tag: Files. Auth in the spec: HTTP Basic. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Downloads a specific file."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | query | `string` | yes | The file ID from the attachment URL |
| `token` | query | `string` | yes | The `skypeName` value from the authentication response |

Responses:

- `200` File contents.

## `POST /fileupload`

(v2) Upload a File. Tag: Files. Auth in the spec: HTTP Basic. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Step 1 of 3 in the file upload process."

Request body (required), `multipart/form-data`:

| Field | Type | Format | Required | Description |
| --- | --- | --- | --- | --- |
| `session-token` | `string` |  | yes | The `skypeName` value from the authentication response — a CSRF check, not a session identifier |
| `filename` | `string` |  | yes | Filename including file extension (e.g. `image.png`) |
| `processorkey` | `string` |  | yes | Leave as `document-key` |
| `filedata` | `string` | `binary` | yes | The file content to upload |

Responses:

- `200` File uploaded successfully. Empty response body. Call `POST /api/v2/fileupload/getUploadStatus` next to retrieve the file ID and name.

## `POST /api/v2/fileupload/getUploadStatus`

(v2) Retrieve Upload Status and File ID. Tag: Files. Auth in the spec: HTTP Basic. Takes the `session-header` header.

The reference page begins: "Step 2 of 3 in the file upload process."

Request body (required), `application/json`: `object`, fields not listed in the spec.

Responses:

- `200` Upload status and file details. Fields below.

`200` response fields:

| Field | Type |
| --- | --- |
| `uploadStatus` | `object` |
| `data` | array of `object` |

`uploadStatus` is an object with these fields:

| Field | Type |
| --- | --- |
| `error` | `boolean` |
| `finished` | `boolean` |
| `progress` | `integer` |
| `message` | `string` |

Each `data` item is an object with these fields:

| Field | Type |
| --- | --- |
| `type` | `string` |
| `value` | `object` |

`data.value` is an object with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `integer` | The file ID. Combine with `name` as `{id}\|{name}` when setting a file field value — the ID alone links the file but leaves it unnamed in the AMS UI. |
| `name` | `string` | The stored file name — combine with `id` as `{id}\|{name}` when setting a file field value. |
| `url` | `string` |  |
| `size` | `integer` |  |
| `created` | `string` |  |

## `GET /api/v3/dashboards/history/{id}`

(v3) Get Dashboard History. Tag: Dashboards. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns the change history for a specific dashboard."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | `integer` | yes | The dashboard ID |

Responses:

- `200` Change history for the dashboard.
- `404` The specified dashboard was not found. Body: `ErrorV3`.

## `GET /api/v3/dashboards/{id}/published-id`

(v3) Get Dashboard Published ID. Tag: Dashboards. Auth in the spec: v2/v3 session. Takes the `session-header` header and the `JSESSIONID` cookie.

The reference page begins: "Returns the published ID for a given DashboardBuilder dashboard ID."

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | `integer` | yes | The DashboardBuilder dashboard ID |

Responses:

- `200` The published dashboard ID.
- `404` The specified dashboard was not found. Body: `ErrorV3`.
<!-- generated:teamworks-ams-endpoints end -->
