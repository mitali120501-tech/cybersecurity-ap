# Research Reading: Strengthening Authentication — Length, Randomness, and MFA
## Atom 1.2.c — Strengthening Authentication: Length/Complexity, Randomness, MFA

> **AP Learning Objective:** 1.2.C
> **Course Skill:** Mitigate Risk
> **Companion atom:** `atom.md` in this directory (600-900 word lesson)
> **Depth level:** Reference document — 2,000-4,000 words

---

## AP Learning Objectives for This Atom

Learning Objective 1.2.C requires students to explain the design principles behind strong
authentication systems and to evaluate proposed authentication schemes against those principles.
The framework tests the ability to:

1. Explain why password length is the primary driver of brute-force resistance, using the
   search-space formula, and why mandatory complexity rules are insufficient as a substitute.
2. Define cryptographic randomness and explain why human-chosen passwords do not exhibit it,
   referencing the concept of effective entropy versus theoretical entropy.
3. Describe the three factor categories of multi-factor authentication (know/have/are) and
   explain why combining factors from distinct categories provides qualitatively stronger
   security than strengthening a single factor alone.
4. Explain the TOTP (Time-based One-Time Password) algorithm at a mechanistic level: shared
   secret, time step, HMAC-SHA1 computation, dynamic truncation, and 30-second validity window.
5. Identify the attack vectors that can bypass or circumvent each authentication factor
   (phishing for passwords, SIM swapping for SMS codes, real-time relay for TOTP, biometric
   spoofing) and explain the residual risk each represents.

---

## Technical Background: The Limits of a Single Secret

The entire edifice of password-based authentication rests on one assumption: the password is
a secret known exclusively to the legitimate user and the authenticating system. When that
assumption holds, a correct password proves identity. When the assumption fails — through
phishing, keylogging, shoulder surfing, database breach, or password reuse — the password
provides no security at all. An attacker in possession of a valid password is, from the system's
perspective, indistinguishable from the legitimate user.

This is the fundamental architectural weakness of single-factor authentication: the security of
the entire system collapses to the security of one secret. No matter how long, complex, or
randomly generated that secret is, its compromise is always possible through channels that do
not require breaking the cryptography — social engineering, malware, and credential breach are
all effective regardless of password strength.

This limitation motivates the design principle of multi-factor authentication: require the user
to prove identity using credentials from two or more distinct categories, where the compromise
of one category does not automatically imply the compromise of the others. An attacker who
obtains a password through phishing has not obtained the user's hardware token. An attacker who
steals a hardware token has not obtained the password. Each factor added requires the attacker
to succeed against an independent attack surface.

---

## Length and Randomness: The Foundation of Password Strength

### The Search-Space Argument

For a password selected uniformly at random from all strings of length L over an alphabet of
size A, the number of possible passwords is A^L and the entropy in bits is L * log2(A). The
security against exhaustive search scales exponentially with length and linearly with the
logarithm of the alphabet size. Practically:

- Every additional character multiplies the search space by A (the full alphabet size).
- Expanding the alphabet from 26 lowercase characters to 52 mixed-case characters only doubles
  the per-character branching factor (one additional bit per character position).
- Expanding from 52 to 95 printable ASCII characters adds less than one additional bit per
  position.

The implication is decisive: length adds security faster than alphabet expansion. An attacker
facing a 20-character lowercase-only password (26^20 = approximately 1.97 * 10^28, or about
93 bits of entropy) has a harder problem than one facing a 12-character full-ASCII password
(95^12 = approximately 5.4 * 10^23, or about 79 bits) despite the latter being "more complex"
by every naive complexity metric.

NIST SP 800-63B grounded this principle formally in its recommendation: systems should set a
minimum password length of at least 8 characters (revision 4 draft raises this to 15), should
allow passwords up to at least 64 characters, and should not impose complexity requirements
(uppercase, digit, symbol) as mandatory policy. The explicit rationale given by NIST is that
mandatory complexity rules cause users to choose predictable patterns that satisfy the rules
with minimal cognitive effort, reducing effective entropy below what a purely length-based
policy with the same minimum length would produce.

### Effective Entropy: Why Human Choice Fails

Entropy calculations assume uniform random selection from the available character space. Human
password choice is not uniform random selection. Empirical analysis of large breach datasets
reveals that the distribution of human-chosen passwords is heavily concentrated in a small
fraction of the possible space:

- The top 10 passwords in the RockYou dataset account for approximately 4 percent of all 32
  million accounts.
- The top 1,000 passwords account for approximately 20 percent.
- The top 1 million passwords (out of a theoretically enormous space) account for a majority
  of real-world accounts.

This concentration means that the effective entropy of a human-chosen password is far lower than
the theoretical entropy of a random string of the same length. A human who chooses an 8-character
"complex" password by taking a common word and applying a predictable substitution is not
drawing from 95^8 = 6.6 quadrillion possibilities; they are effectively drawing from the small
population of humans who would make the same sequence of choices, which is far smaller.

True randomness — as required by NIST SP 800-63B for passwords of any sensitivity — means
using a cryptographically secure random number generator (CSPRNG) that the human cannot
influence with their memory, preferences, or habits. Python's `secrets` module, the operating
system's `/dev/urandom` device (on Unix), and hardware random number generators (HRNGs) based
on physical entropy sources (thermal noise, photon arrival timing) all provide cryptographic
randomness. Password managers use CSPRNGs to generate unique, high-entropy passwords for every
service, removing human choice from the process entirely.

### Random Passphrases: Combining Entropy and Memorability

The tension between password entropy and memorability is resolved by the passphrase model.
A passphrase is a sequence of multiple words rather than a single string of characters. The
Diceware method (proposed by Arnold Reinhold in 1995 and standardized by the Electronic Frontier
Foundation with a curated wordlist) generates passphrases by rolling physical dice to select
words from a numbered list of 7,776 entries (6^5 possible outcomes of rolling five six-sided dice).

Each word selection contributes log2(7776) = approximately 12.9 bits of entropy. A four-word
Diceware passphrase provides approximately 51.7 bits; a five-word passphrase provides
approximately 64.6 bits; a six-word passphrase provides approximately 77.5 bits. These are
genuine lower bounds, not inflated estimates, because the words are selected by a physical
random process from a fixed, known wordlist — there is no human bias in the selection.

The memorability advantage of passphrases over random character strings is significant: a human
can remember "correct horse battery staple" (a four-word passphrase, 50 bits) more reliably than
they can remember `xK7#mQ2!pL9@` (12 random mixed characters, approximately 79 bits — but
effectively impossible to memorize). The trade-off is explicit: passphrases sacrifice some
entropy efficiency (bits per character) in exchange for human memorability. For high-security
applications, the correct answer is a password manager with truly random passwords, not
passphrases. For accounts where the user must memorize the credential (the master password of
a password manager, or a full-disk encryption passphrase), a six-word or longer Diceware
passphrase is the recommended approach.

---

## Multi-Factor Authentication: Architecture and Factor Categories

### The Three Factor Categories

Authentication factors are classified into three categories based on the type of evidence they
require the user to produce:

**Something you know (knowledge factor):** A memorized secret — a password, PIN, or security
question answer. Knowledge factors are the oldest and most common authentication mechanism.
Their primary vulnerability is disclosure: the secret can be phished, guessed, overheard,
extracted from a breach, or obtained through social engineering without any physical access to
the user or their devices.

**Something you have (possession factor):** A physical or logical artifact that the user must
possess at authentication time — a hardware security key (YubiKey, Titan Key), a smart card,
a SIM card, or a software-based one-time password generator (authenticator app). Possession
factors provide security because an attacker who knows the password but does not possess the
device cannot authenticate. The primary vulnerabilities are device theft, device loss, and
(for SMS-based factors) SIM swapping — a social engineering attack against mobile carriers.

**Something you are (inherence factor):** A biometric characteristic — fingerprint, facial
geometry, iris pattern, voice pattern, or behavioral biometric (typing rhythm, mouse movement
patterns). Biometric factors provide security because they are physically bound to the user.
The primary vulnerabilities are presentation attacks (spoofing with photographs, latex
fingerprints, or 3D-printed masks), biometric database breach (compromised biometrics cannot
be changed), and false rejection rates that may force fallback to weaker mechanisms.

True multi-factor authentication requires credentials from two or more distinct categories. Two
passwords — even if both are long and random — constitute single-factor authentication because
both are knowledge factors; compromising one factor type (e.g., through a keylogger) compromises
both. Two factors from different categories (password plus authenticator app) require independent
compromise of independent attack surfaces.

### NIST SP 800-63B Classification of Authenticator Types

NIST SP 800-63B defines a hierarchy of authenticator assurance levels (AAL) based on the
combination of factors and the properties of the authenticators used:

- **AAL1 (Single-factor):** Single factor authentication; password or OTP via any channel.
  Appropriate for low-risk transactions.
- **AAL2 (Two-factor):** Two distinct factor categories; approved cryptographic technique.
  Requires phishing resistance for federal government applications. Appropriate for moderate-risk
  transactions.
- **AAL3 (Hardware-bound two-factor):** Two factors including a hardware cryptographic
  authenticator; phishing resistance required; physical authenticator with verifier impersonation
  resistance. Appropriate for high-risk transactions.

TOTP authenticator apps meet AAL2 requirements for most applications but do not meet the
phishing resistance requirement for AAL3 (because TOTP codes can be relayed in real time by a
man-in-the-middle, as discussed below). Hardware keys implementing the FIDO2/WebAuthn protocol
meet AAL3 because they cryptographically bind authentication to the origin domain, preventing
phishing relaying.

---

## TOTP: Technical Specification

### Historical Foundation: HOTP (RFC 4226, 2005)

TOTP is built on HOTP (HMAC-Based One-Time Password), specified in RFC 4226 published by the
IETF in December 2005. HOTP generates a one-time password from a shared secret and a counter.
The algorithm:

1. The user and server share a secret key K (an arbitrary byte string, at least 128 bits, typically
   160 bits / 20 bytes).
2. The server maintains a counter C, incremented after each authentication event.
3. The OTP is computed as: HOTP(K, C) = Truncate(HMAC-SHA1(K, C))
4. Truncation extracts a 6-digit (or 8-digit) decimal number from the 20-byte HMAC output using
   the "dynamic truncation" method specified in RFC 4226.

The counter-based approach introduces a synchronization problem: if the user generates an OTP
but does not use it, or the counter advances on one side without the other, the client and server
counts diverge and authentication fails. Servers implement a look-ahead window (accepting OTPs
for the next few counter values) to tolerate moderate desynchronization, but this reduces security
by widening the valid OTP window.

### TOTP Algorithm: RFC 6238 (2011)

TOTP (Time-Based One-Time Password) extends HOTP by replacing the event-based counter with a
time-based counter. RFC 6238 was published by the IETF in May 2011. The time step replaces the
counter:

**T = floor(unix_timestamp / X)**

where X is the time step size (default 30 seconds). The Unix timestamp is the number of seconds
since 1970-01-01 00:00:00 UTC. Both the user's authenticator device and the verifier compute
the same T independently, without communication, provided their clocks are synchronized
(NTP-synchronized clocks maintain agreement within milliseconds, well within the 30-second step).

The complete algorithm:

1. **Input:** Secret key K (shared), time step X (30 seconds standard), current Unix timestamp t.
2. **Compute time counter:** T = floor(t / X), encoded as a big-endian 8-byte (64-bit) integer.
3. **Compute HMAC:** H = HMAC-SHA1(K, T), producing a 20-byte output.
4. **Dynamic truncation:** Extract the value of the last nibble (low-order 4 bits) of H[19] as
   an offset value O. Take the 4-byte substring H[O..O+3] and zero out the highest-order bit
   (to avoid signed integer complications). The result is a 31-bit integer.
5. **Extract decimal digits:** Compute the OTP as (31-bit integer) mod 10^D, where D is the
   desired digit count (6 standard, 8 optional). Zero-pad to D digits.

The dynamic truncation step is the reason a 20-byte HMAC output produces a 4-byte (31-bit)
integer: the offset selects a 4-byte window from within the HMAC output, making the selected
bytes dependent on the HMAC output itself. This avoids a simple fixed-position extraction that
could be partially predictable if part of the HMAC output were known.

### Why 30 Seconds and Six Digits

The 30-second time step is a deliberate design choice balancing two competing concerns:

- **Too short a step:** Server and client clock skew could cause valid codes to be rejected.
  Even NTP-synchronized systems may have skew of a few seconds; a 15-second step would have
  high false-rejection rates.
- **Too long a step:** An intercepted code remains valid for longer, widening the window for
  relay attacks.

RFC 6238 specifies that verifiers should accept codes within a one-step drift window (i.e., the
current step and the immediately preceding and following steps) to tolerate clock skew. In
practice, many implementations use a one-step window in each direction (accepting codes from T-1,
T, and T+1), which provides 90 seconds of validity — still substantially shorter than the
multi-minute validity window of SMS OTPs.

Six digits (10^6 = 1,000,000 possible values) provides approximately 20 bits of entropy per
code. This is insufficient as a standalone authentication factor (a brute-force attack against
an unprotected online endpoint would succeed in at most a million attempts, and many implementations
without rate limiting would be vulnerable to faster attacks). TOTP is designed as a second factor
in combination with a password, not as a standalone authenticator. The short validity window
(30-90 seconds) is what provides practical security, not the size of the code space.

### Enrollment and Secret Transmission

TOTP enrollment — the process by which the shared secret K is established between the user's
authenticator app and the server — is a critical security step. The enrollment protocol:

1. The server generates K securely using a CSPRNG. K must be at least 128 bits (16 bytes);
   160 bits (20 bytes) is standard.
2. K is transmitted to the user's device exactly once, typically via a QR code rendered on an
   HTTPS-protected web page. The QR code encodes a `otpauth://` URI containing the Base32-encoded
   secret, the issuer name, and the account identifier.
3. The authenticator app (Google Authenticator, Aegis, andOTP, or any RFC 6238-compliant
   implementation) scans the QR code, stores K locally in encrypted storage, and begins computing
   the current TOTP code.
4. The server stores K alongside the user account record in a protected database field.

After enrollment, K never traverses the network again. The security of the system depends on
K remaining confidential on both sides: on the server (requiring database security and access
controls) and on the device (requiring device encryption and physical security).

The server's TOTP secret database is a high-value target. If K values are exfiltrated from the
server, an attacker can compute valid TOTP codes for any time step for any account, without
possessing the physical device. This is why TOTP secret storage must be subject to the same or
stronger access controls as password hash storage.

---

## Attack Vectors Against MFA

### Phishing: Real-Time Relay (Adversary in the Middle)

TOTP codes are phishable because they are short-lived but not cryptographically bound to the
authentication context. An adversary who establishes a convincing fake login page can relay
the user's credentials (password and TOTP code) to the real service in real time — within the
30-second validity window — before the code expires.

Tools such as Modlishka and Evilginx2 automate real-time credential relay. The attack flow:
1. User receives a phishing email with a link to a convincing fake site.
2. User enters their password and TOTP code on the fake site.
3. The fake site relays the credentials to the real site immediately, obtaining a valid session.
4. The user is shown an error message or redirected to a plausible page while the attacker
   takes over the real session.

This attack is effective against password-plus-TOTP and password-plus-SMS factors. It is not
effective against FIDO2/WebAuthn hardware keys, because those keys cryptographically bind the
authentication response to the exact domain the user is connecting to. A relayed FIDO2
authentication to a phishing domain produces a response signed for that phishing domain, which
the real service rejects.

NIST SP 800-63B classifies TOTP (and all OTP-based factors) as phishing-resistant at AAL2 but
not at AAL3; hardware-bound FIDO2 authenticators meet AAL3 phishing resistance.

### SIM Swapping: Targeting SMS-Based Second Factors

SMS-based one-time passwords (delivered via text message to the user's registered phone number)
are a common second factor but are categorically weaker than TOTP for one specific reason: the
phone number can be transferred to an attacker-controlled SIM without compromising the user's
device.

SIM swapping is a social engineering attack against mobile carrier customer service. The attacker
gathers identifying information about the victim (name, address, last four digits of Social
Security Number, account PIN), then contacts the carrier claiming the victim's SIM has been lost
or damaged. The carrier, convinced by the identifying information, transfers the victim's number
to a new SIM under the attacker's control. All SMS messages, including OTP codes, are then
delivered to the attacker.

The SS7 (Signaling System 7) protocol, which underlies global telephone network routing, has
well-documented vulnerabilities that allow nation-state and sophisticated criminal actors to
intercept SMS messages in transit without SIM swapping — but SIM swapping is the more common
attack at the criminal level because it requires no technical exploit, only social engineering.

NIST SP 800-63B Section 5.1.3 notes that SMS-based OTPs are subject to these attacks and
that agencies should consider the risk before selecting SMS as a second factor. The guidance
does not prohibit SMS OTPs but places them at a lower assurance level than TOTP or hardware
keys. Many organizations — particularly financial institutions and cryptocurrency exchanges that
have suffered high-profile SIM-swap incidents — have moved away from SMS OTPs toward
authenticator-app TOTP or hardware keys.

### Push Notification Fatigue (MFA Bombing)

Push notification-based MFA (where the second factor is a push notification to a registered
device that the user approves or denies) is vulnerable to a category of attack known as MFA
bombing or push fatigue. The attacker obtains the user's password through phishing or breach,
then initiates repeated authentication attempts, each of which triggers a push notification to
the user's device. If the user is overwhelmed, confused, or half-asleep, they may approve a
notification without verifying that they initiated the login.

This attack was used in the Cisco breach of 2022, where an attacker obtained an employee's VPN
credentials and bombarded their Duo push notification app with repeated approval requests until
the employee accepted one. Number-matching — a defense where the push notification displays a
code that the user must verify against a code displayed on the login screen — defeats push
fatigue by requiring conscious engagement rather than a simple approval gesture.

### Authenticator App Compromise

If the device running the authenticator app is compromised by malware, the attacker can extract
the TOTP secret K from the app's storage and compute valid codes indefinitely. This attack
requires compromising the endpoint rather than just stealing a transmitted code, making it
significantly harder than phishing. Full-device encryption, application sandboxing, and
keeping the authenticator app updated are the primary mitigations.

### TOTP Secret Server-Side Breach

As noted above, a breach of the server-side TOTP secret database exposes K for all enrolled
accounts. This is a high-consequence event requiring immediate re-enrollment of all accounts.
Defense requires: encrypting the TOTP secret store with a hardware security module (HSM) or
dedicated secrets management system (HashiCorp Vault, AWS Secrets Manager), implementing
strict access controls on the secret store, and auditing access to K values. The secret K
should never appear in application logs.

---

## The FIDO2/WebAuthn Standard: The Phishing-Resistant Alternative

FIDO2 (Fast Identity Online 2), comprising the WebAuthn (Web Authentication) standard and the
CTAP (Client-to-Authenticator Protocol), defines a public-key cryptography-based authentication
protocol that is cryptographically phishing-resistant. Key properties:

- **No shared secret:** The server stores only a public key, not the secret used to authenticate.
  A server-side breach of public keys does not compromise authentication.
- **Origin binding:** The authentication response is cryptographically signed for the exact
  domain the user is connecting to. A relay attack through a phishing domain produces a response
  signed for the phishing domain, which the real server rejects.
- **Physical binding:** The private key never leaves the authenticator device (hardware key or
  platform authenticator using a secure enclave in the device).

FIDO2 passkeys — a user-facing implementation of WebAuthn that syncs credentials across devices
using encrypted cloud storage — are increasingly supported by major platforms (Google, Apple,
Microsoft) and are the anticipated long-term successor to TOTP for consumer authentication.

---

## Real-World Incidents

### Twitter (2020) — Phone Spear-Phishing and SIM Swap Supply Chain

In July 2020, attackers compromised the Twitter accounts of approximately 130 high-profile
users (Barack Obama, Joe Biden, Elon Musk, Apple, Uber, and others) to promote a Bitcoin scam.
The attack vector was not a technical exploit of Twitter's infrastructure but a phone-based
social engineering attack against Twitter employees: the attackers called Twitter employees,
impersonated internal IT support, and obtained employee credentials to Twitter's internal
administration tools. Once inside the admin tools, they could bypass account-level 2FA because
the compromise was at the platform administration level. The incident illustrates that MFA at the
account level does not protect against attacks that bypass authentication through administrative
access.

### Twilio and Okta (2022) — Supply Chain Phishing Against MFA Infrastructure

In August 2022, Twilio (a communications platform provider) disclosed that attackers had
compromised employee accounts through SMS phishing, gaining access to systems used to serve
Twilio's customers — including Authy, a widely used authenticator app. The breach affected
approximately 1,900 Authy user accounts. In the same campaign (attributed to the group "Scatter
Swine" / "0ktapus"), Okta — a major identity provider — was compromised through a phishing
attack against a support contractor. The incidents demonstrated that the infrastructure
supporting MFA (the authenticator service itself, the identity provider, and support personnel
with privileged access) represents an attack surface that must be secured with the same rigor
as the MFA-protected systems.

### Colonial Pipeline (2021) — No MFA on Critical Infrastructure VPN

The Colonial Pipeline ransomware attack (May 2021) entered through a VPN account that had no
MFA configured. The account's password appeared in a previously leaked credential dump,
consistent with credential stuffing. The absence of MFA meant that a single credential — one
that was already compromised — was the only barrier between the attacker and the operational
network. Post-incident guidance from CISA and NSA explicitly identified MFA as a required
control for all remote access to critical infrastructure, citing this case as the primary
motivating example. The pipeline shutdown lasted approximately six days, causing widespread
fuel supply disruption and cost the company approximately 4.4 million dollars in ransom payment
(partially recovered). The security control cost to deploy MFA on the affected VPN endpoint was
negligible compared to the incident cost.

### Cisco (2022) — Push Notification Fatigue

In May 2022, the Cisco security team disclosed that an attacker had successfully compromised
an employee's VPN access using a combination of credential theft and push notification fatigue.
The attacker obtained the employee's credentials through phishing, then initiated repeated
Duo push notifications to the employee's phone until the employee accepted one. Once inside
the VPN, the attacker attempted lateral movement and data exfiltration before being detected.
Cisco published a detailed disclosure of the incident methodology, which has become a widely
cited example of push fatigue attacks against TOTP-equivalent push-based second factors.

---

## Techniques and Taxonomy

### MFA Factor Comparison Matrix

| Factor Type | Example | Phishing Resistant? | SIM Swap Immune? | No Network Required? |
|---|---|---|---|---|
| Password only | Memorized secret | No | Yes | Yes |
| SMS OTP | Code via text message | No | No | No |
| TOTP (authenticator app) | Google Authenticator | No (relay possible) | Yes | Yes |
| Push notification | Duo, Microsoft Authenticator | No (fatigue attack) | Yes | No |
| Hardware FIDO2 key | YubiKey, Titan Key | Yes | Yes | Yes (for signing) |
| Passkey (platform) | Face ID + WebAuthn | Yes (origin-bound) | Yes | No (sync required) |
| Smart card (PIV) | CAC card | Yes | Yes | No (reader required) |

### TOTP Implementation Checklist

For developers implementing TOTP in an authentication system:

1. Generate K using a CSPRNG; minimum 160 bits (20 bytes).
2. Transmit K to the user device exactly once, over HTTPS, via QR code encoding the
   `otpauth://totp/` URI format defined in the Google Authenticator Key URI format specification.
3. Store K server-side in encrypted storage, not in the application database in plaintext.
4. Implement HMAC-SHA1(K, T) where T = floor(unix_timestamp / 30) encoded as big-endian 64-bit.
5. Apply dynamic truncation per RFC 4226 Section 5.4.
6. Accept codes for T-1, T, and T+1 to tolerate clock skew.
7. Implement rate limiting on TOTP verification; do not allow unbounded guessing of 6-digit codes.
8. Invalidate used codes: within a 30-second window, a code that has been presented and accepted
   should not be accepted again (replay prevention).
9. Provide a secure account recovery mechanism that does not bypass MFA (backup codes stored
   offline, identity verification for reset).

---

## Defense Playbook

### Deploying MFA

1. **Prioritize high-value accounts:** Administrative accounts, privileged access, and remote
   access (VPN, SSH, RDP) should require MFA before general user accounts, as these represent
   the highest-impact compromise targets.

2. **Choose factors appropriate to the threat model:**
   - Consumer applications: TOTP authenticator app is the recommended minimum; hardware keys
     for high-value accounts.
   - Remote access / VPN: TOTP or hardware key required; SMS is insufficient for critical
     infrastructure per CISA guidance.
   - High-assurance applications: FIDO2 hardware key required; TOTP is insufficient.

3. **Eliminate SMS-based OTP where possible:** Move users from SMS to authenticator app TOTP
   to eliminate SIM-swap risk. Provide clear migration guidance and support.

4. **Implement number matching for push notifications:** Require users to enter a matching
   code displayed on the login screen into the push notification app to defeat fatigue attacks.

5. **Provide offline backup codes at enrollment:** Generate 8-10 single-use recovery codes at
   MFA enrollment, to be stored offline by the user. These allow account recovery if the
   authenticator device is lost without creating a bypass that requires defeating MFA.

6. **Secure the recovery mechanism:** Account recovery must not provide a path to bypass MFA
   that is easier to attack than the MFA itself. SMS-based recovery from an MFA-protected account
   allows SIM swapping to bypass MFA; knowledge-based recovery (security questions) is weak.

### Password Strengthening as a Complement to MFA

MFA reduces the consequences of password compromise but does not eliminate the need for strong
passwords. In layered defense, strong passwords remain important because:

- MFA is sometimes unavailable (device lost, backup codes exhausted, system downtime).
- Some attack vectors target the password-reset flow, which may not require MFA.
- A weak password combined with any MFA bypassing technique reduces to single-factor security.

Recommended practices:
- Minimum length of 15 characters (NIST SP 800-63B revision 4 draft).
- Breach-credential checking at registration and password change.
- Use of a password manager to generate and store unique random passwords per service.
- No periodic mandatory rotation; rotate only on confirmed or suspected compromise.

---

## Terminology Reference

**AAL (Authenticator Assurance Level):** A NIST SP 800-63B classification of authentication
strength; AAL1 is single-factor, AAL2 is two-factor with approved cryptography, AAL3 is
two-factor with hardware-bound cryptographic authenticator and phishing resistance.

**Aegis / andOTP:** Open-source TOTP authenticator apps for Android that implement RFC 6238;
alternatives to Google Authenticator with stronger backup and export controls.

**CTAP (Client-to-Authenticator Protocol):** The FIDO Alliance protocol governing communication
between the browser/platform and a hardware security key; the hardware-side complement to
WebAuthn.

**CSPRNG (Cryptographically Secure Pseudo-Random Number Generator):** A random number generator
that passes statistical tests for randomness and is computationally infeasible to predict from
partial outputs; required for key generation. Python: `secrets` module. OS-level: `/dev/urandom`,
Windows CryptGenRandom.

**Diceware:** A passphrase generation method using physical dice to select words from a
numbered standardized wordlist; produces passphrases with guaranteed, quantifiable entropy.

**Dynamic truncation:** The RFC 4226 procedure for extracting a 4-byte integer from a 20-byte
HMAC-SHA1 output: the low-order nibble of the last byte selects an offset; the 4-byte substring
at that offset (with the high-order bit zeroed) is the result.

**Entropy (Shannon):** A measure of information unpredictability in bits; for passwords, H = L
* log2(A) for random selection from alphabet size A at length L; effective entropy for human-
chosen passwords is substantially lower due to non-uniform selection.

**Evilginx2 / Modlishka:** Open-source adversary-in-the-middle phishing frameworks that relay
credentials and session tokens in real time, defeating TOTP-based MFA through code relay.

**FIDO2:** The umbrella term for the WebAuthn specification (W3C) and CTAP protocol (FIDO
Alliance); enables public-key cryptographic authentication with phishing resistance through
origin binding.

**HMAC (Hash-based Message Authentication Code):** A cryptographic construction that combines
a hash function with a secret key to produce an authentication tag; HMAC-SHA1(K, M) = H((K XOR
opad) || H((K XOR ipad) || M)) where opad and ipad are fixed padding constants.

**HOTP (HMAC-Based One-Time Password):** RFC 4226; the counter-based predecessor to TOTP;
generates OTPs from HMAC-SHA1 of a shared secret and a sequential counter.

**MFA bombing / push fatigue:** An attack that generates repeated MFA push notifications to
overwhelm or exhaust the user into approving an illegitimate authentication request.

**MFA (Multi-Factor Authentication):** Authentication requiring credentials from two or more
distinct factor categories (know/have/are); provides defense in depth against single-factor
compromise.

**NTP (Network Time Protocol):** The protocol used to synchronize clocks across networked
devices; critical for TOTP because both the authenticator and verifier must agree on the current
time within the time step duration.

**Number matching:** A push-notification MFA defense that requires the user to enter a code
displayed on the login screen into the push notification app, preventing approval of an attacker-
initiated authentication without conscious user action.

**OTP (One-Time Password):** A credential valid for exactly one authentication attempt or for
a single time window; prevents replay attacks because a captured code cannot be reused.

**Origin binding:** A property of FIDO2/WebAuthn authentication: the authentication response
is cryptographically tied to the exact domain the user authenticated to, preventing relay of
the response to a different domain.

**Passkey:** A consumer-facing implementation of WebAuthn that uses device-based authenticators
(biometric) with cloud-encrypted synchronization of the private key; increasingly adopted by
major platform vendors.

**QR code (Quick Response code):** A two-dimensional barcode used during TOTP enrollment to
transmit the shared secret K and enrollment metadata (issuer, account) from a web browser to
the authenticator app without the user manually entering the Base32-encoded secret.

**RFC 4226:** The IETF standard defining the HOTP algorithm (HMAC-Based One-Time Password);
published December 2005; the foundation on which TOTP (RFC 6238) is built.

**RFC 6238:** The IETF standard defining the TOTP algorithm (Time-Based One-Time Password);
published May 2011; extends RFC 4226 by replacing the event counter with a time-based counter.

**SIM swapping:** A social engineering attack against mobile carriers in which the attacker
convinces the carrier to transfer the victim's phone number to a SIM card under the attacker's
control, intercepting all SMS messages including OTP codes.

**SS7 (Signaling System 7):** The suite of protocols governing global telephone network routing
and messaging; has well-documented vulnerabilities allowing interception of SMS messages by
sophisticated attackers with carrier-level access.

**Time step (T):** The integer floor(unix_timestamp / 30) used as the TOTP counter; changes
every 30 seconds; both the authenticator and verifier compute it independently from their local
clocks.

**TOTP (Time-Based One-Time Password):** RFC 6238; a 6-digit code computed as
HMAC-SHA1(shared_secret, time_step) with dynamic truncation, valid for one 30-second window.

**WebAuthn:** The W3C Web Authentication API specification; defines the browser-side interface
for FIDO2 public-key authentication; supported natively by all major browsers and operating
systems.

**YubiKey:** A hardware security key manufactured by Yubico; supports TOTP, FIDO2/WebAuthn,
PIV smart card, OpenPGP, and other authentication protocols; the most widely deployed hardware
authenticator in enterprise environments.

---

## AP Exam Focus

Learning Objective 1.2.C is tested at the application and synthesis levels. Students should be
prepared for:

- **MFA factor identification questions:** A scenario describes an authentication system (password
  plus SMS code, password plus hardware key, fingerprint plus PIN). Students must identify which
  factor categories are present and whether the scheme is single-factor or multi-factor in the
  AP sense.

- **TOTP mechanism questions:** Students must explain what inputs produce the TOTP code (shared
  secret, current time step), why the code changes every 30 seconds, and why an intercepted
  code cannot be reused after the window closes.

- **Attack vector matching questions:** For a given MFA implementation (SMS, TOTP, push, FIDO2
  hardware key), students must identify which attack vectors it is vulnerable to and which it
  defends against (phishing relay, SIM swap, push fatigue, device theft).

- **Strength comparison questions:** Compare two authentication schemes and explain which is
  stronger and why (e.g., password-only vs. password-plus-TOTP; SMS OTP vs. TOTP app vs.
  FIDO2 key).

- **Policy reasoning questions:** Explain why NIST SP 800-63B moved away from mandatory
  complexity requirements, and what controls are recommended in their place (length minimum,
  breach checking, MFA for higher assurance levels).

- **Passphrase entropy questions:** Given a passphrase generation method (N words from a
  W-word list), compute the entropy as N * log2(W) and compare to a random character-string
  alternative.

---

## Further Study

- **NIST SP 800-63B** (Digital Identity Guidelines, Authentication and Lifecycle Management):
  Section 5.1 (Memorized Secrets), Section 5.1.3 (OTP devices), Section 5.2 (Verifier
  requirements), Section 6.1 (MFA and AAL levels). Available from NIST at nvlpubs.nist.gov.

- **RFC 4226** (HOTP: An HMAC-Based One-Time Password Algorithm): The IETF standard defining
  the HOTP algorithm that TOTP extends; available from the IETF at datatracker.ietf.org.

- **RFC 6238** (TOTP: Time-Based One-Time Password Algorithm): The IETF standard specifying the
  TOTP algorithm; includes the pseudocode for the time step calculation and dynamic truncation.

- **FIDO2 and WebAuthn specifications:** The W3C WebAuthn Level 2 specification and the FIDO
  Alliance CTAP2 specification define the phishing-resistant authentication standard.

- **SANS Cyber Aces** (Authentication and Access Control module): Covers password strength,
  MFA principles, and TOTP in a free foundational curriculum.

- **Cybrary** (MFA and Authentication Security course): Covers MFA implementation, attack
  vectors, and defense; exercises rebuilt locally as sim.html in this atom's directory.

- **LetsDefend Free Cybersecurity Resources** (vendor/repos/LetsDefend-Free-Cybersecurity-
  Resources in this repository): Includes authentication security labs.

- **CISA "More Than a Password" guidance (2021):** Post-Colonial Pipeline advisory from the
  Cybersecurity and Infrastructure Security Agency mandating MFA for remote access to critical
  infrastructure; available from cisa.gov.

- **EFF Diceware wordlist:** The Electronic Frontier Foundation's curated 7,776-word Diceware
  wordlist; available as a text file; documents the passphrase generation process with entropy
  calculations.

- **Python `hmac` and `hashlib` documentation:** Standard library modules used in the TOTP
  coding problem; `hmac.new(key, msg, digestmod)` and `hashlib.sha1` are the primary interfaces.
