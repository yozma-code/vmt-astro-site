#!/usr/bin/env python3
"""render_spec_table.py 的单元测试（标准库 unittest，无需 pytest）。

运行：python3 scripts/test_render_spec_table.py
"""

from __future__ import annotations

import importlib.util
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).with_name("render_spec_table.py")
spec = importlib.util.spec_from_file_location("render_spec_table", SCRIPT)
mod = importlib.util.module_from_spec(spec)
assert spec.loader is not None
spec.loader.exec_module(mod)


VALID = """meta:
  brand: Bindvor CAD
  brand_short: Bindvor
  version: 1
  updated: 2026-12-02
  status: active
specs:
  - id: key_count
    label: Keys
    display: '12 keys'
    category: input
    verified: true
  - id: mcu
    label: MCU
    display: RP2040
    category: compute
    verified: true
"""


class RenderSpecTableTest(unittest.TestCase):
    def write(self, text: str) -> Path:
        p = Path(tempfile.mkdtemp()) / "spec.yaml"
        p.write_text(text, encoding="utf-8")
        return p

    def test_valid_renders_brand_and_specs(self):
        data = mod.load_facts(self.write(VALID))
        md = mod.render(data, "0" * 64)
        self.assertIn("# Bindvor CAD", md)
        self.assertIn("| Keys | 12 keys |", md)
        self.assertIn("| MCU | RP2040 |", md)
        self.assertNotIn("AXON", md)

    def test_unverified_spec_fails_closed(self):
        bad = VALID.replace("verified: true", "verified: false", 1)
        with self.assertRaises(SystemExit):
            mod.load_facts(self.write(bad))

    def test_wrong_brand_fails_closed(self):
        bad = VALID.replace("brand_short: Bindvor", "brand_short: Other")
        with self.assertRaises(SystemExit):
            mod.load_facts(self.write(bad))

    def test_inactive_fails_closed(self):
        bad = VALID.replace("status: active", "status: draft")
        with self.assertRaises(SystemExit):
            mod.load_facts(self.write(bad))

    def test_pipe_escaped_in_display(self):
        text = VALID.replace("display: '12 keys'", "display: '12 | keys'")
        data = mod.load_facts(self.write(text))
        md = mod.render(data, "0" * 64)
        self.assertIn("12 \\| keys", md)


if __name__ == "__main__":
    unittest.main()
