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
  /** For people: the label a browser or page shows. */
  title: string;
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

/** A call from the browser's agent, so the page can show it (WebMCP: keep the page in step with the agent). */
export type AgentCall = { name: string; input: unknown; result: Promise<string> };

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

  const tools: BrowserTool[] = TOOLS.map(({ spec }) => ({
    name: spec.name,
    title: spec.title,
    description: spec.description,
    inputSchema: z.toJSONSchema(z.object(spec.inputShape), { io: "input" }) as Record<string, unknown>,
    annotations: { readOnlyHint: true },
  }));
  const byName = new Map(
    TOOLS.map(({ spec, run }, index) => [spec.name, { input: z.object(spec.inputShape), run, tool: tools[index] }] as const),
  );

  return {
    tools,

    async call(name, input) {
      const tool = byName.get(name);
      if (!tool) throw new Error(`There is no tool ${name}. The tools are: ${tools.map((t) => t.name).join(", ")}.`);
      const parsed = tool.input.safeParse(input ?? {});
      if (!parsed.success) throw new Error(inputError(tool.tool, input, parsed.error));
      const response = tool.run(await database(), parsed.data as never);
      const text = response.content.map((part) => part.text).join("\n");
      if (response.isError) throw new Error(text);
      return text;
    },
  };
}

type JsonSchemaField = { type?: string; description?: string; items?: { type?: string } };

/**
 * An input error an agent can act on: what is wrong with which field, then
 * every field with its type and description, so it can correct the call.
 */
export function inputError(tool: BrowserTool, input: unknown, error: z.ZodError): string {
  const given = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const problems = error.issues.map((issue) => {
    const field = issue.path[0];
    if (field === undefined) return "the input must be an object of named fields";
    return field in given ? `${String(field)} is not valid (${issue.message})` : `${String(field)} is required`;
  });
  const schema = tool.inputSchema as { properties?: Record<string, JsonSchemaField>; required?: string[] };
  const fields = Object.entries(schema.properties ?? {}).map(([field, spec]) => {
    const type = spec.type === "array" ? `list of ${spec.items?.type ?? "value"}s` : (spec.type ?? "value");
    const need = schema.required?.includes(field) ? "required" : "optional";
    return `- ${field} (${type}, ${need}): ${spec.description ?? ""}`.trimEnd();
  });
  return [
    `${tool.name} did not run: ${problems.join("; ")}.`,
    fields.length ? `Call it again with these fields:\n${fields.join("\n")}` : "It takes no fields.",
  ].join("\n\n");
}

export type RegisterOptions = {
  /** Abort to unregister every tool. */
  signal?: AbortSignal;
  /** Called when the browser's agent runs a tool, so the page can show the call and its result. */
  onCall?: (call: AgentCall) => void;
};

/**
 * Registers every tool with WebMCP. An input or tool error is returned as the
 * tool's result, not thrown; onCall still sees the call's own promise, which
 * rejects on an error.
 */
export async function registerTools(
  context: ModelContextLike,
  docs: FootballDocs,
  options: RegisterOptions = {},
): Promise<void> {
  await Promise.all(
    docs.tools.map((tool) =>
      context.registerTool(
        {
          ...tool,
          execute: (input) => {
            const result = docs.call(tool.name, input);
            options.onCall?.({ name: tool.name, input, result });
            // WebMCP hands the agent only a generic OperationError when execute
            // rejects (the reason goes to the console at most), so an error comes
            // back as the result: the agent reads what to correct and calls again.
            return result.catch((error: unknown) => (error instanceof Error ? error.message : String(error)));
          },
        },
        { signal: options.signal },
      ),
    ),
  );
}
