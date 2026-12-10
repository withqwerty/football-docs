---
source_type: curated
source_url: https://developers.statsperform.com/feed-ma1-detailed-fixtures-results
upstream_version: null
crawled_at: 2026-12-10
---

# Opta / Stats Perform Identity Surfaces

Opta identifiers are opaque provider keys used across the SDAPI feeds and
Opta Analyst public surfaces.

## Access surface

Primary access is through licensed Stats Perform / Opta feeds or customer
exports. Public-facing Opta Analyst pages expose some of the same entities
at a lower level of detail.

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

## ID attributes in the Stats Perform feeds (SDAPI)

Source: Stats Perform's public knowledge base pages for MA1, MA30, MA32 and the
prediction feeds (June 2026).

| Attribute | Meaning |
|---|---|
| `id` (on `matchInfo`, `competition`, `tournamentCalendar`, `stage`, `contestant`, `venue`) | The canonical ID: an alphanumeric UUID string |
| `playerId`, `contestantId` | Player and team UUIDs on events and lineups |
| `opId`, `opPlayerId`, `opContestantId` | The Opta legacy ID. Returned only when the request used an Opta legacy ID; an empty string when none exists |
| `ocId`, `ocPlayerId` | The Opta Core legacy ID. Returned only when the request used an Opta Core legacy ID |
| event `id` | Unique across Opta's whole event database (integer) |
| event `eventId` | Sequence number per contestant within a match, from 1. Unique only together with `contestantId` |
| `stage@formatId` | The kind of stage. It stays the same across seasons, while the stage `id` changes each season |

Legacy IDs go into query parameters as URNs:

| Namespace | Example |
|---|---|
| Opta legacy fixture | `fx=urn:perform:opta:fixture:{optaMatchId}` |
| Opta Core legacy stage | `stg=urn:perform:optacore:stage:{ocId}` |
| Stats legacy fixture, contestant, tournament calendar | `urn:perform:stats:fixture:{statsId}`, `urn:perform:stats:contestant:{statsId}`, `urn:perform:stats:tournamentCalendar:{statsId}` |

Rules:

- In one request, every ID filter must use the same ID type: all UUIDs, all Opta
  Core IDs or all Opta IDs. Mixed types return an error.
- `fx` takes one legacy ID only, not a comma-separated list.
- `_lcl=en-op` returns Opta names in English in place of Opta Core names. Do not
  combine it with another `_lcl` value (error `10203`).

## Other fields

- Match: date/time, home and away contestant UUIDs, score, competition,
  season, stage, venue, and status.
- Team: contestant UUID, official name, short name, country, gender, age
  class, national-team or club scope, and active period where available.
- Person: Opta person UUID, full name, short name, date of birth,
  nationality, position, gender, and squad or career memberships.
