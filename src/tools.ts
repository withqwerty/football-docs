import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { type ProviderRegistryEntry, type ProvidersFile, providersFileSchema, readArchivedUrls, readMeta } from "./data-format.js";
import type { Database } from "./sqlite.js";

export { type ResolveEntityArgs, resolveEntity } from "./reep.js";

export const TOOL_NAMES = [
  "search_docs",
  "resolve_provider_id",
  "get_provider_docs",
  "list_providers",
  "compare_providers",
  "request_update",
  "resolve_entity",
  "get_metric",
  "list_metrics",
  "search_papers",
  "get_paper",
  "get_web_source",
  "read_paper",
  "match_quote",
  "add_local_paper",
  "forget_paper",
  "purge_cache",
] as const;

type TextContent = {
  type: "text";
  text: string;
};

export type ToolResponse = {
  isError?: boolean;
  content: TextContent[];
};

export type SearchDocsArgs = {
  query: string;
  provider?: string;
  max_results?: number;
};

export type ResolveProviderIdArgs = {
  query: string;
};

export type GetProviderDocsArgs = {
  provider: string;
  topic?: string;
  category?: string;
  max_results?: number;
};

export type CompareProvidersArgs = {
  topic: string;
  providers?: string[];
};

export type RequestUpdateArgs = {
  type: "new_provider" | "recrawl" | "flag_outdated" | "suggest_source";
  provider: string;
  reason: string;
  suggested_urls?: string[];
};

type SearchRow = {
  provider: string;
  category: string;
  title: string;
  content: string;
  source_type: string;
  source_url: string | null;
  archived_url: string | null;
  upstream_version: string | null;
  crawled_at: string | null;
  relevance: number;
};

type CompareRow = {
  provider: string;
  category: string;
  title: string;
  content: string;
  relevance: number;
};

const QUERY_STOP_WORDS = new Set(["and", "or", "not", "near"]);

/**
 * Question words that carry no topic. The strict query leaves them out, so
 * "What is Opta qualifier 214?" needs "opta", "qualifier" and "214" in one chunk,
 * not "what" and "is" as well.
 */
const QUESTION_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "do", "does", "did", "what", "which", "who",
  "when", "where", "why", "how", "of", "in", "on", "at", "to", "for", "from", "by", "with", "about",
  "it", "its", "this", "that", "i", "we", "you", "my", "our", "your", "can", "should", "there",
]);

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROVIDERS_PATH = resolve(__dirname, "..", "providers.json");

/** A provider that was assessed and is not indexed, and why. */
type NotIndexed = { displayName: string; reason: string };

/** The provider registry plus the alias maps derived from it. */
type Registry = {
  providers: ProvidersFile["providers"];
  aliases: Record<string, string>;
  displayAliases: Record<string, string[]>;
  /** Slug of a not-indexed provider's key, display name or alias -> its entry. */
  notIndexed: Record<string, NotIndexed>;
};

function slugProvider(provider: string): string {
  return provider
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function buildRegistry(file: ProvidersFile): Registry {
  const aliases: Record<string, string> = {};
  for (const [provider, metadata] of Object.entries(file.providers)) {
    aliases[slugProvider(provider)] = provider;
    aliases[slugProvider(metadata.display_name)] = provider;
    for (const alias of metadata.aliases) {
      aliases[slugProvider(alias)] = provider;
    }
  }

  const displayAliases: Record<string, string[]> = {};
  for (const [alias, provider] of Object.entries(aliases)) {
    if (alias === provider) continue;
    const list = displayAliases[provider] ?? [];
    list.push(alias);
    displayAliases[provider] = list;
  }

  const notIndexed: Record<string, NotIndexed> = {};
  for (const [key, entry] of Object.entries(file.not_indexed ?? {})) {
    const value = { displayName: entry.display_name, reason: entry.reason };
    for (const name of [key, entry.display_name, ...entry.aliases]) {
      notIndexed[slugProvider(name)] = value;
    }
  }

  return { providers: file.providers, aliases, displayAliases, notIndexed };
}

let packagedRegistry: Registry | undefined;
const registryCache = new Map<string, Registry>();

/**
 * The registry the data was built with. A downloaded index can add or change
 * providers, so the registry comes from the database's meta table. Databases
 * without one (older releases, and the in-memory databases tests build) fall
 * back to the packaged providers.json.
 */
function registryFor(db: Database): Registry {
  const stamp = dataStampValue(db);
  if (stamp === null) {
    packagedRegistry ??= buildRegistry(
      providersFileSchema.parse(JSON.parse(readFileSync(PROVIDERS_PATH, "utf-8"))),
    );
    return packagedRegistry;
  }
  // Two files can share a stamp (a pinned copy of a downloaded index, or test
  // fixtures), so the stored registry is part of the key.
  const providersJson = db.prepare("SELECT value FROM meta WHERE key = 'providers_json'").get() as
    | { value: string }
    | undefined;
  const key = `${stamp}\u0000${providersJson?.value ?? ""}`;
  let registry = registryCache.get(key);
  if (!registry) {
    const meta = readMeta(db);
    if (!meta) throw new Error("docs database meta table disappeared while reading it");
    registry = buildRegistry(meta.providers);
    registryCache.set(key, registry);
  }
  return registry;
}

/** The raw data_stamp, or null for a database without a meta table. */
function dataStampValue(db: Database): string | null {
  const hasMeta = db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'meta'").get();
  if (!hasMeta) return null;
  const row = db.prepare("SELECT value FROM meta WHERE key = 'data_stamp'").get() as { value: string } | undefined;
  return row?.value ?? null;
}

function textResult(text: string, isError = false): ToolResponse {
  return {
    isError: isError || undefined,
    content: [{ type: "text", text }],
  };
}

function extractFtsTokens(query: string): string[] {
  const rawTokens = query.match(/[\p{L}\p{N}_]+/gu) ?? [];
  const tokens = rawTokens
    .map((token) => token.trim().toLowerCase())
    .filter((token) => token.length > 0 && !QUERY_STOP_WORDS.has(token));
  return [...new Set(tokens)];
}

function quoteFtsToken(token: string): string {
  return `"${token.replace(/"/g, '""')}"`;
}

/**
 * Build a safe FTS5 MATCH query from user text.
 *
 * User questions are usually natural language, not exact doc phrases. Joining
 * searchable tokens with AND keeps results precise while still allowing queries
 * like "Opta qualifier 214" to match docs that contain those tokens separately.
 */
export function sanitiseFtsQuery(query: string): string {
  const tokens = extractFtsTokens(query);
  if (tokens.length === 0) return '""';
  const topicTokens = tokens.filter((token) => !QUESTION_WORDS.has(token));
  return (topicTokens.length ? topicTokens : tokens).map(quoteFtsToken).join(" AND ");
}

function relaxedFtsQuery(query: string): string {
  const tokens = extractFtsTokens(query);
  if (tokens.length === 0) return '""';
  return tokens.map(quoteFtsToken).join(" OR ");
}

function normaliseProvider(registry: Registry, provider: string): string {
  const slug = slugProvider(provider);
  return registry.aliases[slug] ?? slug;
}

function providerFilterLabel(original: string | undefined, normalised: string | undefined): string {
  if (!original || !normalised) return "";
  const trimmed = original.trim();
  return trimmed === normalised ? normalised : `${trimmed} (${normalised})`;
}

function indexedProviders(db: Database): Set<string> {
  const rows = db.prepare("SELECT DISTINCT provider FROM docs ORDER BY provider").all() as Array<{
    provider: string;
  }>;
  return new Set(rows.map((row) => row.provider));
}

function editDistance(a: string, b: string): number {
  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  const current = Array.from({ length: b.length + 1 }, () => 0);

  for (let i = 1; i <= a.length; i += 1) {
    current[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost,
      );
    }
    previous.splice(0, previous.length, ...current);
  }

  return previous[b.length];
}

function providerSuggestions(registry: Registry, provider: string, providerSet: Set<string>): string[] {
  const candidates = new Map<string, string>();
  for (const indexedProvider of providerSet) {
    candidates.set(indexedProvider, indexedProvider);
  }
  for (const [alias, indexedProvider] of Object.entries(registry.aliases)) {
    if (providerSet.has(indexedProvider)) {
      candidates.set(alias, indexedProvider);
    }
  }

  const threshold = Math.max(2, Math.ceil(provider.length * 0.3));
  return [...candidates.entries()]
    .map(([candidate, indexedProvider]) => ({
      candidate,
      indexedProvider,
      distance: editDistance(provider, candidate),
    }))
    .filter((suggestion) => suggestion.distance <= threshold)
    .sort((a, b) => a.distance - b.distance || a.candidate.localeCompare(b.candidate))
    .map((suggestion) => suggestion.indexedProvider)
    .filter((providerName, index, suggestions) => suggestions.indexOf(providerName) === index)
    .slice(0, 3);
}

function unknownProviderMessage(
  registry: Registry,
  original: string,
  provider: string,
  providerSet: Set<string>,
): string {
  const assessed = registry.notIndexed[slugProvider(original)];
  if (assessed) {
    return `Provider "${original.trim()}" is not indexed: ${assessed.reason} Call list_providers for the providers that are.`;
  }
  const suggestions = providerSuggestions(registry, provider, providerSet);
  const suggestionText = suggestions.length ? ` Did you mean: ${suggestions.join(", ")}?` : "";
  return `Provider "${providerFilterLabel(original, provider)}" is not indexed.${suggestionText} Call list_providers for available provider keys, or use request_update to suggest adding it.`;
}

/**
 * Providers a query names that have no indexed docs: ones assessed and left
 * out (providers.json not_indexed), and registered ones not indexed yet. A
 * query for "InBody body composition" otherwise gets other providers' chunks,
 * with nothing to say InBody's own data is not covered. Single words and
 * adjacent pairs are checked, so "WIMU Pro" matches as well as "wimu".
 */
function unindexedProviderNote(db: Database, registry: Registry, query: string): string {
  const words = query.match(/[\p{L}\p{N}]+/gu) ?? [];
  const candidates = [...words, ...words.slice(1).map((word, index) => `${words[index]} ${word}`)];
  const indexed = indexedProviders(db);
  const notes = new Map<string, string>();
  for (const candidate of candidates) {
    const slug = slugProvider(candidate);
    const assessed = registry.notIndexed[slug];
    if (assessed) {
      notes.set(assessed.displayName, `${assessed.displayName} is not an indexed provider: ${assessed.reason}`);
      continue;
    }
    const provider = registry.aliases[slug];
    if (provider && !indexed.has(provider)) {
      const name = registry.providers[provider]?.display_name ?? provider;
      notes.set(name, `${name} is registered but has no indexed docs yet.`);
    }
  }
  if (notes.size === 0) return "";
  return `${[...notes.values()].join(" ")} Results below come from other providers and do not cover it.\n\n`;
}

function requestProviderKey(provider: string): string {
  return slugProvider(provider).replace(/-/g, "");
}

function requestIssueTemplate(type: RequestUpdateArgs["type"]): string {
  return {
    new_provider: "new-provider.md",
    recrawl: "flag-outdated.md",
    flag_outdated: "flag-outdated.md",
    suggest_source: "suggest-source.md",
  }[type];
}

function requestIssueUrl(args: RequestUpdateArgs): string {
  const titlePrefix = {
    new_provider: "New provider",
    recrawl: "Recrawl",
    flag_outdated: "Outdated",
    suggest_source: "Better source",
  }[args.type];
  const params = new URLSearchParams({
    template: requestIssueTemplate(args.type),
    title: `${titlePrefix}: ${args.provider}`,
  });
  return `https://github.com/withqwerty/football-docs/issues/new?${params.toString()}`;
}

function normaliseLimit(value: number | undefined, defaultValue: number, maxValue: number): number {
  if (value === undefined || !Number.isFinite(value)) return defaultValue;
  return Math.min(Math.max(Math.trunc(value), 1), maxValue);
}

function searchRows(
  db: Database,
  matchQuery: string,
  provider: string | undefined,
  limit: number,
): SearchRow[] {
  let sql = `
    SELECT d.provider, d.category, d.title, d.content,
           d.source_type, d.source_url, NULL AS archived_url, d.upstream_version,
           d.crawled_at,
           rank * -1 as relevance
    FROM docs_fts
    JOIN docs d ON d.id = docs_fts.rowid
    WHERE docs_fts MATCH ?
  `;
  const params: (string | number)[] = [matchQuery];

  if (provider) {
    sql += " AND d.provider = ?";
    params.push(provider);
  }

  sql += " ORDER BY rank LIMIT ?";
  params.push(limit);

  return withArchivedUrls(db, db.prepare(sql).all(...params) as SearchRow[]);
}

/**
 * The strict query needs every term to match, so it finds the most specific
 * chunks but can find very few. Keep its matches first, then fill the remaining
 * slots from the relaxed query, skipping chunks already listed. Returning only
 * the strict matches let one chunk that happened to contain every term crowd
 * out the rest of the answer.
 */
function topUpRows<T extends { provider: string; category: string; title: string; content: string }>(
  strict: T[],
  relaxed: T[],
  limit: number,
): T[] {
  const key = (row: T) => `${row.provider}\u0000${row.category}\u0000${row.title}\u0000${row.content}`;
  const seen = new Set(strict.map(key));
  const rows = [...strict];
  for (const row of relaxed) {
    if (rows.length >= limit) break;
    if (seen.has(key(row))) continue;
    seen.add(key(row));
    rows.push(row);
  }
  return rows;
}

/**
 * Query terms that no indexed chunk contains, within the provider filter when
 * one is set. A search that falls back to partial matches can otherwise return
 * a confident-looking list for something the index does not cover at all.
 */
function unindexedTerms(db: Database, query: string, provider: string | undefined): string[] {
  const statement = provider
    ? db.prepare(
        "SELECT 1 FROM docs_fts JOIN docs d ON d.id = docs_fts.rowid WHERE docs_fts MATCH ? AND d.provider = ? LIMIT 1",
      )
    : db.prepare("SELECT 1 FROM docs_fts WHERE docs_fts MATCH ? LIMIT 1");
  return extractFtsTokens(query).filter((token) => {
    const params = provider ? [quoteFtsToken(token), provider] : [quoteFtsToken(token)];
    return statement.get(...params) === undefined;
  });
}

function unindexedTermsNote(terms: string[]): string {
  if (terms.length === 0) return "";
  const list = terms.map((term) => `"${term}"`).join(", ");
  return ` No indexed doc mentions ${list}. If the question is about ${terms.length === 1 ? "that" : "those"}, it is not indexed.`;
}

/**
 * Explain which results match every query term. The relaxed query fills the
 * list with chunks that match any one term, and without a label an agent reads
 * those as an answer.
 */
function partialMatchNote(strictCount: number, total: number, missingTerms: string[]): string {
  if (strictCount === 0) {
    return `No indexed doc matches every term, so these are partial matches. Check that they answer the question before relying on them.${unindexedTermsNote(
      missingTerms,
    )}\n\n`;
  }
  if (strictCount < total) {
    return `Results 1-${strictCount} match every term. Results ${strictCount + 1}-${total} match only some terms.\n\n`;
  }
  return "";
}

function compareRows(
  db: Database,
  registry: Registry,
  matchQuery: string,
  providers: string[] | undefined,
): CompareRow[] {
  let sql = `
    SELECT d.provider, d.category, d.title, d.content,
           rank * -1 as relevance
    FROM docs_fts
    JOIN docs d ON d.id = docs_fts.rowid
    WHERE docs_fts MATCH ?
  `;
  const params: (string | number)[] = [matchQuery];

  if (providers && providers.length > 0) {
    const placeholders = providers.map(() => "?").join(", ");
    sql += ` AND d.provider IN (${placeholders})`;
    params.push(...providers.map((provider) => normaliseProvider(registry, provider)));
  }

  sql += " ORDER BY d.provider, rank LIMIT 30";
  return db.prepare(sql).all(...params) as CompareRow[];
}

function compareRowsForProvider(
  db: Database,
  matchQuery: string,
  provider: string,
  limit: number,
): CompareRow[] {
  return db
    .prepare(
      `SELECT d.provider, d.category, d.title, d.content,
              rank * -1 as relevance
       FROM docs_fts
       JOIN docs d ON d.id = docs_fts.rowid
       WHERE docs_fts MATCH ? AND d.provider = ?
       ORDER BY rank
       LIMIT ?`,
    )
    .all(matchQuery, provider, limit) as CompareRow[];
}

/**
 * Upstream versions are whatever the provider calls its own release: a bare
 * number ("0.3.0"), a version already carrying its prefix ("v3"), or a phrase
 * ("Soccer v4 / Soccer Extended v4"). Only prefix the bare numbers, so a reader
 * never sees "vv3" or "vSoccer v4".
 */
export function versionLabel(version: string | null): string {
  const trimmed = version?.trim();
  if (!trimmed) return "";
  return /^\d/.test(trimmed) ? `v${trimmed}` : trimmed;
}

const archivedUrlMaps = new WeakMap<Database, Map<string, string>>();

/** Fill each row's archived_url from the index's meta map (none on older indexes). */
function withArchivedUrls(db: Database, rows: SearchRow[]): SearchRow[] {
  let map = archivedUrlMaps.get(db);
  if (!map) {
    map = readArchivedUrls(db);
    archivedUrlMaps.set(db, map);
  }
  const archived = map;
  return rows.map((row) => ({ ...row, archived_url: archived.get(`${row.provider}/${row.category}`) ?? null }));
}

/**
 * The provenance line above each result. It names the page the text came from
 * and, when one is recorded, a permalink to that page as it was read, so an
 * agent can check the original.
 */
export function sourceLabel(
  row: Pick<SearchRow, "source_type" | "source_url" | "archived_url" | "upstream_version" | "crawled_at">,
): string {
  const archived = row.archived_url ? `, archived ${row.archived_url}` : "";
  if (row.source_type === "curated") {
    const from = row.source_url ? ` from ${row.source_url}${archived}` : "";
    const checked = row.crawled_at ? ` | checked ${row.crawled_at}` : "";
    return `**Source:** curated by football-docs contributors${from}${checked}`;
  }
  const links = row.source_url ? ` (${row.source_url}${archived})` : "";
  const version = versionLabel(row.upstream_version);
  const crawledAt = row.crawled_at ? ` | crawled ${row.crawled_at}` : "";
  return `**Source:** ${row.source_type}${links}${version ? ` | ${version}` : ""}${crawledAt}`;
}

function providerMetadata(registry: Registry, provider: string): ProviderRegistryEntry | undefined {
  return registry.providers[provider];
}

/**
 * What a provider's entry says about its tie to football-docs: docs it supplied
 * or approved, and sponsorship. INCLUSION.md requires both to be stated.
 */
export function providerAffiliation(metadata: ProviderRegistryEntry | undefined): string[] {
  const notes: string[] = [];
  if (metadata?.supplied_by_provider) {
    notes.push(`Docs supplied by the provider (${metadata.supplied_by_provider.submission})`);
  }
  if (metadata?.sponsor === true) notes.push("Sponsor of football-docs");
  return notes;
}

/** The affiliation notes as extra " | " segments for a header line; empty when there are none. */
function affiliationSegments(registry: Registry, provider: string): string {
  return providerAffiliation(providerMetadata(registry, provider))
    .map((note) => ` | ${note}`)
    .join("");
}

function providerCoverage(db: Database, provider: string): {
  indexed: boolean;
  total: number;
  categories: string[];
} {
  const rows = db
    .prepare(
      `SELECT category, COUNT(*) as chunks
       FROM docs
       WHERE provider = ?
       GROUP BY category
       ORDER BY category`,
    )
    .all(provider) as Array<{ category: string; chunks: number }>;
  return {
    indexed: rows.length > 0,
    total: rows.reduce((sum, row) => sum + row.chunks, 0),
    categories: rows.map((row) => `${row.category} (${row.chunks})`),
  };
}

function formatProviderResolution(
  db: Database,
  registry: Registry,
  provider: string,
  originalQuery: string,
): string {
  const metadata = providerMetadata(registry, provider);
  const coverage = providerCoverage(db, provider);
  const aliasText = metadata?.aliases.length ? metadata.aliases.join(", ") : "none";
  const affiliation = providerAffiliation(metadata);
  const sourceText = metadata?.sources
    .map((source) => `${source.type}${source.url ? `: ${source.url}` : ""}`)
    .join("; ") || "none registered";

  return [
    `Resolved "${originalQuery}" to provider ID: **${provider}**`,
    `**Display name:** ${metadata?.display_name ?? provider}`,
    `**Indexed:** ${coverage.indexed ? `yes (${coverage.total} chunks)` : "no"}`,
    `**Categories:** ${coverage.categories.length ? coverage.categories.join(", ") : "none indexed"}`,
    `**Aliases:** ${aliasText}`,
    `**Access level:** ${metadata?.access_level ?? "unknown"}`,
    `**Licence/status:** ${metadata?.licence_status ?? "unknown"}`,
    `**Public-safety notes:** ${metadata?.public_safety_notes ?? "none registered"}`,
    `**Version:** ${metadata?.version ?? "unversioned"}`,
    `**Last crawled:** ${metadata?.last_crawled ?? "not crawled"}`,
    `**Registered sources:** ${sourceText}`,
    ...(affiliation.length ? [`**Affiliation:** ${affiliation.join("; ")}`] : []),
  ].join("\n");
}

function providerDocsRows(
  db: Database,
  provider: string,
  matchQuery: string | undefined,
  category: string | undefined,
  limit: number,
): SearchRow[] {
  const params: (string | number)[] = [];
  let sql: string;

  if (matchQuery) {
    sql = `
      SELECT d.provider, d.category, d.title, d.content,
             d.source_type, d.source_url, NULL AS archived_url, d.upstream_version,
             d.crawled_at,
             rank * -1 as relevance
      FROM docs_fts
      JOIN docs d ON d.id = docs_fts.rowid
      WHERE docs_fts MATCH ? AND d.provider = ?
    `;
    params.push(matchQuery, provider);
  } else {
    sql = `
      SELECT d.provider, d.category, d.title, d.content,
             d.source_type, d.source_url, NULL AS archived_url, d.upstream_version,
             d.crawled_at,
             0 as relevance
      FROM docs d
      WHERE d.provider = ?
    `;
    params.push(provider);
  }

  if (category) {
    sql += " AND d.category = ?";
    params.push(category);
  }

  sql += matchQuery ? " ORDER BY rank LIMIT ?" : " ORDER BY d.category, d.id LIMIT ?";
  params.push(limit);
  return withArchivedUrls(db, db.prepare(sql).all(...params) as SearchRow[]);
}

export function resolveProviderId(
  db: Database,
  args: ResolveProviderIdArgs,
): ToolResponse {
  const registry = registryFor(db);
  const provider = normaliseProvider(registry, args.query);
  const registryProviders = new Set(Object.keys(registry.providers));
  const indexedProviderSet = indexedProviders(db);

  if (registryProviders.has(provider)) {
    return textResult(formatProviderResolution(db, registry, provider, args.query));
  }

  const suggestions = providerSuggestions(
    registry,
    provider,
    new Set([...registryProviders, ...indexedProviderSet]),
  );
  const suggestionText = suggestions.length ? ` Did you mean: ${suggestions.join(", ")}?` : "";
  return textResult(
    `Provider "${args.query}" is not registered.${suggestionText} Use request_update to suggest adding it, or open a GitHub issue with the new-provider template.`,
    true,
  );
}

export function getProviderDocs(
  db: Database,
  args: GetProviderDocsArgs,
): ToolResponse {
  const registry = registryFor(db);
  const provider = normaliseProvider(registry, args.provider);
  const providerSet = indexedProviders(db);
  if (!providerSet.has(provider)) {
    const registryProviders = new Set(Object.keys(registry.providers));
    if (registryProviders.has(provider)) {
      return textResult(
        `Provider "${providerFilterLabel(args.provider, provider)}" is registered but has no indexed docs yet. Use request_update to ask maintainers to crawl or curate it.`,
        true,
      );
    }
    return textResult(unknownProviderMessage(registry, args.provider, provider, providerSet), true);
  }

  const limit = normaliseLimit(args.max_results, 10, 50);
  const category = args.category ? slugProvider(args.category) : undefined;
  const strictQuery = args.topic ? sanitiseFtsQuery(args.topic) : undefined;
  const fallbackQuery = args.topic ? relaxedFtsQuery(args.topic) : undefined;
  let rows = providerDocsRows(db, provider, strictQuery, category, limit);

  if (rows.length < limit && fallbackQuery && fallbackQuery !== strictQuery) {
    rows = topUpRows(rows, providerDocsRows(db, provider, fallbackQuery, category, limit), limit);
  }

  if (rows.length === 0) {
    return textResult(
      `No provider docs found for "${providerFilterLabel(args.provider, provider)}"${
        category ? ` in category "${category}"` : ""
      }${args.topic ? ` matching "${args.topic}"` : ""}. Call resolve_provider_id or list_providers to inspect available coverage.`,
    );
  }

  const metadata = providerMetadata(registry, provider);
  const docs = rows
    .map((row, index) => {
      return `## [${index + 1}] ${row.title}\n**Provider:** ${row.provider}${affiliationSegments(
        registry,
        row.provider,
      )} | **Category:** ${row.category} | ${sourceLabel(row)}\n\n${row.content}`;
    })
    .join("\n\n---\n\n");

  return textResult(
    `Provider docs for **${provider}** (${metadata?.display_name ?? provider})${
      args.topic ? ` matching "${args.topic}"` : ""
    }${category ? ` in category "${category}"` : ""}:\n\n${providerAffiliation(metadata)
      .map((note) => `${note}.\n\n`)
      .join("")}${docs}`,
  );
}

export function searchDocs(db: Database, args: SearchDocsArgs): ToolResponse {
  const limit = normaliseLimit(args.max_results, 10, 50);
  const strictQuery = sanitiseFtsQuery(args.query);
  const fallbackQuery = relaxedFtsQuery(args.query);
  const registry = registryFor(db);
  const provider = args.provider ? normaliseProvider(registry, args.provider) : undefined;

  if (args.provider && provider) {
    const providerSet = indexedProviders(db);
    if (!providerSet.has(provider)) {
      return textResult(unknownProviderMessage(registry, args.provider, provider, providerSet), true);
    }
  }

  const strictRows = searchRows(db, strictQuery, provider, limit);
  let rows = strictRows;

  if (rows.length < limit && fallbackQuery !== strictQuery) {
    rows = topUpRows(rows, searchRows(db, fallbackQuery, provider, limit), limit);
  }

  // Every term appears somewhere when the strict query matched, so only look
  // for missing terms when it did not.
  const missingTerms = strictRows.length === 0 ? unindexedTerms(db, args.query, provider) : [];
  const providerLabel = providerFilterLabel(args.provider, provider);
  // A provider filter already answers "is it indexed", so only check the
  // query text when there is none.
  const providerNote = provider ? "" : unindexedProviderNote(db, registry, args.query);

  if (rows.length === 0) {
    return textResult(
      `${providerNote}No results found for "${args.query}"${providerLabel ? ` in ${providerLabel}` : ""}.${unindexedTermsNote(
        missingTerms,
      )} Try broader football-data terms, remove the provider filter, or call list_providers to inspect coverage.`,
    );
  }

  const results = rows
    .map((row, index) => {
      const match = index < strictRows.length ? "" : " | **Match:** partial";
      return `## [${index + 1}] ${row.title}\n**Provider:** ${row.provider}${affiliationSegments(
        registry,
        row.provider,
      )} | **Category:** ${row.category} | ${sourceLabel(row)}${match}\n\n${row.content}`;
    })
    .join("\n\n---\n\n");

  return textResult(
    `Found ${rows.length} result(s) for "${args.query}"${
      providerLabel ? ` in ${providerLabel}` : ""
    }:\n\n${providerNote}${partialMatchNote(strictRows.length, rows.length, missingTerms)}${results}`,
  );
}

/** Where the open index came from, for the freshness line in list_providers. */
export type DataSourceLabel = "bundled" | "downloaded" | "pinned";

function dataLine(db: Database, source: DataSourceLabel | undefined): string {
  const stamp = dataStampValue(db);
  if (!stamp) return "Data: built before data stamps were recorded.";
  const commit = (db.prepare("SELECT value FROM meta WHERE key = 'commit'").get() as { value: string } | undefined)
    ?.value;
  return `Data: built ${stamp}${commit ? ` from commit ${commit.slice(0, 7)}` : ""}${source ? ` (${source})` : ""}.`;
}

export function listProviders(
  db: Database,
  options: { source?: DataSourceLabel } = {},
): ToolResponse {
  const registry = registryFor(db);
  const rows = db
    .prepare(
      `SELECT provider, category, COUNT(*) as chunks
       FROM docs
       GROUP BY provider, category
       ORDER BY provider, category`,
    )
    .all() as Array<{ provider: string; category: string; chunks: number }>;

  const byProvider = new Map<string, { categories: string[]; total: number }>();
  for (const row of rows) {
    const entry = byProvider.get(row.provider) ?? { categories: [], total: 0 };
    entry.categories.push(`${row.category} (${row.chunks})`);
    entry.total += row.chunks;
    byProvider.set(row.provider, entry);
  }

  const lines = [...byProvider.entries()]
    .map(([provider, info]) => {
      const aliases = registry.displayAliases[provider];
      const aliasText = aliases?.length ? ` | aliases: ${aliases.join(", ")}` : "";
      return `**${provider}** (${info.total} chunks): ${info.categories.join(", ")}${aliasText}${affiliationSegments(
        registry,
        provider,
      )}`;
    })
    .join("\n");

  return textResult(`Indexed providers:\n\n${lines}\n\n${dataLine(db, options.source)}`);
}

export function compareProviders(
  db: Database,
  args: CompareProvidersArgs,
): ToolResponse {
  const strictQuery = sanitiseFtsQuery(args.topic);
  const fallbackQuery = relaxedFtsQuery(args.topic);
  let rows: CompareRow[];
  let requestedProviders: string[] = [];
  const registry = registryFor(db);
  const providerSet = indexedProviders(db);

  if (args.providers?.length) {
    requestedProviders = [...new Set(args.providers.map((provider) => normaliseProvider(registry, provider)))];
    rows = requestedProviders.flatMap((provider) => {
      if (!providerSet.has(provider)) return [];
      const strictRows = compareRowsForProvider(db, strictQuery, provider, 3);
      if (strictRows.length >= 3 || fallbackQuery === strictQuery) return strictRows;
      return topUpRows(strictRows, compareRowsForProvider(db, fallbackQuery, provider, 3), 3);
    });
  } else {
    rows = compareRows(db, registry, strictQuery, args.providers);

    if (rows.length === 0 && fallbackQuery !== strictQuery) {
      rows = compareRows(db, registry, fallbackQuery, args.providers);
    }
  }

  if (rows.length === 0) {
    if (requestedProviders.length > 0) {
      const missingProviders = requestedProviders.filter((provider) => !providerSet.has(provider));
      const providerNote = missingProviders.length
        ? ` Requested provider(s) not indexed: ${missingProviders.join(", ")}.${missingProviders
            .map((provider) => {
              const suggestions = providerSuggestions(registry, provider, providerSet);
              return suggestions.length ? ` ${provider}: did you mean ${suggestions.join(", ")}?` : "";
            })
            .join("")}`
        : "";
      return textResult(
        `No matching docs found for "${args.topic}" across requested provider(s): ${requestedProviders.join(", ")}.${providerNote} Call list_providers to inspect coverage, or use request_update to suggest missing provider docs.`,
      );
    }

    return textResult(`No documentation found for "${args.topic}". Try different terms.`);
  }

  const grouped = new Map<string, string[]>();
  for (const row of rows) {
    const entries = grouped.get(row.provider) ?? [];
    entries.push(`### ${row.title}\n${row.content}`);
    grouped.set(row.provider, entries);
  }

  const sections = [...grouped.entries()]
    .map(([provider, chunks]) => `## ${provider}\n\n${chunks.slice(0, 3).join("\n\n")}`)
    .join("\n\n---\n\n");
  const missingProviders = requestedProviders.filter((provider) => !grouped.has(provider));
  const missingNote = missingProviders.length
    ? `\n\nNo matching docs found for requested provider(s): ${missingProviders.join(", ")}.${missingProviders
        .map((provider) => {
          if (providerSet.has(provider)) return "";
          const suggestions = providerSuggestions(registry, provider, providerSet);
          return suggestions.length ? ` ${provider}: did you mean ${suggestions.join(", ")}?` : "";
        })
        .join("")}`
    : "";

  return textResult(
    `Comparison for "${args.topic}" across ${grouped.size} provider(s):\n\n${sections}${missingNote}`,
  );
}

export function requestUpdate(
  db: Database,
  args: RequestUpdateArgs,
  options: { now?: Date; requestId?: string } = {},
): ToolResponse {
  const requestedAt = (options.now ?? new Date()).toISOString();
  const providerKey = requestProviderKey(args.provider);
  const countRow = db.prepare("SELECT COUNT(*) as cnt FROM requests").get() as { cnt: number };
  if (countRow.cnt >= 500) {
    return textResult(
      `Request queue is full (${countRow.cnt} entries). Please file an issue at https://github.com/withqwerty/football-docs/issues instead.`,
      true,
    );
  }

  const recentRequest = db
    .prepare(
      `SELECT id, requested_at FROM requests
       WHERE provider = ? AND status = 'pending'
         AND datetime(requested_at) > datetime(?, '-7 days')
       LIMIT 1`,
    )
    .get(providerKey, requestedAt) as { id: string; requested_at: string } | undefined;

  if (recentRequest) {
    return textResult(
      `A pending request for "${args.provider}" already exists (from ${recentRequest.requested_at}). Requests have a 7-day cooldown to prevent duplicate work. Request ID: ${recentRequest.id}`,
      true,
    );
  }

  const id =
    options.requestId ??
    `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  db.prepare(
    `INSERT INTO requests (id, type, provider, reason, suggested_urls, requested_at, status)
     VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
  ).run(
    id,
    args.type,
    providerKey,
    args.reason,
    args.suggested_urls ? JSON.stringify(args.suggested_urls) : null,
    requestedAt,
  );

  const typeLabel = {
    new_provider: "New provider request",
    recrawl: "Recrawl request",
    flag_outdated: "Outdated docs flag",
    suggest_source: "Source suggestion",
  }[args.type];

  return textResult(
    `${typeLabel} queued for "${args.provider}" (ID: ${id}).\n\nReason: ${args.reason}${
      args.suggested_urls?.length
        ? `\nSuggested URLs:\n${args.suggested_urls.map((url) => `  - ${url}`).join("\n")}`
        : ""
    }\n\nThis local request will be reviewed by maintainers. For community visibility, also open the matching GitHub issue: ${requestIssueUrl(args)}`,
  );
}
