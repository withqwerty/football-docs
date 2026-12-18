---
source_url: https://sports.bzzoiro.com/docs/football/events/
source_type: curated
upstream_version: football v2
crawled_at: 2026-12-01
---

# BSD coordinate system

Coordinates appear in `/api/v2/events/{id}/stats/` (shot map and average
positions) and in goal build-up sequences in `/api/v2/events/{id}/incidents/`.
All are percentages of the pitch, 0 to 100. Ranges below were observed on
2026-12-01 over 11,294 shots from the 400 most recent finished matches with xG.

## BSD shot map coordinates (pos)

`shotmap[].pos` is where the shot was taken.

| Axis | Range | Meaning |
|---|---|---|
| `pos.x` | 0–100 | Distance from the goal being attacked, as a percentage of pitch length. 0 is that goal line |
| `pos.y` | 0–100 | Position across the pitch width; 50 is the centre line through both goals |
| `pos.z` | observed 0 | Height; not populated in the sample |

Observed `pos.x`: 1st percentile 2.3, median 13.3, 99th percentile 33.7. Both
teams' shots use the same frame, so there is no need to flip the away side.
The frame is the opposite of StatsBomb and Opta, where x grows toward the
attacked goal. Convert the length axis with:

- opta_x = 100 - bsd_x
- statsbomb_x = (100 - bsd_x) * 1.2

The y direction (which touchline is 0) has not been verified against another
provider; check it on a known match before mirroring y.

## BSD goal-mouth coordinates (gm)

`shotmap[].gm` is where the shot crossed or would have crossed the goal line.

| Axis | Meaning |
|---|---|
| `gm.x` | Observed 0 for goals (the goal line) |
| `gm.y` | Position across the goal mouth; goals were observed between 45.3 and 54.7, so the posts sit near those values |
| `gm.z` | Height; goals were observed between 0.1 and 36.2, so the crossbar sits near 36–38 |

`shotmap[].gml` gives the same location as a label: `low-left`, `low-centre`,
`low-right`, `high-left`, `high-centre`, `high-right`, `left`, `right`,
`close-left` or `close-right`.

## BSD average positions

`average_positions.home[]` and `average_positions.away[]` give each player's
mean `x` and `y` (0–100) and `n`, the number of touches behind the average. In
the sampled match the goalkeepers' average `x` was 13.1 (home) and 9.0 (away)
and forwards were near 50–64, so `x` grows from the team's own goal toward the opponent's. This is a
different frame from `shotmap[].pos.x`.
