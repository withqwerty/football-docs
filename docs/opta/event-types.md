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
- penaltyblog's Opta mappings (MIT licence), for typeId 82, which MA32 does not list.
- Stats Perform's MA36 event type table (August 2025), and the Opta type lists in
  socceraction 1.5.3 (`socceraction.data.opta.loader`) and kloppy 3.19
  (`statsperform` deserializer).

## Event Type Reference

Names, descriptions and outcome rules are from the MA32 table, as Stats Perform
states them. The Notes column adds facts from F24 and the libraries above, and
says where F24 disagrees with MA32 (typeIds 41, 59, 67, 74 and 83).

| typeId | Name | Description and outcome (MA32 table) | Notes (other checked sources) |
|---|---|---|---|
| 1 | Pass | An attempt by one player to play the ball to a teammate (includes set pieces). outcome: 0 = Unsuccessful pass = pass did not find teammate; 1 = Successful pass |  |
| 2 | Offside Pass | A pass attempt where the intended receiving player is called offside. outcome: always set to 1 |  |
| 3 | Take On | An attempt by one player to dribble past an opponent. outcome: 0 = Unsuccessful - player lost possession or was tackled; 1 = Successful take on |  |
| 4 | Foul | Indicates a foul has been committed. The event comes in pairs, with one for the team committing the foul (has outcome = 0) and another for the team fouled (outcome = 1). |  |
| 5 | Out | Indicates the ball has gone out of play for a throw-in or goal kick. The event comes in pairs, with one for the team who have put the ball out of play (outcome = 0) and another for the team who will resume the match in possession (outcome = 1). |  |
| 6 | Corner Awarded | Indicates the ball has gone out of play for a corner kick. The event comes in pairs, with one for the team who have conceded the corner (outcome = 0) and another for the team who have won the corner (outcome = 1). |  |
| 7 | Tackle | A player successfully dispossess an opponent of the ball. outcome = 1: tackling player's team gains possession or the ball goes out of play. outcome = 0: possession remains with the opponent. |  |
| 8 | Interception | When a player intercepts any pass event between opposition players and prevents the ball reaching its target. Cannot be a clearance. outcome: always set to 1 |  |
| 10 | Save | Goalkeeper event; saving a shot on goal. Can also be an outfield player event with qualifierId 94 for blocked shot. outcome: always set to 1 |  |
| 11 | Claim | Goalkeeper only event; goalkeeper attempts to catch an aerial ball. outcome: 0 = Keeper drops the ball after an attempted catch from a cross. They may then pick up the ball again and retain possession - this would be a separate event. 1 = Keeper catches the cross in one attempt, for example no drop. |  |
| 12 | Clearance | Player deliberately attempts to clear away/put the ball out of play without intentionally targeting the ball towards a teammate. outcome: always set to 1 |  |
| 13 | Miss | A shot which goes/is projected to travel wide or over the goal. outcome: always set to 1 |  |
| 14 | Post | A shot which directly hits the frame of the goal. outcome: always set to 1 |  |
| 15 | Attempt Saved | A shot which is saved by the goalkeeper or blocked by an opposition player. The player performing the event is the shooter. outcome: always set to 1 |  |
| 16 | Goal | All goals. outcome: always set to 1 | Own goals carry qualifier 28 |
| 17 | Card | A player is given a card by the referee; qualifiers will indicate whether this was a yellow, second yellow or straight red, as well as the reason for the card. outcome: always set to 1 | Card type in qualifiers 31 (yellow), 32 (second yellow), 33 (red) |
| 18 | Player off | Player is substituted off. outcome: always set to 1 |  |
| 19 | Player on | Player comes on as a substitute. outcome: always set to 1 |  |
| 20 | Player retired | Player is forced to leave the pitch due to injury and the team have no substitutions left. outcome: always set to 1 | Not a red card |
| 21 | Player returns | Player comes back on the pitch. outcome: always set to 1 |  |
| 22 | Player becomes goalkeeper | When an outfield player has to replace the goalkeeper. outcome: always set to 1 |  |
| 23 | Goalkeeper becomes player | Goalkeeper becomes an outfield player. outcome: always set to 1 |  |
| 24 | Condition change | Change in playing conditions. outcome: always set to 1 |  |
| 25 | Official change | Referee or linesman is replaced. outcome: always set to 1 |  |
| 27 | Start delay | Used to signify the start of a stoppage in play, such as a player injured on the field. outcome: always set to 1 | With qualifier 364, a VAR review |
| 28 | End delay | Used when the stoppage ends and play resumes. outcome: always set to 1 |  |
| 29 | Temporary stop | Indicates that there has been a temporary stop in play Note - October 2019: We will update the documention soon to confirm whether this Event Type ID is still used |  |
| 30 | End | End of a match period. outcome: always set to 1 | kloppy reads the period end time from it |
| 31 | Picked an orange | Note - October 2019: No longer used |  |
| 32 | Start | Start of a match period. outcome: always set to 1 | kloppy reads the period start time from it |
| 34 | Team set up | The qualifiers on this event show team lineup and formation information. outcome: always set to 1 |  |
| 35 | Player changed position | Player moved to a different position, but the team formation remained the same. outcome: always set to 1 | Also in socceraction 1.5.3; not in Stats Perform's MA36 table (August 2025) |
| 36 | Player changed Jersey number | Player is forced to change jersey number; an associated qualifier will show the new number. outcome: always set to 1 |  |
| 37 | Collection End | Signals that the match is over and data collection has been completed. outcome: always set to 1 |  |
| 38 | Temp Goal | Goal has occurred but it is pending additional detail qualifiers from Opta. Will change to event typeId 16. outcome: always set to 1 |  |
| 39 | Temp Attempt | Shot on goal has occurred but is pending additional detail qualifiers from Opta. Will change to event typeId 15. outcome: always set to 1 |  |
| 40 | Formation change | Team alters its formation. outcome: always set to 1 |  |
| 41 | Punch | Goalkeeper only event; goalkeeper punches the ball. outcome = 0 - the punch lands at an opposition player outcome = 1 - the punch either lands at the goalkeeper's own team or goes out of play | F24 Appendix 8: outcome always 1 |
| 42 | Good skill | A player shows a good piece of skill on the ball, such as a step over or turn on the ball. outcome: always set to 1 |  |
| 43 | Deleted event | Event has been deleted - the event will remain as it was originally with the same event ID but will be present with the event typeId changed to 43. outcome: always set to 1 | Drop it before analysis; kloppy does |
| 44 | Aerial | Two players from opposing teams contest an aerial ball; these events come in pairs, one for each player, with the outcome indicating the success/failure of the aerial duel. outcome = 0 - Player lost aerial duel outcome = 1 - Player won aerial duel |  |
| 45 | Challenge | A player unsuccessfully attempts to tackle an opponent, making no contact with the ball as the opponent dribbles past them. outcome: always set to 0 - a challenge by definition is unsuccessful and the player does not win the ball (winning the ball = would be a tackle, eg typeId 7). |  |
| 46 | Postponed |  |  |
| 47 | Rescinded card | This can occur post match if the referee rescinds a card they have awarded. outcome: always set to 1 |  |
| 49 | Ball recovery | A player gathers a loose ball and gains control of possession for their team. outcome: always set to 1 |  |
| 50 | Dispossessed | Player is successfully tackled and loses possession of the ball. outcome: always set to 1 |  |
| 51 | Error | An error by a player, resulting in a shot or goal by the opposition. outcome: always set to 1 |  |
| 52 | Keeper pick-up | Goalkeeper only event; goalkeeper picks up the ball. outcome: always set to 1 |  |
| 53 | Cross not claimed | Goalkeeper only event; goalkeeper attempts to catch a cross and fails to make contact with the ball (does not claim the cross). outcome: always set to 1 |  |
| 54 | Smother | Goalkeeper only event; goalkeeper covers a ground ball in the box and collects it, winning possession. outcome: always set to 1 |  |
| 55 | Offside provoked | Awarded to the last defender when an offside decision is given against an attacking player. outcome: always set to 1 |  |
| 56 | Shield ball opp | A player uses their body to shield the ball from an opponent as it rolls out of play. outcome: always set to 1 |  |
| 57 | Foul throw-in | A player takes a throw-in incorrectly, resulting in the throw being awarded to the other team. These events come in pairs; one for the player who commits the foul throw, another for the team that is then awarded the throw-in. outcome = 0 - Player who conceded the foul throw outcome = 1 - Player who won the foul throw |  |
| 58 | Penalty faced | Goalkeeper only event; goalkeeper faces an opposition penalty. outcome: always set to 0 |  |
| 59 | Keeper Sweeper | Goalkeeper only event; goalkeeper comes off their line to clear or claim the ball. outcome: always set to 0 | F24 Appendix 8: 0 = possession goes to the other team, 1 = kept or put out of play |
| 60 | Chance missed | Used when a team/player does not actually have a shot on goal, but was in a good position to score and a player failed to generate a shot on goal - for example, only just missed receiving a pass. outcome: always set to 0 |  |
| 61 | Ball touch | A player unsuccessfully controls the ball and loses possession (for example, makes a bad touch on the ball). outcome = 0: the player attempted to control the ball and failed (lost possession). outcome = 1: the ball simply hit the player unintentionally, and they made no attempt to control it. |  |
| 62 | Event placeholder |  |  |
| 63 | Temp Save | An event indicating a save has occurred but without full details. Event typeId 10 will follow shortly afterwards with full details. outcome: always set to 1 |  |
| 64 | Resume | The match has resumed on a new date after being abandoned mid-way through the game/during gameplay on a previous date |  |
| 65 | Contentious referee decision | Any major talking point or error made by the referee - decision will be assigned to the relevant team. |  |
| 66 | Possession Data | Note: No longer recorded in the feed Possession event will appear every 5 mins |  |
| 67 | 50/50 | Two players run in and contend for a loose ball. These events come in pairs, one for each player, and indicates who gets to the ball first: outcome = 0 player lost 50/50 duel outcome = 1 player won 50/50 duel Note: February 2025 - event is no longer collected. | F24: not collected since 10 July 2023 |
| 68 | Referee Drop Ball | Occurs after an 'End Delay' event (typeId 28) when a match resumes, having been stopped by the referee with the ball in play. This event comes in pairs, with an event given to both teams on restart. outcome = none (set to 1 by default) |  |
| 69 | Failed to Block | Note - October 2019: No longer used (collected only for DFL between 2013/14 and 2016/17) A player fails to block a pass or shot attempt, despite being a distance of one metre or less from the attempt (challenge lost). outcome: always set to 1 |  |
| 70 | Injury Time Announcement | Used when the amount of injury time is announced; the number of minutes added on is shown by an associated qualifier. outcome: always set to 1 |  |
| 71 | Coach Setup | The qualifiers on this event identify team coaches and their roles. outcome: always set to 1 |  |
| 72 | Caught Offside | Indicates that a player has been caught offside. outcome: always set to 1 |  |
| 73 | Other Ball Contact | Note: This is an automated extra event for DFL. It comes with a tackle or an interception and indicates if the player who made the tackle/interception retained the ball after this action or if the tackle/interception was a single ball touch (other ball contact with event type 'Interception' (8), type 'Defensive Clearance', or type 'Tackle Retained Ball'). outcome: always set to 1 |  |
| 74 | Blocked Pass | A player blocks a pass attempt by an opponent; similar to an Interception, but the player is already very close to the ball. | F24 Appendix 8: outcome always 1 |
| 75 | Delayed start | The match start has been delayed. |  |
| 76 | Early end | The match has had an early end. |  |
| 77 | Player Off Pitch | Indicates that a player is now off the pitch. |  |
| 78 | Temp card |  |  |
| 79 | Coverage interruption | Indicates that the game (and our analysis) was interrupted; outcome 0 = start of interruption, outcome 1 = end of interruption), qualifier 344 (video coverage lost). The event will be input by the analysts at the beginning and end of the interruption to explain why fewer events may be input during that time. |  |
| 80 | Drop of Ball | A goalkeeper drops the ball close to himself with the intention to play it with their feet. Live (live data collection). |  |
| 81 | Obstacle | Ball touches the goal frame, the referee, the corner flag or any other non-player object on the field (excludes attempts that hit the woodwork). Live (live data collection). |  |
| 82 | Control | Not in the MA32 table. penaltyblog describes it as a ball touch not covered by another event type | Source: penaltyblog's Opta mappings (see `qualifiers-full.md`) |
| 83 | Attempted tackle | A player has attempted to tackle an opponent but has been unsuccessful. Post (post-game data collection). Note: This event will only be visible if the match is re-analysed within 24 hours of the match end time and date. Tier 14 and 15. | Not defined in F24 Appendix 8 |
| 84 | Deleted After Review | This New Event type and type_id in order that the Contentious Referee Decision can be linked to it for all VAR cases. The deleted goal will now be a 'Deleted after review' event; we will now be able to link the CRD to this event, like we do to other non-deleted events. It keeps all the previous qualifier information, just like a regular deleted event does. (Added March 2021) | An event deleted after a VAR review (from 1 March 2021). Qualifier 436 gives its typeId before deletion; a goal ruled out by VAR has 436 = `16` |

Where MA32 gives no outcome rule, the description has none.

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
