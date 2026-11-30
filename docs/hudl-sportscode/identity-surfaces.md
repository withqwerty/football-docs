---
source_type: curated
source_url: https://www.hudl.com/support/manuals/sportscode/code/importing-files/xml-edit-list
archived_url: https://web.archive.org/web/20261130235136/https://www.hudl.com/support/manuals/sportscode/code/importing-files/xml-edit-list
upstream_version: Sportscode manual for version 10.0
crawled_at: 2026-11-30
---

# Hudl Sportscode identity surfaces

## Instance ID

`<ID>` is the only identifier in Sportscode XML. The manual says it is unique
per instance, "no two can be the same", and its content is an integer. It
identifies an instance within one file or timeline. Nothing in the sources read
says it is stable across exports, so do not use it as a key between files.

kloppy reads `ID` into `Code.code_id` as a string, and its docs use IDs such as
`P1`. When kloppy writes a code with no `code_id`, it numbers instances 1, 2, 3
… by position. See [open-source-tools.md](open-source-tools.md).

## Rows, labels and groups are free text

Players, teams and event types have no ID fields in the format. They appear as
text chosen by whoever coded or exported the timeline:

| Element | What it usually holds | Identity notes |
|---|---|---|
| `code` | The row name: a player, a team, or an event or phase type | Free text. The manual's example row is a player name. `ROWS/row/code` links row colour and sort order to instances by this text |
| `label/group` | A category, for example `Player`, `Team`, `Qualifiers` in kloppy's output | Free text |
| `label/text` | The value in that category | Free text. kloppy turns numeric-looking text into numbers on read |
| `free_text` | Instance notes | Free text |

The Opta Football importer builds "individual player rows" and a team row from
the Opta F24 and SRML squads files. The manual does not say whether the row
names carry Opta player IDs, names or both. The Wyscout articles do not list
the labels Wyscout's XML contains, beyond a choice of player label format.

## Joining Sportscode data to provider data

Because the XML has no provider IDs, a join to Opta, StatsBomb or Wyscout
data goes through text or time:

- **Names in rows or labels.** Match them to the provider's names, then to its
  IDs (see `identity-surfaces.md` under the `opta`, `statsbomb` and `wyscout`
  providers). The coder can choose the name format, so expect variation.
- **IDs you write yourself.** When you generate the XML, you can put provider
  IDs in a label group (for example a group named `player_id`). The format does
  not stop this; nothing in Sportscode reads it as an ID.
- **Time.** `start` and `end` are seconds on the timeline, after any alignment
  made in Sportscode. They are not the provider's match clock. A Wyscout export
  made against broadcast video has different time stamps from the club's own
  video, because Wyscout removes dead time.

## Time identity

Instance times are seconds from the start of the timeline. With
`SESSION_INFO/start_time` present, they relate to that wall-clock time, so a
live feed and a capture can be synchronised. Without it, the importer aligns
the first instance to the timeline start or the playhead. See
[xml-format.md](xml-format.md) and [import-export.md](import-export.md).
