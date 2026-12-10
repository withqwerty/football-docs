import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..", "..");

interface SampleFields {
  feeds: Record<string, { page: string; samples: string[]; fields: string[] }>;
}

const data = JSON.parse(readFileSync(join(ROOT, "data", "opta-sample-fields.json"), "utf-8")) as SampleFields;

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

describe("Opta pages against public sample files", () => {
  for (const [feed, spec] of Object.entries(data.feeds)) {
    it(`${spec.page} names every field in the public ${feed.toUpperCase()} samples`, () => {
      const page = readFileSync(join(ROOT, spec.page), "utf-8");
      const missing = spec.fields.filter((name) => !new RegExp(`(^|[^A-Za-z0-9_])${escapeRegExp(name)}([^A-Za-z0-9_]|$)`).test(page));
      expect(missing).toEqual([]);
    });
  }
});
