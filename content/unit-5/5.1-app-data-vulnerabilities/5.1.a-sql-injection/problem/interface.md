# Interface — 5.1.a-sqli-detector

Any implementation that satisfies this interface can be swapped in (reference, student, or
composite) and must pass `tests.py` unchanged.

## Entry point
```python
def solve(params: list[str]) -> list[str]
```

## Input (`params`)
A list of strings representing input parameters or query values.

## Output (`result`)
A sorted, de-duplicated list of strings from the input that are identified as containing SQL injection patterns.

## Guarantees / rules
- Pure function, deterministic, no I/O, no network.
- Standard library only.
- Match is case-insensitive.
- Flag a parameter if it contains any of the following substrings (case-insensitive):
  - `' or '1'='1`
  - `" or "1"="1`
  - `' or 1=1`
  - `" or 1=1`
  - `' or true`
  - `" or true`
  - `--`
  - `/*`
  - `union select`
  - `union all select`
  - `; drop`
  - `; exec`
  - `; insert`
  - `; delete`
  - `xp_cmdshell`
  - `sleep(`

## Acceptance
`python -m pytest tests.py -q` passes (visible + hidden cases).
