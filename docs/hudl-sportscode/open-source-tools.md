---
source_type: curated
source_url: https://github.com/PySport/kloppy/blob/v3.19.1/kloppy/infra/serializers/code/sportscode.py
archived_url: https://github.com/PySport/kloppy/blob/bd68afcca659989da7ab41c5f5d6304bd5a6ac9d/kloppy/infra/serializers/code/sportscode.py
upstream_version: kloppy 3.19.1; databallpy 0.8.1
crawled_at: 2026-11-30
---

# Reading and writing Sportscode XML with open-source tools

## kloppy sportscode module

kloppy 3.19.1 reads and writes Sportscode XML through `kloppy.sportscode`
(source: `kloppy/_providers/sportscode.py` and
`kloppy/infra/serializers/code/sportscode.py` at tag v3.19.1, read 2026-11-30):

| Function | Signature | Returns |
|---|---|---|
| `sportscode.load` | `load(data: FileLike) -> CodeDataset` | A `CodeDataset` of `Code` records |
| `sportscode.save` | `save(dataset: CodeDataset, output_filename: str) -> None` | Writes the XML file |

```python
from kloppy import sportscode

dataset = sportscode.load("timeline.xml")
df = dataset.to_df()
sportscode.save(dataset, "copy.xml")
```

kloppy's docs ("Exporting to SportsCode XML", "Code data") call this code or
timeline data, and treat a Sportscode instance as one `Code`. See the `kloppy`
provider for the rest of the library.

## How kloppy maps the XML

Reading (`SportsCodeDeserializer`):

| XML | kloppy `Code` field | Notes |
|---|---|---|
| `instance/ID` | `code_id` | Kept as a string |
| `instance/code` | `code` | |
| `instance/start` | `timestamp` | Seconds, as a `timedelta` |
| `instance/end` | `end_timestamp` | Seconds, as a `timedelta` |
| `label` with `group` | `labels[group] = text` | A second label in the same group turns the value into a list |
| `label` without `group` | `labels[text] = True` | |

Label text that looks numeric is parsed: text containing `.` becomes a float,
other digits an int, anything else stays a string.

What the reader ignores: `SESSION_INFO`, `SORT_INFO`, `ROWS` (colours and sort
order) and `free_text` (instance notes). Every instance goes into one period
(id 1) that starts at 0 and ends at the last instance's end. The dataset has no
teams, no pitch dimensions and no coordinate system, and its provider is
`Provider.OTHER`.

## How kloppy writes the XML

Writing (`SportsCodeSerializer`) produces `<file>` with `<ALL_INSTANCES>` only:

- `ID` is the code's `code_id`, or its position (1, 2, 3 …) when `code_id` is
  `None`.
- `start` and `end` are the code's times plus the durations of all earlier
  periods, so a multi-period dataset becomes one continuous timeline.
- Labels: a string value writes `<group>` + `<text>`; a list writes one label per
  item with the same group; `True` writes a label with `<text>` only and no
  group; `False` raises `SerializationError`.
- No `SESSION_INFO`, `SORT_INFO`, `ROWS` or `free_text` is written.
- The file has a UTF-8 XML declaration and is escaped by lxml. The source carries
  the comment "This might not work with some tools because they expected
  'ascii'." Hudl's manual says Sportscode does not use XML character escaping;
  see [xml-format.md](xml-format.md).

The continuous-time behaviour matters when the video has a break between
halves: a timestamp of 0 in period 2 lands at the end of period 1's duration,
not at the second-half kick-off in the video. Align after import, or write one
file per period and use "Align first instance at playhead"
(see [import-export.md](import-export.md)).

## Converting event data to Sportscode codes with kloppy

kloppy's "Exporting to SportsCode XML" guide (v3.19.1) builds a `CodeDataset`
from any event dataset with `CodeDataset.from_dataset`, which maps each event
to a `Code`. Its example filters StatsBomb open data to shots. The version
below was run against kloppy 3.19.1 on 2026-11-30 (one open-data match, 28
shots written):

```python
from datetime import timedelta

from kloppy import sportscode, statsbomb
from kloppy.domain import Code, CodeDataset, EventType

shots = statsbomb.load_open_data(match_id="15946").filter(
    lambda event: event.event_type == EventType.SHOT
)

code_dataset = CodeDataset.from_dataset(
    shots,
    lambda event: Code(
        code_id=None,  # numbered 1, 2, 3 ... on write
        code=event.event_name,  # "shot"
        period=event.period,
        timestamp=max(timedelta(0), event.timestamp - timedelta(seconds=7)),
        end_timestamp=event.timestamp + timedelta(seconds=5),
        labels={
            "Player": str(event.player),
            "Team": str(event.team),
            "Qualifiers": [q.name for q in (event.qualifiers or [])],
        },
        ball_owning_team=None,
        ball_state=None,
        statistics=[],
    ),
)

sportscode.save(code_dataset, "shots.xml")
```

Two differences from the guide as published: the guide subtracts plain numbers
from `event.timestamp` (`event.timestamp - 7`), which raises `TypeError`
because the timestamp is a `timedelta`; and it leaves out `statistics`, which
`Code` requires in 3.19.1.

## databallpy XML export

databallpy 0.8.1 has `databallpy/utils/to_xml.py` with
`events_to_xml(events, *, time_decimals=2)`. Its documentation page "Video
Analysis XML Export" says the output is "compatible with video analysis tools
such as SportsCode and Longomatch". See the `databallpy` provider for the
method on its event data.

What the 0.8.1 source writes (read 2026-11-30):

- `<file>` with `<SORT_INFO>` (`sort_type` = `sort order`), `<ALL_INSTANCES>`
  and `<ROWS>`.
- Each instance has `ID`, `start`, `end`, `code` and a `label` per item, each
  with `group` and `text`. Times are rounded to `time_decimals` places.
- One `row` per distinct code, sorted by name, with a colour from a hash of the
  code and a `sort_order` from 0.
- Colour channels are scaled to 0-99999 (`int(value / 255 * 99999)`). Hudl's
  manual gives 0-65535 for `R`, `G` and `B`, so high values are outside the
  documented range. What Sportscode does with them is not documented.

## Other parsers

No other maintained Sportscode XML library was found in the sources read on
2026-11-30. Third-party analysis tools document their own Sportscode XML
imports (for example Catapult's support centre), but those describe the other
product, not Sportscode.
