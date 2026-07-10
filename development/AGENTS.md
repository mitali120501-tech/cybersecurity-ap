# AGENTS.md — cold-start guide (read this first, every time)

This repository is built to be worked on by **independent agents starting with zero chat
context**. Everything you need is on disk. Do not assume prior conversation. When assigned a
lane, read this file, then `THEME.md`, then your lane's rows in `curriculum/atoms.yaml`, then the
matching `templates/`, and begin.

## What this is
A fully self-contained, offline AP Cybersecurity course. The curriculum is *atomized* to the
subtopic-bullet level. Each atom ships: a lesson, a single-file interactive `sim.html`, an
auto-graded coding `problem/`, a `quiz.yaml`, an `activity.md`, and (optionally) a Dockerized
`lab/`. There is a course-wide stealth scenario (`scenario/`), a self-hosted VM (`vm/`), an
offline mirror (`vendor/`), and a collaborative "blackbox" system (`submissions/`, `gen/assemble.py`).

Full design: `C:\Users\billi\.claude\plans\enhance-this-blueprint-for-synchronous-cray.md`.
Day-by-day deliverables + lane assignments: `DAYWISE.md` (this is the task board).

## Golden rules (do not violate)
1. **Offline-only at runtime.** No CDN, no `fetch` to the internet, no remote fonts/CSS/JS in any
   shipped artifact. Local copies live in `vendor/`. (`gen/mirror.py --verify` enforces this.)
2. **Theme is law.** Follow `THEME.md`. No emoji, no icons. Win95 + light-Linux + green-on-black
   terminal. Use `assets/theme/theme.css`; inline its tokens for single-file `sim.html`.
3. **Every coded artifact has a verified solution.** No `problem/` or blackbox is "done" until its
   `solution` passes 100% of its `tests`. `gen/build_index.py` fails the build otherwise.
4. **One source of truth.** Atom metadata lives only in `curriculum/atoms.yaml`. Quiz items live
   only in each atom's `quiz.yaml`. Do not duplicate.
5. **Stay in your lane.** Each lane owns a disjoint subtree (a topic folder or a component dir) to
   avoid merge conflicts. Do not edit another lane's files. Shared files (atoms.yaml, templates,
   theme) are edited only by the Tooling/Foundation lane.
6. **Determinism.** Sims/scenario use seeded synthetic data; no randomness that breaks the
   solution path. No real PII, no real targets — everything fictional.

## How to start cold (checklist)
1. `cat AGENTS.md THEME.md DAYWISE.md` and read your assigned lane.
2. Read your atoms in `curriculum/atoms.yaml`.
3. Copy from `templates/` — never hand-roll structure. `python gen/new_atom.py <id>` scaffolds an atom.
4. Build the artifacts for your lane to the acceptance criteria in DAYWISE.md.
5. Run `python gen/build_index.py` — your atoms must turn green. Fix until they do.
6. Leave a one-line status in `DAYWISE.md` under your lane (check the box). Nothing else.

## Atom anatomy (per subtopic bullet)
```
content/unit-1/<topic-slug>/<atom-id-slug>/
  atom.md        lesson (LO, ~600-900 word prose, key terms, misconceptions, sources, "try it")
  sim.html       single-file offline interactive sim (themed, fake-network engine, score panel)
  activity.md    in-class activity (offline)
  quiz.yaml      canonical quiz items (MCQ/short/code) -> feeds Forms + local self-check
  problem/
    prompt.md  starter.<ext>  tests.<ext>  solution.<ext>  blackbox.yaml  interface.md
  lab/           OPTIONAL (only multi-service atoms): docker-compose.yml, app/, README.md, solution.md
```

## Definition of done (per atom)
- `atom.md` complete, cites only local/`vendor/` sources or rebuilt-equivalent.
- `sim.html` runs by double-click, offline, themed, no emoji/icons, self-scoring.
- `problem/` has green `solution` vs `tests`; `starter` fails; `blackbox.yaml` + `interface.md` present.
- `quiz.yaml` valid; answers consistent with the lesson.
- `python gen/build_index.py` shows the atom fully green.

## Conventions
- IDs: `<unit>.<topic>.<letter>` e.g. `1.2.c`. Slugs: kebab-case (`1.2.c-mfa-implementation`).
- Default coding language: **Python 3** (tests = `pytest`). Use another runtime only if the
  objective demands it, and note it in `blackbox.yaml`.
- Ports for optional labs: `81<unit><nn>` (e.g. 8101). Registered in `atoms.yaml`.
- Keep chats clean: do your lane, write results to disk, report a 3-line summary. Don't narrate.
