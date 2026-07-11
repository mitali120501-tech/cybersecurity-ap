#!/usr/bin/env python3
"""stage_site.py — assemble a Jekyll source tree (build/site_src) for GitHub Pages.

Copies content/, portal/, assets/, and the top-level docs into a staging directory,
adds minimal Jekyll front matter to markdown files that lack it (so Jekyll actually
converts them to .html), and rewrites the portal's links from .md to the .html pages
Jekyll will produce. The original repo files (used by the offline/VM course) are left
untouched — this only touches the copies under build/site_src.
"""
import re
import shutil
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
STAGE = ROOT / "build" / "site_src"

COPY_TREES = ["content", "portal", "assets"]
COPY_DOCS = ["README.md", "CONTENTS.md", "SCHEMA.md", "THEME.md"]
PAGES_SRC = ROOT / "pages"


def title_from_md(text: str, fallback: str) -> str:
    m = re.search(r"^#\s+(.+)$", text, re.MULTILINE)
    return m.group(1).strip().replace('"', "'") if m else fallback


def ensure_front_matter(path: pathlib.Path):
    text = path.read_text(encoding="utf-8", errors="ignore")
    if text.startswith("---\n"):
        return
    title = title_from_md(text, path.stem)
    front = f'---\ntitle: "{title}"\n---\n\n'
    path.write_text(front + text, encoding="utf-8")


def main():
    if STAGE.exists():
        shutil.rmtree(STAGE)
    STAGE.mkdir(parents=True)

    # Jekyll config + layouts + homepage
    for item in PAGES_SRC.iterdir():
        dest = STAGE / item.name
        if item.is_dir():
            shutil.copytree(item, dest)
        else:
            shutil.copy2(item, dest)

    for name in COPY_TREES:
        shutil.copytree(ROOT / name, STAGE / name)

    for name in COPY_DOCS:
        src = ROOT / name
        if src.exists():
            shutil.copy2(src, STAGE / name)

    for md in STAGE.glob("**/*.md"):
        ensure_front_matter(md)

    portal_index = STAGE / "portal" / "index.html"
    text = portal_index.read_text(encoding="utf-8")
    text = text.replace("'atom.md\">", "'atom.html\">")
    text = text.replace("'problem/prompt.md\">", "'problem/prompt.html\">")
    portal_index.write_text(text, encoding="utf-8")

    print(f"Staged Jekyll source at {STAGE}")


if __name__ == "__main__":
    main()
