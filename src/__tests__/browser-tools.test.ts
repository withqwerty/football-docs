import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import sqlite3InitModule from "@sqlite.org/sqlite-wasm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createFootballDocs, type FootballDocs, type ModelContextLike, registerTools } from "../browser/webmcp.js";
import { DOCS_TOOL_SPECS } from "../docs-tool-specs.js";
import { getMetric, listMetrics } from "../metrics.js";
import { type Database, openDatabase } from "../sqlite.js";
import {
  compareProviders,
  getProviderDocs,
  listProviders,
  resolveProviderId,
  searchDocs,
  TOOL_NAMES,
  type ToolResponse,
} from "../tools.js";

const DB_PATH = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "data", "docs.db");
const indexBytes = new Uint8Array(readFileSync(DB_PATH));

function browserDocs(bytes: Uint8Array = indexBytes): FootballDocs {
  return createFootballDocs({
    indexUrl: "https://docs.football/webmcp/docs.db.gz",
    loadSqlite: () => sqlite3InitModule(),
    loadIndex: async () => bytes,
  });
}

const text = (response: ToolResponse) => response.content.map((part) => part.text).join("\n");

// One call per tool, with the same arguments the stdio server would pass
// after zod applies its defaults.
const CASES: Array<{ name: string; input: Record<string, unknown>; node: (db: Database) => ToolResponse }> = [
  {
    name: "search_docs",
    input: { query: "Opta goal qualifier" },
    node: (db) => searchDocs(db, { query: "Opta goal qualifier", max_results: 10 }),
  },
  {
    name: "search_docs",
    input: { query: "shot freeze frame", provider: "Hudl", max_results: 3 },
    node: (db) => searchDocs(db, { query: "shot freeze frame", provider: "Hudl", max_results: 3 }),
  },
  { name: "resolve_provider_id", input: { query: "Stats Perform" }, node: (db) => resolveProviderId(db, { query: "Stats Perform" }) },
  {
    name: "get_provider_docs",
    input: { provider: "statsbomb", topic: "shot" },
    node: (db) => getProviderDocs(db, { provider: "statsbomb", topic: "shot", max_results: 10 }),
  },
  { name: "list_providers", input: {}, node: (db) => listProviders(db) },
  {
    name: "compare_providers",
    input: { topic: "shot events", providers: ["opta", "statsbomb"] },
    node: (db) => compareProviders(db, { topic: "shot events", providers: ["opta", "statsbomb"] }),
  },
  { name: "get_metric", input: { id: "ppda.statsbomb-hudl" }, node: (db) => getMetric(db, { id: "ppda.statsbomb-hudl" }) },
  { name: "list_metrics", input: {}, node: (db) => listMetrics(db) },
];

describe("football-docs in the browser", () => {
  let nodeDb: Database;
  let docs: FootballDocs;

  beforeAll(() => {
    nodeDb = openDatabase(DB_PATH, { readonly: true });
    docs = browserDocs();
  });
  afterAll(() => nodeDb.close());

  it("offers every read-only docs tool, with the server's names and descriptions", () => {
    expect(docs.tools.map((tool) => tool.name)).toEqual(DOCS_TOOL_SPECS.map((spec) => spec.name));
    expect(docs.tools.map((tool) => tool.description)).toEqual(DOCS_TOOL_SPECS.map((spec) => spec.description));
    for (const tool of docs.tools) expect(TOOL_NAMES).toContain(tool.name);
    expect(new Set(CASES.map((c) => c.name))).toEqual(new Set(docs.tools.map((tool) => tool.name)));
  });

  it("describes inputs as JSON Schema, with defaulted fields optional", () => {
    const search = docs.tools.find((tool) => tool.name === "search_docs");
    expect(search?.inputSchema).toMatchObject({
      type: "object",
      required: ["query"],
      properties: { query: { type: "string" }, provider: { type: "string" }, max_results: { type: "number", default: 10 } },
    });
  });

  for (const { name, input, node } of CASES) {
    it(`${name} ${JSON.stringify(input)} answers exactly as the stdio server does`, async () => {
      const expected = text(node(nodeDb));
      expect(expected.length).toBeGreaterThan(50);
      await expect(docs.call(name, input)).resolves.toBe(expected);
    });
  }

  it("reads a gzipped index", async () => {
    const gzipped = browserDocs(new Uint8Array(gzipSync(indexBytes)));
    await expect(gzipped.call("resolve_provider_id", { query: "Hudl Wyscout" })).resolves.toContain("**wyscout**");
  });

  it("rejects bad input and unknown tools before touching the index", async () => {
    let loads = 0;
    const counting = createFootballDocs({
      loadSqlite: () => sqlite3InitModule(),
      loadIndex: async () => {
        loads += 1;
        return indexBytes;
      },
    });
    await expect(counting.call("search_docs", {})).rejects.toThrow(/search_docs/);
    await expect(counting.call("search_docs", { query: 7 })).rejects.toThrow(/query/);
    await expect(counting.call("request_update", {})).rejects.toThrow(/unknown tool/);
    expect(loads).toBe(0);
  });

  it("tries the index again after a failed load", async () => {
    let attempt = 0;
    const flaky = createFootballDocs({
      loadSqlite: () => sqlite3InitModule(),
      loadIndex: async () => {
        attempt += 1;
        if (attempt === 1) throw new Error("offline");
        return indexBytes;
      },
    });
    await expect(flaky.call("list_metrics")).rejects.toThrow("offline");
    await expect(flaky.call("list_metrics")).resolves.toContain("ppda");
  });

  it("registers every tool with WebMCP, and each runs through execute()", async () => {
    const registered: Array<Parameters<ModelContextLike["registerTool"]>> = [];
    const context: ModelContextLike = { registerTool: (tool, options) => void registered.push([tool, options]) };
    const controller = new AbortController();

    await registerTools(context, docs, controller.signal);

    expect(registered.map(([tool]) => tool.name)).toEqual(docs.tools.map((tool) => tool.name));
    for (const [tool, options] of registered) {
      expect(tool.annotations).toEqual({ readOnlyHint: true });
      expect(options?.signal).toBe(controller.signal);
    }
    const metric = registered.find(([tool]) => tool.name === "get_metric")?.[0];
    await expect(metric?.execute({ id: "ppda" })).resolves.toContain("PPDA");
  });
});
