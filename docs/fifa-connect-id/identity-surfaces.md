---
source_type: curated
source_url: https://data.fifaconnect.org/content/v3_3/documentation/registration_FIFAIdentifier.html
archived_url: https://web.archive.org/web/20261130235731/https://data.fifaconnect.org/content/v3_3/documentation/registration_FIFAIdentifier.html
upstream_version: FIFA Connect Data Standard 3.3; ID Directory API v6
crawled_at: 2026-11-30
---

# FIFA Connect ID identity surfaces

How the FIFA ID works as an identifier: its format, which entities get one, how
merges and deletions change it, and which other identifiers sit beside it. Facts
come from the FIFA Connect Data Standard 3.3, the public ID Directory Swagger
spec (v6) and the FIFA Connect ID support portal, read on 2026-11-30.

## The FIFA ID format

The FIFA Connect Data Standard defines the type `fc:FIFAIdentifier` in its
Registration schema. The published 3.3 documentation and the XSD in the 3.3
download (`registration.xsd`) agree:

| Facet | Value |
|---|---|
| Base type | `xsd:string` |
| Length | 7 |
| Pattern | `^[0123456789ABCDEFGHIJKLMNPQRSTUVWXYZ]{6}[0123456789ABCDEFGHIJKLMNPQRSTU]$` |
| Annotation | "A worldwide unique identifier issued by FIFA. The format is defined by 7 digits whereas the last digit is a control digit." |

Read the pattern, not the annotation. The annotation says "7 digits", but the
pattern allows letters: six characters from 0-9 and A-Z without the letter O,
then a seventh from 0-9 and A-U without O. The standard calls the seventh
character a control digit. It does not publish the check algorithm.

The Data Standard 3.3 release notes list "FCI-2469 – Change FIFA_ID definition
in FDS (10–>7 chars, regex)", so the 7-character rule dates from 3.3 (released
in December 2019 per the Connect ID release notes).

Other facts from the Connect ID release notes:

- 2017-01-05 (Sprint 30): "FIFA IDs are now case insensitive everywhere in the
  system."
- 2021-07-12 (Sprint 147): server-side validation of "the correctness of the
  FIFA_ID for Persons, Organisations & Facilities" was added.

The public ID Directory Swagger spec does not repeat the pattern. Its ID fields
are plain `string`, some with `minLength: 1`.

Examples that appear in portal articles, all upper case: `105C408`, `10DS9C5`,
`19M3386`, `105C3ZB` (named in the glossary as FIFA's own ID, the "World
Federation FIFA ID"). One code example in "System ID explained" uses `105C8LX`,
which does not match the XSD pattern (its last character is X). Validate with the
XSD pattern, store as text, and compare case-insensitively.

Sources: [FIFAIdentifier (Data Standard 3.3)](https://data.fifaconnect.org/content/v3_3/documentation/registration_FIFAIdentifier.html),
[Data Standard releases](https://data.fifaconnect.org/releases/),
[Connect ID release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes),
[glossary](https://support.id.ma.services/support/solutions/articles/7000087034-glossary-what-do-different-terms-and-abbreviations-mean-).
Read 2026-11-30.

## Which entities get a FIFA ID

The Connect ID Directory issues FIFA IDs to three entity kinds. The ID
Directory spec has a `register` operation for each.

| Entity | ID field in the ID Directory spec | Examples given by the portal |
|---|---|---|
| Person | `uniqueFifaId` (in `RegisterResponseType`); `personFifaId`, `personFIFAId`, `personId` elsewhere | Players, match officials, team officials (coaches), organisation officials |
| Organisation | `organisationFIFAId`; `parentOrganisationFIFAId` for the parent | FIFA, confederations, member associations, regional associations, clubs, teams, and the other `organisationNature` values |
| Facility | `facilityFIFAId`; `parentFacilityFIFAId`; the owning `organisationFIFAId` | Stadiums |

Notes from the portal:

- "FIFA, its six confederations and 211 Member Associations are preregistered
  and they all have fixed FIFA_IDs." An onboarding MA must register at least all
  its clubs, and is encouraged to register its whole hierarchy.
- The `organisationNature` enum in the spec is: `WorldFederation`,
  `Confederation`, `NationalAssociation`, `RegionalAssociation`, `Club`, `Team`,
  `School`, `MA Academy`, `Grassroot Programme`, `Private Academy`, `College`,
  `University`, `Other`.
- A person's registration in the central service points to an organisation, not
  to a club: the step-by-step guide says "Each person registration is related
  only to a member association (we do not keep relations between persons and
  clubs)", and the mandatory-data article says `OrganisationFIFAID` should be the
  FIFA ID of your member association. Club FIFA IDs appear in the person details
  that associations exchange over the Service Bus (see `registration-data.md`).

The Data Standard uses the same `fc:FIFAIdentifier` type for more than these
three: for example `CompetitionFIFAId`, `MatchFIFAId`, `TeamFIFAId` and
`CaseFIFAId` in its Competition, Discipline and Scenarios schemas. The Connect ID
support portal and the ID Directory spec describe no service that issues IDs for
competitions, matches or disciplinary cases.

Sources: [What is an organisation type?](https://support.id.ma.services/support/solutions/articles/7000087036-what-is-an-organisation-type-),
[step-by-step instruction](https://support.id.ma.services/support/solutions/articles/7000039386-integration-with-connect-id-step-by-step-instruction),
[mandatory and optional data](https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-),
ID Directory Swagger spec (`specs/fifa-connect-id/iddirectory.json`). Read 2026-11-30.

## A FIFA ID is for life, unless it is merged

The Data Standard documents `PersonFIFAId` as "The worldwide unique FIFA ID of
the person. This ID is never changed and accompanies a person for its whole
life." In practice a person can hold two IDs by mistake, and a merge then retires
one of them:

| Term | Meaning (per the portal) |
|---|---|
| Primary FIFA ID | The ID kept after a merge, "in most cases" the one created first. Stays fully active. |
| Secondary FIFA ID | The duplicate merged into the primary. "Blocked from any further use in Connect ID and becomes inactive." |

- Several secondary IDs can be merged into one primary; only one ID is primary.
- Calling the ID Directory with a secondary ID returns a redirect-style error.
  The spec's `GET /api/v6/person/get` and `GET /api/v6/organisation/get` define
  a `301` response, "Person merged" or "Organisation merged", whose body is the
  primary record. The article "Merging rules explained" also says 301; the
  article "Merging: how to decide which record is primary?" says "309". The spec
  says 301.
- A deleted person returns `410` "Person has been deleted" on
  `GET /api/v6/person/get`.
- `GET /api/v6/person/getmergedsecondaryfifaids` lists the secondary IDs merged
  into a person (added to the SDKs on 2025-05-29 as
  `GetMergedSecondaryFifaIdsForPerson`).
- Data holders of the secondary ID receive a `PersonMerged` notification and are
  expected to replace it with the primary ID. Unmerge exists and reverses this.
- Facilities cannot be merged. Organisations can (`MergeOrganisations`), for a
  legal merger of two clubs.

For a cross-provider table, treat a secondary FIFA ID as a redirect to its
primary. Keep the secondary ID as an alias rather than deleting it, because
older records elsewhere may still carry it.

Sources: [PersonLocalType (Data Standard 3.3)](https://data.fifaconnect.org/content/v3_3/documentation/scenarios_PersonLocalType.html),
[Merging: primary and secondary FIFA IDs](https://support.id.ma.services/support/solutions/articles/7000094290-merging-understanding-primary-and-secondary-fifa-ids-after-a-merge-in-connect-id),
[Merging rules explained](https://support.id.ma.services/support/solutions/articles/7000082102-merging-rules-explained),
[Merging: how to decide which record is primary?](https://support.id.ma.services/support/solutions/articles/7000080785-merging-how-to-decide-which-record-is-primary-),
ID Directory Swagger spec. Read 2026-11-30.

## System IDs: records owned by a system other than the MA's NRS

A registration can carry a `systemId` (on `PlayerRegistrationType` and the other
registration types in the spec: "The identifier of the system to which the
registration belongs"). It routes requests for person details to the right
system. The portal describes two uses:

- **External systems.** Players from member associations that are not
  onboarded can still get FIFA IDs from non-MA systems such as TMS. The
  registration points to the correct MA but carries a System ID. The release
  notes for 2018-07-28 give a UEFA-operated system, FAME, registering Spanish
  players before Spain had joined.
- **A second system inside one MA**, for example amateurs in the main NRS and
  professionals in another system.

The glossary gives the format as the organisation's FIFA ID, an underscore and a
system name: `105C3ZB_TMS` (FIFA's ID plus TMS). "System ID explained" shows the
lower-case value `105c3zb_csrs` in a duplicate result. CSRS ("Connect
Stakeholder Registration System") is an early internal system that issued FIFA
IDs before an MA was integrated; the glossary says it "is being phased off but
there are still player records which are technically owned by CSRS".

In a duplicate result, `RequestRecipientOrganisationId` holds the MA and
`RequestRecipientOrganisationSystemId` holds the System ID, or null when the
MA's own NRS registered the person. An MA takes over such a record by adding its
own registration with an empty System ID.

Sources: [System ID explained](https://support.id.ma.services/support/solutions/articles/7000053349-system-id-explained),
[glossary](https://support.id.ma.services/support/solutions/articles/7000087034-glossary-what-do-different-terms-and-abbreviations-mean-),
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## Local and national identifiers beside the FIFA ID

The ID Directory spec carries several identifiers besides the FIFA ID. None is
a cross-association key.

| Field | Where | What the sources say |
|---|---|---|
| `localId` | `RegisterPersonRequestType`, `GetDuplicatesRequestType`, `ReloadPersonRequestType` | "Local identifier of person". The SDK docs call it `personLocalId`, the record's key in the MA's database, used for idempotent registration. It "is sent and stored on the server in a hashed form (SHA-512 is used by default by SDK) and cannot be decrypted." |
| `localSystemMAId` | `OrganisationLocalType`, `FacilityLocalType` | The organisation's or facility's ID in the MA's local system. The spec gives no description. |
| `LocalSystemID` | Person details (`PersonLocal`), exchanged between MAs | Optional string in the person-details table of the mandatory-data article. Not stored centrally. |
| `nationalIdentifier` | `OrganisationLocalType`; `NationalIdentifier` in person details | A `NationalIdentifierType` with `identifier`, `country` and `nationalIdentifierNature`: `PassportNumber`, `SocialSecurityNumber`, `BirthCertificate`, `TaxID`, `PersonalID`, `NationalSystemID`, `ContinentalSystemID`. Person national identifiers travel only in person details between MAs. |
| `tmsTransferId` | Clearing House messages | TMS returns it for a Domestic Transfer Declaration; it identifies a transfer, not an entity. |

FIFA's programme pages say each registered person receives "a unique global
FIFA ID Number, separate from the MA ID Number". The MA's own ID is unique only
inside that association.

Sources: ID Directory Swagger spec, .NET SDK 6.2.118 documentation section
3.2.1.1 "Idempotency", [mandatory and optional data](https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-),
[Clearing House (TMS) integration](https://support.id.ma.services/support/solutions/articles/7000057894-clearing-house-tms-integration). Read 2026-11-30.

## Data owner and data holder

Two roles decide who answers for a FIFA ID:

| Role | Definition (glossary) |
|---|---|
| Data Owner (DO) | "Any of the Systems that currently hold a registration for the record" |
| Primary Data Provider / Primary Data Owner (PDP / PDO) | "Data Owner selected by FCID as the main one currently queried for Person Details" |
| Data Holder (DH) | "Any system that proved to have knowledge about a given person (either by appearing in the registration history of the record or by claiming)" |

The central service stores only the latest registration per role (one football
player registration globally, one futsal player registration globally, one beach
soccer player registration per MA, one referee sub-role per MA). Adding a new
registration in the same role overwrites the old one. So an MA that stores an
existing FIFA ID for a former player must not add an inactive registration; it
claims the ID with `RegisterAsDataHolderOfPerson`
(`PUT /api/v6/dataholder/claim`) instead.

The release notes for 2025-12-19 give the rule that picks the data owner when
several MAs hold registrations: active before inactive; then player before match
official before team official before organisation official; then the most
recently created or updated registration.

Sources: [glossary](https://support.id.ma.services/support/solutions/articles/7000087034-glossary-what-do-different-terms-and-abbreviations-mean-),
[Data holders explained](https://support.id.ma.services/support/solutions/articles/7000073835-data-holders-explained),
[mandatory and optional data](https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-),
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## FIFA IDs in registration and transfer systems

- **National registration systems.** Each integrated NRS stores the FIFA ID
  against its local record and keeps the central record in step.
- **TMS and the Clearing House.** TMS requires FIFA IDs for clubs and for players
  in an international transfer. Clearing House messages carry the person's FIFA
  ID and the engaging and releasing clubs' `ClubFIFAId` and `AssociationFIFAId`.
  The Connect ID service "does not store information related to transfers of
  players"; it carries the messages between MA systems and TMS. See
  `clearing-house-tms.md`.
- **Club names in FIFA systems.** "The club names as provided to FIFA Connect ID
  will be automatically imported to all FIFA systems (including FIFA TMS)." TMS
  takes its club popular name from the international short name, and its club
  name from the international long name.
- **Common identifier.** The support portal's bulletin No. 4 (2025-11-25) asks
  MAs to "Use the FIFA ID as your common identifier within your IT ecosystem."

Sources: [Who should I register and who should have a FIFA ID assigned?](https://support.id.ma.services/support/solutions/articles/7000097641-who-should-i-register-and-who-should-have-a-fifa-id-assigned-),
[Clearing House (TMS) integration](https://support.id.ma.services/support/solutions/articles/7000057894-clearing-house-tms-integration),
[name fields](https://support.id.ma.services/support/solutions/articles/7000064033-definition-of-name-fields-local-vs-international-for-persons-and-clubs),
[No. 4: the value of a complete registration](https://support.id.ma.services/support/solutions/articles/7000096382-no-4-2025-11-25-the-value-of-a-complete-registration). Read 2026-11-30.

## Joining FIFA IDs to football data providers

No public source read for this doc shows a commercial data provider, public
website or open dataset publishing FIFA Connect IDs. The central service has no
public lookup: every ID Directory operation needs an Azure AD bearer token, and
service accounts are issued to member associations and other connected systems
by the Connect ID team. The Admin Console shows a person only to that person's
data holders.

What the sources do say:

- The programme page lists "Integrate the FIFA Connect ID to 3rd party data
  services" among its objectives. It names no third party.
- The glossary defines "External Provider / EP" as third-party, usually
  commercial, providers of football data, and gives "Opta may be a provider of
  player performance data to a given MA" as an illustration. It does not say
  that any external provider carries FIFA IDs.
- A member association can pass FIFA IDs on to anyone it shares data with. Any
  such use is outside the Connect ID documentation.

So a cross-provider table can hold a FIFA ID only when the source that supplies
it is a member association or another connected system. Record that source
beside the ID. Do not infer FIFA IDs from names and dates of birth: the central
service matches on hashed names and dates of birth to find duplicates, and its
results are candidates for a human to review, not identities.

Sources: [FIFA Connect programme details](https://inside.fifa.com/advancing-football/fifa-connect/programme-details),
[glossary](https://support.id.ma.services/support/solutions/articles/7000087034-glossary-what-do-different-terms-and-abbreviations-mean-),
[authentication and authorisation](https://support.id.ma.services/support/solutions/articles/7000008826-authentication-and-authorization),
[person visibility rights in Admin Console](https://support.id.ma.services/support/solutions/articles/7000037325-person-visibility-rights-in-admin-console). Read 2026-11-30.
