#!/usr/bin/env python3
"""从 hardware_spec.yaml 渲染 Markdown 规格表，供独立站直接使用。

背景：
    产品规格只能有一个真相源。geo-audit 用同一份 YAML 做内容校验，
    本脚本用同一份 YAML 生成站点规格表，避免"独立站写 60%、Etsy 写 65%"。

用法：
    python3 scripts/render_spec_table.py \
        --facts ../app/user-server/config/facts/hardware_spec.yaml \
        --out content/globals/hardware-specs.md

    # 只打印到 stdout（预览）
    python3 scripts/render_spec_table.py --facts <path> --stdout

判据：
    - 只渲染 verified: true 的规格；未核实项直接拒绝渲染（fail-closed）
    - 品牌只输出 meta.brand（Bindvor CAD），不输出任何内部代号
    - 相同 category 的规格归为一组，顺序按 YAML 中的出现顺序
"""

from __future__ import annotations

import argparse
import hashlib
import sys
from collections import OrderedDict
from pathlib import Path

try:
    import yaml
except ImportError:
    print("缺少 PyYAML：请先执行 python3 -m pip install pyyaml", file=sys.stderr)
    raise SystemExit(2)


CATEGORY_LABELS = {
    "input": "Input",
    "lighting": "Lighting",
    "compute": "Compute",
    "display": "Display",
}


def load_facts(path: Path) -> dict:
    if not path.exists():
        raise SystemExit(f"事实源不存在：{path}")
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise SystemExit("事实源不是合法的 YAML mapping")
    meta = data.get("meta") or {}
    if meta.get("status") != "active":
        raise SystemExit("事实源 status 不是 active，拒绝渲染")
    if meta.get("brand_short") != "Bindvor":
        raise SystemExit("品牌口径异常：brand_short 不是 Bindvor，拒绝渲染")
    specs = data.get("specs") or []
    if not specs:
        raise SystemExit("事实源没有 specs，拒绝渲染")
    unverified = [s.get("id") for s in specs if not s.get("verified")]
    if unverified:
        raise SystemExit(f"存在未核实规格，拒绝渲染：{unverified}")
    return data


def render(data: dict, source_hash: str) -> str:
    meta = data["meta"]
    specs = data["specs"]
    groups: dict[str, list] = OrderedDict()
    for spec in specs:
        cat = spec.get("category", "other")
        groups.setdefault(cat, []).append(spec)

    lines: list[str] = []
    lines.append(f"# {meta['brand']} hardware specifications")
    lines.append("")
    lines.append(
        "<!-- 本表由 scripts/render_spec_table.py 从 hardware_spec.yaml 自动生成，"
        "请勿手工编辑。修改规格请改事实源后重新渲染。 -->"
    )
    lines.append("")

    for cat, items in groups.items():
        label = CATEGORY_LABELS.get(cat, cat.title())
        lines.append(f"## {label}")
        lines.append("")
        lines.append("| Specification | Value |")
        lines.append("|---|---|")
        for s in items:
            display = str(s.get("display", "")).replace("|", "\\|")
            label_text = str(s.get("label", s.get("id", ""))).replace("|", "\\|")
            lines.append(f"| {label_text} | {display} |")
        lines.append("")

    lines.append("---")
    lines.append("")
    lines.append(
        f"_Source: hardware_spec.yaml v{meta.get('version', '?')} "
        f"(sha256 {source_hash[:12]}) updated {meta.get('updated', 'unknown')}._"
    )
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    ap = argparse.ArgumentParser(description="Render hardware_spec.yaml to Markdown spec table")
    ap.add_argument(
        "--facts",
        default="../app/user-server/config/facts/hardware_spec.yaml",
        help="path to hardware_spec.yaml",
    )
    ap.add_argument("--out", help="write Markdown to this file")
    ap.add_argument("--stdout", action="store_true", help="print Markdown to stdout")
    args = ap.parse_args()

    facts_path = Path(args.facts).resolve()
    data = load_facts(facts_path)
    source_hash = hashlib.sha256(facts_path.read_bytes()).hexdigest()
    md = render(data, source_hash)

    if args.stdout or not args.out:
        sys.stdout.write(md)
    if args.out:
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        tmp = out_path.with_suffix(out_path.suffix + ".tmp")
        tmp.write_text(md, encoding="utf-8")
        tmp.replace(out_path)
        print(f"已渲染 → {out_path}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
