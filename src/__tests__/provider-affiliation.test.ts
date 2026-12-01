import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { providersFileSchema, writeMeta } from "../data-format.js";
import { SCHEMA_SQL } from "../ingest.js";
import { type Database, openDatabase } from "../sqlite.js";
import { getProviderDocs, listProviders, providerAffiliation, resolveProviderId, searchDocs } from "../tools.js";

const SUBMISSION = "https://github.com/withqwerty/football-docs/issues/9999";

function entry(displayName: string, extra: Record<string, unknown> = {}) {
  return {
    description: `${displayName} fixture`,
    display_name: displayName,
    aliases: [],
    access_level: "public-api-docs",
    licence_status: "Fixture.",
    public_safety_notes: "Fixture.",
    version: null,
    sources: [],
    last_crawled: null,
    ...extra,
  };
}

const REGISTRY = {
  providers: {
    supplied: entry("Supplied Data", { supplied_by_provider: { submission: SUBMISSION, date: "2026-12-01" } }),
    sponsoring: entry("Sponsoring Data", {
      sponsor: true,
      supplied_by_provider: { submission: SUBMISSION, date: "2026-12-01" },
    }),
    plain: entry("Plain Data"),
  },
};

describe("provider affiliation in tool output", () => {
  let db: Database;

  beforeAll(() => {
    db = openDatabase(":memory:");
    db.exec(SCHEMA_SQL);
    const insert = db.prepare("INSERT INTO docs (provider, category, title, content) VALUES (?, ?, ?, ?)");
    insert.run("supplied", "api-access", "Supplied access", "Kickoff endpoint returns fixtures for a season.");
    insert.run("sponsoring", "api-access", "Sponsoring access", "Kickoff endpoint returns lineups for a match.");
    insert.run("plain", "api-access", "Plain access", "Kickoff endpoint returns standings for a league.");
    writeMeta(db, { dataStamp: "2026-12-01T00:00:00Z", commit: null, providersJson: JSON.stringify(REGISTRY) });
  });
  afterAll(() => db.close());

  it("labels provider-supplied docs in get_provider_docs", () => {
    const text = getProviderDocs(db, { provider: "supplied" }).content[0].text;
    expect(text).toContain(`Docs supplied by the provider (${SUBMISSION})`);
    expect(text).toContain(`**Provider:** supplied | Docs supplied by the provider (${SUBMISSION}) | **Category:**`);
    expect(text).not.toContain("Sponsor of football-docs");
  });

  it("labels sponsors and supplied docs in search_docs result headers", () => {
    const text = searchDocs(db, { query: "kickoff endpoint" }).content[0].text;
    expect(text).toContain(
      `**Provider:** sponsoring | Docs supplied by the provider (${SUBMISSION}) | Sponsor of football-docs | **Category:**`,
    );
    expect(text).toContain("**Provider:** plain | **Category:**");
  });

  it("labels them in list_providers and resolve_provider_id", () => {
    const list = listProviders(db).content[0].text;
    expect(list).toContain(`Docs supplied by the provider (${SUBMISSION}) | Sponsor of football-docs`);
    const plainLine = list.split("\n").find((line) => line.startsWith("**plain**"));
    expect(plainLine).toBeDefined();
    expect(plainLine).not.toContain("Docs supplied");

    const resolved = resolveProviderId(db, { query: "Sponsoring Data" }).content[0].text;
    expect(resolved).toContain(
      `**Affiliation:** Docs supplied by the provider (${SUBMISSION}); Sponsor of football-docs`,
    );
    expect(resolveProviderId(db, { query: "plain" }).content[0].text).not.toContain("Affiliation");
  });
});

describe("provider affiliation fields in the registry format", () => {
  it("reads a malformed optional field as absent instead of rejecting the registry", () => {
    const parsed = providersFileSchema.parse({
      providers: { odd: entry("Odd Data", { sponsor: "yes", supplied_by_provider: { submission: 1 } }) },
    });
    expect(parsed.providers.odd.sponsor).toBeUndefined();
    expect(parsed.providers.odd.supplied_by_provider).toBeUndefined();
    expect(providerAffiliation(parsed.providers.odd)).toEqual([]);
  });
});
