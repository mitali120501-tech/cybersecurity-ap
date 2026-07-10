# AP Cybersecurity — self-contained, atomized course

A fully offline, self-hosted AP Career Kickstart Cybersecurity course. The curriculum is
*atomized* to the subtopic-bullet level; every atom ships a lesson, an interactive offline
simulation, an auto-graded coding problem (with a verified solution), a quiz, and an activity.
A course-wide stealth scenario, a self-hosted VM, an offline resource mirror, and a
collaborative "blackbox" system tie it together.

## Start here
- **Editing schema (how any atom/topic/file is structured):** `SCHEMA.md`.
- **Visual law (theme rules for sims/portal):** `THEME.md`.
- **What exists:** `CONTENTS.md` (generated atom index + status).
- **Authoring a brand-new atom, or the original build history/playbook:** `development/`.

## Layout
```
curriculum/atoms.yaml   single source of truth (the atomization)
content/unit-1..5/      atoms: atom.md, sim.html, problem/, quiz.yaml, activity.md, (lab/)
scenario/              stealth capstone: Meridian Health world + toolkit + stages
vm/                    self-hosted, settable master VM (Vagrant/Packer, Caddy mirror)
gen/                   maintenance tooling: build_index, export, make_apps_script, mirror, assemble
vendor/                offline mirror of all external repos/images/sites (survives upstream death)
assets/theme/          shared theme (Win95 + light Linux + green-on-black terminal)
portal/                offline atom launcher served by the VM
submissions/           collaborative student blackbox implementations
development/           authoring-only: new_atom.py, templates/, seed sources, build history
```

## Common commands
```
python gen/build_index.py --verify      # index + run each problem's solution vs tests
python gen/export.py                     # atoms -> build/slides.json, build/forms.json
python gen/make_apps_script.py           # -> gen/out/*.gs (paste into script.google.com)
python gen/mirror.py --verify            # mirror externals + assert zero runtime network deps
cd vm && vagrant up                      # boot the self-hosted course VM
```
To scaffold a brand-new atom from templates, see `development/new_atom.py`.

## Principles (enforced)
1. Offline-only at runtime — no internet dependency once mirrored.
2. Theme is law — Win95 / light-Linux / green-on-black terminal; no emoji, no icons (`THEME.md`).
3. Every coded artifact has a verified solution.
4. Atoms are swappable blackboxes — teachers can wire in any student's code (`gen/assemble.py`).
