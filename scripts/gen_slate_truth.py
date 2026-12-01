#!/usr/bin/env python3
"""
Derive a provider's API surface from a public Slate (widdershins) documentation page.

Some vendors render their OpenAPI document into a Slate HTML page and publish only
the page, not the spec file. Polar's TeamPro API is the first of these: the page at
https://www.polar.com/teampro-api/ is widdershins output (its "Code samples" tabs,
"Response Schema" tables with », and the "tocS" schema anchors), but no openapi.json
or yaml is served next to it.

This script reads the page and writes data/provider-truth/<provider>.openapi.json in
the same shape as scripts/gen_openapi_truth.py, so the existing endpoint and field
checks apply unchanged:

  - paths: every `<p><code>METHOD /path</code></p>` operation line
  - parameters: first column of every "Parameter | In | Type ..." table, plus the
    names of the token endpoint's POST data table
  - schemas: every `<h2 id="tocS...">` heading in the Schemas section
  - fields: first column of every "Name | Type ..." table, with the » depth markers
    removed
  - enums: every "Property | Value" or "Parameter | Value" table, merged per name

Only names and enum members are kept. The page's example responses are not read.

Usage:
  python3 scripts/gen_slate_truth.py https://www.polar.com/teampro-api/ --provider polar-team-pro
  python3 scripts/gen_slate_truth.py page.html --provider polar-team-pro   # a saved copy
"""

from __future__ import annotations

import argparse
import datetime
import html.parser
import json
import re
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT_DIR = REPO / "data" / "provider-truth"
HEADERS = {"User-Agent": "football-docs-truth/1.0 (+https://github.com/withqwerty/football-docs)"}
OPERATION_RE = re.compile(r"^(GET|POST|PUT|PATCH|DELETE)\s+(/\S*)$")


class SlatePage(html.parser.HTMLParser):
    """Collects headings, operation lines and tables in document order."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.events: list[tuple] = []
        self._heading: tuple[str, str] | None = None
        self._text: list[str] = []
        self._in_p = False
        self._in_code = False
        self._code: list[str] = []
        self._table: list[list[str]] | None = None
        self._cell: list[str] | None = None
        self._pre = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in ("h1", "h2", "h3", "h4"):
            self._heading = (tag, attrs.get("id") or "")
            self._text = []
        elif tag == "pre":
            self._pre += 1
        elif tag == "p":
            self._in_p = True
        elif tag == "code" and self._in_p and not self._pre:
            self._in_code = True
            self._code = []
        elif tag == "table":
            self._table = []
        elif tag == "tr" and self._table is not None:
            self._table.append([])
        elif tag in ("td", "th") and self._table is not None:
            self._cell = []

    def handle_endtag(self, tag):
        if tag in ("h1", "h2", "h3", "h4") and self._heading:
            self.events.append(("heading", self._heading[0], self._heading[1], " ".join("".join(self._text).split())))
            self._heading = None
        elif tag == "pre":
            self._pre -= 1
        elif tag == "p":
            self._in_p = False
        elif tag == "code" and self._in_code:
            self._in_code = False
            text = " ".join("".join(self._code).split())
            if OPERATION_RE.match(text):
                self.events.append(("operation", text))
        elif tag in ("td", "th") and self._cell is not None and self._table:
            self._table[-1].append(" ".join("".join(self._cell).split()))
            self._cell = None
        elif tag == "table" and self._table is not None:
            self.events.append(("table", [row for row in self._table if row]))
            self._table = None

    def handle_data(self, data):
        if self._heading is not None:
            self._text.append(data)
        if self._in_code:
            self._code.append(data)
        if self._cell is not None:
            self._cell.append(data)


def read_page(source: str) -> tuple[str, str]:
    """(html, url-or-path) from a URL or a saved file."""
    if re.match(r"^https?://", source):
        request = urllib.request.Request(source, headers=HEADERS)
        with urllib.request.urlopen(request, timeout=60) as response:
            return response.read().decode("utf-8", errors="replace"), source
    return Path(source).read_text(encoding="utf-8"), source


def derive(page_html: str) -> dict:
    parser = SlatePage()
    parser.feed(page_html)

    title = ""
    paths: dict[str, set[str]] = {}
    parameters: set[str] = set()
    fields: set[str] = set()
    schemas: set[str] = set()
    enums: dict[str, set[str]] = {}

    for event in parser.events:
        if event[0] == "heading":
            _, level, anchor, text = event
            if level == "h1" and not title:
                title = text
            if level == "h2" and anchor.startswith("tocS"):
                schemas.add(text)
        elif event[0] == "operation":
            method, path = OPERATION_RE.match(event[1]).groups()
            paths.setdefault(path, set()).add(method)
        elif event[0] == "table":
            rows = event[1]
            if not rows:
                continue
            header, body = rows[0], rows[1:]
            first = header[0] if header else ""
            if len(header) >= 2 and header[1] == "Value" and first in ("Property", "Parameter"):
                for row in body:
                    if len(row) >= 2 and row[0] and row[1]:
                        enums.setdefault(row[0], set()).add(row[1])
                continue
            names = {row[0].lstrip("» ").strip() for row in body if row and row[0].lstrip("» ").strip()}
            if first == "Parameter":
                parameters |= names
            elif first == "Name" and "Type" in header:
                fields |= names
            elif first == "Name" and "Required" in header:
                # The token endpoint's "Request POST data" table: form parameters.
                parameters |= names

    version = re.search(r"\bv(\d+(?:\.\d+)+)\b", title)
    return {
        "title": re.sub(r"\s+v\d+(?:\.\d+)+$", "", title),
        "version": version.group(1) if version else "unknown",
        "paths": {k: sorted(v) for k, v in sorted(paths.items())},
        "parameters": sorted(parameters),
        "schemas": sorted(schemas),
        "fields": sorted(fields),
        "enums": {k: sorted(v) for k, v in sorted(enums.items())},
    }


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("page", help="the Slate page URL, or a saved copy of it")
    ap.add_argument("--provider", required=True)
    ap.add_argument("--url", help="the public URL to record when PAGE is a saved copy")
    args = ap.parse_args()

    page_html, source = read_page(args.page)
    facts = derive(page_html)
    if not facts["paths"] or not facts["schemas"]:
        raise SystemExit("no operations or schemas found: the page layout changed, check it by hand")

    truth = {
        "provider": args.provider,
        "kind": "openapi-slate-page",
        "source": {
            "specs": [{"spec": args.url or source, "title": facts["title"], "version": facts["version"]}],
            "note": "Derived from the rendered documentation page; the vendor publishes no spec file.",
            "generated_at": datetime.date.today().isoformat(),
        },
        "basePaths": [],
        "paths": facts["paths"],
        "parameters": facts["parameters"],
        "schemas": facts["schemas"],
        "fields": facts["fields"],
        "enums": facts["enums"],
    }

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / f"{args.provider}.openapi.json"
    out_path.write_text(json.dumps(truth, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(
        f"{args.provider}: {out_path.name} ({len(truth['paths'])} paths, {len(truth['parameters'])} params, "
        f"{len(truth['schemas'])} schemas, {len(truth['fields'])} fields, {len(truth['enums'])} enums)"
    )


if __name__ == "__main__":
    main()
