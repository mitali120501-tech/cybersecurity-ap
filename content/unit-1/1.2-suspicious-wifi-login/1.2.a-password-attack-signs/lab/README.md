# Lab — 1.2.a Password-attack signs

Multi-service version of the auth-log triage. Runs fully offline (pure-stdlib server, no deps).

## Run
```
docker compose up --build
# open http://localhost:8102
```

## Objective
Inspect the synthetic VPN/Wi-Fi login log and submit the **attacking source IP**. The page grades
you: the correct answer is the single external IP producing a burst of `FAIL` events across the
account in a tight time window (a brute-force / password-spray signature).

## Walkthrough
1. Scan the log for clusters of `FAIL` events.
2. Notice one `src` IP repeats with failures far more than any normal host.
3. Submit that IP. PASS confirms it and points you to the mitigation (lockout + MFA, atom 1.2.c).

See `solution.md` for the answer key. The detection logic mirrors the atom's coding problem
(`../problem/`) — a blackbox a student implementation can replace via `gen/assemble.py`.
