---
source_url: https://www.fifatrainingcentre.com/en/game/performance-analysis/football-language-analysis/the-fifa-football-language.php
archived_url: https://web.archive.org/web/20261130235731/https://www.fifatrainingcentre.com/en/game/performance-analysis/football-language-analysis/the-fifa-football-language.php
source_type: curated
upstream_version: FIFA Training Centre article dated 24 Nov 2022
crawled_at: 2026-11-30
---

# FIFA Football Language overview

The **FIFA Football Language** is FIFA's framework of operational definitions for football actions. FIFA's own analysis team uses it to collect and analyse match data. FIFA publishes it free to read, without a login, on the FIFA Training Centre, with a definition and video examples for each term. It is a vocabulary and data-collection framework, not a data feed: FIFA publishes no API, file format or dataset for it. Read on 2026-11-30.

Pages in this folder:

| Page | Contents |
|---|---|
| `in-possession.md` | Offering and movement to receive, receiving, distribution (pass, cross, ball progression, attempt at goal), line breaks, set plays |
| `out-of-possession.md` | Defensive events (block, clearance, interception, tackle, take-on against) and defensive pressure (pushing on, pressing) |
| `in-contest.md` | Duels: aerial, physical, ground |
| `goalkeeping.md` | Goal prevention, aerial control, defensive line support, active engagement, goalkeeper distribution |
| `possession-outcomes.md` | Outcomes after each event, possession actions, disciplinary actions |
| `efi-metrics.md` | FIFA's Enhanced Football Intelligence metrics, phases of play, and the data FIFA says each metric uses |
| `data-provenance.md` | Who publishes it, reuse terms, how FIFA collects the data |

## Who publishes it and when

| Fact | What the source says |
|---|---|
| Publisher | FIFA, on the FIFA Training Centre ([Football Language](https://www.fifatrainingcentre.com/en/resources-tools/football-language/)) |
| Launch | The "Study the FIFA Football Language" page is dated 24 Aug 2021. In it, Arsène Wenger (FIFA Chief of Global Football Development) says the language will be FIFA's blueprint for analysis and will be available on the Training Centre. |
| Term pages | Top-level pages dated 4 Nov 2021; most outfield term pages 15 Nov 2021; possession-outcome pages 16 Mar 2022; most goalkeeping pages 11 to 13 Jul 2022 |
| Explainer | [The FIFA Football Language](https://www.fifatrainingcentre.com/en/game/performance-analysis/football-language-analysis/the-fifa-football-language.php), 24 Nov 2022, says it took about two years to develop, with technical experts, performance analysts and data scientists |
| Version | FIFA states no version number for the language. Some values are still marked "coming soon" (noted in the tables). |
| Languages | The Training Centre is in English, Spanish and French. These docs follow the English pages. |

## Structure

The 24 Nov 2022 article gives four sections: **in possession**, **out of possession**, **in contest** and **goalkeeping**. The Training Centre menu adds a fifth group, **possession outcomes**. The language is built around the individual player's actions, on and off the ball, and, where relevant, how each action relates to the opposition's team shape.

For an in-possession action, the article lists the sequence FIFA records around each player:

1. Did the player make an offer to receive?
2. Did they make a movement to receive, and of what type?
3. If they received the ball, from which previous action?
4. Where did they receive it, relative to the opposition shape?
5. What pressure were they under at reception?
6. What did they do with the ball?
7. What pressure were they under when they distributed or carried it?
8. Did the distribution break the opposition's shape?
9. What was the outcome of the possession sequence?

## Units and team shape

Many terms locate an action relative to the opposition **units** (lines of players) and **team shape** (the outline joining each unit's widest players), giving values such as "between units 2 and 3, inside". The 24 Nov 2022 article says FIFA detects units with an algorithm on player tracking data that clusters players into lines. That algorithm adds the unit and inside/outside values to events that analysts log by hand. The article does not publish the algorithm.

## Related FIFA material

- [Football Language Analysis landing page](https://www.fifatrainingcentre.com/en/game/performance-analysis/football-language-analysis/landing-page.php): the explainer plus two articles, [Movement to receive](https://www.fifatrainingcentre.com/en/game/performance-analysis/football-language-analysis/movement-to-receive.php) (25 Nov 2022) and [Offering to receive](https://www.fifatrainingcentre.com/en/game/performance-analysis/football-language-analysis/offering-to-receive.php) (24 Nov 2022), which apply the terms to 2018 World Cup data.
- [Data analysis definitions](https://www.fifatrainingcentre.com/en/resources-tools/football-language/data-analysis-definitions.php) (29 Jul 2024): summary statistics and normalisations (see `efi-metrics.md`).
- [EFI Explanation Document v1.1](https://www.fifatrainingcentre.com/media/native/tournaments/womens-world-cup/2023/FIFA%20Enhanced%20Football%20Intelligence%20%28EFI%29%20Explainations_EN%20v1.1.pdf) (11 Jul 2023): the public match metrics (see `efi-metrics.md`).
