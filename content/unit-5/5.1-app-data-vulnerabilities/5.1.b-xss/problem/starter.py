"""Starter code for 5.1.b. Student completes the TODO.
This file intentionally FAILS the tests until implemented (AGENTS.md rule 3)."""
from typing import Dict


def solve(text: str) -> Dict[str, object]:
    """Detect dangerous XSS patterns in submitted text.

    Args:
        text: raw user-submitted content to analyze.
    Returns:
        dict with "safe": bool and "reasons": sorted list[str] drawn from
        {"script_tag", "event_handler", "javascript_uri"}.
    """
    # TODO: scan `text` (case-insensitive) for <script tags, on*= event handlers,
    #       and javascript: URIs. Return {"safe": ..., "reasons": [...]}.
    raise NotImplementedError("implement solve() — see prompt.md")
