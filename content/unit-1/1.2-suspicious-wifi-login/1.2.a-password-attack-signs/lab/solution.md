# Instructor answer key — 1.2.a lab

## Solution
Attacking source IP: **198.51.100.77** (deterministic with `SEED=1337`).
It produces ~30 consecutive `FAIL` events spaced ~7s apart across the account — the brute-force
signature. Submitting it returns PASS.

## Grading
- Full credit: identifies 198.51.100.77 and explains the reasoning (one external IP, many failures,
  tight window).
- Partial: identifies the pattern but picks a normal host IP.
- Connect forward: mitigation is account lockout + MFA (atom 1.2.c); the same data feeds scenario
  Stage 1 (`mhsec loganalyze`).
