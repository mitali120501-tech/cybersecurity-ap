# Research Reading: Weak Authentication Patterns and Adversary Dictionary Construction
## Atom 1.2.b — Weak Authentication Patterns; Adversary Dictionary Construction

> **AP Learning Objective:** 1.2.B
> **Course Skill:** Analyze Risk
> **Companion atom:** `atom.md` in this directory (600-900 word lesson)
> **Depth level:** Reference document — 2,000-4,000 words

---

## AP Learning Objectives for This Atom

Learning Objective 1.2.B requires students to analyze passwords and authentication policies for
exploitable weaknesses, and to understand the adversarial process by which attackers construct
and use wordlists to exploit those weaknesses. The framework tests the ability to:

1. Evaluate a password against the four primary weakness criteria: insufficient length, dictionary
   membership, limited character-class variety, and sequential or repeated patterns.
2. Explain how adversaries build target-specific wordlists using breach data, publicly available
   information, and rule-based transformations.
3. Describe the mathematical relationship between password composition and attack cost (entropy
   and search-space size).
4. Articulate why NIST SP 800-63B moved away from mandatory complexity requirements toward
   length-first and breach-checking policies.

The exam tests this at the analysis level: students must explain not merely that a password is
weak, but why it is weak in terms of the attacker's model, and what specific wordlist or rule
would expose it.

---

## Technical Background: The Attacker's Model of Password Space

To understand what makes a password weak, it is necessary to understand what makes a password
easy to guess from the attacker's perspective. Attackers do not operate by intuition; they
operate by probability. The fundamental question an attacker answers before choosing an attack
strategy is: given everything I know about how this specific target population chooses passwords,
what ordering of guesses will find the correct password in the fewest attempts?

This framing reveals the core principle: a password is weak not because it is "short" or
"simple" in the abstract, but because it falls near the top of the probability-ordered list of
guesses an attacker would make for that specific context. Conversely, a password is strong because
it is so far down that list that it is computationally infeasible to reach it in any realistic
attack timeline.

### The Search Space and How Attackers Constrain It

If a password is drawn uniformly at random from all possible strings of length L over an alphabet
of size A, the number of possible passwords is A^L. The entropy in bits is L times log base 2 of
A. For L=8 and A=26 (lowercase only), this is 8 times 4.7 = approximately 37.6 bits. For A=95
(all printable ASCII) it is 8 times 6.57 = approximately 52.6 bits.

These numbers assume uniform random selection — the critical assumption that fails for human-
chosen passwords. Humans do not draw uniformly at random from all possible strings. They draw
from a much smaller psychological space of memorable, meaningful choices: words in their
language, names of people and places they know, dates, and predictable symbol substitutions.
Empirical analysis of large breach datasets consistently shows that the effective entropy of
human-chosen passwords, regardless of the nominal character set, is far lower than the
theoretical maximum for that character set. A study derived from the RockYou breach dataset
found that the top 1,000 passwords out of 14 million accounted for approximately 20 percent of
all accounts — an extreme concentration that reflects the non-uniform distribution of human
choices.

Attackers exploit this by constraining their search space to the high-probability region first.
A well-constructed dictionary attack that covers the top 10 million human-chosen passwords will
crack a substantial fraction of real-world accounts without ever touching the astronomically large
tail of the theoretical search space.

---

## The Anatomy of a Wordlist

### Breach Data as the Foundation

The most valuable raw material for building an attack wordlist is prior breach data. When a
service stores passwords in plaintext or in a crackable format (e.g., unsalted MD5 or SHA-1),
and that database is subsequently stolen, the extracted passwords become available to the
broader attacker community. Breach data has accumulated over decades:

- **RockYou (2009):** 32 million plaintext passwords from a social game platform. The resulting
  `rockyou.txt`, containing approximately 14 million entries after deduplication, is shipped with
  Kali Linux and other penetration testing distributions and remains the most widely used wordlist
  for demonstration and real-world attacks. It is effective precisely because it reflects the
  actual distribution of password choices made by a large, non-specialist user population.
- **LinkedIn (2012/2016):** 117 million hashed passwords, of which approximately 90 percent were
  cracked within 72 hours due to unsalted SHA-1 storage. The cracked subset contributed to
  subsequent wordlists used in credential-stuffing campaigns.
- **Adobe (2013):** 153 million accounts. Passwords were encrypted (not hashed) using 3DES in
  ECB mode, and because ECB mode is deterministic, identical passwords produced identical
  ciphertext — effectively equivalent to unsalted hashing for frequency analysis. The frequency
  distribution of ciphertext blocks was analyzed to infer the most common passwords before any
  decryption.
- **Collection #1 (2019):** A compilation of approximately 87 GB of breach data containing over
  2.7 billion email-and-password combinations from hundreds of prior breaches, distributed via
  file-sharing services. This class of compilation, sometimes called a "combo list," is the
  primary input for large-scale credential-stuffing operations.

Attackers sort breach data by frequency. Passwords that appear millions of times across multiple
breaches rank at the top and are tried first. The ordering is important: an attack against a
rate-limited online authentication endpoint can only submit a limited number of guesses before
triggering detection; those guesses must be the highest-probability ones.

### Target-Specific Enrichment

A generic wordlist captures the global distribution of password choices. For a targeted attack
against a specific individual or organization, attackers enrich the wordlist with information
specific to the target:

- **Personal information:** The target's name, username, birthdate, city of birth, employer name,
  pet name, and children's names — all commonly used as password ingredients. This information
  is often publicly available through social media profiles, professional directories, and public
  records.
- **Organization context:** Company name, product names, office location, and abbreviations. Many
  users choose passwords based on their workplace context, especially if a workplace policy forces
  a password change and they default to the company name with a number appended.
- **Previous passwords:** If a prior password for the target has been exposed in a breach, it is
  added to the wordlist, along with variants (increment the year, change the trailing number).

Tools such as CeWL (Custom Word List generator) automate the construction of organization-
specific wordlists by crawling a target's public-facing website and extracting unique words.
OSINT (Open Source Intelligence) frameworks guide the collection of personal information that
feeds target-specific enrichment.

### Mangling Rules: Systematic Variation

A base wordlist containing N entries can be expanded to many times that size by applying
systematic transformation rules (mangling rules) to each entry. Both John the Ripper and Hashcat
implement rule engines that apply these transformations at attack time, without requiring the
expanded list to be stored:

**Capitalization transformations:**
- First character uppercase: `password` -> `Password`
- All uppercase: `password` -> `PASSWORD`
- Toggle case: `password` -> `pAsSwOrD`
- Last character uppercase: `password` -> `passworD`

**Append and prepend operations:**
- Append digits 0-9: `password` -> `password0`, `password1`, ..., `password9`
- Append common suffixes: `password` -> `password!`, `password123`, `password2023`
- Prepend digits: `password` -> `1password`, `123password`
- Append and prepend years: `password` -> `password2024`, `2024password`

**Character substitution (leet speak):**
- `a` -> `@`, `4`
- `e` -> `3`
- `i` -> `1`, `!`
- `o` -> `0`
- `s` -> `$`, `5`

This produces variants like `p@ssw0rd`, `P@ssw0rd`, `P@$$w0rd!` from the base word `password`.
These variants are exactly what users believe make their passwords secure, and exactly what
every attacker's mangling ruleset generates automatically. The security value of character
substitutions is approximately zero against a rule-aware attacker, because the rules are
enumerated and exhaustive.

**Duplication and reversal:**
- Duplicate: `pass` -> `passpass`
- Reverse: `password` -> `drowssap`
- Append reversed: `password` -> `passworddrowssap`

**Keyboard walks:**
- Sequential horizontal: `qwerty`, `qwertyuiop`, `asdf`, `zxcvbn`
- Sequential numeric: `1234567890`, `0987654321`
- Adjacent keys with shift: `QwErTy`, `!@#$%`
- Number pad walks: `147258369`, `159357`

Keyboard walks are explicitly catalogued in attack wordlists because they are generated by a
predictable subset of users who interpret "complex password" as "something difficult to type."

### Hybrid Attacks: Combining Wordlists and Brute Force

A hybrid attack uses a wordlist as a base but appends or prepends a brute-force component for
each entry. For example: take each word in the wordlist and append all two-digit combinations
(00-99). This dramatically expands coverage while remaining far more efficient than pure brute
force. Hashcat's hybrid modes allow the combination of a wordlist with a mask (a pattern
specifying which character classes to enumerate), making this a standard offensive technique.

---

## The Four Weakness Flags in Depth

### 1. Insufficient Length

Password length is the dominant factor in brute-force resistance because it determines the
exponent in the search-space formula A^L. Each additional character multiplies the search space
by a factor of A (the alphabet size). For a lowercase-only password (A=26), each additional
character multiplies the space by 26. For a full printable-ASCII password (A=95), each additional
character multiplies by 95.

NIST SP 800-63B, in its current revision, recommends a minimum of 8 characters for memorized
secrets and states that systems should allow passwords up to at least 64 characters. The AP
course uses 12 characters as the threshold for the weakness checker, consistent with
security industry practice for production systems where the 8-character minimum is widely
considered insufficient against modern hardware.

On contemporary GPU hardware, a consumer-grade attacker can attempt approximately 10 billion
MD5 hashes per second (Hashcat benchmarks on a single high-end GPU). Against an 8-character
lowercase-only password, the entire search space (26^8 = approximately 209 billion) can be
exhausted in approximately 20 seconds in an offline attack. A 12-character lowercase password
(26^12 = approximately 95 quadrillion) requires approximately 110 days at the same rate —
a meaningful difference achieved purely by length.

### 2. Dictionary Membership

Any password that appears verbatim in a widely distributed wordlist is effectively cracked on
first attempt, regardless of its length or character composition. This category encompasses:

- Simple English words: `password`, `sunshine`, `football`, `dragon`
- Common names: `michael`, `jessica`, `andrew`, `jennifer`
- Well-known phrases: `letmein`, `iloveyou`, `trustno1`
- Default credentials: `admin`, `root`, `guest`, `changeme`

A password that "passes" naive complexity requirements (contains uppercase, digit, and symbol)
through predictable mangling of a dictionary word (`P@ssw0rd!`, `Football1!`) is also in
the effective dictionary, because attack tools apply mangling rules to every wordlist entry. The
critical insight is that the notion of "complexity" as measured by character class presence is
orthogonal to dictionary membership: a password can satisfy every complexity checkbox and still
be cracked in milliseconds if it derives from a dictionary word through standard transformations.

NIST SP 800-63B Section 5.1.1.2 requires that compliant verifiers check new passwords against a
list of commonly used, expected, or compromised values. This list shall include passwords from
previous breach corpuses, dictionary words, repetitive or sequential characters, and context-
specific words (the service name, username variants). This requirement operationalizes the
dictionary-membership check at the policy level.

### 3. Limited Character-Class Variety

A password composed entirely of lowercase characters occupies a search space of 26^L.
Introducing uppercase doubles the effective alphabet to 52, increasing the search space by a
factor of 2^L. Adding digits (62 characters) and symbols (approximately 95 characters) further
expands the space. The security benefit of mixed character classes is real but secondary to
length:

- 8 characters, lowercase only: 26^8 = 2.09 x 10^11 (209 billion)
- 8 characters, mixed case: 52^8 = 5.35 x 10^13 (53.5 trillion) — 256x larger
- 8 characters, full ASCII: 95^8 = 6.63 x 10^15 (6.6 quadrillion) — 31,700x larger
- 12 characters, lowercase only: 26^12 = 9.54 x 10^16 (95.4 quadrillion) — 456x larger than 8-char full ASCII

This comparison illustrates why length dominates complexity. Adding four characters to a lowercase-
only password produces a larger search space than expanding the character set to full ASCII while
keeping the length at 8. The implication for policy is that mandatory complexity requirements
(enforcing uppercase, digits, and symbols) have a smaller security impact than increasing the
minimum length, while also driving users toward predictable patterns that meet the rules without
adding genuine entropy.

NIST SP 800-63B explicitly notes that complexity requirements should not be mandatory in the
newest revision guidance, citing the research finding that mandatory complexity rules cause users
to choose passwords that satisfy the rules with the least effort — resulting in `Password1!`
and `Summer2024!` rather than genuinely random complex strings.

### 4. Sequential and Repeated Patterns

Sequential patterns (`abc`, `123`, `qwerty`) and repeated patterns (`aaa`, `111`, `ababab`)
are explicitly catalogued in attack wordlists under the "keyboard walk" and "pattern" categories.
They represent minimal entropy relative to their length: a password of 10 sequential lowercase
characters has effectively the same entropy as a single character choice (which character the
sequence starts on) plus the knowledge that it is sequential.

This weakness category is distinct from dictionary membership. A password may not appear in
any breach-derived wordlist yet still be highly predictable: `aaaaaaaaaaaa` (12 lowercase a's)
does not appear in `rockyou.txt` but would be guessed within the first few seconds of any
brute-force attempt that tries repeated-character patterns first.

---

## Entropy Quantification

Shannon entropy, measured in bits, provides a formal measure of the minimum number of binary
decisions required to guess a randomly chosen password. For a password of length L drawn
uniformly at random from an alphabet of size A:

**H = L * log2(A)**

The key word is "uniformly." When selection is not uniform — when a human is choosing — the
effective entropy is lower than the formula suggests because the probability is concentrated in
a small subset of the possible strings (the ones humans actually choose). Measuring effective
entropy requires empirical data from breach analysis rather than theoretical calculation.

Practical entropy targets:
- 40 bits: low security; acceptable only for low-value resources with other compensating controls
- 60 bits: moderate security; typical of a well-chosen 10-character random alphanumeric password
- 80 bits: high security; achievable with a 12-character full-ASCII random password or a four-word
  random passphrase from a 7,776-word list (Diceware)
- 128 bits: very high security; appropriate for cryptographic keys; achievable with a 20-character
  random alphanumeric string or a six-word Diceware passphrase

The Diceware passphrase model (four or more random words from a large standardized wordlist,
selected by rolling dice) achieves high entropy while remaining memorable. A four-word Diceware
passphrase from a 7,776-word list has entropy of 4 * log2(7776) = 4 * 12.9 = 51.7 bits. A five-
word passphrase achieves 64.6 bits; a six-word passphrase achieves 77.5 bits. These are genuine
lower bounds on entropy, because the words are truly randomly selected — not chosen by a human
from personal associations.

---

## Real-World Incidents

### RockYou (2009) — The Breach That Defined the Dictionary

The RockYou breach is foundational to understanding weak authentication patterns because it
exposed the actual distribution of password choices for 32 million users under no special
password policy. The top passwords by frequency were: `123456` (290,000+ accounts), `12345`
(79,000+), `123456789` (77,000+), `password` (61,000+), `iloveyou` (51,000+). The list
revealed that a significant fraction of users defaulted to the simplest possible choices. The
breach occurred because RockYou stored passwords in plaintext — an additional critical failure
independent of the password weakness — but the password distribution it exposed reflects
user behavior under any storage scheme.

### Adobe (2013) — Frequency Analysis on Encrypted Credentials

Adobe's 2013 breach exposed approximately 153 million accounts. The passwords were stored
encrypted using 3DES in ECB (Electronic Codebook) mode, which produces identical ciphertext for
identical plaintext — a property that allowed frequency analysis analogous to hash cracking.
By analyzing the frequency distribution of ciphertext blocks and cross-referencing with password
hints stored in the same database (Adobe stored unencrypted password hints), security researchers
reconstructed the most common passwords without decrypting a single one. The incident
demonstrated that deterministic password storage — even encryption, if it lacks an initialization
vector — is equivalent to unsalted hashing for frequency-analysis purposes.

### LinkedIn (2012/2016) — Unsalted Hashes and the Stuffing Supply Chain

The LinkedIn breach (discussed in detail in atom 1.2.a) is relevant to weak-authentication-
patterns analysis because the password distribution of the cracked 117 million credentials fed
directly into the wordlist and combo-list ecosystem. The frequency distribution of LinkedIn
passwords closely mirrored RockYou and other breach datasets: professional email credentials
do not exhibit meaningfully different password-choice behavior than gaming or social credentials,
despite the different context.

### Collection #1 (2019) — The Aggregated Breach Dataset

Collection #1, publicly disclosed in January 2019 by security researcher Troy Hunt (founder of
Have I Been Pwned), was a compilation of approximately 87 GB of breach data containing
approximately 2.7 billion email-and-password pairs from hundreds of prior breaches. The data had
been assembled by an unknown party and circulated in criminal forums. Its public disclosure
allowed defenders to check their own credentials against the aggregated set. Collection #1 and
subsequent numbered collections (Collections #2-5, totaling approximately 845 GB) represent the
current scale of breach-derived credential material available to attackers and inform the
practical necessity of breach-credential checking as a policy control.

---

## Techniques and Taxonomy

### Attack Tool Reference

**Hashcat:** GPU-accelerated offline hash cracker. Supports all major hash types (MD5, SHA-1,
SHA-256, bcrypt, NTLM, etc.), dictionary attacks, rule-based mangling, mask attacks (brute force
over a defined character pattern), combinator attacks (combining two wordlists), and hybrid
attacks. Performance on consumer GPU hardware reaches billions of hashes per second for fast
hash functions. Against slow, properly salted hash functions (bcrypt with cost factor 12), the
same hardware achieves only thousands of hashes per second — a critical difference.

**John the Ripper:** CPU-based offline hash cracker with extensive hash type support and a
flexible rule language for mangling. Slower than Hashcat on GPU tasks but more portable and
better suited for systems without discrete GPU resources. John's default mode performs
dictionary attack followed by rule-based mangling and then brute force.

**Hydra / Medusa:** Online authentication brute-forcing tools that submit credentials directly
to live login endpoints (SSH, HTTP, FTP, SMTP, etc.). Rate-limited by network and server
response time rather than hash computation speed; generate the characteristic failure spike
visible in authentication logs.

**CeWL (Custom Word List generator):** Crawls a target website and extracts unique words to
construct a target-specific wordlist.

**Mentalist:** Graphical tool for building wordlists from personal information (name, birthdate,
pet name, etc.) combined with mangling rules.

### Hash Strength Comparison

The security of offline password cracking is determined primarily by the hash function used for
storage:

| Hash Function | Cracking Speed (single GPU) | Salted? | Recommended? |
|---|---|---|---|
| Plaintext | Instant (no cracking needed) | N/A | Never |
| MD5 | ~10 billion/sec | Rarely | No |
| SHA-1 (unsalted) | ~8 billion/sec | No | No |
| SHA-256 (unsalted) | ~4 billion/sec | No | No |
| bcrypt (cost 10) | ~20,000/sec | Yes (built-in) | Yes |
| Argon2id | ~1,000/sec (varies by parameters) | Yes (built-in) | Yes (preferred) |

NIST SP 800-63B requires that memorized secrets be protected using a "suitable one-way key
derivation function" — operationally meaning a slow, salted hash function such as bcrypt,
scrypt, or Argon2id. The performance difference between MD5 and bcrypt is not a bug; it is the
security property that makes bcrypt resistant to offline attack.

---

## Defense Playbook

### Password Policy Design

1. **Enforce minimum length of 12 characters** (15 characters per the latest NIST revision 4
   draft) rather than mandatory complexity. Length provides exponential search-space growth;
   complexity provides linear alphabet expansion.

2. **Ban dictionary membership.** At registration and password change, check the proposed
   password against a curated list of commonly used passwords, breach-derived passwords, and
   context-specific words (service name, username). Reject matches with a clear explanation.

3. **Permit maximum length of at least 64 characters.** NIST 800-63B requires this explicitly.
   Truncating long passwords is a storage-design antipattern that reduces security and indicates
   insecure storage (plaintext or insufficiently sized hash input).

4. **Allow all printable ASCII and Unicode.** Restrictions on special characters or spaces are
   typically artifacts of poor input validation rather than security requirements.

5. **Do not enforce mandatory rotation.** NIST 800-63B removed mandatory periodic rotation from
   its requirements because forced rotation drives users toward predictable patterns
   (`Password1!` -> `Password2!`). Rotate only on evidence of compromise.

6. **Do not implement complexity requirements.** Complexity requirements (must contain uppercase,
   digit, and symbol) have been shown to produce passwords that satisfy the requirement with
   minimal entropy (`Password1!`, `Summer2024!`). Length and breach-checking are more effective
   controls.

### Storage Security

Use a modern, slow, salted hash function for all stored credentials. Argon2id is the current
recommendation of NIST SP 800-63B Revision 4. Bcrypt with a cost factor of 12 or higher is an
acceptable alternative. MD5, SHA-1, and SHA-256 are not acceptable for password storage
regardless of salting. Plain SHA family functions are designed to be fast, which makes them
unsuitable for credential storage.

### User Education

Teach users the mathematical basis for password strength:
- Length is the primary security factor.
- Random passphrases (four or more randomly selected words) combine memorability with genuine
  entropy.
- Character substitutions (`@` for `a`, `3` for `e`) add negligible security against rule-aware
  attackers.
- Password managers enable unique, random, long passwords for every service, eliminating the
  credential-reuse attack vector entirely.

---

## Terminology Reference

**Argon2id:** A memory-hard password hashing function, winner of the Password Hashing
Competition (2015); the current recommended algorithm for password storage in NIST SP 800-63B
revision 4; resistant to GPU-accelerated cracking due to its memory bandwidth requirements.

**Bcrypt:** An adaptive password hashing function designed in 1999 with a tunable cost factor;
slower than generic hash functions by design; widely deployed and still recommended when
Argon2id is unavailable.

**Character class:** A category of characters used in password composition: lowercase letters
(a-z), uppercase letters (A-Z), decimal digits (0-9), and special characters (printable non-
alphanumeric ASCII).

**CeWL (Custom Word List generator):** A tool that crawls a target website to extract unique
words for use in a target-specific wordlist.

**Collection #1:** A compilation of approximately 87 GB of breach-derived email-and-password
pairs publicly disclosed in January 2019; exemplary of the aggregated credential corpus
available to attackers for credential-stuffing operations.

**Combo list:** A file containing username (or email) and password pairs derived from one or
more breach datasets; the primary input for credential-stuffing attacks against other services.

**Credential stuffing:** Automated replay of username/password pairs from a breach against
other services; effective because of high rates of password reuse across services.

**Diceware:** A passphrase generation method that uses physical dice to randomly select words
from a standardized numbered wordlist, producing passphrases with quantifiable, guaranteed
entropy.

**Dictionary attack:** A brute-force strategy constrained to a wordlist of high-probability
passwords ordered by frequency; dramatically more efficient than exhaustive enumeration against
human-chosen passwords.

**Entropy (Shannon entropy):** A measure of unpredictability in bits; for passwords, calculated
as L * log2(A) for a uniformly random selection from an alphabet of size A; effective entropy
for human-chosen passwords is lower than the formula suggests due to non-uniform selection.

**Hashcat:** A GPU-accelerated offline hash cracking tool supporting dictionary, rule, mask,
combinator, and hybrid attack modes; the primary tool used in professional penetration testing
and competitive password cracking.

**HIBP (Have I Been Pwned):** A service operated by Troy Hunt that indexes breach-derived
credentials and provides an API for checking whether a given password or email address appears
in known breach data; uses a k-anonymity model to prevent the checked password from being
transmitted in full.

**Hybrid attack:** A password cracking strategy that combines a wordlist with a brute-force
component (e.g., appending all four-digit combinations to every wordlist entry).

**John the Ripper:** A CPU-based open-source password cracking tool with an extensive rule
language for mangling; often used in combination with Hashcat.

**K-anonymity model:** A privacy-preserving protocol used by HIBP: the client hashes the
password and sends only the first five characters of the hash to the server, which returns all
matching hashes; the client checks locally. The server never sees the full hash or the original
password.

**Keyboard walk:** A password pattern derived from physically adjacent keys on a keyboard
(e.g., `qwerty`, `asdfgh`, `123456`); explicitly catalogued in attack wordlists; provides
minimal entropy.

**Leet speak (l33t speak):** A substitution convention that replaces letters with visually similar
characters or digits (`a`->`@`, `e`->`3`, `o`->`0`); uniformly covered by attack mangling rules
and provides no security value against rule-aware attackers.

**Mangling rules:** Systematic transformations (capitalization, substitution, append, prepend,
reversal) applied by attack tools to each wordlist entry to generate variants; tools like
Hashcat and John the Ripper implement rule engines that apply thousands of rules per word.

**Mask attack:** A Hashcat attack mode specifying a character-class pattern for each position
(e.g., `?u?l?l?l?d?d` for uppercase-lowercase-lowercase-lowercase-digit-digit); more efficient
than exhaustive brute force when the password structure is partially known.

**Password entropy:** See Entropy (Shannon entropy).

**Rainbow table:** A precomputed lookup table mapping hash values to their corresponding
plaintext inputs; used to reverse unsalted hash functions without per-password computation;
defeated by salting because the salt makes each hash unique.

**RockYou (rockyou.txt):** A wordlist derived from the 2009 RockYou.com breach containing
approximately 14 million deduplicated plaintext passwords; the most widely used starting
wordlist in dictionary attacks; effective because it reflects the actual distribution of user
password choices.

**Salt:** A randomly generated, per-credential value mixed with the password before hashing;
makes identical passwords produce different hashes and renders rainbow tables ineffective;
required by NIST SP 800-63B for all stored memorized secrets.

**Search space:** The set of all possible passwords for a given length and character set; size
is A^L; the quantity attackers must search through in a brute-force attack.

---

## AP Exam Focus

Learning Objective 1.2.B is tested at the analysis level. Students should be prepared for:

- **Password evaluation questions:** Given a password and a weakness checklist (length, dictionary,
  character variety, patterns), identify which weaknesses apply and explain why each matters
  from the attacker's perspective.

- **Wordlist construction questions:** Explain how an adversary would construct a targeted wordlist
  for a specific individual, including sources of information and types of mangling rules applied.

- **Policy analysis questions:** A question presents a password policy (e.g., "8 characters,
  must include uppercase, digit, and symbol") and asks students to identify its weaknesses and
  explain what attacks it fails to prevent.

- **Entropy comparison questions:** Compare two passwords (e.g., `P@ssw0rd!` vs. `correctly
  selected four random words`) and explain which is stronger and why, in terms of entropy and
  attacker search strategy.

- **NIST policy reasoning questions:** Explain why NIST SP 800-63B moved away from mandatory
  complexity rules and what controls it recommends instead (length minimum, breach checking, slow
  hashing).

- **Tool identification questions:** Identify the purpose of tools such as Hashcat, John the
  Ripper, and wordlist files in the context of an attack scenario.

---

## Further Study

- **NIST SP 800-63B** (Digital Identity Guidelines): Section 5.1.1 (Memorized Secret
  Authenticators) — length requirements, complexity rules, breach-checking mandate, rotation
  policy, and hash storage requirements. Available from NIST at nvlpubs.nist.gov.

- **NIST SP 800-63B Revision 4 (Second Public Draft):** Updated guidance increasing minimum
  length to 15 characters and strengthening breach-checking requirements.

- **SANS Cyber Aces** (Password Security module): Covers entropy, dictionary construction, and
  hash cracking in a free foundational curriculum.

- **Cybrary** (Password Security and Authentication course): Scenario-based exercises including
  password evaluation and policy design.

- **LetsDefend Free Cybersecurity Resources** (vendor/repos/LetsDefend-Free-Cybersecurity-
  Resources in this repository): Includes exercises on password weakness analysis.

- **Password Hashing Competition documentation** (Argon2 specification): Technical specification
  of the Argon2id algorithm recommended by NIST for password storage.

- **RFC 8018** (PKCS #5 v2.1 — Password-Based Cryptography): Technical specification for
  PBKDF2, an alternative key-derivation function for password storage with configurable
  iteration count.

- **Diceware wordlist (EFF):** The Electronic Frontier Foundation maintains a Diceware wordlist
  designed for generating high-entropy, memorable passphrases; available as a text file for
  offline reference.

- **Have I Been Pwned (HIBP):** Reference for understanding breach-credential checking; the
  k-anonymity API design is described in technical blog posts by Troy Hunt and is academically
  notable as a privacy-preserving approach to compromised-credential detection.
