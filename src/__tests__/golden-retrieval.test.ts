import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { SCHEMA_SQL } from "../ingest.js";
import { resolveEntity } from "../reep.js";
import { type Database, openDatabase } from "../sqlite.js";
import {
  compareProviders,
  getProviderDocs,
  listProviders,
  resolveProviderId,
  searchDocs,
} from "../tools.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = resolve(__dirname, "..", "..", "data", "docs.db");

describe("golden retrieval evals", () => {
  let db: Database;

  beforeAll(() => {
    db = openDatabase(DB_PATH, { readonly: true });
  });

  afterAll(() => {
    db.close();
  });

  it.each([
    {
      // Big chance is qualifier 214 in Stats Perform's MA36 table; 76 is "Low Left".
      id: "opta-big-chance-qualifier-214",
      args: { query: "Opta big chance qualifier", provider: "opta", max_results: 3 },
      expected: ["| 214 | bigChance |"],
    },
    {
      id: "skillcorner-dynamic-events-furthest-line-break",
      args: { query: "SkillCorner furthest line break through around", provider: "skillcorner", max_results: 3 },
      // Only the furthest_line_break row pairs these values with PO, PP; affected_line_break is OBE.
      expected: ["| `furthest_line_break` | str |", "None / first_line / second_last_line / last_line | PO, PP |"],
    },
    {
      // The spec says first_line / second_last_line / last_line; the delivered CSV holds first / second_last / last.
      id: "skillcorner-dynamic-events-delivered-values",
      args: { query: "SkillCorner furthest_line_break values delivered CSV", provider: "skillcorner", max_results: 3 },
      expected: ["## Values in the delivered CSV", "`first` / `second_last` / `last`"],
    },
    {
      // FIFA's line-break direction values; through must stay below head height, over above it.
      id: "fifa-football-language-line-break-direction",
      args: {
        query: "FIFA line break direction through around over",
        provider: "fifa-football-language",
        max_results: 3,
      },
      expected: ["### Line break: direction", "| Through | Ball goes between the unit's two widest players, below head height."],
    },
    {
      id: "fmdb-pro-players-endpoint",
      args: { query: "FMDB Pro players endpoint", provider: "fmdb-pro", max_results: 5 },
      expected: ["/api/players", "x-api-key"],
    },
    {
      id: "transferroom-bearer-token",
      args: { query: "TransferRoom bearer token", provider: "transferroom", max_results: 5 },
      expected: ["bearer token", "apiprod.transferroom.com"],
    },
    {
      id: "transferroom-contingency-fee-likelihood",
      args: { query: "TransferRoom contingency fee trigger likelihood", provider: "transferroom", max_results: 5 },
      expected: ["n30", "`likelihoods`"],
    },
    {
      id: "transferroom-scout-incremental-pull",
      args: { query: "TransferRoom Scout deleted reports incremental pull", provider: "transferroom", max_results: 5 },
      expected: ["updatedAtFrom", "deletedAt"],
    },
    {
      id: "transferroom-wyscout-transfermarkt-ids",
      args: { query: "TransferRoom Wyscout Transfermarkt player ID", provider: "transferroom", max_results: 5 },
      expected: ["wyscout_id", "trmarkt_id"],
    },
    {
      id: "transferroom-availability-story",
      args: {
        query:
          "build player availability injury burden story injury timeline missing players injuries player matchdays squad value availability heatmap forest plot TransferRoom FMDB Pro Sportradar SportMonks Transfermarkt",
        max_results: 10,
      },
      expectedProvider: "transferroom",
      expected: [
        "Build an availability story",
        "**Category:** charting-availability",
        "`GET /injuries/competitions`",
        "`GET /injuries/players`",
        "`matches_missed_burden`",
        "`xAvailability`",
        "historical absence",
        "Do not infer causality from injury endpoints alone",
        "coefficient / forest plot",
      ],
    },
    {
      id: "sportmonks-inplay-livescores-endpoint",
      args: {
        query: "SportMonks inplay livescores endpoint base URL",
        provider: "sportmonks",
        max_results: 3,
      },
      expected: ["https://api.sportmonks.com/v3/football/livescores/inplay"],
    },
    {
      id: "sportmonks-fixtures-by-date-range",
      args: {
        query: "SportMonks fixtures date range between endpoint URL",
        provider: "sportmonks",
        max_results: 3,
      },
      expected: ["https://api.sportmonks.com/v3/football/fixtures/between/"],
    },
    {
      id: "statsbomb-shot-freeze-frame",
      args: { query: "StatsBomb shot freeze frame xG", provider: "statsbomb", max_results: 5 },
      expected: ["Shot", "xG", "freeze frame"],
    },
    {
      id: "opta-provider-xg",
      args: {
        query: "Opta provider xG qualifier 321 standard qualifier 213 match expected goals endpoint",
        provider: "opta",
        max_results: 5,
      },
      expected: ["321", "322", "matchexpectedgoals", "213"],
    },
    {
      id: "opta-goal-kick-story-qualifiers",
      args: {
        query: "Opta goal kick qualifier 124 pass end coordinates 140 141 short long goal kicks",
        provider: "opta",
        max_results: 5,
      },
      expected: ["124", "goal-kick distribution charts", "Q140/Q141"],
    },
    {
      id: "opta-var-review-delay-qualifier",
      args: {
        query: "Opta VAR review qualifier 364 delay start typeId 27 delay end typeId 28",
        provider: "opta",
        max_results: 5,
      },
      expected: ["| 364 | VARDelay |", "start delay event (typeId 27)"],
    },
    {
      id: "opta-tackle-or-blocked-pass-rule",
      args: {
        query: "Opta collection rule tackle or blocked pass, pass already played on its path",
        provider: "opta",
        max_results: 5,
      },
      expected: ["Tackle or blocked pass", "blocked pass (and an incomplete pass)"],
    },
    {
      id: "opta-crosses-not-passes",
      args: {
        query: "Do Opta pass counts include crosses, keeper throws and throw-ins?",
        provider: "opta",
        max_results: 5,
      },
      expected: ["Crosses, keeper throws and throw-ins are not passes"],
    },
    {
      id: "opta-possession-value-categories",
      args: {
        query: "Opta possession value MA30 positive and negative PV categories per player",
        provider: "opta",
        max_results: 5,
      },
      expected: ["totalPlusPass", "next 10 seconds"],
    },
    {
      id: "opta-metric-recipe-passes",
      args: {
        query: "How to count Opta passes from event data: typeId and qualifiers to exclude",
        provider: "opta",
        max_results: 5,
      },
      expected: ["| Passes, total | 1 | any |", "2, 107, 123"],
    },
    {
      id: "opta-metric-recipe-open-play-crosses",
      args: {
        query: "Opta recipe to count open-play crosses from event data",
        provider: "opta",
        max_results: 5,
      },
      expected: ["Add: qualifier 2 (`cross`) present"],
    },
    {
      id: "opta-feed-for-pass-networks",
      args: {
        query: "Which Opta feed gives pass matrix and average formation for pass networks?",
        provider: "opta",
        max_results: 5,
      },
      // The feed index row or the MA4 endpoint section both name the feed.
      expected: ["MA4", "Pass Matrix"],
    },
    {
      id: "opta-f24-event-id-not-unique",
      args: {
        query: "Opta F24 XML event_id is not unique in a match, which attribute should I join on",
        provider: "opta",
        max_results: 5,
      },
      expected: ["Both teams use the same numbers, so `event_id` alone is not unique"],
    },
    {
      id: "opta-f7-goal-booking-substitution",
      args: {
        query: "Opta F7 XML TeamData Goal Booking Substitution attributes EventID",
        provider: "opta",
        max_results: 5,
      },
      expected: ["| `TeamData/Substitution` |"],
    },
    {
      // sportlich's OpenAPI spec tags matchexpectedgoals MA12; its section lists the path.
      id: "opta-sdapi-ma12-expected-goals-endpoint",
      args: { query: "Opta SDAPI MA12 match expected goals endpoint path parameters", provider: "opta", max_results: 5 },
      expected: ["### MA12: Match expected goals", "- `/matchexpectedgoals/{outletAuthKey}/{matchUuid}`"],
    },
    {
      // The token request comes from sportlich's auth.ts; Stats Perform's pages here do not show it.
      id: "opta-sdapi-oauth-token-request",
      args: { query: "Opta Stats Perform SDAPI OAuth token request outlet key secret", provider: "opta", max_results: 5 },
      expected: ["/oauth/token/{outletAuthKey}?_rt=b&_fmt=json", "grant_type=client_credentials&scope=b2b-feeds-auth"],
    },
    {
      // Real MA1 responses spell card reasons differently from the knowledge base.
      id: "opta-ma1-card-reason-real-responses",
      args: { query: "Opta MA1 cardReason values seen in real responses Handball", provider: "opta", max_results: 5 },
      expected: ["`Professional Foul Last Man`", "`Tactical Foul`"],
    },
    {
      id: "opta-qualifier-second-assist",
      args: {
        query: "Opta qualifier 218 second assist",
        provider: "opta",
        max_results: 5,
      },
      expected: ["| 218 | secondAssist |"],
    },
    {
      id: "opta-coverage-interruption-type",
      args: {
        query: "Opta event type for coverage interruption when video coverage is lost",
        provider: "opta",
        max_results: 5,
      },
      expected: ["| 79 | Coverage interruption |"],
    },
    {
      id: "opta-ma1-delta-updates",
      args: {
        query: "Stats Perform MA1 fixtures feed _dlt delta parameter incremental polling",
        provider: "opta",
        max_results: 5,
      },
      expected: ["_dlt"],
    },
    {
      id: "opta-legacy-id-urn",
      args: {
        query: "Query Stats Perform SDAPI with an Opta legacy fixture ID urn",
        provider: "opta",
        max_results: 5,
      },
      expected: ["urn:perform:opta:fixture:"],
    },
    {
      id: "opta-save-from-teammate-effort",
      args: {
        query: "Does Opta count a goalkeeper save when the shot on target came from his own teammate?",
        provider: "opta",
        max_results: 5,
      },
      expected: ["accidental or misplaced effort on target by the keeper's own teammate"],
    },
    {
      id: "socceraction-optaloader-ma3-parser",
      args: {
        query: "socceraction OptaLoader parser for Stats Perform MA1 MA3 feeds",
        provider: "socceraction",
        max_results: 3,
      },
      expected: ['`"statsperform"` | MA1, MA3', "ma3-{competition_id}-{season_id}-{game_id}.json"],
    },
    {
      // These six rows once carried the names of other types. The IDs match
      // socceraction's and kloppy's Opta type lists.
      id: "opta-period-and-admin-event-types",
      args: {
        query: "Opta event typeId start collection end formation change punch good skill deleted event",
        provider: "opta",
        max_results: 5,
      },
      expected: [
        "| 32 | Start |",
        "| 37 | Collection End |",
        "| 40 | Formation change |",
        "| 41 | Punch |",
        "| 42 | Good skill |",
        "| 43 | Deleted event |",
      ],
    },
    {
      // These rows once carried the meanings of other qualifiers. The IDs match
      // Stats Perform's MA36 qualifier table.
      id: "opta-shot-qualifier-ids",
      args: {
        query: "Opta shot qualifiers right foot left foot other body part volley first touch big chance blocked",
        provider: "opta",
        max_results: 5,
      },
      expected: [
        "| 20 | rightFoot |",
        "| 21 | otherBodyPart |",
        "| 108 | volley |",
        "| 328 | firstTouch |",
        "| 214 | bigChance |",
        "| 146 | blockedX |",
      ],
    },
    {
      id: "opta-penalty-qualifier-variants",
      args: {
        query: "Opta penalty qualifier 9 penalty shot foul awarded",
        provider: "opta",
        max_results: 5,
      },
      expected: ["| 9 | penalty |", "typeId 4"],
    },
    {
      id: "opta-own-goal-qualifier-variants",
      args: {
        query: "Opta own goal qualifier 28 280 shot distance attribution",
        provider: "opta",
        max_results: 5,
      },
      expected: ["| 28 | ownGoal |", "reattribute", "It is not an own-goal flag; use Q28."],
    },
    {
      id: "opta-open-play-cross-story-qualifiers",
      args: {
        query: "Opta open play crosses Q2 excluding Q6 corner Q5 free kick through ball Q4 headed pass Q3",
        provider: "opta",
        max_results: 5,
      },
      expected: ["Q2", "Q5/Q6", "Q4", "Q3"],
    },
    {
      id: "opta-passmap-receiver-surfaces",
      args: {
        query:
          "Opta pass map receiver playerPass passmatrix passEndX 140 141 formationPlace matchstats inferred receiver xT game-state",
        provider: "WhoScored",
        max_results: 5,
      },
      expectedProvider: "opta",
      expected: [
        "Pass-map data surfaces",
        "`passmatrix/{token}?fx={matchId}`",
        "`playerPass[]`",
        "not the receiving player",
        "infer the receiver",
        "`formationPlace`",
      ],
    },
    {
      id: "opta-passmap-game-state-aggregates",
      args: {
        query:
          "Opta season pass map gameStateAggregates gameStateMinutes winning losing level0 drawing state minutes denominator pass network edges nodes xT filter before aggregation empty state",
        provider: "WhoScored",
        max_results: 8,
      },
      expectedProvider: "opta",
      expected: [
        "Season game-state pass-map aggregate recipe",
        "**Category:** charting-passmaps",
        "`game_state_aggregates`",
        "`game_state_minutes`",
        "`state_key_policy`",
        "`empty_state_reason`",
        "filter the pass rows before aggregation",
        "state minutes are denominators, not pass counts",
        "Label season/game-state edges as inferred",
      ],
    },
    {
      id: "opta-shot-placement-goal-mouth",
      args: {
        query:
          "build a goalmouth shot chart with GoalMouthY GoalMouthZ xGOT PSxG marker size outcome colours saved goal post crossbar post distance Opta qualifiers 102 103 321 322",
        provider: "WhoScored",
        max_results: 8,
      },
      expectedProvider: "opta",
      expected: [
        "Build a goalmouth shot chart",
        "**Category:** charting-shot-placement",
        "`matchexpectedgoals/{token}?fx={matchId}`",
        "`GoalMouthY`",
        "`GoalMouthZ`",
        "not pitch coordinates",
        "missing xGOT",
        "outcome",
        "post distance",
      ],
    },
    {
      id: "opta-wide-miss-true-endpoint",
      args: {
        query:
          "Opta worst shots wide miss distance GoalMouthY GoalMouthZ outside posts off target angular deviation spectacle score paired ball out event touchline byline clipped coordinates true endpoint",
        provider: "WhoScored",
        max_results: 8,
      },
      expectedProvider: "opta",
      expected: [
        "Wide-miss and true-endpoint recipe",
        "**Category:** charting-shot-placement",
        "`wide_miss_band`",
        "`true_exit_point`",
        "`endpoint_source`",
        "separate goal-frame placement from true ball-exit location",
        "outside-posts guard first",
        "clips pitch coordinates",
        "xGOT qualifier `322`",
      ],
    },
    {
      id: "opta-corner-delivery-sequence-analysis",
      args: {
        query:
          "build corner delivery set piece analysis second phase shots FromCorner qualifier 25 CornerTaken 6 PassEndX 140 PassEndY 141 Head 15 right foot left foot DirectCorner 263 delivery zone near post far post short corner link delivery to shot relatedEventId time window",
        provider: "WhoScored",
        max_results: 10,
      },
      expectedProvider: "opta",
      expected: [
        "Build a corner-delivery analysis",
        "**Category:** charting-set-pieces",
        "typeId `1` + Q6",
        "qualifier `25` (`fromCorner`)",
        "Direct corner / Olimpico",
        "Delivery zones and mirroring",
        "Link deliveries to shots",
        "goals per corner",
        "delivery or goals per corner-sourced shot",
      ],
    },
    {
      id: "opta-event-stream-validation",
      args: {
        query:
          "Opta event stream validation duplicate events missing goals impossible state transitions chronological order period clock relatedEventId scoreline consistency coordinate bounds raw corrected quality flags data quality",
        provider: "WhoScored",
        max_results: 8,
      },
      expectedProvider: "opta",
      expected: [
        "Event-stream validation recipe",
        "**Category:** event-types",
        "`duplicate_events`",
        "`paired_events`",
        "`scoreline_consistency`",
        "`raw_vs_corrected`",
        "validation should produce quality flags and corrected interpretation",
        "not overwrite the raw event stream",
        "missing event, duplicate event, clock-ordering issue",
      ],
    },
    {
      id: "opta-game-state-scoreline-reconstruction",
      args: {
        query:
          "game state running scoreline goal events disallowed goal qualifier 8 own goal qualifier 28 expandedMinute winning losing level0 pass maps minute filter",
        provider: "WhoScored",
        max_results: 5,
      },
      expectedProvider: "opta",
      expected: [
        "Reconstructing running scoreline",
        "qualifier `8`",
        "qualifier `28`",
        "`expandedMinute`",
        "`level0`",
        "Do not infer in-play score state from final score",
      ],
    },
    {
      id: "opta-dead-time-restart-gap",
      args: {
        query:
          "Opta ball in play approximation dead time barcode restart gap goalkeeper hold time wasting split event timeline typeId 5 ball out 16 goal 27 start delay 28 end delay qualifier 107 throw in 124 goal kick",
        provider: "WhoScored",
        max_results: 8,
      },
      expectedProvider: "opta",
      expected: [
        "Dead-time and restart-gap recipe",
        "**Category:** charting-game-state",
        "`event_derived_dead_time`",
        "typeId `5` ball out",
        "typeId `16` goal",
        "typeId `28` end delay",
        "dead-time barcode",
        "half-time does not inflate dead time",
        "official ball-in-play intervals",
      ],
    },
    {
      id: "opta-lineups-team-sheet",
      args: {
        query:
          "Opta match lineups team sheet starters bench captain formation q130 q131 q194 shirt number q59 formation slot q145 substitutions ratings",
        provider: "WhoScored",
        max_results: 5,
      },
      expectedProvider: "opta",
      expected: [
        "Team setup qualifiers",
        "typeId `34`",
        "`59` | shirt numbers",
        "`130` | team formation",
        "`131` | team-player formation",
        "`145` | formation slot",
        "`194` | captain",
        "Treat ratings as optional enrichment",
      ],
    },
    {
      id: "statsbomb-chart-coordinate-normalisation",
      args: {
        query: "StatsBomb to 0-100 coordinate normalisation shot map xG chart",
        provider: "StatsBomb Open Data",
        max_results: 5,
      },
      expectedProvider: "statsbomb",
      expected: ["120", "80", "100", "flip the coordinates"],
    },
    {
      id: "statsbomb-lineups-team-sheet",
      args: {
        query:
          "StatsBomb Open Data team sheet lineups events Starting XI tactics formation Substitution Tactical Shift starters bench shirt numbers cards position intervals from to start_reason end_reason ratings",
        provider: "StatsBomb Open Data",
        max_results: 5,
      },
      expectedProvider: "statsbomb",
      expected: [
        "Lineup data surfaces",
        "`lineups/{match_id}.json`",
        "event type `35` (`Starting XI`)",
        "event type `19` (`Substitution`)",
        "event type `36` (`Tactical Shift`)",
        "Ratings are not part of the open-data lineups/events seam",
      ],
    },
    {
      id: "wyscout-lineups-formations",
      args: {
        query: "Wyscout formation lineups team formation player positions starting eleven",
        provider: "wyscout",
        max_results: 5,
      },
      expected: ["/matches/{wyId}/formations", "formations", "lineups"],
    },
    {
      id: "fbref-provider-alias",
      args: {
        query: "FBref player season stats shooting standard table",
        provider: "fbref",
        max_results: 5,
      },
      expectedProvider: "free-sources",
      expected: ["fbref (free-sources)", "**Provider:** free-sources", "player_stats"],
    },
    {
      id: "understat-provider-alias",
      args: {
        query: "Understat shot events per-shot xG JSON data",
        provider: "understat",
        max_results: 5,
      },
      expectedProvider: "free-sources",
      expected: ["understat (free-sources)", "**Provider:** free-sources", "read_shot_events"],
    },
    {
      id: "clubelo-provider-alias",
      args: {
        query: "ClubElo historical Elo ratings API CSV run-in fixture difficulty",
        provider: "ClubElo",
        max_results: 5,
      },
      expectedProvider: "free-sources",
      expected: ["ClubElo (free-sources)", "api.clubelo.com", "fixture-difficulty", "strength prior"],
    },
    {
      id: "football-data-co-uk-provider-alias",
      args: {
        query: "football-data.co.uk Premier League CSV full time scores FTHG FTAG scorigami",
        provider: "football-data.co.uk",
        max_results: 5,
      },
      expectedProvider: "free-sources",
      expected: [
        "football-data.co.uk (free-sources)",
        "https://www.football-data.co.uk/mmz4281",
        "FTHG",
        "FTAG",
        "scorigami baselines",
      ],
    },
    {
      id: "engsoccerdata-provider-alias",
      args: {
        query: "engsoccerdata historical English football results scorigami baseline csv",
        provider: "engsoccerdata",
        max_results: 5,
      },
      expectedProvider: "free-sources",
      expected: ["engsoccerdata (free-sources)", "James P. Curley", "`england`", "`hgoal`", "`vgoal`"],
    },
    {
      id: "fmdb-provider-alias",
      args: {
        query: "FMDB player endpoint API key",
        provider: "FMDB",
        max_results: 5,
      },
      expectedProvider: "fmdb-pro",
      expected: ["FMDB (fmdb-pro)", "**Provider:** fmdb-pro", "x-api-key"],
    },
    {
      id: "whoscored-opta-family-alias",
      args: {
        query: "WhoScored shot event types qualifiers body part xG fallback",
        provider: "WhoScored",
        max_results: 5,
      },
      expectedProvider: "opta",
      expected: [
        "WhoScored (opta)",
        "**Provider:** opta",
        "Provider-first xG service recipe",
        "Body part and play-kind filters",
      ],
    },
    {
      id: "sofascore-soccerdata-alias",
      args: {
        query: "Sofascore match summary public API schedule teams score status",
        provider: "Sofascore",
        max_results: 5,
      },
      expectedProvider: "soccerdata",
      expected: ["Sofascore (soccerdata)", "**Provider:** soccerdata", "sd.Sofascore", "read_schedule"],
    },
    {
      // Previously asserted a raw Sofascore status/payload taxonomy that the
      // soccerdata reader never exposes. That section was fabricated and has
      // been removed, so this now pins the reader's real surface instead.
      id: "sofascore-reader-surface",
      args: {
        query: "Sofascore soccerdata reader league table schedule seasons",
        provider: "Sofascore",
        max_results: 5,
      },
      expectedProvider: "soccerdata",
      expected: [
        "Sofascore (soccerdata)",
        "read_leagues()",
        "read_seasons()",
        "read_league_table()",
        "read_schedule()",
      ],
    },
    {
      id: "espn-soccerdata-reader",
      args: {
        query: "ESPN public API match summary schedule team scores lineups",
        provider: "soccerdata",
        max_results: 5,
      },
      expectedProvider: "soccerdata",
      expected: ["**Provider:** soccerdata", "sd.ESPN", "read_matchsheet"],
    },
    {
      id: "fpl-player-identity",
      args: {
        query: "FPL player id code opta_code photo across seasons",
        provider: "FPL",
        max_results: 5,
      },
      expectedProvider: "fantasy-premier-league",
      expected: ["elements[].code", "opta_code", "history_past[].element_code"],
    },
    {
      id: "metrica-databallpy-alias",
      args: {
        query: "Metrica tracking events open data game provider coordinates",
        provider: "Metrica",
        max_results: 5,
      },
      expectedProvider: "databallpy",
      expected: [
        "Metrica (databallpy)",
        "**Provider:** databallpy",
        'tracking_data_provider="metrica"',
        "Has open data support",
      ],
    },
    {
      id: "sportec-databallpy-alias",
      args: {
        query: "Sportec DFL open tracking event data load_open_tracking_data",
        provider: "Sportec",
        max_results: 5,
      },
      expectedProvider: "databallpy",
      expected: [
        "Sportec (databallpy)",
        "**Provider:** databallpy",
        "sportec.load_open_tracking_data",
        "sportec.load_open_event_data",
      ],
    },
    {
      id: "second-spectrum-kloppy-alias",
      args: {
        query: "Second Spectrum tracking provider kloppy load optical data coordinates",
        provider: "Second Spectrum",
        max_results: 5,
      },
      expectedProvider: "kloppy",
      expected: [
        "Second Spectrum (kloppy)",
        "**Provider:** kloppy",
        "Second Spectrum (Tracking)",
        "secondspectrum.load",
      ],
    },
    {
      id: "second-spectrum-tracking-rendering",
      args: {
        query:
          "tracking data centre origin centimetres pitch_length pitch_width project to 0-100 fps live dead ball speed distance windows Second Spectrum Tracab",
        provider: "Second Spectrum",
        max_results: 5,
      },
      expectedProvider: "kloppy",
      expected: [
        "Rendering centre-origin tracking data",
        "`secondspectrum`",
        "`tracab`",
        "x100 = 50 +",
        "`x_m = x_cm / 100`",
        "Tracking-derived pressing timeline recipe",
        "ball_coordinates",
      ],
    },
    {
      id: "second-spectrum-delivery-bundle-validation",
      args: {
        query:
          "Second Spectrum delivery bundle metadata tracking jsonl xml physical summary splits Opta event sync aligned frame index match clock period fps player ids",
        provider: "Second Spectrum",
        max_results: 8,
      },
      expectedProvider: "kloppy",
      expected: [
        "Second Spectrum delivery-bundle validation recipe",
        "**Category:** tracking-rendering",
        "`metadata`",
        "`tracking_frames`",
        "`physical_summary`",
        "`aligned_frame_idx`",
        "period-local match clock",
        "do not assume every contract",
        "event-to-frame alignment",
        "official provider physical outputs",
      ],
    },
    {
      id: "second-spectrum-insight-markings",
      args: {
        query:
          "Second Spectrum insight feed aligned Opta event tracking marking pass pressure press run shot marking type expected completion defenders bypassed aligned clock aligned frame index",
        provider: "Second Spectrum",
        max_results: 8,
      },
      expectedProvider: "kloppy",
      expected: [
        "Second Spectrum insight-marking recipe",
        "**Category:** tracking-rendering",
        "`opta_event`",
        "`tracking_marking`",
        "`marking_type`",
        "`aligned_frame_idx`",
        "one side can be null",
        "pass, shot, pressure, press, or run",
        "expected completion",
        "defenders bypassed",
        "not a raw Opta event type",
      ],
    },
    {
      id: "second-spectrum-canonical-match-clock-sync",
      args: {
        query:
          "canonical match clock period milliseconds event tracking video sync playhead multi angle clip offset frame alignment media time frame index",
        provider: "Second Spectrum",
        max_results: 8,
      },
      expectedProvider: "kloppy",
      expected: [
        "Canonical match-clock sync recipe",
        "**Category:** tracking-rendering",
        "`canonical_clock`",
        "`event_clock`",
        "`tracking_clock`",
        "`media_clock`",
        "one canonical, period-local football clock",
        "do not sync two video assets directly",
        "Keep per-asset offsets",
        "`quality_flags`",
      ],
    },
    {
      id: "sportradar-api-alias",
      args: {
        query: "x-api-key soccer v4 extended summary base URL",
        provider: "SportRadar API",
        max_results: 5,
      },
      expectedProvider: "sportradar",
      expected: [
        "SportRadar API (sportradar)",
        "**Provider:** sportradar",
        "https://api.sportradar.com/soccer-extended",
        "x-api-key",
      ],
    },
    {
      id: "sportradar-charting-surfaces",
      args: {
        query: "Sport Event Extended Timeline x y destination_x xg_value pass direction coordinates",
        provider: "Sportradar",
        max_results: 5,
      },
      expectedProvider: "sportradar",
      expected: ["Shot map", "Pass map", "destination_x", "xg_value", "goalface_x"],
    },
    {
      id: "mplsoccer-profile-chart-data-prep",
      args: {
        query:
          "build player radar pizza chart scouting profile percentiles per 90 metrics cohort minutes threshold benchmark distribution Wyscout StatsBomb SkillCorner FMDB Pro mplsoccer PyPizza Radar lower is better",
        max_results: 10,
      },
      expectedProvider: "mplsoccer",
      expected: [
        "Player Profile Radar and Pizza Data Prep",
        "**Category:** visualizations",
        "`Radar` and `PyPizza` are chart renderers, not metric engines",
        "`percentile`",
        "named cohort",
        "minimum minutes",
        "`lower_is_better`",
        "Choose one normalisation",
        "source of each metric family",
      ],
    },
    {
      id: "mplsoccer-interactive-chart-filtering",
      args: {
        query:
          "interactive football chart filters legend filter option counts dimensions selection state filter before aggregation shot map pass map heatmap outcome body part team player",
        provider: "mplsoccer",
        max_results: 8,
      },
      expected: [
        "Interactive chart filtering",
        "**Category:** visualizations",
        "apply filters before computing the visual",
        "stable semantic keys",
        "Within one dimension",
        "Across dimensions",
        "Option counts",
        "legend item",
        "unfiltered item count",
        "empty-state reason",
      ],
    },
    {
      id: "mplsoccer-pass-flow-data-contract",
      args: {
        query:
          "pass flow chart pass origin bins circular mean resultant length relative frequency arrows missing end coordinates football",
        provider: "mplsoccer",
        max_results: 8,
      },
      expected: [
        "Flow Maps",
        "**Category:** visualizations",
        "pass-origin",
        "`direction_count`",
        "`relative_frequency`",
        "circular statistics",
        "mean resultant length",
        "at least two valid vectors",
        "missing end coordinates",
      ],
    },
    {
      id: "mplsoccer-chart-reference-layers",
      args: {
        query:
          "football chart reference layers target line benchmark peer band league average percentile band threshold annotations keep metric separate from visual overlay",
        provider: "mplsoccer",
        max_results: 8,
      },
      expected: [
        "Chart Reference Layers",
        "**Category:** visualizations",
        "`layer_kind`",
        "same unit",
        "required-pace lines",
        "rolling-form envelopes",
        "Keep generated layers separate from data series",
        "model version or grid version",
        "Clip layers to the plot area",
      ],
    },
    {
      id: "mplsoccer-bumpy-rank-snapshots",
      args: {
        query:
          "league table bump chart rank snapshots matchweek standings reachable positions ties highlighted teams bumpy chart",
        provider: "mplsoccer",
        max_results: 8,
      },
      expected: [
        "Bumpy Charts (Rank Changes)",
        "**Category:** visualizations",
        "`Bumpy` expects already-prepared rank snapshots",
        "`timepoint` / `x_list`",
        "`rank` / `y_list`",
        "`highlight_dict`",
        "Preserve ties and tie-break rules",
        "state whether each rank is a provider standings snapshot",
        "rather than silently interpolating",
      ],
    },
    {
      id: "sportmonks-season-story-fixtures",
      args: {
        query:
          "SportMonks season story fixtures completed fixtureStates 5 include events.player lineups.details scores round participants standings rounds participant details lineup type_id 11 12 rating 118 minutes 119 substitution player_id related_player_id",
        provider: "sportmonks",
        max_results: 5,
      },
      expectedProvider: "sportmonks",
      expected: [
        "Season-story data surfaces",
        "`fixtureSeasons:{seasonId};fixtureStates:5,7,8`",
        "`GET /fixtures?filters=fixtureSeasons:{seasonId};fixtureStates:5,7,8&include=events.player;lineups.details;scores;round;participants`",
        "`118` | `RATING`",
        "`119` | `MINUTES_PLAYED`",
        "`player_id` is the player coming on",
        "`related_player_id` is the player coming off",
      ],
    },
    {
      id: "sportmonks-table-possibilities",
      args: {
        query:
          "gameweek table possibilities pending fixtures simulate all win draw loss combinations reachable positions goal difference dependent tiebreaker points goal difference goals scored SportMonks standings fixture grid run-in",
        provider: "sportmonks",
        max_results: 8,
      },
      expectedProvider: "sportmonks",
      expected: [
        "Gameweek table-possibilities recipe",
        "**Category:** charting-season-stories",
        "`pending_fixture_ids`",
        "`possible_positions`",
        "`goal_difference_dependent`",
        "`scenario_count = 3 ** pending_fixture_count`",
        "De-duplicate by fixture ID",
        "points, goal difference, goals scored",
        "If no fixtures remain",
      ],
    },
    {
      id: "wyscout-analysis-story-metrics",
      args: {
        query:
          "Wyscout entertainment index PPDA possession adjusted PAdj progressive passes progressive runs deep completions deep_completition xA shot assists key passes counterpressing recoveries pressing lower 60 defensive actions",
        provider: "Wyscout",
        max_results: 5,
      },
      expectedProvider: "wyscout",
      expected: [
        "Story metric fields and tags",
        "`PPDA`",
        "`PAdj` / `Opp30`",
        "`progressive_pass`",
        "`progressive_run`",
        "`deep_completition`",
        "`shot_assist`",
        "`counterpressing_recovery`",
      ],
    },
    {
      id: "wyscout-video-offset-clip-sync",
      args: {
        query:
          "Wyscout video offsets videoTimestamp matchTimestamp event browser seek to event clip basket highlight export start end quality available qualities sync source match clock media time",
        provider: "Hudl Wyscout",
        max_results: 8,
      },
      expectedProvider: "wyscout",
      expected: [
        "Wyscout video-offset and clip-sync recipe",
        "**Category:** charting-analysis-metrics",
        "`GET /videos/{matchId}/offsets`",
        "`videoTimestamp`",
        "`matchTimestamp`",
        "`clip_url_request`",
        "`available_qualities`",
        "keep match clock and media time as separate clocks",
        "video availability is licence-dependent",
        "show sync as unavailable rather than guessing",
      ],
    },
    {
      id: "hudl-sportscode-xml-instance-format",
      args: {
        query:
          "Sportscode XML ALL_INSTANCES instance ID start end code label group text free_text instance notes seconds",
        provider: "Sportscode",
        max_results: 4,
      },
      expectedProvider: "hudl-sportscode",
      expected: [
        "**Category:** xml-format",
        "ALL_INSTANCES and instance",
        "`free_text`",
        "Up to 10 decimal places",
      ],
    },
    {
      id: "soccer-extended-probability-alias",
      args: {
        query: "win probability momentum timeline probabilities game state chart",
        provider: "Soccer Extended",
        max_results: 5,
      },
      expectedProvider: "sportradar",
      expected: [
        "Soccer Extended (sportradar)",
        "Win-probability chart",
        "Sport Event Probabilities",
        "Timeline Probabilities",
      ],
    },
    {
      id: "thesportsdb-livescore-alias",
      args: {
        query: "livescore soccer API X-API-KEY event status team name mapping",
        provider: "TheSportsDB",
        max_results: 5,
      },
      expectedProvider: "thesportsdb",
      expected: [
        "TheSportsDB (thesportsdb)",
        "**Provider:** thesportsdb",
        "X-API-KEY",
        "livescore/soccer",
        "Brighton and Hove Albion",
      ],
    },
    {
      id: "tsdb-scorigami-live-score-alias",
      args: {
        query: "Premier League live scores scorigami final status idEvent strProgress",
        provider: "TSDB",
        max_results: 5,
      },
      expectedProvider: "thesportsdb",
      expected: ["TSDB (thesportsdb)", "idEvent", "strProgress", "`FT`", "match finished"],
    },
    {
      id: "xt-expected-threat",
      args: {
        query: "xT expected threat action value grid socceraction pass carry shot chart",
        // 7, not 5: the xt metric card's sections (its summary and two variants)
        // now rank among the top results; the socceraction section is 7th.
        max_results: 7,
      },
      expectedProvider: "socceraction",
      expected: ["Expected Threat", "xT", "grid", "xT(destination zone) - xT(origin zone)"],
    },
    {
      id: "socceraction-kloppy-vaep-runtime-caveats",
      args: {
        query: "socceraction kloppy Opta convert_to_actions VAEP SPADL support best effort StatsBomb training",
        max_results: 5,
      },
      expectedProvider: "socceraction",
      expected: [
        "kloppy bridge caveats",
        "StatsBomb is the safe open-data training path",
        "Opta via kloppy is a runtime compatibility path",
        "105m x 68m",
      ],
    },
    {
      id: "kloppy-event-derived-metric-recipes",
      args: {
        query:
          "event-derived metrics xT progressive passes field tilt PPDA end_x end_y 140 141 final third zero denominator null",
        provider: "kloppy",
        max_results: 8,
      },
      expected: [
        "Territory chart and field-tilt recipe",
        "**Category:** event-derived-metrics",
        "`x >= 66.7`",
        "3x3 or 5x3 pitch zones",
        "Fixed-zone territory is not a smoothed heatmap",
        "qualifiers `140` and `141`",
        "`derived_xT` or `xT_model` with grid version",
        "end_x - start_x >= 10",
        "serialise it as `null`",
      ],
    },
    {
      id: "kloppy-tracking-off-ball-runs",
      args: {
        query:
          "tracking off-ball run detection speed threshold ball proximity trailing receive towards goal attacking direction goalkeeper anchor fps live frames football analytics",
        provider: "kloppy",
        max_results: 8,
      },
      expected: [
        "Tracking-derived off-ball runs recipe",
        "**Category:** tracking-rendering",
        "`duration_s`",
        "`peak_speed_mps`",
        "`towards_goal`",
        "live/dead flag",
        "short trailing",
        "`home_team_side` plus period",
        "provider official physical metrics",
      ],
    },
    {
      id: "kloppy-tracking-pitch-control-overlay",
      args: {
        query:
          "tracking pitch control nearest player dominance grid home away control field not probabilistic missing players one team neutral overlay live frame football analytics",
        provider: "kloppy",
        max_results: 8,
      },
      expected: [
        "Tracking-derived pitch-control overlay recipe",
        "**Category:** tracking-rendering",
        "player dominance grid",
        "not a probabilistic pitch-control model",
        "`grid_cols` / `grid_rows`",
        "`control`",
        "common metric pitch coordinate",
        "`pitch_length`",
        "`pitch_width`",
        "both teams",
        "neutral or unavailable field",
        "distance-to-space view",
      ],
    },
    {
      id: "kloppy-tracking-physical-output",
      args: {
        query:
          "derive physical output from raw tracking speed bands sprint count live ball glitch speed missing provider speed distance fallback high speed running top speed",
        provider: "kloppy",
        max_results: 8,
      },
      expected: [
        "Tracking-derived physical output recipe",
        "**Category:** tracking-rendering",
        "`total_distance_m`",
        "`sprint_count`",
        "`top_speed_mps`",
        "provider speed",
        "derive speed from adjacent coordinates",
        "glitch guard",
        "contiguous live-frame runs",
        "not the same contract as official provider physical metrics",
      ],
    },
    {
      id: "kloppy-as-at-playhead-cumulative-metrics",
      args: {
        query:
          "as at playhead cumulative per event table match metrics xT xGChain VAEP field tilt PPDA update as video plays event feed binary search canonical clock metric deltas",
        provider: "kloppy",
        max_results: 8,
      },
      expected: [
        "As-at-playhead cumulative metrics recipe",
        "**Category:** event-derived-metrics",
        "`metric_delta`",
        "`team_cumulative`",
        "`player_cumulative`",
        "`metric_version`",
        "cumulative match metrics are step functions",
        "latest row at or before",
        "different products",
        "numerator and denominator accumulators",
      ],
    },
    {
      id: "kloppy-typed-event-filter-query",
      args: {
        query:
          "natural language event query typed filter DSL slot filling not text to SQL zone into the box progressive carry provider taxonomy qualifiers event browser unsupported terms deterministic executor",
        provider: "kloppy",
        max_results: 8,
      },
      expected: [
        "Typed event-filter query recipe",
        "**Category:** event-derived-metrics",
        "`type_names[]`",
        "`requires_end_coordinates`",
        "`derived_predicates[]`",
        "not free-form text-to-SQL",
        "the language model, if present, fills slots",
        "football concepts are versioned code",
        "unsupported_terms",
        "Test each filter field in isolation",
      ],
    },
    {
      id: "kloppy-chart-ready-adapter-packets",
      args: {
        query:
          "chart ready provider adapter packets shots passes lineups match summary first stage data contract second stage chart aggregate source metadata raw provider fields",
        provider: "kloppy",
        max_results: 8,
      },
      expected: [
        "Chart-ready adapter packet recipe",
        "**Category:** event-derived-metrics",
        "`events[]`",
        "`shots[]`",
        "`passes[]`",
        "`lineups[]` / `match_lineups`",
        "`source_meta`",
        "Adapters normalise provider facts",
        "chart-specific aggregates out of provider adapters",
        "metric_version",
      ],
    },
    {
      id: "ppda-pressing",
      args: {
        query: "PPDA pressing passes allowed defensive actions opponent build-up zone",
        max_results: 5,
      },
      expectedProvider: "kloppy",
      expected: ["PPDA", "passes allowed per defensive action", "defensive action"],
    },
    {
      id: "pass-network",
      args: {
        query: "passing network pass matrix average positions player connections",
        max_results: 5,
      },
      expectedProvider: "opta",
      expected: ["Pass matrix", "average positions", "Passing networks"],
    },
    {
      id: "set-piece-shot-quality",
      args: {
        query: "corner shots set piece xG shot quality restart types Opta qualifiers",
        max_results: 5,
      },
      expectedProvider: "statsbomb",
      expected: ["Set pieces", "team_match_corner_xg", "xG per corner"],
    },
    {
      id: "free-source-contextual-story-joins",
      args: {
        query:
          "weather travel distance home advantage story fixtures results ClubElo Open-Meteo venue pitch dimensions Elo adjusted xG public data",
        max_results: 8,
      },
      expectedProvider: "free-sources",
      expected: [
        "Contextual Story Joins",
        "`away_travel_km >= 300`",
        "ClubElo(home_team, fixture_date)",
        "observed match weather",
        "never overwrite official scores",
      ],
    },
    {
      id: "free-source-xg-timeline-recipes",
      args: {
        query:
          "cumulative xG timeline shot flow score strip halftime guide full time guide goal markers sparse shots Understat Opta StatsBomb shot xG source model provider labels",
        // 15, not 12: the Sportradar reference pages shifted term weights enough to
        // move one xg-timelines section to 15th, with no new page above it.
        // 16, not 15: the wearable vendor docs did the same again, to 16th; none of
        // their pages rank above it.
        // 19, not 16: four sections of the xg, npxg and xg_assisted metric cards now
        // rank above the last free-sources section, which moved to 19th.
        max_results: 19,
      },
      expectedProvider: "free-sources",
      expected: [
        "Data contract for agents",
        "**Category:** xg-timelines",
        "`score_events[]`",
        "`time_guides[]`",
        "Do not mix xG models silently",
        "Cumulative step construction",
        "Render the lines as steps",
        "do not increment score",
      ],
    },
    {
      id: "sportradar-live-polling-feeds",
      args: { query: "Sportradar live polling Live Timelines Delta Push Events", provider: "sportradar", max_results: 3 },
      expected: ["Live Timelines Delta", "Push Events"],
    },
    {
      id: "sportradar-extended-timeline-reference",
      args: {
        query: "Sportradar extended timeline pass coordinates destination_x",
        provider: "sportradar",
        max_results: 5,
      },
      expected: ["soccer-extended-sport-event-extended-timeline", "destination_x"],
    },
    {
      id: "statsbomb-data-provenance",
      args: { query: "where does StatsBomb get its data collected", max_results: 5 },
      expectedProvider: "statsbomb",
      expected: ["StatsBomb data sources", "**Category:** first-party", "expert collectors"],
    },
    {
      id: "thesportsdb-data-provenance",
      args: { query: "TheSportsDB data sources crowd-sourced", provider: "thesportsdb", max_results: 3 },
      expected: ["TheSportsDB data sources", "crowd-sourced"],
    },
    {
      id: "football-data-co-uk-data-provenance",
      args: { query: "where does football-data.co.uk get its results", max_results: 5 },
      expectedProvider: "free-sources",
      expected: ["football-data.co.uk data sources", "XScores"],
    },
    {
      id: "statsports-high-speed-running",
      args: { query: "STATSports high speed running", provider: "statsports", max_results: 3 },
      expected: ["**Category:** drill-kpi-metrics", "`highSpeedRunningAbs`", "`hsrRelPerMin`"],
    },
    {
      id: "hawkin-countermovement-jump-rsi",
      args: { query: "Hawkin countermovement jump RSI", provider: "hawkin-dynamics", max_results: 3 },
      expected: ["Countermovement Jump metrics", "`cmjRsi`", "7nNduHeM5zETPjHxvm7s"],
    },
    {
      id: "firstbeat-trimp-training-load",
      args: { query: "Firstbeat TRIMP training load", provider: "firstbeat", max_results: 3 },
      expected: ["`trimp`", "The TRIMP sum from the past 7 days.", "`acwr`"],
    },
    {
      id: "catapult-10hz-sensor-fields",
      args: { query: "Catapult 10Hz sensor data velocity heart rate", provider: "catapult", max_results: 3 },
      expected: ["## [1] Sensor data fields (10 Hz)", "| `pl` | PlayerLoad, accumulated |", "| `hr` | Heart rate, instantaneous |"],
    },
    {
      id: "fifa-connect-id-fifa-id-format",
      args: { query: "FIFA ID format control digit", provider: "fifa-connect-id", max_results: 3 },
      expected: ["`fc:FIFAIdentifier`", "[0123456789ABCDEFGHIJKLMNPQRSTU]", "control digit"],
    },
    {
      id: "kitman-labs-injury-endpoints",
      args: { query: "Kitman Labs injuries endpoint athlete_id", provider: "kitman-labs", max_results: 3 },
      expected: ["/api/external/organisations/{organisation_id}/athlete_users/{athlete_id}/injuries", "List injuries"],
    },
    {
      id: "vald-forcedecks-tests-by-modified-date",
      args: { query: "ForceDecks test summaries ModifiedFromUtc TenantId", provider: "vald", max_results: 3 },
      expected: ["VALD ForceDecks: `GET /tests`", "`ModifiedFromUtc`", "`GetCursorPagedTestsResponse`"],
    },
    {
      id: "smrt-stats-fixture-status",
      args: { query: "SMRT Stats fixtures season matchStatus hasFinalScore", provider: "smrt-stats", max_results: 3 },
      expected: ["`GET /api/v1/datas/fixtures/{season_id}`", "`fixtures[].matchStatus`"],
    },
    {
      id: "teamworks-ams-event-sync",
      args: { query: "Smartabase synchronise event data lastSynchronisationTimeOnServer", provider: "teamworks-ams", max_results: 3 },
      expected: ["`POST /api/v1/synchronise`", "`lastSynchronisationTimeOnServer`", "`formName`"],
    },
    {
      id: "polar-team-pro-player-session-samples",
      args: { query: "Polar Team Pro player training session samples rr_intervals", provider: "polar-team-pro", max_results: 3 },
      expected: ["`GET /v1/training_sessions/{player_session_id}`", "`forward_acceleration`", "`rr_intervals`"],
    },
  ])("answers $id from sourced docs", ({ args, expected, expectedProvider }) => {
    const result = searchDocs(db, args);
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).not.toContain("No results found");
    expect(text).toContain(`**Provider:** ${expectedProvider ?? args.provider}`);
    expect(text).toContain("**Source:**");
    for (const term of expected) {
      expect(text).toContain(term);
    }
  });

  it("answers a Catapult query from Catapult's own docs, not as a provider left out", () => {
    // Catapult was listed under not_indexed until 2026-12-01, and a query naming it
    // fell through to Impect chunks with a note that Catapult was not covered.
    const text = searchDocs(db, { query: "Catapult PlayerLoad", max_results: 3 }).content[0].text;

    expect(text).toContain("## [1] Parameters in OpenField\n**Provider:** catapult");
    expect(text).not.toContain("not an indexed provider");
    expect(text).not.toContain("registered but has no indexed docs");
  });

  it("lists the newly covered club API providers", () => {
    const result = listProviders(db);
    const text = result.content[0].text;

    expect(text).toContain("**statsbomb** (298 chunks)");
    expect(text).toContain("charting-lineups (6)");
    expect(text).toContain("aliases: stats-bomb, statsbomb-open-data, statsbomb-open");
    expect(text).toContain("**wyscout** (165 chunks)");
    expect(text).toContain("api-endpoints (13)");
    expect(text).toContain("charting-analysis-metrics (7)");
    expect(text).toContain("aliases: hudl, hudl-wyscout");
    expect(text).toContain("**sportmonks** (577 chunks)");
    expect(text).toContain("charting-season-stories (7)");
    expect(text).toContain("**fmdb-pro** (39 chunks)");
    expect(text).toContain("aliases: fmdb");
    expect(text).toContain("**transferroom** (75 chunks)");
    expect(text).toContain("charting-availability (5)");
    expect(text).toContain("aliases: transfer-room");
    expect(text).toContain("**free-sources** (70 chunks)");
    expect(text).toContain("contextual-story-joins (8)");
    expect(text).toContain("xg-timelines (8)");
    expect(text).toContain(
      "aliases: fbref, football-reference, understat, clubelo, club-elo, football-data, football-data-uk, football-data-co-uk, engsoccerdata",
    );
    expect(text).toContain("**opta** (289 chunks)");
    expect(text).toContain("charting-game-state (9)");
    expect(text).toContain("charting-lineups (6)");
    expect(text).toContain("charting-passmaps (6)");
    expect(text).toContain("charting-set-pieces (6)");
    expect(text).toContain("charting-shot-placement (10)");
    expect(text).toContain("event-types (6)");
    expect(text).toContain("aliases: statsperform, stats-perform, opta-f24, whoscored, who-scored");
    expect(text).toContain("**soccerdata** (40 chunks)");
    expect(text).toContain("aliases: soccer-data, sofascore, sofa-score");
    expect(text).toContain("**espn** (21 chunks)");
    expect(text).toContain("aliases: espn-soccer, espn-fc");
    expect(text).toContain("**databallpy** (63 chunks)");
    expect(text).toContain(
      "aliases: data-ball-py, databall-py, metrica, metrica-sports, metricasports, sportec, dfl, sportec-dfl, open-dfl, tracab",
    );
    expect(text).toContain("**mplsoccer** (65 chunks)");
    expect(text).toContain("visualizations (49)");
    expect(text).toContain("**kloppy** (125 chunks)");
    expect(text).toContain("event-derived-metrics (13)");
    expect(text).toContain("tracking-rendering (13)");
    expect(text).toContain("aliases: secondspectrum, second-spectrum");
    expect(text).toContain("**sportradar** (507 chunks)");
    expect(text).toContain(
      "aliases: sport-radar, sportradar-api, soccer-extended, sportradar-soccer",
    );
    expect(text).toContain("**thesportsdb** (20 chunks)");
    expect(text).toContain("aliases: tsdb, the-sports-db, the-sportsdb, sportsdb");
    expect(text).toContain("api-endpoints");
  });

  it.each([
    {
      query: "Stats Perform",
      provider: "opta",
      expected: ["**Display name:** Opta", "**Indexed:** yes", "**Access level:** licensed"],
    },
    {
      query: "Hudl Wyscout",
      provider: "wyscout",
      expected: ["**Display name:** Wyscout", "**Indexed:** yes", "hudl-wyscout"],
    },
    {
      query: "Second Spectrum",
      provider: "kloppy",
      expected: ["**Display name:** kloppy", "**Indexed:** yes", "second-spectrum"],
    },
    {
      query: "Transfer Room",
      provider: "transferroom",
      expected: ["**Display name:** TransferRoom", "**Indexed:** yes", "transfer-room"],
    },
    {
      query: "FMDB",
      provider: "fmdb-pro",
      expected: ["**Display name:** FMDB Pro", "**Indexed:** yes", "fmdb"],
    },
    {
      query: "Sonra",
      provider: "statsports",
      expected: ["**Display name:** STATSports", "**Indexed:** yes", "statsports-sonra"],
    },
    {
      query: "Firstbeat",
      provider: "firstbeat",
      expected: ["**Display name:** Firstbeat Sports", "**Indexed:** yes", "firstbeat-sports"],
    },
    {
      query: "FIFA Connect",
      provider: "fifa-connect-id",
      expected: ["**Display name:** FIFA Connect ID", "**Indexed:** yes", "fifa-id"],
    },
    {
      query: "TeamPro",
      provider: "polar-team-pro",
      expected: ["**Display name:** Polar Team Pro", "**Indexed:** yes", "polar-teampro"],
    },
    {
      query: "Hawkin",
      provider: "hawkin-dynamics",
      expected: ["**Display name:** Hawkin Dynamics", "**Indexed:** yes", "hawkin"],
    },
    {
      query: "OpenField",
      provider: "catapult",
      expected: ["**Display name:** Catapult", "**Indexed:** yes", "catapult-sports"],
    },
    {
      query: "SmrtStats",
      provider: "smrt-stats",
      expected: ["**Display name:** SMRT Stats", "**Indexed:** yes", "smrtstats"],
    },
    {
      query: "Smartabase",
      provider: "teamworks-ams",
      expected: ["**Display name:** Teamworks AMS", "**Indexed:** yes", "smartabase"],
    },
    {
      query: "Kitman",
      provider: "kitman-labs",
      expected: ["**Display name:** Kitman Labs", "**Indexed:** yes", "kitman"],
    },
    {
      query: "ForceDecks",
      provider: "vald",
      expected: ["**Display name:** VALD", "**Indexed:** yes", "nordbord"],
    },
  ])("resolves provider alias $query to $provider", ({ query, provider, expected }) => {
    const result = resolveProviderId(db, { query });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain(`provider ID: **${provider}**`);
    for (const term of expected) {
      expect(text).toContain(term);
    }
  });

  it("reports registered providers that are not indexed yet", () => {
    // Every provider in providers.json is indexed in the real data/docs.db
    // as of this test, so this exercises the "registered but zero rows"
    // path against a throwaway in-memory db instead of relying on some
    // real provider staying uncrawled forever (that's what broke this test
    // when floodlight — its previous example — got crawled).
    const emptyDb = openDatabase(":memory:");
    emptyDb.exec(SCHEMA_SQL);

    const result = resolveProviderId(emptyDb, { query: "floodlight" });
    const text = result.content[0].text;

    emptyDb.close();

    expect(result.isError).toBeUndefined();
    expect(text).toContain("provider ID: **floodlight**");
    expect(text).toContain("**Indexed:** no");
  });

  it.each([
    {
      provider: "Opta F24",
      topic: "qualifier 214 big chance",
      expectedProvider: "opta",
      expected: ["| 214 | bigChance |", "**Source:** curated"],
    },
    {
      provider: "StatsBomb Open Data",
      topic: "shot freeze frame xG",
      expectedProvider: "statsbomb",
      expected: ["freeze frame", "**Source:**"],
    },
    {
      provider: "Hudl Wyscout",
      topic: "api match events",
      expectedProvider: "wyscout",
      expected: ["**Category:** api-endpoints", "**Source:**"],
    },
    {
      provider: "FMDB",
      topic: "players endpoint x-api-key",
      expectedProvider: "fmdb-pro",
      expected: ["/api/players", "x-api-key"],
    },
    {
      provider: "Transfer Room",
      topic: "bearer token apiprod",
      expectedProvider: "transferroom",
      expected: ["Bearer", "apiprod.transferroom.com"],
    },
    {
      provider: "Second Spectrum",
      topic: "tracking rendering official physical outputs",
      expectedProvider: "kloppy",
      expected: ["tracking-rendering", "Second Spectrum"],
    },
    {
      provider: "ForceDecks",
      topic: "tests modified",
      expectedProvider: "vald",
      expected: ["ModifiedFromUtc", "**Source:**"],
    },
    {
      provider: "Firstbeat Sports",
      topic: "usage limits daily quota",
      expectedProvider: "firstbeat",
      expected: ["5000 requests / day", "ThrottledException"],
    },
    {
      provider: "Polar Team Pro",
      topic: "rate limit burst bucket",
      expectedProvider: "polar-team-pro",
      expected: ["burst bucket", "TOO_MANY_REQUESTS"],
    },
  ])("gets provider docs for $provider", ({ provider, topic, expectedProvider, expected }) => {
    const result = getProviderDocs(db, { provider, topic, max_results: 5 });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain(`Provider docs for **${expectedProvider}**`);
    for (const term of expected) {
      expect(text).toContain(term);
    }
  });

  it("normalises get_provider_docs category labels", () => {
    const result = getProviderDocs(db, {
      provider: "Hudl Wyscout",
      category: "api endpoints",
      max_results: 2,
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("Provider docs for **wyscout**");
    expect(text).toContain('in category "api-endpoints"');
    expect(text).toContain("**Category:** api-endpoints");
  });

  it("compares coordinate systems across multiple providers", () => {
    const result = compareProviders(db, {
      topic: "coordinate systems",
      providers: ["opta", "statsbomb", "wyscout"],
    });
    const text = result.content[0].text;

    expect(text).toContain('Comparison for "coordinate systems"');
    expect(text).toContain("## opta");
    expect(text).toContain("## statsbomb");
    expect(text).toContain("## wyscout");
  });

  it("keeps explicitly requested providers in long project-style comparisons", () => {
    const result = compareProviders(db, {
      topic:
        "coordinate systems for event and tracking data including pitch dimensions origin direction of play and conversion considerations",
      providers: ["statsbomb", "wyscout", "opta", "skillcorner"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 4 provider(s)");
    expect(text).toContain("## statsbomb");
    expect(text).toContain("120 x 80");
    expect(text).toContain("## wyscout");
    expect(text).toContain("coordinates are percentages");
    expect(text).toContain("directions");
    expect(text).toContain("## opta");
    expect(text).toContain("0-100");
    expect(text).toContain("## skillcorner");
    expect(text).toContain("pitch_length");
  });

  it("normalises compare provider aliases and reports unknown requested providers", () => {
    const result = compareProviders(db, {
      topic: "players endpoint authentication API key bearer token",
      providers: ["FMDB", "Transfer Room", "Not A Provider"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("## fmdb-pro");
    expect(text).toContain("x-api-key");
    expect(text).toContain("## transferroom");
    expect(text).toContain("Bearer");
    expect(text).toContain("No matching docs found for requested provider(s): not-a-provider");
  });

  it("compares adapter coordinate normalisation for chart surfaces", () => {
    const result = compareProviders(db, {
      topic: "adapter coordinate normalisation for shot maps heatmaps pass networks",
      providers: ["StatsBomb Open Data", "Wyscout", "Opta F24", "mplsoccer"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 4 provider(s)");
    expect(text).toContain("## statsbomb");
    expect(text).toContain("120 x 80");
    expect(text).toContain("## wyscout");
    expect(text).toContain("## opta");
    expect(text).toContain("## mplsoccer");
  });

  it("compares tracking metadata needed for physical and pitch views", () => {
    const result = compareProviders(db, {
      topic: "tracking metadata pitch length width periods fps physical speed distance",
      providers: ["SkillCorner", "databallpy", "mplsoccer"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 3 provider(s)");
    expect(text).toContain("## skillcorner");
    expect(text).toContain("pitch_length");
    expect(text).toContain("## databallpy");
    expect(text).toContain("## mplsoccer");
  });

  it("distinguishes an unindexed provider filter from an empty search", () => {
    const result = searchDocs(db, {
      query: "shot map expected threat player radar",
      provider: "FutureProvider",
      max_results: 3,
    });
    const text = result.content[0].text;

    expect(result.isError).toBe(true);
    expect(text).toContain('Provider "FutureProvider (futureprovider)" is not indexed');
    expect(text).toContain("Call list_providers");
    expect(text).toContain("request_update");
  });

  it("compares ESPN endpoint notes with the soccerdata Sofascore reader", () => {
    const result = compareProviders(db, {
      topic: "public API match summary schedule team scores lineups",
      providers: ["Sofascore", "ESPN"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 2 provider(s)");
    expect(text).toContain("## soccerdata");
    expect(text).toContain("Sofascore (sd.Sofascore)");
    expect(text).toContain("## espn");
    expect(text).toContain("site.api.espn.com");
    expect(text).not.toContain("No matching docs found for requested provider(s): sofascore");
    expect(text).not.toContain("No matching docs found for requested provider(s): espn");
  });

  // This case used to assert a Sofascore status taxonomy that soccerdata does not
  // expose - fabricated content the test was holding in place. It now checks the
  // routing behaviour it was really for, against the reader's documented surface.
  it("routes match-status comparisons to soccerdata and free-sources", () => {
    const result = compareProviders(db, {
      topic: "match summary schedule scores league table season",
      providers: ["Sofascore", "FBref", "Understat"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 2 provider(s)");
    expect(text).toContain("## soccerdata");
    expect(text).toContain("read_schedule()");
    expect(text).toContain("## free-sources");
  });

  it("routes open tracking adapter names to library docs", () => {
    const result = compareProviders(db, {
      topic: "tracking coordinates pitch length width event data loaders",
      providers: ["Metrica Sports", "Sportec DFL", "Second Spectrum"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 2 provider(s)");
    expect(text).toContain("## databallpy");
    expect(text).toContain("pitch_dimensions");
    expect(text).toContain("tracking_data");
    expect(text).toContain("## kloppy");
    expect(text).toContain("Rendering centre-origin tracking data");
    expect(text).not.toContain("No matching docs found for requested provider(s): metrica-sports");
    expect(text).not.toContain("No matching docs found for requested provider(s): sportec-dfl");
    expect(text).not.toContain("No matching docs found for requested provider(s): second-spectrum");
  });

  it("compares tracking rendering semantics across tracking providers", () => {
    const result = compareProviders(db, {
      topic:
        "tracking render pitch coordinates centre origin centimetres fps live ball speed distance pitch_length pitch_width",
      providers: ["Second Spectrum", "TRACAB", "SkillCorner"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 3 provider(s)");
    expect(text).toContain("## kloppy");
    expect(text).toContain("Rendering centre-origin tracking data");
    expect(text).toContain("Tracking-derived physical output recipe");
    expect(text).toContain("live/dead flag");
    expect(text).toContain("## databallpy");
    expect(text).toContain("Origin at center of pitch");
    expect(text).toContain("## skillcorner");
    expect(text).toContain("pitch_length");
  });

  it("compares Sportradar chart fields with Opta and Wyscout shot surfaces", () => {
    const result = compareProviders(db, {
      topic: "shot maps xG event coordinates goal mouth post shot xG",
      providers: ["Sportradar", "Opta", "Wyscout"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 3 provider(s)");
    expect(text).toContain("## sportradar");
    expect(text).toContain("goalface_x");
    expect(text).toContain("xg_value");
    expect(text).toContain("## opta");
    expect(text).toContain("0-100");
    expect(text).toContain("## wyscout");
    expect(text).toContain("postShotXg");
  });

  it("compares shot placement fields across charting providers", () => {
    const result = compareProviders(db, {
      topic: "shot placement goal mouth coordinates xG xGOT body part blocked shot charts",
      providers: ["WhoScored", "StatsBomb", "Sportradar"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 3 provider(s)");
    expect(text).toContain("## opta");
    expect(text).toContain("Shot placement data surfaces");
    expect(text).toContain("Do not read qualifier `213` as xG");
    expect(text).toContain("## statsbomb");
    expect(text).toContain("Post-Shot xG");
    expect(text).toContain("## sportradar");
    expect(text).toContain("goalface_x");
  });

  it("compares public live-score APIs for bot-style polling", () => {
    const result = compareProviders(db, {
      topic: "live scores fixtures event status livescore API final score polling",
      providers: ["TheSportsDB", "SportMonks", "Sportradar"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 3 provider(s)");
    expect(text).toContain("## thesportsdb");
    expect(text).toContain("idEvent");
    expect(text).toContain("De-duplicate final-score actions");
    expect(text).toContain("## sportmonks");
    // The polling endpoints a bot actually calls, from SportMonks' own docs.
    expect(text).toContain("/livescores/inplay");
    expect(text).toContain("/livescores/latest");
    expect(text).toContain("## sportradar");
    // Sportradar answers "event status" with its sport_event_status model: the
    // reference status table, or (since its 2026-12 guide rewrite) the match-status
    // walkthrough. The polling feeds themselves are checked by sportradar-live-polling-feeds.
    expect(text).toContain("`sport_event_status`");
  });

  it("compares event-timeline game state with live-score providers", () => {
    const result = compareProviders(db, {
      topic: "game state running scoreline live scores final status disallowed own goals",
      providers: ["WhoScored", "TheSportsDB", "SportMonks"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 3 provider(s)");
    expect(text).toContain("## opta");
    expect(text).toContain("Reconstructing running scoreline");
    expect(text).toContain("Do not infer in-play score state from final score");
    expect(text).toContain("## thesportsdb");
    expect(text).toContain("Soccer Status Codes");
    expect(text).toContain("## sportmonks");
    expect(text).toContain("State IDs");
    expect(text).toContain("`INPLAY_2ND_HALF`");
    expect(text).toContain("To Be Announced");
    expect(text).toContain("Walk Over");
    expect(text).toContain("Fetch `GET /v3/football/states`");
  });

  it("compares historical baselines with live-score overlays for scoreline projects", () => {
    const result = compareProviders(db, {
      topic: "historical final scores live overlay Elo fixtures scorigami baseline",
      providers: ["ClubElo", "football-data.co.uk", "TheSportsDB"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 2 provider(s)");
    expect(text).toContain("## free-sources");
    expect(text).toContain("football-data.co.uk");
    expect(text).toContain("engsoccerdata");
    expect(text).toContain("## thesportsdb");
    expect(text).toContain("idEvent");
  });

  it("routes WhoScored project adapter questions to Opta-family docs", () => {
    const result = compareProviders(db, {
      topic: "WhoScored Opta shot event qualifiers body part xG fallback",
      providers: ["WhoScored", "Opta"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 1 provider(s)");
    expect(text).toContain("## opta");
    expect(text).toContain("Shot placement data surfaces");
    // The query also asks about xG fallback; assert on that rather than a second
    // shot-placement heading, which sat close enough to its neighbours in the
    // ranking to move on unrelated edits elsewhere in the Opta corpus.
    expect(text).toContain("Provider-first xG service recipe");
    expect(text).not.toContain("No matching docs found for requested provider(s): whoscored");
  });

  it("compares pass-map data extraction with rendering libraries", () => {
    const result = compareProviders(db, {
      topic: "pass maps passmatrix playerPass receiver inferred xT formationPlace lineup",
      providers: ["WhoScored", "mplsoccer"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("across 2 provider(s)");
    expect(text).toContain("## opta");
    expect(text).toContain("Pass-map data surfaces");
    expect(text).toContain("not the receiving player");
    expect(text).toContain("## mplsoccer");
    expect(text).toContain("Arrows (Pass Maps)");
  });

  it("suggests close provider matches for typoed provider filters", () => {
    const result = searchDocs(db, {
      query: "shot freeze frame xG",
      provider: "StatBomb",
      max_results: 3,
    });
    const text = result.content[0].text;

    expect(result.isError).toBe(true);
    expect(text).toContain('Provider "StatBomb (statbomb)" is not indexed');
    expect(text).toContain("Did you mean: statsbomb?");
  });

  it("reports unindexed providers when a comparison has no matches", () => {
    const result = compareProviders(db, {
      topic: "shot maps and xG",
      providers: ["FutureProvider"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain('No matching docs found for "shot maps and xG"');
    expect(text).toContain("Requested provider(s) not indexed: futureprovider");
    expect(text).toContain("Call list_providers");
    expect(text).toContain("request_update");
  });

  it("suggests close provider matches for comparison provider typos", () => {
    const result = compareProviders(db, {
      topic: "tracking pitch length width physical data",
      providers: ["Skill Coner"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("Requested provider(s) not indexed: skill-coner");
    expect(text).toContain("skill-coner: did you mean skillcorner?");
  });

  it("keeps typo suggestions when comparison has partial results", () => {
    const result = compareProviders(db, {
      topic: "tracking pitch length width physical data",
      providers: ["SkillCorner", "Skill Coner"],
    });
    const text = result.content[0].text;

    expect(result.isError).toBeUndefined();
    expect(text).toContain("## skillcorner");
    expect(text).toContain("No matching docs found for requested provider(s): skill-coner");
    expect(text).toContain("skill-coner: did you mean skillcorner?");
  });

  it("explains Reep authentication failures for entity resolution", async () => {
    const result = await resolveEntity(
      { name: "Arsenal", type: "team" },
      {
        env: { REEP_API_KEY: "wrong", REEP_API_URL: "https://reep.example.test/api/v1" },
        fetchImpl: async () => new Response("Unauthorized", { status: 401, statusText: "Unauthorized" }),
      },
    );
    const text = result.content[0].text;

    expect(result.isError).toBe(true);
    expect(text).toContain("The Reep API refused the key");
    expect(text).toContain("getintouch+nutmeg@withqwerty.com");
    expect(text).toContain("REEP_DUCKDB_PATH");
  });
});
