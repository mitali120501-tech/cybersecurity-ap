# SOURCES — attribution + license log for mirrored resources

Human-readable companion to `vendor/MANIFEST.yaml`. Every external resource the course draws on,
its license, and how we keep the course self-contained.

| Source | Type | License | How used |
|--------|------|---------|----------|
| LabEx cybersecurity-free-tutorials | repo | per repo LICENSE | beginner hands-on, Unit 1 social-engineering atoms |
| LetsDefend Free-Cybersecurity-Resources | repo | per repo LICENSE | blue-team/detection references, auth + AI-defense atoms |
| CSIRT-MU edu-resources | repo | per repo LICENSE | open labs hub, public-Wi-Fi atoms |
| her0marodeur/awesome-free-cybersecurity | repo | per repo LICENSE | curated hub, AI-attack atoms |
| MIT OpenCourseWare | web (notes) | CC BY-NC-SA (verify per course) | deep theory; we store notes + author original prose |
| PortSwigger Web Security Academy | rebuilt | NOT redistributed | we author local equivalents (Unit 5, next pass) |
| Cybrary free content | rebuilt | NOT redistributed | we author local equivalents (sim.html) |

## Self-containment policy
- Openly-licensed repos are fully cloned into `vendor/repos/` and pinned (see MANIFEST `pin`).
- Container images are `docker save`d into `vendor/images/`.
- Archivable sites are statically mirrored into `vendor/web/` within robots/license limits.
- Non-redistributable platforms are **never scraped**; we ship a rebuilt local lab/sim that
  teaches the same objective, plus a citation link. Result: the course runs with every upstream
  treated as dead. Enforced by `gen/mirror.py --verify` + `gen/rewrite_links.py --check`.
