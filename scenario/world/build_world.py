#!/usr/bin/env python3
"""build_world.py — deterministically generate the synthetic Meridian Health world.
Seeded => reproducible. No network, no real PII. Run: python scenario/world/build_world.py
Emits: employees.json, network.json, emails.json, auth_logs.json into this folder.
The intrusion ("Harbor" crew) is embedded so the toolkit + stage checks can reconstruct it.
"""
import json
import pathlib
import random

HERE = pathlib.Path(__file__).resolve().parent
RNG = random.Random(20260623)

DEPTS = ["Emergency", "Radiology", "IT", "Billing", "Administration", "Cardiology"]
FIRST = ["Mara", "Devin", "Priya", "Sam", "Lena", "Omar", "Grace", "Tom", "Aiko", "Ravi", "Nina", "Carl"]
LAST = ["Nguyen", "Foster", "Patel", "Reyes", "Brooks", "Haddad", "Cole", "Webb", "Sato", "Iyer", "Park", "Diaz"]

# --- Employees -----------------------------------------------------------
employees = []
for i in range(12):
    fn, ln = FIRST[i], LAST[i]
    dept = DEPTS[i % len(DEPTS)]
    employees.append({
        "id": f"E{i+1:02d}",
        "name": f"{fn} {ln}",
        "email": f"{fn.lower()}.{ln.lower()}@meridian-health.org",
        "dept": dept,
        "role": "clinician" if dept in ("Emergency", "Radiology", "Cardiology") else "staff",
        "privileged": dept == "IT",
    })
VICTIM = employees[0]          # Mara Nguyen, Emergency clinician — phishing victim
employees[2]["privileged"] = True   # Priya Patel, IT admin

# --- Network -------------------------------------------------------------
network = {
    "subnets": [
        {"name": "DMZ", "cidr": "203.0.113.0/28", "vlan": 10},
        {"name": "CORP", "cidr": "10.20.0.0/16", "vlan": 20},
        {"name": "CLINICAL", "cidr": "10.30.0.0/16", "vlan": 30},
    ],
    "hosts": [
        {"ip": "203.0.113.10", "name": "portal-web", "subnet": "DMZ", "os": "Ubuntu 22.04",
         "services": [{"port": 443, "name": "patient-portal"}, {"port": 22, "name": "ssh"}]},
        {"ip": "203.0.113.11", "name": "vpn-gw", "subnet": "DMZ", "os": "VendorOS",
         "services": [{"port": 443, "name": "ssl-vpn"}]},
        {"ip": "10.20.1.10", "name": "dc01", "subnet": "CORP", "os": "Windows Server 2019",
         "services": [{"port": 389, "name": "ldap"}, {"port": 445, "name": "smb"}]},
        {"ip": "10.20.1.25", "name": "fileserver", "subnet": "CORP", "os": "Windows Server 2019",
         "services": [{"port": 445, "name": "smb"}]},
        {"ip": "10.20.5.40", "name": "ws-nguyen", "subnet": "CORP", "os": "Windows 11",
         "services": []},
        {"ip": "10.30.2.50", "name": "pacs", "subnet": "CLINICAL", "os": "Legacy Linux",
         "services": [{"port": 104, "name": "dicom"}, {"port": 23, "name": "telnet"}]},
        {"ip": "10.20.1.60", "name": "sql01", "subnet": "CORP", "os": "Windows Server 2019",
         "services": [{"port": 1433, "name": "mssql"}]},
    ],
}

# --- Emails (with the phishing campaign) ---------------------------------
emails = []
subjects = ["Shift schedule", "Lab results ready", "Cafeteria menu", "Policy update",
            "Parking notice", "CME reminder", "Patient transfer", "Payroll note"]
for i in range(14):
    sender = RNG.choice(employees)["email"]
    to = RNG.choice(employees)["email"]
    emails.append({
        "id": f"M{i+1:03d}", "from": sender, "to": to,
        "subject": RNG.choice(subjects), "channel": "email",
        "link": "", "malicious": False,
        "body": "Routine internal message. No action required.",
    })
# the breach email -> VICTIM (lookalike domain, urgency + authority, credential harvest link)
emails.append({
    "id": "M999", "from": "it-support@meridian-health-portal.com", "to": VICTIM["email"],
    "subject": "URGENT: Mailbox will be locked in 24 hours",
    "channel": "email",
    "link": "http://meridian-health-portal.com/owa/verify?u=mnguyen",
    "malicious": True,
    "body": ("This is the IT department. We detected a problem with your account. "
             "Your mailbox will be locked within 24 hours unless you verify immediately. "
             "Click the secure link and sign in to keep access."),
})

# --- Auth logs (password spray + the successful phished login) -----------
auth = []
ts = 1_750_000_000
for i in range(180):
    e = RNG.choice(employees)
    auth.append({"ts": ts, "user": e["email"].split("@")[0], "src_ip": "10.20.5." + str(RNG.randint(2, 200)),
                 "ok": RNG.random() > 0.05, "method": "vpn"})
    ts += RNG.randint(20, 120)
# password spray: one external IP, many users, many failures in a tight window
spray_ip = "198.51.100.77"
ts2 = 1_750_050_000
for u in [e["email"].split("@")[0] for e in employees]:
    for _ in range(6):
        auth.append({"ts": ts2, "user": u, "src_ip": spray_ip, "ok": False, "method": "vpn"})
        ts2 += 8
# the phished clinician logs in from an unusual location shortly after
auth.append({"ts": 1_750_051_000, "user": VICTIM["email"].split("@")[0],
             "src_ip": "198.51.100.77", "ok": True, "method": "vpn", "geo": "unusual"})

# --- Network connection logs (lateral movement from the phished workstation) ---
netlogs = []
t = 1_750_052_000
for _ in range(40):
    src = RNG.choice(["10.20.5." + str(RNG.randint(41, 199)), "10.20.1.25", "10.20.1.10"])
    dst = RNG.choice(["10.20.1.25", "10.20.1.10", "10.20.1.60"])
    netlogs.append({"ts": t, "src_ip": src, "dst_ip": dst, "dst_port": 445, "service": "smb", "ok": True})
    t += RNG.randint(30, 300)
# the pivot chain: compromised workstation -> fileserver -> domain controller, minutes after the phished login
netlogs.append({"ts": 1_750_051_200, "src_ip": "10.20.5.40", "dst_ip": "10.20.1.25",
                "dst_port": 445, "service": "smb", "ok": True})
netlogs.append({"ts": 1_750_051_260, "src_ip": "10.20.5.40", "dst_ip": "10.20.1.10",
                "dst_port": 389, "service": "ldap", "ok": True})

# --- Device (endpoint) process logs, with a malicious process on the compromised host ---
device_logs = []
BENIGN = ["explorer.exe", "chrome.exe", "outlook.exe", "svchost.exe", "teams.exe"]
for h in ["ws-nguyen", "dc01", "fileserver", "sql01"]:
    for i in range(5):
        device_logs.append({"host": h, "process": RNG.choice(BENIGN),
                             "hash": f"benign{RNG.randint(1000,9999)}", "signed": True,
                             "ts": 1_750_000_500 + i * 300})
ioc_hash = "a1c9f0e7malware"
ioc_process = "upd_svc.exe"
device_logs.append({"host": "ws-nguyen", "process": ioc_process, "hash": ioc_hash,
                     "signed": False, "ts": 1_750_051_300})

# --- Application / database logs, with an exfiltration transfer to an external host ---
app_logs = []
for i in range(30):
    app_logs.append({"ts": 1_750_052_000 + i * 60, "host": "sql01", "src_ip": "10.20.5." + str(RNG.randint(41, 199)),
                      "dst_ip": "10.20.1.60", "query": "SELECT * FROM appointments WHERE id=?",
                      "bytes_out": RNG.randint(500, 4000)})
exfil_dst_ip = "203.0.113.99"
exfil_bytes = 250_000_000
app_logs.append({"ts": 1_750_053_000, "host": "sql01", "src_ip": "10.20.1.60", "dst_ip": exfil_dst_ip,
                  "query": "SELECT * FROM patients", "bytes_out": exfil_bytes})

world = {
    "employees.json": employees,
    "network.json": network,
    "emails.json": emails,
    "auth_logs.json": auth,
    "network_logs.json": netlogs,
    "device_logs.json": device_logs,
    "app_logs.json": app_logs,
    "_meta.json": {"victim": VICTIM["email"], "spray_ip": spray_ip,
                   "phish_email_id": "M999", "lookalike_domain": "meridian-health-portal.com",
                   "compromised_host": "ws-nguyen",
                   "lateral_chain": ["ws-nguyen", "fileserver", "dc01"],
                   "ioc_hash": ioc_hash, "ioc_process": ioc_process,
                   "exfil_dst_ip": exfil_dst_ip, "exfil_bytes_threshold": 10_000_000},
}
for name, data in world.items():
    (HERE / name).write_text(json.dumps(data, indent=2), encoding="utf-8")
print(f"wrote {len(world)} world files to {HERE}")
