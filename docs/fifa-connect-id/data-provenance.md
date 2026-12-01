---
source_type: curated
source_url: https://support.id.ma.services/support/solutions/articles/7000063863-what-data-is-stored-in-the-fifa-connect-id-service-
archived_url: https://web.archive.org/web/20261130235533/https://support.id.ma.services/support/solutions/articles/7000063863-what-data-is-stored-in-the-fifa-connect-id-service-
upstream_version: null
crawled_at: 2026-11-30
---

# FIFA Connect ID data provenance

## FIFA Connect ID data sources

**Category:** first-party.

FIFA issues the FIFA IDs itself, through the Connect ID Directory. The records
behind them come from member associations' national registration systems, and
from a few other systems FIFA has connected (for example TMS), when those
systems register a person, organisation or facility. Each member association is
responsible for the data it sends; the service checks it for duplicates and
validates formats, but does not collect football data of its own.

The central service holds a minimal record. For a person: FIFA ID, hashed
names, gender, date of birth and current affiliations. For organisations and
facilities it also holds names and addresses. Full person details and
registration histories stay in the member associations' systems and travel
between them, encrypted, only when needed (duplicate checks, the Electronic
Player Passport).

Sources: [What data is stored in the FIFA Connect ID Service?](https://support.id.ma.services/support/solutions/articles/7000063863-what-data-is-stored-in-the-fifa-connect-id-service-),
[general overview](https://support.id.ma.services/support/solutions/articles/7000021207-integration-with-fifa-connect-id-general-overview). Checked 2026-11-30.

## What the data is and is not

- It is an identity register. It holds no match, event, lineup, performance or
  transfer-fee data; the portal says Connect ID "does not store information
  related to transfers of players".
- There is no public download or public lookup. Access needs a service account
  issued by the Connect ID team, and an account is bound to one member
  association or connected system.
- The records concern real people, including minors. Dates of birth, genders,
  national identifiers and registration histories are personal data. The docs
  here describe field names, types and processes only. They contain no person
  record.
- The public Swagger specs mirrored in `specs/fifa-connect-id/` come from the
  Beta environment's Swagger UIs, which the portal says need no login to read.
  They describe the API surface and contain no records.
