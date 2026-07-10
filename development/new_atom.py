#!/usr/bin/env python3
"""new_atom.py — scaffold an atom folder from development/templates/ using its atoms.yaml row.
Substitutes known tokens; leaves content {{...}} for the author to fill.
Dev-only tool: not part of the production course, kept for authoring future atoms.

Usage:
  python development/new_atom.py 1.1.a            # scaffold one atom
  python development/new_atom.py --topic 1.1      # scaffold all atoms in a topic
  python development/new_atom.py --all-unit 1     # scaffold all atoms in a unit
  python development/new_atom.py 1.1.a --force    # overwrite existing files
"""
import argparse
import shutil
import pathlib

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[1]
TPL = ROOT / "development" / "templates"
ATOMS = ROOT / "curriculum" / "atoms.yaml"


def tokens(a):
    return {
        "{{ATOM_ID}}": a["id"],
        "{{ATOM_TITLE}}": a["bullet"],
        "{{PROBLEM_TITLE}}": a["bullet"],
        "{{UNIT}}": str(a["unit"]),
        "{{TOPIC}}": a["topic"],
        "{{LO_CODES}}": ", ".join(a["lo"]),
        "{{SKILLS}}": ", ".join(a["skills"]),
        "{{PORT}}": str(a.get("port", "")),
    }


def write(dst: pathlib.Path, text: str, sub: dict, force: bool):
    if dst.exists() and not force:
        print(f"  skip (exists): {dst.relative_to(ROOT)}")
        return
    for k, v in sub.items():
        text = text.replace(k, v)
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(text, encoding="utf-8")
    print(f"  wrote: {dst.relative_to(ROOT)}")


def scaffold(a, force):
    d = ROOT / "content" / f"unit-{a['unit']}" / a["topic_slug"] / a["slug"]
    sub = tokens(a)
    print(f"atom {a['id']} -> {d.relative_to(ROOT)}")
    for name in ["atom.md", "sim.html", "quiz.yaml", "activity.md"]:
        write(d / name, (TPL / "atom" / name).read_text(encoding="utf-8"), sub, force)
    for name in ["prompt.md", "starter.py", "tests.py", "solution.py", "blackbox.yaml", "interface.md"]:
        write(d / "problem" / name, (TPL / "problem" / name).read_text(encoding="utf-8"), sub, force)
    if a.get("lab"):
        for name in ["docker-compose.yml", "README.md", "solution.md"]:
            write(d / "lab" / name, (TPL / "lab" / name).read_text(encoding="utf-8"), sub, force)
        (d / "lab" / "app").mkdir(parents=True, exist_ok=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("id", nargs="?")
    ap.add_argument("--topic")
    ap.add_argument("--all-unit", type=int)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    atoms = yaml.safe_load(ATOMS.read_text(encoding="utf-8"))["atoms"]
    if args.id:
        sel = [a for a in atoms if a["id"] == args.id]
    elif args.topic:
        sel = [a for a in atoms if a["topic"].startswith(args.topic)]
    elif args.all_unit:
        sel = [a for a in atoms if a["unit"] == args.all_unit]
    else:
        ap.error("provide an atom id, --topic, or --all-unit")
    if not sel:
        ap.error("no matching atoms")
    for a in sel:
        scaffold(a, args.force)


if __name__ == "__main__":
    main()
