#!/usr/bin/env node
// Assemble the Teamworks AMS OpenAPI document from its public API reference.
//
// Teamworks publishes no spec file: the ReadMe site at
// https://docs.ams.teamworksapp.com has its "download OpenAPI" option turned off.
// Each reference page is also served as markdown (the page URL plus `.md`), and
// each operation page carries an "OpenAPI definition" block: a complete OpenAPI
// document holding that one operation and the components it uses. This script
// reads the page list from https://docs.ams.teamworksapp.com/llms.txt, takes the
// block from every reference page, and merges them into one document.
//
// The merge only joins: `openapi`, `info`, `servers` and `security` must be the
// same on every page, and a component or tag defined on two pages must be
// identical. Anything else is an error, so a change upstream is never silently
// resolved one way or the other. Paths keep the order of llms.txt.
//
// Only JSON is parsed. No page script is run.
//
// Usage:
//   node scripts/extract_teamworks_ams_openapi.mjs                # fetch live, print JSON
//   node scripts/extract_teamworks_ams_openapi.mjs --dir pages/   # read saved <slug>.md pages
//   node scripts/extract_teamworks_ams_openapi.mjs --out specs/teamworks-ams/openapi.json

import { readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

const SITE = "https://docs.ams.teamworksapp.com";
const HEADERS = { "User-Agent": "football-docs-spec-extract/1.0 (+https://github.com/withqwerty/football-docs)" };
const SAME_ON_EVERY_PAGE = ["openapi", "info", "servers", "security"];

/** Reference page slugs in llms.txt order. */
export function referenceSlugs(llms) {
  const slugs = [];
  for (const match of llms.matchAll(/\]\(https:\/\/docs\.ams\.teamworksapp\.com\/reference\/([a-z0-9-]+)\.md\)/g)) {
    if (!slugs.includes(match[1])) slugs.push(match[1]);
  }
  return slugs;
}

/** The OpenAPI document in one page's markdown, or null for a page with none (a category page). */
export function pageSpec(markdown) {
  const match = markdown.match(/^# OpenAPI definition\s*\n+(`{3,})json\n([\s\S]*?)\n\1[ \t]*$/m);
  return match ? JSON.parse(match[2]) : null;
}

export function mergeSpecs(pages) {
  const merged = { paths: {}, components: {}, tags: [] };
  for (const { slug, spec } of pages) {
    for (const key of SAME_ON_EVERY_PAGE) {
      if (!(key in merged)) merged[key] = spec[key];
      else if (!isDeepStrictEqual(merged[key], spec[key])) throw new Error(`${slug}: \`${key}\` differs from earlier pages`);
    }
    for (const tag of spec.tags ?? []) {
      const seen = merged.tags.find((t) => t.name === tag.name);
      if (!seen) merged.tags.push(tag);
      else if (!isDeepStrictEqual(seen, tag)) throw new Error(`${slug}: tag ${tag.name} differs from an earlier page`);
    }
    for (const [section, items] of Object.entries(spec.components ?? {})) {
      merged.components[section] ??= {};
      for (const [name, value] of Object.entries(items)) {
        const seen = merged.components[section][name];
        if (seen === undefined) merged.components[section][name] = value;
        else if (!isDeepStrictEqual(seen, value)) throw new Error(`${slug}: components.${section}.${name} differs`);
      }
    }
    for (const [path, item] of Object.entries(spec.paths ?? {})) {
      merged.paths[path] ??= {};
      for (const [method, op] of Object.entries(item)) {
        if (method in merged.paths[path]) throw new Error(`${slug}: ${method.toUpperCase()} ${path} is on two pages`);
        merged.paths[path][method] = op;
      }
    }
  }
  if (Object.keys(merged.paths).length === 0) throw new Error("no OpenAPI definitions found");
  const { openapi, info, servers, security, tags, components, paths } = merged;
  return { openapi, info, servers, security, tags, components, paths };
}

async function get(url) {
  const response = await fetch(url, { headers: HEADERS });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.text();
}

async function main() {
  const args = process.argv.slice(2);
  const option = (name) => {
    const i = args.indexOf(name);
    return i === -1 ? null : args[i + 1];
  };
  const out = option("--out");
  const dir = option("--dir");

  const read = dir
    ? async (name) => readFileSync(`${dir}/${name}`, "utf-8")
    : async (name) => get(name === "llms.txt" ? `${SITE}/llms.txt` : `${SITE}/reference/${name}`);
  const slugs = referenceSlugs(await read("llms.txt"));
  const pages = [];
  for (const slug of slugs) {
    const spec = pageSpec(await read(`${slug}.md`));
    if (spec) pages.push({ slug, spec });
  }
  const json = JSON.stringify(mergeSpecs(pages), null, 2);
  if (out) writeFileSync(out, `${json}\n`);
  else process.stdout.write(`${json}\n`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
