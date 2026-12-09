import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// The STATSports, Firstbeat, Hawkin Dynamics and VALD docs carry tables that
// scripts/gen_vendor_tables.py builds from the mirrored specs, between
// `<!-- generated:<id> start -->` and `end -->` markers. The script is the only
// definition of those tables, so the test runs it rather than reimplementing it:
// `--check` writes nothing and exits 1 with a diff when a doc and specs/ disagree.
// It needs only python3 and its standard library, which CI's runners have.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

describe("generated vendor tables", () => {
  it("match what specs/ generates", () => {
    const result = spawnSync("python3", ["scripts/gen_vendor_tables.py", "--check"], {
      cwd: ROOT,
      encoding: "utf8",
      // Python on Windows defaults to the ANSI code page for files and pipes.
      env: { ...process.env, PYTHONUTF8: "1" },
    });
    if (result.error) throw result.error;
    const report = `${result.stdout}${result.stderr}`;
    expect(result.status, report).toBe(0);
    expect(result.stdout).toContain("generated sections match specs/");
  }, 30_000); // Python start-up and the spec parse take over 5 s on the Windows runner.

  // VALD's ForceFrame spec moved to OpenAPI 3.1 in 2026-12, which writes a nullable
  // field as `type: ["null", "string"]` or a `oneOf` with a `{"type": "null"}`
  // branch. The tables once printed those lists as types; load() now reads both as
  // the 3.0 `nullable: true`.
  it("reads OpenAPI 3.1 nullability as 3.0 nullable", () => {
    const script = [
      "import json, sys",
      "sys.path.insert(0, 'scripts')",
      "from gen_vendor_tables import nullable_as_30",
      "print(json.dumps([",
      "  nullable_as_30({'type': ['null', 'string']}),",
      "  nullable_as_30({'oneOf': [{'type': 'null'}, {'$ref': '#/x/A'}], 'description': 'd'}),",
      "  nullable_as_30({'type': 'array', 'items': {'type': ['integer', 'null']}}),",
      "  nullable_as_30({'type': ['string', 'integer']}),",
      "]))",
    ].join("\n");
    const result = spawnSync("python3", ["-c", script], {
      cwd: ROOT,
      encoding: "utf8",
      env: { ...process.env, PYTHONUTF8: "1" },
    });
    if (result.error) throw result.error;
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual([
      { type: "string", nullable: true },
      { $ref: "#/x/A", description: "d", nullable: true },
      { type: "array", items: { type: "integer", nullable: true } },
      { type: ["string", "integer"] },
    ]);
  }, 30_000);

  it("never print a type list as a type", () => {
    const vendors = ["statsports", "firstbeat", "hawkin-dynamics", "vald", "teamworks-ams", "catapult"];
    for (const vendor of vendors) {
      const dir = resolve(ROOT, "docs", vendor);
      for (const file of readdirSync(dir).filter((name) => name.endsWith(".md"))) {
        const text = readFileSync(resolve(dir, file), "utf8");
        expect(text, `docs/${vendor}/${file}`).not.toMatch(/`\['/);
      }
    }
  });
});
