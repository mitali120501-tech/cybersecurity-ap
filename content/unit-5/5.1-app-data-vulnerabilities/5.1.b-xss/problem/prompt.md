# Coding problem — 5.1.b: Detect cross-site scripting (XSS) payloads

**Skill:** Analyze Risk · **Maps to:** 5.1.A, 5.1.B · **Language:** Python 3 (pytest)

## Problem
Build the detector a comment-moderation pipeline would run before storing user-submitted content.
Given a piece of submitted text, decide whether it contains a dangerous, unescaped XSS pattern
that must be rejected or sanitized before it can safely be rendered as HTML.

A submission is considered **dangerous** if it contains any of:
- a `<script` tag (case-insensitive, whitespace before `>` allowed)
- an inline event-handler attribute such as `onerror=`, `onload=`, `onclick=` (case-insensitive)
- a `javascript:` URI scheme (case-insensitive)
- an `<iframe` or `<img` tag combined with any of the above patterns, or any raw `<` / `>` wrapping
  one of the above patterns

Plain text, and HTML-looking text that has already been escaped (`&lt;script&gt;`), is **safe**.

## Function contract
Implement `solve(text: str) -> dict` in `starter.py` (see `interface.md` / `blackbox.yaml`).

## Input
A single string — the raw submitted content to analyze.

## Output
A dict with two keys:
- `"safe"`: `bool` — `True` if no dangerous pattern was found, else `False`
- `"reasons"`: sorted, de-duplicated `list[str]` of the matched pattern labels from
  `{"script_tag", "event_handler", "javascript_uri"}` (empty list if safe)

## Examples
```
"Nice post, thanks!"                                  -> {"safe": True, "reasons": []}
"<script>alert(1)</script>"                            -> {"safe": False, "reasons": ["script_tag"]}
"<img src=x onerror=alert(1)>"                          -> {"safe": False, "reasons": ["event_handler"]}
"<a href=\"javascript:alert(1)\">click</a>"              -> {"safe": False, "reasons": ["javascript_uri"]}
"&lt;script&gt;alert(1)&lt;/script&gt;"                  -> {"safe": True, "reasons": []}
```

## Constraints
- Deterministic, offline, standard library only.
- Must pass all cases in `tests.py` (visible + hidden).

## How to run
```
cd problem && python -m pytest tests.py -q
```
