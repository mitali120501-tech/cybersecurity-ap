# Learning Objectives (LO) to Source Reference Matrix

This document maps the AP Cybersecurity learning objectives and topics to deep-study open resources, reference materials, and hands-on practice labs.

---

## Resource Legend
* **OST**: Open Security Training
* **MIT OCW**: MIT OpenCourseWare
* **OWASP**: Open Web Application Security Project
* **PSW**: PortSwigger Web Security Academy
* **NIST**: NIST online learning / guidance
* **Wikiversity**: Open learning pages
* **Cybrary**: Free content
* **SANS CA**: SANS Cyber Aces
* **GfG**: GeeksforGeeks reference reading

---

## Detailed Topic Mapping

### Unit 1: Introduction to Security

| LO Cluster | Best Deep Source | Reference Source | Practice Source | Why This Fits |
|---|---|---|---|---|
| Adversaries, motivations, threat landscape | **SANS CA** | **Wikiversity** | **Cybrary** | Clean intro to threat actors, motives, and basic security vocabulary. |
| Social engineering | **MIT OCW** | **GfG** | **Cybrary** | Good for understanding human-factor attacks and defensive mindset. |
| Password attacks and authentication basics | **SANS CA** | **NIST** | **Cybrary** | NIST gives the control logic; SANS/Cybrary give accessible depth. |
| Public Wi‑Fi, wireless attack ideas | **OST** | **NIST** | **Wikiversity** | OST is stronger on technical foundations; NIST frames risk and controls. |
| AI-assisted cyber attacks and defense | **MIT OCW** | **GfG** | **Cybrary** | Use as an emerging-threat topic with theory plus practical examples. |

### Unit 2: Securing Spaces

| LO Cluster | Best Deep Source | Reference Source | Practice Source | Why This Fits |
|---|---|---|---|---|
| CIA triad, risk, physical security foundations | **NIST** | **Wikiversity** | **SANS CA** | Best for security goals, control thinking, and risk framing. |
| Physical vulnerabilities and attacks | **MIT OCW** | **GfG** | **Cybrary** | Good for understanding how threats exploit real environments. |
| Physical protections and layered controls | **NIST** | **GfG** | **Wikiversity** | NIST is strongest for controls, policies, and structured defenses. |
| Detection in physical spaces | **NIST** | **Wikiversity** | **Cybrary** | Helps connect monitoring, alarms, logging, and response. |

### Unit 3: Securing Networks

| LO Cluster | Best Deep Source | Reference Source | Practice Source | Why This Fits |
|---|---|---|---|---|
| Network fundamentals, topology, protocol risk | **OST** | **MIT OCW** | **SANS CA** | Best combination for serious network-security understanding. |
| Network attacks, MITM, sniffing, DNS abuse | **OST** | **NIST** | **PSW** | NIST gives the defense lens; PSW gives applied security thinking. |
| Segmentation and isolation | **NIST** | **GfG** | **Cybrary** | Good for turning architecture into practical controls. |
| Firewalls and ACLs | **MIT OCW** | **NIST** | **SANS CA** | Strong for rules, filtering logic, and layered network defense. |
| IDS/IPS and attack detection | **OST** | **NIST** | **Cybrary** | Best for detecting patterns, logs, and incident-response flow. |

### Unit 4: Securing Devices

| LO Cluster | Best Deep Source | Reference Source | Practice Source | Why This Fits |
|---|---|---|---|---|
| Device vulnerabilities and malware | **OST** | **GfG** | **Cybrary** | Strong for endpoint threat understanding and defensive basics. |
| Authentication, MFA, least privilege | **NIST** | **Wikiversity** | **SANS CA** | NIST is best for authentication and access-control thinking. |
| Hardening and patching | **NIST** | **GfG** | **Cybrary** | Great for configuration, updates, and endpoint protection. |
| Endpoint detection and compromise indicators | **OST** | **NIST** | **PSW** | Useful for logs, telemetry, and response-oriented study. |

### Unit 5: Securing Applications and Data

| LO Cluster | Best Deep Source | Reference Source | Practice Source | Why This Fits |
|---|---|---|---|---|
| App vulnerabilities, input validation, XSS, SQLi | **OWASP** | **GfG** | **PSW** | This is the strongest web-app security combination. |
| Access control models, roles, permissions | **NIST** | **Wikiversity** | **Cybrary** | Best for policy-driven access control and governance concepts. |
| Encryption, hashing, crypto fundamentals | **MIT OCW** | **Deep readings** | **SANS CA** | Use open textbooks and reading lists for genuine depth. |
| Public-key cryptography, RSA, signatures, PKI | **MIT OCW** | **NIST** | **GfG** | Best mix for theory, standards, and quick revision. |
| Protecting and detecting app/data attacks | **OWASP** | **NIST** | **PSW** | Ideal for secure coding, monitoring, and hands-on web defense. |

---

## Lab and Practical Exercises Mapping

| AP LO Cluster | Deep Open Resource | Reference Source | Specific Lab / Exercise | GitHub / Open Repo |
|---|---|---|---|---|
| **Unit 1: Adversaries, social engineering, passwords, public Wi‑Fi, AI threats** | **SANS Cyber Aces** | **Wikiversity** | **Try Cyber micro-challenges** | **LabEx cybersecurity free tutorials** |
| **Unit 2: CIA triad, physical security, physical attacks, physical controls** | **NIST online learning content** | **GeeksforGeeks** | **NICE Challenge Project / Try Cyber tasks** | **CSIRT-MU educational resources list** |
| **Unit 3: Network vulnerabilities, segmentation, firewalls, IDS/IPS** | **Open Security Training** | **MIT OpenCourseWare** | **OverTheWire** | **CSIRT-MU edu-resources / awesome-free-cybersecurity** |
| **Unit 4: Device vulnerabilities, malware, authentication, hardening, endpoint detection** | **Cybrary free content** | **NIST** | **Cybersecurity-free-tutorials (LabEx)** | **LabEx hands-on labs repo** |
| **Unit 5: App vulnerabilities, access control, crypto, PKI, app/data detection** | **OWASP** | **PortSwigger Academy** | **PortSwigger labs** | **Cryptopals** |

### Recommended Lab Platforms

* **Social engineering / awareness**: Try Cyber micro-challenges.
* **Network and command-line security**: OverTheWire.
* **Web vulnerabilities**: PortSwigger Web Security Academy.
* **Crypto**: Cryptopals.
* **Broad beginner hands-on**: LabEx cybersecurity free tutorials.
* **Blue-team / detection practice**: LetsDefend resources list and NICE challenge material.

### Companion Resource Repositories
* **CSIRT-MU cybersecurity educational resources** (CSIRT-MU/edu-resources)
* **Awesome Free Cybersecurity** (her0marodeur/awesome-free-cybersecurity)
* **LetsDefend Free Cybersecurity Resources** (LetsDefend/Free-Cybersecurity-Resources)
* **LabEx free tutorials** (labex-labs/cybersecurity-free-tutorials)
