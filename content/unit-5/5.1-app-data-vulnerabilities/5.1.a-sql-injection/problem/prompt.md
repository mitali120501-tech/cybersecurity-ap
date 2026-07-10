# Coding problem — 5.1.a: SQL Injection Detector

**Skill:** Analyze Risk · **Maps to:** 5.1.A, 5.1.B · **Language:** Python 3 (pytest)

## Problem
In secure web development, scanning parameters for common injection patterns is a basic form of signature-based detection.
Implement a helper function that a Web Application Firewall (WAF) or validation layer would use to analyze a set of input parameter strings and return any that look like a SQL injection (SQLi) attempt.

## Function contract
Implement `solve(params: list[str]) -> list[str]` in `starter.py` (see `interface.md` / `blackbox.yaml`).
Return a de-duplicated, alphabetically sorted list of parameter strings that contain any SQLi indicator.

## Injection Indicators
Check for the presence of the following case-insensitive substrings:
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

## Examples
```python
solve(["alice", "admin'--", "category=books"]) -> ["admin'--"]
solve(["' or 1=1", "normal_text", "UNION SELECT username FROM users"]) -> ["' or 1=1", "UNION SELECT username FROM users"]
```

## How to run
```
cd problem && python -m pytest tests.py -q
```
