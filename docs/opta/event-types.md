---
source_url: https://developers.statsperform.com/feed-ma32-match-events-possession-value
source_type: curated
crawled_at: 2026-12-10
---

# Opta Event Types (F24 Specification)

Opta's event stream uses numeric `typeId` values on each event. The same IDs are
used in F24, MA3 (match events) and MA32 (match events possession value).

Sources:

- Stats Perform's public event type table on the
  [MA32 feed page](https://developers.statsperform.com/feed-ma32-match-events-possession-value)
  (June 2026). It lists every typeId below with its name and outcome rule. Scripts
  can read it, so it is the source to check new IDs against.
- F24 Appendix 1 (types) and Appendix 8 (outcomes). Since 25 November 2026 the F24
  page opens only behind the Stats Perform customer login.
- Stats Perform's MA36 event type table (August 2025), and the Opta type lists in
  socceraction 1.5.3 (`socceraction.data.opta.loader`) and kloppy 3.19
  (`statsperform` deserializer).

## Event Type Reference

Outcome rules are from F24 Appendix 8. For the types added in December 2026 (22 to 25, 29, 31, 36, 38, 39, 46, 47, 53, 56 to 58, 60, 62 to 66, 68 to 73 and 75 to 81) they are from the MA32 page. Where the two sources disagree, the note says so.

| typeId | Name | Outcome | Notes |
|--------|------|---------|-------|
| 1 | Pass | 0=miss, 1=success | Includes open play, goal kicks, corners, free kicks played as passes |
| 2 | Offside pass | always 1 | Receiving player called offside |
| 3 | Take on | 0=fail, 1=success | Dribble past opponent |
| 4 | Foul | 0=committed, 1=fouled | Events come in pairs (one per team) |
| 5 | Out | 0=put out, 1=gains possession | Ball out of play |
| 6 | Corner awarded | 0=conceded, 1=won | |
| 7 | Tackle | 0=fail, 1=wins ball | Legal ground-level challenge |
| 8 | Interception | always 1 | Intercepts opposition pass |
| 10 | Save | always 1 | GK prevents goal (also outfield with qual 94) |
| 11 | Claim | 0=drops, 1=catches | GK catches crossed ball |
| 12 | Clearance | always 1 | Defensive clearance |
| 13 | Miss | always 1 | Shot wide or over |
| 14 | Post | always 1 | Ball hits frame |
| 15 | Attempt saved | always 1 | Shot on target, saved |
| 16 | Goal | always 1 | Own goals have qualifier 28 |
| 17 | Card | always 1 | Yellow/second yellow/red via qualifiers 31/32/33 |
| 18 | Player off | always 1 | Substituted off |
| 19 | Player on | always 1 | Substituted on |
| 20 | Player retired | always 1 | Player leaves the pitch, for example injured, with no substitution. Not a red card |
| 21 | Player returns | always 1 | Player comes back on after leaving the pitch |
| 22 | Player becomes goalkeeper | always 1 | An outfield player replaces the goalkeeper |
| 23 | Goalkeeper becomes player | always 1 | The goalkeeper becomes an outfield player |
| 24 | Condition change | always 1 | Change in playing conditions |
| 25 | Official change | always 1 | Referee or linesman replaced |
| 27 | Start delay | always 1 | Play stops for a delay. With qualifier 364, a VAR review |
| 28 | End delay | always 1 | The delay ends and play restarts |
| 29 | Temporary stop | — | Temporary stop in play. The MA32 page says (October 2019) that Opta will confirm whether it is still used |
| 30 | End | always 1 | End of a period. kloppy reads the period end time from it |
| 31 | Picked an orange | — | No longer used (MA32 page, October 2019) |
| 32 | Start | always 1 | Start of a period. kloppy reads the period start time from it |
| 34 | Team set up | always 1 | Formation/lineup event |
| 35 | Player changed position | always 1 | Player moves to another position; the formation stays the same. In the MA32 table and socceraction 1.5.3; not in the MA36 table (August 2025) |
| 36 | Player changed Jersey number | always 1 | A qualifier gives the new number |
| 37 | Collection end | always 1 | |
| 38 | Temp Goal | always 1 | Goal pending detail qualifiers; changes to typeId 16 |
| 39 | Temp Attempt | always 1 | Shot pending detail qualifiers; changes to typeId 15 |
| 40 | Formation change | always 1 | In-game formation change |
| 41 | Punch | always 1 | GK punches the ball. The MA32 page gives 0 = lands with an opponent, 1 = lands with a teammate or goes out |
| 42 | Good skill | always 1 | |
| 43 | Deleted event | always 1 | Opta removed this event. Drop it before analysis; kloppy does |
| 44 | Aerial | 0=lost, 1=won | Aerial duel. Events come in pairs |
| 45 | Challenge | always 0 | Unsuccessful tackle attempt |
| 46 | Postponed | — |  |
| 47 | Rescinded card | always 1 | The referee rescinds a card after the match |
| 49 | Ball recovery | always 1 | Player gathers loose ball |
| 50 | Dispossessed | always 1 | Loses ball via opponent tackle |
| 51 | Error | always 1 | Mistake losing ball |
| 52 | Keeper pick-up | always 1 | GK picks up ball |
| 53 | Cross not claimed | always 1 | GK tries to catch a cross and misses the ball |
| 54 | Smother | always 1 | GK covers ball at attacker's feet |
| 55 | Offside provoked | always 1 | Defender's position causes offside |
| 56 | Shield ball opp | always 1 | Player shields the ball from an opponent as it runs out of play |
| 57 | Foul throw-in | 0=conceded, 1=won | Events come in pairs |
| 58 | Penalty faced | always 0 | GK faces an opposition penalty |
| 59 | Keeper sweeper | 0=possession goes to the other team, 1=kept or put out of play | GK comes off line to clear/claim. The MA32 page says always 0 |
| 60 | Chance missed | always 0 | A good chance with no shot, for example a pass only just missed |
| 61 | Ball touch | 0=lost control, 1=ball hit the player unintentionally | Bad touch / loss of control |
| 62 | Event placeholder | — |  |
| 63 | Temp Save | always 1 | Save without full details; typeId 10 follows |
| 64 | Resume | — | Match resumes on a new date after being abandoned |
| 65 | Contentious referee decision | — | A major refereeing talking point or error, assigned to a team |
| 66 | Possession Data | — | No longer recorded; it appeared every 5 minutes |
| 67 | 50/50 | 0=lost, 1=won | Two players contest loose ball. F24: not collected since 10 July 2023; the MA32 page says February 2025 |
| 68 | Referee Drop Ball | 1 by default | After an End delay (28) with the ball in play. Events come in pairs |
| 69 | Failed to Block | always 1 | No longer used. Collected only for DFL, 2013/14 to 2016/17 |
| 70 | Injury Time Announcement | always 1 | A qualifier gives the minutes added |
| 71 | Coach Setup | always 1 | Qualifiers identify the coaches and their roles |
| 72 | Caught Offside | always 1 | A player is caught offside |
| 73 | Other Ball Contact | always 1 | Automated extra event for DFL, with a tackle or interception |
| 74 | Blocked pass | always 1 | Player blocks an opponent's pass |
| 75 | Delayed start | — | The match start is delayed |
| 76 | Early end | — | The match ended early |
| 77 | Player Off Pitch | — | A player is now off the pitch |
| 78 | Temp card | — |  |
| 79 | Coverage interruption | 0=start, 1=end | Analysis interrupted; qualifier 344 = video coverage lost. Expect fewer events in the gap |
| 80 | Drop of Ball | — | GK drops the ball near themself to play it with the feet (live collection) |
| 81 | Obstacle | — | Ball touches a non-player object: goal frame (not a shot), referee, corner flag (live collection) |
| 83 | Attempted tackle | not defined in F24 | Unsuccessful tackle. Post-match collection, Tier 14 and 15, only if the match is re-analysed within 24 hours (MA32 page) |
| 84 | Deleted after review | — | An event deleted after a VAR review (from 1 March 2021). Qualifier 436 gives its typeId before deletion; a goal ruled out by VAR has 436 = `16` |

A dash means the outcome has not been checked for that type.

## Shot Events

Shot events are types 13 (miss), 14 (post), 15 (attempt saved), and 16 (goal). All share the same qualifier set for location, body part, and shot details.

## Outcome Values

| Value | Meaning |
|-------|---------|
| 0 | Unsuccessful |
| 1 | Successful |

## Period IDs

| Value | Meaning |
|-------|---------|
| 1 | First half |
| 2 | Second half |
| 3 | Extra time, first half |
| 4 | Extra time, second half |
| 5 | Penalty shoot-out |
| 10 | Half time |
| 11 | End of second half, before extra time |
| 12 | Extra-time half time |
| 13 | End of extra time, before penalties |
| 14 | Full time |
| 16 | Pre-match |

Values 10 to 13 are from the MA30 and MA32 pages.

## Event-stream validation recipe

Use this recipe when an agent asks for Opta/WhoScored event-feed validation,
logical event checks, state-transition tests, duplicate event handling, missing
goal detection, or data-quality gates before deriving metrics such as xT, VAEP,
PPDA, pass maps, dead-time, or game-state timelines.

| Check | Source fields | Rule |
|---|---|---|
| `event_identity` | event id, match id, period, clock, team, player, typeId | Keep the raw provider event id as the primary audit key. If the feed lacks a stable id, build a scoped fingerprint and mark it inferred. |
| `clock_order` | period id, `timeMin`, `timeSec`, `expandedMinute`, sequence index | Sort by period-aware clock plus provider sequence, not by display minute or array order alone. |
| `duplicate_events` | event id or scoped fingerprint | De-duplicate exact repeats before state machines; keep a duplicate count in `quality_flags`. |
| `paired_events` | typeId `4` fouls, typeId `5` outs, duel events, `relatedEventId` where available | Validate expected pairs or links, but do not fabricate the missing side. |
| `scoreline_consistency` | typeId `16` goals, qualifier `28`, typeId `84` with qualifier `436` = `16`, final score | Reconstruct valid goals and compare with the final score. A goal that VAR rules out becomes typeId `84`, not a typeId `16` event. Flag mismatches rather than forcing the event stream to agree. |
| `lineup_state` | typeIds `18`, `19`, `20`, `21`, `34`, `40`, qualifiers `130`, `131`, `145` | Check that substitutions and formation changes do not create impossible on-pitch player states. |
| `coordinate_bounds` | event `x`/`y`, pass end qualifiers `140`/`141`, goal-mouth qualifiers `102`/`103` | Validate against the field-specific coordinate scale before calculating derived metrics. |
| `raw_vs_corrected` | raw event row plus validation output | Store validation flags and any corrected interpretation separately from raw provider facts. |

Core rule: validation should produce quality flags and corrected interpretation
layers, not overwrite the raw event stream. Downstream metrics can choose whether
to exclude, repair, or display flagged rows.

Safety rule: an impossible transition is not proof that the provider event type
is wrong. It may be a missing event, duplicate event, clock-ordering issue,
licence-tier omission, or parser bug. Preserve enough evidence to inspect it.

Implementation notes:

- Run validation before metric derivation. xT, VAEP, pass networks, dead-time
  models, and game-state filters all inherit event ordering and scoreline errors.
- Keep period boundaries explicit. Do not let pre-match, half-time, full-time,
  extra-time, or post-match events leak into normal in-play state machines.
- Treat duplicate rows differently from paired rows. Fouls, duels, and ball-out
  sequences can legitimately involve more than one event at the same clock.
- Validate scoreline reconstruction with the same rules used in charting:
  count typeId `16` goals, credit own goals with qualifier `28` to the opponent,
  and do not count goals deleted after review (typeId `84`). Qualifier `8` sits on
  the offside pass (typeId `2`) that led to a disallowed goal, not on goal events.
- For coordinate checks, validate each coordinate family separately. Pitch
  coordinates, pass-end qualifiers, and goal-mouth qualifiers do not share the
  same scale.
- Return a compact `quality_flags[]` array per event and a match-level summary
  with counts for duplicates, ordering fixes, missing links, score mismatches,
  coordinate failures, and unavailable checks.
