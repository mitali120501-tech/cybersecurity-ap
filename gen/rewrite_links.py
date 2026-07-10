#!/usr/bin/env python3
"""rewrite_links.py — enforce the "local copies only" rule. Scans shipped content for external
http(s) references and reports/repoints them at the local mirror host so the course never calls
the live internet at runtime.

  python gen/rewrite_links.py --check     # list external runtime URLs (exit 1 if any in sims/labs)
  python gen/rewrite_links.py --apply     # rewrite known sources to LOCAL_HOST per MANIFEST

Citations in prose (.md) are allowed to keep the original URL for attribution, but runtime
surfaces (sim.html, lab app code, portal) must not LOAD them. --check flags only load-bearing
external references (script/link/img/iframe src, fetch/XHR, ES imports, CSS url()/@import) — NOT
fake URLs displayed as teaching content (e.g. lookalike phishing domains inside a sim), which are
intentional and never fetched.
"""
import argparse
import pathlib
import re

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[1]
LOCAL_HOST = "http://localhost:8080/vendor"   # served by the VM's Caddy mirror
RUNTIME_GLOBS = ["content/**/sim.html", "content/**/lab/**/*", "portal/**/*.html", "portal/**/*.js"]
URL_RE = re.compile(r"https?://[^\s\"'<>)]+")

# Only these patterns actually cause a network load at runtime. Everything else (a phishing URL
# rendered as text in a sim) is allowed teaching content.
LOAD_PATTERNS = [
    re.compile(r"""<(?:script|link|img|iframe|audio|video|source)\b[^>]*\b(?:src|href)\s*=\s*["']https?://""", re.I),
    re.compile(r"""\bfetch\s*\(\s*[`"']https?://""", re.I),
    re.compile(r"""\.open\s*\(\s*["'][A-Z]+["']\s*,\s*["']https?://""", re.I),
    re.compile(r"""\bimport\b[^;\n]*\bfrom\s*["']https?://""", re.I),
    re.compile(r"""@import\s+(?:url\()?["']?https?://""", re.I),
    re.compile(r"""url\(\s*["']?https?://""", re.I),
    re.compile(r"""\bnew\s+EventSource\s*\(\s*["']https?://""", re.I),
    re.compile(r"""\bnew\s+WebSocket\s*\(\s*["']wss?://""", re.I),
]


def runtime_files():
    files = []
    for g in RUNTIME_GLOBS:
        files += [p for p in ROOT.glob(g) if p.is_file()]
    return files


def check():
    bad = []
    for f in runtime_files():
        txt = f.read_text(encoding="utf-8", errors="ignore")
        for pat in LOAD_PATTERNS:
            for m in pat.finditer(txt):
                frag = m.group(0)
                if "localhost" in frag or "127.0.0.1" in frag:
                    continue
                bad.append((f.relative_to(ROOT), frag.strip()))
    if bad:
        print("External RESOURCE LOADS found (must be local — fake content URLs are fine):")
        for f, u in bad:
            print(f"  {f}: {u}")
        raise SystemExit(1)
    print(f"OK: no external resource loads in {len(runtime_files())} runtime files "
          f"(displayed/teaching URLs are allowed).")


def apply():
    srcs = yaml.safe_load((ROOT / "vendor" / "MANIFEST.yaml").read_text(encoding="utf-8"))["sources"]
    repl = {s["url"].rstrip("/"): f"{LOCAL_HOST}/{s['id']}" for s in srcs}
    n = 0
    for f in runtime_files():
        txt = f.read_text(encoding="utf-8", errors="ignore")
        new = txt
        for url, local in repl.items():
            new = new.replace(url, local)
        if new != txt:
            f.write_text(new, encoding="utf-8"); n += 1
            print("rewrote", f.relative_to(ROOT))
    print(f"rewrote {n} files to local host {LOCAL_HOST}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()
    if args.apply:
        apply()
    else:
        check()


if __name__ == "__main__":
    main()
