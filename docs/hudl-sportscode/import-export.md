---
source_type: curated
source_url: https://support.hudl.com/s/article/import-or-export-a-sportscode-xml-sportscode
archived_url: https://web.archive.org/web/20261130235209/https://support.hudl.com/s/article/import-or-export-a-sportscode-xml-sportscode?language=en_US
upstream_version: support article last published 2026-02-02
crawled_at: 2026-11-30
---

# Importing and exporting Sportscode data

## Export Sportscode XML

From Hudl's support article "Import or Export a Sportscode XML" (last published
2026-02-02, read 2026-11-30):

1. Open the movie package that holds the timeline.
2. Choose File > Export > Sportscode XML.
3. Optionally keep the row ordering in the XML.
4. Choose a location and save.

The manual's export page (Sportscode 10.0, where the menu item is "XML Edit
list") says the file holds start and end times, row names and colours, label
groupings, labels and instance notes, in play order. The format is described
in [xml-format.md](xml-format.md). The manual also says this file type "can be
exported during capture and coding" through the export preferences.

## Import Sportscode XML

From the same support article:

1. Open the movie package to import into.
2. Choose File > Import > Sportscode XML.
3. Pick the XML file and an alignment option for the first instance:
   - align with the start of the timeline,
   - align with the playhead, or
   - align automatically, when the XML contains an Info Session Start Time
     (the `SESSION_INFO` / `start_time` element).
4. Optionally tick "merge overlapping instances", then click Open.

The manual's import overview warns that instances often need adjusting after an
import to match the movie, and points to the instance adjustment and nudging
features in the Edit menu.

## Aligning two XML files with one video

Hudl's support article "Align Data & Video" (last published 2026-02-02) covers
one video with two XML files, for example one per half:

1. Import the video, then import the first XML (File > Import > Sportscode XML).
2. Align the instances if needed. The article suggests coding an instance that
   marks the start of each period.
3. Move the playhead to where the second XML file begins. This is where that
   file's data starts, not necessarily the start of the half.
4. Import the second XML and tick "Align first instance at playhead".

This matters for event data that restarts its clock each period: import one
file per period and align each at its own kick-off.

## Live and automatic XML import

From the manual pages "Set Directory for Auto XML Import" and "Reload Auto XML
Import" (Sportscode 10.0):

- Sportscode can watch a folder and import XML into a timeline while it
  captures. The XML must be in Sportscode format, "such as that used in CODA
  and iCODA".
- The file name must start with `<import>`, for example `<import>LALakers.xml`.
  Double underscores can replace the angle brackets: `__import__LALakers.xml`.
- Set the folder before or during capture. It must be set again after
  Sportscode quits.
- Time sync uses the `SESSION_INFO` start time. The movie must be captured in
  Sportscode, and the clocks of the capture and coding machines should be
  synchronised over network time.
- Already-imported instances are not updated. If past instances change, choose
  File > Import > Reload auto XML import: the timeline empties and all the XML
  is read again.
- During capture, Ctrl+Command+A while dragging the playhead sets a time offset
  for the rest of the session. The offset is discarded when Sportscode quits.

The Sportscode comparison page lists "Live Import Sportscode XML (eg. Coda)"
for the Elite tier only (read 2026-11-30).

The manual also says any Sportstec XML dragged onto the Sportscode icon in the
dock opens as a timeline.

## Edit List (tab-delimited) format

From the manual's "Edit List" import page (Sportscode 10.0). The Edit List is a
tab-delimited file. Its first line holds these columns, in order:

| Column | Meaning |
|---|---|
| start time | Instance start, `00:00:00:00` format |
| end time | Instance end, `00:00:00:00` format |
| category | The timeline row |
| Nth instance | The instance's number within the row |
| #descriptors | How many labels the instance has |
| descriptors… | The label names, one per tab-separated column; the count matches `#descriptors` |

Each instance is on its own line. Import with File > Import > Edit list; the
instances go into the front-most timeline. The manual notes that Excel can add
hidden characters, so save as tab-delimited text. Export is File > Export >
Edit list. The page does not say what the four fields of `00:00:00:00` are.
The Edit List has no label groups, notes, colours or sort order; use
Sportscode XML for those.

## Tab-delimited labels into selected instances

For data with no time stamps, the manual describes File > Import > Tab delimited
data into selected instances. Each line of the file becomes the labels of one
selected instance, in order (line 1 to instance 1, and so on). Labels are
separated by tabs, and each line must end in a carriage return, not a line
feed.

## Sportscode XML into Hudl Insight

Hudl's support article "Import Custom Data from a Sportscode XML" (last
published 2026-01-13) layers Sportscode XML on top of event data in a Hudl
Insight project:

- In Insight's Data Mapping, name the Sportscode row that marks the start of
  each period, and match the row naming convention of the timeline.
- Export the XML from Sportscode and drag it onto the match in the Insight
  project.
- Labels appear as attributes prefixed `Sequence Hsc-xml…`; each attribute is a
  label group, and its values are the labels.

Insight release 1.36.0 (13 August 2025) adds that labels without a group go
under the attribute "Hsc-xml Ungrouped", and that Insight can read positional
information from instance labels set in Data Mapping.

## Not documented

- A command-line or scripted import. Every route in the sources read is a menu
  action or a watched folder.
- The CSV export's columns.
- How the importer handles duplicate `ID` values or unknown elements.
