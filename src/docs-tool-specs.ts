/**
 * The read-only docs tools' names, descriptions and input shapes, shared by
 * the stdio server (src/index.ts) and the browser build (src/browser/), so an
 * agent sees the same tools in both. Only zod: no Node modules here.
 *
 * Each input field has a `title` (zod .meta), the label a person sees for it,
 * for example on docs.football's Try the tools forms.
 */

import { z } from "zod";

export type DocsToolSpec<Shape extends z.ZodRawShape = z.ZodRawShape> = {
  name: string;
  /** For people: the label browsers (WebMCP) and MCP clients show, and docs.football's tab. */
  title: string;
  description: string;
  inputShape: Shape;
  annotations: { readOnlyHint: true; destructiveHint: false; openWorldHint: false };
};

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, openWorldHint: false } as const;

export const SEARCH_DOCS = {
  name: "search_docs",
  title: "Search the docs",
  description: "Search football data provider documentation. Use for finding event types, qualifier IDs, API endpoints, coordinate systems, data models, and cross-provider mappings. Returns the most relevant documentation chunks. Results that do not contain every query term are marked \"partial\", and the reply names any query term that no indexed doc mentions: if the question is about that term, it is not indexed. It also says when the query names a provider that is not indexed, and why.",
  inputShape: {
    query: z
      .string()
      .describe(
        "Search query. Examples: 'Opta goal qualifier', 'StatsBomb shot event type', 'coordinate system differences', 'xG qualifier ID', 'SportMonks fixture endpoint', 'FMDB Pro players endpoint'",
      )
      .meta({ title: "Search for" }),
    provider: z
      .string()
      .optional()
      .describe(
        "Optional provider filter. Use list_providers for indexed provider keys. Common aliases such as fbref, understat, ClubElo, football-data.co.uk, engsoccerdata, Sofascore, ESPN, FMDB, TransferRoom, Hudl Wyscout, Stats Perform, Opta F24, WhoScored, Metrica, Sportec/DFL, TRACAB, Second Spectrum, SportRadar API, Soccer Extended, TheSportsDB, and TSDB are accepted.",
      )
      .meta({ title: "Provider" }),
    max_results: z
      .number()
      .optional()
      .default(10)
      .describe("Maximum number of results to return (default 10)")
      .meta({ title: "Results" }),
  },
  annotations: READ_ONLY,
} satisfies DocsToolSpec;

export const RESOLVE_PROVIDER_ID = {
  name: "resolve_provider_id",
  title: "Find a provider",
  description: "Resolve a football data provider name or alias to the canonical football-docs provider key before searching. Use when users mention brands, vendors, products, or aliases such as Stats Perform, Opta F24, Hudl Wyscout, Second Spectrum, FMDB, Transfer Room, FBref, Sofascore, or TheSportsDB.",
  inputShape: {
    query: z
      .string()
      .describe("Provider name, brand, product, or alias to resolve to a canonical provider key.")
      .meta({ title: "Provider name" }),
  },
  annotations: READ_ONLY,
} satisfies DocsToolSpec;

export const GET_PROVIDER_DOCS = {
  name: "get_provider_docs",
  title: "Read a provider's docs",
  description: "Retrieve documentation for a resolved provider, optionally filtered by topic or indexed category. Use after resolve_provider_id when you know which provider to inspect and want provenance-bearing docs.",
  inputShape: {
    provider: z
      .string()
      .describe("Provider key or alias. Use resolve_provider_id first when the provider name is ambiguous.")
      .meta({ title: "Provider" }),
    topic: z.string().optional().describe("Optional topic to search within this provider's docs.").meta({ title: "Topic" }),
    category: z
      .string()
      .optional()
      .describe("Optional indexed category to restrict results, such as api-endpoints, qualifiers, identity-surfaces, or tracking-rendering.")
      .meta({ title: "Category" }),
    max_results: z
      .number()
      .optional()
      .default(10)
      .describe("Maximum number of provider docs to return (default 10).")
      .meta({ title: "Results" }),
  },
  annotations: READ_ONLY,
} satisfies DocsToolSpec;

export const LIST_PROVIDERS = {
  name: "list_providers",
  title: "List providers",
  description: "List all indexed football data providers, their document count, and coverage categories. Use to understand what documentation is available. Call this first to see what providers are indexed before searching.",
  inputShape: {},
  annotations: READ_ONLY,
} satisfies DocsToolSpec;

export const COMPARE_PROVIDERS = {
  name: "compare_providers",
  title: "Compare providers",
  description: "Compare what two or more providers offer for a specific data type or concept. For example: 'How do Opta and StatsBomb represent shot events differently?'",
  inputShape: {
    topic: z
      .string()
      .describe(
        "The concept to compare across providers. Examples: 'shot events', 'coordinate systems', 'xG', 'pass types'",
      )
      .meta({ title: "Topic" }),
    providers: z
      .array(z.string())
      .optional()
      .describe(
        "Providers to compare. If omitted, compares all indexed providers. Use list_providers for indexed keys; common aliases such as ClubElo, football-data.co.uk, engsoccerdata, Sofascore, ESPN, StatsBomb Open Data, Opta F24, WhoScored, SkillCorner, Metrica, Sportec/DFL, TRACAB, Second Spectrum, SportRadar API, Soccer Extended, TheSportsDB, and TSDB are accepted.",
      )
      .meta({ title: "Providers" }),
  },
  annotations: READ_ONLY,
} satisfies DocsToolSpec;

export const GET_METRIC = {
  name: "get_metric",
  title: "Read a metric card",
  description: [
    "Read a metric card: one checked definition of a football metric (for example PPDA), with every published",
    "variant under its own ID (ppda.statsbomb-hudl, ppda.trainor-2014 ...), its formula, zone, source and a checked",
    "quote, reference code with test values on public open data where it exists, and caveats. Values from different",
    "variants are not comparable, so cite the exact variant ID. Use list_metrics to see the cards.",
  ].join(" "),
  inputShape: {
    id: z.string().describe("A card ID (ppda), a variant ID (ppda.statsbomb-hudl), or a metric name or alias (passes per defensive action).").meta({ title: "Metric" }),
  },
  annotations: READ_ONLY,
} satisfies DocsToolSpec;

export const LIST_METRICS = {
  name: "list_metrics",
  title: "List metric cards",
  description: "List the metric cards and their variant IDs, with which variants have reference code. Read one with get_metric.",
  inputShape: {},
  annotations: READ_ONLY,
} satisfies DocsToolSpec;

/** In the order the server lists them. */
export const DOCS_TOOL_SPECS = [SEARCH_DOCS, RESOLVE_PROVIDER_ID, GET_PROVIDER_DOCS, LIST_PROVIDERS, COMPARE_PROVIDERS, GET_METRIC, LIST_METRICS] as const;
