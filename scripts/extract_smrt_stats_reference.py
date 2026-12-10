#!/usr/bin/env python3
"""
Build docs/smrt-stats/endpoint-*.md from the SMRT Stats API reference pages.

SMRT Stats publishes one HTML reference page per endpoint under
https://public-api.smrtstats.com/docs/<slug>, with tables for path parameters,
query parameters and response attributes. Its OpenAPI document
(specs/smrt-stats/openapi.json) lists the endpoints and parameters but holds
almost no response fields, so the field detail comes from these pages.

The script reads the page list from the sidebar of the index page, converts each
page's <main> element to markdown and writes one file per page. It keeps the
page's own words; it drops the example response, which holds placeholder values
only ("example", 1, 1.25).

    python3 scripts/extract_smrt_stats_reference.py            # write docs/smrt-stats/
    python3 scripts/extract_smrt_stats_reference.py --check    # diff only, exit 1 on change

Standard library only. The pages are pinned in data/upstream-pins.json, so
check_upstream.py reports a changed page; rerun this script after reading it.
"""

from __future__ import annotations

import argparse
import datetime as dt
import html
import re
import sys
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "smrt-stats"
BASE = "https://public-api.smrtstats.com/docs"
UA = "football-docs (+https://github.com/withqwerty/football-docs)"


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read().decode("utf-8")


def page_slugs(index_html: str) -> list[str]:
    slugs = re.findall(r'href="https://public-api\.smrtstats\.com/docs/([a-z0-9-]+)"', index_html)
    seen: list[str] = []
    for s in slugs:
        if s not in seen:
            seen.append(s)
    return seen


class MainToMarkdown(HTMLParser):
    """Turns the reference page's <main> into markdown blocks."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.in_main = False
        self.blocks: list[str] = []
        self.buf: list[str] = []
        self.stack: list[tuple[str, str]] = []
        self.row: list[str] | None = None
        self.cell: list[str] | None = None
        self.table: list[list[str]] | None = None

    def handle_starttag(self, tag, attrs):
        cls = dict(attrs).get("class") or ""
        if tag == "main":
            self.in_main = True
            return
        if not self.in_main:
            return
        self.stack.append((tag, cls))
        if tag == "table":
            self.table = []
        elif tag == "tr" and self.table is not None:
            self.row = []
        elif tag in ("td", "th") and self.row is not None:
            self.cell = []
        elif tag == "code":
            self._text("`")
        elif tag == "span" and cls == "detail" and self.cell is not None:
            # The description and its constraints are separate sentences on the page.
            text = "".join(self.cell).rstrip()
            if text and text[-1] not in ".:":
                text += "."
            self.cell = [text, " "]

    def handle_endtag(self, tag):
        if not self.in_main:
            return
        if tag == "main":
            self.in_main = False
            return
        while self.stack:
            open_tag, cls = self.stack.pop()
            if open_tag == tag:
                break
        else:
            cls = ""
        if tag == "code":
            self._text("`")
        elif tag in ("td", "th") and self.cell is not None and self.row is not None:
            self.row.append(" ".join("".join(self.cell).split()))
            self.cell = None
        elif tag == "tr" and self.row is not None and self.table is not None:
            self.table.append(self.row)
            self.row = None
        elif tag == "table" and self.table is not None:
            self.blocks.append(render_table(self.table))
            self.table = None
        elif tag == "span" and cls == "method":
            self.buf.append(" ")
        elif tag in ("h1", "h2", "p", "span") and self.table is None and cls != "endpoint-path":
            text = " ".join("".join(self.buf).split())
            self.buf = []
            if not text:
                return
            if tag == "h1":
                self.blocks.append(f"# {text}")
            elif tag == "h2":
                self.blocks.append(f"## {text}")
            elif cls == "endpoint":
                self.blocks.append(f"`{text}`")
            elif cls in ("eyebrow", "reference-note"):
                return
            else:
                self.blocks.append(text)

    def handle_data(self, data):
        if self.in_main:
            self._text(data)

    def _text(self, text: str) -> None:
        if self.cell is not None:
            self.cell.append(text)
        else:
            self.buf.append(text)


def render_table(rows: list[list[str]]) -> str:
    if not rows:
        return ""
    head, body = rows[0], rows[1:]
    esc = lambda c: c.replace("|", "\\|")  # noqa: E731
    lines = ["| " + " | ".join(esc(c) for c in head) + " |", "|" + "---|" * len(head)]
    for r in body:
        cells = [esc(c) for c in r]
        if head[0] in ("Parameter", "Attribute"):
            cells[0] = f"`{r[0]}`"
        lines.append("| " + " | ".join(cells) + " |")
    return "\n".join(lines)


def statuses(page_html: str) -> list[str]:
    return re.findall(r'<span class="status">(\d{3})</span>', page_html)


def eyebrow(page_html: str) -> str:
    m = re.search(r'<p class="eyebrow">(.*?)</p>', page_html, re.S)
    return html.unescape(" ".join(m.group(1).split())) if m else ""


def convert(slug: str, page_html: str, crawled_at: str) -> str:
    parser = MainToMarkdown()
    parser.feed(page_html)
    blocks = parser.blocks
    # The page title is generic ("List teams"); prefix the provider so a search hit names it.
    blocks[0] = blocks[0].replace("# ", "# SMRT Stats API: ", 1)
    group = eyebrow(page_html)
    if group:
        blocks.insert(1, f"Group: {group}.")
    codes = statuses(page_html)
    if codes:
        blocks.append("## Response statuses\n\n" + ", ".join(f"`{c}`" for c in codes) + ".")
    front = "\n".join(
        [
            "---",
            "source_type: crawled",
            f"source_url: {BASE}/{slug}",
            "upstream_version: SMRT Stats Public API v1 (OpenAPI 1.0.0)",
            f"crawled_at: {crawled_at}",
            "---",
        ]
    )
    return front + "\n\n" + "\n\n".join(b for b in blocks if b) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="compare with docs/smrt-stats and exit 1 on a difference")
    ap.add_argument("--date", default=None, help="crawled_at date (default: keep the committed date, else today)")
    args = ap.parse_args()

    index_html = fetch(BASE)
    slugs = page_slugs(index_html)
    if not slugs:
        print("no reference pages found on the index page", file=sys.stderr)
        return 1
    changed: list[str] = []
    for slug in slugs:
        target = OUT / f"endpoint-{slug}.md"
        old = target.read_text() if target.exists() else None
        date = args.date
        if date is None and old:
            m = re.search(r"^crawled_at: (\S+)$", old, re.M)
            date = m.group(1) if m else None
        text = convert(slug, fetch(f"{BASE}/{slug}"), date or dt.date.today().isoformat())
        if text != old:
            changed.append(target.name)
            if not args.check:
                OUT.mkdir(parents=True, exist_ok=True)
                target.write_text(text)
    stale = sorted(p.name for p in OUT.glob("endpoint-*.md") if p.stem.removeprefix("endpoint-") not in slugs)
    for name in stale:
        changed.append(f"{name} (no longer on the site)")
    for name in changed:
        print(("differs: " if args.check else "wrote: ") + name)
    print(f"{len(slugs)} reference pages, {len(changed)} changed")
    return 1 if args.check and changed else 0


if __name__ == "__main__":
    sys.exit(main())
