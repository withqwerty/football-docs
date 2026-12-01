---
source_type: curated
source_url: https://support.id.ma.services/support/solutions/articles/7000095927-welcome-to-the-fifa-connect-id-support-portal-
archived_url: https://web.archive.org/web/20261130235758/https://support.id.ma.services/support/solutions/articles/7000095927-welcome-to-the-fifa-connect-id-support-portal-
upstream_version: null
crawled_at: 2026-11-30
---

# FIFA Connect ID overview

FIFA Connect ID is FIFA's identity service for football. It issues a FIFA ID to
persons (players, officials, coaches, referees), organisations (FIFA,
confederations, member associations, clubs and others) and facilities (such as
stadiums). Member associations' national registration systems call it when they
register a person, club or facility, and keep their local records in step with
it. Written from the public FIFA Connect ID support portal
(support.id.ma.services, also served as idservice.freshdesk.com) and FIFA's
programme pages, read on 2026-11-30.

This is not a football data feed. The central service holds identifiers and a
minimal record per entity. It holds no match, event or performance data. See
`identity-surfaces.md` for what a FIFA ID is and how it behaves.

## Where FIFA Connect ID sits in the FIFA Connect Programme

The support portal's welcome article calls the FIFA Connect ID Service "the
backbone of the FIFA Connect Programme". It names these parts of the ecosystem:

| Part | What the portal says it is |
|---|---|
| Connect ID Directory | The central system that generates FIFA_IDs for persons, organisations and facilities. National registration systems request IDs from it and synchronise most local operations with it. |
| Connect ID Service Bus | Lets connected systems exchange messages, for example personal data during deduplication, or a player's data sent to TMS for the Electronic Player Passport. |
| Connect ID Admin Console | A web application where users of integrated systems view stored data, review synchronisation messages and troubleshoot. |
| Data eXchange Platform (DXP) | A tool that helps member associations find and resolve cases where one player has several FIFA_IDs. |
| FIFA Connect Platform (FCP) | A national registration system built by FIFA, free to member associations, integrated with Connect ID by default. |
| FIFA Competition Management System (FCMS) | A competition management system from FIFA, also free to member associations. |
| Transfer Matching System (TMS) | FIFA's system for international transfers; it also manages Electronic Player Passports and Allocation Statements for the Clearing House. |
| Domestic Transfer Matching System (DTMS) | A platform for domestic transfers within one member association. |

A second portal article ("Integration with FIFA Connect ID: general overview")
splits the service into four technical components: Hashing (computes hashes of a
person's first and last name), ID Directory (registration, management and search
of persons, organisations and facilities), Connect Service Bus (asynchronous,
encrypted queue-based messaging) and Admin Console. The service is hosted on
Azure.

Source: [Welcome to the FIFA Connect ID support portal](https://support.id.ma.services/support/solutions/articles/7000095927-welcome-to-the-fifa-connect-id-support-portal-),
[general overview](https://support.id.ma.services/support/solutions/articles/7000021207-integration-with-fifa-connect-id-general-overview).
Read 2026-11-30.

## Who integrates with FIFA Connect ID

The portal is written for member associations (MAs) and their system providers.
The integration overview describes "the integration of a Member Association
(MA) with the FIFA Connect ID Service": the MA's National Registration System
(NRS, also called a Football Management System, FMS) is technically integrated,
tested, and then kept synchronised. The portal does not describe clubs, data
companies or the public as integrators.

- An MA can adopt an existing NRS. The portal names two that "already meet all
  functional integration requirements": the FIFA Connect Platform (free to MAs)
  and Comet (a commercial product from Analyticom).
- Other systems can be connected with a System ID, for example a second system
  in one MA (amateurs in one system, professionals in another) or a non-MA
  system such as TMS. See `identity-surfaces.md`.
- Credentials are issued by the Connect ID support team (support.id@fifa.org).
  An SDK user receives a service account (client ID and secret key) bound to one
  member association.
- The glossary defines a member association as "One of the 211 predefined
  organizations at the national level".

FIFA's programme page (last updated 19 November 2025) reports "205 Member
Associations integrated with the FIFA Connect ID", "118 Member Associations who
currently use our FIFA Connect Platform" and "over 100 live FCMS environments".

Sources: [00 Integration overview](https://support.id.ma.services/support/solutions/articles/7000095959-00-integration-overview),
[authentication and authorisation](https://support.id.ma.services/support/solutions/articles/7000008826-authentication-and-authorization),
[glossary](https://support.id.ma.services/support/solutions/articles/7000087034-glossary-what-do-different-terms-and-abbreviations-mean-),
[FIFA Connect programme details](https://inside.fifa.com/advancing-football/fifa-connect/programme-details).
Read 2026-11-30.

## Regulatory basis for FIFA IDs

The portal article "Who should I register and who should have a FIFA ID
assigned?" quotes Article 5, paragraph 1 of FIFA's Regulations on the Status and
Transfer of Players (July 2025 edition): each association "must have an
electronic player registration system, which must assign each player a FIFA ID
when the player is first registered", and only "electronically registered
players identified with a FIFA ID are eligible to participate in organised
football", apart from trial friendlies.

The same article says:

| Who | FIFA ID required? (per the article) |
|---|---|
| Amateur and professional players | Yes |
| Hobby players | No; may be assigned one |
| Futsal and beach soccer players | Registration required; a FIFA ID is "currently not mandatory" but recommended |
| Clubs | Should have one; TMS requires it during transfers |
| Players eligible for an international transfer ("typically aged 10 and above") | Should have one; TMS requires it |
| Coaches, referees and other officials | Encouraged, not stated as mandatory |

FIFA's Clearing House "Systems integration" page (last updated 13 February 2025)
says that, under the RSTP and FIFA circulars no. 1654 (26 November 2018) and
no. 1679 (1 July 2019), member associations "must implement electronic domestic
transfer and registration systems" and "integrate them with TMS, the FIFA Connect
ID Service and the FIFA Connect Interface", and that "These provisions have been
mandatory since 1 July 2020". It describes FIFA Connect ID as "assigning unique
identifiers (FIFA ID) to players, clubs and associations".

Sources: [Who should I register and who should have a FIFA ID assigned?](https://support.id.ma.services/support/solutions/articles/7000097641-who-should-i-register-and-who-should-have-a-fifa-id-assigned-),
[FIFA Clearing House: systems integration](https://inside.fifa.com/transfer-system/clearing-house/systems-integration).
Read 2026-11-30.

## Integration phases and environments

The integration overview defines two phases:

1. **On-boarding.** The MA's NRS is integrated, the required features are built,
   and tests are passed. Every new NRS goes through it, including an upgrade
   from an older integrated system.
2. **Operational.** The NRS stays synchronised "automatically and immediately",
   stays available 24/7 to supply player data for deduplication and the
   Electronic Player Passport, takes part in duplicate resolution in DXP, acts on
   Connect ID notifications, and exchanges Clearing House messages with TMS.

The on-boarding article lists the checkpoints per environment:

| Environment | Purpose (per the portal) | Exit conditions |
|---|---|---|
| Beta | Testing during development; data may be erased after notice | All integration functionality built; relevant tests passed in DevTools Beta; Data Holders functionality implemented and confirmed |
| Preproduction | Real (or scrambled) data loaded to see how many international duplicates appear; integrated with the TMS staging environment | FIFA IDs assigned to at least all players and clubs in scope; the MA's list of assigned person FIFA IDs cross-checked with the Connect ID team; manual end-to-end tests walked through on a video call; Clearing House messages tested against TMS staging |
| Production | Live | Feedback session and project closing call |

All environments are shared by every member association. The SDK documentation
names the environment codes `beta`, `prep` and `prod`.

Sources: [00 Integration overview](https://support.id.ma.services/support/solutions/articles/7000095959-00-integration-overview),
[01 on-boarding approach and checkpoints](https://support.id.ma.services/support/solutions/articles/7000057096-01-fifa-connect-id-on-boarding-approach-and-checkpoints),
[general overview](https://support.id.ma.services/support/solutions/articles/7000021207-integration-with-fifa-connect-id-general-overview),
.NET SDK 6.2.118 documentation (in the public SDK download). Read 2026-11-30.

## Privacy design: what the central service does not hold

The general overview says the central service stores no personal details. For a
person it holds only:

- FIFA ID
- hashed (anonymised) names
- date of birth
- gender
- role(s) in football

Full person details and registration history stay in each member association's
NRS. When another MA needs them (a potential duplicate or a transfer), the two
systems exchange them directly over the Service Bus, end-to-end encrypted, in the
FIFA Connect Data Standard format. The portal explains that this is why the
service needs a thick client: "we needed to ensure that FIFA_ID cannot be
correlated with first and last name of the person being registered", so the
client first calls the Hashing service and then sends only hashes to the ID
Directory. For organisations and facilities, FIFA also stores names and address.

Sources: [general overview](https://support.id.ma.services/support/solutions/articles/7000021207-integration-with-fifa-connect-id-general-overview),
[What data is stored in the FIFA Connect ID Service?](https://support.id.ma.services/support/solutions/articles/7000063863-what-data-is-stored-in-the-fifa-connect-id-service-),
[why direct API integration is not recommended](https://support.id.ma.services/support/solutions/articles/7000055119-why-is-direct-integration-via-connect-id-api-not-a-recommended-approach-).
Read 2026-11-30.

## Related docs

- `identity-surfaces.md`: the FIFA ID format, entities, merges, System IDs and
  local identifiers.
- `registration-data.md`: the data needed to request an ID, and the person
  details exchanged between associations.
- `duplicates-and-merging.md`: duplicate detection, scoring, merges and club
  edge cases.
- `api-and-sdks.md`: the REST endpoints in the public Swagger specs and the SDK
  surface.
- `clearing-house-tms.md`: TMS and Clearing House messages, the Electronic
  Player Passport and notifications.
- `release-history.md`: releases from the public release notes.
- `data-provenance.md`: where the identifiers come from.
