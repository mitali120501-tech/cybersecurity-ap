# Coding problem — {{ATOM_ID}}: {{PROBLEM_TITLE}}

**Skill:** {{SKILLS}} · **Maps to:** {{LO_CODES}} · **Language:** Python 3 (pytest)

## Problem
{{Clear problem statement. Frame it as a cyber task: parse a log, score indicators, implement a
verify function, detect an anomaly, etc. Pure-functional and deterministic — no network.}}

## Function contract
Implement `{{function_signature}}` in `starter.py` (see `interface.md` / `blackbox.yaml`).

## Input
{{describe input shape, with a concrete example}}

## Output
{{describe output shape, with a concrete example}}

## Examples
```
{{input}}  ->  {{output}}
{{input}}  ->  {{output}}
```

## Constraints
- Deterministic, offline, standard library only (unless `blackbox.yaml` allows a vendored dep).
- Must pass all cases in `tests.py` (visible + hidden).

## How to run
```
cd problem && python -m pytest tests.py -q
```
