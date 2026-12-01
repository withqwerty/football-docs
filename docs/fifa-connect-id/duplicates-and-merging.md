---
source_type: curated
source_url: https://support.id.ma.services/support/solutions/articles/7000043928-how-to-interpret-scoring-information-sent-from-connect-id-when-duplicates-are-detected
archived_url: https://web.archive.org/web/20261130235701/https://support.id.ma.services/support/solutions/articles/7000043928-how-to-interpret-scoring-information-sent-from-connect-id-when-duplicates-are-detected
upstream_version: null
crawled_at: 2026-11-30
---

# FIFA Connect ID duplicates and merging

How FIFA Connect ID finds potential duplicates, how a member association
resolves them, and how two FIFA IDs are merged. From the FIFA Connect ID support
portal and the ID Directory Swagger spec (v6), read on 2026-11-30.

## Person duplicate check: what is compared

When a person is registered or updated, Connect ID checks for duplicates "based
on first name, last name, date of birth and a gender". Names never reach the ID
Directory in clear text: the client sends name hashes from the Hashing service.

For each registered person the service stores many variants of the name and date
of birth ("up to 1000"), each with a partial score. A new person's variants are
matched against every stored variant. A match returns:

| Field (`PersonDuplicateMatchType`) | Meaning |
|---|---|
| `queriedHash` | The transformation of the new person's name that matched |
| `queriedDateOfBirth` | The variant of the new person's date of birth that matched |
| `matchedHash` | The transformation of the existing person's name that matched |
| `matchedDateOfBirth` | The variant of the existing person's date of birth that matched |

The duplicate's `proximityScore` is the product of the partial scores, between 0
and 1. The article's worked examples: exact name and date 1.0; a date variant
one day off 0.6; swapped first and last names 0.9.

Gender: when a gender is given, only matches with the same gender (or no
gender) were returned. From 2025-08-20 the algorithm also flags records "where
the name is identical, date of birth at least similar, but the gender differs".

Side effects the article notes: dates two days apart and names two letters
apart can still match, through two non-exact variants, with a low score.

Sources: [How to interpret scoring information](https://support.id.ma.services/support/solutions/articles/7000043928-how-to-interpret-scoring-information-sent-from-connect-id-when-duplicates-are-detected),
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes) (Sprint 253). Read 2026-11-30.

## Name and date transformations

The "Person scoring information summary" lists the values that `queriedHash`,
`matchedHash`, `queriedDateOfBirth` and `matchedDateOfBirth` can take. Several
can be chained with `+`, for example `NormalizeChars+Translate`.

| Value | Applies to | Description (summarised from the article) |
|---|---|---|
| `Exact` | name | Same first and last name, ignoring case and white space |
| `Original` | date | The original date of birth was used |
| `CollapseSpaces`, `CollapseSpaces 2` | name | Repeated spaces collapsed |
| `CharFolding`, `ICUCharFolding`, `ICUCharFolding 2` | name | Letters replaced with common alternatives (Müller → Mueller) |
| `FirstNameVariants` | name | First name replaced with a variant from the same or another language |
| `RomanizedNames` | name | One or both names replaced by a romanisation |
| `NormalizeChars` | name | Diacritics removed |
| `SelfLearning`, `SelfLearning 2` | name | Close spellings already in the database, by a customised Levenshtein distance |
| `Tokenize` | name | Part of a multiple name matches |
| `SwapBirthDate` | date | Day and month swapped |
| `IncorrectDay` | date | Year and month match; day differs |
| `IncorrectYear` | date | Month and day match; year differs |
| `IncorrectMonth` | date | Year and day match; month differs |
| `OneDayAfter`, `OneDayBefore` | date | Dates one day apart |
| `SwapNames` | name | First and last name swapped |
| `Translate` | name | Names match after translation |
| `Transliterate` | name | Names match after transliteration to Latin script |
| `MergeLetters` | name | Two consecutive letters merged into one |

The Hashing service's response (`HashedNameType`) carries `hash`, `type` ("The
sequence of transformations used to generate this unique hash") and
`proximityScore`.

Sources: [Person scoring information summary](https://support.id.ma.services/support/solutions/articles/7000045102-person-scoring-information-summary),
Hashing Swagger spec. Read 2026-11-30.

## What a duplicate result contains

`POST /api/v6/person/register` returns `409` "Duplicated person found" with a
`GetDuplicatesResponseType`: a `duplicates` array of `PersonDuplicateType`.

| Field | Spec description |
|---|---|
| `personFifaId` | FIFA Unique Identifier |
| `proximityScore` | "An approximation of how likely this person is a duplicate" |
| `duplicateMatchType` | "An explanation of what type of matching led to finding the duplicate" (`PersonDuplicateMatchType`) |
| `person` | "Data of matching person" (`PersonType`: date of birth, gender, registrations) |
| `primaryDataProviderRegistrationType` | "Registration belonging to the primary data provider" |
| `personRegistrationContext` | `registrationDate`: the date the record got its FIFA ID in Connect ID |

The central result has no names. The SDK's `RegisterPersonAndWaitForDetailsInCaseOfDuplicates`
then asks each duplicate's owner for person details over the Service Bus and
waits up to a timeout. A human operator decides. National duplicates use the
same path: the SDK sends the request to the MA's own listener.

`registrationDate` was added to the SDK models on 2023-03-24, for choosing the
primary record in a merge.

Sources: ID Directory Swagger spec,
[step-by-step instruction](https://support.id.ma.services/support/solutions/articles/7000039386-integration-with-connect-id-step-by-step-instruction),
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes) (Sprint 191). Read 2026-11-30.

## Resolving a person duplicate

The operator has three outcomes:

| Decision | Action |
|---|---|
| All candidates are false positives | Force register: `POST /api/v6/person/forceregister` (SDK `ForceRegisterPerson`) |
| One candidate is the same person, owned by another MA | Take over the existing FIFA ID: add your registration with `AddRegistrations` (with `force` if a conflicting registration exists) |
| One candidate is the same person, but your MA held them only in the past | Store the existing FIFA ID and claim it with `RegisterAsDataHolderOfPerson`; do not add an inactive registration |
| Two or more candidates look like the same person | The data is already duplicated: report both FIFA IDs to support.id@fifa.org, and wait for the owners to merge if you can |

If you cannot wait, the portal says to take over the older record (the earlier
`registrationDate`), because it will usually be the primary after a merge.

A member association can ask for a score threshold. The default is 0 (nothing
filtered). The article recommends against a threshold of 0.6 or more, because
duplicates then slip through.

Sources: [What to do if two or more records come up as potential duplicates?](https://support.id.ma.services/support/solutions/articles/7000060552-what-to-do-if-two-or-more-records-come-up-as-potential-duplicates-),
[transfer / taking over an existing player: technical overview](https://support.id.ma.services/support/solutions/articles/7000091231-transfer-taking-over-an-existing-player-technical-overview),
[score thresholds](https://support.id.ma.services/support/solutions/articles/7000053738-customization-of-person-deduplication-process-score-thresholds),
[Data holders explained](https://support.id.ma.services/support/solutions/articles/7000073835-data-holders-explained). Read 2026-11-30.

## Organisation and facility duplicates

Registering or updating an organisation or facility can return `409`
"Duplicated organisation found" or "Duplicated facility found". A user who is
sure it is a false positive sets the `force` query parameter. Duplicate
detection for organisations and facilities is "limited to organisation &
facilities registered within the same Member Associations". The portal does not
publish the algorithm; it asks users to write to support.id@fifa.org for
details.

The release notes record changes to it: a national duplicate check introduced
on 2017-03-28; facility duplicate search limited to the same MA on 2017-04-13; a
new club algorithm on 2019-06-19 "returning 93% less false positives".

Sources: [How does duplicate detection work for organisations and facilities?](https://support.id.ma.services/support/solutions/articles/7000087213-how-does-a-duplicate-detection-work-for-organisations-and-facilities-),
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes). Read 2026-11-30.

## Merging two persons

`POST /api/v6/person/merge` takes `primaryPersonFIFAId` and
`secondaryPersonFIFAId` and returns the primary person. Unmerge
(`POST /api/v6/person/unmerge`) takes the same fields and follows the same rules.

Which record is primary: "the older record, i.e. the one that was registered
earlier in Connect ID". The portal's example: if Germany integrated before
Poland and gave a player a FIFA ID first, Germany's record is primary even if
the player started his career in Poland. In DXP, the tool decides automatically.

Who may merge (rules since May 2023, server side): you need a registration on
one of the records, and your registration must rank equal to or higher than any
other MA's registration on the secondary record, ranking `active` > `pending` >
`inactive`. Registrations on the primary record are never compared, because
the merge does not affect their owners. A refusal throws a
`DataValidationException` that names the missing registrations.

After a merge:

- registrations are not moved; both records keep their own;
- the secondary ID is blocked, and the API answers a request for it with the
  primary record (see `identity-surfaces.md`);
- data holders of the secondary ID get a `PersonMerged` notification and become
  data holders of the primary;
- if the player is active in your MA, you may also need to add your current
  registration to the primary, to become its data owner.

Sources: [Merging rules explained](https://support.id.ma.services/support/solutions/articles/7000082102-merging-rules-explained),
[Merging: how to decide which record is primary?](https://support.id.ma.services/support/solutions/articles/7000080785-merging-how-to-decide-which-record-is-primary-),
[Merging: what does my member association need to do?](https://support.id.ma.services/support/solutions/articles/7000100862-merging-what-does-my-member-association-need-to-do-),
ID Directory Swagger spec. Read 2026-11-30.

## Clubs registered by mistake, disaffiliated or merged

The portal's guidance for club edge cases:

| Case | What to do |
|---|---|
| Club no longer exists (disaffiliated) | Set status from Active to Inactive with `UpdateOrganisation` |
| Legal merger of one club into another | `MergeOrganisations` (`POST /api/v6/organisation/merge`) |
| Club registered by mistake | Delete it. SDK users cannot delete organisations: email support.id@fifa.org and say it was registered by mistake, not as a duplicate |
| Club registered as a duplicate of another (a "technical merge") | Delete it the same way, giving the correct club's FIFA ID; the TMS team may merge the clubs in TMS |

"A 'delete' operation is irreversible."

Source: [What to do with clubs which have been registered by mistake, disaffiliated or merged?](https://support.id.ma.services/support/solutions/articles/7000085727-what-to-do-with-clubs-which-have-been-registered-by-mistake-or-disaffiliated-or-merged-). Read 2026-11-30.

## Data eXchange Platform (DXP)

DXP is FIFA's tool for duplicate cases where a player has several FIFA IDs.
Each DXP ticket is "a single duplicate case opened between two owners of two
FIFA IDs (Member Associations or other systems like e.g. TMS)". The two parties
exchange documents and decide whether it is a duplicate; DXP then tells one of
them which data fixes to make (merge, take over, add a registration) and checks
them. The portal says every TMS manager at an MA has had access since April
2024.

Sources: [DXP: a tool for fixing duplicate cases](https://support.id.ma.services/support/solutions/articles/7000084378-data-exchange-platform-dxp-a-tool-for-fixing-duplicate-cases),
[What to do if two or more records come up as potential duplicates?](https://support.id.ma.services/support/solutions/articles/7000060552-what-to-do-if-two-or-more-records-come-up-as-potential-duplicates-). Read 2026-11-30.
