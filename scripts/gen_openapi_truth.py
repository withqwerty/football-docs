#!/usr/bin/env python3
"""Extract documentation ground truth from an OpenAPI spec.

Sibling of gen_python_truth.py for providers documented from a vendor spec rather
than an installable package. Writes the *facts* a doc set can be checked against -
endpoint paths, parameter names, schema field names and enumerated values - to
data/provider-truth/<provider>.json.

Deriving truth this way means the repo does not need to keep the vendor's spec
file itself: fetch it to a scratch dir, derive, and commit only the derived facts.

Usage:
    python3 scripts/gen_openapi_truth.py specs/wyscout/v3-current.yml --provider wyscout
    python3 scripts/gen_openapi_truth.py specs/fmdb-pro/openapi.json --provider fmdb-pro
"""

from __future__ import annotations

import argparse
import datetime
import json
import re
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parent.parent
OUT_DIR = REPO / "data" / "provider-truth"

HTTP_METHODS = {"get", "put", "post", "delete", "options", "head", "patch", "trace"}


def load_spec(path: Path) -> dict[str, Any]:
    text = path.read_text(encoding="utf-8")
    if path.suffix in {".yml", ".yaml"}:
        try:
            import yaml
        except ImportError:  # pragma: no cover
            raise SystemExit("PyYAML needed for YAML specs: pip install pyyaml")
        return yaml.safe_load(text)
    return json.loads(text)


def short_schema_name(name: str) -> str:
    """A .NET schema id without its namespace.

    Swashbuckle can name schemas by full type name: Core.Common.Models.ThirdPartyService.V7.DrillKpiV7,
    and for a generic type ThirdPartyCloudService.Models.RawDataResponse`1[[Core.Common.Models.
    ThirdPartyService.V6.GpsDataV6, Core.Common, Version=0.0.0.0, ...]]. The short forms are
    DrillKpiV7 and GpsDataV6RawDataResponse, the ids STATSports used before November 2026.
    """
    generic = re.fullmatch(r"(?:[\w.]+\.)?(\w+)`\d+\[\[([\w.]+),.*\]\]", name)
    if generic:
        return generic.group(2).rsplit(".", 1)[-1] + generic.group(1)
    return name.rsplit(".", 1)[-1]


def with_short_schema_names(spec: dict[str, Any]) -> dict[str, Any]:
    """A copy of the spec with every schema id, and every $ref to one, in its short form."""
    schemas = spec.get("components", {}).get("schemas") or {}
    renames = {name: short_schema_name(name) for name in schemas}
    if len(set(renames.values())) != len(renames):
        raise SystemExit("two schemas share a short name; compare them by full name")
    prefix = "#/components/schemas/"
    text = json.dumps(spec)
    for old, new in renames.items():
        text = text.replace(json.dumps(prefix + old), json.dumps(prefix + new))
    copy = json.loads(text)
    copy["components"]["schemas"] = {renames[k]: v for k, v in copy["components"]["schemas"].items()}
    return copy


def with_titled_components(spec: dict[str, Any]) -> dict[str, Any]:
    """A copy of the spec with each titled inline object schema moved to components.schemas.

    Some publishers inline every schema into each operation and keep only its
    `title` (Catapult's reference pages do this). Each titled object (one with
    `properties`) becomes components.schemas[<title>] and the place it sat becomes
    a $ref to it. When one title is used for different objects, the variant used
    most often takes the name (ties: the one with more fields); the others stay
    inline. Examples are left as they are.
    """
    copy = json.loads(json.dumps(spec))
    variants: dict[str, dict[str, list[Any]]] = {}

    def key(node: dict[str, Any]) -> str:
        return json.dumps(node, sort_keys=True)

    def visit(node: Any, collect: bool) -> Any:
        if isinstance(node, list):
            return [visit(child, collect) for child in node]
        if not isinstance(node, dict):
            return node
        title = node.get("title")
        titled = isinstance(title, str) and isinstance(node.get("properties"), dict)
        if titled and not collect and title in chosen and key(node) == chosen[title][0]:
            return {"$ref": f"#/components/schemas/{title}"}
        if titled and collect:
            variants.setdefault(title, {}).setdefault(key(node), [node, 0])[1] += 1
        return {k: (v if k in {"example", "examples"} else visit(v, collect)) for k, v in node.items()}

    chosen: dict[str, tuple[str, Any]] = {}
    visit(copy.get("paths") or {}, collect=True)
    for title, seen in variants.items():
        best = max(seen.items(), key=lambda kv: (kv[1][1], len(kv[1][0]["properties"])))
        chosen[title] = (best[0], best[1][0])
    copy["paths"] = visit(copy.get("paths") or {}, collect=False)
    schemas = copy.setdefault("components", {}).setdefault("schemas", {})
    for title, (_, node) in chosen.items():
        if title in schemas:
            raise SystemExit(f"components.schemas already has {title}")
        # The chosen schema's own titled fields become $refs too; the schema itself stays.
        schemas[title] = {k: (v if k in {"example", "examples"} else visit(v, False)) for k, v in node.items()}
    return copy


def walk_schemas(node: Any, fields: set[str], enums: dict[str, list[str]], name: str = "") -> None:
    """Collect property names and enum members from anywhere in the schema tree."""
    if isinstance(node, dict):
        props = node.get("properties")
        if isinstance(props, dict):
            for prop_name, prop in props.items():
                fields.add(str(prop_name))
                walk_schemas(prop, fields, enums, str(prop_name))

        values = node.get("enum")
        if isinstance(values, list) and values:
            if all(isinstance(v, str) for v in values):
                key = name or "anonymous"
                enums.setdefault(key, sorted({str(v) for v in values}))

        for key, child in node.items():
            if key not in {"properties", "enum"}:
                walk_schemas(child, fields, enums, key if key not in {"items"} else name)
    elif isinstance(node, list):
        for child in node:
            walk_schemas(child, fields, enums, name)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("spec", type=Path, nargs="+", help="one or more spec files to merge")
    ap.add_argument("--provider", required=True)
    ap.add_argument(
        "--short-schema-names",
        action="store_true",
        help="record .NET full-name schema ids without their namespace (see short_schema_name)",
    )
    ap.add_argument(
        "--titled-components",
        action="store_true",
        help="treat titled inline object schemas as named schemas (see with_titled_components)",
    )
    args = ap.parse_args()

    paths: dict[str, list[str]] = {}
    parameters: set[str] = set()
    fields: set[str] = set()
    enums: dict[str, list[str]] = {}
    schemas: dict[str, Any] = {}
    infos: list[dict[str, str]] = []
    base_paths: set[str] = set()

    # A provider's docs can legitimately span several API versions (Wyscout
    # documents v2, v3 and v4), so merge every spec given rather than treating
    # one version's absence as a documentation error.
    for spec_path in args.spec:
        spec = load_spec(spec_path)
        if args.short_schema_names:
            spec = with_short_schema_names(spec)
        if args.titled_components:
            spec = with_titled_components(spec)
        info = spec.get("info") or {}
        infos.append({
            "spec": str(spec_path),
            "title": str(info.get("title", "")),
            "version": str(info.get("version", "unknown")),
        })
        # Docs cite the full callable URL, which includes the server base path
        # (e.g. /soccer/trial/v4). Record it so comparison can strip it.
        for server in spec.get("servers") or []:
            url = server.get("url") if isinstance(server, dict) else None
            if isinstance(url, str):
                path_part = re.sub(r"^https?://[^/]+", "", url).rstrip("/")
                if path_part:
                    base_paths.add(path_part)
        if spec.get("basePath"):
            base_paths.add(str(spec["basePath"]).rstrip("/"))
        _collect(spec, paths, parameters, fields, enums, schemas)

    truth = {
        "provider": args.provider,
        "kind": "openapi",
        "source": {
            "specs": infos,
            "generated_at": datetime.date.today().isoformat(),
        },
        "basePaths": sorted(base_paths),
        "paths": {k: paths[k] for k in sorted(paths)},
        "parameters": sorted(parameters),
        "schemas": sorted(str(s) for s in schemas),
        "fields": sorted(fields),
        "enums": {k: v for k, v in sorted(enums.items())},
    }

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / f"{args.provider}.openapi.json"
    out_path.write_text(json.dumps(truth, indent=2) + "\n", encoding="utf-8", newline="\n")

    print(
        f"{args.provider}: {len(args.spec)} spec(s) -> {out_path.name} "
        f"({len(paths)} paths, {len(parameters)} params, {len(schemas)} schemas, "
        f"{len(fields)} fields, {len(enums)} enums)"
    )


def _collect(spec, paths, parameters, fields, enums, schemas) -> None:
    for path, item in (spec.get("paths") or {}).items():
        if not isinstance(item, dict):
            continue
        methods = {m.upper() for m in item if m.lower() in HTTP_METHODS}
        # Union across versions: the same path can expose different methods in
        # different API versions, and the docs cover all of them.
        paths[str(path)] = sorted(set(paths.get(str(path), [])) | methods)
        for method, op in item.items():
            if method.lower() not in HTTP_METHODS and method != "parameters":
                continue
            params = op.get("parameters") if isinstance(op, dict) else op
            if isinstance(params, list):
                for p in params:
                    if isinstance(p, dict) and isinstance(p.get("name"), str):
                        parameters.add(p["name"])

    for p in (spec.get("components", {}).get("parameters") or {}).values():
        if isinstance(p, dict) and isinstance(p.get("name"), str):
            parameters.add(p["name"])

    found = spec.get("components", {}).get("schemas") or spec.get("definitions") or {}
    for schema_name, schema in found.items():
        schemas[str(schema_name)] = True
        walk_schemas(schema, fields, enums, str(schema_name))


if __name__ == "__main__":
    main()
