#!/usr/bin/env bash
# setup.sh — provisions the self-hosted course VM from course.config.yaml-derived env vars.
# Idempotent: safe to re-run after editing course.config.yaml (`vagrant provision`).
set -euo pipefail
REPO=/opt/apcyber
echo "[provision] MODE=$MODE UNITS=$UNITS labs=$START_LABS mirror=$MIRROR_PORT registry=$REGISTRY_PORT portal=$PORTAL_PORT"

# --- base packages (offline-friendly: skip if already installed) ---------
export DEBIAN_FRONTEND=noninteractive
if ! command -v docker >/dev/null 2>&1; then
  apt-get update -y && apt-get install -y docker.io docker-compose-plugin python3 python3-pip python3-yaml caddy wget
fi
systemctl enable --now docker || true

# --- local Docker registry seeded from vendor/images/*.tar ---------------
docker rm -f apcyber-registry >/dev/null 2>&1 || true
docker run -d --restart=always --name apcyber-registry -p "${REGISTRY_PORT}:5000" registry:2 || true
if [ -d "$REPO/vendor/images" ]; then
  for tar in "$REPO"/vendor/images/*.tar; do
    [ -e "$tar" ] || continue
    echo "[provision] loading offline image $tar"; docker load -i "$tar" || true
  done
fi

# --- Caddy local mirror host: serve vendor/ + the portal over localhost ---
cat >/etc/caddy/Caddyfile <<EOF
:${MIRROR_PORT} {
    root * ${REPO}/vendor
    file_server browse
}
:${PORTAL_PORT} {
    root * ${REPO}/portal
    file_server browse
}
EOF
systemctl reload caddy || systemctl restart caddy || true

# --- generate portal data + enforce local-only links ---------------------
cd "$REPO"
python3 gen/export.py || true
python3 gen/rewrite_links.py --check || echo "[provision] WARN: external runtime URLs present"

# --- bring up atom labs flagged lab:true in atoms.yaml --------------------
if [ "$START_LABS" = "1" ]; then
  python3 - <<'PY'
import yaml, pathlib, subprocess
root = pathlib.Path("/opt/apcyber")
atoms = yaml.safe_load((root/"curriculum/atoms.yaml").read_text())["atoms"]
units = set("${UNITS}".split(","))
for a in atoms:
    if a.get("lab") and str(a["unit"]) in units:
        d = root/"content"/f"unit-{a['unit']}"/a["topic_slug"]/a["slug"]/"lab"
        if (d/"docker-compose.yml").exists() and "{{" not in (d/"docker-compose.yml").read_text():
            print("[provision] starting lab", a["id"], "on port", a.get("port"))
            subprocess.run(["docker","compose","up","-d","--build"], cwd=d)
PY
fi

echo "[provision] done. Portal: http://localhost:8088  Mirror: http://localhost:${MIRROR_PORT}"
echo "[provision] instructor mode exposes answer keys (solution.md / INSTRUCTOR.md)."
