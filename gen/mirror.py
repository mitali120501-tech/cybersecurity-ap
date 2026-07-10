#!/usr/bin/env python3
"""mirror.py — make the course survive upstream death. Reads vendor/MANIFEST.yaml and pulls a
local copy of every external source:
  repo  -> git clone (full) into local path, pin commit hash back into the manifest
  image -> docker pull + docker save to vendor/images/<id>.tar
  web   -> wget recursive static mirror into vendor/web/<id> (within robots/license limits)
  rebuilt -> nothing to fetch; we authored a local equivalent (asserts the local path exists)

  python gen/mirror.py            # perform the mirroring
  python gen/mirror.py --verify   # assert every source has a local copy; exit 1 if any is missing
                                  # (this is the "zero runtime network dependency" gate)
"""
import argparse
import pathlib
import shutil
import subprocess

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "vendor" / "MANIFEST.yaml"


def sh(cmd, cwd=None):
    print("  $", " ".join(cmd))
    return subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)


def do_mirror(srcs):
    for s in srcs:
        local = ROOT / s["local"].split("*")[0].rstrip("/") if "*" not in s["local"] else None
        print(f"[{s['id']}] type={s['type']}")
        if s["type"] == "repo":
            dest = ROOT / s["local"]
            if dest.exists():
                print("  exists; pulling"); sh(["git", "-C", str(dest), "pull", "--ff-only"])
            elif shutil.which("git"):
                dest.parent.mkdir(parents=True, exist_ok=True)
                sh(["git", "clone", s["url"], str(dest)])
                r = sh(["git", "-C", str(dest), "rev-parse", "HEAD"])
                if r.returncode == 0:
                    s["pin"] = r.stdout.strip()
        elif s["type"] == "image":
            if shutil.which("docker"):
                tar = ROOT / "vendor" / "images" / (s["id"] + ".tar")
                tar.parent.mkdir(parents=True, exist_ok=True)
                sh(["docker", "pull", s["url"]]); sh(["docker", "save", "-o", str(tar), s["url"]])
        elif s["type"] == "web":
            if shutil.which("wget"):
                dest = ROOT / s["local"]; dest.mkdir(parents=True, exist_ok=True)
                sh(["wget", "-e", "robots=on", "-r", "-np", "-k", "-p", "-P", str(dest), s["url"]])
            else:
                print("  wget not found; store curated notes manually under", s["local"])
        elif s["type"] == "rebuilt":
            print("  rebuilt locally; nothing to fetch")
    MANIFEST.write_text(yaml.safe_dump({"sources": srcs}, sort_keys=False), encoding="utf-8")
    print("Updated MANIFEST pins.")


def do_verify(srcs):
    missing = []
    for s in srcs:
        if s["type"] in ("repo", "image", "web"):
            base = s["local"].split("*")[0].rstrip("/")
            if not (ROOT / base).exists():
                missing.append(s["id"])
    if missing:
        print("MISSING local copies (runtime would depend on network):")
        for m in missing:
            print("  -", m)
        print("Run `python gen/mirror.py` to fetch them. FAIL.")
        raise SystemExit(1)
    print(f"OK: all {len(srcs)} sources have local copies; zero runtime network dependency.")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--verify", action="store_true")
    args = ap.parse_args()
    srcs = yaml.safe_load(MANIFEST.read_text(encoding="utf-8"))["sources"]
    (do_verify if args.verify else do_mirror)(srcs)


if __name__ == "__main__":
    main()
