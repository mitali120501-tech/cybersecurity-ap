"""Test suite for 5.1.b — the blackbox acceptance contract.
Imports the implementation under test via IMPL env var so the SAME tests grade:
  - solution.py   (reference, must be green)
  - starter.py    (must be red until completed)
  - submissions/<student>/...  (collaborative blackbox swap, via gen/assemble.py)
Default target is solution.py.
"""
import importlib.util
import os
import pathlib

_HERE = pathlib.Path(__file__).parent
_TARGET = os.environ.get("IMPL", str(_HERE / "solution.py"))


def _load(path):
    spec = importlib.util.spec_from_file_location("impl", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


impl = _load(_TARGET)


# ---- visible cases -------------------------------------------------------
def test_plain_text_safe():
    assert impl.solve("Nice post, thanks!") == {"safe": True, "reasons": []}


def test_script_tag():
    assert impl.solve("<script>alert(1)</script>") == {"safe": False, "reasons": ["script_tag"]}


def test_event_handler():
    assert impl.solve("<img src=x onerror=alert(1)>") == {"safe": False, "reasons": ["event_handler"]}


def test_javascript_uri():
    assert impl.solve('<a href="javascript:alert(1)">click</a>') == {
        "safe": False, "reasons": ["javascript_uri"]
    }


def test_escaped_is_safe():
    assert impl.solve("&lt;script&gt;alert(1)&lt;/script&gt;") == {"safe": True, "reasons": []}


# ---- hidden / edge cases -------------------------------------------------
def test_case_insensitive_script():
    assert impl.solve("<SCRIPT>alert(1)</SCRIPT>") == {"safe": False, "reasons": ["script_tag"]}


def test_multiple_reasons_sorted_dedup():
    out = impl.solve('<script>x</script><img onerror=alert(1) src=javascript:alert(2)>')
    assert out["safe"] is False
    assert out["reasons"] == sorted(set(out["reasons"]))
    assert out["reasons"] == ["event_handler", "javascript_uri", "script_tag"]


def test_empty_string():
    assert impl.solve("") == {"safe": True, "reasons": []}
