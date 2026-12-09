import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { parseFrontmatter } from "../ingest.js";
import { extractDocumentedEndpoints } from "../provider-truth.js";
import { type Database, openDatabase } from "../sqlite.js";
import { getProviderDocs, listProviders, resolveProviderId, searchDocs } from "../tools.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const DOCS = resolve(ROOT, "docs/fantasy-premier-league");

interface BootstrapFacts {
  element_types: Array<{ id: number; singular_name: string; singular_name_short: string; squad_select: number;
    squad_min_play: number; squad_max_play: number }>;
  chips: Array<{ name: string; chip_type: string; start_event: number; stop_event: number }>;
  element_count: number;
  element_id_range: [number, number];
  status_counts: Record<string, number>;
  status_chance_next_round: Record<string, Array<number | null>>;
  status_can_select: Record<string, boolean[]>;
  status_has_news: Record<string, boolean[]>;
  checks: Record<string, boolean>;
}
interface Observation {
  name: string;
  family: string;
  endpoint: string;
  url: string;
  observed_at: string;
  http_status: number;
  top_level_type: string;
  top_level_fields: string[];
  fields: Record<string, string[]>;
  facts?: Record<string, unknown>;
}

const { observations } = JSON.parse(readFileSync(resolve(ROOT, "data/fpl-observations.json"), "utf8")) as {
  observations: Observation[];
};
const ALL = [...new Set(observations.map((o) => o.family))];
const families: Record<string, string[]> = {
  "api-access.md": ALL,
  "bootstrap-static.md": ["bootstrap"],
  "players.md": ["bootstrap", "element-summary"],
  "fixtures-and-gameweeks.md": ["fixtures", "event-live", "event-status", "dream-team", "set-piece-notes"],
  "managers-and-leagues.md": ["entry", "league", "regions", "stats", "login-required"],
  "identity-and-ids.md": ["bootstrap"],
  "data-provenance.md": [],
};
const docs = readdirSync(DOCS)
  .filter((file) => file.endsWith(".md"))
  .map((file) => ({ file, text: readFileSync(resolve(DOCS, file), "utf8") }));
const doc = (file: string) => docs.find((d) => d.file === file)!.text;
const sample = (name: string) => observations.find((o) => o.name === name)!;
const bootstrap = sample("bootstrap-static").facts as unknown as BootstrapFacts;

// Documented endpoints must be observed public (HTTP 200) endpoints of the page's
// families, and each field-table row must name an observed path with an observed
// type ("number or null" needs both). This checks shape, not prose meaning.
function violations(text: string, samples: Observation[]): string[] {
  const errors: string[] = [];
  const paths = new Set(samples.filter((o) => o.http_status === 200).map((o) => o.endpoint));
  for (const endpoint of extractDocumentedEndpoints(text)) {
    if (endpoint.method !== "GET" || !paths.has(endpoint.path)) {
      errors.push(`Unobserved endpoint: ${endpoint.method} ${endpoint.path}`);
    }
  }
  for (const row of text.matchAll(/^\| `([^`]+)` \| ([^|]+) \|/gm)) {
    const [, path, cell] = row;
    if (path.startsWith("GET ")) continue;
    const seen = new Set(samples.flatMap((o) => o.fields[path] ?? []));
    const types = cell.trim().split(" or ");
    if (seen.size === 0 || !types.every((t) => seen.has(t))) {
      errors.push(`Unobserved field/type: ${path} ${cell.trim()}`);
    }
  }
  return errors;
}

function tableRows(text: string, heading: string): string[][] {
  const section = text.split(/^## /m).find((s) => s.startsWith(heading));
  expect(section, heading).toBeDefined();
  // The first table in the section, without its header and rule lines.
  const lines = section!.split("\n");
  const start = lines.findIndex((line) => line.startsWith("|"));
  const end = lines.findIndex((line, i) => i > start && !line.startsWith("|"));
  return lines
    .slice(start + 2, end === -1 ? undefined : end)
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
}

describe("Fantasy Premier League docs match dated public-endpoint observations", () => {
  it("has evidence for every documented endpoint and field table", () => {
    expect(docs.map((d) => d.file).sort()).toEqual(Object.keys(families).sort());
    for (const { file, text } of docs) {
      const samples = observations.filter((o) => families[file].includes(o.family));
      expect(violations(text, samples), file).toEqual([]);
    }
    const documented = new Set(docs.flatMap((d) => extractDocumentedEndpoints(d.text)).map((e) => e.path));
    const publicEndpoints = new Set(
      observations.filter((o) => o.family !== "login-required").map((o) => o.endpoint),
    );
    expect([...publicEndpoints].filter((path) => !documented.has(path))).toEqual([]);
    expect(docs.reduce((n, d) => n + [...d.text.matchAll(/^\| `[^`]+` \| (?:string|number|array|boolean|object|null)/gm)].length, 0))
      .toBeGreaterThan(150);
  });

  it("rejects invented endpoints, fields and wrong types", () => {
    expect(violations("`GET /api/invented/`", observations)).toHaveLength(1);
    expect(violations("`GET /api/my-team/{entry_id}/`", observations)).toHaveLength(1);
    expect(violations("| `elements[].invented` | string | Bad field |", observations)).toHaveLength(1);
    expect(violations("| `elements[].form` | number | Wrong type |", observations)).toHaveLength(1);
    expect(violations("| `elements[].code` | number or null | Never null |", observations)).toHaveLength(1);
    expect(violations("| `elements[].news_added` | string or null | Right |", observations)).toHaveLength(0);
    expect(violations("| `picks[].element` | number | Wrong family |", observations.filter((o) => o.family === "bootstrap")))
      .toHaveLength(1);
  });

  it("keeps source URLs and provenance tied to recorded requests", () => {
    const urls = new Set(observations.map((o) => o.url));
    for (const { file, text } of docs) {
      const { frontmatter } = parseFrontmatter(text);
      expect(frontmatter.source_type, file).toBe("curated");
      expect(frontmatter.upstream_version, file).toBeNull();
      if (frontmatter.archived_url) {
        expect(frontmatter.archived_url).toMatch(/^https:\/\/web\.archive\.org\/web\/\d{14}\//);
        expect(frontmatter.archived_url.endsWith(`/${frontmatter.source_url}`), file).toBe(true);
      }
      if (file !== "data-provenance.md") {
        expect(urls.has(frontmatter.source_url!), file).toBe(true);
        const source = observations.find((o) => o.url === frontmatter.source_url)!;
        expect(source.observed_at.startsWith(frontmatter.crawled_at!), file).toBe(true);
      }
      const body = text.replace(/^archived_url: .*$/m, "");
      for (const link of body.matchAll(/https:\/\/fantasy\.premierleague\.com\/api\/[^\s)]+/g)) {
        expect(urls.has(link[0]), link[0]).toBe(true);
      }
    }
    for (const o of observations) {
      expect(Number.isNaN(Date.parse(o.observed_at))).toBe(false);
      expect(o.http_status, o.name).toBe(o.family === "login-required" && o.name === "my-team" ? 403 : 200);
      expect(Object.keys(o.fields).length, o.name).toBeGreaterThan(0);
    }
  });

  it("stores structure, not personal values", () => {
    const text = readFileSync(resolve(ROOT, "data/fpl-observations.json"), "utf8");
    for (const o of observations.filter((x) => ["entry", "league", "stats"].includes(x.family))) {
      // Manager and league responses keep only counts, one-letter codes and game-wide chip names.
      const chipNames = new Set(bootstrap.chips.map((c) => c.name));
      for (const value of Object.values(o.facts ?? {})) {
        const strings = [...JSON.stringify(value).matchAll(/"([^"]*)"/g)].map((m) => m[1]);
        expect(strings.filter((v) => v.length > 1 && !chipNames.has(v)), o.name).toEqual([]);
      }
    }
    expect(text).not.toMatch(/"(player_name|entry_name|player_first_name)": "/);
  });

  it("documents the observed position map, chips and status codes exactly", () => {
    const positions = tableRows(doc("bootstrap-static.md"), "Position map");
    expect(positions.map((r) => r.slice(0, 6))).toEqual(
      bootstrap.element_types.map((t) => [t.id, t.singular_name, t.singular_name_short, t.squad_select,
        t.squad_min_play, t.squad_max_play].map(String)),
    );
    const chipRows = tableRows(doc("bootstrap-static.md"), "Chips");
    const windows = new Map<string, string[]>();
    for (const chip of bootstrap.chips) {
      windows.set(chip.name, [...(windows.get(chip.name) ?? []), `${chip.start_event} to ${chip.stop_event}`]);
    }
    expect(chipRows.map((r) => r[0]).sort()).toEqual([...windows.keys()].sort());
    for (const [name, type, window] of chipRows) {
      expect(bootstrap.chips.find((c) => c.name === name)!.chip_type).toBe(type);
      expect(window).toBe(windows.get(name)!.join(", "));
    }
    const status = tableRows(doc("players.md"), "Player availability status codes");
    expect(status.map((r) => r[0]).sort()).toEqual(Object.keys(bootstrap.status_counts).sort());
    for (const [letter, count, chance, news, canSelect] of status) {
      expect(Number(count)).toBe(bootstrap.status_counts[letter]);
      const values = bootstrap.status_chance_next_round[letter].map((v) => (v === null ? "null" : String(v)));
      expect(chance.split(/, | or /)).toEqual(values);
      expect(news).toBe(bootstrap.status_has_news[letter][0] ? "always set" : "always empty");
      expect(bootstrap.status_has_news[letter]).toHaveLength(1);
      expect(bootstrap.status_can_select[letter]).toEqual([canSelect === "true"]);
    }
  });

  it("supports the documented identity, gameweek, picks and pagination claims", () => {
    for (const check of ["opta_code_is_p_plus_code", "photo_is_code_jpg", "element_team_code_matches_team",
      "team_ids_follow_name_order", "codes_unique"]) {
      expect(bootstrap.checks[check], check).toBe(true);
    }
    expect(bootstrap.element_id_range).toEqual([1, bootstrap.element_count]);
    expect(sample("element-summary").facts?.history_past_element_code_is_code).toBe(true);
    const fixtures = sample("fixtures").facts as { fixture_count: number; fixtures_per_event: Record<string, number> };
    expect(fixtures.fixture_count).toBe(380);
    expect(Object.keys(fixtures.fixtures_per_event)).toHaveLength(38);
    expect(new Set(Object.values(fixtures.fixtures_per_event))).toEqual(new Set([10]));
    // The observer samples the current gameweek, so the names follow current_event.
    const gameweek = bootstrap.current_event;
    expect(sample(`fixtures-event-${gameweek}`).facts?.events).toEqual([gameweek]);
    expect(sample("fixtures-future").facts?.finished_values).toEqual([false]);
    expect(sample(`entry-picks-${gameweek}`).facts).toMatchObject({
      pick_count: 15, captain_multipliers: [2], starter_multipliers: [1], bench_multipliers: [0],
    });
    const pages = observations.filter((o) => o.family === "league");
    expect(pages.map((p) => p.facts?.page)).toEqual([1, 2]);
    for (const page of pages) {
      expect(page.facts?.page).toBe(Number(new URL(page.url).searchParams.get("page_standings")));
      expect(page.facts?.result_count).toBe(50);
    }
    expect(sample("event-status").facts?.points_values).toEqual(["r"]);
    expect(sample("my-team").fields).toEqual({ detail: ["string"] });
    expect(sample("me").fields.player).toEqual(["null"]);
  });
});

describe("Fantasy Premier League retrieval", () => {
  let db: Database;
  beforeAll(() => { db = openDatabase(resolve(ROOT, "data/docs.db"), { readonly: true }); });
  afterAll(() => { db.close(); });

  it.each(["FPL", "Fantasy Premier League", "fantasy-pl"])("resolves %s to the indexed provider", (query) => {
    const result = resolveProviderId(db, { query });
    expect(result.isError).toBeUndefined();
    expect(result.content[0].text).toContain("provider ID: **fantasy-premier-league**");
    expect(result.content[0].text).toContain("**Indexed:** yes");
    expect(result.content[0].text).toContain("**Access level:** public-web");
  });

  it.each([
    { query: "FPL element_type position map goalkeeper defender", expected: ["element_types[].id", "GKP"] },
    { query: "FPL player availability status codes doubtful injured", expected: ["chance_of_playing_next_round", "ElementStatus"] },
    { query: "FPL element id code season reset", expected: ["elements[].code", "533 had a different"] },
    { query: "FPL gameweek fixtures event double gameweek", expected: ["exactly 10 in each gameweek", "/api/fixtures/"] },
    { query: "FPL classic league standings pagination", expected: ["page_standings", "standings.has_next"] },
    { query: "FPL chips wildcard freehit bboost 3xc", expected: ["chip_type", "bboost"] },
  ])("retrieves $query", ({ query, expected }) => {
    const result = searchDocs(db, { query, max_results: 5 });
    const text = result.content.map((c) => c.text).join("\n");
    expect(result.isError).toBeUndefined();
    expect(text).toContain("fantasy-premier-league");
    for (const term of expected) expect(text).toContain(term);
  });

  it("lists the provider and retrieves a category through an alias", () => {
    expect(listProviders(db).content[0].text).toContain("**fantasy-premier-league**");
    const result = getProviderDocs(db, { provider: "fpl", category: "players", max_results: 10 });
    expect(result.isError).toBeUndefined();
    expect(result.content[0].text).toContain("Player availability status codes");
  });
});
