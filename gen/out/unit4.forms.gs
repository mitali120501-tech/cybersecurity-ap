/**
 * forms.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and writes
 * gen/out/<unit>.forms.gs. Paste into script.google.com and run buildForms(). Creates one GRADED
 * Google Form quiz per topic (a "class") in your Drive, with answer keys + point values.
 */
var DATA = [
  {
    "topic": "4.1 Device Vulnerabilities and Attacks",
    "unit": 4,
    "title": "4.1 Device Vulnerabilities and Attacks - Quiz",
    "questions": [
      {
        "atom": "4.1.a",
        "type": "mcq",
        "prompt": "A malware sample spreads from device to device over the network with no user interaction and no host file. Which category best fits?",
        "options": [
          "Virus",
          "Worm",
          "Trojan",
          "Ransomware"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Self-propagation over a network without user action or a host file is the defining trait of a worm."
      },
      {
        "atom": "4.1.a",
        "type": "mcq",
        "prompt": "A user installs a free video converter that secretly opens a remote-control backdoor. Which malware type is this?",
        "options": [
          "Virus",
          "Worm",
          "Trojan",
          "Ransomware"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Disguising malicious functionality inside apparently legitimate software is the defining trait of a trojan."
      },
      {
        "atom": "4.1.a",
        "type": "multi",
        "prompt": "Select ALL statements that are TRUE about ransomware.",
        "options": [
          "It encrypts victim files and demands payment for the decryption key",
          "It self-replicates across the network without user action",
          "Offline backups directly neutralize its leverage",
          "It always permanently destroys the encrypted files"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Ransomware encrypts (not destroys) files and demands payment; offline backups let victims recover without paying. Ransomware does not self-propagate like a worm."
      },
      {
        "atom": "4.1.a",
        "type": "mcq",
        "prompt": "Which property MOST distinguishes a virus from a worm?",
        "options": [
          "Viruses encrypt files; worms do not",
          "Viruses require a host file and user action to spread; worms spread autonomously",
          "Viruses target networks; worms target single devices",
          "Viruses are newer than worms"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The core distinction is propagation mechanism: viruses need a host file and user action; worms are self-contained and spread without either."
      },
      {
        "atom": "4.1.a",
        "type": "short",
        "prompt": "Name the term for the initial path by which malware enters a device (e.g., a phishing email or infected USB drive).",
        "options": [],
        "answer": null,
        "accept": [
          "infection vector",
          "vector",
          "attack vector",
          "entry vector"
        ],
        "points": 1,
        "explain": "The infection vector is the initial entry path \u2014 common examples include phishing emails, drive-by downloads, USB drives, and unpatched software exploits."
      },
      {
        "atom": "4.1.a",
        "type": "mcq",
        "prompt": "An analyst sees that a device's CPU is near 100% and it is sending data to hundreds of IP addresses, yet no user application is open. Which malware type does this MOST suggest?",
        "options": [
          "Ransomware",
          "Trojan",
          "Virus",
          "Worm"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "Autonomous network scanning and self-copying \u2014 consuming CPU and bandwidth without user action \u2014 is characteristic worm behavior."
      },
      {
        "atom": "4.1.b",
        "type": "mcq",
        "prompt": "A security analyst discovers a small adapter connected between a desktop computer's USB port and the keyboard cable. No software alerts have been triggered. What type of physical attack is this?",
        "options": [
          "USB Rubber Ducky",
          "Hardware keylogger",
          "Cold boot attack",
          "BIOS malware"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A hardware keylogger sits between the keyboard and USB port to log typing physically without software detection."
      },
      {
        "atom": "4.1.b",
        "type": "multi",
        "prompt": "Which of the following mitigations specifically address threats arising from physical theft of a laptop hard drive?",
        "options": [
          "Full Disk Encryption (FDE)",
          "Strong operating system logon passwords",
          "Trusted Platform Module (TPM) integration",
          "Software-based firewalls"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Full Disk Encryption (FDE) prevents an attacker from reading data off a stolen drive, and TPM checks boot integrity before releasing keys. OS login passwords and local firewalls can be bypassed if the hard drive is physically removed and read on a different system."
      },
      {
        "atom": "4.1.b",
        "type": "short",
        "prompt": "Name the keystroke injection tool disguised as a standard USB flash drive that executes pre-programmed commands by mimicking a keyboard.",
        "options": [],
        "answer": null,
        "accept": [
          "usb rubber ducky",
          "rubber ducky",
          "keystroke injector",
          "keystroke injection tool"
        ],
        "points": 1,
        "explain": "A USB Rubber Ducky is a classic physical attack tool that mimics a keyboard to run commands at high speed."
      },
      {
        "atom": "4.1.c",
        "type": "mcq",
        "prompt": "A smart camera is still logging in with the username/password it shipped with from the factory. What is this vulnerability called?",
        "options": [
          "Outdated firmware",
          "Default credentials",
          "Shadow IoT",
          "Unauthenticated API"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Default credentials are factory-set login details that were never changed by the owner; attackers scan for and exploit them automatically."
      },
      {
        "atom": "4.1.c",
        "type": "mcq",
        "prompt": "Why is the 2016 Mirai botnet a significant example in IoT security?",
        "options": [
          "It was the first computer virus ever discovered",
          "It hijacked IoT devices via default Telnet credentials and used them to launch record-setting DDoS attacks",
          "It only affected desktop computers, not IoT devices",
          "It encrypted victim files and demanded a ransom"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Mirai scanned the internet for IoT devices still using default Telnet credentials, enlisted them into a botnet, and used the combined force for massive DDoS attacks."
      },
      {
        "atom": "4.1.c",
        "type": "multi",
        "prompt": "Select ALL statements that are TRUE about IoT device risk.",
        "options": [
          "A device that isn't directly internet-facing can still be reached by other devices already on the same local network",
          "Manufacturers always issue timely firmware updates for the life of the product",
          "UPnP can automatically open a port on a router, exposing a device without the owner realizing it",
          "Attackers often want IoT devices as botnet nodes or network pivot points, not for the device's own data"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Devices on a shared network can attack each other regardless of internet exposure; UPnP can silently expose management interfaces; attackers value IoT devices mainly for scale (botnets) and as pivot points. Many manufacturers do NOT maintain updates for the full product lifetime \u2014 devices often become end-of-life (EOL)."
      },
      {
        "atom": "4.1.c",
        "type": "mcq",
        "prompt": "Which property MOST distinguishes an EOL (end-of-life) IoT device's risk from a device with an exposed management port?",
        "options": [
          "EOL devices no longer connect to Wi-Fi at all",
          "EOL devices no longer receive firmware updates, so any known vulnerability stays permanently unpatched, regardless of ports or credentials",
          "EOL devices always use encrypted traffic by default",
          "EOL devices cannot be part of a botnet"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "End-of-life status means the manufacturer has stopped issuing updates, so any vulnerability discovered in the firmware is never fixed for the rest of the device's life."
      },
      {
        "atom": "4.1.c",
        "type": "short",
        "prompt": "Name the term for devices connected to a network without IT's knowledge, approval, or security oversight.",
        "options": [],
        "answer": null,
        "accept": [
          "shadow iot",
          "shadow it",
          "shadow devices"
        ],
        "points": 1,
        "explain": "Shadow IoT refers to unapproved, unmonitored devices on a network that silently expand the attack surface."
      },
      {
        "atom": "4.1.c",
        "type": "mcq",
        "prompt": "A device's mobile app sends commands to it over the local Wi-Fi network with no encryption at all. What is the MOST direct consequence?",
        "options": [
          "The device automatically becomes part of a botnet",
          "Anyone else on the same network segment can read or alter the traffic in transit",
          "The device's firmware will stop receiving updates",
          "The manufacturer's cloud API becomes unauthenticated"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Unencrypted traffic can be intercepted (read) or tampered with (altered) by anyone who can observe the same network segment."
      }
    ]
  },
  {
    "topic": "4.2 Authentication",
    "unit": 4,
    "title": "4.2 Authentication - Quiz",
    "questions": [
      {
        "atom": "4.2.a",
        "type": "mcq",
        "prompt": "According to NIST SP 800-63B, which practice is recommended when a user creates a new password?",
        "options": [
          "Require at least one uppercase letter, one digit, and one symbol",
          "Check the candidate against a list of known-compromised passwords and reject matches",
          "Force the user to change the password every 90 days",
          "Block copy-paste to prevent shoulder surfing"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "NIST 800-63B dropped mandatory complexity rules and periodic rotation, but does require checking new passwords against known-breach lists."
      },
      {
        "atom": "4.2.a",
        "type": "multi",
        "prompt": "Which of the following are valid reasons an organization enforces an account lockout policy? (Select ALL that apply.)",
        "options": [
          "Prevents automated online guessing attacks",
          "Eliminates the need for password hashing",
          "Forces attackers to slow down their credential testing",
          "Makes brute-force infeasible in an interactive login scenario"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Lockout blocks fast online guessing and slows credential testing. It does not replace hashing, which protects the stored credential database offline."
      },
      {
        "atom": "4.2.a",
        "type": "mcq",
        "prompt": "An attacker obtains a copy of a site's password database. The passwords are stored with bcrypt. Why does this algorithm make cracking harder than MD5?",
        "options": [
          "Bcrypt produces longer hashes",
          "Bcrypt hashes are reversible, allowing easier comparison",
          "Bcrypt is intentionally slow, making each guess computationally expensive",
          "Bcrypt requires a network connection to verify"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Bcrypt is a deliberately slow password-hashing algorithm; each guess takes orders of magnitude longer than with MD5, making large-scale offline cracking impractical."
      },
      {
        "atom": "4.2.a",
        "type": "mcq",
        "prompt": "What is the primary purpose of a cryptographic salt in password storage?",
        "options": [
          "To make the password longer before the user sees it",
          "To ensure two users with the same password have different stored hashes",
          "To encrypt the password so it can be decrypted later",
          "To enforce complexity rules automatically"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A salt is a unique random value per user. Two users with identical passwords produce different hashes, defeating precomputed rainbow-table attacks."
      },
      {
        "atom": "4.2.a",
        "type": "short",
        "prompt": "Name the two attack types that increasing password LENGTH most directly defends against.",
        "options": [],
        "answer": null,
        "accept": [
          "brute-force",
          "brute force",
          "dictionary",
          "dictionary attack",
          "brute-force and dictionary"
        ],
        "points": 1,
        "explain": "Length exponentially expands the search space for brute-force attacks and reduces overlap with dictionary word lists."
      },
      {
        "atom": "4.2.b",
        "type": "mcq",
        "prompt": "A user logs in with a password, then enters a memorized answer to a security question. Is this true multi-factor authentication?",
        "options": [
          "Yes \u2014 two credentials were entered",
          "No \u2014 both credentials are 'something you know', the same factor category",
          "Yes \u2014 because a security question is a possession factor",
          "No \u2014 security questions are never allowed in authentication"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A password and a security-question answer are both knowledge factors. True MFA requires two DIFFERENT factor categories, not just two credentials."
      },
      {
        "atom": "4.2.b",
        "type": "mcq",
        "prompt": "Which factor category does a hardware security key (like a FIDO2/YubiKey device) belong to?",
        "options": [
          "Something you know",
          "Something you have (possession)",
          "Something you are (inherence)",
          "It is not a factor at all"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A hardware key is a physical object the user possesses \u2014 the possession factor category."
      },
      {
        "atom": "4.2.b",
        "type": "multi",
        "prompt": "Select ALL statements that are TRUE about SMS-based one-time codes used for MFA.",
        "options": [
          "They are vulnerable to SIM-swapping attacks",
          "They are immune to phishing because the code changes every time",
          "They can be intercepted or relayed by an adversary-in-the-middle phishing kit",
          "They still combine a knowledge factor (password) with a possession factor (phone)"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "SMS codes are possession-factor evidence but are vulnerable to SIM swapping and real-time phishing relay; a changing code does not prevent an attacker from relaying it live to the real site."
      },
      {
        "atom": "4.2.b",
        "type": "mcq",
        "prompt": "An attacker who already has a victim's password sends them ten push-approval MFA prompts in a row until the victim taps Approve just to stop the notifications. What is this attack called?",
        "options": [
          "SIM swapping",
          "MFA fatigue (push bombing)",
          "TOTP replay",
          "Credential stuffing"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Repeatedly sending push prompts until an annoyed or confused user approves one is MFA fatigue, also called push bombing."
      },
      {
        "atom": "4.2.b",
        "type": "mcq",
        "prompt": "Why is FIDO2/WebAuthn considered phishing-resistant compared to a typed authenticator-app code?",
        "options": [
          "It never requires a second device",
          "It cryptographically binds the response to the legitimate site's exact domain, so a fake login page cannot obtain a valid response",
          "It does not require a password at all, ever",
          "It uses a longer numeric code than TOTP"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "FIDO2/WebAuthn performs a domain-bound cryptographic challenge-response, so even a convincing fake site cannot capture a usable credential \u2014 unlike a typed code, which a user can be tricked into entering anywhere."
      },
      {
        "atom": "4.2.b",
        "type": "short",
        "prompt": "Name the attack in which an adversary tricks or bribes a mobile carrier into porting a victim's phone number to an attacker-controlled SIM card, in order to intercept SMS-based MFA codes.",
        "options": [],
        "answer": null,
        "accept": [
          "sim swap",
          "sim swapping",
          "sim-swap",
          "sim swap attack",
          "simjacking"
        ],
        "points": 1,
        "explain": "SIM swapping transfers the victim's phone number to a SIM the attacker controls, letting the attacker receive SMS MFA codes intended for the victim."
      },
      {
        "atom": "4.2.c",
        "type": "mcq",
        "prompt": "An attacker sends a victim a link containing a session ID the attacker already knows. The victim logs in and the server keeps using that same ID. Which attack is this?",
        "options": [
          "Session hijacking",
          "Session fixation",
          "SQL injection",
          "Brute force"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The attacker supplied the session ID BEFORE the victim authenticated \u2014 this is session fixation, distinct from hijacking a token that was already live."
      },
      {
        "atom": "4.2.c",
        "type": "mcq",
        "prompt": "Which cookie attribute prevents JavaScript (including injected XSS scripts) from reading the session cookie?",
        "options": [
          "Secure",
          "HttpOnly",
          "SameSite",
          "Max-Age"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The HttpOnly flag hides the cookie from JavaScript entirely, so even a successful XSS injection cannot read and exfiltrate it."
      },
      {
        "atom": "4.2.c",
        "type": "multi",
        "prompt": "Select ALL statements that are TRUE about session timeouts.",
        "options": [
          "An idle timeout ends a session after a period of no activity",
          "An absolute timeout ends a session after a fixed total duration regardless of activity",
          "A session with no timeout configured poses no additional risk",
          "Timeouts limit how long a stolen or fixated token remains useful"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Idle and absolute timeouts are distinct expiration mechanisms, and both limit the damage a leaked token can do. A session with no timeout at all is a real risk, not a neutral choice."
      },
      {
        "atom": "4.2.c",
        "type": "mcq",
        "prompt": "A user clicks 'Log Out' and their browser cookie is deleted, but the server never marks the session record as invalid. What is the consequence?",
        "options": [
          "No consequence; deleting the cookie is sufficient",
          "A token captured earlier by an attacker remains valid and usable",
          "The user's password is exposed",
          "The session is automatically regenerated"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Logout must invalidate the session server-side. If it does not, any copy of the token an attacker already captured continues to work, regardless of the client-side cookie deletion."
      },
      {
        "atom": "4.2.c",
        "type": "short",
        "prompt": "Name the defensive technique of issuing a brand-new session ID at login (and at privilege change) that specifically defeats session fixation.",
        "options": [],
        "answer": null,
        "accept": [
          "session regeneration",
          "regenerate session id",
          "session id regeneration",
          "regenerating the session id"
        ],
        "points": 1,
        "explain": "Session regeneration discards any attacker-planted ID at the moment of login, so fixation fails even if the attacker set an ID on the victim's browser beforehand."
      },
      {
        "atom": "4.2.c",
        "type": "mcq",
        "prompt": "A session cookie is sent only over HTTPS due to one cookie flag, but is still readable by page JavaScript because a different flag is missing. Which flag is MISSING?",
        "options": [
          "Secure",
          "HttpOnly",
          "Domain",
          "Path"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Secure restricts transmission to HTTPS; HttpOnly is the separate flag that hides the cookie from JavaScript. HTTPS alone does not stop an XSS-based cookie read."
      },
      {
        "atom": "4.2.d",
        "type": "mcq",
        "prompt": "What does the principle of least privilege (PoLP) require?",
        "options": [
          "Every account should have administrator access by default",
          "A subject should be granted only the minimum access needed for its job function",
          "All employees in the same department should share one account",
          "Access should never be reviewed once granted"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "PoLP means granting only the minimum access required to perform the current job function, nothing more."
      },
      {
        "atom": "4.2.d",
        "type": "mcq",
        "prompt": "A file's owner directly decides who else may read or write it, without any central authority involved. Which access control model is this?",
        "options": [
          "MAC",
          "RBAC",
          "DAC",
          "ABAC"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Discretionary Access Control (DAC) lets the resource owner grant or revoke access directly; classic Unix file permissions are the standard example."
      },
      {
        "atom": "4.2.d",
        "type": "mcq",
        "prompt": "A system grants access dynamically based on the user's department, the sensitivity label of the resource, and whether the request happens during business hours. Which model is this?",
        "options": [
          "DAC",
          "MAC",
          "RBAC",
          "ABAC"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "Attribute-Based Access Control (ABAC) evaluates attributes of the user, resource, and environment at request time to make a dynamic access decision."
      },
      {
        "atom": "4.2.d",
        "type": "multi",
        "prompt": "Select ALL statements that are TRUE about over-privileged accounts.",
        "options": [
          "They increase the blast radius if the account is compromised",
          "They eliminate insider-threat risk because trusted employees hold them",
          "Malware executed under an over-privileged session inherits that account's broad access",
          "They make ransomware propagation to additional systems more likely"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Over-provisioning expands blast radius, lets malware inherit broader privileges, and increases ransomware spread risk. Trust does not eliminate insider-threat or compromise risk."
      },
      {
        "atom": "4.2.d",
        "type": "short",
        "prompt": "Name the term for the silent accumulation of unnecessary access rights over time as an employee's role changes.",
        "options": [],
        "answer": null,
        "accept": [
          "privilege creep",
          "access creep",
          "permission creep"
        ],
        "points": 1,
        "explain": "Privilege creep is the accumulation of unneeded access over time; it is mitigated by periodic access reviews/recertification."
      },
      {
        "atom": "4.2.d",
        "type": "mcq",
        "prompt": "Which statement correctly distinguishes RBAC from ABAC?",
        "options": [
          "RBAC and ABAC are the same thing, just different names",
          "RBAC assigns static permissions via roles; ABAC evaluates dynamic attributes at request time",
          "RBAC is only used in government systems; ABAC is only used in enterprises",
          "ABAC does not support access denial, only approval"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "RBAC attaches fixed permissions to a role and users inherit that role's access. ABAC makes a dynamic, per-request decision based on attributes of user, resource, and environment."
      }
    ]
  },
  {
    "topic": "4.3 Protecting Devices",
    "unit": 4,
    "title": "4.3 Protecting Devices - Quiz",
    "questions": [
      {
        "atom": "4.3.a",
        "type": "mcq",
        "prompt": "A network administrator sets up a new router and immediately connects it to the internet without changing any settings. What is the PRIMARY security risk?",
        "options": [
          "The router firmware is too new to be stable",
          "The router will use too much bandwidth",
          "Default credentials allow any attacker to log in as administrator",
          "The router cannot route traffic until configured"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Default factory credentials are publicly documented; an attacker can log in without any special knowledge."
      },
      {
        "atom": "4.3.a",
        "type": "mcq",
        "prompt": "Which action BEST describes the principle of least privilege when hardening a workstation?",
        "options": [
          "Giving every user administrator rights so they can install updates",
          "Granting each user account only the permissions needed for their job function",
          "Sharing a single administrator account among all staff to simplify management",
          "Disabling all accounts except the root account"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Least privilege limits the damage an attacker can do if any one account is compromised."
      },
      {
        "atom": "4.3.a",
        "type": "multi",
        "prompt": "Select ALL items that are part of device hardening. (Choose all that apply.)",
        "options": [
          "Change default passwords",
          "Disable services not needed for the device's function",
          "Enable full-disk encryption",
          "Enable Telnet for easy remote access"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "Changing defaults, disabling unneeded services, and enabling encryption are all hardening steps. Telnet is an unencrypted protocol that increases attack surface."
      },
      {
        "atom": "4.3.a",
        "type": "mcq",
        "prompt": "What is 'configuration drift' in the context of device hardening?",
        "options": [
          "When a device physically moves to a new network location",
          "The gradual accumulation of unauthorized or unintended configuration changes over time",
          "The planned update of firmware to a new version",
          "The process of migrating from one security baseline to another"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Configuration drift occurs when small changes accumulate and unknowingly re-open attack surface that was previously closed."
      },
      {
        "atom": "4.3.a",
        "type": "short",
        "prompt": "Name the term for the total set of ways an attacker could interact with or exploit a device.",
        "options": [],
        "answer": null,
        "accept": [
          "attack surface",
          "attack surface area",
          "surface area"
        ],
        "points": 1,
        "explain": "The attack surface is what hardening aims to reduce by removing unnecessary entry points."
      },
      {
        "atom": "4.3.b",
        "type": "mcq",
        "prompt": "An administrator wants to detect a brand-new, customized piece of malware that does not match any known virus definition database. Which detection method is MOST likely to identify this threat?",
        "options": [
          "Signature-based detection",
          "Hashing-based verification",
          "Heuristic or behavioral analysis",
          "Passive packet sniffing"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Behavioral and heuristic analysis look at the program's actions or structure to identify anomalies rather than matching static byte sequences."
      },
      {
        "atom": "4.3.b",
        "type": "mcq",
        "prompt": "What is a primary drawback of relying heavily on behavioral analysis for malware detection?",
        "options": [
          "It cannot detect zero-day exploits.",
          "It requires a constantly updated signature database to function.",
          "It may generate a higher rate of false positives on legitimate administrative software.",
          "It only operates when the computer is disconnected from the network."
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Behavioral monitoring can flag benign administrative tools that perform system-level operations (like registry edits or process injections) as suspicious, raising false alarms."
      },
      {
        "atom": "4.3.b",
        "type": "multi",
        "prompt": "Select ALL functions that a host-based firewall typically performs. (Choose all that apply.)",
        "options": [
          "Blocking unauthorized inbound connections to local services",
          "Preventing unauthorized outbound connections from local malware to command servers",
          "Scanning local files for known virus signatures",
          "Filtering traffic specifically for the device on which it is installed"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Host firewalls block unauthorized incoming and outgoing connections for a single endpoint. Scanning files for signatures is the job of antivirus software."
      },
      {
        "atom": "4.3.b",
        "type": "short",
        "prompt": "What is the term for a security alert that incorrectly flags a harmless file or action as malicious?",
        "options": [],
        "answer": null,
        "accept": [
          "false positive",
          "false-positive"
        ],
        "points": 1,
        "explain": "A false positive occurs when normal activity is misidentified as a threat."
      },
      {
        "atom": "4.3.c",
        "type": "mcq",
        "prompt": "What is a 'zero-day' vulnerability?",
        "options": [
          "A vulnerability that has been patched for zero days, meaning it was just fixed",
          "A vulnerability being actively exploited before any patch exists",
          "A vulnerability with a CVSS score of exactly zero",
          "A vulnerability that only affects devices zero days old"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A zero-day is exploited in the wild before a patch is available, meaning defenders have had zero days of protection."
      },
      {
        "atom": "4.3.c",
        "type": "mcq",
        "prompt": "Most real-world breaches exploit which type of vulnerability?",
        "options": [
          "Zero-days, because no patch can stop them",
          "N-days, because a patch exists but the target has not yet applied it",
          "Vulnerabilities with a CVSS score below 1.0",
          "Only vulnerabilities in end-of-life software"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The overwhelming majority of breaches exploit n-day vulnerabilities: a patch already exists, but the target system has not applied it yet."
      },
      {
        "atom": "4.3.c",
        "type": "multi",
        "prompt": "Select ALL legitimate reasons an organization might delay applying a patch immediately. (Choose all that apply.)",
        "options": [
          "The patch has not yet been tested and could break a business-critical application",
          "Applying the patch requires a scheduled reboot that must avoid business hours",
          "The vulnerability does not actually exist and was invented by the vendor",
          "The organization has thousands of endpoints requiring a staged rollout"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Compatibility risk, downtime, and rollout scale at enterprise size are all real reasons for a tested, staged patch process rather than instant deployment."
      },
      {
        "atom": "4.3.c",
        "type": "mcq",
        "prompt": "A public-facing web server has a critical CVSS 9.1 vulnerability that CISA confirms is being actively exploited in the wild right now. What should happen?",
        "options": [
          "Schedule the patch for the next routine monthly maintenance window",
          "Ignore it since the server has worked fine so far",
          "Apply emergency out-of-cycle patching as urgently as possible",
          "Wait for an end user to report a problem before acting"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Critical severity plus internet-facing exposure plus confirmed active exploitation is the highest-urgency combination, justifying emergency out-of-cycle patching."
      },
      {
        "atom": "4.3.c",
        "type": "short",
        "prompt": "Name the term for software that no longer receives vendor security patches, requiring compensating controls instead of patching.",
        "options": [],
        "answer": null,
        "accept": [
          "end-of-life",
          "end of life",
          "eol",
          "eol software"
        ],
        "points": 1,
        "explain": "End-of-life (EOL) software receives no further vendor patches; organizations must rely on compensating controls like network isolation."
      },
      {
        "atom": "4.3.c",
        "type": "mcq",
        "prompt": "Why does publishing a patch increase urgency to apply it quickly?",
        "options": [
          "Patches always contain new features attackers want to steal",
          "The patch itself (or its public disclosure) reveals details attackers can reverse-engineer into a working exploit",
          "Patches disable the antivirus on the system automatically",
          "Publishing a patch has no effect on attacker behavior"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Once a patch ships, attackers can reverse-engineer the fix (or read the public CVE disclosure) to build exploit code, starting a race between defenders and attackers."
      }
    ]
  },
  {
    "topic": "4.4 Detecting Attacks on Devices",
    "unit": 4,
    "title": "4.4 Detecting Attacks on Devices - Quiz",
    "questions": [
      {
        "atom": "4.4.a",
        "type": "mcq",
        "prompt": "What distinguishes EDR from traditional antivirus software?",
        "options": [
          "EDR only checks files against known signatures at rest",
          "EDR monitors continuous runtime behavior and can respond by isolating or killing processes",
          "EDR runs only at the network perimeter, not on individual devices",
          "EDR requires internet access to query a cloud threat database"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "EDR goes beyond signature scanning: it watches live process, file, network, and registry events and can respond automatically (isolate, kill, quarantine), unlike antivirus which primarily scans static files."
      },
      {
        "atom": "4.4.a",
        "type": "multi",
        "prompt": "Which of the following are telemetry streams that an EDR agent typically collects? Select ALL that apply.",
        "options": [
          "Process creation and termination events",
          "File system changes (writes, renames, deletes)",
          "Physical room temperature from HVAC sensors",
          "Network connections opened by each process"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "EDR collects process events, file-system events, registry events, and network connection events from each endpoint. HVAC sensors are not endpoint telemetry."
      },
      {
        "atom": "4.4.a",
        "type": "mcq",
        "prompt": "An attacker uses PowerShell (a legitimate Windows tool) to download and run malware. Which EDR capability is MOST likely to catch this, and why?",
        "options": [
          "Signature matching, because PowerShell is on the known-bad list",
          "Behavioral detection, because the unusual parent-child process relationship and outbound connection deviate from the baseline",
          "File quarantine, because the PowerShell binary itself is quarantined",
          "Endpoint isolation, because PowerShell always triggers isolation"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Living-off-the-land attacks use legitimate tools, so no signature fires. Behavioral detection flags the deviation from normal patterns (e.g., Office spawning PowerShell, PowerShell opening an outbound connection)."
      },
      {
        "atom": "4.4.a",
        "type": "mcq",
        "prompt": "When an EDR platform 'isolates' an endpoint, what does that mean?",
        "options": [
          "The device's hard drive is wiped immediately",
          "All network connections are cut except the EDR management channel, stopping lateral movement",
          "The user is logged out and their account is disabled permanently",
          "The device is powered off remotely"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Isolation cuts all network access except the EDR console channel, preventing the attacker from moving to other systems while the analyst can still investigate remotely."
      },
      {
        "atom": "4.4.a",
        "type": "short",
        "prompt": "Name the attacker technique where legitimate operating-system tools like PowerShell or WMI are misused to carry out malicious actions.",
        "options": [],
        "answer": null,
        "accept": [
          "living off the land",
          "living-off-the-land",
          "lolbins",
          "lol bins",
          "lol-bins"
        ],
        "points": 1,
        "explain": "Living off the land (also abbreviated LoLBins) describes using built-in OS tools for malicious purposes, making detection harder because no foreign malware binary appears on disk."
      },
      {
        "atom": "4.4.a",
        "type": "mcq",
        "prompt": "Why is it incorrect to assume a device is clean just because no EDR alert has fired?",
        "options": [
          "EDR alerts are always delayed by 24 hours",
          "EDR detection relies on signatures and baselines that may not cover every possible attack",
          "EDR only monitors network traffic, not device behavior",
          "EDR alerts only fire on weekdays"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "No detection tool guarantees completeness. Signatures may not cover novel malware, and behavioral baselines can be evaded. Defense-in-depth and threat hunting remain necessary."
      },
      {
        "atom": "4.4.b",
        "type": "mcq",
        "prompt": "Why is a single failed login log entry usually NOT enough evidence of an attack?",
        "options": [
          "Log entries never include timestamps",
          "A single failure is ordinary human error; attacks are recognized through correlated patterns across multiple entries",
          "Failed logins are never recorded in logs",
          "Only successful logins are worth analyzing"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "One failed login could just be a typo. Attacks are recognized by correlating many entries together (same user, tight time window) to reveal a pattern."
      },
      {
        "atom": "4.4.b",
        "type": "mcq",
        "prompt": "What does 'correlation' mean in the context of log analysis?",
        "options": [
          "Deleting old log entries to save disk space",
          "Linking multiple log entries together (by user, IP, or time) to reveal a pattern invisible in any single entry",
          "Encrypting log files so attackers cannot read them",
          "Converting logs from one file format to another"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Correlation is connecting related log entries across time/user/IP to surface a pattern, such as a brute-force login attempt."
      },
      {
        "atom": "4.4.b",
        "type": "multi",
        "prompt": "Select ALL statements that are TRUE about SIEM platforms.",
        "options": [
          "They ingest logs from many systems across an organization",
          "They apply correlation rules automatically at scale to raise alerts",
          "They eliminate the need for any human security analyst",
          "They can generate false positives if detection thresholds are set too sensitively"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "SIEMs centralize and correlate logs at scale, but still require analysts to investigate alerts; overly sensitive rules still cause false positives."
      },
      {
        "atom": "4.4.b",
        "type": "mcq",
        "prompt": "An authentication log shows 6 failed logins for the same user within 45 seconds, followed immediately by a success from the same IP. What does this pattern most likely indicate?",
        "options": [
          "The user simply forgot their password and does not need investigation",
          "A brute-force attack that guessed the password after repeated attempts",
          "A hardware failure on the authentication server",
          "Normal end-of-day login behavior"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Multiple rapid failed attempts followed by a success from the same source is the textbook signature of a brute-force attack succeeding."
      },
      {
        "atom": "4.4.b",
        "type": "short",
        "prompt": "Name the phenomenon where overly sensitive detection thresholds cause so many false alarms that analysts start ignoring alerts, potentially missing real attacks.",
        "options": [],
        "answer": null,
        "accept": [
          "alert fatigue",
          "alert-fatigue"
        ],
        "points": 1,
        "explain": "Alert fatigue occurs when detection rules are tuned too sensitively, generating excessive false positives that desensitize analysts."
      },
      {
        "atom": "4.4.b",
        "type": "mcq",
        "prompt": "Why are logs valuable even after an attacker has already left a compromised system?",
        "options": [
          "Logs automatically remove the attacker's access",
          "Logs are the record used for forensic reconstruction of what the attacker did",
          "Logs are only useful while an attack is actively in progress",
          "Logs cannot be reviewed after the fact"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Logs often remain the only record of what occurred, making them essential for forensic reconstruction after an incident, not just real-time detection."
      },
      {
        "atom": "4.4.c",
        "type": "mcq",
        "prompt": "What is an indicator of compromise (IOC)?",
        "options": [
          "A guaranteed proof that an attack is currently in progress",
          "Forensic evidence (a file, connection, account, or behavior) suggesting a device has been breached",
          "A firewall rule that blocks all inbound traffic",
          "A password complexity requirement"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "An IOC is a piece of forensic evidence suggesting compromise; it is a clue, not proof by itself."
      },
      {
        "atom": "4.4.c",
        "type": "mcq",
        "prompt": "Why is a single IOC usually not enough to confidently declare a device compromised?",
        "options": [
          "IOCs are never reliable evidence",
          "A single artifact often has an innocent explanation; confident verdicts come from combining multiple independent IOCs",
          "Only network-based IOCs count as real evidence",
          "IOCs can only be observed by antivirus software"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "One IOC alone may have a benign cause. Combining multiple independent IOCs into a weighted score produces a much more confident verdict."
      },
      {
        "atom": "4.4.c",
        "type": "multi",
        "prompt": "Select ALL examples of host-based indicators of compromise. (Choose all that apply.)",
        "options": [
          "A new administrator account nobody remembers creating",
          "A registry run-key added for persistence",
          "Antivirus/EDR protection silently disabled",
          "A DNS lookup for an algorithmically generated domain name"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "New admin accounts, registry persistence, and disabled security tooling are host-based IOCs. Algorithmically generated domain lookups are a network-based IOC."
      },
      {
        "atom": "4.4.c",
        "type": "mcq",
        "prompt": "Using weight table: disabled AV = 5, new admin account = 4, thresholds clean<4, suspicious 4-7, compromised>=8. A device shows BOTH IOCs. What is the verdict?",
        "options": [
          "Clean, because neither IOC alone reaches 8",
          "Suspicious, because the combined score is 9 which crosses the compromised threshold \u2014 wait, 9 >= 8 so compromised",
          "Compromised, because the combined score (9) is at or above the compromised threshold",
          "Cannot be determined without more information"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "5 + 4 = 9, which is >= 8, the compromised threshold. Weighted scores combine across multiple IOCs, not just the strongest single one."
      },
      {
        "atom": "4.4.c",
        "type": "short",
        "prompt": "Name the attacker technique of maintaining access to a compromised system even after the initial foothold is discovered or the system is rebooted.",
        "options": [],
        "answer": null,
        "accept": [
          "persistence"
        ],
        "points": 1,
        "explain": "Persistence describes techniques (like a new admin account or a registry run key) that let an attacker regain access even after remediation attempts."
      },
      {
        "atom": "4.4.c",
        "type": "mcq",
        "prompt": "How does an indicator of attack (IOA) differ from an indicator of compromise (IOC)?",
        "options": [
          "They are exactly the same concept with different names",
          "An IOA focuses on catching attacker technique/intent while an attack is in progress; an IOC is typically after-the-fact evidence",
          "IOAs only apply to network traffic, never to hosts",
          "IOCs can only be detected by human analysts, never automated tools"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "IOAs aim to catch an attack while it is happening (technique/intent); IOCs are typically evidence confirming something already occurred."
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
