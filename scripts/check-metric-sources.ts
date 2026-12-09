/**
 * Re-check every metric card quote against its live source with match_quote.
 * Run before a release (pnpm metrics:sources). Quotes marked "browser" are
 * listed but not checked: their pages build their text with JavaScript, which
 * match_quote cannot read. Sources that fail to load are reported apart.
 * When a site answers with a bot check (theanalyst.com, statsperform.com), the
 * quote is checked against the latest Wayback copy and the copy's date is shown.
 * A copy older than MAX_COPY_AGE_DAYS does not count as a check.
 * Exits 1 when a quote no longer matches.
 */

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { metricCardsFileSchema } from "../src/metrics.js";
import { archivedCopyDate, matchQuote } from "../src/papers/tools.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MAX_COPY_AGE_DAYS = 183;
const DAY_MS = 86_400_000;

const { cards } = metricCardsFileSchema.parse(JSON.parse(readFileSync(resolve(ROOT, "metrics/cards.json"), "utf8")));

let failures = 0;
let unreachable = 0;
let stale = 0;
for (const card of cards) {
  for (const variant of card.variants) {
    const { source } = variant;
    if (source.check === "browser") {
      console.log(`  ---  ${variant.id}: checked in a browser on ${source.checked}; re-check by hand (${source.id})`);
      continue;
    }
    const reply = (await matchQuote({ source: source.id, quote: source.quote }, { web: { archiveAtBotCheck: true } })).content[0].text;
    const result = reply.match(/\*\*Result: (exact|normalised|close|none)/)?.[1];
    if (!result) {
      // The source did not load (a Wayback hiccup, a timeout): not evidence that the text changed.
      unreachable++;
      console.log(`  ???  ${variant.id}: could not fetch the source; try again (${source.id})`);
      continue;
    }
    const copy = archivedCopyDate(reply);
    if (copy && Date.now() - Date.parse(`${copy}T00:00:00Z`) > MAX_COPY_AGE_DAYS * DAY_MS) {
      // An old copy shows what the page said then, not what it says now.
      stale++;
      console.log(`  ???  ${variant.id}: only an archived copy of ${copy} is readable; save a new copy (${source.id})`);
      continue;
    }
    const ok = result === "exact" || result === "normalised";
    if (!ok) failures++;
    const from = copy ? ` (archived copy of ${copy})` : "";
    console.log(`  ${ok ? "ok " : "NEW"}  ${variant.id}: ${result}${from}${ok ? "" : ` (card says ${source.check}; ${source.id})`}`);
  }
}
if (unreachable) console.log(`\n${unreachable} source(s) could not be fetched; run again before relying on them.`);
if (stale) {
  console.log(
    `\n${stale} source(s) answer with a bot check and have no archived copy from the last ${MAX_COPY_AGE_DAYS} days.` +
      " Open https://web.archive.org/save/<url> in a browser to make one, then run again.",
  );
}
if (failures) {
  console.log(`\n${failures} quote(s) no longer match their source. Re-read the source and update the card.`);
  process.exit(1);
}
