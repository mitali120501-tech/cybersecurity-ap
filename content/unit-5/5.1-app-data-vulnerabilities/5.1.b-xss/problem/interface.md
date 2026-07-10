# Interface — 5.1.b-xss-detector (blackbox contract, human-readable)

Any implementation that satisfies this interface can be swapped in (reference, student, or
composite) and must pass `tests.py` unchanged.

## Entry point
```python
def solve(text: str) -> dict
```

## Input (`text`)
A single string: raw user-submitted content to analyze for XSS risk.

## Output (`result`)
A `dict` with:
- `"safe"`: `bool` — `True` if none of the dangerous patterns below matched.
- `"reasons"`: sorted, de-duplicated `list[str]` drawn from
  `{"script_tag", "event_handler", "javascript_uri"}` (empty list when safe).

## Dangerous pattern definitions (case-insensitive)
- **script_tag:** an opening `<script` tag (optional whitespace before `>`).
- **event_handler:** an inline event-handler attribute matching `on[a-z]+\s*=` (e.g. `onerror=`,
  `onload=`, `onclick=`).
- **javascript_uri:** a `javascript:` URI scheme.

Already-escaped markup (e.g. `&lt;script&gt;`) does not match any pattern and is safe.

## Guarantees / rules
- Pure function, deterministic, no I/O, no network. Standard library only.
- Matching is case-insensitive. `reasons` is always sorted ascending and de-duplicated.

## Acceptance
`python -m pytest tests.py -q` passes (visible + hidden cases).
