/**
 * forms.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and writes
 * gen/out/<unit>.forms.gs. Paste into script.google.com and run buildForms(). Creates one GRADED
 * Google Form quiz per topic (a "class") in your Drive, with answer keys + point values.
 */
var DATA = [
  {
    "topic": "2.1 Cyber Foundations",
    "unit": 2,
    "title": "2.1 Cyber Foundations - Quiz",
    "questions": [
      {
        "atom": "2.1.a",
        "type": "mcq",
        "prompt": "Which CIA pillar does encryption PRIMARILY protect?",
        "options": [
          "Availability",
          "Integrity",
          "Confidentiality",
          "Authentication"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Encryption transforms data so only authorized parties with the key can read it \u2014 this is confidentiality. It does not guarantee the data has not been modified (integrity) or that the system is reachable (availability)."
      },
      {
        "atom": "2.1.a",
        "type": "mcq",
        "prompt": "A ransomware attack encrypts all files on a hospital network and demands payment before restoring access. Which CIA pillar does this PRIMARILY violate?",
        "options": [
          "Confidentiality",
          "Integrity",
          "Availability",
          "Non-repudiation"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "The attack denies authorized users access to systems and data \u2014 that is an availability violation. The files are not leaked (confidentiality) or modified in content (integrity); they are simply made inaccessible."
      },
      {
        "atom": "2.1.a",
        "type": "mcq",
        "prompt": "An administrator notices that a financial report was silently edited after it was submitted. Which pillar was violated?",
        "options": [
          "Availability",
          "Integrity",
          "Confidentiality",
          "Redundancy"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Unauthorized modification of data is an integrity violation. Hashing and audit logs are the primary controls that would detect this."
      },
      {
        "atom": "2.1.a",
        "type": "multi",
        "prompt": "Which TWO controls are MOST directly used to protect integrity? Select all that apply.",
        "options": [
          "Cryptographic hashing",
          "DDoS mitigation",
          "Access control / audit logs",
          "Content-delivery network"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Hashing produces a fingerprint that changes if data is altered, detecting tampering. Audit logs and access control record who changed what and prevent unauthorized writes. DDoS mitigation and CDNs protect availability, not integrity."
      },
      {
        "atom": "2.1.a",
        "type": "short",
        "prompt": "Describe a scenario where strengthening confidentiality (e.g., full-disk encryption) creates an availability risk.",
        "options": [],
        "answer": null,
        "accept": [
          "key lost",
          "lose the key",
          "decryption fails",
          "key management",
          "forgotten key",
          "lost key",
          "inaccessible if key",
          "can't decrypt"
        ],
        "points": 1,
        "explain": "If the encryption key is lost or the key-management system fails, even authorized users cannot decrypt the data \u2014 a confidentiality control has caused an availability failure."
      },
      {
        "atom": "2.1.b",
        "type": "mcq",
        "prompt": "An attacker deploys ransomware to encrypt university databases and demands a Bitcoin payment in exchange for the key. Which category of threat actor does this most likely represent?",
        "options": [
          "Hacktivist",
          "Nation-state actor",
          "Script kiddie",
          "Cybercriminal"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "Cybercriminals are primarily motivated by financial gain. Ransomware attacks that demand payment are classic cybercriminal operations."
      },
      {
        "atom": "2.1.b",
        "type": "mcq",
        "prompt": "A quiet, long-duration network intrusion is discovered where custom malware has been slowly copying research emails over eight months. What style of campaign is this?",
        "options": [
          "Script kiddie attack",
          "Advanced Persistent Threat (APT)",
          "Hacktivist defacement",
          "Accidental insider leak"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "An Advanced Persistent Threat (APT) is a stealthy, high-capability, long-term campaign typically conducted by state-sponsored actors to gather intelligence or exfiltrate data without detection."
      },
      {
        "atom": "2.1.b",
        "type": "mcq",
        "prompt": "Which threat actor group is most likely to target an organization's public-facing website with defacement to promote an ideological cause?",
        "options": [
          "Nation-state actor",
          "Hacktivist",
          "Malicious insider",
          "Script kiddie"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Hacktivists are motivated by ideological or political goals and often conduct loud, highly visible attacks (like website defacement) to generate publicity for their cause."
      },
      {
        "atom": "2.1.b",
        "type": "multi",
        "prompt": "Which of the following are recognized sub-types of insider threats? Select all that apply.",
        "options": [
          "Script kiddies using shared credentials",
          "Negligent employees who accidentally leak files",
          "Disgruntled workers seeking revenge",
          "Malicious employees acting for financial gain"
        ],
        "answer": [
          1,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Insider threats include malicious insiders (seeking financial or other gains), disgruntled employees (seeking revenge), and negligent insiders (who cause accidental leaks or security failures)."
      },
      {
        "atom": "2.1.b",
        "type": "short",
        "prompt": "What term is used to describe a low-skilled attacker who relies on pre-built, publicly available tools and scripts to launch attacks?",
        "options": [],
        "answer": null,
        "accept": [
          "script kiddie",
          "script kiddies",
          "script-kiddie"
        ],
        "points": 1,
        "explain": "A script kiddie is an attacker who lacks the skill to write custom exploits and instead runs pre-made scripts or software developed by others."
      },
      {
        "atom": "2.1.c",
        "type": "mcq",
        "prompt": "An organization decides to buy cyber insurance to cover potential losses from ransomware attacks. Which risk treatment strategy does this represent?",
        "options": [
          "Mitigation",
          "Transfer",
          "Acceptance",
          "Avoidance"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Risk transference shifts the financial burden of a risk to a third party, such as an insurance company or outsourced provider."
      },
      {
        "atom": "2.1.c",
        "type": "mcq",
        "prompt": "A database containing public marketing materials is deemed to have a low risk score. The IT team decides not to install any additional security controls for it because the cost of controls exceeds the value of the database. What is this strategy?",
        "options": [
          "Mitigation",
          "Transfer",
          "Acceptance",
          "Avoidance"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "Risk acceptance means acknowledging the risk but taking no active measures to reduce it, which is appropriate for low-value assets where controls are too costly."
      },
      {
        "atom": "2.1.c",
        "type": "mcq",
        "prompt": "To prevent unauthorized access to its payment system, a school decides to stop storing credit card data entirely, outsourcing all payment processing to a verified third-party website. What is this strategy?",
        "options": [
          "Mitigation",
          "Transfer",
          "Acceptance",
          "Avoidance"
        ],
        "answer": 4,
        "accept": [],
        "points": 1,
        "explain": "Risk avoidance involves changing plans or processes to completely eliminate the activity that creates the risk, thereby removing the threat entirely."
      },
      {
        "atom": "2.1.c",
        "type": "mcq",
        "prompt": "If a security threat has a Likelihood score of 4 (High) and an Impact score of 3 (Medium), what is the calculated Risk Score?",
        "options": [
          "7",
          "1",
          "12",
          "1.33"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "Risk Score is calculated by multiplying Likelihood by Impact. Here, 4 * 3 = 12."
      },
      {
        "atom": "2.1.c",
        "type": "short",
        "prompt": "What term is used to describe any security control that is implemented to reduce either the likelihood or the impact of a risk?",
        "options": [],
        "answer": null,
        "accept": [
          "mitigation",
          "mitigate",
          "risk mitigation"
        ],
        "points": 1,
        "explain": "Mitigation (or risk reduction) is the practice of applying controls to lower the probability or consequences of an incident."
      }
    ]
  },
  {
    "topic": "2.2 Physical Vulnerabilities and Attacks",
    "unit": 2,
    "title": "2.2 Physical Vulnerabilities and Attacks - Quiz",
    "questions": [
      {
        "atom": "2.2.a",
        "type": "mcq",
        "prompt": "An attacker carries boxes to appear busy and follows an employee through a badge-reader door without swiping. This is BEST described as:",
        "options": [
          "Piggybacking",
          "Tailgating",
          "RFID cloning",
          "Bump keying"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Tailgating = following an authorized person through a secured entry without the authorized person's knowledge or consent. The employee did not knowingly allow entry."
      },
      {
        "atom": "2.2.a",
        "type": "mcq",
        "prompt": "Which physical attack leaves evidence in a badge-access log that looks identical to a legitimate single entry?",
        "options": [
          "Lock picking",
          "Bump keying",
          "Tailgating",
          "RFID jamming"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Both tailgating and piggybacking produce only one badge-swipe event in the log even though two people passed through. Lock picking and bump keying bypass the reader entirely."
      },
      {
        "atom": "2.2.a",
        "type": "multi",
        "prompt": "Select ALL techniques that can grant physical access WITHOUT the correct badge credential.",
        "options": [
          "Tailgating",
          "RFID badge cloning",
          "Multi-factor authentication",
          "Lock picking"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Tailgating bypasses the reader socially; RFID cloning replays a copied credential; lock picking bypasses the lock mechanically. MFA is a defensive control, not an attack."
      },
      {
        "atom": "2.2.a",
        "type": "short",
        "prompt": "A building access log shows badge ID 1042 swiping door D1 at 09:00:02 and door D2 (40 meters away) at 09:00:05. Why is this record suspicious?",
        "options": [],
        "answer": null,
        "accept": [
          "impossible",
          "too fast",
          "three seconds",
          "cannot walk",
          "physically impossible",
          "speed"
        ],
        "points": 1,
        "explain": "Three seconds is insufficient to walk 40 meters; this suggests the badge was passed to a second person, a replay attack, or a log integrity issue."
      },
      {
        "atom": "2.2.a",
        "type": "mcq",
        "prompt": "Older 125 kHz HID proximity cards are especially vulnerable to which attack?",
        "options": [
          "Bump keying",
          "RFID cloning",
          "Lock shimming",
          "Tailgating"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "125 kHz proximity cards broadcast their ID without cryptographic protection; a hidden reader can capture and clone them in seconds."
      },
      {
        "atom": "2.2.a",
        "type": "short",
        "prompt": "Name the physical security control that uses two interlocked doors to prevent a second person from following through a secured entry.",
        "options": [],
        "answer": null,
        "accept": [
          "mantrap",
          "man trap",
          "airlock",
          "sally port"
        ],
        "points": 1,
        "explain": "A mantrap (also called an airlock or sally port) keeps one door locked until the first closes, eliminating the physical opportunity for tailgating."
      },
      {
        "atom": "2.2.b",
        "type": "mcq",
        "prompt": "Why do data centers use clean-agent fire suppression (e.g., FM-200, inert gas) instead of water sprinklers?",
        "options": [
          "Clean-agent systems are cheaper to install",
          "Water sprinklers would themselves destroy the electronics they are meant to protect",
          "Clean-agent systems put out fires faster than water in all cases",
          "Fire codes prohibit water sprinklers in any commercial building"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Water-based sprinklers short-circuit and corrode electronics, so they would cause the same loss the fire threatens. Clean-agent systems suppress fire by removing oxygen or interrupting combustion without wetting equipment."
      },
      {
        "atom": "2.2.b",
        "type": "mcq",
        "prompt": "A server room's temperature sensor and humidity sensor both cross their warning thresholds at the same time. What does this combined pattern most likely indicate?",
        "options": [
          "A single faulty sensor",
          "A failing or overloaded HVAC (cooling) system",
          "A tailgating attempt",
          "A power surge"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Rising temperature together with drifting humidity is the classic signature of an HVAC failure, since the same cooling system regulates both."
      },
      {
        "atom": "2.2.b",
        "type": "multi",
        "prompt": "Which TWO controls directly address power-related environmental risk? Select all that apply.",
        "options": [
          "Uninterruptible power supply (UPS)",
          "Clean-agent fire suppression",
          "Backup generator with N+1 redundancy",
          "Raised flooring"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "A UPS bridges short outages/dips, and a redundant generator covers longer outages. Fire suppression addresses fire risk; raised flooring addresses water/flood risk."
      },
      {
        "atom": "2.2.b",
        "type": "short",
        "prompt": "Why is raised flooring used as a control against water/flood risk in a data center?",
        "options": [],
        "answer": null,
        "accept": [
          "elevate",
          "elevates equipment",
          "above the slab",
          "keeps equipment off the floor",
          "raises equipment above water level",
          "above floor level"
        ],
        "points": 1,
        "explain": "Raised flooring physically elevates equipment above the slab, so a shallow flood or leak does not immediately reach the hardware."
      },
      {
        "atom": "2.2.b",
        "type": "mcq",
        "prompt": "Why should environmental risks (power, HVAC, fire, water) be analyzed with the same rigor as a targeted cyberattack?",
        "options": [
          "They are legally required to be reported the same way",
          "They can produce the same availability or integrity loss as a targeted attack, even without an adversary",
          "They are actually more common than cyberattacks in every organization",
          "Insurance companies require it"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The CIA triad does not care whether the cause was malicious; a power failure, fire, or flood can take systems offline or corrupt data just as effectively as an attacker would."
      },
      {
        "atom": "2.2.c",
        "type": "mcq",
        "prompt": "What is the single most effective control against data exposure from a STOLEN laptop?",
        "options": [
          "A strong login password",
          "A Kensington cable lock",
          "Full-disk encryption",
          "An asset tag"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "A login password only protects the normal OS boot path; an attacker with physical possession can often boot from external media and read the disk directly. Full-disk encryption makes the drive's contents unreadable without the key even if removed."
      },
      {
        "atom": "2.2.c",
        "type": "mcq",
        "prompt": "What distinguishes an evil-maid attack from ordinary device theft?",
        "options": [
          "It always involves a hotel employee specifically",
          "The device is covertly tampered with and returned, so the owner does not know anything happened",
          "It only targets mobile phones, not laptops",
          "It requires no physical access at all"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The defining feature of an evil-maid attack is that the attacker briefly accesses the device, tampers with it (e.g., a fake boot loader that captures the disk-encryption password), and restores its appearance \u2014 the owner has no idea the device was compromised."
      },
      {
        "atom": "2.2.c",
        "type": "multi",
        "prompt": "Which TWO of the following are physical/behavioral signs that a device tampering incident may have occurred? Select all that apply.",
        "options": [
          "A tamper-evident seal shows a torn or VOID pattern",
          "The device's login password was recently changed by the owner",
          "An unfamiliar dongle is found plugged into the keyboard port",
          "The device was rebooted after a routine software update"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "A broken tamper-evident seal is direct physical evidence of tampering, and an unfamiliar USB implant (like a keylogger dongle) is a classic hardware-tampering sign. A user-initiated password change or a routine update reboot are normal, expected activity."
      },
      {
        "atom": "2.2.c",
        "type": "short",
        "prompt": "Why can a tampering incident still be a risk even if the tamper-evident seal is intact?",
        "options": [],
        "answer": null,
        "accept": [
          "usb implant",
          "does not require opening",
          "external device",
          "peripheral",
          "doesn't require opening the case",
          "rogue usb",
          "without opening the enclosure"
        ],
        "points": 1,
        "explain": "Some tampering, such as plugging in a rogue USB keylogger or malicious peripheral, does not require opening the device's enclosure at all, so an intact seal does not rule out tampering."
      },
      {
        "atom": "2.2.c",
        "type": "mcq",
        "prompt": "A stolen laptop was encrypted, contained sensitive data, and was not reported missing for 60 hours. Per this atom's triage rules, what risk level should this incident receive?",
        "options": [
          "LOW",
          "MEDIUM",
          "HIGH",
          "Cannot be determined"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Encrypted (not HIGH), but sensitive data plus more than 48 hours since the last check triggers the MEDIUM rule \u2014 the long detection delay raises risk even though the disk itself is protected."
      }
    ]
  },
  {
    "topic": "2.3 Protecting Physical Spaces",
    "unit": 2,
    "title": "2.3 Protecting Physical Spaces - Quiz",
    "questions": [
      {
        "atom": "2.3.a",
        "type": "mcq",
        "prompt": "An administrator wants to prevent tailgating (where an unauthorized person follows an authorized person through a door). Which of the following physical access controls is the most effective solution for this specific threat?",
        "options": [
          "A high-security biometric fingerprint scanner",
          "A physical keyed deadbolt lock",
          "A mantrap (access vestibule) with interlocked doors",
          "An RFID badge reader with real-time audit logging"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "A mantrap features two interlocked doors where the second door cannot open until the first door closes, ensuring that only one person (or one authenticated party) can pass through per cycle, directly preventing tailgating. Badge readers and biometrics authenticate identity but do not physically block tailgating."
      },
      {
        "atom": "2.3.a",
        "type": "multi",
        "prompt": "Which of the following are distinct security advantages of an electronic RFID badge system over traditional mechanical keyed locks? (Select all that apply)",
        "options": [
          "The ability to instantly revoke a user's access credentials in a central database without replacing physical hardware.",
          "Complete immunity to credential cloning and signal sniffing attacks.",
          "Automatic generation of an audit trail showing the timestamp and identity associated with each entry.",
          "Independence from electrical power sources and network connectivity."
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Electronic RFID badge systems allow administrators to revoke credentials instantly in a database, rendering the physical badge useless immediately. They also log each access event, creating a digital audit trail. However, they are vulnerable to signal cloning and generally rely on power and network connectivity."
      },
      {
        "atom": "2.3.a",
        "type": "short",
        "prompt": "What is the common biometric performance metric that measures the probability that a system will incorrectly grant access to an unauthorized user?",
        "options": [],
        "answer": null,
        "accept": [
          "false acceptance rate",
          "far",
          "false acceptance"
        ],
        "points": 1,
        "explain": "The False Acceptance Rate (FAR) is the probability that a biometric security system will incorrectly authorize an unauthorized person."
      },
      {
        "atom": "2.3.b",
        "type": "mcq",
        "prompt": "A facility relies entirely on CCTV cameras with no guards, alarms, or locks. Which statement BEST describes the limitation of this setup?",
        "options": [
          "CCTV cannot record video at night under any circumstances",
          "CCTV is a detective control; it can record an intrusion but cannot physically stop it",
          "CCTV signals cannot be viewed remotely without a VCR",
          "CCTV always requires a dedicated coaxial cable to function"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Cameras document events (detective) but do not themselves prevent an intruder from breaching a fence or door; that requires preventive controls like locks and fencing plus a response process."
      },
      {
        "atom": "2.3.b",
        "type": "mcq",
        "prompt": "An organization replaces its analog coaxial CCTV system with networked IP cameras. What is the PRIMARY new risk introduced by this upgrade?",
        "options": [
          "IP cameras cannot record footage for later review",
          "IP cameras are now exposed to network-based attacks such as credential stuffing or firmware exploits",
          "IP cameras require more physical cabling than analog systems",
          "IP cameras cannot support motion detection or analytics"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Because IP cameras are addressable network devices, they inherit cyber risks (port scanning, default credentials, unencrypted RTSP sniffing, DoS) that an isolated analog coaxial loop is immune to."
      },
      {
        "atom": "2.3.b",
        "type": "multi",
        "prompt": "Which of the following are recommended mitigations for logical vulnerabilities in an IP camera network? Select ALL that apply.",
        "options": [
          "Isolate cameras on a dedicated VLAN separate from general office traffic",
          "Leave factory default admin credentials unchanged so support technicians can log in easily",
          "Encrypt video streams in transit and at rest",
          "Apply firmware updates to camera devices regularly"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "VLAN isolation, encryption, and firmware patching all reduce the attack surface. Leaving default credentials unchanged is the opposite of a mitigation \u2014 it is one of the most common ways attackers take over IP cameras."
      },
      {
        "atom": "2.3.b",
        "type": "short",
        "prompt": "Give the term for an area within or around a facility that is not visible to any surveillance camera.",
        "options": [],
        "answer": null,
        "accept": [
          "blind spot",
          "blindspot"
        ],
        "points": 1,
        "explain": "A blind spot is any unmonitored area; designers use overlapping fields of view between cameras to eliminate them."
      },
      {
        "atom": "2.3.b",
        "type": "mcq",
        "prompt": "A security team watches live CCTV feeds on a monitor wall and dispatches a guard the moment they see a fence breach in progress. This is an example of:",
        "options": [
          "Passive monitoring",
          "Active monitoring",
          "Thermal imaging",
          "Anti-passback"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Active monitoring means personnel watch live feeds in real time and can respond to an incident as it happens, unlike passive monitoring, which only reviews recorded footage after the fact."
      },
      {
        "atom": "2.3.b",
        "type": "mcq",
        "prompt": "Why is passive-only monitoring (recording footage for later review, with no live viewing) considered insufficient on its own for stopping an attack in progress?",
        "options": [
          "Passive monitoring uses more storage than active monitoring",
          "Passive monitoring only produces footage that is reviewed after an incident already occurred, so it cannot interrupt the attack itself",
          "Passive monitoring cannot be combined with thermal cameras",
          "Passive monitoring requires a live guard to be present at all times"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Passive/recorded monitoring is valuable for forensic investigation after the fact, but because no one is watching in real time, it does nothing to interrupt or prevent an attack while it is happening."
      },
      {
        "atom": "2.3.b",
        "type": "short",
        "prompt": "Name the camera type that can be remotely swept across a wide area but temporarily creates a blind spot on the side it is not currently pointed toward.",
        "options": [],
        "answer": null,
        "accept": [
          "ptz",
          "pan-tilt-zoom",
          "pan tilt zoom camera"
        ],
        "points": 1,
        "explain": "A Pan-Tilt-Zoom (PTZ) camera offers wide coverage over time but, at any given instant, is only pointed at part of its range \u2014 the rest is a temporary blind spot."
      },
      {
        "atom": "2.3.c",
        "type": "mcq",
        "prompt": "A guard at the reception desk denies entry to a visitor whose credentials look valid but whose story about their visit does not hold together under questioning. Which guard function does this best illustrate?",
        "options": [
          "Patrol",
          "Reception and access verification",
          "Response",
          "Visitor logging"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Checking credentials and probing an inconsistent story at an entry point is the reception/access-verification role \u2014 something an automated badge reader cannot do."
      },
      {
        "atom": "2.3.c",
        "type": "multi",
        "prompt": "Which of the following are examples of a guard's response function? Select ALL that apply.",
        "options": [
          "Physically investigating after a door sensor alarm fires",
          "Walking a randomized route through the facility each shift",
          "Responding in person when a camera detects motion in a restricted area after hours",
          "Recording a visitor's name and sponsor in a log at the front desk"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Response means physically investigating triggered alarms or detected motion. Randomized patrol routes are the patrol function, and recording visitor names is visitor-log administration, not response."
      },
      {
        "atom": "2.3.c",
        "type": "mcq",
        "prompt": "A facility relies only on a badge reader at its single entrance. According to the defense-in-depth principle, what is the main weakness of this setup?",
        "options": [
          "Badge readers are always unreliable hardware",
          "An attacker only needs to defeat one control (a cloned or stolen badge) to succeed",
          "Badge readers cannot log entry times",
          "Badge readers require a network connection to function"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "With a single control layer, defeating that one layer is sufficient for an attacker. Defense-in-depth requires multiple independent categories so no single failure grants access."
      },
      {
        "atom": "2.3.c",
        "type": "mcq",
        "prompt": "Why does adding a second security guard to the same reception desk NOT raise a facility's depth score?",
        "options": [
          "Guards are never counted toward depth score",
          "Two guards in the same personnel role duplicate an existing category rather than covering a new one",
          "Depth score only counts electronic controls",
          "A second guard actually lowers the depth score"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Depth score counts distinct control categories, not total layers. A redundant personnel layer adds cost without closing a new gap that a different category (e.g., electronic or barrier) would close."
      },
      {
        "atom": "2.3.c",
        "type": "multi",
        "prompt": "Which of the following are true about mantraps? Select ALL that apply.",
        "options": [
          "A mantrap uses two interlocking doors to prevent more than one person entering at a time",
          "A mantrap by itself eliminates the need for any guard verification",
          "A mantrap is most effective when paired with a guard who verifies identity on the far side",
          "A mantrap is a barrier-category control"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Mantraps are physical barrier controls that stop piggybacking, but they still benefit from a guard verifying identity in case of system error or ambiguous cases \u2014 they do not eliminate the value of human verification."
      },
      {
        "atom": "2.3.c",
        "type": "short",
        "prompt": "Name the practice of following an authorized person through a controlled door without presenting your own credential.",
        "options": [],
        "answer": null,
        "accept": [
          "tailgating",
          "piggybacking"
        ],
        "points": 1,
        "explain": "Tailgating (also called piggybacking) is entering behind an authorized person without independently badging or verifying in."
      },
      {
        "atom": "2.3.c",
        "type": "mcq",
        "prompt": "A visitor log records who entered a facility, their sponsor, and their arrival/departure times. Why is a visitor log alone NOT sufficient physical security?",
        "options": [
          "It is a deterrent and audit tool, not a barrier that stops unauthorized access in the moment",
          "Visitor logs are illegal to keep under most privacy laws",
          "Visitor logs cannot record timestamps accurately",
          "Visitor logs replace the need for an escort policy entirely"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "A visitor log creates accountability and an audit trail after the fact, but it does not physically prevent an unauthorized action from happening \u2014 it must be paired with escort policies and access controls."
      },
      {
        "atom": "2.3.d",
        "type": "mcq",
        "prompt": "Why do data centers use clean-agent fire suppression (such as FM-200) instead of standard water sprinklers?",
        "options": [
          "Clean-agent systems are cheaper to install than sprinklers",
          "Water sprinklers destroy electronics on contact, even during a false activation",
          "Clean-agent systems require no maintenance",
          "Water sprinklers are illegal in commercial buildings"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Water damages electronics immediately, and even a false sprinkler activation can write off an entire server room. Clean-agent systems extinguish fire without residue or equipment damage."
      },
      {
        "atom": "2.3.d",
        "type": "mcq",
        "prompt": "A total utility power outage occurs. Which device responds first, within milliseconds, to keep servers running?",
        "options": [
          "Backup generator",
          "Managed PDU",
          "UPS (Uninterruptible Power Supply)",
          "VESDA smoke detector"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "A UPS is a battery bank that responds in milliseconds, far faster than a generator can start, bridging the gap until the generator stabilizes or power is restored."
      },
      {
        "atom": "2.3.d",
        "type": "multi",
        "prompt": "Which of the following are functions of a backup generator in a data center power design? Select ALL that apply.",
        "options": [
          "Provides extended runtime (hours to days) once started and stabilized",
          "Responds within milliseconds of an outage, faster than a UPS",
          "Typically starts and stabilizes within about 10 to 30 seconds",
          "Is sometimes deployed in N+1 or 2N redundant configurations"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Generators provide long runtime after a 10-30 second start delay, and critical facilities often run them in N+1 or 2N redundant configurations. A UPS, not a generator, is the millisecond-response layer."
      },
      {
        "atom": "2.3.d",
        "type": "mcq",
        "prompt": "What is the purpose of hot aisle / cold aisle containment in a server room?",
        "options": [
          "It reduces the noise level of HVAC equipment",
          "It prevents hot exhaust air from mixing with cool intake air, improving cooling efficiency and preventing hot spots",
          "It replaces the need for a fire suppression system",
          "It increases humidity to prevent electrostatic discharge"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Physical containment (curtains, doors, or roof panels) keeps cool intake air and hot exhaust air separated so cooling equipment can work efficiently and hot spots do not form."
      },
      {
        "atom": "2.3.d",
        "type": "mcq",
        "prompt": "What does N+1 redundancy mean when applied to HVAC or power systems in a data center?",
        "options": [
          "There is exactly enough capacity to meet current load with no margin",
          "At least one extra unit of capacity exists beyond the minimum required, so a single unit failure does not cause an outage",
          "Two completely separate, independently powered facilities are built",
          "Redundant systems are tested once during initial installation only"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "N+1 redundancy means one extra unit of critical capacity (a spare generator, UPS, or HVAC unit) exists beyond the minimum needed, so a single failure does not cause a service outage."
      },
      {
        "atom": "2.3.d",
        "type": "short",
        "prompt": "Name the early-warning smoke detection system that continuously samples air and can detect smoke particles well before a standard ionization detector would trigger.",
        "options": [],
        "answer": null,
        "accept": [
          "vesda",
          "very early smoke detection apparatus",
          "very early smoke detection"
        ],
        "points": 1,
        "explain": "VESDA (Very Early Smoke Detection Apparatus) samples air continuously, giving operators minutes of warning instead of seconds."
      },
      {
        "atom": "2.3.d",
        "type": "mcq",
        "prompt": "A managed PDU (Power Distribution Unit) provides which capability that a basic power strip does not?",
        "options": [
          "It generates its own backup power during an outage",
          "It cools the rack it is installed in",
          "It allows remote monitoring of per-outlet current and remote power cycling of individual devices",
          "It suppresses fire at the rack level"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "A managed PDU supports remote monitoring and per-outlet control, allowing staff to remotely reboot a locked-up device without physically entering the restricted room."
      }
    ]
  },
  {
    "topic": "2.4 Detecting Physical Attacks",
    "unit": 2,
    "title": "2.4 Detecting Physical Attacks - Quiz",
    "questions": [
      {
        "atom": "2.4.a",
        "type": "mcq",
        "prompt": "An access log shows badge #1042 granted entry to the server room at 02:17 on a Saturday. What is the PRIMARY concern?",
        "options": [
          "The badge reader malfunctioned overnight",
          "After-hours access to a restricted area by a valid credential",
          "The SIEM platform failed to generate an alert",
          "Anti-passback was not enabled on that reader"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "After-hours valid access to a restricted door is an alert-worthy anomaly regardless of credential validity \u2014 it may indicate a stolen or cloned badge."
      },
      {
        "atom": "2.4.a",
        "type": "multi",
        "prompt": "Which of the following log patterns are direct indicators of a potential physical security breach? Select ALL that apply.",
        "options": [
          "Seven ACCESS DENIED events for badge #0099 within 45 seconds",
          "Badge #0210 granted at lobby at 08:32, then at server room at 08:34",
          "Badge #0210 granted at lobby at 08:32, then at data center 40 miles away at 08:45",
          "Badge #0055 granted at lobby at 09:05 on a Tuesday"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Seven denials in 45 seconds is a repeated-denial burst (rule 0). The same badge appearing 40 miles away within 13 minutes is a location inconsistency (rule 2). The other events are normal."
      },
      {
        "atom": "2.4.a",
        "type": "mcq",
        "prompt": "What does the anti-passback feature in an access control system detect?",
        "options": [
          "Intrusions through windows and emergency exits",
          "A credential being used to enter without a prior exit record, suggesting badge sharing",
          "After-hours access by cleaning staff",
          "Repeated failed attempts on a single reader"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Anti-passback tracks entry/exit state per credential. A badge that enters twice without an exit in between triggers an alert, indicating the badge may have been passed to a second person."
      },
      {
        "atom": "2.4.a",
        "type": "short",
        "prompt": "Name the type of platform that aggregates access logs from multiple readers and applies detection rules in real time.",
        "options": [],
        "answer": null,
        "accept": [
          "siem",
          "security information and event management",
          "siem platform"
        ],
        "points": 1,
        "explain": "A SIEM (Security Information and Event Management) platform centralizes log data and evaluates rules to generate alerts."
      },
      {
        "atom": "2.4.a",
        "type": "mcq",
        "prompt": "Why are physical access logs described as a detective control rather than a preventive control?",
        "options": [
          "They require a human analyst to be watched at all times",
          "They record events after they occur and help discover breaches rather than block them",
          "They are only useful during forensic investigation, not real-time monitoring",
          "They replace the need for badge readers and cameras"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Detective controls identify that something happened; preventive controls stop it from happening. Logs record events after the fact, limiting discovery time rather than preventing entry."
      },
      {
        "atom": "2.4.b",
        "type": "mcq",
        "prompt": "A homeowner arms their system in ARMED_AWAY mode and the front-door contact sensor trips 10 seconds later while they are still walking out. What should happen?",
        "options": [
          "The panel immediately dispatches police",
          "The trip is treated as expected behavior because it falls within the exit delay",
          "The siren sounds locally but the sensor is permanently disabled",
          "The system automatically switches to ARMED_STAY"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The exit delay gives the occupant a grace period to leave after arming; a trip inside that window is expected, not an intrusion."
      },
      {
        "atom": "2.4.b",
        "type": "mcq",
        "prompt": "Why is an armed alarm system classified as a detective control rather than a preventive control?",
        "options": [
          "It requires a monthly monitoring fee",
          "It only works when connected to the internet",
          "It notices and reports an intrusion in progress but cannot physically stop entry",
          "It replaces the need for door locks entirely"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "An alarm can only detect and respond to an event that is already happening; it does not create a physical barrier the way a lock does."
      },
      {
        "atom": "2.4.b",
        "type": "multi",
        "prompt": "Which of the following are true about panic/duress buttons? Select ALL that apply.",
        "options": [
          "They are always triggered by a burglary in progress",
          "They can be used for personal-safety emergencies unrelated to a break-in",
          "They bypass normal arm-state checks",
          "They typically escalate straight to dispatch without cross-zone verification"
        ],
        "answer": [
          1,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Panic buttons are general duress signals (medical emergency, threat, robbery, etc.), work regardless of arm state, and escalate directly to dispatch since a human deliberately triggered them."
      },
      {
        "atom": "2.4.b",
        "type": "mcq",
        "prompt": "What is the purpose of cross-zone verification in an alarm system?",
        "options": [
          "To require two independent sensors/zones to trip within a short window before treating the event as high-confidence",
          "To disable sensors that trip too often",
          "To extend the exit delay automatically",
          "To identify which employee armed the system"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "Cross-zone verification reduces false dispatches by requiring corroboration from a second independent sensor or zone before an event is treated as a likely real intrusion."
      },
      {
        "atom": "2.4.b",
        "type": "short",
        "prompt": "Name the alarm system component that is a staffed facility receiving panel signals and deciding whether to contact police.",
        "options": [],
        "answer": null,
        "accept": [
          "monitoring center",
          "central station",
          "monitoring station",
          "central monitoring station"
        ],
        "points": 1,
        "explain": "The monitoring / central station receives the signal, attempts verification, and dispatches when warranted."
      },
      {
        "atom": "2.4.b",
        "type": "mcq",
        "prompt": "A door contact sensor trips 900 seconds after the system was armed, with no other zone corroborating the event within the verification window. How should this be classified?",
        "options": [
          "SUPPRESSED",
          "FALSE_ALARM",
          "LOCAL_ONLY",
          "DISPATCH"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Well past the exit delay, so it is a real trip \u2014 but with no cross-zone corroboration it stays LOCAL_ONLY rather than auto-escalating to dispatch."
      },
      {
        "atom": "2.4.c",
        "type": "mcq",
        "prompt": "What does a passive infrared (PIR) sensor actually detect?",
        "options": [
          "A reflected microwave signal bounced off a moving object",
          "A change in infrared (heat) radiation across segments of its field of view",
          "The exact body temperature of anyone in the room",
          "Sound waves generated by footsteps"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "PIR sensors are passive \u2014 they emit no energy \u2014 and detect a change (delta) in infrared radiation as a heat source moves across detection segments, not an absolute temperature reading."
      },
      {
        "atom": "2.4.c",
        "type": "mcq",
        "prompt": "A microwave motion sensor detects movement using which underlying physics principle?",
        "options": [
          "Doppler shift in a reflected signal",
          "Infrared radiation change",
          "Barometric pressure change",
          "Capacitive touch sensing"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "Microwave (and ultrasonic) sensors emit a signal and measure the frequency shift \u2014 Doppler shift \u2014 in the reflection caused by a moving object."
      },
      {
        "atom": "2.4.c",
        "type": "mcq",
        "prompt": "Why do dual-technology sensors (PIR + microwave) reduce false positives compared to a single-technology sensor?",
        "options": [
          "They have a wider detection cone than any single sensor",
          "They require both technologies to indicate motion at roughly the same time (AND-logic), and the two technologies' false-trigger causes rarely overlap",
          "They are more expensive, which guarantees higher build quality",
          "They ignore all heat sources entirely"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Dual-tech sensors use AND-logic: both elements must agree. Since a PIR false-positive cause (e.g. sunlight) rarely also produces a Doppler shift, and a microwave false-positive cause (e.g. vibration) rarely also produces an infrared delta, requiring both sharply cuts nuisance alerts."
      },
      {
        "atom": "2.4.c",
        "type": "multi",
        "prompt": "Which of the following are known causes of motion-sensor false positives? Select ALL that apply.",
        "options": [
          "Sunlight moving across a window",
          "A person walking directly toward the sensor",
          "HVAC vent airflow",
          "A pet moving through the room"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Sunlight, HVAC airflow, and pets are all classic false-positive causes for motion sensors. A person walking through the zone is exactly the true detection the sensor exists to catch."
      },
      {
        "atom": "2.4.c",
        "type": "mcq",
        "prompt": "A dual-technology sensor reports: PIR element cause = 'hvac_airflow', microwave element cause = 'person'. What should the system conclude?",
        "options": [
          "TRUE DETECTION, because the microwave element saw a person",
          "FALSE POSITIVE, because AND-logic requires both elements to independently indicate a person, and the PIR element's cause is a known false-positive",
          "TRUE DETECTION, because at least one element always overrides the other",
          "The event should be discarded and never logged"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Dual-tech AND-logic requires BOTH elements to agree the cause is a genuine person. Since the PIR element's cause is HVAC airflow (a known false-positive cause), the event is a false positive even though the microwave element reported a person."
      },
      {
        "atom": "2.4.c",
        "type": "mcq",
        "prompt": "What is the main risk of setting a motion sensor's sensitivity too low?",
        "options": [
          "It will trigger constantly on pets and insects",
          "It may miss a genuine slow or partial intrusion, such as someone reaching through a cracked window",
          "It will draw more electrical power",
          "It will stop working entirely after a few weeks"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Lowering sensitivity suppresses nuisance triggers, but it also raises the threshold for detecting real motion, which can cause a genuine slow or partial intrusion to go undetected."
      },
      {
        "atom": "2.4.c",
        "type": "short",
        "prompt": "Name the term for the limited field of view a motion sensor can actually observe, outside of which (or behind an obstruction) it cannot detect motion.",
        "options": [],
        "answer": null,
        "accept": [
          "detection cone",
          "coverage pattern",
          "field of view",
          "coverage cone"
        ],
        "points": 1,
        "explain": "A sensor's detection cone (or coverage pattern) is analogous to a camera's field of view \u2014 anything outside it is a blind spot."
      }
    ]
  }
];

function buildForms() {
  DATA.forEach(function (f) {
    var form = FormApp.create(f.title);
    form.setIsQuiz(true);
    form.setDescription("AP Cybersecurity - Unit " + f.unit + " - auto-generated graded quiz.");
    f.questions.forEach(function (q) {
      if (q.type === "mcq" || q.type === "multi") {
        var item = (q.type === "mcq") ? form.addMultipleChoiceItem() : form.addCheckboxItem();
        item.setTitle("[" + q.atom + "] " + q.prompt).setPoints(q.points || 1);
        var ans = (q.type === "mcq") ? [q.answer] : (q.answer || []);
        var choices = q.options.map(function (opt, idx) {
          return item.createChoice(opt, ans.indexOf(idx) !== -1);
        });
        item.setChoices(choices);
        if (q.explain) item.setFeedbackForIncorrect(FormApp.createFeedback().setText(q.explain).build());
      } else { // short
        var ti = form.addTextItem();
        ti.setTitle("[" + q.atom + "] " + q.prompt).setPoints(q.points || 1);
        if (q.accept && q.accept.length) {
          ti.setGeneralFeedback(FormApp.createFeedback().setText("Accepted: " + q.accept.join(", ")).build());
        }
      }
    });
    Logger.log("Created form: " + form.getEditUrl());
  });
}
