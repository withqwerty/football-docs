---
source_type: curated
source_url: https://developers.statsperform.com/feed-ma32-match-events-possession-value
upstream_version: null
crawled_at: 2026-12-10
---

# Opta metric recipes: counting stats from event data

Stats Perform's [MA32 feed page](https://developers.statsperform.com/feed-ma32-match-events-possession-value)
(June 2026) has a table titled "Useful Event Query Recipes". It maps common
counting stats to the event `typeId`, the `outcome`, extra conditions and the
qualifiers to exclude. The same recipes work on any Opta event stream that uses
F24/MA3 type and qualifier IDs. This page gives the table with the IDs as the
source states them, grouped by topic. Names of types are in `event-types.md`;
qualifier meanings are in `qualifiers.md`.

Source: Stats Perform's public knowledge base. Not checked against live
responses. "Excluding qualifiers" means: leave out events that carry any of these
qualifiers.

## Passes and crosses

To count Opta passes from event data, take typeId 1 and exclude events with qualifiers 2, 107 or 123. The rows below give the outcome and extra conditions for each pass and cross stat.

| Metric | typeId | outcome | Extra condition | Excluding qualifiers |
|---|---|---|---|---|
| Passes, total | 1 | any | Include short corners: qualifier 6 present but not qualifier 2 | 2, 107, 123 |
| Passes, successful | 1 | 1 | | 2, 107, 123 |
| Passes, unsuccessful | 1 | 0 | | 2, 107, 123 |
| Offensive (forward) passes, total / won / lost | 1 | any / 1 / 0 | `x < end_x` | 2, 107, 123 |
| Backward passes | 1 | any | `x > end_x` | 2, 107, 123 |
| Sideways passes | 1 | any | `x = end_x` | 2, 107, 123 |
| Long passes, total / won / lost | 1 | any / 1 / 0 | **Source omits the defining qualifier.** Add: qualifier 1 (`longBall`) present | 2, 107, 123 |
| Crosses in open play, total / successful / unsuccessful | 1 | any / 1 / 0 | **Source omits the defining qualifier.** Add: qualifier 2 (`cross`) present | 5, 6 |
| Corners, total | 1 | any | **Source omits the defining qualifier.** Add: qualifier 6 (`cornerTaken`) present. Crossed corners also have qualifier 2; short corners do not | |
| Corners into the box, successful / unsuccessful | 1 | 1 / 0 | Qualifier 6 (`cornerTaken`) present (added; the source omits it), and `83 < end_x < 100` and `21 < end_y < 78.9` | |
| Assists | 16 | 1 | Qualifier 55 on the goal = `eventId` of the assisting pass | |
| Key passes | 13, 14, 15, 60 | any | Qualifier 55 on the shot = `eventId` of the key pass | |
| Free kicks taken | 1, 2, 13, 14, 15 or 16 | any | **Source omits the defining qualifier.** Add: qualifier 5 (`freeKickTaken`) present | |

`end_x` and `end_y` are the pass end coordinates (qualifiers 140 and 141). Passes
exclude qualifiers 2 (cross) and 107 (throw-in), and also 123, which is not in this
repo's checked qualifier list. The set fits Opta's rule that crosses, keeper throws
and throw-ins are not passes (see `event-definitions.md`). The open-play cross rows
exclude 5 (free kick taken) and 6 (corner taken).

## Shots and goals

| Metric | typeId | outcome | Extra condition | Excluding qualifiers |
|---|---|---|---|---|
| Shots, total | 13, 14, 15, 16 | any | | 28 (own goal) |
| Shots on target | 15, 16 | | | 28 (own goal), 82 (blocked) |
| Shots off target | 13, 14 | | | |
| Shots blocked by an outfield player | 15 | any | | |
| Headed shots, total | 13, 14, 15, 16, 24 | any | **Source omits the defining qualifier.** Add: qualifier 15 (`head`) present | |
| Headed shots on target | 15, 16 | any | Add: qualifier 15 (`head`) present (the source omits it) | 82 (blocked) |
| Headed shots off target | 13, 14 | any | Add: qualifier 15 (`head`) present (the source omits it) | |
| Goals | 16 | 1 | | |
| Own goals | 16 | 1 | The event's team is the team that conceded (qualifier 28) | |

The source lists "goals from open play", "from set plays" and "from penalties"
with only typeId 16 and outcome 1, and gives no qualifier to split them. In the
headed-shot rows, `24` stands in the typeId column as the source gives it. 24 is
also the typeId of "Condition change", and the head qualifier is 15, so read
that row with care.

## Duels and defending

| Metric | typeId | outcome | Extra condition | Excluding qualifiers |
|---|---|---|---|---|
| Aerial duels, total / won / lost | 44, and 4 with qualifier 264 | any / 1 / 0 | | |
| Ground duels, total | 3, 4 (ignore qualifier 264), 7, 45, 54, 50 | any | | |
| Ground duels, won | 3, 4 (ignore qualifier 264), 7, 54 | 1 | | |
| Ground duels, lost | 3, 4 (ignore qualifier 264), 7, 45, 50 | 0 (typeId 50 is always 1) | | |
| Successful take-ons (dribbles) | 3 | 1 | | |
| Unsuccessful take-ons | 3 | 0 | Qualifier 211 marks an overrun, which is not always a duel. Including these is optional. | |
| Tackles won | 7 | 1 or 0 | 1 = tackle won and possession won or ball out of play; 0 = tackle won, no possession | |
| Tackles lost (challenge) | 45 | 0 | | |
| Interceptions | 8 | any | | |
| Fouls, total / won / conceded | 4 | any / 1 / 0 | | |
| Handballs conceded | 4 | 0 | **Incomplete:** the source gives no handball qualifier, so this row matches every foul conceded | |
| Clearances, headed, won | 12 | 1 | | |
| Clearances lost, headed clearances lost | 12 | 0 | Since October 2016, clearance events no longer have `outcome="0"` | |

The source uses qualifier 264 to split fouls: a foul (typeId 4) with 264 counts
as an aerial duel, and one without it as a ground duel. 264 and 211 are not in this
repo's checked qualifier list.

## Goalkeepers

| Metric | typeId | outcome |
|---|---|---|
| Saves, total | 10 | 1 |
| Saves that are blocks by an outfield player | 10 | 1 (an outfield player's save carries qualifier 94; see `event-types.md`) |
| Claims (keeper catches a cross) | 11 | 1 |

## Touches

Total touches: all events with typeId 1, 2, 3, 4 (outcome 1 only), 7, 8, 9, 10, 11,
12, 13, 14, 15, 16, 41, 42, 50, 54, 61, 73 or 74, any outcome. (9 is not in the
MA32 event type table.)

## Notes on the source

- The table repeats "Fouls won" and "Fouls conceded" twice with the same rule.
- Several rows in the source give only `typeId 1`, which on its own matches every
  pass or shot. The defining qualifier is added here and marked: 1 for long passes,
  2 for crosses, 5 for free kicks, 6 for corners, 15 for headers (see
  `qualifiers.md`). The goals-by-situation and handball rows stay incomplete. Rows that are not marked are as
  the source gives them.
- Typos in the source ("challenege", missing spaces) are corrected here; no IDs
  or conditions were changed.
