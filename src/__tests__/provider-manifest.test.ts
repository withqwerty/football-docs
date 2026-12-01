import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const schema = JSON.parse(readFileSync(resolve(ROOT, "schemas", "provider-manifest.schema.json"), "utf-8")) as {
  required: string[];
  properties: Record<string, unknown>;
};
const inclusion = readFileSync(resolve(ROOT, "INCLUSION.md"), "utf-8");
const example = JSON.parse(/### Provider manifest[\s\S]*?```json\n([\s\S]*?)```/.exec(inclusion)?.[1] ?? "null") as Record<
  string,
  unknown
>;

/** Runs the upstream checker's manifest functions on a fixture; returns their JSON output. */
function runChecker(code: string): unknown {
  const script = `import json, sys\nsys.path.insert(0, "scripts")\nimport check_upstream as cu\nexample = json.loads(sys.argv[1])\n${code}`;
  return JSON.parse(execFileSync("python3", ["-I", "-c", script, JSON.stringify(example)], { cwd: ROOT, encoding: "utf-8" }));
}

describe("provider manifest format", () => {
  it("documents every schema field in INCLUSION.md", () => {
    for (const field of Object.keys(schema.properties)) {
      expect(inclusion, `INCLUSION.md documents ${field}`).toContain(`| \`${field}\` | ${schema.required.includes(field) ? "yes" : "no"} |`);
    }
  });

  it("keeps the INCLUSION.md example to the schema's fields", () => {
    expect(example).not.toBeNull();
    for (const field of schema.required) expect(example).toHaveProperty(field);
    for (const field of Object.keys(example)) expect(schema.properties).toHaveProperty(field);
  });
});

describe("check_upstream.py manifests section", () => {
  it("accepts the documented example and rejects a broken manifest", () => {
    const result = runChecker(`
broken = dict(example, schema_version=2, provenance=["resold"], extra=1)
broken["documentation"] = [{"url": "http://docs.example.com", "type": "pdf"}]
print(json.dumps([cu.validate_manifest(example), cu.validate_manifest(broken), cu.validate_manifest({"schema_version": 1})]))
`) as string[][];
    expect(result[0]).toEqual([]);
    expect(result[1]).toEqual(
      expect.arrayContaining([
        "unknown field extra",
        "schema_version must be 1",
        "documentation[0].url must be an https URL",
      ]),
    );
    expect(result[2]).toContain("missing contact");
  });

  it("reports manifest URLs missing from sources and sources missing from the manifest", () => {
    const result = runChecker(`
sources = [
    {"url": "https://api.example.com/openapi.json/", "type": "api_docs"},
    {"url": "https://docs.example.com/old-reference", "type": "api_docs"},
    {"type": "curated"},
]
new, removed = cu.compare_manifest(example, sources)
providers = {
    "example": {"provider_manifest": "https://example.com/.well-known/football-docs.json", "sources": sources},
    "down": {"provider_manifest": "https://down.example/.well-known/football-docs.json", "sources": []},
}
def load(url):
    if "down" in url:
        raise OSError("refused")
    return example
import contextlib, io
with contextlib.redirect_stdout(io.StringIO()):
    findings = cu.check_manifests(providers, load)
    empty = cu.check_manifests({"plain": {"sources": []}}, load)
print(json.dumps({"new": new, "removed": removed, "findings": findings, "empty": empty}))
`) as { new: string[]; removed: string[]; findings: string[]; empty: string[] };
    expect(result.new).toEqual(["https://docs.example.com/changelog", "https://docs.example.com/llms.txt"]);
    expect(result.removed).toEqual(["https://docs.example.com/old-reference"]);
    expect(result.findings).toHaveLength(4);
    expect(result.findings.at(-1)).toMatch(/^down: provider manifest unreachable/);
    expect(result.empty).toEqual([]);
  });
});
