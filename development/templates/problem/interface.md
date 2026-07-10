# Interface — {{ATOM_ID}}-{{short-name}} (blackbox contract, human-readable)

Any implementation that satisfies this interface can be swapped in (reference, student, or
composite) and must pass `tests.py` unchanged.

## Entry point
```python
def solve(data) -> result
```

## Input (`data`)
{{Precise type/shape. e.g. "list[dict] of log lines with keys ts, user, ok"}}

## Output (`result`)
{{Precise type/shape. e.g. "list[str] of usernames flagged as brute-forced, sorted"}}

## Guarantees / rules
- Pure function, deterministic, no I/O, no network.
- Standard library only unless `blackbox.yaml: allow_deps` lists otherwise.
- {{any domain rule, e.g. "a brute-force window = >=5 failures within 60s for one user"}}

## Acceptance
`python -m pytest tests.py -q` passes (visible + hidden cases).
