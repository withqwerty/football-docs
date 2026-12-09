/**
 * football-docs in the browser: the read-only docs tools over the published
 * index, registered with WebMCP (document.modelContext) so that a browser's
 * agent can call them, and callable directly by a page (docs.football's
 * "Try it" panel).
 *
 * The descriptions and input schemas are the stdio server's
 * (src/docs-tool-specs.ts). SQLite and the index load on the first call, not
 * when the module loads.
 *
 * Built by scripts/build-browser.mjs into dist-browser/, which each release
 * attaches as football-docs-browser.tgz.
 */

import type { Sqlite3Static } from "@sqlite.org/sqlite-wasm";
import { z } from "zod";
import {
  COMPARE_PROVIDERS,
  type DocsToolSpec,
  GET_METRIC,
  GET_PROVIDER_DOCS,
  LIST_METRICS,
  LIST_PROVIDERS,
  RESOLVE_PROVIDER_ID,
  SEARCH_DOCS,
} from "../docs-tool-specs.js";
import { getMetric, listMetrics } from "../metrics.js";
import type { Database } from "../sqlite.js";
import {
  compareProviders,
  getProviderDocs,
  listProviders,
  resolveProviderId,
  searchDocs,
  type ToolResponse,
} from "../tools.js";
import { gunzipIfNeeded, openIndexBytes } from "./wasm-database.js";

type Handler = (db: Database, args: never) => ToolResponse;

const TOOLS: Array<{ spec: DocsToolSpec; run: Handler }> = [
  { spec: SEARCH_DOCS, run: searchDocs as Handler },
  { spec: RESOLVE_PROVIDER_ID, run: resolveProviderId as Handler },
  { spec: GET_PROVIDER_DOCS, run: getProviderDocs as Handler },
  { spec: LIST_PROVIDERS, run: ((db: Database) => listProviders(db)) as Handler },
  { spec: COMPARE_PROVIDERS, run: compareProviders as Handler },
  { spec: GET_METRIC, run: getMetric as Handler },
  { spec: LIST_METRICS, run: ((db: Database) => listMetrics(db)) as Handler },
];

export type BrowserTool = {
  name: string;
  description: string;
  /** JSON Schema for the input, as WebMCP and MCP clients expect. */
  inputSchema: Record<string, unknown>;
  annotations: { readOnlyHint: true };
};

export type FootballDocsOptions = {
  /** The gzipped (or plain) docs index. Default: docs.db.gz beside this module. */
  indexUrl?: string | URL;
  /** For tests: where SQLite comes from. Default: the bundled WebAssembly build. */
  loadSqlite?: () => Promise<Sqlite3Static>;
  /** For tests: how the index is read. Default: fetch(). */
  loadIndex?: (url: URL) => Promise<Uint8Array>;
};

export type FootballDocs = {
  tools: BrowserTool[];
  /** Runs a tool. Resolves to the text an MCP client would see; rejects on bad input or a tool error. */
  call(name: string, input?: unknown): Promise<string>;
};

/** The subset of WebMCP's ModelContext this module uses. */
export type ModelContextLike = {
  registerTool(
    tool: BrowserTool & { execute(input: unknown): Promise<string> },
    options?: { signal?: AbortSignal },
  ): Promise<unknown> | unknown;
};

async function fetchIndex(url: URL): Promise<Uint8Array> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`docs index: HTTP ${response.status} from ${url}`);
  return new Uint8Array(await response.arrayBuffer());
}

async function loadBundledSqlite(): Promise<Sqlite3Static> {
  const { default: init } = await import("@sqlite.org/sqlite-wasm");
  return init();
}

export function createFootballDocs(options: FootballDocsOptions = {}): FootballDocs {
  const indexUrl = new URL(options.indexUrl ?? "docs.db.gz", import.meta.url);
  const loadSqlite = options.loadSqlite ?? loadBundledSqlite;
  const loadIndex = options.loadIndex ?? fetchIndex;

  let opening: Promise<Database> | undefined;
  const database = () => {
    opening ??= Promise.all([loadSqlite(), loadIndex(indexUrl).then(gunzipIfNeeded)])
      .then(([sqlite3, bytes]) => openIndexBytes(sqlite3, bytes))
      .catch((error: unknown) => {
        opening = undefined; // let the next call try again
        throw error;
      });
    return opening;
  };

  const byName = new Map(
    TOOLS.map(({ spec, run }) => [spec.name, { input: z.object(spec.inputShape), run }] as const),
  );

  return {
    tools: TOOLS.map(({ spec }) => ({
      name: spec.name,
      description: spec.description,
      inputSchema: z.toJSONSchema(z.object(spec.inputShape), { io: "input" }) as Record<string, unknown>,
      annotations: { readOnlyHint: true },
    })),

    async call(name, input) {
      const tool = byName.get(name);
      if (!tool) throw new Error(`unknown tool ${name}`);
      const parsed = tool.input.safeParse(input ?? {});
      if (!parsed.success) throw new Error(`${name}: ${z.prettifyError(parsed.error)}`);
      const response = tool.run(await database(), parsed.data as never);
      const text = response.content.map((part) => part.text).join("\n");
      if (response.isError) throw new Error(text);
      return text;
    },
  };
}

/** Registers every tool with WebMCP. Abort the signal to unregister them. */
export async function registerTools(
  context: ModelContextLike,
  docs: FootballDocs,
  signal?: AbortSignal,
): Promise<void> {
  await Promise.all(
    docs.tools.map((tool) =>
      context.registerTool({ ...tool, execute: (input) => docs.call(tool.name, input) }, { signal }),
    ),
  );
}
