# HANDOFF — AP Cybersecurity course build (resume from here)

**Last updated:** 2026-07-10. **Repo:** `C:\Users\billi\OneDrive\Desktop\AP CYBER` (git — see
`git status` / `git log` for current commit state; substantial uncommitted content work exists
from this session and has NOT been committed yet — see "Immediate next step" below).

This file is written to survive a **cleared context / fresh chat**. Read it top to bottom before
doing anything else; it tells you exactly what is done, what is not, and what to run to verify
both.

## What this project is
A fully self-contained, **offline**, self-hosted AP Career Kickstart Cybersecurity course. The
curriculum is *atomized* to the subtopic-bullet grain. Every atom ships: a lesson (`atom.md`), a
single-file offline interactive sim (`sim.html`), an auto-graded coding problem with a **verified
solution** (`problem/`), a quiz (`quiz.yaml`), an activity (`activity.md`), and optionally a
Dockerized `lab/`. Plus a course-wide stealth scenario, a settable VM, an offline mirror, Apps
Script Slides/Forms generators, and a collaborative "blackbox" system.

There is also a sibling process doc, **`claude_biology.md`** (repo root), which distills this
entire build method into a reusable playbook for standing up an AP Biology course the same way —
read it if the next task is starting that course, not extending this one.

**Read these first (cold-start order):** `AGENTS.md` (rules), `THEME.md` (visual law),
`DAYWISE.md` (task board — now fully checked off for content authoring), `CONTENTS.md` (live
per-atom status table, regenerate it, don't trust a stale read), and the full original design at
`C:\Users\billi\.claude\plans\enhance-this-blueprint-for-synchronous-cray.md`.

## Hard rules (do not violate)
1. **Offline only at runtime** — no CDN/fetch/remote fonts in shipped artifacts. Mirror in `vendor/`.
2. **Theme is law** (`THEME.md`): Win95 + light-Linux toggle + green-on-black terminal. **NO emoji, NO icons.**
3. **Every coded artifact has a verified solution**: `solution` passes 100% of `tests`, `starter` fails.
4. **One source of truth**: atom metadata only in `curriculum/atoms.yaml`; quiz items only in each `quiz.yaml`.
5. **Stay in your lane** (disjoint subtrees) when parallelizing with agents. Default coding lang: Python 3 + pytest.

## Current status: ALL CONTENT DONE — 79/79 atoms complete & verified
Authoritative check (run this first in any new chat, always — don't trust this file's numbers,
trust this command):
```
cd "C:\Users\billi\OneDrive\Desktop\AP CYBER"
python gen/build_index.py --verify     # rebuilds CONTENTS.md, runs every solution vs tests
```
As of this handoff, that command reports: **`Indexed 79 atoms; 79 complete, 0 incomplete.`**

**Units 1-5 are all fully authored and verified**, across every column (lesson / sim / quiz /
activity / problem / solution-pass / overall = done for all 79 atoms):
- Unit 1 (19 atoms: 1.1-1.5) — done since 2026-06-24.
- Unit 2 (13 atoms: 2.1-2.4) — done this session.
- Unit 3 (19 atoms: 3.1-3.5) — done this session.
- Unit 4 (13 atoms: 4.1-4.4) — done this session.
- Unit 5 (15 atoms: 5.1-5.6) — done this session (last 12 atoms finished across two agent
  passes; one pass was interrupted mid-work by an API session-limit and cleanly resumed —
  no partial/broken atoms remain, verified green).

**Foundation/tooling status (unchanged, still true):** Day 0 foundation 100% complete —
`curriculum/syllabus.md` + `lo-source-matrix.md` converted, theme (`assets/theme/`), generators
(`gen/`: new_atom, build_index, export, make_apps_script, mirror, rewrite_links, assemble),
portal (`portal/`), Slides/Forms scripts (`gen/out/unit1.*.gs` — **Unit 1 only so far**), stealth
scenario (`scenario/` — Meridian world + mhsec toolkit + **stages 1-2 only**, 5 scenario tests
pass), self-hosted settable VM (`vm/` — Vagrant+Packer+Caddy+registry, **never actually run**),
offline mirror manifest (`vendor/MANIFEST.yaml`, `SOURCES.md`, **mirror.py never actually run —
still needs a network pass**), 2 Docker labs (1.2.a, 1.4.b — smoke-tested).

## IMMEDIATE NEXT STEP — commit the work
This session authored ~60 atoms' worth of content (Units 2-5) and it is **sitting uncommitted on
disk**. Before anything else:
```
cd "C:\Users\billi\OneDrive\Desktop\AP CYBER"
git status                              # review what's new/modified
python gen/build_index.py --verify      # confirm still 79/79 green right before committing
git add -A
git commit -m "Units 2-5 content authoring complete: 79/79 atoms done & verified"
```
Do this as one clean commit (or a few logical ones per unit) rather than leaving it uncommitted —
a cleared-context session cannot see uncommitted work as reliably as a commit.

## REMAINING WORK (everything below is genuinely unstarted or unfinished — do in this order)

### 1. Commit (see above) — do this first, always, before anything else touches the tree.

### 2. Run the offline mirror (makes the course survive upstream death)
```
python gen/mirror.py            # clones repos in vendor/MANIFEST.yaml, docker save images
python gen/mirror.py --verify   # asserts zero runtime network deps (currently FAILS until cloned)
python gen/rewrite_links.py --check   # should already pass; keep it green
```
Note: `mirror.py` needs network + git/docker the FIRST time only; after that the course is offline.
This has never been run — `vendor/MANIFEST.yaml` and `SOURCES.md` exist but nothing is cloned yet.

### 3. Extend Slides/Forms export to Units 2-5
`gen/export.py` + `gen/make_apps_script.py` only ever emitted `gen/out/unit1.slides.gs` /
`unit1.forms.gs`. Re-run (or extend the generator if it's Unit-1-hardcoded) to produce the
equivalent for Units 2-5, then paste into script.google.com and confirm real Slides + Forms are
created for all 5 units, not just Unit 1.

### 4. Extend the stealth scenario (Stages 3-7)
`scenario/stages/stages.json` only has stages 1-2 (recon + social-engineering entry, tied to
Unit 1). Now that all 79 atoms exist, extend `scenario/stages/stages.json` and
`scenario/toolkit/tools.py` to add stages that pull from Units 2-5 (physical security, network,
device, app/crypto). This was deliberately deferred until content existed to reference.

### 5. Build/verify the settable VM
`vm/Vagrantfile`, `vm/provision/`, `vm/packer/` exist but `vagrant up` has never actually been
run. Needs VirtualBox + Vagrant on the host — this is a user-run step, not something an agent can
verify headlessly. When ready: `cd vm && vagrant up`, confirm portal + every unit's sims/labs are
reachable from localhost with network disabled.

### 6. Optional: more Docker labs for Units 2-5
Only Unit 1 has Docker labs (1.2.a port 8102, 1.4.b port 8104). Check `curriculum/atoms.yaml` for
any Unit 2-5 atoms flagged `lab: true` that don't yet have a `lab/` directory — none were flagged
as of this session, but confirm before assuming this step is skippable.

### 7. Final integration / verification (the original "Day 10" checklist)
Run every verification step from the original plan with network disabled: portal opens offline &
themed; sims from every unit load with network disabled; Slides/Forms real in Drive (see #3); VM
boots and serves everything (see #5); mirror --verify is clean (see #2). Only after all of these
pass is the course actually "ships to a school, survives forever" complete — content-complete
(this handoff's headline result) is a distinct milestone from deployment-complete.

## How atom authoring was actually done this session (repeatable pattern)
Each remaining topic-group (e.g. "Topic 5.3-5.4") was handed to one fresh background agent with:
1. A pointer to read `AGENTS.md` + `THEME.md` + one already-finished golden-reference atom first.
2. The exact list of atom IDs it owned and current per-atom column state (from `build_index.py`),
   so it wouldn't redo already-done work.
3. Explicit instructions to run `gen/build_index.py --verify` **in the foreground and wait for
   it**, and to report the actual observed pass/fail output, not a promise to check later — early
   passes at this had agents claim done without confirming, which cost a round trip. Always ask
   for foreground-verified output in the prompt.
4. A hard boundary: only touch its assigned atom directories, never `curriculum/atoms.yaml`,
   `THEME.md`, `AGENTS.md`, or another lane's folder.
5. No git commits from agents — the lead/human commits once, after independently re-verifying.
For the next phase (mirror, VM, scenario stages, Slides/Forms) the same pattern applies: one
agent per disjoint concern, foreground-verified output required, lead commits.

## Quick orientation commands
```
python gen/build_index.py --verify     # status of every atom (START HERE, always)
python gen/assemble.py --list          # all blackboxes (swappable student-code points)
cd scenario && python -m pytest tests -q   # scenario solvable (5 tests, stages 1-2 only)
cd scenario && python -m toolkit.mhsec phish   # see the toolkit work on Meridian
git log --oneline                      # check actual commit state — don't trust this file's date
git status                             # check for the uncommitted Units 2-5 work (see step 1)
```
