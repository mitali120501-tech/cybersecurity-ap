# vm/ — the self-hosted, settable course VM

One VM that serves the whole offline course: the portal, every atom lab, the scenario, and a
local mirror of `vendor/`. **All knobs are in `course.config.yaml`** — edit it, then re-provision.

## Boot it
```
cd vm
vagrant up                 # boots + provisions from course.config.yaml
# Portal:  http://localhost:8088
# Mirror:  http://localhost:8080   (serves vendor/ locally)
# Labs:    http://localhost:81xx   (per atom, see atoms.yaml)
```

## Reconfigure (settable)
Edit `course.config.yaml` (cpus/memory, which units, ports, instructor|student mode, blackbox
wiring), then:
```
vagrant provision          # re-runs provision/setup.sh with the new settings
```

## Ship as one image
```
cd packer && packer init . && packer build apcyber.pkr.hcl   # -> output/apcyber.ova
```

## What provisioning does (`provision/setup.sh`)
1. Installs Docker, Python, Caddy (skipped if present — offline-friendly).
2. Starts a local Docker registry and `docker load`s every `vendor/images/*.tar` (no internet pulls).
3. Configures Caddy to serve `vendor/` (mirror host) and `portal/` over localhost.
4. Runs `gen/export.py` (portal data) and `gen/rewrite_links.py --check` (local-only guard).
5. Brings up every `lab: true` atom for the configured units via `docker compose`.

Instructor mode exposes answer keys (`solution.md`, `INSTRUCTOR.md`); student mode is for learners.
