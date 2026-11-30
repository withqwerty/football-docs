#!/usr/bin/env python3
"""Check that the Fantasy Premier League API still has the shape the docs describe. Run by hand, never in CI.

  python3 scripts/check_fpl_live.py

FPL publishes no API reference, so docs/fantasy-premier-league/ is built from
data/fpl-observations.json (written by scripts/observe_fpl.py). This script
requests a few of the same URLs again and compares the field paths and types
with that file. It reports:

- a recorded field path that is gone (only when its parent array has items now,
  so an empty list does not count as a missing field);
- a path whose non-null types no longer overlap with the recorded ones;
- a new field path, which the docs do not cover yet;
- a public endpoint that no longer answers 200, or a login-only one that now does.

After a finding: run scripts/observe_fpl.py, read the diff, update the docs and
their dates, then run the tests. Expect findings at each season's launch.

Exit status: 1 if anything changed, 0 if not.
Standard library only. No keys, cookies or credentials.
"""

from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from observe_fpl import OUTPUT, field_types, get  # noqa: E402

import json  # noqa: E402

# One request per endpoint family; enough to see drift without crawling the API.
CHECKED = [
    "bootstrap-static",
    "fixtures",
    "element-summary",
    "event-status",
    "entry",
    "league-classic-page-1",
    "my-team",
]


def array_parent(path):
    """The nearest enclosing array path ("a[].b[]" for "a[].b[].c"), or None."""
    index = path.rfind("[]")
    return path[: index + 2] if index >= 0 else None


def compare(recorded, now):
    findings = []
    for path, types in recorded.items():
        if path not in now:
            parent = array_parent(path)
            if parent is None or parent in now:
                findings.append(f"field gone: {path}")
            continue
        old, new = set(types) - {"null"}, set(now[path]) - {"null"}
        if old and new and not old & new:
            findings.append(f"type changed: {path} {sorted(old)} -> {sorted(new)}")
    findings += [f"new field: {path} {now[path]}" for path in now if path not in recorded]
    return findings


def main():
    observations = {o["name"]: o for o in json.loads(OUTPUT.read_text(encoding="utf-8"))["observations"]}
    failed = []
    for name in CHECKED:
        sample = observations[name]
        status, payload = get(sample["url"], None, name)
        if sample["family"] == "login-required":
            ok = status != 200
            print(f"  {'ok ' if ok else 'BAD'} {status} {sample['url']} (login-only)")
            if not ok:
                failed.append(f"{name}: answered 200 without a login ({sample['url']})")
            continue
        if status != 200 or payload is None:
            print(f"  BAD {status} {sample['url']}")
            failed.append(f"{name}: HTTP {status} ({sample['url']})")
            continue
        findings = compare(sample["fields"], field_types(payload))
        print(f"  {'ok ' if not findings else 'NEW'} {status} {sample['url']}")
        failed += [f"{name}: {line}" for line in findings]

    if failed:
        print("\nThe FPL API no longer matches data/fpl-observations.json:")
        for line in failed[:60]:
            print(f"  - {line}")
        if len(failed) > 60:
            print(f"  - and {len(failed) - 60} more")
        print("Run scripts/observe_fpl.py, review the diff and update docs/fantasy-premier-league/.")
        return 1
    print("\nThe FPL endpoints match the recorded observations.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
