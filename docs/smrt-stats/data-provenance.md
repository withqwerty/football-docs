---
source_type: curated
source_url: https://public-api.smrtstats.com/docs
upstream_version: null
crawled_at: 2026-12-01
---

# SMRT Stats data provenance

## SMRT Stats data sources

**Category:** pending. SMRT Stats has not yet published a provenance statement. This
section is updated when it does.

What the reference pages say, read on 2026-12-01:

- Events are "tagging markers": `meta.lastMarkerId` on the live analysis is the
  "ID of the last tagging marker included in the calculation". The docs do not say
  who tags them or from what.
- The per-match team and player parameter statistics are "written by the SMRT
  Stats statistics engine once a match has been analysed", and "a value can change
  if the match is re-analysed".
- The advanced parameters (referee severity index, team aggression and discipline,
  shot accuracy, possession effectiveness and others) are calculated from the event
  data. Each is given as numerator, denominator and ratio.
- The fixtures page says `matchStatus` "describes our analysis of a match, not its
  score".
- Video endpoints return video sources and offsets for a match. The docs do not
  state the source of the video or the rights that apply to it.

## What the data is and is not

- It is event data, statistics derived from it, and match video. The docs describe
  no tracking data.
- Coverage depends on the account: list endpoints return only the competitions,
  teams and players the account can reach.
- xG and the smrtIndex metrics are not served by the API.
- Player records include personal data: names, birth date, height, weight, gender,
  nationality and an image URL. The docs here list field names and types only.
