import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..", "..");

interface Sportlich {
  feeds: { code: string; name: string }[];
  auth: { tokenUrl: string; grantType: string; scope: string; hash: string };
  fields: Record<string, Record<string, string[]>>;
  values: { file: string; interface: string; field: string; values: string[] }[];
}

const data = JSON.parse(readFileSync(join(ROOT, "data", "opta-sportlich.json"), "utf-8")) as Sportlich;
const read = (page: string) => readFileSync(join(ROOT, "docs", "opta", page), "utf-8");

const specCodes = new Set(data.feeds.map((feed) => (feed.code === "MA1_Detailed" ? "MA1" : feed.code)));
const seenValues = new Set(data.values.flatMap((entry) => entry.values));
const matchFields = new Set(Object.values(data.fields.match).flat());
const cardReasons = data.values.find((entry) => entry.interface === "Card" && entry.field === "cardReason")?.values ?? [];

describe("Opta pages against sportlich (Reuters Graphics' SDAPI client)", () => {
  it("feeds-index.md has a row for every feed code in the spec, and SW only on those rows", () => {
    const index = read("feeds-index.md");
    const rows = [...index.matchAll(/^\| (\w+) \|.*$/gm)].map((m) => ({
      code: m[1],
      sw: m[0].split("|").some((cell) => /^(\w+, )*SW(, \w+)*$/.test(cell.trim())),
    }));
    const indexed = new Set(rows.map((row) => row.code));
    expect([...specCodes].filter((code) => !indexed.has(code))).toEqual([]);
    expect(rows.filter((row) => row.sw && !specCodes.has(row.code)).map((row) => row.code)).toEqual([]);
    expect(rows.filter((row) => !row.sw && specCodes.has(row.code)).map((row) => row.code)).toEqual([]);
  });

  it("the MA1 page quotes only values and fields that the responses or the page's own source have", () => {
    const page = read("feed-ma1-fixtures-results.md");
    const start = page.indexOf("## Values seen in real responses");
    const end = page.indexOf("\n## ", start + 1);
    expect(start).toBeGreaterThan(0);
    const section = page.slice(start, end);
    const rest = page.slice(0, start) + page.slice(end);
    const tokens = [...section.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
    const unknown = tokens.filter((token) => {
      const parts = token.split(".");
      return !seenValues.has(token) && !parts.every((part) => matchFields.has(part)) && !rest.includes(`\`${token}\``) && !(/^\w+$/.test(token) && new RegExp(`\\b${token}\\b`).test(rest));
    });
    expect(unknown.filter((token) => !["/soccerdata/match/", "sdapi-endpoints.md"].includes(token))).toEqual([]);
  });

  it("the card reasons the MA1 page calls missing from the source are in the responses and not in the source text", () => {
    const page = read("feed-ma1-fixtures-results.md");
    const source = page.slice(0, page.indexOf("## Values seen in real responses"));
    for (const reason of ["Tactical Foul", "Not visible", "Extra flag to checker"]) {
      expect(cardReasons).toContain(reason);
      expect(source).not.toContain(`\`${reason}\``);
    }
  });

  it("api-access.md gives the token request as sportlich sends it", () => {
    const page = read("api-access.md");
    expect(page).toContain(data.auth.tokenUrl);
    expect(page).toContain(`grant_type=${data.auth.grantType}&scope=${data.auth.scope}`);
    expect(data.auth.hash).toBe("sha512");
    expect(page).toContain("SHA-512");
  });
});
