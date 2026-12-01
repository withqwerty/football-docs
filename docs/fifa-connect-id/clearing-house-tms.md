---
source_type: curated
source_url: https://support.id.ma.services/support/solutions/articles/7000057894-clearing-house-tms-integration
archived_url: https://web.archive.org/web/20261130235505/https://support.id.ma.services/support/solutions/articles/7000057894-clearing-house-tms-integration
upstream_version: null
crawled_at: 2026-11-30
---

# FIFA Connect ID, TMS and the Clearing House

How FIFA Connect ID connects member associations' registration systems to
FIFA's Transfer Matching System (TMS) and the FIFA Clearing House, and the
notifications it sends. From the FIFA Connect ID support portal and FIFA's
Clearing House pages, read on 2026-11-30.

## How the systems relate

- **TMS** is "The FIFA system that facilitates transfer-related processes for
  all international transfers and also manages Electronic Player Passports and
  Allocation Statements as part of the Clearing House operations."
- **Connect ID** carries messages between an MA's systems and TMS. The portal
  says it "does not take part in any business process related to the Clearing
  House. In particular it does not store information related to transfers of
  players." An MA must be integrated with Connect ID before it can start the TMS
  integration.
- "MAs integrate with TMS only": the messages are addressed to TMS, which also
  requests the data it needs from MAs to build a player passport.
- FIFA's Clearing House page says every member association must implement an
  electronic player registration system and an electronic domestic transfer
  system and "integrate those electronic systems with FIFA Connect ID", and
  that FIFA Connect ID allows "an easy and secure exchange of data between
  member associations and between member associations and FIFA" via the FIFA
  Connect Interface.

Connect ID's Preproduction environment is connected to TMS staging; testing
Clearing House messages uses Preproduction credentials.

Sources: [Clearing House (TMS) integration](https://support.id.ma.services/support/solutions/articles/7000057894-clearing-house-tms-integration),
[welcome article](https://support.id.ma.services/support/solutions/articles/7000095927-welcome-to-the-fifa-connect-id-support-portal-),
[FIFA Clearing House: systems integration](https://inside.fifa.com/transfer-system/clearing-house/systems-integration). Read 2026-11-30.

## The three Clearing House messages

| Message | Sent by | When |
|---|---|---|
| Domestic Transfer Declaration | The MA's domestic transfer system | Every domestic transfer with transfer fees between clubs (other than training compensation). TMS replies with a `tmsTransferId`, which the MA saves. |
| Proof of Payment | The MA's domestic transfer system | One or more per declared transfer, following the payment schedule, bound to the `tmsTransferId` |
| First Pro Registration | The MA's national registration system | Each change of a player's status from amateur to professional within the MA, which can happen more than once for one player. Not sent when a player turns professional through an international transfer, which TMS already captures. |

An MA with one system covering registration and domestic transfers implements
all three. An MA that runs its own NRS but uses FIFA's DTMS for domestic
transfers implements only First Pro Registration. The SDK has dedicated methods
and classes for each message (for example
`tmsFacade.DeclareDomesticTransferAndWaitForTransfer` with a
`DomesticTransferDeclaration`); raw XML cannot be sent. The portal says that as
of 2025 an MA can still submit these declarations by hand in TMS as a temporary
measure.

Source: [Clearing House (TMS) integration](https://support.id.ma.services/support/solutions/articles/7000057894-clearing-house-tms-integration),
[00 Integration overview](https://support.id.ma.services/support/solutions/articles/7000095959-00-integration-overview). Read 2026-11-30.

## Mandatory fields in Clearing House messages

From the Clearing House article. "FCDS" is the FIFA Connect Data Standard.

**Domestic Transfer Declaration**

| Field | Type or content |
|---|---|
| MessageId | Unique ID of the message, for example the local transfer ID |
| Person | FCDS `PersonLocalType`: FIFA ID, first name, last name, date of birth, nationality, gender, place of birth |
| EngagingClub, ReleasingClub | FCDS `ClubType`: `ClubFIFAId`, `AssociationFIFAId`, `InternationalLongName` |
| Transfer fees (fixed, conditional, release/buy-out) | FCDS `FeeType`: recipient club, amount, currency, date of payment |
| PlayerLevelInReleasingClub, PlayerLevelInEngagingClub | Amateur or Pro |
| TransferNature | Loan, permanent, loan to permanent, loan extension, return from loan |
| SellOnFee | yes, no, not available |
| Contract end date | Date |

**Proof of Payment**: `MessageId`; `Fee` (FCDS `FeeType`); `TMSTransferId`
(long); `PaymentType` (fixed transfer fee, release/buy-out fee, conditional
transfer fee, sell-on fee).

**First Pro Registration**: `MessageId`; `Person` (as above, plus
`ClubTrainingCategory` and `RegistrationValidFrom`, the date the change to
professional took effect); `Club` (FCDS `ClubType`); `ClubStatus` (Active or
Inactive); `PlayerTrainedInOtherMemberAssociation` (boolean).

`MessageId` and `SellOnFee` became required in the SDK release of 2022-06-29,
a breaking change.

Sources: [Clearing House (TMS) integration](https://support.id.ma.services/support/solutions/articles/7000057894-clearing-house-tms-integration),
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes) (Sprint 168). Read 2026-11-30.

## Electronic Player Passport (EPP)

For the Clearing House, TMS builds an Electronic Player Passport: a player's
registration history. It asks every MA that holds the player for person details
over the Service Bus (`GetPersonDetails` on the MA's `PersonDetailsProvider`).
Each MA returns all registrations with its clubs, with the club's FIFA ID, dates
and training category at the time (see `registration-data.md`).

FIFA's Clearing House page says the EPP provides a player's registration
history "from the age of 12", and that after "a provisional EPP has been
generated in TMS", a review with the clubs and member associations concerned
lets FIFA set the final version.

The data holders mechanism exists so that TMS knows which MAs to ask. The portal
says that, until every MA has claimed all its FIFA IDs, EPP requests go to all
MAs.

Sources: [Clearing House (TMS) integration](https://support.id.ma.services/support/solutions/articles/7000057894-clearing-house-tms-integration),
[Data holders explained](https://support.id.ma.services/support/solutions/articles/7000073835-data-holders-explained),
[FIFA Clearing House: systems integration](https://inside.fifa.com/transfer-system/clearing-house/systems-integration). Read 2026-11-30.

## Records created by TMS

TMS has been able to register FIFA IDs on behalf of MAs. Such records carry the
System ID `105C3ZB_TMS` (FIFA's ID plus `TMS`), and TMS stays their owner until
the MA takes them over by adding its own registration. The portal says this TMS
function "is expected to be turned off in 2025". Since 2021-04-29 non-NRS systems
such as TMS "will now only have jurisdiction over their own records".

Sources: [transfer / taking over an existing player](https://support.id.ma.services/support/solutions/articles/7000052312-transfer-taking-over-an-existing-player),
[glossary](https://support.id.ma.services/support/solutions/articles/7000087034-glossary-what-do-different-terms-and-abbreviations-mean-),
[release notes](https://support.id.ma.services/support/solutions/articles/7000010074-release-notes) (Sprint 142). Read 2026-11-30.

## Connect ID notifications

Connect ID creates a notification when certain events happen to a record, in
the context of each data holder except the MA that acted. Delivery is by email
(all 11 types) or by Service Bus message (four types "As of May 2022", the
article's latest statement). From the notifications article:

| Notification | Generated when | Service Bus delivery |
|---|---|---|
| `DateOfBirthChanged` | A person's date of birth was updated | Yes |
| `PersonNameChanged` | A person's name was updated (no names in the message) | Yes |
| `PersonGenderChanged` | A person's gender was updated | Yes (as `GenderChanged`) |
| `PersonDataUpdateRequested` | TMS changed player data on a record it does not own | No |
| `PersonMerged` | Two persons were merged; carries the primary FIFA ID | Yes |
| `PersonUnmerged` | Two persons were unmerged | No |
| `MinorInternationalTransfer` | International transfer of a player under 18 | No |
| `AdultInternationalTransfer` | International transfer of a player aged 18 or over | No |
| `PlayerChangedFromAmateurToPro` | An amateur registration changed to professional | No |
| `OrganizationMerged` | An organisation was merged into another | No |
| `OrganizationUnmerged` | A merged organisation was unmerged | No |

The article notes that organisation merge notifications are mainly for systems
such as TMS that hold many clubs. TMS managers are subscribed to the email
notifications by default. Other subscriptions are set up by email to
support.id@fifa.org.

Source: [Connect ID notifications](https://support.id.ma.services/support/solutions/articles/7000069673-connect-id-notifications). Read 2026-11-30.
