#!/usr/bin/env python3
"""make_apps_script.py — inline build/{slides,forms}.json into the .gs templates and write
ready-to-paste scripts to gen/out/. Paste each into script.google.com (or `clasp push`) and run
buildDecks() / buildForms() to create real Google Slides + Forms in your Drive.

Run `python gen/export.py` first.
"""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
BUILD = ROOT / "build"
OUT = ROOT / "gen" / "out"


def inline(template: pathlib.Path, marker: str, data) -> str:
    src = template.read_text(encoding="utf-8")
    return src.replace(marker, json.dumps(data, indent=2))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    slides = json.loads((BUILD / "slides.json").read_text(encoding="utf-8"))
    forms = json.loads((BUILD / "forms.json").read_text(encoding="utf-8"))

    # group by unit so each unit yields one pasteable file
    def by_unit(items):
        u = {}
        for it in items:
            u.setdefault(it["unit"], []).append(it)
        return u

    for unit, decks in by_unit(slides).items():
        out = inline(ROOT / "gen" / "slides.gs", "/*__SLIDES_DATA__*/ []", decks)
        (OUT / f"unit{unit}.slides.gs").write_text(out, encoding="utf-8")
        print(f"wrote gen/out/unit{unit}.slides.gs ({len(decks)} decks)")
    for unit, fs in by_unit(forms).items():
        out = inline(ROOT / "gen" / "forms.gs", "/*__FORMS_DATA__*/ []", fs)
        (OUT / f"unit{unit}.forms.gs").write_text(out, encoding="utf-8")
        print(f"wrote gen/out/unit{unit}.forms.gs ({len(fs)} forms)")
    print("Paste a file into script.google.com and run buildDecks()/buildForms().")


if __name__ == "__main__":
    main()
