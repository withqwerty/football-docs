---
source_type: curated
source_url: https://www.hudl.com/support/manuals/sportscode/introduction/quick-reference/common-sportscode-terms
archived_url: https://web.archive.org/web/20261130235309/https://www.hudl.com/support/manuals/sportscode/introduction/quick-reference/common-sportscode-terms
upstream_version: Sportscode manual for version 10.0; support articles last published 2026
crawled_at: 2026-11-30
---

# Hudl Sportscode overview

## What Hudl Sportscode is

Hudl Sportscode is desktop software for coding match video. An analyst marks
moments in a movie with code buttons, and each marked moment becomes an
**instance** on a **timeline** that is linked to the movie. Hudl also owns
StatsBomb and Wyscout; see the `statsbomb` and `wyscout` providers for their
data.

Sportscode has no public REST API in the sources read (Hudl's Sportscode manual,
Hudl's support centre and the Sportscode tier comparison page, read
2026-11-30). For an agent, the useful surface is its file formats:

| Surface | What it is | Doc |
|---|---|---|
| Sportscode XML (also called XML Edit List) | Timeline instances, labels, label groups, notes, row colours and sort order | [xml-format.md](xml-format.md) |
| Edit List | Tab-delimited text of instances and labels | [import-export.md](import-export.md) |
| Provider imports | Built-in importers for third-party files, for example Opta Football | [third-party-data.md](third-party-data.md) |
| Open-source readers and writers | kloppy `sportscode.load` / `sportscode.save`, databallpy XML export | [open-source-tools.md](open-source-tools.md) |

Version scope: the Sportscode manual on hudl.com says "The current version which
this manual relates to is Sportscode Version 10.0"
([setup requirements](https://www.hudl.com/support/manuals/sportscode/introduction/overview-and-installation/sportscode-setup-requirements)).
The support centre articles cited in these docs were last published in 2026 and
describe the current menus. Where the two differ, the docs say which one a fact
comes from.

## Sportscode terms

From the manual's "Common Sportscode Terms" page (read 2026-11-30). The label
group row comes from the manual's XML Edit List page, and the package wording
from the support centre.

| Term | Meaning in Sportscode |
|---|---|
| Instance | A coded segment of a movie. It becomes part of the timeline for that movie. |
| Code | A category of information in the movie. In the XML, `<code>` is the timeline row name. |
| Code button | A button that marks an action by name and time. A button with a lag time makes a fixed-length instance. |
| Label | Text inserted into an instance to describe an event or its consequence. |
| Label group | A group a label belongs to (the XML `<group>` element). The manual recommends grouping for the Matrix and the Sorter. |
| Timeline | The window that shows every instance of every code button in time order. |
| Lead time / lag time | Time added automatically to the start / end of an instance when it is coded. |
| Code matrix | A grid of code rows, labels and label groups in a timeline. |
| Database | A timeline made by exporting selected instances from one or more timelines. |
| Package | A folder that holds a timeline and its movie. Support articles call it a "movie package" or "video package". |
| Movie | The video being analysed. |

## Data features by tier

Hudl's [Sportscode comparison page](https://www.hudl.com/products/sportscode/tiers)
(read 2026-11-30) lists five tiers: Gamebreaker, Pro Review, Pro, Elite Review
and Elite. Data rows on that page:

| Feature (as named on the page) | Page description | Tiers |
|---|---|---|
| Import Sportscode XML | "Import XML files from third party providers or from another Sportscode timeline." | All five |
| Live Import Sportscode XML (eg. Coda) | "Live import XML from an iCoda session or other live data set." | Elite only |
| Merge Overlapping Instances | | All five |
| Align Data with Playhead | | All five |
| Import Opta Football | "Import Opta Football files into a timeline." | All five |
| Import DFL | "Import DFL XML files into a timeline." | All five |
| Export XML | "Export Sportscode timeline data into an XML file." | All five |
| Export CSV | | All five |

The page gives no prices. It does not document the CSV export columns.

## What is not documented publicly

- No REST API, SDK or webhook for Sportscode appears in the sources read.
- No XML Schema (XSD) or DTD is published for Sportscode XML. The manual's
  element-by-element description is the reference.
- The CSV export, the Final Cut XML export and the package file layout are not
  described field by field in the sources read.
- The DFL import has a tier row but no manual page in the sources read.
