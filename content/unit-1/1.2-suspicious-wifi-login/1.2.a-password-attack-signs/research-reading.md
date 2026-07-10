# Research Reading: Password-Attack Signs
## Atom 1.2.a — Failed Attempts, Unusual Times, Unknown Devices

> **AP Learning Objective:** 1.2.A
> **Course Skill:** Detect Attacks
> **Companion atom:** `atom.md` in this directory (600-900 word lesson)
> **Depth level:** Reference document — 2,000-4,000 words

---

## AP Learning Objectives for This Atom

Learning Objective 1.2.A requires students to identify observable indicators of a password-based
attack against an authentication system. The framework tests the ability to:

1. Recognize authentication log entries that constitute evidence of brute-force or credential-
   stuffing activity.
2. Distinguish the three primary signal classes — repeated failure spikes, temporal anomalies, and
   unknown device introductions — and explain the evidentiary weight of each.
3. Articulate why correlation of multiple signals reduces false-positive rates in detection rules.
4. Describe the appropriate initial response steps when an attack is confirmed: lockout, side-channel
   notification, password reset, and log review for prior success events.

The AP exam does not require students to configure a SIEM or write production detection rules;
it does require students to read a scenario, identify which signals are present, and explain why
those signals indicate an attack rather than legitimate behavior.

---

## Technical Background: The Authentication Log as Evidence

Every authentication event — whether a successful login, a failed attempt, an account lockout,
or a session termination — generates a log record. The structure of that record varies by system,
but virtually all authentication logs capture four minimum fields:

- **Timestamp** — when the event occurred, typically to millisecond precision in enterprise systems
  and to second precision in consumer routers.
- **Username or account identifier** — who was targeted by the attempt.
- **Outcome** — success, failure, or lockout.
- **Source identifier** — the IP address of the requester; on local networks, sometimes also a
  device hostname or MAC address.

These four fields are sufficient to reconstruct the pattern of any attack. Defenders read
authentication logs the same way a forensic accountant reads transaction records: the individual
entries are raw data, but the pattern across entries is the evidence.

### How Automated Attacks Differ From Human Behavior

A legitimate user interacts with an authentication system in a fundamentally different rhythm than
an automated attack tool. Human typing, session management, and re-authentication produce a low,
irregular rate of login events — typically one to five per day for a standard business account.
The events cluster around predictable time windows (morning login, post-lunch re-authentication,
end-of-day session close) and originate from a stable, small set of devices.

An automated tool such as Hydra, Medusa, or a custom credential-stuffing script does not need
to think, type, or navigate a user interface. It submits login requests at the maximum rate the
network and the target server will accept, potentially hundreds or thousands of attempts per
minute. The resulting log pattern is mechanistically different: a dense burst of identically
structured failure records within a very short time window, all targeting the same account or
rotating through a list of accounts, from a single source IP or a rotating proxy pool.

The contrast is detectable without machine learning. A defender reviewing a raw log can see the
burst pattern with the naked eye. The challenge is automating that detection reliably enough to
generate actionable alerts without overwhelming security teams with false positives.

---

## Signal 1: Authentication Failure Spikes

### Definition and Threshold Theory

An authentication failure spike is a rapid cluster of failed login events for the same account
within a short time window. The two parameters that define the threshold are: the count of
failures (N) and the time window (T). Security operations practitioners commonly express this as
"N failures in T seconds triggers an alert."

The choice of N and T involves a deliberate tradeoff:

- **Too sensitive (low N, wide T):** A user who miskeys their password on a phone keyboard twice,
  walks away, and returns an hour later might accumulate three failures in sixty minutes — well
  below the attack rate but potentially triggering a low-threshold rule.
- **Too lenient (high N, wide T):** An attacker running a slow, low-and-slow credential stuffing
  campaign that submits one attempt every ten minutes can accumulate hundreds of failures over
  days without ever triggering a minute-level threshold.

A widely cited operational baseline, referenced in security operations training curricula including
SANS and Cybrary, is five failures in sixty seconds as a detection threshold for automated
attacks. This threshold is calibrated to catch tools that submit requests rapidly (most automated
tools attempt far more than five per minute) while remaining high enough that a user who retypes
their password five times in a row — possible but unusual — does not generate a false positive
unless the pattern persists.

NIST SP 800-63B Section 5.2.2 addresses rate limiting from the defender's perspective: verifiers
shall implement controls to limit the rate of authentication attempts. NIST's revision 4
guidance recommends a threshold of approximately 100 failed attempts before enforcing a lockout,
favoring progressive throttling (increasing delays between permitted attempts) over hard lockout
to avoid denial-of-service conditions where an attacker intentionally locks legitimate accounts.
Production deployments commonly combine both: progressive delays for accounts with moderate failure
counts and hard lockout with administrator notification after a higher threshold.

### Differentiating Attack Subtypes by Failure Pattern

The shape of the failure spike encodes information about which attack type is in progress:

- **Pure brute force:** Sequential or random passwords, all for one account, extremely high rate.
  Log shows a continuous stream of `FAIL` events with no pattern in the password values (though
  most tools log only the username and not the attempted password).
- **Dictionary attack:** Same high rate, same account, but the attacker is working through a
  wordlist. From the log, indistinguishable from brute force unless the attempted passwords are
  logged, which some systems do at DEBUG level.
- **Credential stuffing:** Multiple accounts each receiving a small number of attempts — sometimes
  just one — in rapid succession from the same source IP. The pattern looks like a horizontal
  sweep across accounts rather than a vertical spike against one. Detection requires aggregating
  failures across accounts, not just per account.
- **Password spraying:** One attempt per account, but with a single common password, targeting
  many accounts simultaneously. The per-account failure count is one, making per-account
  thresholds ineffective; detection requires a per-source-IP threshold.

Understanding these subtypes is important for tuning detection correctly. A threshold that catches
brute force may miss credential stuffing; catching spraying requires a different aggregation
dimension entirely.

---

## Signal 2: Temporal Anomalies

### Behavioral Baselines and Deviation Detection

Every user account has an implicit behavioral baseline: the distribution of times at which that
account typically authenticates. For most people, this distribution is highly non-uniform —
concentrated in working hours, sparse or absent in the middle of the night and on weekends.

A Security Information and Event Management (SIEM) system with User and Entity Behavior Analytics
(UEBA) capabilities builds an explicit statistical model of this baseline per account and computes
a deviation score for each new authentication event. An event at 03:00 on a Sunday from an
account that has never logged in outside of 08:00-18:00 Monday-Friday would receive a high
deviation score and trigger a high-priority alert.

Without a SIEM, the same signal is visible to a human analyst reviewing timestamps in a log file.
The key indicators are:

- Login in the early morning hours (00:00-05:00) for accounts whose history shows no such pattern.
- Login on holidays or weekends for accounts whose history is weekday-only.
- Successful login immediately following a failure spike at an anomalous time — strong evidence
  the attack succeeded.

### Why Attackers Choose Off-Hours

Attackers deliberately target off-hours for two reasons. First, security operations teams at
organizations that do not maintain 24-hour coverage (many small and mid-size organizations) are
understaffed or unstaffed overnight, meaning an alert generated at 03:00 may not be reviewed
until 08:00 — giving the attacker a multi-hour window. Second, many automated response controls
that require human approval (account investigation, escalated lockout) are slower overnight,
increasing dwell time between initial compromise and detection.

For home routers — the scenario context of this unit — there is no security team at all. An
attacker who compromises a home router admin account at 02:00 may have hours to reconfigure
DNS, add firewall rules, or install persistent access before the homeowner wakes and notices
unusual behavior.

### Time-Zone Considerations in Forensics

Authentication logs record timestamps in the system's configured timezone. When investigating
incidents, analysts must be careful to normalize timestamps to a common reference (UTC is
standard) before comparing logs from multiple systems. An attacker operating from a remote
timezone may generate "anomalous" timestamps that appear to be off-hours only because the
analyst is using local time. Consistent use of UTC timestamps in all log records is a best
practice specified in NIST SP 800-92 (Guide to Computer Security Log Management).

---

## Signal 3: Unknown Device Detection

### MAC Address and Device Fingerprinting

Network devices are identified at the hardware level by their Media Access Control (MAC) address —
a 48-bit identifier that is nominally unique to each network interface and burned in at the factory.
When a device connects to a Wi-Fi network or authenticates to a corporate access point, the MAC
address is recorded alongside the authentication event.

Routers and access points maintain a table of previously seen MAC addresses. A device that has
never connected before — a "first-seen" device — is flagged as unknown. In the context of a home
router admin panel, a first-seen device logging in with the admin credential is strong evidence
of compromise, because home router admin access is typically used from a small, stable set of
devices (the homeowner's laptop or phone).

### Limitations of MAC Address Tracking

MAC address tracking has well-known limitations that defenders must understand:

- **MAC randomization:** Modern smartphones (iOS 14+, Android 10+) randomize their MAC address
  per network to prevent tracking. A legitimate user connecting from a new phone may show as
  an unknown device even though the person is authorized.
- **MAC spoofing:** An attacker who knows a trusted device's MAC address can spoof it in software,
  making their device appear as a known device. MAC address alone is not a strong authentication
  factor; it is a supporting indicator, not definitive evidence.
- **DHCP lease recycling:** On networks with many transient devices, IP-to-hostname mappings
  may reassign, making IP-based device identification unreliable without corroborating MAC data.

Despite these limitations, unknown device detection remains a valuable signal when combined with
other indicators. A new MAC address alone warrants investigation; a new MAC address combined with
a failure spike and an off-hours timestamp warrants treating the account as compromised.

### User Agent and Geolocation as Supplementary Signals

On web-based authentication systems (cloud services, webmail, Wi-Fi captive portals with logging),
additional device signals include the HTTP User-Agent string (browser and operating system
identification) and geolocation derived from the source IP address. An account that has
historically authenticated from a single country suddenly authenticating from a foreign IP in a
different country is a strong anomaly signal, used by many major cloud platforms to trigger
additional verification challenges.

---

## Correlation: Why Multiple Signals Matter

Each of the three primary signals generates false positives in isolation:

- A failure spike can result from a user forgetting their password and trying several variations.
- An off-hours login can result from a user traveling in a different time zone.
- An unknown device can result from a user buying a new phone.

The power of signal correlation lies in the joint probability of all three occurring
simultaneously for a benign reason. The probability of a single false positive (legitimate
explanation for one signal) is moderate. The probability of a legitimate explanation for all
three signals co-occurring simultaneously is very low. This is the mathematical basis for
correlation-based detection rules in SIEM systems.

The principle is formalized in the MITRE ATT&CK framework's concept of "detection stacking":
multiple indicators of the same technique, each individually weak, combine to produce a high-
confidence detection when observed together. In authentication contexts, the canonical correlation
rule is: "five or more failures within sixty seconds, from a previously unseen source IP,
between midnight and 05:00, for an account with no prior off-hours activity."

---

## Techniques and Taxonomy

### Primary Attack Categories

**Brute-Force Attack:** Exhaustive enumeration of all possible passwords within a defined
character set and length range. Computationally expensive but guaranteed to succeed given
sufficient time and no lockout. Practical only for short passwords or offline attacks against
stolen hashes.

**Dictionary Attack:** Structured guessing from a curated wordlist ordered by likelihood.
Dramatically more efficient than exhaustive brute force against real-world passwords. The
RockYou wordlist (14 million entries from the 2009 breach) cracks a large fraction of commonly
chosen passwords in seconds on modern hardware.

**Credential Stuffing:** Automated use of username/password pairs from one breach against other
services. Effective because a significant fraction of users reuse identical credentials across
multiple services. Does not require cracking any hashes — the credentials are already known.
Generates a distinctive horizontal sweep pattern across accounts rather than a vertical spike
against one.

**Password Spraying:** Single common password attempted against many accounts. Designed to
evade per-account lockout thresholds by staying below the failure count limit for each individual
account. Detection requires per-IP or per-network-segment aggregation.

**Reverse Brute Force:** Attacker fixes the password (a known commonly used value such as
`123456`) and enumerates usernames. Inverts the standard model and evades username-centric
detection.

**Hybrid Attack:** Combines dictionary and brute-force strategies — starts with a wordlist, then
appends or prepends character sequences to wordlist entries, expanding coverage without full
exhaustive enumeration.

### Detection Dimensions

| Detection Dimension | Catches | Misses |
|---|---|---|
| Per-account failure count | Brute force, dictionary | Spraying, slow stuffing |
| Per-IP failure count | Spraying, fast stuffing | Distributed botnet attacks |
| Time-of-day anomaly | Off-hours attacks | Attackers in attacker's own business hours |
| New device / IP | First-access compromise | Attacker using known IP/device |
| Velocity across accounts | Stuffing, spraying | Single-account attacks |

Robust detection combines all five dimensions, producing correlated alerts rather than isolated
single-dimension signals.

---

## Defense Playbook

### Preventive Controls

1. **Account lockout policy:** After N failed attempts within T seconds, lock the account for a
   defined duration or until administrator review. Progressive delays (1 second after the third
   failure, 5 seconds after the fifth, 30 seconds after the seventh) reduce attacker throughput
   without locking out legitimate users permanently.

2. **CAPTCHA challenges:** After a moderate failure count, present a CAPTCHA to distinguish
   human from automated activity. CAPTCHAs add friction for bots; they do not stop determined
   human attackers.

3. **IP-based rate limiting:** Throttle or block source IPs that generate excessive failure counts
   across any account. Catches spray and stuffing attacks from non-distributed sources.

4. **Breach-credential checking:** During password creation and change, verify that the chosen
   password does not appear in known breach databases. NIST SP 800-63B Section 5.1.1.2 explicitly
   requires this for compliant verifiers. Services exposing this check include HIBP (Have I Been
   Pwned), which uses a k-anonymity model to allow checking without transmitting the full password.

5. **MFA enrollment:** A second factor (TOTP, hardware key) renders a stolen password insufficient
   for authentication. Even if the brute force succeeds, the attacker cannot complete
   authentication without the second factor. See atom 1.2.c for full treatment.

### Detective Controls

1. **Authentication log collection and retention:** All authentication events must be logged and
   retained for a minimum period (NIST recommends 90 days for most systems; longer for regulated
   environments).

2. **Threshold-based alerting:** Implement the N-failures-in-T-seconds rule in the logging
   infrastructure or SIEM. Generate actionable alerts routed to a security team or automated
   response system.

3. **Behavioral baseline monitoring:** Track per-account login time distributions and flag
   deviations beyond a defined threshold (e.g., more than two standard deviations from the
   historical mean login hour).

4. **New device alerting:** Notify the account owner via a side channel (registered email or
   phone) whenever a first-seen device authenticates successfully. Many consumer services
   implement this automatically.

### Responsive Controls

1. **Immediate lockout on threshold breach:** Automated lockout stops ongoing brute-force
   attempts. The lock must not be self-resettable through the same credential channel that is
   being attacked.

2. **Side-channel notification:** Email or SMS the account owner that unusual activity was
   detected. The notification must not go through the potentially compromised channel.

3. **Forced password reset from a verified device:** Require re-authentication from a trusted
   device (previously known MAC/device) before allowing a password change.

4. **Log review for prior success events:** Before treating the incident as contained, review all
   authentication events for the account for the attack period. If a `SUCCESS` event appears
   before the lockout threshold was reached, the account is already compromised and a full
   incident response is required — password reset alone is insufficient.

5. **Session invalidation:** If prior compromise is confirmed, invalidate all active sessions
   (revoke all tokens and cookies) to terminate any attacker sessions that were established
   before detection.

---

## Real-World Incidents

### RockYou Breach (2009)

RockYou.com, a social game and widget platform, suffered a SQL injection attack in December 2009.
The attacker extracted the plaintext passwords of approximately 32 million user accounts. The
database stored passwords without any hashing — a fundamental failure of credential storage
practice. The extracted password list, sorted by frequency, revealed the distribution of
real-world password choices: `123456` appeared more than 290,000 times; `12345678`, `password`,
`iloveyou`, and `princess` ranked in the top ten. The resulting `rockyou.txt` file, distributed
widely in security research and offensive tool packages, became the de facto standard wordlist for
dictionary attack demonstrations and real-world credential attacks. The incident demonstrated that
the most common passwords in breach data reflect choices made by millions of users independently,
providing attackers with a probabilistically efficient starting point for any dictionary attack.

### LinkedIn Password Breach (2012, fully disclosed 2016)

In June 2012, LinkedIn suffered a breach that initially appeared to expose approximately 6.5
million user password hashes. Four years later, in May 2016, the full scope became clear: 117
million account credentials had been extracted. LinkedIn had stored passwords as unsalted SHA-1
hashes — a critical failure. Because SHA-1 is a deterministic function with no per-password
randomization (the purpose of a salt), any two users with the identical password produced the
identical hash. Attackers could precompute a rainbow table — a lookup table mapping known
passwords to their SHA-1 hashes — and crack the entire dataset in bulk. Approximately 90 percent
of the 117 million hashes were cracked within 72 hours of the full dataset becoming public. The
cracked credentials were immediately weaponized in credential-stuffing campaigns against other
services, since many users had reused their LinkedIn password elsewhere. The incident is cited in
authentication security literature as a textbook example of the intersection of poor hash storage,
credential reuse, and the credential-stuffing attack vector.

### Colonial Pipeline (2021)

In May 2021, Colonial Pipeline, the operator of the largest fuel pipeline in the United States,
suffered a ransomware attack attributed to the DarkSide criminal group. The initial intrusion
vector was a compromised VPN credential. Post-incident forensic investigation revealed that the
compromised account used a password that appeared in a previously leaked credential dump —
consistent with credential stuffing or targeted password reuse exploitation. The account did not
have MFA enabled. The pipeline was shut down for approximately six days, causing fuel shortages
across the southeastern United States. The incident became the highest-profile example of the
real-world physical consequences of authentication failure and is cited by CISA and NSA in
guidance on MFA adoption for critical infrastructure. The specific failure mode — a single
credential with no second factor, using a reused password — is directly addressable by the
controls discussed in this atom and in atoms 1.2.b and 1.2.c.

### 2013 Target Data Breach (Credential-Based Lateral Movement)

Target Corporation's 2013 breach, which exposed approximately 40 million payment card records,
originated with stolen credentials from a third-party HVAC vendor. The vendor's credentials were
used to access Target's vendor portal, from which attackers escalated access to the payment
processing network through a combination of network segmentation failures and additional
credential exploitation. The attack demonstrates the lateral movement phase that follows
successful authentication: once an attacker has valid credentials, the authentication log
may show only a single success event, with no preceding failure spike (because the credentials
were obtained by phishing or theft, not brute force). This underscores the importance of the
"unknown device" signal and post-authentication behavioral monitoring as complementary controls
that detect compromise even without a failure spike.

---

## Terminology Reference

**Authentication failure spike:** A rapid cluster of failed login events for a single account
within a short time window; primary log-based indicator of automated password guessing.

**Behavioral baseline:** The statistical characterization of a user account's historical login
patterns (time of day, day of week, source IP range, device identifiers); the reference against
which anomaly detection computes deviation scores.

**Brute-force attack:** An attack strategy that attempts every possible value in a defined search
space until the correct credential is found; guaranteed to succeed given sufficient time and no
lockout or rate limiting.

**CAPTCHA:** Completely Automated Public Turing test to tell Computers and Humans Apart; a
challenge-response mechanism used to distinguish automated login attempts from human-initiated
ones; adds friction to automated attacks without blocking legitimate users.

**Correlation:** The practice of combining multiple independent signals into a single detection
decision; reduces false-positive rates by requiring simultaneous co-occurrence of indicators
that individually generate noise.

**Credential stuffing:** An attack that uses username/password pairs extracted from one breach to
authenticate against other services, exploiting the high rate of password reuse across services.

**DHCP (Dynamic Host Configuration Protocol):** The network protocol that assigns IP addresses to
devices on a network; DHCP lease records are used to map IP addresses to device identifiers in
authentication logs.

**Dictionary attack:** A brute-force variant that constrains the search space to a wordlist of
likely passwords ordered by statistical probability, dramatically increasing efficiency against
human-chosen passwords.

**Dwell time:** The interval between an attacker's initial access to a compromised system and
the detection of that compromise; shorter dwell time limits attacker impact.

**Hydra / Medusa:** Open-source network authentication brute-forcing tools capable of targeting
SSH, HTTP, FTP, and many other protocols; generate the characteristic high-rate failure spike
visible in authentication logs.

**IP geolocation:** The mapping of a source IP address to an approximate physical location;
used as a supplementary anomaly signal when an account authenticates from an unexpected country
or region.

**Lockout policy:** An authentication control that temporarily or permanently denies access to
an account after a defined number of failed attempts; prevents continued brute-force attempts
but may introduce denial-of-service risk if the threshold is too low.

**MAC address (Media Access Control address):** A 48-bit hardware identifier assigned to each
network interface; used to identify devices in local network authentication logs; subject to
spoofing and, in modern mobile devices, randomization.

**MAC randomization:** A privacy feature in modern mobile operating systems that generates a
random MAC address per network connection, complicating device tracking and unknown-device
detection.

**Password spraying:** An attack that attempts a single common password against many accounts
sequentially; designed to evade per-account lockout thresholds.

**Progressive throttling:** A rate-limiting strategy that introduces increasing delays between
permitted authentication attempts after each failure, slowing automated tools without triggering
immediate lockout.

**Rate limiting:** A control that restricts the number of authentication attempts permitted from
a source IP or for a target account within a defined time window.

**Rainbow table:** A precomputed lookup table mapping common passwords to their hash values;
used to reverse hash functions efficiently; defeated by salting, which makes each hash unique.

**SIEM (Security Information and Event Management):** A platform that aggregates, normalizes,
and analyzes log data from multiple sources to generate correlated security alerts.

**Side-channel notification:** An alert sent to an account owner through a communication channel
separate from the potentially compromised service (e.g., email or SMS notification of a
suspicious login).

**Temporal anomaly:** A login event that occurs at a time significantly deviating from the
account's established behavioral baseline; used as a secondary detection signal.

**UEBA (User and Entity Behavior Analytics):** A category of security analysis that applies
statistical and machine-learning methods to model normal behavior and flag deviations; often
integrated into SIEM platforms.

**Unknown device:** A device identifier (MAC address, IP, or User-Agent) that has not previously
appeared in the authentication history of a given account; a secondary indicator of compromise
or unauthorized access.

---

## AP Exam Focus

The AP Cybersecurity framework tests Learning Objective 1.2.A at the application and analysis
levels. Students should be prepared for:

- **Scenario-based log reading:** A question presents a table or excerpt of authentication log
  entries and asks which entries constitute evidence of an attack. The correct answer requires
  identifying a failure spike, an anomalous timestamp, or an unknown source, not simply noting
  that failures occurred.

- **Signal identification and explanation:** A question describes a detection rule and asks what
  attack behavior it detects or misses. Understanding the per-account vs. per-IP vs. per-time
  dimensions of detection is required.

- **Correlation reasoning:** A question presents three signals independently and asks whether
  each alone is sufficient to confirm an attack. The correct answer requires explaining that
  combination increases confidence while each signal alone is insufficient.

- **Response sequencing:** A question asks what should happen after a failure spike is detected.
  The correct sequence is: lockout, side-channel notify, password reset, log review for prior
  success. Omitting the log review step is a common error.

- **Distinguishing attack types by log pattern:** Brute force produces a vertical spike against
  one account; spraying produces a horizontal distribution across accounts; stuffing produces
  a horizontal distribution with low per-account counts.

---

## Further Study

- **NIST SP 800-63B** (Digital Identity Guidelines, Authentication and Lifecycle Management):
  Section 5.2.2 on rate limiting and throttling; Section 5.1.1.2 on compromised-credential
  checking. Available from NIST at nvlpubs.nist.gov (text reference only — no live URL).

- **NIST SP 800-92** (Guide to Computer Security Log Management): Defines log fields,
  retention periods, and timestamp normalization requirements.

- **SANS Cyber Aces** (Authentication and Access Control module): Free foundational curriculum
  covering authentication log analysis, available through the SANS Institute's public training
  offerings.

- **LetsDefend Free Cybersecurity Resources** (vendor/repos/LetsDefend-Free-Cybersecurity-
  Resources in this repository): Authentication log analysis labs and walkthrough exercises.

- **Cybrary** (Authentication Security module): Scenario-based exercises on log reading and
  threshold tuning; rebuilt locally as sim.html in this atom's directory.

- **MITRE ATT&CK Framework** (Tactic: Credential Access; Techniques T1110.001 through
  T1110.004): Taxonomic reference for brute force, password spraying, credential stuffing, and
  password cracking with detailed detection and mitigation guidance.

- **Have I Been Pwned (HIBP):** Reference implementation of breach-credential checking using the
  k-anonymity API model; described in academic literature as a privacy-preserving approach to
  compromised-credential verification.
