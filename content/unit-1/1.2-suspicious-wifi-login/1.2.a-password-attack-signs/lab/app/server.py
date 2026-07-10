#!/usr/bin/env python3
"""Lab 1.2.a — auth-log brute-force triage. Pure stdlib HTTP server (no pip deps), fully offline.
Serves a themed page of synthetic login attempts; the student submits the attacking source IP.
Deterministic (SEED). Themed per THEME.md (green-on-black terminal, no emoji/icons)."""
import json
import os
import random
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlparse

SEED = int(os.environ.get("SEED", "1337"))
RNG = random.Random(SEED)
USERS = ["mara.nguyen", "devin.foster", "priya.patel", "sam.reyes", "lena.brooks"]
ATTACKER_IP = "198.51.100.77"   # the answer

# build a deterministic log: normal traffic + a brute-force burst from ATTACKER_IP
LOG = []
ts = 1_750_000_000
for _ in range(40):
    LOG.append({"ts": ts, "user": RNG.choice(USERS), "src": "10.20.5.%d" % RNG.randint(2, 200),
                "ok": RNG.random() > 0.06})
    ts += RNG.randint(20, 90)
for _ in range(30):
    LOG.append({"ts": ts, "user": RNG.choice(USERS), "src": ATTACKER_IP, "ok": False})
    ts += 7
LOG.sort(key=lambda e: e["ts"])

PAGE = """<!DOCTYPE html><html><head><meta charset="utf-8"><title>Lab 1.2.a - Auth Triage</title>
<style>
:root{{--bg:#fff;--fg:#000;--win-face:#c0c0c0;--win-light:#fff;--win-shadow:#808080;--win-dark:#000;
--win-title:#000080;--win-title-fg:#fff;--ui:"MS Sans Serif",Tahoma,system-ui,sans-serif;
--mono:"Consolas","Lucida Console","DejaVu Sans Mono",monospace;}}
body{{background:var(--bg);font-family:var(--ui);margin:0}} .wrap{{max-width:820px;margin:16px auto;padding:0 12px}}
.window{{background:var(--win-face);padding:2px;border:2px solid;border-color:var(--win-light) var(--win-dark) var(--win-dark) var(--win-light)}}
.titlebar{{background:var(--win-title);color:var(--win-title-fg);font-weight:bold;padding:3px 6px;display:flex;justify-content:space-between}}
.body{{background:#fff;padding:12px}} .term{{background:#000;color:#0f0;font-family:var(--mono);padding:10px;white-space:pre;max-height:300px;overflow:auto}}
.btn{{font-family:var(--ui);background:var(--win-face);padding:4px 12px;border:2px solid;border-color:var(--win-light) var(--win-dark) var(--win-dark) var(--win-light);cursor:pointer}}
input{{font-family:var(--mono);padding:3px}} .ok{{color:#008000;font-weight:bold}} .bad{{color:#a00;font-weight:bold}}
</style></head><body><div class="wrap"><div class="window">
<div class="titlebar"><span>Lab 1.2.a - VPN Auth Log Triage</span><span>[_][^][X]</span></div>
<div class="body">
<p>A Wi-Fi/VPN account is under attack. Inspect the log and submit the <b>attacking source IP</b>.</p>
<div class="term">{rows}</div>
<form method="GET" action="/check" style="margin-top:10px">
  Attacker source IP: <input name="ip" placeholder="e.g. 10.20.5.10" size="20">
  <button class="btn" type="submit">Submit</button>
</form>
<p>{result}</p>
</div></div></div></body></html>"""


def render(result=""):
    rows = "\n".join("%d  %-14s %-16s %s" % (e["ts"], e["user"], e["src"],
                     "OK " if e["ok"] else "FAIL") for e in LOG)
    return PAGE.format(rows=rows, result=result)


class H(BaseHTTPRequestHandler):
    def _send(self, body, code=200):
        self.send_response(code); self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers(); self.wfile.write(body.encode("utf-8"))

    def do_GET(self):
        u = urlparse(self.path)
        if u.path == "/check":
            ip = (parse_qs(u.query).get("ip", [""])[0]).strip()
            if ip == ATTACKER_IP:
                self._send(render('<span class="ok">PASS - correct. '
                                  + 'Sustained failures from one external IP across the account = brute force. '
                                  + 'Mitigate: lockout + MFA (atom 1.2.c).</span>'))
            else:
                self._send(render('<span class="bad">Not correct. Look for many FAIL events from one '
                                  + 'source IP in a tight time window.</span>'))
        elif u.path in ("/", "/index.html"):
            self._send(render())
        elif u.path == "/log.json":
            self._send(json.dumps(LOG))
        else:
            self._send("not found", 404)

    def log_message(self, *a):  # quiet
        pass


if __name__ == "__main__":
    HTTPServer(("0.0.0.0", 80), H).serve_forever()
