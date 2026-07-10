"""Test suite for 5.1.a — the blackbox acceptance contract.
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
def test_example_1():
    assert impl.solve(["alice", "admin'--", "category=books"]) == ["admin'--"]


def test_example_2():
    assert impl.solve(["' or 1=1", "normal_text", "UNION SELECT username FROM users"]) == [
        "' or 1=1", "UNION SELECT username FROM users"
    ]


# ---- hidden / edge cases -------------------------------------------------
def test_edge_empty():
    assert impl.solve([]) == []


def test_mixed_case():
    assert impl.solve(["UNION ALL SELECT null", "SELECT * FROM users", "sleep(5)"]) == [
        "UNION ALL SELECT null", "sleep(5)"
    ]


def test_no_matches():
    assert impl.solve(["safe_username", "books_category", "page=2"]) == []
