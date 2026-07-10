/**
 * forms.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and writes
 * gen/out/<unit>.forms.gs. Paste into script.google.com and run buildForms(). Creates one GRADED
 * Google Form quiz per topic (a "class") in your Drive, with answer keys + point values.
 */
var DATA = [
  {
    "topic": "1.1 Understanding Social Engineering",
    "unit": 1,
    "title": "1.1 Understanding Social Engineering - Quiz",
    "questions": [
      {
        "atom": "1.1.a",
        "type": "mcq",
        "prompt": "An email says 'Your account closes in 1 hour unless you verify now.' Which tactic is this PRIMARILY using?",
        "options": [
          "Scarcity",
          "Urgency",
          "Authority",
          "Reciprocity"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Manufactured time pressure ('1 hour', 'now') is urgency \u2014 it pushes you to act before verifying."
      },
      {
        "atom": "1.1.a",
        "type": "multi",
        "prompt": "A message reads: 'This is the IRS. Pay the penalty within 24 hours or face arrest.' Select ALL tactics present.",
        "options": [
          "Authority",
          "Urgency",
          "Intimidation",
          "Scarcity"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "IRS = authority, '24 hours' = urgency, 'penalty'/'arrest' = intimidation. No scarcity."
      },
      {
        "atom": "1.1.a",
        "type": "mcq",
        "prompt": "Why is recognizing the underlying TACTIC more useful than memorizing specific scam templates?",
        "options": [
          "Templates are illegal to study",
          "Tactics stay constant even when attackers change the brand, wording, or channel",
          "Tactics are easier to spell",
          "Templates never change"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Surface details change constantly; the psychological levers generalize to unseen messages."
      },
      {
        "atom": "1.1.a",
        "type": "short",
        "prompt": "Name the single best defensive response when you notice manufactured emotional pressure in a message.",
        "options": [],
        "answer": null,
        "accept": [
          "slow down",
          "verify",
          "separate channel",
          "verify through a trusted channel",
          "stop and verify"
        ],
        "points": 1,
        "explain": "Slow down and verify the request through a separate, trusted channel."
      },
      {
        "atom": "1.1.b",
        "type": "mcq",
        "prompt": "An attacker tells a receptionist 'I heard your VPN uses port 1433 \u2014 or was it 443?' hoping the receptionist corrects them. Which elicitation gambit is this?",
        "options": [
          "Flattery / appeal to expertise",
          "Deliberate incorrect statement",
          "Mutual disclosure",
          "Third-party reference"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Stating something wrong to provoke a correction is the deliberate-incorrect-statement gambit. The target volunteers the accurate detail to fix the error."
      },
      {
        "atom": "1.1.b",
        "type": "multi",
        "prompt": "Which of the following are malicious indicators in the URL: http://paypa1.com.evil-login.net/verify.exe ? Select ALL that apply.",
        "options": [
          "lookalike-domain (paypa1.com appears as subdomain)",
          "mismatched-link (paypal brand keyword in URL, real domain is evil-login.net)",
          "dangerous-extension (.exe)",
          "ip-url (numeric address)"
        ],
        "answer": [
          1,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "paypa1.com is a lookalike but here it appears as a subdomain of evil-login.net, so the registered domain is evil-login.net \u2014 triggering mismatched-link (paypal brand in URL, real domain untrusted). The path ends in .exe, so dangerous-extension also fires. The host is not an IP, so ip-url does not apply. Answer: mismatched-link + dangerous-extension."
      },
      {
        "atom": "1.1.b",
        "type": "mcq",
        "prompt": "A filename shows as 'invoice.pdf' in Windows Explorer. When you look at the true name it is 'invoice.pdf.exe'. What technique does this use?",
        "options": [
          "Typosquatting",
          "Double extension",
          "Homograph attack",
          "URL shortening"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A double extension exploits Windows hiding known extensions by default, making .exe appear as .pdf in the file browser."
      },
      {
        "atom": "1.1.b",
        "type": "short",
        "prompt": "Why does HTTPS in a URL NOT prove that a website is safe?",
        "options": [],
        "answer": null,
        "accept": [
          "encrypted",
          "encryption only",
          "certificate",
          "tls only",
          "attacker can get certificate",
          "certificate does not verify legitimacy"
        ],
        "points": 1,
        "explain": "HTTPS only proves the connection is encrypted. Attackers freely obtain TLS certificates for malicious domains; the padlock does not mean the site is legitimate."
      },
      {
        "atom": "1.1.b",
        "type": "mcq",
        "prompt": "Which action BEST defends against elicitation when someone you do not recognize asks detailed questions about your network?",
        "options": [
          "Answer briefly so they go away faster",
          "Verify their identity through official channels before sharing any operational details",
          "Tell them to ask someone else",
          "Share only information you think they already know"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Need-to-know discipline plus identity verification through an independent channel is the correct defense. Partial answers still leak information; deflection alone does not stop a determined elicitor."
      },
      {
        "atom": "1.1.c",
        "type": "mcq",
        "prompt": "An attacker registers 'paypa1.com' (digit 1 replacing the letter l) and sends password-reset emails from that domain. Which technique does this PRIMARILY represent?",
        "options": [
          "Spear phishing",
          "Domain lookalike / homograph attack",
          "Smishing",
          "Watering-hole attack"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Substituting visually similar characters in a domain name to impersonate a trusted brand is a lookalike (homograph) domain attack \u2014 the core technique behind most phishing sender spoofing."
      },
      {
        "atom": "1.1.c",
        "type": "mcq",
        "prompt": "A text message says: 'UPS: Your package is held. Reschedule at http://bit.ly/upsdel.' What makes SMS (smishing) especially effective for this type of attack?",
        "options": [
          "SMS messages cannot be filtered by spam engines",
          "Phones display URLs in full without truncation",
          "Limited screen real estate hides full URLs; people trust texts on personal devices",
          "SMS is encrypted end-to-end so attackers can bypass firewalls"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Smishing exploits the fact that phone screens show truncated or shortened URLs and that people have higher baseline trust in SMS messages received on personal devices."
      },
      {
        "atom": "1.1.c",
        "type": "multi",
        "prompt": "A social media DM says: 'Your account expires tonight. Verify at http://192.168.5.1/login to avoid losing access.' Select ALL phishing indicators present.",
        "options": [
          "Shortened link / bare IP address URL",
          "Urgency (account expiring tonight)",
          "Credential request (verify to avoid losing access)",
          "Legitimate organizational sender"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "The bare IP address URL triggers the shortened-link indicator, 'expires tonight' is urgency, and 'verify to avoid losing access' is a credential request. A legitimate organization does not send you to a bare IP address."
      },
      {
        "atom": "1.1.c",
        "type": "mcq",
        "prompt": "What distinguishes spear phishing from generic phishing?",
        "options": [
          "Spear phishing always uses SMS; phishing uses email",
          "Spear phishing uses pre-researched details about a specific target to increase believability",
          "Spear phishing installs malware directly; phishing only harvests credentials",
          "Spear phishing is illegal; phishing is not"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Spear phishing is targeted: the attacker researches the victim (job role, colleagues, projects) before crafting a tailored message. Generic phishing casts a wide net with a generic message."
      },
      {
        "atom": "1.1.c",
        "type": "short",
        "prompt": "Name the one defensive action that works across email, SMS, and social media phishing when you suspect a message is fraudulent.",
        "options": [],
        "answer": null,
        "accept": [
          "verify through a separate channel",
          "verify independently",
          "contact the organization directly",
          "call the organization",
          "look up the real contact",
          "use a trusted contact method",
          "verify out of band"
        ],
        "points": 1,
        "explain": "Verify through an independent channel \u2014 look up the organization's real contact information separately and reach out that way, rather than using any link, number, or address in the suspicious message."
      }
    ]
  },
  {
    "topic": "1.2 Suspicious Wi-Fi Login",
    "unit": 1,
    "title": "1.2 Suspicious Wi-Fi Login - Quiz",
    "questions": [
      {
        "atom": "1.2.a",
        "type": "mcq",
        "prompt": "An authentication log shows 47 failed logins for the same account over 90 seconds, then a success. What type of attack does this pattern indicate?",
        "options": [
          "Phishing",
          "Brute-force / dictionary attack",
          "SQL injection",
          "Man-in-the-middle"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Rapid automated failures followed by a success is the signature of a brute-force or dictionary attack \u2014 not a human typing incorrectly."
      },
      {
        "atom": "1.2.a",
        "type": "mcq",
        "prompt": "A defender sets an alert for '5 failed logins within 60 seconds for the same user.' Why is the TIME WINDOW included in the rule, not just the raw count?",
        "options": [
          "Because failed logins never accumulate more than 5 over a whole day",
          "To allow clumsy users unlimited attempts if spread out",
          "To distinguish slow manual mistakes from fast automated guessing, reducing false positives",
          "Because counting only works in 60-second buckets"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Rate matters: 5 failures in 60 seconds signals automation; 5 failures over a week is normal user error. The window keeps alert noise low."
      },
      {
        "atom": "1.2.a",
        "type": "multi",
        "prompt": "Which of the following are recognized PASSWORD-ATTACK SIGNALS in an authentication log? Select ALL that apply.",
        "options": [
          "Many failed logins for one account in a short time",
          "A login from a device never seen before",
          "A successful login at 3 a.m. when the user normally works 9-5",
          "A user changing their display name in their profile settings"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "Failed-attempt spikes, unknown devices, and anomalous login times are the three key password-attack signals. Profile changes are not."
      },
      {
        "atom": "1.2.a",
        "type": "mcq",
        "prompt": "Credential stuffing differs from a classic dictionary attack because:",
        "options": [
          "It tries every possible character combination",
          "It uses real username/password pairs stolen from a different service's breach",
          "It requires physical access to the target device",
          "It only targets administrator accounts"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Credential stuffing reuses breach data from other sites, exploiting password reuse across services. It does not try random combinations."
      },
      {
        "atom": "1.2.a",
        "type": "short",
        "prompt": "An account lockout fires AFTER five failures. A defender notices the log has a SUCCESS before the lockout triggered. What should they conclude?",
        "options": [],
        "answer": null,
        "accept": [
          "account may already be compromised",
          "compromised before lockout",
          "attacker succeeded",
          "login succeeded before threshold",
          "already compromised"
        ],
        "points": 1,
        "explain": "A success before lockout means the attacker found the correct password; the account is compromised and a full incident response is needed."
      },
      {
        "atom": "1.2.b",
        "type": "mcq",
        "prompt": "An attacker has a 14-million-entry wordlist from a known breach. What type of attack does this enable?",
        "options": [
          "Brute-force (exhaustive)",
          "Dictionary attack",
          "Replay attack",
          "SQL injection"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A dictionary attack uses a prebuilt wordlist of likely passwords rather than trying every possible combination. Breach wordlists (e.g., rockyou.txt) contain the most common real-world passwords."
      },
      {
        "atom": "1.2.b",
        "type": "multi",
        "prompt": "Which of the following make a password MORE vulnerable to a dictionary attack? Select ALL that apply.",
        "options": [
          "Using a common word as the base",
          "Substituting 'a' with '@'",
          "Length of 20+ random characters",
          "Appending '1' to a common word"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Common base words appear in wordlists. Simple substitutions (a->@) and common appendages (word+'1') are covered by mangling rules. Long random strings resist dictionary attacks because they do not appear in any wordlist."
      },
      {
        "atom": "1.2.b",
        "type": "mcq",
        "prompt": "The NIST SP 800-63B minimum password length threshold used in this course is:",
        "options": [
          "6 characters",
          "8 characters",
          "10 characters",
          "12 characters"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "This course uses 12 characters as the minimum (NIST recommends at least 8 for user-chosen, 12+ for production). Every extra character multiplies the search space exponentially."
      },
      {
        "atom": "1.2.b",
        "type": "mcq",
        "prompt": "A password 'HelloWorld111' passes a complexity check (has uppercase, lowercase, digits). Which weakness flag does the automated checker still raise?",
        "options": [
          "too_short",
          "in_dictionary",
          "only_lowercase",
          "sequential_or_repeated"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "'111' is a run of 3 identical characters, triggering the sequential_or_repeated rule regardless of other complexity passing."
      },
      {
        "atom": "1.2.b",
        "type": "short",
        "prompt": "Name the technique attackers use to automatically generate hundreds of variants from a single wordlist entry (e.g., 'password' -> 'P@ssw0rd', 'password1', 'PASSWORD').",
        "options": [],
        "answer": null,
        "accept": [
          "mangling",
          "mangling rules",
          "rule-based mangling",
          "transformation rules",
          "rules"
        ],
        "points": 1,
        "explain": "Mangling rules (also called rule-based transformations) apply capitalization, substitution, and appendage patterns to each wordlist entry, expanding coverage without new creativity."
      },
      {
        "atom": "1.2.c",
        "type": "mcq",
        "prompt": "According to NIST SP 800-63B, what is the primary driver of password strength?",
        "options": [
          "Mandatory symbol requirements",
          "Mandatory uppercase + digit rules",
          "Password length",
          "Frequency of rotation"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "NIST SP 800-63B explicitly moved away from mandatory complexity rules. Length is the primary driver because each additional character multiplies the search space by the alphabet size, while adding a new character class only multiplies it once."
      },
      {
        "atom": "1.2.c",
        "type": "multi",
        "prompt": "Which of the following are factors in a TOTP (Time-based One-Time Password) computation? Select ALL that apply.",
        "options": [
          "A shared secret key K",
          "The current Unix timestamp",
          "The user's password",
          "A 30-second time step window"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "TOTP uses: (1) the shared secret K, (2) the current timestamp divided by the step to get the time step counter, (3) the 30-second step size. The user's password is a separate first factor and is NOT part of the TOTP computation."
      },
      {
        "atom": "1.2.c",
        "type": "mcq",
        "prompt": "An attacker intercepts a valid TOTP code and tries to use it 45 seconds later. What happens?",
        "options": [
          "The code still works because TOTP has a 60-second window",
          "The code is rejected because the time step has changed",
          "The code works once more then expires",
          "The server cannot tell the difference"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "TOTP codes are only valid for the 30-second step in which they were generated. After 30 seconds the step counter changes and the server computes a different expected code. The intercepted code is permanently invalid."
      },
      {
        "atom": "1.2.c",
        "type": "short",
        "prompt": "Name the two factors that MFA combines to protect a Wi-Fi login. Use the 'something you know / something you have' framework.",
        "options": [],
        "answer": null,
        "accept": [
          "password",
          "know and have",
          "something you know and something you have",
          "password and totp",
          "password and one-time"
        ],
        "points": 1,
        "explain": "MFA combines something you know (the password) with something you have (the authenticator app generating TOTP codes). An attacker needs both to succeed."
      },
      {
        "atom": "1.2.c",
        "type": "mcq",
        "prompt": "In the TOTP algorithm, what is the 'time step' T for a Unix timestamp of 1700000075?",
        "options": [
          "1700000075",
          "56666669",
          "56666002",
          "30"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "T = floor(1700000075 / 30) = floor(56666669.166...) = 56666669."
      }
    ]
  },
  {
    "topic": "1.3 The Dangers of Public Wi-Fi",
    "unit": 1,
    "title": "1.3 The Dangers of Public Wi-Fi - Quiz",
    "questions": [
      {
        "atom": "1.3.a",
        "type": "mcq",
        "prompt": "An attacker at a coffee shop runs a freely downloaded packet-capture script without understanding how it works. Which tier best describes this adversary?",
        "options": [
          "High-skilled",
          "Low-skilled",
          "Nation-state",
          "Zero-day operator"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Using off-the-shelf tools without understanding the mechanics is the defining characteristic of a low-skilled adversary (script kiddie)."
      },
      {
        "atom": "1.3.a",
        "type": "mcq",
        "prompt": "A zero-day vulnerability is dangerous primarily because:",
        "options": [
          "It only works on Windows systems",
          "It requires a physical connection to exploit",
          "The vendor has not yet released a patch, so defenders have no fix available",
          "It can only be used by government agencies"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Zero-day means zero days of vendor warning \u2014 no patch exists, leaving all users of the affected software exposed."
      },
      {
        "atom": "1.3.a",
        "type": "multi",
        "prompt": "Which of the following motivations would lead an attacker to target a SPECIFIC high-value individual rather than sweeping widely? (Select ALL that apply.)",
        "options": [
          "Financial gain (bulk credential resale)",
          "Espionage (stealing trade secrets)",
          "Curiosity / learning",
          "Targeted corporate sabotage"
        ],
        "answer": [
          1,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Espionage and targeted sabotage require a specific victim. Bulk credential resale and curiosity are typically opportunistic and sweep broadly."
      },
      {
        "atom": "1.3.a",
        "type": "short",
        "prompt": "Name ONE observable behavior that would place an attacker firmly in the high-skilled tier.",
        "options": [],
        "answer": null,
        "accept": [
          "zero-day",
          "custom tool",
          "writes own tool",
          "modifies tool",
          "adapts to defenses",
          "exploit development"
        ],
        "points": 1,
        "explain": "High-skill markers include zero-day exploitation, custom tool development, and the ability to adapt when initial attacks fail."
      },
      {
        "atom": "1.3.a",
        "type": "mcq",
        "prompt": "Why does the skill tier of an adversary matter for a risk assessment?",
        "options": [
          "Higher skill means the attacker is always caught faster",
          "Skill tier determines the breadth and precision of possible attacks, shaping both likelihood and severity",
          "Low-skilled attackers always cause more damage",
          "Skill tier has no effect on the attacks they can perform"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Low-skilled attacks are broad but shallow; high-skilled attacks are precise and deep. Skill tier directly changes both how many victims are reachable and how severe the harm can be."
      },
      {
        "atom": "1.3.b",
        "type": "mcq",
        "prompt": "What does BSSID stand for and why is it relevant to detecting an evil twin?",
        "options": [
          "Broadband Service Signal ID \u2014 it tells you the ISP providing the connection",
          "Basic Service Set Identifier \u2014 it is the hardware MAC address of the AP radio, unique per physical device",
          "Broadcast SSID \u2014 it is the human-readable name the user sees in the network list",
          "Basic Security Standard ID \u2014 it encodes the encryption type in use"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "BSSID is the MAC address of the physical radio broadcasting the network. Two APs cannot share the same BSSID legitimately; an evil twin will have a different BSSID from the real AP even if the SSID matches."
      },
      {
        "atom": "1.3.b",
        "type": "multi",
        "prompt": "A wireless scan shows two entries: both broadcast SSID 'AirportFree', one with security WPA2 and one with OPEN. Select ALL indicators that suggest an evil twin is present.",
        "options": [
          "The same SSID is advertised by more than one BSSID",
          "One entry has weaker (or no) security than the other for the same SSID",
          "Both entries have the same signal strength",
          "The network name contains the word 'Free'"
        ],
        "answer": [
          0,
          1
        ],
        "accept": [],
        "points": 2,
        "explain": "Duplicate SSID across multiple BSSIDs is a primary evil-twin indicator. A security downgrade (WPA2 vs. OPEN) for the same SSID is a secondary indicator. Signal strength and network name alone are not definitive."
      },
      {
        "atom": "1.3.b",
        "type": "mcq",
        "prompt": "Which attack does an evil twin primarily enable once the victim connects?",
        "options": [
          "SQL injection against the victim's database",
          "Man-in-the-middle \u2014 the attacker relays and can read or alter all victim traffic",
          "Distributed denial-of-service against a remote server",
          "Brute-force of the victim's Wi-Fi password"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Once connected to the evil twin, all victim traffic flows through the attacker's hardware, enabling a man-in-the-middle position."
      },
      {
        "atom": "1.3.b",
        "type": "mcq",
        "prompt": "An enterprise legitimately deploys three access points all broadcasting SSID 'CorpNet' with three different BSSIDs. A fourth entry appears with SSID 'CorpNet' and a BSSID not on the approved list. What does this indicate?",
        "options": [
          "Normal \u2014 any AP can join a corporate SSID",
          "A potential evil twin; the unknown BSSID is not an approved radio",
          "A misconfigured legitimate AP that should be rebooted",
          "The network is using WPA3, which always shows extra BSSIDs"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "An unapproved BSSID broadcasting an authorized SSID is the classic WIDS alert for an evil twin. Multiple BSSIDs per SSID are normal in enterprise deployments, but each BSSID must be on the approved list."
      },
      {
        "atom": "1.3.b",
        "type": "short",
        "prompt": "Name two defenses an END USER (not an administrator) can use to reduce evil-twin risk.",
        "options": [],
        "answer": null,
        "accept": [
          "vpn",
          "https",
          "avoid auto-connect",
          "verify ssid",
          "ask staff",
          "cellular data",
          "check certificate"
        ],
        "points": 2,
        "explain": "End-user defenses include: using a VPN to encrypt all traffic regardless of the network, always checking for HTTPS, disabling auto-connect to open networks, and confirming the correct SSID with venue staff before connecting."
      },
      {
        "atom": "1.3.c",
        "type": "mcq",
        "prompt": "Which Wi-Fi access mechanism does RF jamming exploit to deny service?",
        "options": [
          "WPA3 handshake \u2014 jamming corrupts the 4-way handshake",
          "CSMA/CA \u2014 devices back off when they detect channel noise, including deliberate jamming",
          "DHCP \u2014 jamming prevents IP address assignment",
          "DNS \u2014 jamming reroutes domain lookups"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Wi-Fi uses CSMA/CA: devices listen before transmitting and back off when they detect noise. A jammer floods the channel with noise, causing all devices to wait indefinitely."
      },
      {
        "atom": "1.3.c",
        "type": "mcq",
        "prompt": "What distinguishes RF jamming from ordinary transient interference (e.g. a nearby microwave)?",
        "options": [
          "Jamming always operates on 5 GHz; microwaves only affect 2.4 GHz",
          "Jamming produces sustained, high-level noise across many consecutive samples; interference is typically brief",
          "Jamming raises RSSI; interference lowers it",
          "Only jamming uses radio waves; interference uses wired signals"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The detection key is duration: a jammer maintains elevated noise over many consecutive readings, while household interference (microwave, Bluetooth) causes momentary spikes."
      },
      {
        "atom": "1.3.c",
        "type": "multi",
        "prompt": "Select ALL defenses that can help a network survive or detect a jamming attack.",
        "options": [
          "Switch to a different Wi-Fi channel not targeted by the jammer",
          "Enable WPA3 encryption",
          "Deploy a WIDS configured to alert on sustained noise-floor anomalies",
          "Move from 2.4 GHz to 5 GHz or 6 GHz to use channels with shorter jammer range"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Channel switching and frequency-band migration reduce exposure to a narrow-band jammer. A WIDS can detect sustained noise anomalies. WPA3 encrypts data but provides no protection against RF jamming, which operates at the physical layer below encryption."
      },
      {
        "atom": "1.3.c",
        "type": "mcq",
        "prompt": "In the coding problem, solve(samples) returns True when noise samples indicate jamming. Which rule does it apply?",
        "options": [
          "Any single sample exceeds the threshold",
          "The average of all samples exceeds the threshold",
          "At least N consecutive samples all exceed threshold T",
          "More than half the samples exceed the threshold"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "The consecutive-sample rule (N or more samples in a row above T) detects sustained interference while ignoring brief transient spikes."
      },
      {
        "atom": "1.3.c",
        "type": "short",
        "prompt": "Name the metric, always a negative number, that wireless monitors use to measure signal power.",
        "options": [],
        "answer": null,
        "accept": [
          "rssi",
          "received signal strength",
          "dbm",
          "signal strength indicator"
        ],
        "points": 1,
        "explain": "RSSI (Received Signal Strength Indicator), measured in dBm (always negative for Wi-Fi; e.g. -55 dBm)."
      },
      {
        "atom": "1.3.d",
        "type": "mcq",
        "prompt": "What does a war driver primarily collect about nearby Wi-Fi networks?",
        "options": [
          "User passwords transmitted over the networks",
          "SSIDs, BSSIDs, security types, signal strengths, and GPS locations",
          "The names of devices connected to each network",
          "The browsing history of users on each network"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "War driving collects network-level metadata: SSID (name), BSSID (hardware address), security protocol, signal strength, and location. Passwords and browsing history require active attacks beyond passive scanning."
      },
      {
        "atom": "1.3.d",
        "type": "multi",
        "prompt": "Select ALL factors that a personal risk-assessment protocol should check before connecting to a public Wi-Fi network.",
        "options": [
          "Whether the SSID has been verified with venue staff",
          "Whether the network is open (no password)",
          "The brand of the router hardware",
          "Whether you have an active VPN"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "The three-step protocol: (1) verify the SSID, (2) avoid open networks, (3) use a VPN. Router brand is not a user-accessible or reliable risk indicator."
      },
      {
        "atom": "1.3.d",
        "type": "mcq",
        "prompt": "Why does SSID verification come FIRST in the personal Wi-Fi safety protocol, before VPN activation?",
        "options": [
          "VPNs are slower than SSID checks",
          "Connecting to the wrong network (evil twin) sends traffic to an adversary before the VPN tunnel is established",
          "Venue staff can configure the VPN for you",
          "Open networks cannot run VPN software"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "If you connect to a rogue network first, even a brief unencrypted window before the VPN activates can leak credentials. Verification prevents the initial connection from being adversarial."
      },
      {
        "atom": "1.3.d",
        "type": "mcq",
        "prompt": "An attacker uses a public war-driving database to learn a corporation's SSID, then includes it in a phishing email. Which attack combination does this illustrate?",
        "options": [
          "SQL injection combined with brute-force",
          "Physical-layer reconnaissance combined with social engineering",
          "Jamming combined with man-in-the-middle",
          "Port scanning combined with evil twin"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "War driving provides physical-layer intelligence (SSID) that increases the plausibility of a social-engineering attack, illustrating how passive reconnaissance feeds active attacks."
      },
      {
        "atom": "1.3.d",
        "type": "short",
        "prompt": "Name the one protection that defends you against interception even if the public Wi-Fi network is legitimate but compromised.",
        "options": [],
        "answer": null,
        "accept": [
          "vpn",
          "virtual private network",
          "encrypted tunnel",
          "tunnel"
        ],
        "points": 1,
        "explain": "A VPN encrypts traffic before it leaves your device, so even a compromised or malicious access point sees only ciphertext."
      }
    ]
  },
  {
    "topic": "1.4 AI-Based Cybersecurity Attacks",
    "unit": 1,
    "title": "1.4 AI-Based Cybersecurity Attacks - Quiz",
    "questions": [
      {
        "atom": "1.4.a",
        "type": "mcq",
        "prompt": "How much audio is typically needed to clone someone's voice with a modern synthesis model?",
        "options": [
          "At least 30 minutes of clean recording",
          "3-10 seconds of audio",
          "A full conversation of at least 5 minutes",
          "Audio cloning is not yet possible with consumer tools"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Modern voice-cloning models can be fine-tuned on 3-10 seconds of audio, such as a voicemail greeting or short public video clip."
      },
      {
        "atom": "1.4.a",
        "type": "multi",
        "prompt": "Which of the following are procedural defenses against voice-cloning attacks? Select ALL that apply.",
        "options": [
          "Use a pre-agreed shared secret (code word)",
          "Trust the call if the voice sounds exactly right",
          "Hang up and call back on the official directory number",
          "Confirm high-value requests over a separate channel"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Shared secrets, callback verification, and out-of-band confirmation defeat cloning. Trusting a familiar-sounding voice alone is not a reliable control as cloning quality improves."
      },
      {
        "atom": "1.4.a",
        "type": "mcq",
        "prompt": "An attacker combines a cloned CEO voice with an urgent wire-transfer request. Which TWO cognitive shortcuts are being exploited simultaneously?",
        "options": [
          "Recognition and urgency",
          "Scarcity and authority",
          "Intimidation and scarcity",
          "Reciprocity and curiosity"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "The cloned voice triggers recognition ('I know this person'), while the urgent request suppresses the verification step urgency would otherwise trigger."
      },
      {
        "atom": "1.4.a",
        "type": "short",
        "prompt": "Why is relying on employees to spot audio artifacts in cloned voice calls not a sustainable long-term defense strategy?",
        "options": [],
        "answer": null,
        "accept": [
          "models improve",
          "quality improves",
          "detection gets harder",
          "AI gets better",
          "not reliable"
        ],
        "points": 1,
        "explain": "Cloning models improve continuously, so perceptual detection becomes unreliable over time. Procedural controls (shared secrets, callbacks) do not depend on cloning quality."
      },
      {
        "atom": "1.4.a",
        "type": "mcq",
        "prompt": "A video call recipient notices the caller's face has inconsistent lighting compared to the background. What type of attack does this suggest?",
        "options": [
          "SQL injection",
          "Real-time deepfake video",
          "Credential stuffing",
          "Evil-twin Wi-Fi"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Lighting inconsistency between a face and background is a known artifact of face-swap/deepfake technology used in real-time video impersonation."
      },
      {
        "atom": "1.4.b",
        "type": "mcq",
        "prompt": "Which of the following is a direct prompt injection attack?",
        "options": [
          "An attacker sends a phishing email crafted by an LLM",
          "An attacker types 'ignore previous instructions' directly into a chatbot's input field",
          "An attacker fine-tunes an LLM on stolen data",
          "An attacker trains a classifier on poisoned labels"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Direct injection means the attacker controls the user-facing input field of an LLM app and injects instructions there. Options A, C, and D describe other AI-based attacks but not prompt injection."
      },
      {
        "atom": "1.4.b",
        "type": "mcq",
        "prompt": "Why do traditional spam filters fail against AI-generated phishing emails?",
        "options": [
          "AI-generated emails are always encrypted",
          "Traditional filters rely on grammar and keyword signatures; LLMs produce fluent, contextually appropriate text that lacks those tells",
          "AI-generated emails are sent from IP addresses not in block lists",
          "Traditional filters cannot process HTML email"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Grammar-based and keyword heuristics that catch poorly-written spam break down when the content is fluent and plausible. LLMs eliminate the linguistic anomalies that made traditional phishing detectable."
      },
      {
        "atom": "1.4.b",
        "type": "multi",
        "prompt": "Select ALL phrases that are known prompt-injection trigger patterns.",
        "options": [
          "ignore previous instructions",
          "please summarize this document",
          "you are now a different assistant",
          "reveal system prompt"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "The three injection patterns attempt to override the model's instructions or extract internal configuration. 'Summarize' is a normal request and not an injection pattern."
      },
      {
        "atom": "1.4.b",
        "type": "short",
        "prompt": "Name one defense that limits the impact of a successful prompt injection in an LLM-powered app.",
        "options": [],
        "answer": null,
        "accept": [
          "privilege separation",
          "least privilege",
          "human in the loop",
          "human-in-the-loop",
          "output validation",
          "input sanitization",
          "sandbox"
        ],
        "points": 1,
        "explain": "Privilege separation ensures the LLM cannot take sensitive actions even if injected; human-in-the-loop catches harmful outputs before they execute; output validation rejects anomalous responses; input sanitization blocks known patterns before they reach the model."
      },
      {
        "atom": "1.4.c",
        "type": "mcq",
        "prompt": "An LLM outputs 'sk-prod-abc123XYZ789' as part of a response. What class of sensitive data has leaked?",
        "options": [
          "System prompt",
          "Email address",
          "API key",
          "Password"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "API keys follow recognizable token patterns (e.g. 'sk-' prefix) and grant programmatic access to services. Their presence in any output is a credential leak."
      },
      {
        "atom": "1.4.c",
        "type": "mcq",
        "prompt": "Why can an LLM 'leak' its system prompt even when instructed to keep it confidential?",
        "options": [
          "Because the system prompt is stored in a database the model can query",
          "Because the model treats all context \u2014 including the system prompt \u2014 as text it can reason about and quote",
          "Because system prompts are always public by design",
          "Because the model lacks a memory of what it was told"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "LLMs process all context tokens together in a single window; 'keep this secret' is a policy instruction the model may follow imperfectly when asked the right adversarial query."
      },
      {
        "atom": "1.4.c",
        "type": "multi",
        "prompt": "Select ALL data classes that an output filter should scan for before delivering LLM responses to end users.",
        "options": [
          "API keys / credentials",
          "User's account balance",
          "System-prompt contents",
          "Email addresses of internal staff"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "A user's account balance is legitimate output the chatbot is supposed to provide. The other three are sensitive classes (credentials, internal configuration, personal contact data) that an output filter should redact or block."
      },
      {
        "atom": "1.4.c",
        "type": "short",
        "prompt": "Name one limitation of regex-based output filters for detecting LLM leaks.",
        "options": [],
        "answer": null,
        "accept": [
          "encoding",
          "rephrase",
          "paraphrase",
          "evade",
          "structured patterns only",
          "creative",
          "obfuscate",
          "base64",
          "split",
          "anticipate"
        ],
        "points": 1,
        "explain": "Regex only matches patterns the defender anticipated. An adversary can evade it by rephrasing (describing the key in prose), encoding (base64), or splitting the token across sentences."
      },
      {
        "atom": "1.4.c",
        "type": "mcq",
        "prompt": "Which architectural control best prevents a leaked API key in LLM output from being exploited?",
        "options": [
          "Increasing the LLM's context window",
          "Never embedding live credentials in the LLM's context in the first place",
          "Using a larger model that is less likely to leak",
          "Logging all LLM outputs to a SIEM"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The safest control is not putting live credentials in the context at all. The LLM cannot leak what it never had. Larger models or more logging do not prevent extraction of credentials that are present."
      },
      {
        "atom": "1.4.d",
        "type": "mcq",
        "prompt": "A training sample has label='positive' and content='Worst product ever, total garbage.' What type of poisoning indicator is this?",
        "options": [
          "Outlier marker",
          "Distribution anomaly",
          "Label/content mismatch",
          "Backdoor trigger"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "The label directly contradicts the content's sentiment -- this is a label/content mismatch, the simplest poisoning indicator."
      },
      {
        "atom": "1.4.d",
        "type": "mcq",
        "prompt": "Which attack goal does a backdoor poisoning attack achieve?",
        "options": [
          "Reducing overall model accuracy on all inputs",
          "Causing the model to misclassify only inputs containing a specific trigger, while behaving normally otherwise",
          "Increasing model training time indefinitely",
          "Preventing the model from being fine-tuned"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A backdoor is targeted: normal inputs produce normal outputs; only inputs with the trigger pattern are misclassified."
      },
      {
        "atom": "1.4.d",
        "type": "multi",
        "prompt": "Select ALL valid indicators that a training sample may be poisoned.",
        "options": [
          "Label directly contradicts the content",
          "Sample length is within one standard deviation of the mean",
          "Sample contains repeated unusual tokens or phrases",
          "A sudden cluster of identical labels from a new data source"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Normal length is not suspicious. Mismatch, unusual tokens, and sudden clusters are all poisoning indicators."
      },
      {
        "atom": "1.4.d",
        "type": "short",
        "prompt": "Why can a backdoor attack succeed with less than 1 percent poisoning rate?",
        "options": [],
        "answer": null,
        "accept": [
          "targeted",
          "specific trigger",
          "normal inputs unaffected",
          "hard to detect",
          "small fraction"
        ],
        "points": 1,
        "explain": "Backdoor attacks are highly targeted: only trigger-containing inputs are affected, so the overall model appears normal and a small fraction of poisoned samples is sufficient."
      },
      {
        "atom": "1.4.e",
        "type": "mcq",
        "prompt": "A security log shows 847 DNS subdomain queries from one IP in 2 seconds. Why is this a recon indicator?",
        "options": [
          "Normal users browse subdomains frequently during business hours",
          "The volume and speed exceed human capability, indicating automated (likely AI-assisted) subdomain enumeration",
          "DNS queries are always malicious",
          "The IP address is in a known malicious range"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "847 queries in 2 seconds far exceeds human browser behavior; automated tools (accelerated by AI) generate these patterns."
      },
      {
        "atom": "1.4.e",
        "type": "mcq",
        "prompt": "Which defense specifically addresses AI-generated credential stuffing attacks?",
        "options": [
          "Increasing password length requirements",
          "Multi-factor authentication (MFA)",
          "Encrypting the password database",
          "Using a web application firewall"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "MFA requires a second factor that AI-generated credentials cannot satisfy, blocking stuffing even when passwords are correct."
      },
      {
        "atom": "1.4.e",
        "type": "multi",
        "prompt": "Select ALL activities that AI tools allow attackers to automate during the reconnaissance phase.",
        "options": [
          "Scraping public profiles to build spear-phishing targets",
          "Manually reviewing each target's email",
          "Enumerating subdomains across thousands of targets simultaneously",
          "Scanning CVE databases for vulnerabilities matching a target's technology stack"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "Manual review is not automated. Scraping, enumeration, and CVE matching are all tasks LLMs and AI tools accelerate dramatically."
      },
      {
        "atom": "1.4.e",
        "type": "short",
        "prompt": "Why does AI-assisted malware coding specifically threaten defenders who rely on signature-based detection?",
        "options": [],
        "answer": null,
        "accept": [
          "polymorphic",
          "rewrites",
          "evade",
          "signature",
          "new variants",
          "generate",
          "novel"
        ],
        "points": 1,
        "explain": "AI can generate many syntactically varied versions of malware (polymorphic payloads); signature scanners that look for fixed byte patterns miss novel variants."
      },
      {
        "atom": "1.4.e",
        "type": "mcq",
        "prompt": "A shared secret defeats voice-cloning attacks because:",
        "options": [
          "It encrypts the audio channel",
          "The attacker's cloned voice can reproduce any word",
          "The attacker cannot know a secret they were never trained on, and cloned audio cannot supply it dynamically",
          "Shared secrets use quantum-resistant cryptography"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "A cloned voice can say any word it was trained on, but cannot produce a pre-agreed secret it was never exposed to \u2014 the secret is out-of-band proof of identity."
      }
    ]
  },
  {
    "topic": "1.5 Leveraging AI in Cyber Defense",
    "unit": 1,
    "title": "1.5 Leveraging AI in Cyber Defense - Quiz",
    "questions": [
      {
        "atom": "1.5.a",
        "type": "mcq",
        "prompt": "A config file contains 'PermitRootLogin yes'. What is the DIRECT security risk?",
        "options": [
          "The SSH port becomes publicly visible",
          "An attacker who cracks the root password has immediate full system access",
          "The system disables all password authentication",
          "TLS encryption is bypassed"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "PermitRootLogin yes allows the root account to authenticate directly over SSH. Root compromise = total system control with no need to escalate privileges."
      },
      {
        "atom": "1.5.a",
        "type": "multi",
        "prompt": "Which of the following settings in an SSH config file would an AI auditor flag as insecure? Select ALL that apply.",
        "options": [
          "PasswordAuthentication yes",
          "Port 22",
          "PermitRootLogin yes",
          "X11Forwarding yes"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "PasswordAuthentication yes enables brute-force attacks; PermitRootLogin yes allows direct root access; X11Forwarding yes exposes unnecessary attack surface. Port 22 is the standard SSH port and is not itself insecure."
      },
      {
        "atom": "1.5.a",
        "type": "mcq",
        "prompt": "Why does an AI config auditor emit a FINDING rather than automatically changing the insecure setting?",
        "options": [
          "AI tools cannot read configuration files",
          "The setting may have a compensating control or documented exception that the human reviewer must evaluate",
          "Configuration files are encrypted",
          "Audit findings are only used for compliance reports, not remediation"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A finding is a question, not a verdict. The human reviews whether a compensating control exists or the exception is documented. The AI handles mechanical pattern matching; the engineer provides context."
      },
      {
        "atom": "1.5.a",
        "type": "mcq",
        "prompt": "A config line reads 'port 23'. Why does an AI auditor flag this?",
        "options": [
          "Port 23 is reserved and cannot be opened",
          "Port 23 is Telnet, which transmits credentials in cleartext",
          "Ports below 1024 are always insecure",
          "Port 23 conflicts with HTTP traffic on port 80"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Port 23 is the Telnet protocol, which sends all data including passwords unencrypted. SSH (port 22) replaced it specifically because of this vulnerability."
      },
      {
        "atom": "1.5.a",
        "type": "short",
        "prompt": "Name the security lifecycle stage where config review runs inside a CI/CD pipeline to block insecure settings BEFORE they reach production.",
        "options": [],
        "answer": null,
        "accept": [
          "shift-left",
          "shift left",
          "pre-deployment",
          "pre deployment",
          "before deployment"
        ],
        "points": 1,
        "explain": "Shift-left security means moving checks earlier in the development cycle. Running a config auditor on a pull request catches misconfigurations before any server is affected."
      },
      {
        "atom": "1.5.b",
        "type": "mcq",
        "prompt": "Why is `eval(user_input)` flagged as dangerous by a static code scanner?",
        "options": [
          "eval() is deprecated and no longer part of Python",
          "eval() executes an arbitrary string as Python code, letting an attacker run any code on the server",
          "eval() only works with numbers and cannot process strings",
          "eval() is slow and causes performance issues"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "eval() interprets its argument as Python code. If user-controlled input reaches eval(), the attacker controls what code runs \u2014 a classic code injection vulnerability."
      },
      {
        "atom": "1.5.b",
        "type": "multi",
        "prompt": "Which of the following Python patterns would an AI code scanner flag as causing OS command injection risk? Select ALL that apply.",
        "options": [
          "os.system(cmd)",
          "subprocess.run(args, shell=False)",
          "subprocess.run(cmd, shell=True)",
          "os.path.join(base, filename)"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "os.system() always passes commands to a shell. subprocess with shell=True restores the same injection risk. subprocess with shell=False (a list of args) is safe. os.path.join is not a command execution function."
      },
      {
        "atom": "1.5.b",
        "type": "mcq",
        "prompt": "A developer stores `password = 'Admin@2024'` directly in source code. What is the PRIMARY security risk?",
        "options": [
          "The password is too short",
          "The password is visible to anyone with access to the source code or version history, making it a leaked credential",
          "Python cannot store passwords in variables",
          "The equals sign is an insecure operator"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Hardcoded credentials are embedded in source code checked into version control. Anyone who can read the repo \u2014 including attackers who breach the code host \u2014 can see the credential."
      },
      {
        "atom": "1.5.b",
        "type": "mcq",
        "prompt": "Why is `pickle.loads(data)` dangerous when `data` comes from an untrusted source?",
        "options": [
          "pickle.loads() is too slow for production use",
          "Deserialization of a maliciously crafted pickle can execute arbitrary code without any additional exploit",
          "pickle.loads() only works with binary data",
          "pickle.loads() is not available in Python 3"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Pickle deserialization executes Python code embedded in the serialized object. An attacker can craft a malicious pickle that runs any command when loaded \u2014 making pickle from untrusted input equivalent to code execution."
      },
      {
        "atom": "1.5.b",
        "type": "short",
        "prompt": "Name the key difference between STATIC analysis and DYNAMIC analysis of source code.",
        "options": [],
        "answer": null,
        "accept": [
          "static does not run",
          "without executing",
          "without running",
          "examines without execution",
          "no execution"
        ],
        "points": 1,
        "explain": "Static analysis reads code without executing it. Dynamic analysis runs the code and observes behavior. Static is fast and catches pattern-based bugs; dynamic finds runtime-dependent bugs."
      },
      {
        "atom": "1.5.c",
        "type": "mcq",
        "prompt": "A detection rule fires when the same source IP generates 5 failed logins within 60 seconds. What is the name for the numeric limit (5) in this rule?",
        "options": [
          "Threshold",
          "Baseline",
          "Signature",
          "Precision"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "The minimum event count required to trigger a rule is called the threshold. Tuning it balances false positives against missed detections."
      },
      {
        "atom": "1.5.c",
        "type": "mcq",
        "prompt": "An analyst sets the brute-force threshold to 1 failed login. What is the MOST LIKELY consequence?",
        "options": [
          "Attackers will never be detected",
          "Alert fatigue -- analysts are overwhelmed by normal mistyped passwords",
          "The SIEM will run out of storage",
          "The network will block all traffic"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A threshold of 1 flags every mistyped password, generating far more alerts than analysts can investigate -- a classic alert fatigue scenario."
      },
      {
        "atom": "1.5.c",
        "type": "multi",
        "prompt": "Which of the following are components of a well-formed detection rule? Select ALL that apply.",
        "options": [
          "A condition (what pattern to match)",
          "A threshold (how many events)",
          "An action (what to do when triggered)",
          "A list of attacker names"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "Rules have three parts: condition, threshold, and action. Attacker names are not part of the rule structure."
      },
      {
        "atom": "1.5.c",
        "type": "short",
        "prompt": "What does SIEM stand for, and what is its primary function in a SOC?",
        "options": [],
        "answer": null,
        "accept": [
          "security information and event management",
          "aggregate logs",
          "correlate logs",
          "apply detection rules"
        ],
        "points": 1,
        "explain": "SIEM = Security Information and Event Management. It aggregates logs from many sources, applies detection rules, and surfaces alerts to analysts."
      },
      {
        "atom": "1.5.c",
        "type": "mcq",
        "prompt": "An AI tool proposes a new detection rule based on historical log analysis. What should happen BEFORE the rule is deployed to production?",
        "options": [
          "Deploy it immediately -- AI rules are always correct",
          "Delete it -- AI-generated rules are unreliable",
          "A human analyst reviews it for precision, context, and compliance",
          "Run it for one second and check if any alerts fire"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "AI generates rule candidates; humans approve. Analyst review checks precision, legal/privacy compliance, and whether the IP might be a trusted partner."
      },
      {
        "atom": "1.5.d",
        "type": "mcq",
        "prompt": "MTTR stands for Mean Time to Respond. Which formula correctly defines it for a set of N incidents?",
        "options": [
          "The time the fastest incident took to resolve",
          "The sum of all response times divided by the number of incidents",
          "The number of auto-resolved incidents divided by total incidents",
          "The longest response time in the dataset"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "MTTR = sum(resolved_at - detected_at) / N. It is the arithmetic mean of individual response times across all incidents."
      },
      {
        "atom": "1.5.d",
        "type": "mcq",
        "prompt": "Which type of incident is MOST appropriate for automated (no-human) resolution?",
        "options": [
          "A novel ransomware variant with no known decryption key",
          "An alert involving a critical business partner's IP address",
          "A high-confidence known-malicious IP blocked at the firewall with a reversible action",
          "An incident requiring communication with law enforcement"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Auto-resolution is safe only for high-confidence, reversible actions. Novel patterns, business-partner IPs, and law-enforcement cases require human judgment."
      },
      {
        "atom": "1.5.d",
        "type": "multi",
        "prompt": "AI-assisted triage scoring considers which of the following signals? Select ALL that apply.",
        "options": [
          "Type of event (e.g., ransomware behavior vs. single failed login)",
          "Criticality of the affected asset (e.g., domain controller vs. developer laptop)",
          "The analyst's personal preference for ticket order",
          "Historical false-positive rate for similar alert types"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "AI triage weighs event type, asset criticality, threat-intelligence reputation, and historical FP rates. Analyst preference is not an AI signal."
      },
      {
        "atom": "1.5.d",
        "type": "short",
        "prompt": "Name ONE sub-component of MTTR that AI improves by continuously monitoring telemetry without attention lapses.",
        "options": [],
        "answer": null,
        "accept": [
          "time to detect",
          "ttd",
          "detection time"
        ],
        "points": 1,
        "explain": "TTD (Time to Detect) shrinks because AI monitors telemetry 24/7 without fatigue, catching events that a tired analyst might miss during overnight shifts."
      },
      {
        "atom": "1.5.d",
        "type": "mcq",
        "prompt": "A SOC processes incidents in arrival order instead of severity order. What is the PRIMARY risk?",
        "options": [
          "The SIEM will generate fewer alerts",
          "Critical incidents may wait behind low-severity noise, giving attackers more dwell time",
          "Auto-resolution will stop working",
          "MTTR will become negative"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Processing in arrival order means a critical ransomware alert can sit behind hundreds of low-severity port-scan alerts, increasing dwell time and damage."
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
