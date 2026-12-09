/**
 * Builds football-docs for the browser into dist-browser/:
 *
 *   football-docs.js   the module (src/browser/webmcp.ts); later chunks load on the first tool call
 *   sqlite3.wasm       SQLite, beside the chunk that loads it
 *   docs.db.gz         data/docs.db, gzipped (static hosts do not compress .db files)
 *   manifest.json      package version, the index's size and SHA-256, and the tools
 *                      (name, description, JSON Schema), so a page can render a
 *                      form for them without loading the module
 *
 * The release workflow attaches it as football-docs-browser.tgz, and
 * docs.football copies it in (nutmeg-site: pnpm football-docs:sync).
 *
 * The docs tools import a few Node modules at the top of their files (for
 * fallbacks the browser never reaches). Those resolve to stubs here; any
 * other Node import fails the build, so a new Node dependency in the tools
 * cannot reach the browser unnoticed.
 *
 * Usage: pnpm build:browser   (run pnpm ingest first)
 */

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import * as esbuild from "esbuild";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "dist-browser");
const require = createRequire(import.meta.url);

const thrower = (what) => `() => { throw new Error("${what} is not available in the browser"); }`;
const STUBS = {
  "node:fs": `export const readFileSync = ${thrower("node:fs")}; export const statSync = readFileSync;`,
  "node:path": [
    `export const dirname = (p) => String(p).replace(/\\/[^/]*$/, "");`,
    `export const resolve = (...parts) => parts.join("/");`,
  ].join("\n"),
  "node:url": `export const fileURLToPath = (u) => String(u);`,
  "node:sqlite": `export class DatabaseSync { constructor() { (${thrower("node:sqlite")})(); } }`,
};

const nodeStubs = {
  name: "node-stubs",
  setup(build) {
    build.onResolve({ filter: /^node:/ }, (args) => {
      if (!(args.path in STUBS)) {
        return { errors: [{ text: `${args.path} imported by ${args.importer} has no browser stub` }] };
      }
      return { path: args.path, namespace: "node-stub" };
    });
    build.onLoad({ filter: /.*/, namespace: "node-stub" }, (args) => ({ contents: STUBS[args.path], loader: "js" }));
  },
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const result = await esbuild.build({
  absWorkingDir: ROOT,
  entryPoints: { "football-docs": "src/browser/webmcp.ts" },
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  splitting: true,
  minify: true,
  legalComments: "linked",
  outdir: OUT,
  chunkNames: "[name]-[hash]",
  metafile: true,
  logLevel: "warning",
  plugins: [nodeStubs],
});

// sqlite-wasm finds its .wasm with new URL("sqlite3.wasm", import.meta.url),
// so it sits in the same folder as the chunks.
const wasm = resolve(dirname(require.resolve("@sqlite.org/sqlite-wasm")), "sqlite3.wasm");
copyFileSync(wasm, resolve(OUT, "sqlite3.wasm"));

const index = readFileSync(resolve(ROOT, "data", "docs.db"));
const gzipped = gzipSync(index, { level: 9 });
writeFileSync(resolve(OUT, "docs.db.gz"), gzipped);

// The tool list comes from the built module itself, so it is what the page will run.
const built = await import(pathToFileURL(resolve(OUT, "football-docs.js")).href);
const { tools } = built.createFootballDocs();

const pkg = JSON.parse(readFileSync(resolve(ROOT, "package.json"), "utf8"));
const manifest = {
  version: pkg.version,
  entry: "football-docs.js",
  tools,
  index: { file: "docs.db.gz", bytes: index.byteLength, sha256: createHash("sha256").update(index).digest("hex") },
};
writeFileSync(resolve(OUT, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

for (const [file, { bytes }] of Object.entries(result.metafile.outputs)) {
  console.log(`${file.replace(`${ROOT}/`, "")}  ${(bytes / 1024).toFixed(0)} KiB`);
}
console.log(`dist-browser/docs.db.gz  ${(gzipped.byteLength / 1024).toFixed(0)} KiB`);
