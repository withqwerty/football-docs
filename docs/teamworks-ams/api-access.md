---
source_type: curated
source_url: https://docs.ams.teamworksapp.com/docs/authentication.md
archived_url: https://web.archive.org/web/20261130235025/https://docs.ams.teamworksapp.com/docs/authentication.md
upstream_version: Teamworks AMS API 1.0.0 (OpenAPI 3.1.0); guide page updatedAt 2026-07-06
crawled_at: 2026-12-09
---

# Teamworks AMS API Access

## Overview

Teamworks AMS is an athlete management system. It was called Smartabase, and many
URLs, packages and help pages still use that name. Clubs configure their own forms in
it (training load, wellness, medical, testing) and record data against their
athletes and staff. The API reads and writes that data for one customer site.

- Documentation: https://docs.ams.teamworksapp.com/ (a ReadMe site; page index at
  https://docs.ams.teamworksapp.com/llms.txt, and every page is also served as
  markdown with `.md` added to its URL)
- Reference: one page per operation, 49 operations in nine groups (Authentication,
  Users, Groups, Forms, Events, Profiles, Databases, Files, Dashboards). See Teamworks
  AMS API endpoints.
- OpenAPI: the site does not offer a spec download (its "show OpenAPI download"
  setting is off). Each reference page carries an OpenAPI 3.1.0 document for its
  own operation, titled "Teamworks AMS API", `info.version` "1.0.0". The local copy
  `specs/teamworks-ams/openapi.json` joins those 48 documents.
- Read on 2026-11-30. The page `updatedAt` stamps range from 2026-05-06 to
  2026-07-06.

Older public sources are retired. The Postman collection "Teamworks AMS API - public
docs" (https://documenter.gw.postman.com/view/metadata/2sA3rzJs2V, published
2024-08-13) now says "These docs have moved" to docs.ams.teamworksapp.com and "This
Postman collection is no longer maintained". The Smartabase help centre at
smartabase.zendesk.com redirected to Zendesk's "help center closed" page on
2026-11-30, so its article "Using the Teamworks AMS API" could not be read.

## Base URL: one per customer site

There is no shared API host. Each customer has its own AMS site, and every call goes
to that site. The spec's server is:

```
https://{amsServer}/{amsAppName}
```

| Variable | Spec default | Spec description |
|---|---|---|
| `amsServer` | `server.smartabase.com` | "The server part of your AMS URL (e.g. server.smartabase.com)" |
| `amsAppName` | `site` | "The site/app name part of your AMS URL (e.g. smartabase.server.com/site)" |

The guide examples use `your-server.smartabase.com` and `your-site`, and a file
download example uses `https://demo.smartabase.com/x/FileDownloadServlet`. A user
finds both parts in the address of their own AMS site. `amsAppName` is also sent in
the body of the v2 login calls as `appName`.

## Three API versions

From the "API Versions" guide (https://docs.ams.teamworksapp.com/docs/api-versions.md):

| | v1 | v2 | v3 |
|---|---|---|---|
| Auth | Basic Auth on every request | Session (two steps) | Same session as v2 |
| Design | "RPC-style, POST-heavy" | "REST-influenced" | "REST with proper HTTP verbs" |
| Errors | HTTP 200 with the error in the body | HTTP 200 with the error in the body | HTTP status codes (404, 422) with an error body |
| Pagination | Cursor (optional) | Offset | "Path-based" |
| Used for | Event and profile data, users, groups | Creating users with the `active` flag, groups, databases, files | Form discovery, group and athlete queries |

The guide says most integrations use more than one version. All paths start with
the version: `/api/v1/...`, `/api/v2/...`, `/api/v3/...`. Two file calls are
outside that scheme: `POST /fileupload` and `GET /x/FileDownloadServlet`.

## v1 authentication: HTTP Basic

v1 calls send the AMS username and password as an HTTP Basic `Authorization` header
on every request. There is no session. Every v1 path also takes the query parameters
`informat=json` and `format=json` (both required in the spec).

`POST /api/v1/userauthentication` checks the credentials. The page says it "is not
required before other v1 calls". Its body repeats `username` and `password`.

Two community packages note that the AMS username must be used, not the email
address (see "Client libraries" below).

## v2 and v3 authentication: session

v2 and v3 calls need a session, made in two steps:

1. `POST /api/v2/application/getApplicationDescription` with `appName` (the site
   name) and `currentDateOnClient` (format `DD-MM-yyyy HH:mm`). The session token is
   returned in the `session-header` **response header**, not in the body.
2. `POST /api/v2/user/loginUser` with `username`, `password` and
   `loginProperties` (`appName`, and `clientTime` in the format `YYYY-MM-DDTHH:mm`),
   sending the token from step 1 as both the `session-header` header and the cookie
   `JSESSIONID={token}`.

Every later v2 and v3 call sends both:

| Header | Value |
|---|---|
| `session-header` | the session token |
| `Cookie` | `JSESSIONID={session-token}` |

The login response gives two values to keep:

- `applicationId` (integer): needed by some v2 writes, for example
  `POST /api/v2/group/save` and `POST /api/v2/userdefineddatabase/save`.
- `user.skypeName`: a CSRF value. It is sent as the `session-token` form field on
  `POST /fileupload` and as `token` on `GET /x/FileDownloadServlet`. The pages say
  it is "not a session identifier": those calls still need the session cookie.

Login failure is HTTP 200 with `"__is_rpc_exception__": true` and a `type` such as
`"LoginException"`. Sessions expire after a period of inactivity that is not
stated; the fix is to repeat both steps. `POST /api/v2/user/logout` ends a session.

The page for step 1 says to make one session and reuse it. Logging in before every
request "has been observed to generate 1,600+ logins per sync run in production
integrations, degrading server performance for all tenants on the instance".

The reference's interactive "Try It" console cannot send the `Cookie` header, so
the spec says v2 and v3 calls return 401 there. Use curl or code instead.

## Account requirements

From the Authentication guide and the spec description:

- The API applies the same permissions as the AMS web and mobile apps. If an
  account cannot see a form or user in the app, the API cannot read it either.
- The guides ask for an account with **Coach access** to every user needed and
  **Read and Write access** to every form needed. Some calls need more: the spec
  marks `POST /api/v2/person/delete` as administrator only, `GET /api/v3/users`
  as admin only (`userType=ADMIN`), dashboard history as builder or admin, the
  dashboard published ID as builder,
  and the `as=builder` option of `GET /api/v3/forms/summaries/{form_type}` as
  builder only.
- "The AMS API does not support MFA, SSO, or Terms Documents." On a site that
  enforces any of these, an administrator must exempt the API account.
- The `as=api_user` option on `POST /api/v3/forms/profile/{formId}/data` is for
  "an API user account (one created via Integrations Manager)".

How a customer gets API access, and whether it costs extra, is not stated on the
documentation site.

## X-APP-ID header

Every operation accepts an optional `X-APP-ID` header: "A unique identifier for your
application". The guide calls it "optional but strongly recommended" because it
helps Teamworks support find a client's requests. The spec example is
`mycompany.integration.v1`.

## Errors

From the "Error Handling" guide (https://docs.ams.teamworksapp.com/docs/error-handling.md):

| Signal | Version | Meaning |
|---|---|---|
| HTTP 401 | all | Authentication failed |
| HTTP 403 | all | No access to the form or resource |
| HTTP 200, `state` not `SUCCESSFULLY_IMPORTED` | v1 | Import or sync failed: `PARTIAL_ERROR`, `UNEXPECTED_ERROR` or `SYNCHRONISATION_ERROR` |
| HTTP 200, `state` `FAILURE` | v1 | A generic v1 call failed (generic calls return `SUCCESS` or `FAILURE`) |
| HTTP 200, `__is_rpc_exception__: true` | v2 | Failed; read `type` and `value.detailMessage` |
| HTTP 404, `errorCode` `itemNotFound` | v3 | Not found |
| HTTP 422, `errorCode` `requiredFieldMissing` or `valueNotParsable` | v3 | Missing field or malformed body |
| HTTP 500 | v1 | Payload too large or required fields missing |

The v3 error body is the `ErrorV3` schema: `status`, `href` and an `errors` array of
`errorCode`, `message` and `metaData`. The guide says v1 401 and 403 responses "do
not return JSON bodies".

`POST /api/v1/eventsimport` returns HTTP 200 even when every record failed; check
`result.state` and each `eventImportResultForForm[*].eventImportResults.state`.
HTTP 500 on `POST /api/v1/synchronise` usually means too much data was asked for:
a `lastSynchronisationTimeOnServer` of `0` on a large form, or too many users
without pagination.

In the spec, the user object (`userId`, `firstName`, `uuid`, `groupsAndRoles` and so
on) of `POST /api/v1/userauthentication` is attached to the `401` response, and the
`200` response has no body schema. The guides do not show a success body for that
call.

## Limits

- The "Bulk Importing Events" recipe names a 30-second server timeout per request,
  suggests batches of 25 events to start, and says not to send batches in parallel.
- The "Managing User Accounts at Scale" recipe says repeated full user searches
  "have triggered server-side rate limiting for some integrations". No rate limit
  numbers are published.
- Page sizes: default 100 (500 for user search), `pageSize` "clamped to a maximum of
  5000". See Teamworks AMS API endpoints, "Pagination and incremental sync".
- The documentation warns: "Incorrect use may not be recoverable and support may be
  limited." Several delete calls say there is no undo or soft delete.

## Client libraries (not from Teamworks' API documentation)

The API documentation names no SDK. Two R and Python wrappers exist on GitHub. Their
facts below come from their own READMEs, read on 2026-11-30; neither is reviewed
here.

| Package | Language | Source | What its docs state |
|---|---|---|---|
| smartabaseR 0.2.0 | R | https://github.com/Teamworksapp/smartabaseR (MIT; authors listed as Teamworks staff, copyright Teamworks) | Export, import or delete data. "can only be used on Smartabase versions **6.14** or greater" (6.13 with `superadmin` or `site owner` privileges); works on calendar-versioned sites such as 2023.1. Install from GitHub. Requires a username, not an email address |
| teamworksams 0.1.0 | Python | https://github.com/brandonyach/teamworksams, docs https://brandonyach.github.io/teamworksams/ (MIT, independent author) | Export, import, users, files, databases, form schemas. "Teamworks AMS version 6.14 or greater (or 6.13 with superadmin/site owner privileges)". Install from GitHub (not on PyPI). Requires a username, not an email address |

A third repository, `Rens88/ams-python-connector`, describes itself as calling the
API directly from Python instead of relying on smartabaseR.
