# DAYWISE.md — deliverables schedule + agent task board

This is the **task board**. Each "Day" is a deliverable milestone (not a wall-clock day — agents
run in parallel, so several days' lanes execute at once). Lanes that share no files run
simultaneously. A lane is **done** when its acceptance check passes and its box is ticked.

Legend: `[ ]` todo · `[~]` in progress · `[x]` done. Owner = the agent/lane id.

---

## Day 0 — Foundation (Owner: F / done first, blocks everything)
Single owner; no parallelism (everyone reads these).
- [x] Directory skeleton
- [x] `THEME.md` + `assets/theme/theme.css` + `assets/theme/highlight.js`
- [x] `AGENTS.md` (cold-start guide)
- [x] `DAYWISE.md` (this board)
- [x] `curriculum/atoms.yaml` seeded with all Unit-1 atoms + Unit 2-5 topic stubs
- [x] `curriculum/syllabus.md` + `lo-source-matrix.md` (convert the 3 source .txt files)
- [x] `templates/` complete: atom.md, sim.html, quiz.yaml, activity.md, problem/{prompt,starter,tests,solution}, blackbox.yaml, interface.md, lab/
- [x] `gen/new_atom.py`, `gen/build_index.py` runnable
- [x] `README.md`, `.gitignore`, `git init`
- **Accept:** `python gen/build_index.py` runs and lists 19 Unit-1 atoms as empty/red.

## Day 1 — Generators + Portal shell (Owner: T = Tooling lane)
Depends on Day 0. Runs parallel with content lanes once templates exist.
- [x] `gen/export.py` (atoms -> build/slides.json, build/forms.json)
- [x] `gen/make_apps_script.py` + `gen/slides.gs` + `gen/forms.gs`
- [x] `gen/mirror.py` (+ `--verify`), `gen/rewrite_links.py`, `gen/assemble.py`
- [x] `portal/` index renders atom list from atoms.yaml, themed, launches sim/lab/quiz, offline
- **Accept:** portal opens offline & themed; `export.py` emits valid JSON; mirror `--verify` runs.

## Days 2-4 — Atom authoring (PARALLEL — 5 content lanes, one per topic)
Each lane owns ONE topic subtree. No shared files -> fully parallel. Per atom, deliver the full
anatomy (AGENTS.md "Atom anatomy" + "Definition of done").

- [x] **Lane A — Topic 1.1 Social Engineering** (3 atoms: 1.1.a, 1.1.b, 1.1.c)
      sim theme: phishing/elicitation. problem: phishing-indicator scorer.
- [x] **Lane B — Topic 1.2 Suspicious Wi-Fi Login** (3 atoms: 1.2.a, 1.2.b, 1.2.c)
      problems: auth-log brute-force detector (1.2.a), TOTP verify (1.2.c).
- [x] **Lane C — Topic 1.3 Public Wi-Fi** (4 atoms: 1.3.a-d)
      sim: SSID/evil-twin map. problem: rogue-AP detector (1.3.b).
- [x] **Lane D — Topic 1.4 AI-Based Attacks** (5 atoms: 1.4.a-e)
      sim: jailbreakable canned LLM. problem: prompt-filter hardening (1.4.b).
- [x] **Lane E — Topic 1.5 Leveraging AI in Defense** (4 atoms: 1.5.a-d)
      problem: emit detection rule from sample logs (1.5.c).
- **Accept (per lane):** every owned atom fully green in `build_index.py`; theme + offline checks pass.

## Day 5 — Optional Docker labs (Owner: L = Labs lane)
Only for atoms flagged `lab: true` in atoms.yaml (multi-service ones). Depends on those atoms.
- [x] `lab/docker-compose.yml` + `app/` + `README.md` + `solution.md` per flagged atom
- [x] Each lab on its assigned `81xx` port, offline, checker returns pass on solution
- **Accept:** `docker compose up` works offline for each; portal launch buttons wired.

## Day 6 — Stealth scenario (PARALLEL: lanes S1, S2, S3)
- [x] **S1 World** — `scenario/world/` synthetic Meridian Health (users, org chart, network map,
      hosts, app+db, email, logs). Seeded/deterministic. `STORY.md`.
- [x] **S2 Toolkit** — `scenario/toolkit/` complete suite (scanner, log/packet analyzer, phishing
      console, auth/MFA tester, firewall/segmentation editor, IDS rules, crypto/PKI, EDR, IR
      notebook). Each tool a blackbox (interface + verified solution).
- [x] **S3 Stages + driver** — `scenario/stages/` (recon + social-engineering entry, Unit-1
      reachable), `scenario/sim.html` master offline driver, `INSTRUCTOR.md` solution path.
- **Accept:** `scenario/sim.html` offline → world loads, toolkit operates, stage 1 unlocks & solves.

## Day 7 — Self-hosted, settable VM (Owner: V = VM lane)
Depends on labs + portal + vendor layout existing (can stub-mirror).
- [x] `vm/Vagrantfile`, `vm/provision/` (Docker + Caddy local mirror host + local registry)
- [x] `vm/course.config.yaml` (units/atoms, ports, CPU/RAM/disk, student|instructor mode, wiring)
- [x] `vm/packer/` builds `.ova`
- **Accept:** `vagrant up` → portal + every Unit-1 sim/lab reachable from localhost; editing
  course.config.yaml + reprovision reconfigures; no external calls.

## Day 8 — Mirror / survives-upstream-death (Owner: M = Mirror lane)
- [x] `vendor/MANIFEST.yaml` lists every cited source (repo/image/web/rebuilt, license, pin)
- [~] `gen/mirror.py` clones repos, `docker save`s images, `wget`-mirrors archivable sites
- [x] `gen/rewrite_links.py` repoints all references to localhost/`vendor/`
- **Accept:** `mirror.py --verify` = zero runtime network deps; grep finds no external http(s) at runtime.

## Day 9 — Slides/Forms + Collaboration (Owner: T continues)
- [ ] Run `export.py` + `make_apps_script.py` → `gen/out/unit1.slides.gs` + `unit1.forms.gs`
- [ ] Verify in script.google.com: Slides deck per topic + graded Form per class
- [ ] `submissions/` flow + `gen/assemble.py` blackbox swap demoed (teacher picks student code)
- **Accept:** real Drive Slides+Forms created; a student blackbox swaps in green via assemble.py.

- [ ] Run all 10 verification steps from the plan; fix failures
- [ ] `.ova` built; full offline run (network disabled) of portal+sim+problem+lab+scenario
- **Accept:** every plan verification step passes with network disabled.

---

## Phase 2 — Units 2 & 3 Content Authoring (PARALLEL — Lanes U2-A, U2-B, U3-A, U3-B)
Each lane owns distinct topics. No overlapping files. Deliver full anatomy (lesson, sim, activity, quiz, problem/solution).
- [ ] **Lane U2-A — Topics 2.1-2.2: Cyber Foundations & Physical Risks** (6 atoms: 2.1.a-c, 2.2.a-c)
      sims: CIA Triad, threat actor profile, risk matrix, lock bypass, environment monitor, hardware integrity.
- [ ] **Lane U2-B — Topics 2.3-2.4: Physical Protections & Detection** (7 atoms: 2.3.a-d, 2.4.a-c)
      sims: physical controls planner, CCTV optimizer, guard scheduler, fire suppression, log auditor, alarm panel, motion tracker.
- [ ] **Lane U3-A — Topics 3.1-3.2: Network Risks & Wireless** (7 atoms: 3.1.a-d, 3.2.a-c)
      sims: packet assembler, DNS resolver, ARP spoofing, PCAP parser, Wi-Fi handshake, policy auditor, layered network.
- [ ] **Lane U3-B — Topics 3.3-3.5: Network Segmentation & Detection** (5 atoms: 3.3.a-b, 3.4.a-b, 3.5.a)
      sims: VLAN partition, micro-segmentation, firewall filter, ACL editor, Snort signature matcher.
- **Accept:** every owned atom fully green in `build_index.py`; theme + offline checks pass.

## Phase 3 — Units 4 & 5 Content Authoring (PARALLEL — Lanes U4-A, U4-B, U5-A, U5-B)
Each lane owns distinct topics. No overlapping files. Deliver full anatomy (lesson, sim, activity, quiz, problem/solution).
- [ ] **Lane U4-A — Topics 4.1-4.2: Device Risks & Auth** (7 atoms: 4.1.a-c, 4.2.a-d)
      sims: malware propagation, secure boot, IoT scanner, password strength, TOTP token, session hijacker, privilege auditor.
- [ ] **Lane U4-B — Topics 4.3-4.4: Device Defense & EDR** (6 atoms: 4.3.a-c, 4.4.a-c)
      sims: OS hardening checklist, scanning engine, update scheduler, EDR timeline, syslog viewer, IOC threat hunt.
- [ ] **Lane U5-A — Topics 5.1-5.2, 5.5-5.6: AppSec & Access Control** (13 atoms: 5.1.a-d, 5.2.a-c, 5.5.a-c, 5.6.a-c)
      sims: SQLi, XSS, JWT API explorer, breach cost, RBAC builder, IAM assignment, lateral path, regex, code reviewer, SAST, app logger, DLP, forensics.
- [ ] **Lane U5-B — Topics 5.3-5.4: Cryptography & PKI** (6 atoms: 5.3.a-c, 5.4.a-d)
      sims: hashing/AES, cipher block, HMAC integrity, RSA keypair, math visualizer, digital signature, PKI browser.
- **Accept:** every owned atom fully green in `build_index.py`; theme + offline checks pass.

---

## Parallelization map (who can run at once)
- Wave 1: **F** (Day 0) — solo, blocks all.
- Wave 2 (parallel): **T** (Day 1), **Lanes A-E** (Days 2-4), **M** (Day 8 mirror can start), **S1/S2/S3** (Day 6).
- Wave 3 (parallel): **L** (Day 5, after its atoms), **V** (Day 7, after portal/labs).
- Wave 4: **T** (Day 9), then **F** (Day 10 integration).
- Wave 5 (parallel): **Lanes U2-A, U2-B, U3-A, U3-B** (Phase 2 content authoring).
- Wave 6 (parallel): **Lanes U4-A, U4-B, U5-A, U5-B** (Phase 3 content authoring).

## Status notes (agents append one line under their lane; keep it terse)
- F: Day 0 foundation complete — skeleton, theme, AGENTS, DAYWISE, atoms.yaml, templates/, gen scripts, README, git all done; syllabus.md & lo-source-matrix.md converted.
- T: Day 1 tooling complete — export.py, make_apps_script.py, slides.gs, forms.gs, mirror.py, rewrite_links.py, assemble.py all present; portal index.html rendered; gen/out/unit1.*.gs emitted.
- A: Lane A done — 1.1.a/b/c all atoms complete and verified (19/19 Unit-1 atoms total).
- B: Lane B done — 1.2.a/b/c all atoms complete; 1.2.a Docker lab smoke-tested.
- C: Lane C done — 1.3.a/b/c/d all atoms complete.
- D: Lane D done — 1.4.a/b/c/d/e all atoms complete; 1.4.b Docker lab present.
- E: Lane E done — 1.5.a/b/c/d all atoms complete.
- L: Day 5 labs done — 1.2.a and 1.4.b docker-compose labs exist with app/, README.md, solution.md.
- S1: World done — scenario/world/ has employees, network, emails, auth_logs, _meta; STORY.md present.
- S2: Toolkit done — scenario/toolkit/ mhsec suite with blackbox.yaml/interface.md; 5 scenario tests pass.
- S3: Stages + driver done — scenario/stages/stages.json, scenario/sim.html, INSTRUCTOR.md present; stages 1-2 complete.
- V: VM done — vm/Vagrantfile, vm/provision/setup.sh, vm/course.config.yaml, vm/packer/apcyber.pkr.hcl all present.
- M: Mirror in progress — vendor/MANIFEST.yaml and SOURCES.md exist; mirror.py written but --verify not yet run (needs network clone).
- F (Units 2-5 Plan): Phase 2 & 3 content authoring plan drafted in units_2_5_build_plan.md. Ready to spawn parallel agents.
