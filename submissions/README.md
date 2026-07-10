# submissions/ — collaborative student blackbox implementations

Students submit an implementation of any **blackbox** here; a teacher can wire any of them into a
class build with `gen/assemble.py`. Each implementation must satisfy the blackbox's
`interface.md` and pass its `tests.py` unchanged.

## Layout
```
submissions/<blackbox-id>/<student>/solution.py
# e.g.
submissions/1.1.a-tactic-detector/alice/solution.py
submissions/1.1.a-tactic-detector/bob/solution.py
```
(Or use one git branch per student instead of folders — the wiring map just needs a path.)

## Workflow
```
# list blackbox ids
python gen/assemble.py --list

# verify one student's code against the contract
python gen/assemble.py --swap 1.1.a-tactic-detector submissions/1.1.a-tactic-detector/alice/solution.py

# teacher assembles a whole class build from vm/course.config.yaml: blackbox_wiring
python gen/assemble.py --from-config vm/course.config.yaml
```
A candidate is accepted only if it passes 100% of the contract tests, so a class build is always
green. This enables peer review, comparison, and "best-of" composite builds.

> This folder's contents are gitignored on `main` (wired in on demand); keep this README.
