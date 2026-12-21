"""Verify the two installation paths in the README without touching a user profile."""

import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_text("utf-8"))


class PluginTests(unittest.TestCase):
    def test_product_and_version(self):
        portable = read("plugin.json")
        claude = read(".claude-plugin/plugin.json")
        for key in ("name", "version", "description", "author", "license"):
            self.assertEqual(portable[key], claude[key], key)
        for field in ("repository", "homepage"):
            self.assertEqual(portable.get(field), claude.get(field), field)
        self.assertEqual(portable["name"], "boring-video")
        display = portable["extensions"]["com.openai"]["interface"]
        self.assertEqual(claude["displayName"], "boring-video")
        self.assertEqual(display["displayName"], claude["displayName"])
        self.assertEqual(display["brandColor"], "#FF4826")
        self.assertEqual(read(".agents/plugins/marketplace.json")["interface"]["displayName"], "boring-video")
        for src in (display["composerIcon"], display["logo"], claude["icon"]):
            self.assertTrue(src.startswith("./"))
            path = (ROOT / src).resolve()
            self.assertTrue(path.is_relative_to(ROOT))
            self.assertEqual(path.read_bytes()[:8], b"\x89PNG\r\n\x1a\n")

    def test_creator(self):
        creator = "Rokas Rudzianskas"
        product = read("plugin.json")
        self.assertEqual(product["author"], {"name": creator})
        self.assertEqual(product["extensions"]["com.openai"]["interface"]["developerName"], creator)
        self.assertEqual(read(".claude-plugin/marketplace.json")["owner"]["name"], creator)
        self.assertEqual(read("skills/boring-video/kit/package.json")["author"], creator)
        for skill in ("boring-video", "boring-video-studio"):
            header = (ROOT / "skills" / skill / "SKILL.md").read_text("utf-8").split("---")[1]
            self.assertIn(f'  author: "{creator}"', header.splitlines())

    def test_markets_resolve_the_same_checkout(self):
        codex = read(".agents/plugins/marketplace.json")
        claude = read(".claude-plugin/marketplace.json")
        name = read("plugin.json")["name"]
        docs = (ROOT / "README.md").read_text("utf-8")
        for market in (codex, claude):
            self.assertEqual(market["name"], "boring-video")
            self.assertIn(f"{name}@{market['name']}", docs)
            entries = [p for p in market["plugins"] if p["name"] == name]
            self.assertEqual(len(entries), 1)
            self.assertNotIn("version", entries[0])
            src = entries[0]["source"]
            if market is codex:
                self.assertEqual(src["source"], "local")
                self.assertEqual(entries[0]["policy"]["installation"], "AVAILABLE")
                src = src["path"]
            self.assertEqual(src, "./")
            for skill in ("boring-video", "boring-video-studio"):
                guide = (ROOT / src / "skills" / skill / "SKILL.md").read_text("utf-8")
                self.assertIn("name: " + skill, guide.splitlines())


if __name__ == "__main__":
    unittest.main()
