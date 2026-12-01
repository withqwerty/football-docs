---
source_type: curated
source_url: https://www.hudl.com/support/manuals/sportscode/code/importing-files/xml-edit-list
archived_url: https://web.archive.org/web/20261130235136/https://www.hudl.com/support/manuals/sportscode/code/importing-files/xml-edit-list
upstream_version: Sportscode manual for version 10.0
crawled_at: 2026-11-30
---

# Sportscode XML format reference

## Format summary

Sportscode XML (the manual calls it the "XML Edit List") is the file Sportscode
imports and exports to move timeline data. The manual says it "offers a
bi-directional method to push and pull data though SportsCode", and that it is
the only format Sportscode can import live during capture. It carries labels,
label groups, instance notes, row colours, row sorting and time
synchronisation; the tab-delimited Edit List carries none of these.

Source: Hudl's Sportscode manual, "XML Edit List" import page, read 2026-11-30.
The manual describes Sportscode 10.0. No XSD or DTD is published.

Top-level layout, in the order the manual describes it:

```xml
<file>
  <SESSION_INFO>
    <start_time>2010-03-10 21:21:39.63 +1100</start_time>
  </SESSION_INFO>
  <SORT_INFO>
    <sort_type>sort order</sort_type>
  </SORT_INFO>
  <ALL_INSTANCES>
    <instance>
      <ID>1</ID>
      <start>4.9984074982</start>
      <end>10.0046128241</end>
      <code>Alexis Proctor</code>
      <label>
        <text>First Step</text>
      </label>
      <label>
        <group>Speed</group>
        <text>Fast</text>
      </label>
      <free_text>This is a great example of a fast first step.</free_text>
    </instance>
  </ALL_INSTANCES>
  <ROWS>
    <row>
      <sort_order>1</sort_order>
      <code>Alexis Proctor</code>
      <R>65535</R>
      <G>4139</G>
      <B>4139</B>
    </row>
  </ROWS>
</file>
```

The values in this example are the manual's own example values.

## Root element and character handling

`<file>` is the root element. The file must start with `<file>` and end with
`</file>`. Every open tag must be closed, or the file "will not import".

The manual says the format "breaks strict XML standards": it keeps the nested
structure of XML but "does not include special character handling in the
element's contents". It tells writers to put characters such as the ampersand
into `code`, label, label group and instance note content as they are, and
"Do not use the special XML character handling routines". It adds that this
may be tightened in future.

Practical consequence: a standard XML writer escapes `&` as `&amp;`. kloppy's
writer, for example, uses lxml, which escapes. Whether current Sportscode
versions decode escaped entities is not documented in the sources read. Test
with a real import when labels contain `&`, `<` or `>`.

## SESSION_INFO

Optional. Holds `<start_time>`, the time stamp at which the coding session
started. Sportscode uses it to work out the offset between its own capture
session and the incoming XML session, so the two stay in sync. All instance
times relate back to this time. The manual says the system clocks of every
machine in the workflow should be synchronised.

| Element | Content | Notes |
|---|---|---|
| `start_time` | Date-time string | Two formats are supported: `yyyy-MM-dd HH:mm:ss.SS Z` (preferred) and `yyyy-MM-dd HH:mm:ss Z`. Example: `2010-03-10 21:21:39.63 +1100` |

The current support article on importing calls this the "Info Session Start
Time": when the XML contains it, the import can align instances automatically
(see [import-export.md](import-export.md)).

## SORT_INFO

Optional. Sets how timeline rows are sorted on import. The manual says this
matters most when XML is imported live during capture. It has one child,
`<sort_type>`:

| `sort_type` value | Effect |
|---|---|
| `sort order` | Rows follow the `<sort_order>` value in each `<row>` (see ROWS) |
| `color` | Rows sorted by colour, using Sportscode's standard colour sort |
| `name` | Rows sorted alphabetically by name |
| `color then name` | By colour, then alphabetically |
| `instance count` | By number of instances, largest first |

## ALL_INSTANCES and instance

`<ALL_INSTANCES>` is the parent of every `<instance>`. It follows
`<SORT_INFO>`. Each `<instance>` is one instance in the timeline.

| Element | Per instance | Content | Notes |
|---|---|---|---|
| `ID` | Exactly one | Integer | Unique identifier. "no two can be the same" |
| `start` | One | Seconds, integer or float | Up to 10 decimal places. Start of the instance on the timeline |
| `end` | One | Seconds, integer or float | Up to 10 decimal places. End of the instance |
| `code` | One | Text | The timeline row the instance is created in |
| `label` | Zero or more | Container | One label each; see below |
| `free_text` | At most one | Text | The instance notes |

Times are seconds on the timeline. With `SESSION_INFO` present they relate back
to its `start_time`; without it, the importer aligns the first instance as the
user chooses (see [import-export.md](import-export.md)).

The manual's page has two headings that read `<start>`; the second one
describes `<end>`.

## label, text and group

`<label>` adds one label to the instance. An instance can have "as many
`<label>` elements as required".

| Element | Parent | Content | Notes |
|---|---|---|---|
| `text` | `label` | Text | The label shown in the instance. Only one `text` per `label` |
| `group` | `label` | Text | The label group the sibling `text` belongs to. Optional |

A label without a `<group>` is an ungrouped label. The manual recommends label
groups because "without them the Sorter loses most of sorting power".

Conflict in the source: the manual's prose says "There can be only one
`<group>` sub-element per `<instance>` element", but its example and its
`<label>` description put `<group>` inside each `<label>`. kloppy's test file
(v3.19.1) has ten labels with a group each across three instances, including
two labels with the same group (`Qualifiers`) in one instance. Read it as one
`group` per `label`.

Hudl Insight, which also reads Sportscode XML, puts labels without a group under
an attribute named "Hsc-xml Ungrouped"
([Insight release 1.36.0, 13 August 2025](https://www.hudl.com/releases/insight/2025-08-13)).

## ROWS and row

`<ROWS>` is a child of `<file>`. It sets how each code row looks in the
timeline. It has as many `<row>` children as needed.

| Element | Per row | Content | Notes |
|---|---|---|---|
| `sort_order` | At most one | Integer or float | Smaller number sorts higher. Used when `sort_type` is `sort order`. The manual recommends integers; floats let you insert a row later (`1.1`, `1.2`) |
| `code` | One | Text | The row this entry describes. Matches `<code>` in the instances |
| `R` | At most one | Integer 0-65535 | Red, 16-bit RGB |
| `G` | At most one | Integer 0-65535 | Green, 16-bit RGB |
| `B` | At most one | Integer 0-65535 | Blue, 16-bit RGB |

Colour channels are 16-bit, not 8-bit: multiply an 8-bit value by 257 to
convert (255 becomes 65535).

## What Sportscode writes on export

The manual's XML Edit List export page (read 2026-11-30) says an export from
File > Export > XML Edit list contains "start and end times, row names and
colors, label groupings, labels, and instance notes", in play order. The
current support article names the menu item File > Export > Sportscode XML and
offers to keep the row ordering. Neither page publishes a full sample export as
text.

## Not documented

- An XSD, DTD or version attribute for the format.
- Whether `ID` must be numeric in current versions. The manual says integer;
  kloppy's documentation and test file use IDs like `P1`.
- Whether an XML declaration (`<?xml ...?>`) or a particular encoding is
  required. kloppy writes a UTF-8 declaration.
- Pitch coordinates. The format has no coordinate fields; a writer that wants
  locations must put them in labels.
