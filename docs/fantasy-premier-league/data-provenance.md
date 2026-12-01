---
source_type: curated
source_url: https://www.premierleague.com/en/news/106533
archived_url: https://web.archive.org/web/20261124201057/https://www.premierleague.com/en/news/106533
upstream_version: null
crawled_at: 2026-11-30
---

# Fantasy Premier League data provenance

## Fantasy Premier League data sources

**Category:** first-party (game data); licensed (match statistics behind bonus
points); derived (expected points, form, ICT index, difficulty); not publicly
documented (other statistics).

The Premier League runs the FPL game, so the game data in the API is its own:
prices, FPL points, ownership, transfers, chips, manager entries and leagues.

For the Bonus Points System, the Premier League names Opta as the supplier of the
statistics. It does not say where the other match statistics in the API come from,
such as `expected_goals`, `defensive_contribution` or the fixture `stats` lists.
The API names one player field `opta_code` (see identity-and-ids.md), but no FPL
page explains it.

The API also carries derived values whose method the API does not document, for
example `ep_this` and `ep_next` (expected points), `form`, `ict_index` and the
fixture difficulty ratings.

Source: [How the FPL Bonus Points System works](https://www.premierleague.com/en/news/106533)
(Premier League, dated 1 April 2026): "The BPS uses a range of statistics supplied
by Opta". Checked 2026-11-30.
