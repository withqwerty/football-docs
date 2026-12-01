#!/usr/bin/env node
// Assemble the Catapult OpenField Connect v6 OpenAPI document from its public reference pages.
//
// Catapult publishes no spec file without a login: GET /api/v6/docs/spec needs a
// bearer token, and the docs site (a ReadMe project) has its OpenAPI download
// switched off. Each reference page's Markdown form
// (https://docs.connect.catapultsports.com/reference/<slug>.md) ends with an
// "OpenAPI definition" block: a valid OpenAPI 3.0.0 document holding that one
// operation, with the same info and servers on every page and the component
// schemas the operation uses. This script reads https://docs.connect.catapultsports.com/llms.txt,
// fetches every reference page it lists, and merges the blocks into one document:
// paths in llms.txt order, tags in first-seen order, components by name. Two
// pages that define the same component differently stop the script.
//
// Nothing is evaluated: each block is parsed with JSON.parse.
//
// Usage:
//   node scripts/extract_catapult_openapi.mjs                          # fetch live, print JSON
//   node scripts/extract_catapult_openapi.mjs --pages <dir>            # read saved <slug>.md files
//   node scripts/extract_catapult_openapi.mjs --out specs/catapult/openapi.json

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";

const SITE = "https://docs.connect.catapultsports.com";
const HEADERS = { "User-Agent": "football-docs-spec-extract/1.0 (+https://github.com/withqwerty/football-docs)" };

/** Reference page slugs in llms.txt order. */
export function referenceSlugs(llmsTxt) {
  const slugs = [];
  for (const match of llmsTxt.matchAll(/\((https:\/\/docs\.connect\.catapultsports\.com\/reference\/([^)]+)\.md)\)/g)) {
    if (!slugs.includes(match[2])) slugs.push(match[2]);
  }
  return slugs;
}

/** The OpenAPI block of one page, or null for a category page that has none. */
export function pageDefinition(markdown) {
  const match = markdown.match(/^# OpenAPI definition\s*\n+```json\n([\s\S]*?)\n```/m);
  return match ? JSON.parse(match[1]) : null;
}

function mergeInto(target, source, where) {
  for (const [name, value] of Object.entries(source ?? {})) {
    if (!(name in target)) target[name] = value;
    else if (!isDeepStrictEqual(target[name], value)) throw new Error(`${where}.${name} differs between pages`);
  }
}

export function mergeDefinitions(definitions) {
  const [first] = definitions;
  if (!first) throw new Error("no page carried an OpenAPI definition");
  const merged = { openapi: first.openapi, info: first.info, servers: first.servers, tags: [], paths: {}, components: {} };
  for (const def of definitions) {
    if (!isDeepStrictEqual(def.info, merged.info)) throw new Error("info differs between pages");
    if (!isDeepStrictEqual(def.servers, merged.servers)) throw new Error("servers differ between pages");
    for (const tag of def.tags ?? []) {
      const seen = merged.tags.find((t) => t.name === tag.name);
      if (!seen) merged.tags.push(tag);
      else if (!isDeepStrictEqual(seen, tag)) throw new Error(`tag ${tag.name} differs between pages`);
    }
    for (const [path, item] of Object.entries(def.paths ?? {})) {
      merged.paths[path] ??= {};
      mergeInto(merged.paths[path], item, `paths.${path}`);
    }
    for (const [section, entries] of Object.entries(def.components ?? {})) {
      merged.components[section] ??= {};
      mergeInto(merged.components[section], entries, `components.${section}`);
    }
    for (const key of Object.keys(def)) {
      if (!["openapi", "info", "servers", "tags", "paths", "components"].includes(key)) {
        if (!(key in merged)) merged[key] = def[key];
        else if (!isDeepStrictEqual(merged[key], def[key])) throw new Error(`${key} differs between pages`);
      }
    }
  }
  return merged;
}

async function fetchText(url) {
  for (let attempt = 1; ; attempt += 1) {
    const response = await fetch(url, { headers: HEADERS });
    if (response.ok) return response.text();
    if (attempt >= 3) throw new Error(`${url}: HTTP ${response.status}`);
    await new Promise((r) => setTimeout(r, 1000 * attempt));
  }
}

async function main() {
  const args = process.argv.slice(2);
  const option = (name) => {
    const i = args.indexOf(name);
    return i === -1 ? null : args[i + 1];
  };
  const out = option("--out");
  const pagesDir = option("--pages");

  const llms = pagesDir ? readFileSync(join(pagesDir, "llms.txt"), "utf-8") : await fetchText(`${SITE}/llms.txt`);
  const definitions = [];
  for (const slug of referenceSlugs(llms)) {
    const markdown = pagesDir
      ? readFileSync(join(pagesDir, `${slug}.md`), "utf-8")
      : await fetchText(`${SITE}/reference/${slug}.md`);
    const def = pageDefinition(markdown);
    if (def) definitions.push(def);
  }
  const json = JSON.stringify(mergeDefinitions(definitions), null, 2);
  if (out) writeFileSync(out, `${json}\n`);
  else process.stdout.write(`${json}\n`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
