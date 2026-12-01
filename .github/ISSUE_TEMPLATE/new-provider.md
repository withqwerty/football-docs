---
name: New provider
about: Request or offer docs for a provider we don't cover yet. Companies submitting their own docs, use the provider submission form.
title: "New provider: [PROVIDER NAME]"
labels: new-provider, help wanted
type: Feature
---

Use this form to ask for docs on someone else's product. If you work for the provider, or you have the documentation URLs and permission for a public endpoint, use the [provider submission form](https://github.com/withqwerty/football-docs/issues/new?template=provider-submission.yml) instead.

## Provider

**Name:**
**Website:**
**API docs (if available):**

We assess every request against [INCLUSION.md](https://github.com/withqwerty/football-docs/blob/main/INCLUSION.md).

## What data does it offer?

- [ ] Match events (pass-by-pass, shot-by-shot)
- [ ] Match stats (aggregated per match)
- [ ] Season stats (aggregated per season)
- [ ] Player data
- [ ] xG / advanced metrics
- [ ] Tracking data (player positions)
- [ ] Other:

## Access method

- [ ] Free API (no key)
- [ ] Free API (key required)
- [ ] Paid API
- [ ] Web scraping
- [ ] File download
- [ ] Other:

## Public metadata

**Common aliases / brand names:**
**Access level:** public / public-api-docs / public-web / open-source / licensed
**Licence or upstream status notes:**
**Public-safety notes:** what can be indexed safely, and what should stay out?

## Evidence for inclusion

Which route applies? See [INCLUSION.md](https://github.com/withqwerty/football-docs/blob/main/INCLUSION.md#evidence). Give links.

- [ ] Established use:
- [ ] Unique coverage:
- [ ] Demand:

## Affiliation

- [ ] I work for, own or maintain this provider
- [ ] No affiliation

## Where does the data come from?

See [data provenance](https://github.com/withqwerty/football-docs/blob/main/INCLUSION.md#data-provenance). Name the sources where you can.

- [ ] First-party (collected by the provider):
- [ ] Licensed from:
- [ ] Aggregated from public sources:
- [ ] Derived (models or metrics) from:
- [ ] Not publicly documented

## Are you offering to write the docs?

- [ ] Yes, I'll create a PR (see [CONTRIBUTING.md](https://github.com/withqwerty/football-docs/blob/main/CONTRIBUTING.md) for how)
- [ ] No, just requesting that someone else adds this

## Documentation sources (for crawling)

Help us find the best docs to crawl. Check all that apply:

- [ ] Has `llms.txt` / `llms-full.txt` at site root (check `{site}/llms.txt`)
- [ ] ReadTheDocs site: `URL`
- [ ] GitHub repo with docs/ folder: `URL`
- [ ] API documentation site: `URL`
- [ ] Other reference material:

## Package info (for version tracking)

- [ ] PyPI: package name
- [ ] npm: package name
- [ ] GitHub release: owner/repo
- [ ] N/A (no versioned package)
