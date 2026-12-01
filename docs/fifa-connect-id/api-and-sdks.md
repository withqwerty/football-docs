---
source_type: curated
source_url: https://fci-iddirectory-beta.azurewebsites.net/swagger/V6/swagger.json
archived_url: https://web.archive.org/web/20261130235420/https://fci-iddirectory-beta.azurewebsites.net/swagger/V6/swagger.json
upstream_version: ID Directory V6, Hashing V6, Connect Service Bus V3 (Swagger 2.0); SDKs .NET 6.2.118, Java 6.2.980, PHP 7.0.0
crawled_at: 2026-11-30
---

# FIFA Connect ID API and SDKs

The REST surface of FIFA Connect ID as its public Beta Swagger specs show it,
and the SDKs FIFA recommends instead. Specs mirrored in `specs/fifa-connect-id/`
(fetched 2026-11-30); SDK facts from the support portal and the public .NET SDK
6.2.118 download, read on 2026-11-30.

## Use the SDK, not the REST API

FIFA publishes three SDKs (.NET, Java, PHP) and recommends them over direct
REST calls. The portal says "Every scenario that can be achieved via SDK can be
also achieved directly by the use of API", but a direct integration must itself
handle Azure AD authentication, Service Bus encryption, the Hashing-then-ID
Directory sequence, and the request-for-details exchange with other
associations. The portal says no MA has integrated directly. For a system in
another language it recommends a small proxy application built on one of the
three SDKs; one MA used a shared database instead of a REST proxy.

Sources: [How to integrate when using technology other than .NET, Java, PHP](https://support.id.ma.services/support/solutions/articles/7000009787-how-to-integrate-with-connect-id-when-using-technology-other-than-net-java-php-),
[why direct API integration is not recommended](https://support.id.ma.services/support/solutions/articles/7000055119-why-is-direct-integration-via-connect-id-api-not-a-recommended-approach-). Read 2026-11-30.

## Hosts and environments

From "Which URLs should I whitelist on firewall?":

| Environment | Hashing | ID Directory | Service Bus | API Management |
|---|---|---|---|---|
| Beta | `https://fci-hashing-beta.azurewebsites.net` | `https://fci-iddirectory-beta.azurewebsites.net` | `https://fci-servicebus-beta.azurewebsites.net` | `https://fci-apim-beta.azure-api.net` |
| Preproduction | `https://preprod-hashing.id.ma.services` | `https://preprod-directory.id.ma.services` | `https://preprod-bus.id.ma.services` | `https://fci-apim-prep.azure-api.net` |
| Production | `https://hashing.id.ma.services` | `https://directory.id.ma.services` | `https://bus.id.ma.services` | `https://fci-apim-prod.azure-api.net` |

All environments also need `https://login.microsoftonline.com`. The portal
advises allow-listing by host name, because IP addresses can change.

The Swagger UIs are at `/swagger/index.html` on each Beta host. They load
`/swagger/V6/swagger.json` (Hashing, ID Directory) and `/swagger/V3/swagger.json`
(Service Bus). The specs declare no `host` or `basePath`; every path starts
`/api/v6/` or `/api/v3/`.

Sources: [Which URLs should I whitelist?](https://support.id.ma.services/support/solutions/articles/7000060208-which-urls-should-i-whitelist-on-firewall-),
Swagger specs. Read 2026-11-30.

## Authentication

Authentication and authorisation use Azure Active Directory. Each connected
system has its own service account. An SDK user supplies a client ID and secret
key, issued per environment by the Connect ID team, and its member association's
ID. The account is bound to one MA, and "Unless you are a super user, you will
only be able to register persons (or modify their data) from your association".
On the Service Bus a client can receive only from its own MA's queue.

All three specs declare one security scheme, `Bearer`: OAuth 2.0, implicit
flow, against `login.microsoftonline.com`, scope `user_impersonation`. The
portal says reading the Swagger documentation on Beta needs no login, but
executing a method does.

Sources: [authentication and authorisation](https://support.id.ma.services/support/solutions/articles/7000008826-authentication-and-authorization),
Swagger specs. Read 2026-11-30.

## Hashing API (V6)

One operation:

| Method and path | Summary (spec) |
|---|---|
| `POST /api/v6/hash/compute` | "Computes a collection of hashes of person's first and last name." |

Query parameters: `firstName` (optional) and `lastName` (required), each the
local or international name from the Data Standard's `PersonLocalType`; optional
`prefer` header. Response `200`: an array of `HashedNameType` (`hash`, `type`,
`proximityScore`). Other responses: `400`, `429`, `500`, `503`.

Source: Hashing Swagger spec (`specs/fifa-connect-id/hashing.json`). Read 2026-11-30.

## ID Directory API (V6): persons and data holders

Write operations take an optional `X-ActorDetails` header (the FMS user who
performed the operation; the SDK fills it). Most return `429` when throttled.

| Method and path | Summary (spec) | Notable responses |
|---|---|---|
| `POST /api/v6/person/register` | Registers a new person and assigns a FIFA ID; if duplicates are found the person is not registered | `201` `RegisterResponseType` (`uniqueFifaId`); `409` duplicates |
| `POST /api/v6/person/forceregister` | Registers a new person even if possible duplicates are found | `201` |
| `POST /api/v6/person/reload` | Reloads a person with a given FIFA ID even if possible duplicates are found | `201` |
| `GET /api/v6/person/get` | Gets person data for a FIFA ID (`personFifaId`) | `200` `PersonType`; `301` merged; `404`; `410` deleted |
| `POST /api/v6/person/updateperson` | Updates person data (`force` query flag) | `409` duplicates |
| `POST /api/v6/person/getduplicates` | Gets people this person may be duplicated with | `200` |
| `POST /api/v6/person/getduplicatesbyfifaid` | Same, for an existing FIFA ID | `200` |
| `GET /api/v6/person/getprimarydataproviderregistration` | Gets the registration of the primary data provider | `301`; `410` |
| `POST /api/v6/person/merge` | Merges two persons; returns the primary | `409` conflicting operation in progress |
| `POST /api/v6/person/unmerge` | Reverts a merge; returns the secondary | `409` |
| `GET /api/v6/person/getmergedsecondaryfifaids` | Secondary FIFA IDs merged into a person | `410` |
| `POST /api/v6/person/addregistrations` | Adds registrations (`force` query flag) | `201` |
| `POST /api/v6/person/updateregistrations` | Updates registrations (`force` query flag) | `200` |
| `POST /api/v6/person/bulkdeactivateregistrations` | Deactivates a set of registrations | `200` |
| `PUT /api/v6/dataholder/claim` | Claims data-holder status for `personFifaId` | `202`; `301`; `403`; `410` |
| `GET /api/v6/dataholder/get` | Data holders of a person | `200` |

Source: ID Directory Swagger spec (`specs/fifa-connect-id/iddirectory.json`). Read 2026-11-30.

## ID Directory API (V6): organisations and facilities

| Method and path | Summary (spec) |
|---|---|
| `POST /api/v6/organisation/register` | Registers an organisation and assigns a FIFA ID (`force` flag; `409` on duplicates) |
| `GET /api/v6/organisation/get` | Organisation data for `organisationFifaId` (`301` if merged) |
| `POST /api/v6/organisation/update` | Updates organisation data (`force` flag) |
| `POST /api/v6/organisation/merge` | Merges two organisations; returns the primary |
| `POST /api/v6/organisation/unmerge` | Reverts a merge |
| `POST /api/v6/organisation/find` | Finds organisations matching provided data |
| `POST /api/v6/organisation/getall` | Gets organisations matching provided data |
| `POST /api/v6/organisation/getduplicates` | Possible duplicates of an organisation |
| `GET /api/v6/organisation/getactingorganisations` | String identifiers of the caller's acting organisations |
| `GET /api/v6/organisation/getmemberassociationforfifaid` | The member association (FIFA ID and short name) of an organisation |
| `POST /api/v6/organisation/getmemberassociationsonboardedstatus` | `fifaId` and `isOnboarded` per member association |
| `POST /api/v6/facility/register` | Registers a facility and assigns a FIFA ID (`force` flag) |
| `GET /api/v6/facility/get` | Facility data for `facilityFifaId` |
| `POST /api/v6/facility/update` | Updates facility data (`force` flag) |
| `POST /api/v6/facility/find` | Finds facilities matching provided data |
| `POST /api/v6/facility/getduplicates` | Possible duplicates of a facility |

`FindOrganisationsRequestType` filters by names, `parentOrganisationFIFAId`,
`organisationNature`, `nationalIdentifier`, `officialAddress`,
`modifiedFromDateTime` / `modifiedToDateTime`, and `numberOfResults`. Results
(`FoundOrganisationLocalType`) add `modifiedAt` and `matchScore`. The release
notes say `find` combines conditions with AND, and that its score "is not
normalized". There is no facility merge.

Sources: ID Directory Swagger spec,
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes) (Sprint 136). Read 2026-11-30.

## Connect Service Bus API (V3)

| Method and path | Summary (spec) |
|---|---|
| `POST /api/v3/certificate/upload` | Uploads a public certificate |
| `GET /api/v3/certificate/download` | Gets the X.509 certificate for a `queueIdentifier` |
| `POST /api/v3/message/send` | Sends a message to a `recipient` (headers `X-Action`, `X-Properties`) |
| `POST /api/v3/message/peeklock` | Gets and locks a message without deleting it (`timeout`) |
| `DELETE /api/v3/message/delete` | Deletes a locked message (`messageId`, `lockToken`) |
| `PUT /api/v3/message/unlock` | Returns a locked message to the queue |

Messages are end-to-end encrypted with the recipient's public key; since
2026-03-31 the SDKs always encrypt and the switch to turn it off is gone. The
release notes for 2017-03-03 raised the message size limit from 250 KB to 10 MB.

Sources: Service Bus Swagger spec (`specs/fifa-connect-id/servicebus.json`),
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## Throttling and limits

- All three specs define a `429` "Too many requests" response
  (`TooManyRequestsResponseType`: `statusCode`, `message`).
- The release notes for 2022-04-05 added a `TooManyRequestsException` to the
  SDKs and say "No throttling policy is enabled by default"; throttling is meant
  as a reaction to one user's mistake causing high load.
- The .NET SDK 6.2.118 documentation says: "Currently there is no request
  throttling in API, but it's recommended not to exceed 10 concurrent
  connections", and asks for notice before a batch import.

Sources: Swagger specs, [release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes),
.NET SDK 6.2.118 documentation ("Concurrent requests"). Read 2026-11-30.

## SDK packages and versions

Current downloads on 2026-11-30, from the portal's SDK folder:

| SDK | Version | Download |
|---|---|---|
| .NET | 6.2.118 | `https://fcisdkreleasesprod.blob.core.windows.net/content/fifa-connectid-sdk-net-6.2.118.zip` |
| Java | 6.2.980 | `https://fcisdkreleasesprod.blob.core.windows.net/content/fifa-connectid-sdk-java-6.2.980.zip` |
| PHP | 7.0.0 | `https://fcisdkreleasesprod.blob.core.windows.net/content/fifa-connectid-sdk-php-7.0.0.zip` |

Each package includes the Connect Service Bus library and its HTML
documentation. The .NET zip holds NuGet packages (`Fifa.ConnectId.Sdk.6.2.118`,
`Fifa.ConnectServiceBus.Sdk.3.1.53`); the .NET SDK targets .NET Standard 2.0
since 2022-09-27. PHP SDK 7.0.0 needs PHP 8.2 or later (a breaking change, see
`release-history.md`). A separate Service Bus SDK is no longer published for
download; the portal asks users who need one to contact support.

Sources: [.NET SDK 6.x.x](https://support.id.ma.services/support/solutions/articles/7000016085--net-sdk-6-x-x),
[Java SDK 6.x.x](https://support.id.ma.services/support/solutions/articles/7000053736-java-sdk-6-x-x),
[PHP SDK 7.x.x](https://support.id.ma.services/support/solutions/articles/7000016086-php-sdk-7-x-x),
[Service Bus SDK Java 3.1.x](https://support.id.ma.services/support/solutions/articles/7000009608-service-bus-sdk-java-3-1-x). Read 2026-11-30.

## SDK surface

The SDK has two entry points, per the general overview:

- **`RegistrationFacade`** registers, updates and searches for duplicates in one
  call, including the Service Bus exchange with other associations. Main methods
  named in the portal: `RegisterPersonAndWaitForDetailsInCaseOfDuplicates`,
  `ForceRegisterPerson`, `UpdatePersonAndWaitForDetailsInCaseOfDuplicates`,
  `GetDuplicates`.
- **`FifaConnectIdClient`** for everything else, with no duplicate exchange.
  Methods named in the portal and release notes include `RegisterPerson`,
  `UpdatePerson`, `GetPerson`, `MergePersons` / `UnmergePersons`,
  `AddRegistrations` / `UpdateRegistrations`, `RegisterAsDataHolderOfPerson`,
  `GetDataHoldersOfPerson`, `GetMergedSecondaryFifaIdsForPerson`,
  `RegisterOrganisation`, `UpdateOrganisation`, `MergeOrganisations`, `Find`,
  and the organisation and facility getters.

A third object, the TMS facade (`tmsFacade`), sends Clearing House messages (see
`clearing-house-tms.md`). An MA also runs a **listener** that implements
`PersonDetailsProvider` (`IPersonDetailsProvider` in .NET) to answer requests
for person details, and optional notification handlers.

The .NET SDK 6.2.118 documentation chapters: 1 Introduction; 2 Setup (Registration
Facade, listener, FIFA Connect ID Client); 3 Person; 4 Organisation; 5 Facility;
6 [Optional] TMS / Clearing House integration; 7 [Optional] Automatic
notifications (`PersonMergedNotification`, `PersonNameChangedNotification`,
`GenderChangedNotification`, `DateOfBirthChangedNotification`).

Sources: [general overview](https://support.id.ma.services/support/solutions/articles/7000021207-integration-with-fifa-connect-id-general-overview),
[step-by-step instruction](https://support.id.ma.services/support/solutions/articles/7000039386-integration-with-connect-id-step-by-step-instruction),
.NET SDK 6.2.118 documentation. Read 2026-11-30.
