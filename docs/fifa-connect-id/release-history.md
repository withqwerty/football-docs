---
source_type: curated
source_url: https://support.id.ma.services/support/solutions/articles/7000010074-release-notes
archived_url: https://web.archive.org/web/20261130235905/https://support.id.ma.services/support/solutions/articles/7000010074-release-notes
upstream_version: Sprint 285 (released to production 2026-11-19)
crawled_at: 2026-11-30
---

# FIFA Connect ID release history

Every release in the public FIFA Connect ID release notes, from Sprint 29
(2016-12-22) to Sprint 285 (2026-11-19). The page was last modified on
19 November 2026 and read on 2026-11-30. Dates are the production release dates
the page gives. SDK versions are those it names; "none" means the entry names
no SDK version. The summaries are short paraphrases; the page has the detail.

## Breaking changes to watch

Changes the release notes mark as breaking, or that change identity behaviour:

| Date | Change |
|---|---|
| 2026-11-19 | PHP SDK 7.0.0: needs PHP 8.2 or later; Guzzle 7 transport; typed model getters and setters (`TypeError`, `InvalidArgumentException`); `setCurlTimeout` / `setCurlConnectionTimeout` renamed `setTimeout` / `setConnectionTimeout`; request failure details moved to the `HttpException` from `getPrevious()`. A migration guide is published. |
| 2026-03-31 | Service Bus message encryption always on; `SetUseEncryption(false)` removed. |
| 2025-12-19 | New data owner rule when several MAs hold registrations; order of registrations returned by `getPerson` changed. |
| 2025-11-24 | .NET: `AddNationalIdentified` renamed `AddNationalIdentifier`. PHP: `registerAsDataHolderForPerson` renamed `registerAsDataHolderOfPerson`. |
| 2025-08-20 | Duplicate check also flags same-name, similar-date records whose gender differs. Not breaking; no client update needed. |
| 2025-03-10 | Java: `RegistrationFacadeAdapter` and `FifaConnectIdClientAdapter` deleted. |
| 2023-07-19 | XML-based person register, force-register and get-duplicates methods removed (deprecated 2022-09-02). |
| 2023-03-24 | `FifaDuplicatedEntityFoundException` renamed `FifaDuplicatedPersonFoundException`; Connect ID registration date added to duplicate results. |
| 2023-05-09 | Merge rules relaxed (server side). |
| 2022-09-02 | .NET `GetAllOrganisations()` removed; use `Find()`. Data holders (`RegisterAsDataHolderOfPerson`) introduced. |
| 2022-06-29 | Logger mandatory; `MessageId` required on TMS messages; `SellOnFee` required on Domestic Transfer Declaration. TMS accepted only the new SDK from 5 July 2022 (Preproduction). |
| 2021-07-12 | Server-side validation of the FIFA_ID format for persons, organisations and facilities. |
| 2021-04-13 | Breaking changes to the Clearing House messages (First Pro Registration, Domestic Transfer Declaration, Proof of Payment). |
| 2019-12-23 | FIFA Data Standard 3.3 adopted; SDK upgrade required by 2020-02-29. |
| 2017-05-24 | SDK major version 6: `OrganisationType` / `FacilityType` renamed `OrganisationLocalType` / `FacilityLocalType`; local names added; `RemoveRegistrations` removed. Version 4 no longer supported. |
| 2017-03-28 | API major version 5: national duplicate check for organisations and facilities (`409`). |
| 2017-01-05 | FIFA IDs made case-insensitive everywhere. |

Source: [release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes),
[migration from SDK 6.x to 7.x](https://support.id.ma.services/support/solutions/articles/7000101257-migration-from-sdk-6-x-to-7-x). Read 2026-11-30.

## Releases 2025 to 2026

| Sprint | Date | SDK versions | Summary |
|---|---|---|---|
| 285 | 2026-11-19 | .NET 6.2.118, Java 6.2.980, PHP 7.0.0 | Dependency upgrades for known vulnerabilities (.NET, Java); PHP SDK 7.0.0 with Service Bus SDK 4.0 |
| 273 | 2026-06-01 | .NET 6.2.115 | Authentication caching, up to 200 ms less per Service Bus message |
| 269 | 2026-03-31 | .NET 6.2.114, Java 6.2.977, PHP 6.1.1640 | Encryption always on |
| 265 | 2026-02-05 | none | DevTools shows last execution date per test; Admin Console date filters use UTC |
| 261 | 2025-12-19 | none | Audit Trail filters by several operation types; data owner algorithm updated |
| 260 | 2025-11-24 | .NET 6.2.113, Java 6.2.975, PHP 6.1.1639 | Method renames (see above); registration order change announced |
| 256 | 2025-10-03 | .NET 6.2.112 | XSD files removed from the zip root (embedded in NuGet) |
| 253 | 2025-08-20 | none | Duplicate algorithm relaxed on gender |
| 247 | 2025-05-29 | .NET 6.2.102, Java 6.2.969, PHP 6.1.1630 | `GetMergedSecondaryFifaIdsForPerson`; Data Quality Dashboard flags non-Latin club international names |
| 244 | 2025-04-15 | .NET 6.2.101, Java 6.2.968, PHP 6.1.1626 | Hashing read-only mode; Data Quality Dashboard launched |
| 242 | 2025-03-10 | Java 6.2.967 | Java adapters deleted |
| 241 | 2025-03-04 | none | Audit Trail filters kept in the URL |
| 240 | 2025-02-19 | none | Data holders see the full Audit Trail and single person page |

Source: [release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## Releases 2022 to 2024

| Sprint | Date | SDK versions | Summary |
|---|---|---|---|
| 231 | 2024-10-07 | .NET 6.2.99, Java 6.2.963, PHP 6.1.1624 | `ClubTrainingCategory` and `ComplianceAndPaymentManager` on organisations (synced to TMS from 2024-12-10); server email pattern published |
| 230 | 2024-09-18 | .NET 6.2.98, Java 6.2.956, PHP 6.1.1623 | Service Bus logging fix |
| 226 | 2024-08-06 | PHP 6.1.1621 | `HashedPersonType` moved namespace (breaking for custom processors) |
| 225 | 2024-07-09 | .NET 6.2.94, Java 6.2.948, PHP 6.1.1618 | Club website pattern allows local characters |
| 220 | 2024-05-23 | .NET 6.2.92, Java 6.2.945, PHP 6.1.1614 | SDK documentation revised; Service Bus JavaDocs |
| 216 | 2024-03-05 | PHP 6.1.1612 | PHP 7.4 compatibility fixes |
| 213 | 2024-01-25 | .NET 6.2.87, Java 6.2.939, PHP 6.1.1610 | One email and one web address only on organisations and facilities |
| 208 | 2023-11-09 | none | Admin Console reports moved to Power BI; Trends report |
| 205 | 2023-10-09 | .NET 6.2.81, Java 6.2.932, PHP 6.1.1601 | Service Bus `Receive` and `RenewLock` removed; use `PeekLock` and `Delete` |
| 203 | 2023-08-29 | .NET 6.2.80, Java 6.2.928, PHP 6.1.1599 | `CreateTopic` / `DeleteTopic` removed |
| 201 | 2023-08-21 | .NET 6.2.79, Java 6.2.927, PHP 6.1.1598 | Stricter person System ID validation; Service Bus `TooManyRequestsException` |
| 199 | 2023-07-19 | .NET 6.2.73, Java 6.2.918, PHP 6.1.1591 | XML-based person methods removed |
| 197 | 2023-06-15 | Java 6.2.912 | ModelMapper dependency removed (Java 17) |
| 195 | 2023-05-09 | .NET 6.2.68, Java 6.2.910, PHP 6.1.1583 | Merge rules relaxed |
| 191 | 2023-03-24 | .NET 6.2.67, Java 6.2.908, PHP 6.1.1581 | Registration date in duplicate results; exception rename |
| 188 | 2023-02-08 | Java 6.2.903 | SDK version detection fix |
| 187 | 2023-01-27 | PHP 6.1.1575 | Duplicate message processing fix |
| 186 | 2023-01-18 | .NET 6.2.62, Java 6.2.898, PHP 6.1.1562 | `GetDataHoldersOfPerson` |
| 180 | 2022-10-27 | .NET 6.2.22, Java 6.2.877, PHP 6.1.1485 | Send person details over the Service Bus to any system |
| 179 | 2022-10-05 | Java 6.2.844 | Time-zone transition fix for dates of birth |
| 178 | 2022-09-27 | .NET 6.2.3, Java 6.2.840, PHP 6.1.1457 | Offline XML validation; .NET as NuGet, .NET Standard 2.0 |
| 176 | 2022-09-02 | .NET 6.1.1747, Java 6.2.828, PHP 6.1.1444 | Data holders; XML methods deprecated |
| 168 | 2022-06-29 | .NET 6.1.1682, Java 6.2.784, PHP 6.1.1413 | Clearing House model changes (`MessageId`, `SellOnFee`) |
| 166 | 2022-04-05 | .NET 6.1.1569, Java 6.2.702, PHP 6.1.1260 | Service Bus notifications for date of birth, gender and name changes; `TooManyRequestsException` |
| 164 | 2022-03-08 | PHP 6.1.1224 | `PeekLock` returns null when the queue is empty |
| 163 | 2022-02-24 | .NET 6.1.1478, Java 6.2.662, PHP 6.1.1218 | Service Bus notification for merges; client-side validation (Java, PHP) |

Source: [release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## Releases 2019 to 2021

| Sprint | Date | SDK versions | Summary |
|---|---|---|---|
| 154 | 2021-10-21 | none | Reports exclude merged persons and organisations |
| 147 | 2021-07-12 | none | FIFA_ID format validated server side; merge bug fixes |
| 146 | 2021-06-22 | .NET 6.1.1364, Java 6.2.565, PHP 6.1.1091 | Logger documentation |
| 144 | 2021-05-28 | .NET 6.1.1339, Java 6.2.554, PHP 6.1.1078 | `useAsyncApi` flag removed |
| 142 (PHP hotfix) | 2021-04-30 | PHP 6.1.1065 | `contentType` regression reverted |
| 142 | 2021-04-29 | .NET 6.1.1295, Java 6.2.542, PHP 6.1.1062 | Non-NRS systems (e.g. TMS) limited to their own records |
| 141 | 2021-04-13 | .NET 6.1.1283, Java 6.2.534, PHP 6.1.1052 | Clearing House message changes; primary data provider chosen server side |
| 138 | 2021-03-05 | .NET 6.1.1202 | `GetAllOrganisations` paging (`NextBatchToken`) |
| 137 | 2021-02-25 | .NET 6.1.11 (as printed) | `GetAllOrganisations` added (.NET) |
| 136 | 2021-02-15 | .NET 6.1.1184, Java 6.2.486, PHP 6.1.982 | Organisation `Find` replaces `SearchAdvanced`; PDFs in Domestic Transfer Declaration |
| 135 | 2021-01-20 | none | DevTools and report fixes |
| 134 | 2021-01-08 | .NET 6.1.1156, Java 6.2.459, PHP 6.1.933 | Listener logging; Java proxy support |
| 130 | 2020-11-20 | .NET 6.1.1133, Java 6.2.425, PHP 6.1.900 | Get the member association of a child organisation |
| 129 | 2020-10-29 | .NET 6.1.1081, Java 6.2.403, PHP 6.1.862 | ADAL to MSAL |
| 128 | 2020-10-07 | .NET 6.1.1053, Java 6.2.375, PHP 6.1.837 | `personLocalId` documented |
| 126 | 2020-09-21 | .NET 6.1.1033, Java 6.2.351 | .NET XML documentation |
| 124 | 2020-08-05 | .NET 6.1.1026, Java 6.2.330, PHP 6.1.807 | TMS confirmation errors and Proof of Payment response |
| 122 | 2020-07-08 | .NET 6.1.989, Java 6.2.282, PHP 6.1.778 | XSD location handling |
| 121 | 2020-06-26 | .NET 6.1.970, Java 6.2.256, PHP 6.1.762 | Clearing House communication support |
| 116 | 2020-05-05 | Java 6.2.159, .NET 6.1.839, PHP 6.1.839 | `SearchAdvancedOrganisation` |
| 115 | 2020-04-27 | Java 6.2.156 | SDK version in person details fix |
| 112/113 | 2020-03-25 | none | Fixes |
| 111 | 2020-02-05 | none | .NET fixes; nullable `SecondNationality` |
| 107 | 2019-12-23 | none | FIFA Data Standard 3.3 |
| 106 | 2019-12-10 | none | Java SDK on Java 11 |
| 97 | 2019-08-08 | none | Montenegro added |
| 93 | 2019-06-19 | none | New club duplicate algorithm |
| 91 & 92 | 2019-05-29 | none | TMS: `ModifiedAt`, `SourceOrganisationID`, onboarded-status query |
| 90 | 2019-05-08 | none | `GetNationalAssociationOnboardedStatus` |
| 89 | 2019-04-17 | none | `IsOnboarded` |
| 88 | 2019-04-01 | none | Player details by FIFA_ID, restricted to professionals |
| 84 - 86 | 2019-03-14 | none | Kosovo, Curaçao, South Sudan added |
| 82 & 83 | 2019-01-23 | none | TMS player methods in .NET and PHP |
| 81 | 2019-01-03 | none | Organisation and facility duplicate fixes |

Source: [release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## Releases 2016 to 2018

| Sprint | Date | SDK versions | Summary |
|---|---|---|---|
| 76 | 2018-10-17 | none | Bulk deactivation of registrations |
| 72 & 73 | 2018-09-10 | .NET 6.1.407, Java 6.1.312, PHP 6.1.303 | `PersonLocalXmlSerializer`; XSD validation |
| 70 | 2018-07-28 | .NET 6.1.343, Java 6.1.263, PHP 6.1.249 | System ID (several systems per MA, external systems) |
| 57 | 2018-01-24 | none | New environments in the SDKs |
| 42 & 43 & 44 | 2017-07-17 | .NET 6.1.155, Java 6.1.141, PHP 6.1.81 | Duplicates within chosen MAs; duplicates by FIFA_ID; async API |
| 41 | 2017-06-08 | .NET 6.1.77, Java 6.1.72, PHP 6.1.45 | Club unmerge |
| 40 | 2017-05-24 | .NET 6.1.34, Java 6.1.40 | SDK version 6 (Data Standard 3.2) |
| 38 & 39 | 2017-05-12 | .NET 5.1.93, Java 5.1.82, PHP 5.1.74 | Gender (optional) and registration nature; idempotent force registration with local IDs |
| 37 | 2017-04-13 | none | Transfer reporting; facility duplicates within one MA |
| 36 | 2017-03-28 | .NET 5.1.31, Java 5.1.20, PHP 5.1.24 | Organisation and facility duplicate check (`409`); API version 5 |
| 35 | 2017-03-15 | .NET 4.1.183, Java 4.1.213, PHP 4.1.128 | Actor details; person unmerge |
| 34 | 2017-03-03 | none | Single person, organisation and facility views; 10 MB Service Bus messages |
| 33 | 2017-02-15 | none | Admin Console filters |
| 31 & 32 | 2017-01-31 | .NET 4.1.147, Java 4.1.180, PHP 4.1.94 | Notifications for everyone |
| 30 | 2017-01-05 | none | FIFA IDs case-insensitive; first notifications (beta) |
| 29 | 2016-12-22 | .NET 4.1.112, Java 4.1.160, PHP 4.1.75 | First organisation and facility search |

Source: [release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## How to follow new releases

The release notes page is the canonical list. The portal article "How to
receive notifications about new releases, bugs, etc.?" explains how to follow
it. This repository watches the page with `pnpm check:upstream` (section
`pages`), which reports when its text changes.

Source: [release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.
