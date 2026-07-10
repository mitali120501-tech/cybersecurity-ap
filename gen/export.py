#!/usr/bin/env python3
"""export.py — walk atoms + per-atom quiz.yaml and emit:
  build/slides.json   one deck per topic (a "class")
  build/forms.json    one graded quiz form per topic
  portal/data.js      window.ATOMS for the offline portal (no fetch needed on file://)

These feed gen/make_apps_script.py (Slides/Forms) and portal/index.html.
"""
import json
import pathlib

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[1]
ATOMS = ROOT / "curriculum" / "atoms.yaml"
BUILD = ROOT / "build"


def atom_dir(a):
    return ROOT / "content" / f"unit-{a['unit']}" / a["topic_slug"] / a["slug"]


def load_quiz(a):
    p = atom_dir(a) / "quiz.yaml"
    if not p.exists() or "{{" in p.read_text(encoding="utf-8", errors="ignore"):
        return None
    try:
        return yaml.safe_load(p.read_text(encoding="utf-8"))
    except yaml.YAMLError:
        return None


def main():
    data = yaml.safe_load(ATOMS.read_text(encoding="utf-8"))
    atoms = data["atoms"]
    BUILD.mkdir(exist_ok=True)

    # group by topic (a "class")
    topics = {}
    for a in atoms:
        topics.setdefault(a["topic"], {"unit": a["unit"], "topic_slug": a["topic_slug"], "atoms": []})
        topics[a["topic"]]["atoms"].append(a)

    slides, forms, portal = [], [], []
    for topic, t in topics.items():
        deck = {"topic": topic, "unit": t["unit"], "slides": [
            {"title": topic, "subtitle": f"AP Cybersecurity - Unit {t['unit']}", "bullets": []}
        ]}
        form = {"topic": topic, "unit": t["unit"], "title": f"{topic} - Quiz", "questions": []}
        for a in t["atoms"]:
            deck["slides"].append({
                "title": f"{a['id']} - {a['bullet']}",
                "subtitle": "LO " + ", ".join(a["lo"]) + "  |  " + ", ".join(a["skills"]),
                "bullets": [
                    f"Learning objective: {a['bullet']}",
                    f"Try the simulation (sim.html) and the coding problem.",
                    f"Sources: {a['sources'].get('deep','')} / {a['sources'].get('reference','')}",
                ],
            })
            q = load_quiz(a)
            if q:
                for it in q.get("items", []):
                    if it.get("type") == "code":
                        continue
                    form["questions"].append({
                        "atom": a["id"], "type": it["type"], "prompt": it["prompt"],
                        "options": it.get("options", []),
                        "answer": it.get("answer"), "accept": it.get("accept", []),
                        "points": it.get("points", 1), "explain": it.get("explain", ""),
                    })
            portal.append({
                "id": a["id"], "unit": a["unit"], "topic": topic, "bullet": a["bullet"],
                "lo": a["lo"], "skills": a["skills"], "lab": bool(a.get("lab")),
                "port": a.get("port"),
                "path": str(atom_dir(a).relative_to(ROOT)).replace("\\", "/"),
            })
        slides.append(deck)
        forms.append(form)

    (BUILD / "slides.json").write_text(json.dumps(slides, indent=2), encoding="utf-8")
    (BUILD / "forms.json").write_text(json.dumps(forms, indent=2), encoding="utf-8")
    (ROOT / "portal").mkdir(exist_ok=True)
    (ROOT / "portal" / "data.js").write_text(
        "window.ATOMS = " + json.dumps(portal, indent=2) + ";\n", encoding="utf-8")

    print(f"Wrote build/slides.json ({len(slides)} decks), build/forms.json "
          f"({sum(len(f['questions']) for f in forms)} questions), portal/data.js ({len(portal)} atoms).")


if __name__ == "__main__":
    main()
