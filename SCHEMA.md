# SCHEMA — atom/topic/file structure (authoritative, for human editing)

This is the single contract for editing any piece of course content. If you change a file's
shape, update this doc in the same edit. `curriculum/atoms.yaml` is the only source of atom
*metadata*; this doc is the only source of file/directory *structure*.

## IDs and paths
```
<unit>.<topic>.<letter>              e.g. 1.2.c, 5.4.d
content/unit-<unit>/<topic-slug>/<atom-id-slug>/
```
- `topic-slug` and `atom-id-slug` are kebab-case and must match the `topic_slug` / `slug` fields
  for that atom's row in `curriculum/atoms.yaml`.
- Renaming a slug requires updating both the directory name and the matching `atoms.yaml` row —
  they must always agree, or `gen/build_index.py` will report the atom as missing.

## Per-atom directory contract
```
atom.md          lesson: LO, prose, key terms, misconceptions, sources, "try it"
sim.html         single-file offline interactive sim — no external fetch, no CDN
activity.md      in-class offline activity
quiz.yaml        canonical quiz items (mcq/short/code) — the only source of quiz content
problem/
  prompt.md        problem statement given to the student
  starter.<ext>    incomplete/failing scaffold
  solution.<ext>   reference solution — must pass tests.<ext> at 100%
  tests.<ext>      pytest (default) or equivalent test suite
  blackbox.yaml    swap contract for gen/assemble.py
  interface.md     function/CLI signature the student must implement
lab/             OPTIONAL — only for multi-service atoms
  docker-compose.yml, app/, README.md, solution.md
```
- Default language is Python 3 / pytest. Only deviate if the objective requires another runtime,
  and record that in `blackbox.yaml`.
- `starter.<ext>` must fail its own `tests.<ext>`; `solution.<ext>` must pass 100%. Both are
  enforced by `python gen/build_index.py --verify`.
- Optional lab ports are `81<unit><nn>` (e.g. `8102`), registered in the atom's `atoms.yaml` row.

## Editing rules
1. **Metadata lives only in `curriculum/atoms.yaml`.** Never duplicate `lo`, `skills`, `sources`,
   `lab`, `port` elsewhere — every other file reads from this row.
2. **Quiz content lives only in each atom's `quiz.yaml`.** Nothing else (Slides/Forms export,
   portal) redefines quiz items — they're generated from this file.
3. **No CDN/remote fetch in any shipped file.** Runtime assets come from `assets/theme/` or
   `vendor/` only.
4. **Theme is law** — see `THEME.md` for the Win95 / light-Linux / green-on-black terminal rules.
   No emoji, no icons, anywhere in shipped content.
5. **A change is "done" only when** `python gen/build_index.py --verify` reports the touched
   atom(s) fully green (lesson/sim/quiz/activity/problem/solution-pass all present and passing).

## Course-wide (non-atom) structure
```
curriculum/atoms.yaml   atom registry — the only metadata source of truth
content/unit-1..5/      the atoms themselves (per-atom contract above)
scenario/               stealth capstone — world/ (data), toolkit/ (tools), stages/ (campaign)
vm/                     self-hosted VM: Vagrantfile, provision/, packer/, course.config.yaml
gen/                    maintenance tooling — build_index, export, make_apps_script, mirror,
                        rewrite_links, assemble (NOT authoring tools; see development/ for those)
vendor/                 offline mirror manifest + payloads (MANIFEST.yaml, SOURCES.md)
assets/theme/           theme.css + highlight.js — the only styling source
portal/                 offline atom launcher (index.html + generated data.js)
submissions/            per-student blackbox swaps, wired via gen/assemble.py
development/            authoring-only material — not part of the shipped course:
                        new_atom.py (scaffolds atoms from templates/), templates/,
                        seed-sources/ (original raw syllabus/LO-matrix text), and the
                        build-process history (AGENTS.md, DAYWISE.md, HANDOFF.md)
```

## Scenario sub-schema (`scenario/`)
```
world/       deterministic synthetic data (employees, network, emails, auth_logs, etc.) +
             build_world.py that generates it — seeded, reproducible
toolkit/     mhsec — pure functions in tools.py, CLI front-end in mhsec.py, each function a
             blackbox (interface.md + blackbox.yaml)
stages/      stages.json — the campaign: n, title, skill, unlock_after, objective,
             win_condition, tool, expected_*
tests/       test_scenario.py — proves every stage is solvable against the world data
```
Adding a stage: add world data + a pure function in `tools.py` + a CLI verb in `mhsec.py` + a
stage entry in `stages.json` + a test in `test_scenario.py` that proves the win condition.
