"""Reference solution for 5.1.b. MUST pass 100% of tests.py (AGENTS.md rule 3).
Also the default 'blackbox' implementation students can swap out (see blackbox.yaml)."""
import re
from typing import Dict, List

_SCRIPT_TAG = re.compile(r"<\s*script\b", re.IGNORECASE)
_EVENT_HANDLER = re.compile(r"\bon[a-z]+\s*=", re.IGNORECASE)
_JS_URI = re.compile(r"javascript\s*:", re.IGNORECASE)


def solve(text: str) -> Dict[str, object]:
    """Return {"safe": bool, "reasons": sorted list of matched dangerous-pattern labels}."""
    s = text or ""
    reasons: List[str] = []
    if _SCRIPT_TAG.search(s):
        reasons.append("script_tag")
    if _EVENT_HANDLER.search(s):
        reasons.append("event_handler")
    if _JS_URI.search(s):
        reasons.append("javascript_uri")
    reasons = sorted(set(reasons))
    return {"safe": len(reasons) == 0, "reasons": reasons}
