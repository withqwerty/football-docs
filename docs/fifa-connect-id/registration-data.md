---
source_type: curated
source_url: https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-
archived_url: https://web.archive.org/web/20261130235825/https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-
upstream_version: null
crawled_at: 2026-11-30
---

# FIFA Connect ID registration data

The data a member association's system sends to get a FIFA ID, and the fuller
person details it exchanges with other associations and the Clearing House.
From the FIFA Connect ID support portal, the ID Directory Swagger spec (v6) and
the FIFA Connect Data Standard 3.3, read on 2026-11-30. Field names only; no
personal data.

## Two levels of person data

The mandatory-data article separates two cases:

1. **Assigning a FIFA ID.** A small dataset is stored centrally in the Connect
   ID Directory, with names stored only as hashes. SDK methods: `RegisterPerson`
   and its variants, `UpdatePerson`, `AddRegistrations` / `UpdateRegistrations`,
   `MergePerson` / `UnmergePerson`.
2. **Providing person details** to another member association (a potential
   duplicate) or to the FIFA Clearing House (via TMS). The full `PersonLocal`
   object, with clear-text names and the full registration history, goes over
   the Service Bus. The central service never stores it.

Source: [mandatory and optional data](https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-). Read 2026-11-30.

## Data needed to assign a FIFA ID to a person

From the mandatory-data article:

| Data | Type | Required? |
|---|---|---|
| FirstName | String | required |
| LastName | String | required |
| DateOfBirth | Date | required |
| Gender | Male, Female | required |
| PlayerRegistrationType | PlayerRegistrationType | required |
| personLocalId | String | required (marked with a note) |

The article explains `personLocalId`: it "will ensure the consistency of data by
preventing the creation of orphaned records during network issues". The SDK
hashes it before sending (see `identity-surfaces.md`).

`PlayerRegistrationType`, per the same article:

| Data | Values | Required? |
|---|---|---|
| OrganisationFIFAID | String; "the FIFA ID of your Member Association" | required |
| Status | Active, Inactive, Pending | required |
| Level | Pro, Amateur | required |
| Discipline | Football, Futsal, BeachSoccer | required |
| RegistrationNature | Registration, Loan | optional |

For referees, coaches and other roles the article points to the Data Standard.

On the wire, the ID Directory spec does not take names. The client first calls
the Hashing service (`POST /api/v6/hash/compute`, with `firstName` and the
required `lastName`), then sends the returned `nameHashes` with a `person`
object to `POST /api/v6/person/register`. In the spec, `PersonType` requires
only `dateOfBirth`, and holds `gender` (`male`, `female`) and four registration
arrays: `playerRegistrations`, `matchOfficialRegistrations`,
`teamOfficialRegistrations` and `organisationOfficialRegistrations`.

Sources: [mandatory and optional data](https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-),
Hashing and ID Directory Swagger specs (`specs/fifa-connect-id/`). Read 2026-11-30.

## Registration types and their enums

From the ID Directory spec (v6). Every registration type has `organisationFIFAId`
(required), `status` (required; `active`, `inactive`, `pending`) and optional
`systemId`.

| Type | Role field and values | Other required fields |
|---|---|---|
| `PlayerRegistrationType` | none | `level` (`Pro`, `Amateur`); `discipline` (`Football`, `Futsal`, `BeachSoccer`); optional `registrationNature` (`Registration`, `Loan`) |
| `MatchOfficialRegistrationType` | `matchOfficialRole`: `Referee`, `RefereeAssistant`, `Observer`, `Delegate`, `Other`, `VAR`, `AVAR` | `discipline` |
| `TeamOfficialRegistrationType` | `teamOfficialRole`: `AssistantCoach`, `Coach`, `GoalkeeperCoach`, `PhysicalTrainer`, `Physiotherapist`, `TeamDoctor`, `Other` | `discipline` |
| `OrganisationOfficialRegistrationType` | `organisationOfficialRole`: `President`, `VicePresident`, `GeneralSecretary`, `BoardMember`, `BoardChairman`, `MediaOfficer`, `SportsDirector`, `TechnicalDirector`, `Owner`, `Other` | none |

The central service keeps only the latest registration per role: one football
player registration and one futsal player registration globally, one beach
soccer player registration per MA, one registration per referee sub-role per MA.
It stores no dates on a registration and no history; a new registration in the
same role replaces the old one. Beach soccer is the stated exception that lets a
person be registered in several MAs at once.

Sources: ID Directory Swagger spec,
[mandatory and optional data](https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-),
[Does Connect ID store registrations history?](https://support.id.ma.services/support/solutions/articles/7000035128-does-connect-id-store-registrations-history-). Read 2026-11-30.

## What the central service stores

The article "What data is stored in the FIFA Connect ID Service?" lists the
central person record:

- FIFA ID
- hashed names
- gender
- date of birth
- affiliation(s), for example "Football Active Amateur" with the member
  association

For organisations and facilities, FIFA "also stores additional information,
such as name(s) and address". A change history of operations exists in the
Audit Trail in the Admin Console, visible to the record's data holders.

Sources: [What data is stored in the FIFA Connect ID Service?](https://support.id.ma.services/support/solutions/articles/7000063863-what-data-is-stored-in-the-fifa-connect-id-service-),
[person visibility rights in Admin Console](https://support.id.ma.services/support/solutions/articles/7000037325-person-visibility-rights-in-admin-console). Read 2026-11-30.

## Person details exchanged between associations (PersonLocal)

When asked for details (a duplicate check, or a Clearing House request), an MA's
listener returns a full `PersonLocal` object. The mandatory-data article lists:

| Data | Type | Required? |
|---|---|---|
| Photo | image | optional |
| LocalFirstName | String | optional |
| LocalLastName | String | required |
| LocalBirthName | String | optional; only if different from the local name |
| LocalSystemID | String | optional |
| LocalLanguage | ISO639-2Type | required; if unknown, the language of your country |
| LocalCountry | ISO3166CountryCode | required; your country |
| NationalIdentifier | String | optional |
| InternationalFirstName | String | optional; should be provided if it exists |
| InternationalLastName | String | optional; should be provided if it exists |
| PopularName | String | optional |
| Nationality | ISO3166CountryCode | required (if unknown, `XX`) |
| SecondNationality | ISO3166CountryCode | optional |
| Gender | Male, Female | required |
| Birthdate | Date | required |
| CountryOfBirth | ISO3166-13CountryCode | required (if unknown, `XX`) |
| PlaceOfBirth | String | required (if unknown, "N/A") |
| PlayerRegistration(s) | PlayerRegistrationType | required; all historic registrations with clubs in your MA |

The Data Standard's `PersonLocalType` also requires the attribute
`PersonFIFAId` (made required in Data Standard 3.3).

Each historic player registration in the person details carries:

| Data | Type | Required? |
|---|---|---|
| PersonFIFAId | String | required |
| Status | Active, Inactive, Pending | required |
| OrganisationFIFAId | String; the club's FIFA ID | required |
| RegistrationValidFrom | Date | required |
| RegistrationValidTo | Date | required; empty for the current active registration |
| Level | Pro, Amateur | required |
| Discipline | Football, Futsal, BeachSoccer | required |
| RegistrationNature | Registration (permanent), Loan | required |
| ClubTrainingCategory | Category 1, 2, 3, 4 | required; the club's category at the time of that registration |

The article ties this history to the Electronic Player Passport: an MA sends all
registrations "since the season of his 12th birthdate", citing §7 of the RSTP
(June 2020 edition).

Sources: [mandatory and optional data](https://support.id.ma.services/support/solutions/articles/7000057638-what-is-the-mandatory-and-optional-data-to-be-provided-when-assigning-a-fifa-id-to-a-person-),
[PersonLocalType (Data Standard 3.3)](https://data.fifaconnect.org/content/v3_3/documentation/scenarios_PersonLocalType.html),
[Data Standard releases](https://data.fifaconnect.org/releases/). Read 2026-11-30.

## Local and international name fields

The name-fields article gives the rule: international names are always in Latin
script; local names are in local script, or Latin if the local language uses it.

For persons, per the Data Standard: `InternationalFirstName` and
`InternationalLastName` optional; `LocalFirstName` optional ("only because in
some languages there are no first names"); `LocalLastName` mandatory;
`LocalBirthName` optional.

For clubs, four names:

| Name | Definition (per the article) | TMS mapping |
|---|---|---|
| International (long) name | Full name in Latin script, as in an official registry | TMS club name (falls back to local long name) |
| International short name | Popular name in Latin script, as used in international media | TMS club popular name (falls back to international long name) |
| Local (long) name | Full name in local characters, as in an official registry | none stated |
| Local short name | Popular name in local characters, as used in local media | none stated |

Source: [definition of name fields](https://support.id.ma.services/support/solutions/articles/7000064033-definition-of-name-fields-local-vs-international-for-persons-and-clubs). Read 2026-11-30.

## Data needed to register an organisation or facility

The step-by-step guide lists the required properties for a club: Status,
InternationalName, LocalName, LocalLanguage, LocalCountry, OrganisationNature,
ParentOrganisationFIFAId and OfficialAddress. For a facility: Status, LocalName,
LocalLanguage, LocalCountry, OrganisationFifaId and OfficialAddress. It
recommends sending the optional fields too, because the deduplication algorithm
uses them.

The spec's `required` lists:

| Schema | Required fields |
|---|---|
| `OrganisationLocalType` | `internationalName`, `localCountry`, `localLanguage`, `localName`, `officialAddress`, `organisationNature`, `status` |
| `FacilityLocalType` | `localCountry`, `localLanguage`, `localName`, `officialAddress`, `organisationFIFAId`, `status` |
| `AddressType` | `address`, `country`, `town` (optional `region`, `postalCode`) |
| `FieldType` (a facility's pitch) | `capacity`, `discipline`, `groundNature`, `orderNumber` |

The spec does not mark `parentOrganisationFIFAId` as required; the guide lists
it for clubs. Optional organisation fields include `organisationFIFAId`,
`internationalShortName`, `localShortName`, `localSystemMAId`,
`clubTrainingCategory` (`Category1` to `Category4`),
`complianceAndPaymentManager`, `foundationDate`, `dissolutionDate`,
`nationalIdentifier`, `localOrganisationName`, `supportedDiscipline`,
`webAddress`, `email`, `phone`, `fax` and `logo`. `groundNature` takes `grass`,
`turf2star`, `turf1star`, `turf`, `hard pitch`, `unknown`.

`clubTrainingCategory` and `complianceAndPaymentManager` were added on
2024-10-07; the release notes say changes to them sync from Connect ID to TMS
from the TMS release of 2024-12-10.

Sources: [step-by-step instruction](https://support.id.ma.services/support/solutions/articles/7000039386-integration-with-connect-id-step-by-step-instruction),
ID Directory Swagger spec, [release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## Bulk ID assignment (IDA)

The portal describes "FIFA Connect IDA" (ID Assignment), a service to assign
FIFA IDs to a set of records. It needs separate credentials from the Connect ID
team. It takes a CSV or TXT file with the header
`LocalId,FirstName,LastName,Gender,DateOfBirth`. `LocalId` is not used for
matching; it only lets the caller join the results back to its own records, so
each `LocalId` must be unique. Every field except `FirstName` is mandatory, and
processing fails if one is missing. The article asks callers with more than
10,000 records to contact the team first.

Source: [Using FIFA Connect IDA](https://support.id.ma.services/support/solutions/articles/7000096937-using-fifa-connect-ida-for-assigning-fifa-ids-to-football-stakeholder-records). Read 2026-12-09.
