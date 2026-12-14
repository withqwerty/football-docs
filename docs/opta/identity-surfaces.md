---
source_type: curated
source_url: https://developers.statsperform.com/feed-ma1-detailed-fixtures-results
upstream_version: null
crawled_at: 2026-12-10
---

# Opta / Stats Perform Identity Surfaces

Opta identifiers are opaque provider keys used across the Stats Perform feeds.

## Access surface

Access is through a licence with Stats Perform. This index does not
describe any other route to Opta data.

## Entity ID fields

| Entity | Common surface |
|---|---|
| Competition | competition or tournament identifier |
| Season | tournament calendar UUID |
| Stage or round | stage, phase, group, round, or schedule metadata |
| Match | fixture or match UUID |
| Team | contestant UUID |
| Player | person UUID |
| Coach or staff | person UUID plus a role attribute |

Person UUIDs can represent both players and coaches; the role is carried as a
separate attribute rather than a distinct ID space. Contestant UUIDs can
represent clubs, national teams, youth teams, reserve sides, or historical
contestants, distinguished by type/scope attributes.

## ID attributes in the Stats Perform feeds

Source: Stats Perform's public knowledge base pages for MA1 and MA32
(June 2026).

| Attribute | Meaning |
|---|---|
| `id` (on `matchInfo`, `competition`, `tournamentCalendar`, `stage`, `contestant`, `venue`) | The canonical ID: an alphanumeric UUID string |
| `playerId`, `contestantId` | Player and team UUIDs on events and lineups |
| `opId`, `opPlayerId`, `opContestantId` | The Opta legacy ID. Returned only when the request used an Opta legacy ID; an empty string when none exists |
| `ocId`, `ocPlayerId` | The Opta Core legacy ID. Returned only when the request used an Opta Core legacy ID |
| event `id` | Unique across Opta's whole event database (integer) |
| event `eventId` | Sequence number per contestant within a match, from 1. Unique only together with `contestantId` |
| `stage@formatId` | The kind of stage. It stays the same across seasons, while the stage `id` changes each season |

## Other fields

- Match: date/time, home and away contestant UUIDs, score, competition,
  season, stage, venue, and status.
- Team: contestant UUID, official name, short name, country, gender, age
  class, national-team or club scope, and active period where available.
- Person: Opta person UUID, full name, short name, date of birth,
  nationality, position, gender, and squad or career memberships.
