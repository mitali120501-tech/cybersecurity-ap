#!/usr/bin/env python3
"""assemble.py — collaborative "blackbox" wiring. Lets a teacher select ANY implementation
(reference or a student's) for ANY blackbox and verify it against the contract tests before
wiring it into a class build. A candidate is accepted only if it passes 100% of the tests.

Examples:
  # list all blackboxes discovered in content/
  python gen/assemble.py --list

  # run the contract tests for one candidate implementation
  python gen/assemble.py --swap 1.1.a-tactic-detector submissions/1.1.a-tactic-detector/alice/solution.py

  # build a whole class from a wiring map (blackbox-id -> impl path) in vm/course.config.yaml
  python gen/assemble.py --from-config vm/course.config.yaml
"""
import argparse
import os
import subprocess
import sys
import pathlib

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content"


def discover():
    """id -> {'dir': problem_dir, 'box': blackbox.yaml dict}."""
    out = {}
    for bb in CONTENT.glob("**/problem/blackbox.yaml"):
        if "{{" in bb.read_text(encoding="utf-8", errors="ignore"):
            continue
        box = yaml.safe_load(bb.read_text(encoding="utf-8"))
        out[box["id"]] = {"dir": bb.parent, "box": box}
    return out


def run_contract(entry, impl_path) -> bool:
    """Run the blackbox's pytest suite with IMPL pointed at impl_path."""
    pdir = entry["dir"]
    impl = pathlib.Path(impl_path)
    if not impl.is_absolute():
        impl = (ROOT / impl_path).resolve()
    env = dict(os.environ, IMPL=str(impl))
    r = subprocess.run([sys.executable, "-m", "pytest", "tests.py", "-q"],
                       cwd=pdir, env=env, capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-200:])
    return r.returncode == 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--swap", nargs=2, metavar=("BLACKBOX_ID", "IMPL_PATH"))
    ap.add_argument("--from-config")
    args = ap.parse_args()
    boxes = discover()

    if args.list:
        for bid, e in sorted(boxes.items()):
            print(f"{bid:30s} kind={e['box'].get('kind'):10s} ref={e['box'].get('reference')}")
        return

    if args.swap:
        bid, impl = args.swap
        if bid not in boxes:
            sys.exit(f"unknown blackbox id: {bid} (try --list)")
        ok = run_contract(boxes[bid], impl)
        print(f"{'ACCEPT' if ok else 'REJECT'}: {bid} <- {impl}")
        sys.exit(0 if ok else 1)

    if args.from_config:
        cfg = yaml.safe_load((ROOT / args.from_config).read_text(encoding="utf-8"))
        wiring = (cfg or {}).get("blackbox_wiring", {})
        if not wiring:
            print("no blackbox_wiring in config; nothing to assemble.")
            return
        failures = 0
        for bid, impl in wiring.items():
            if bid not in boxes:
                print(f"SKIP (unknown): {bid}"); failures += 1; continue
            ok = run_contract(boxes[bid], impl)
            print(f"{'ACCEPT' if ok else 'REJECT'}: {bid} <- {impl}")
            failures += (0 if ok else 1)
        print(f"class build: {len(wiring)-failures}/{len(wiring)} green")
        sys.exit(1 if failures else 0)

    ap.error("choose --list, --swap, or --from-config")


if __name__ == "__main__":
    main()
