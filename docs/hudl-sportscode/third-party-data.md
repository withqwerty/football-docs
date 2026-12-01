---
source_type: curated
source_url: https://www.hudl.com/support/manuals/sportscode/code/importing-files/opta-football
archived_url: https://web.archive.org/web/20261130235336/https://www.hudl.com/support/manuals/sportscode/code/importing-files/opta-football
upstream_version: Sportscode manual for version 10.0; Wyscout support articles last published 2026
crawled_at: 2026-11-30
---

# Third-party event data in Sportscode

## Routes for third-party data

Third-party event data reaches a Sportscode timeline in three ways in the
sources read (2026-11-30):

| Route | Example | Source |
|---|---|---|
| A built-in importer for the provider's own files | Opta Football (F24 + SRML squads) | Sportscode manual |
| The provider exports Sportscode XML | Wyscout "Download Sportscode XML"; SkillCorner `sportscode-xml` physical events | Hudl support centre; SkillCorner API spec |
| Convert it yourself and write Sportscode XML | kloppy, from any event dataset it loads (its example uses StatsBomb) | kloppy documentation |

Each route ends in a timeline of instances (rows from `<code>`, labels, label
groups), so the result has the shape described in
[xml-format.md](xml-format.md). Instances usually need aligning with the video
after import (see [import-export.md](import-export.md)).

## Opta Football importer

From the manual's "Opta Football" page (Sportscode 10.0, read 2026-11-30):

- The import "requires the user to subscribe their data services", meaning an
  Opta data subscription.
- It takes two files per match, named:
  - `F24-{competition_id}-{season_id}-{match_id}-eventdetails.xml`
  - `srml-{competition_id}-{season_id}-squads.xml`
- Both must be in the same folder, with matching `{competition_id}` and
  `{season_id}`, or the import fails.
- Use File > Import > Opta Football and select the `eventdetails.xml` file.
- The import makes **two timelines**, one per half, to help align with the
  video. Link each to its half's movie (or both to one full-match movie), align
  the second half with Ctrl+Command+Z while dragging the playhead, then select
  all instances and use File > Merge timeline windows.
- A single-timeline import can be set by editing `Opta_import.plist` inside the
  application package.
- The result has a row per player, with grouped labels for the type of
  involvement, plus a team row. Custom label groups, renaming of codes and
  labels, and row colours by team are supported.

For the F24 format itself, see the `opta` provider (event types, qualifiers,
identity surfaces). The manual sends file-specification questions to Opta.

The Sportscode comparison page also lists "Import DFL" ("Import DFL XML files
into a timeline") on every tier. The manual read has no DFL page, so its input
files are not documented here.

## Wyscout Sportscode XML

Wyscout, also owned by Hudl, exports Sportscode XML for tagged matches. From
Hudl's support articles "Download a Hudl Sportscode XML from Wyscout" (last
published 2026-06-23) and "Download Customized XML from Wyscout" (last
published 2026-01-28):

- The match must already be tagged.
- In Wyscout: choose country, competition and club, open the match from the
  Overview or Full Matches tab, and click Download Sportscode XML.
- "Sportscode XML (New Version)" opens a customised export:
  - Player-based or team-based format.
  - Output appearance options.
  - With an "XML Pro Pack": player label format, clip length, and whether short
    possessions are shown.
  - Video source and game periods: Wyscout broadcast video, or "My custom video
    source" with kick-off time stamps as offsets.
- Hudl Focus camera footage needs the custom video source, because Wyscout's
  tagging team removes dead time and the broadcast version's time stamps differ
  from the original video.
- Import the downloaded file with File > Import > Sportscode XML.

The articles do not list the rows, label groups or labels the Wyscout XML
contains. For Wyscout event and ID semantics, see the `wyscout` provider.

## StatsBomb data

No Hudl support article read on 2026-11-30 describes a Sportscode XML export of
Hudl StatsBomb data or a built-in StatsBomb importer. kloppy's documentation
uses StatsBomb open data as its worked example of converting events to
Sportscode XML (see [open-source-tools.md](open-source-tools.md)). For the
StatsBomb data itself, see the `statsbomb` provider.

## SkillCorner physical events

SkillCorner's API serves physical events (physical data v4.0) with
`file_format=sportscode-xml`. Its `period_starts` parameter gives "The video
start second of each period", separated by commas, to sync the video formats.
SkillCorner's spec gives no schema for the file. See the `skillcorner` provider
(`physical-data.md`, `api-endpoints.md`).

## Other built-in importers

The manual's Importing Files section (Sportscode 10.0) has pages for these
importers: Amisco Data, Champion Data AFL (Basic, Custom, Enhanced), Champion
Data Netball, Edit List, Fairplay Rugby, Genetic CSV, GPSports Data, NBA
Entertainment, NBA Stats Data, NHL EVS, Opta Football, Opta Rugby, Polar Heart
Rate Data, Sporting Pulse, SportVU Import, Website Imports and XML Edit List.
The manual's overview says a third-party import can break when the source
changes its data structure. Its Amisco page describes a paste import (File >
Import > Paste Amisco data) with lead and lag times set in the import options.
