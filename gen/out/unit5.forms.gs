/**
 * forms.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and writes
 * gen/out/<unit>.forms.gs. Paste into script.google.com and run buildForms(). Creates one GRADED
 * Google Form quiz per topic (a "class") in your Drive, with answer keys + point values.
 */
var DATA = [
  {
    "topic": "5.1 Application and Data Vulnerabilities and Attacks",
    "unit": 5,
    "title": "5.1 Application and Data Vulnerabilities and Attacks - Quiz",
    "questions": [
      {
        "atom": "5.1.a",
        "type": "mcq",
        "prompt": "Which of the following describes how a SQL injection attack is executed?",
        "options": [
          "An attacker floods the database server with connections until it crashes",
          "An attacker inputs SQL commands into a user field, which the database then parses and runs as executable code",
          "An attacker intercepts database traffic using a packet sniffer",
          "An attacker changes the routing tables to redirect database requests to their own host"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "SQL injection occurs when user input is concatenated into a database query string, allowing the database engine to interpret user input as executable SQL logic."
      },
      {
        "atom": "5.1.a",
        "type": "multi",
        "prompt": "Which of the following methods are effective practices to prevent or mitigate SQL injection attacks? (Select ALL that apply.)",
        "options": [
          "Using parameterized queries (prepared statements)",
          "Encrypting database tables using AES symmetric encryption",
          "Using input validation and sanitization",
          "Running the database application with least-privilege permissions"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Parameterized queries are the primary defense against SQLi. Input validation and least-privilege database permissions provide defense-in-depth. Database table encryption protects confidentiality of stored data but does not prevent SQLi execution."
      },
      {
        "atom": "5.1.a",
        "type": "short",
        "prompt": "What is the name of the SQL injection technique that uses a database keyword to combine results from the original query with results from a table of the attacker's choosing?",
        "options": [],
        "answer": null,
        "accept": [
          "union",
          "union select",
          "union-based",
          "union based"
        ],
        "points": 1,
        "explain": "A UNION-based SQL injection uses the UNION keyword to combine the results of the application's query with the results of a custom query injected by the attacker."
      },
      {
        "atom": "5.1.b",
        "type": "mcq",
        "prompt": "A search page prints 'You searched for: <user input>' straight into the results HTML, with no escaping. Which vulnerability class is this?",
        "options": [
          "SQL injection",
          "Cross-site scripting",
          "Broken object-level authorization",
          "Denial of service"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Untrusted input is placed into the HTML output unescaped and can be interpreted as markup/script \u2014 this is XSS."
      },
      {
        "atom": "5.1.b",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe stored XSS.",
        "options": [
          "The payload is saved server-side (e.g., in a database or comment field)",
          "Every user who later views the infected page can be compromised, with no extra click needed",
          "It requires the victim to click a specially crafted URL each time",
          "It is generally considered more dangerous than reflected XSS because no social engineering step is needed"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Stored XSS persists on the server and fires automatically for any viewer; it does not need a crafted link like reflected XSS does."
      },
      {
        "atom": "5.1.b",
        "type": "mcq",
        "prompt": "Why is output encoding (escaping) considered the primary defense against XSS, rather than input validation alone?",
        "options": [
          "Input validation is illegal under OWASP rules",
          "The same string can be safe in one context (plain text) and dangerous in another (rendered as HTML), so escaping must happen at the point of output",
          "Escaping is faster to type than validation",
          "Input validation only works for SQL injection"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Escaping is context-dependent and must occur where data is written into HTML/JS/attributes \u2014 filtering on input alone misses this."
      },
      {
        "atom": "5.1.b",
        "type": "short",
        "prompt": "Name the XSS variant where the vulnerability lives entirely in client-side JavaScript and never touches the server.",
        "options": [],
        "answer": null,
        "accept": [
          "dom-based xss",
          "dom based xss",
          "dom xss"
        ],
        "points": 1,
        "explain": "DOM-based XSS: untrusted data flows from a source (URL fragment, referrer) to an unsafe sink (innerHTML) purely in client script."
      },
      {
        "atom": "5.1.c",
        "type": "mcq",
        "prompt": "A logged-in user changes the URL from /api/accounts/482 to /api/accounts/483 and the API returns account 483's private balance. What is this flaw called?",
        "options": [
          "SQL injection",
          "Broken Object Level Authorization (BOLA/IDOR)",
          "Cross-site scripting",
          "Denial of service"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The API checked that the token was valid but never verified the caller owns object 483 \u2014 a textbook BOLA/IDOR."
      },
      {
        "atom": "5.1.c",
        "type": "multi",
        "prompt": "Select ALL statements that correctly distinguish authentication from authorization in the context of BOLA.",
        "options": [
          "Authentication proves who the caller is (e.g., a valid session token)",
          "Authorization checks whether that identity is allowed to access a specific object",
          "BOLA is caused by an authentication failure, not an authorization failure",
          "A valid login token alone does not prove the caller owns every object they might request"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "BOLA is specifically an authorization gap \u2014 the identity check passed, but the per-object permission check was skipped."
      },
      {
        "atom": "5.1.c",
        "type": "mcq",
        "prompt": "Why does hiding a button in the app's user interface fail to prevent a BOLA attack?",
        "options": [
          "Buttons are always encrypted",
          "Attackers can call the API endpoint directly with tools like curl or Postman, bypassing the UI entirely",
          "UI hiding is a form of encryption",
          "APIs cannot be called without a browser"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Client-side hiding only affects what the UI displays; the server endpoint is still reachable directly, so authorization must be enforced server-side."
      },
      {
        "atom": "5.1.c",
        "type": "short",
        "prompt": "Name the API flaw where an endpoint returns a full internal object (extra fields like password hashes) and relies on the client to hide sensitive fields.",
        "options": [],
        "answer": null,
        "accept": [
          "excessive data exposure",
          "data exposure"
        ],
        "points": 1,
        "explain": "Excessive data exposure \u2014 the server should filter fields itself, not trust the client to hide them."
      },
      {
        "atom": "5.1.d",
        "type": "mcq",
        "prompt": "Which factor is NOT one of the three primary drivers of a data breach's severity discussed in this atom?",
        "options": [
          "Sensitivity of the data exposed",
          "Scale (number of records)",
          "Time to detect and contain",
          "The programming language the app was written in"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "Severity is driven by data sensitivity, scale, and detection/containment time \u2014 not implementation language."
      },
      {
        "atom": "5.1.d",
        "type": "multi",
        "prompt": "Select ALL data categories that count as high-sensitivity (PII/PHI/financial/authentication secrets).",
        "options": [
          "Full name plus Social Security number",
          "Public blog post titles",
          "Plaintext passwords",
          "Credit card numbers"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Public blog titles are low-sensitivity; SSNs, plaintext passwords, and card numbers are high-sensitivity categories."
      },
      {
        "atom": "5.1.d",
        "type": "mcq",
        "prompt": "Why is a breach of hashed-and-salted passwords generally considered less severe than a breach of the same passwords in plaintext?",
        "options": [
          "Hashed passwords cannot be stored in a database",
          "Hashing adds a layer of work an attacker must still defeat before the passwords are usable",
          "Salted passwords are automatically deleted",
          "There is no difference in severity"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Hashing (with salt) does not prevent a breach but raises the cost/time for an attacker to recover usable credentials."
      },
      {
        "atom": "5.1.d",
        "type": "short",
        "prompt": "Name the general incident-response step that comes immediately after containment: identifying what data and how many records/individuals were affected.",
        "options": [],
        "answer": null,
        "accept": [
          "assess",
          "assessment"
        ],
        "points": 1,
        "explain": "Contain -> assess -> notify -> remediate is the standard breach-response arc."
      }
    ]
  },
  {
    "topic": "5.2 Protecting Applications and Data: Access Controls",
    "unit": 5,
    "title": "5.2 Protecting Applications and Data: Access Controls - Quiz",
    "questions": [
      {
        "atom": "5.2.a",
        "type": "mcq",
        "prompt": "In Unix, a file's owner sets read/write/execute permissions for owner, group, and others. Which access control model does this describe?",
        "options": [
          "Mandatory Access Control (MAC)",
          "Discretionary Access Control (DAC)",
          "Role-Based Access Control (RBAC)",
          "Attribute-Based Access Control (ABAC)"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The object's owner decides who else may access it \u2014 that discretion is the defining trait of DAC."
      },
      {
        "atom": "5.2.a",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe Mandatory Access Control (MAC).",
        "options": [
          "A central policy authority assigns labels to subjects and objects",
          "Individual object owners can freely grant access to anyone they choose",
          "The system enforces label-based rules automatically, regardless of owner preference",
          "MAC originated in government/military contexts (e.g., Bell-LaPadula)"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "MAC removes discretion from owners; enforcement is centralized and automatic based on labels."
      },
      {
        "atom": "5.2.a",
        "type": "mcq",
        "prompt": "A hospital assigns permissions to a 'Nurse' role and a 'Billing Clerk' role rather than to each of its 5,000 staff individually. Which model is this?",
        "options": [
          "DAC",
          "MAC",
          "RBAC",
          "None of these"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Permissions attached to named roles, with users assigned to roles, is Role-Based Access Control."
      },
      {
        "atom": "5.2.a",
        "type": "short",
        "prompt": "Name the design principle: grant each subject only the permissions needed to do its job, nothing more.",
        "options": [],
        "answer": null,
        "accept": [
          "least privilege",
          "principle of least privilege"
        ],
        "points": 1,
        "explain": "Least privilege limits the blast radius of a compromised account."
      },
      {
        "atom": "5.2.b",
        "type": "mcq",
        "prompt": "What is the principle that a subject should be granted only the permissions it needs to do its job, nothing more?",
        "options": [
          "Separation of duties",
          "Least privilege",
          "Role recertification",
          "Mandatory access control"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Least privilege minimizes the blast radius of a compromised or misused account."
      },
      {
        "atom": "5.2.b",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe privilege creep.",
        "options": [
          "It is the gradual, unnoticed accumulation of unnecessary permissions over time",
          "It happens because missing permissions are loudly noticed and fixed, while excess permissions are silently ignored",
          "It is prevented automatically by RBAC with no further effort",
          "Periodic role review/recertification is used to counteract it"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "RBAC organizes permissions but does not by itself prevent creep; deliberate review is required."
      },
      {
        "atom": "5.2.b",
        "type": "mcq",
        "prompt": "Why should the person who creates a vendor payment not also be the person who approves it?",
        "options": [
          "It violates least privilege by definition",
          "Separation of duties requires that a sensitive process need collusion between two people to be abused",
          "Payments cannot be created and approved by the same software",
          "It is a MAC labeling requirement"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Separation of duties splits sensitive processes across roles so a single compromised or malicious account cannot complete them alone."
      },
      {
        "atom": "5.2.b",
        "type": "short",
        "prompt": "Name the metaphor used to describe how much damage a compromised account with excess permissions can do.",
        "options": [],
        "answer": null,
        "accept": [
          "blast radius"
        ],
        "points": 1,
        "explain": "Least privilege caps the 'blast radius' of a compromised identity."
      },
      {
        "atom": "5.2.c",
        "type": "mcq",
        "prompt": "An attacker who compromises one marketing laptop uses stolen credentials to hop to several other internal machines in search of valuable systems. What is this process called?",
        "options": [
          "Cross-site scripting",
          "Lateral movement",
          "Broken object level authorization",
          "Data exfiltration"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Moving from an initial foothold to additional systems within the network is lateral movement."
      },
      {
        "atom": "5.2.c",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe pass-the-hash / pass-the-ticket attacks.",
        "options": [
          "The attacker authenticates using a stolen hash or ticket without ever knowing the plaintext password",
          "These attacks require the attacker to crack the password first",
          "They exploit authentication protocols that accept hash- or ticket-based authentication",
          "Multi-factor authentication significantly reduces the impact of a successfully stolen credential"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Pass-the-hash/ticket attacks specifically avoid needing the plaintext password; MFA blunts the value of any stolen credential."
      },
      {
        "atom": "5.2.c",
        "type": "mcq",
        "prompt": "Why does reusing the same local administrator password across every machine in an organization make lateral movement much easier for an attacker?",
        "options": [
          "It has no effect on lateral movement",
          "One stolen admin credential authenticates on every machine that shares it, removing the need to steal new credentials at each hop",
          "Shared passwords are always encrypted differently on each machine",
          "It only affects DAC systems"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A single shared admin credential becomes a skeleton key across the whole environment once stolen."
      },
      {
        "atom": "5.2.c",
        "type": "short",
        "prompt": "Name one behavioral signal defenders watch for that suggests an account is engaged in lateral movement (e.g., unusually high count of what).",
        "options": [],
        "answer": null,
        "accept": [
          "distinct hosts",
          "number of hosts",
          "host count",
          "many hosts"
        ],
        "points": 1,
        "explain": "A single account authenticating to an unusually large number of distinct hosts in a short window is a classic lateral-movement signal."
      }
    ]
  },
  {
    "topic": "5.3 Protecting Stored Data with Cryptography",
    "unit": 5,
    "title": "5.3 Protecting Stored Data with Cryptography - Quiz",
    "questions": [
      {
        "atom": "5.3.a",
        "type": "mcq",
        "prompt": "An engineer needs to store credit card numbers so they can be processed and charged at the end of every month. Which cryptographic primitive must they use?",
        "options": [
          "Hashing, because it protects the integrity of the credit card numbers",
          "Encryption, because the process must be reversible to retrieve the original card numbers",
          "Encoding, because Base64 keeps card numbers safe on the disk",
          "Obfuscation, because it hides details and is fully reversible without keys"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Since the credit card numbers must be retrieved in their original form to charge them, the control must be reversible. This requires encryption, not hashing."
      },
      {
        "atom": "5.3.a",
        "type": "mcq",
        "prompt": "What is the primary security goal of adding a salt to a password before hashing it?",
        "options": [
          "To make the hashing function compute slower and consume more CPU",
          "To encrypt the password so it can be decrypted by administrators",
          "To ensure that identical passwords yield different digests, defeating precomputed lookup attacks",
          "To detect if the password has been modified during transmission over the network"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Salting ensures that identical passwords do not hash to the same digest. This makes precomputed rainbow tables useless because an attacker would have to compute a new table for each unique salt."
      },
      {
        "atom": "5.3.a",
        "type": "multi",
        "prompt": "Select ALL of the following statements that represent common security misconceptions.",
        "options": [
          "Encoding data in Base64 provides confidentiality because the output is unreadable.",
          "MD5 is safe for general password hashing as long as you do not use a salt.",
          "If an attacker gets access to the database of hashed passwords, they cannot reverse the digests to recover the plaintext.",
          "Hashing is a reversible process if you possess the master decryption key."
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Base64 encoding is trivially reversible and provides zero security. MD5 is deprecated and vulnerable to collisions. Hashing is mathematically one-way and has no decryption key."
      },
      {
        "atom": "5.3.a",
        "type": "short",
        "prompt": "What is the term for the situation when two different inputs to a hash function produce the exact same digest output?",
        "options": [],
        "answer": null,
        "accept": [
          "collision",
          "hash collision",
          "collisions"
        ],
        "points": 1,
        "explain": "A collision occurs when two distinct inputs yield the same hash digest, which undermines integrity guarantees."
      },
      {
        "atom": "5.3.b",
        "type": "mcq",
        "prompt": "A developer encrypts a bitmap image using AES in ECB mode. Even though AES itself is uncompromised, the ciphertext still reveals the outline of the original image. Why?",
        "options": [
          "ECB mode encrypts identical plaintext blocks into identical ciphertext blocks, leaking patterns in the data",
          "AES-128 keys are too short to hide image data",
          "Bitmap files cannot be encrypted with any block cipher",
          "ECB mode does not actually encrypt the first block"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "ECB mode encrypts each block independently with the same key, so identical plaintext blocks always produce identical ciphertext blocks, exposing patterns like image outlines."
      },
      {
        "atom": "5.3.b",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe Galois/Counter Mode (GCM).",
        "options": [
          "GCM is an Authenticated Encryption with Associated Data (AEAD) mode",
          "GCM provides both confidentiality and integrity verification via an authentication tag",
          "GCM is functionally identical to ECB mode with a different name",
          "If an attacker tampers with GCM ciphertext, decryption fails"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "GCM is an AEAD mode: it encrypts (confidentiality) and produces an authentication tag (integrity), so tampering causes decryption/verification to fail. It is nothing like ECB."
      },
      {
        "atom": "5.3.b",
        "type": "mcq",
        "prompt": "A DEK (Data Encryption Key) needs to be stored long-term alongside the encrypted data it protects. Per the key-management lifecycle, what should be done with the DEK before storing it?",
        "options": [
          "Store it in plaintext next to the ciphertext for fast access",
          "Hardcode it into the application source code",
          "Wrap (encrypt) it with a Key Encryption Key (KEK) kept in an HSM or secrets manager, and store the wrapped DEK",
          "Email it to the database administrator for safekeeping"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Envelope encryption wraps the DEK with a KEK; the wrapped DEK can be stored safely next to the data, while the KEK stays protected in an HSM or secrets manager."
      },
      {
        "atom": "5.3.b",
        "type": "short",
        "prompt": "Name the type of random number generator that MUST be used to generate a symmetric key, instead of a standard library like Python's `random` module.",
        "options": [],
        "answer": null,
        "accept": [
          "CSPRNG",
          "cryptographically secure pseudo-random number generator",
          "cryptographically secure prng"
        ],
        "points": 1,
        "explain": "Keys must be generated with a CSPRNG (e.g., Python's `secrets` module or /dev/urandom) because standard PRNGs are predictable and unsuitable for cryptography."
      },
      {
        "atom": "5.3.c",
        "type": "mcq",
        "prompt": "An attacker intercepts a message and its plain SHA-256 hash in transit. They change the message and recompute the hash over the new content before forwarding both to the recipient. What happens when the recipient checks integrity?",
        "options": [
          "The check fails, because SHA-256 detects tampering automatically",
          "The check passes cleanly, because the attacker can compute a correct hash over any message they choose",
          "The check fails, because hash functions require a secret key to compute",
          "The recipient cannot compute a hash at all without the original message"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Plain hash functions are public and keyless. An attacker can recompute a valid hash over their tampered message, so the recipient's check passes even though the message was altered. A plain hash proves the data matches its digest, not who produced that pairing."
      },
      {
        "atom": "5.3.c",
        "type": "mcq",
        "prompt": "What is the key structural weakness that makes naive `H(key || message)` vulnerable to a length-extension attack on a Merkle-Damgard hash like SHA-256?",
        "options": [
          "The hash function is too slow to compute over long messages",
          "The digest exposes the hash function's internal state, letting an attacker resume hashing and append attacker-chosen data without knowing the key",
          "SHA-256 always produces the same digest for every input",
          "Concatenating the key and message causes a buffer overflow"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Merkle-Damgard hashes output their exact internal state as the digest. Given H(key||message), an attacker can resume hashing from that state to compute a valid hash for key||message||padding||attacker_data, without ever learning the key."
      },
      {
        "atom": "5.3.c",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe HMAC.",
        "options": [
          "HMAC nests the hash function twice, folding the key into both an inner and outer keyed input",
          "HMAC is standardized in NIST FIPS 198-1",
          "HMAC is provably resistant to length-extension attacks even when built on SHA-256",
          "HMAC encrypts the message so only the key holder can read its contents"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "HMAC(key, message) = H((key XOR opad) || H((key XOR ipad) || message)) \u2014 a double nesting with two independently-derived keyed prefixes, standardized in FIPS 198-1, which defeats length-extension attacks. HMAC does not provide confidentiality; it produces a verification tag only, the message itself is not hidden."
      },
      {
        "atom": "5.3.c",
        "type": "short",
        "prompt": "Give the one-word term for the property that a plain hash provides (data was not altered) but does NOT prove on its own: that data really came from a specific, key-holding sender.",
        "options": [],
        "answer": null,
        "accept": [
          "authenticity",
          "authentication"
        ],
        "points": 1,
        "explain": "Integrity means the data was not altered. Authenticity means it really came from who it claims to, which requires a secret the attacker does not have \u2014 hence HMAC's keyed construction."
      }
    ]
  },
  {
    "topic": "5.4 Asymmetric Cryptography",
    "unit": 5,
    "title": "5.4 Asymmetric Cryptography - Quiz",
    "questions": [
      {
        "atom": "5.4.a",
        "type": "mcq",
        "prompt": "Alice wants to send Bob a message that only Bob can read. Which key does Alice use to encrypt the message?",
        "options": [
          "Alice's private key",
          "Alice's public key",
          "Bob's public key",
          "Bob's private key"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Encrypt with the recipient's public key; only the matching private key (held by Bob) can decrypt it."
      },
      {
        "atom": "5.4.a",
        "type": "mcq",
        "prompt": "Bob wants to prove a document came from him. Which key does he use to sign it, and which key does a verifier use to check the signature?",
        "options": [
          "Sign with his public key; verify with his private key",
          "Sign with his private key; verify with his public key",
          "Sign and verify both use his private key",
          "Sign and verify both use his public key"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Signing uses the private key (only Bob holds it); verification uses the corresponding public key, which anyone can have."
      },
      {
        "atom": "5.4.a",
        "type": "multi",
        "prompt": "Given primes p = 3 and q = 11, select ALL statements that are true about the resulting RSA parameters.",
        "options": [
          "n = p * q = 33",
          "phi(n) = (p-1)(q-1) = 20",
          "n = 20",
          "phi(n) = 33"
        ],
        "answer": [
          0,
          1
        ],
        "accept": [],
        "points": 2,
        "explain": "n = 3*11 = 33, and phi(n) = (3-1)*(11-1) = 2*10 = 20."
      },
      {
        "atom": "5.4.a",
        "type": "short",
        "prompt": "In one sentence, explain why an attacker cannot derive the private key just by knowing the public key (e, n).",
        "options": [],
        "answer": null,
        "accept": [
          "factor",
          "factoring",
          "hard to factor",
          "cannot factor n",
          "computationally infeasible to factor"
        ],
        "points": 1,
        "explain": "Recovering d requires knowing phi(n), which requires factoring n back into p and q \u2014 computationally infeasible for large n."
      },
      {
        "atom": "5.4.b",
        "type": "mcq",
        "prompt": "Which formula is the RSA encryption operation?",
        "options": [
          "c = m * e mod n",
          "c = m^e mod n",
          "c = m^d mod n",
          "c = e^m mod n"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Encryption raises the message to the power e (the public exponent) and reduces mod n: c = m^e mod n."
      },
      {
        "atom": "5.4.b",
        "type": "mcq",
        "prompt": "Given p = 3, q = 11, e = 7, what is the private exponent d?",
        "options": [
          "7",
          "13",
          "3",
          "20"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "phi(n) = (3-1)(11-1) = 20. d is the modular inverse of 7 mod 20: (7*3) mod 20 = 21 mod 20 = 1, so d = 3."
      },
      {
        "atom": "5.4.b",
        "type": "multi",
        "prompt": "Using n = 33, e = 7, d = 3 (from p=3, q=11), select ALL true statements.",
        "options": [
          "Encrypting m = 5 gives c = 14",
          "Decrypting c = 14 with d = 3 gives back m = 5",
          "The message m must satisfy 0 <= m < 33",
          "d can be any integer as long as it differs from e"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "5^7 mod 33 = 14, and 14^3 mod 33 = 5, confirming the round trip. m must be < n. d is not arbitrary \u2014 it must satisfy e*d \u2261 1 (mod phi(n))."
      },
      {
        "atom": "5.4.b",
        "type": "short",
        "prompt": "In one sentence, why is e = 65537 the near-universal choice for the public exponent in real RSA implementations?",
        "options": [],
        "answer": null,
        "accept": [
          "prime",
          "fast",
          "efficient",
          "low-exponent attack",
          "1 bit",
          "few bits set",
          "small attack"
        ],
        "points": 1,
        "explain": "It is prime (so it is coprime with phi(n) for essentially any p, q), its binary form makes modular exponentiation fast via repeated squaring, and it is large enough to resist low-exponent attacks that break very small e values."
      },
      {
        "atom": "5.4.c",
        "type": "mcq",
        "prompt": "Bob wants to digitally sign a document so others can verify it came from him. Which key does he sign with, and which key do verifiers use?",
        "options": [
          "Sign with his public key; verify with his private key",
          "Sign with his private key; verify with his public key",
          "Sign and verify both use his private key",
          "Sign and verify both use a shared secret key"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Only Bob holds his private key, so signing with it is what lets anyone with his public key confirm the signature came from him."
      },
      {
        "atom": "5.4.c",
        "type": "mcq",
        "prompt": "Why do real signature schemes hash the message first instead of running RSA directly on the full message?",
        "options": [
          "Hashing makes the message secret so only the signer can read it",
          "It produces a fixed-size input, is much faster than signing large data directly, and avoids structural attacks possible when signing raw messages",
          "RSA cannot process any input longer than 256 bits under any circumstance",
          "Hashing is required so the signature can later be decrypted back into the original message"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Hash-then-sign keeps the expensive RSA operation to a single fixed-size digest, which is both faster and avoids algebraic forgery attacks possible when signing arbitrary raw messages directly."
      },
      {
        "atom": "5.4.c",
        "type": "multi",
        "prompt": "A message was signed, and verification against the signer's correct public key returns True. Select ALL guarantees this gives the verifier.",
        "options": [
          "Authenticity \u2014 only the private-key holder could have produced this signature",
          "Integrity \u2014 the message was not altered after signing",
          "Confidentiality \u2014 no one else could have read the message in transit",
          "Non-repudiation \u2014 the signer cannot credibly deny having signed it"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "A valid signature proves authenticity, integrity, and non-repudiation, but not confidentiality \u2014 the message itself is not encrypted by the signing process."
      },
      {
        "atom": "5.4.c",
        "type": "short",
        "prompt": "In one sentence, explain why HMAC (5.3.c) cannot provide non-repudiation the way a digital signature can.",
        "options": [],
        "answer": null,
        "accept": [
          "shared secret",
          "shared key",
          "both parties know the key",
          "either party could have produced it",
          "symmetric key"
        ],
        "points": 1,
        "explain": "HMAC uses one shared secret key that both parties hold, so a valid tag proves only that 'someone with the key' produced it \u2014 either party could have, so neither can be singled out as the signer. A digital signature uses a private key only the signer holds, which removes that ambiguity."
      },
      {
        "atom": "5.4.c",
        "type": "mcq",
        "prompt": "Alice receives a message and a claimed signature. She verifies using Mallory's public key by mistake, and verification succeeds. What does this tell Alice?",
        "options": [
          "The message definitely came from the person she intended and was not tampered with",
          "Nothing trustworthy about the intended sender \u2014 she has only confirmed Mallory's private key produced this signature, not the sender she meant to check",
          "The message was encrypted and only she can read it",
          "The signature is invalid and she should reject the message"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Verification only proves a signature matches whichever public key you check it against. Using the wrong public key means a successful verification tells you nothing about the sender you actually intended to authenticate."
      },
      {
        "atom": "5.4.d",
        "type": "mcq",
        "prompt": "What does a Certificate Authority (CA) actually vouch for when it signs a certificate?",
        "options": [
          "That the website's content is safe and free of malware",
          "That the subject's public key really belongs to the identity named in the certificate",
          "That the subject's private key is strong enough to resist brute-force attacks",
          "That the website will remain online for the full validity period"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A certificate binds a public key to a claimed identity, verified and signed by the CA. It says nothing about the site's content or safety."
      },
      {
        "atom": "5.4.d",
        "type": "mcq",
        "prompt": "In a certificate chain leaf -> intermediate -> root, how is the leaf certificate's signature verified?",
        "options": [
          "Using the leaf's own public key",
          "Using the intermediate CA's public key",
          "Using the root CA's public key directly, skipping the intermediate",
          "Using a shared secret between the leaf and the browser"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Each certificate's signature is verified with the public key of whoever issued (signed) it -- for the leaf, that's the intermediate CA."
      },
      {
        "atom": "5.4.d",
        "type": "multi",
        "prompt": "Select ALL statements that are true about root CAs and trust stores.",
        "options": [
          "A root CA's certificate is self-signed (issuer equals subject).",
          "A browser trusts a root CA because the root's certificate says so.",
          "The set of trusted root public keys is curated by the OS/browser vendor, not derived from the chain itself.",
          "Root CAs typically sign end-entity (leaf) certificates directly rather than delegating to intermediates."
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Roots are self-signed, and trust in them comes from being pre-installed in the OS/browser trust store -- never from anything inside the certificate chain itself. Roots typically delegate signing to intermediate CAs rather than signing leaves directly."
      },
      {
        "atom": "5.4.d",
        "type": "short",
        "prompt": "In one or two sentences, explain the difference between certificate expiration and certificate revocation.",
        "options": [],
        "answer": null,
        "accept": [
          "scheduled",
          "before the expiration date",
          "compromise",
          "private key compromise",
          "unscheduled",
          "crl",
          "ocsp"
        ],
        "points": 1,
        "explain": "Expiration is a scheduled, built-in end to a certificate's validity window (not_after). Revocation is an unscheduled, active withdrawal of trust before that date -- typically because the private key was compromised -- checked via a CRL or OCSP."
      },
      {
        "atom": "5.4.d",
        "type": "mcq",
        "prompt": "A server presents a self-signed certificate that is not present in your browser's trust store. The certificate's own signature verifies correctly. What should happen?",
        "options": [
          "Trust it -- a verifying signature is sufficient",
          "Trust it, but only for encrypted traffic, not for identity",
          "Reject it -- no independent third party vouches for the binding, regardless of whether the self-signature verifies",
          "Trust it automatically since it is the root of its own chain"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "A self-signed certificate can have a perfectly valid signature (it signed itself) and still be untrustworthy -- trust requires being anchored in a trust store the client already relies on, not just a passing signature check."
      }
    ]
  },
  {
    "topic": "5.5 Protecting Applications",
    "unit": 5,
    "title": "5.5 Protecting Applications - Quiz",
    "questions": [
      {
        "atom": "5.5.a",
        "type": "mcq",
        "prompt": "Which validation strategy defines exactly what valid input looks like and rejects everything else, rather than trying to enumerate every bad pattern?",
        "options": [
          "Denylist (blocklist)",
          "Allowlist (whitelist)",
          "Output encoding",
          "Canonicalization"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Allowlisting defines the known-good shape of input and rejects anything that doesn't match; it does not need to anticipate every attack variant."
      },
      {
        "atom": "5.5.a",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe why client-side (JavaScript) validation is not a security control.",
        "options": [
          "A browser is entirely under the attacker's control, so JavaScript checks can be disabled or bypassed",
          "An attacker can send a crafted request directly to the server with a tool like curl, skipping the browser entirely",
          "Client-side validation must still be re-enforced on the server for any security-relevant check",
          "Client-side validation is cryptographically enforced and cannot be bypassed"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "Client-side validation only improves UX; because the client is attacker-controlled, every security-relevant check must be re-verified server-side."
      },
      {
        "atom": "5.5.a",
        "type": "mcq",
        "prompt": "An application validates a raw, un-decoded path string before checking it for '../' sequences. Why is this a mistake?",
        "options": [
          "It has no effect on security",
          "An attacker can URL-encode the traversal sequence (e.g. ..%2F) so it slips past the raw-string check, then gets decoded later \u2014 this is a canonicalization bypass",
          "It makes the application faster",
          "Only client-side code is affected"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Validating before canonicalizing (decoding/normalizing) lets encoded or obfuscated payloads bypass the filter; the correct order is decode/normalize first, then validate."
      },
      {
        "atom": "5.5.a",
        "type": "short",
        "prompt": "Name the security concept that transforms data at the point it is inserted into a new context (HTML, SQL, shell) so special characters are treated as literal data, not code.",
        "options": [],
        "answer": null,
        "accept": [
          "output encoding",
          "output escaping",
          "encoding",
          "escaping",
          "context-specific encoding"
        ],
        "points": 1,
        "explain": "Output encoding/escaping is applied at each output context, since the correct transformation differs between HTML, SQL, shell, and JSON."
      },
      {
        "atom": "5.5.a",
        "type": "mcq",
        "prompt": "SQL injection, cross-site scripting (XSS), and command injection share what root cause?",
        "options": [
          "They all require physical access to the server",
          "The application trusted that input was 'just data' when a downstream interpreter treated part of it as code or control syntax",
          "They only affect encrypted connections",
          "They are unrelated vulnerability classes with no common cause"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "In all three, unvalidated input reaches an interpreter (SQL engine, browser, shell) that treats some of its characters as executable syntax rather than literal data."
      },
      {
        "atom": "5.5.b",
        "type": "mcq",
        "prompt": "Which practice eliminates SQL injection risk regardless of what input validation is or isn't done upstream?",
        "options": [
          "Verbose error messages",
          "Parameterized queries",
          "Running the app as root",
          "Hardcoding secrets in source"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Parameterized queries bind user input as data, never as SQL syntax, closing off injection independent of validation."
      },
      {
        "atom": "5.5.b",
        "type": "multi",
        "prompt": "Select ALL reasons secrets (API keys, passwords) should NOT be hardcoded in source code.",
        "options": [
          "They remain visible in version control history forever, even if later removed",
          "Rotating a compromised secret requires a code change and redeployment",
          "They are automatically encrypted by the version control system",
          "Anyone with repository read access can see them"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Hardcoded secrets persist in history, require a code change to rotate, and are visible to anyone with repo access; version control does not encrypt file contents."
      },
      {
        "atom": "5.5.b",
        "type": "mcq",
        "prompt": "An authentication check throws an unexpected exception. Secure coding says the application should:",
        "options": [
          "Grant access anyway so the user isn't blocked",
          "Deny access by default (fail securely/fail closed)",
          "Log the user in as admin",
          "Ignore the exception silently and continue"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Failing securely means an unexpected error must never accidentally grant access; deny by default."
      },
      {
        "atom": "5.5.b",
        "type": "short",
        "prompt": "Name the principle that says application processes and database connections should run with only the minimum access they need to function.",
        "options": [],
        "answer": null,
        "accept": [
          "least privilege",
          "principle of least privilege"
        ],
        "points": 1,
        "explain": "Least privilege applies to running code and service accounts, not just human user accounts."
      },
      {
        "atom": "5.5.b",
        "type": "mcq",
        "prompt": "Why is pinning and patching third-party dependency versions considered a secure-coding practice, not just a maintenance task?",
        "options": [
          "It has no security relevance",
          "A vulnerability in any dependency becomes a vulnerability in the whole application, so unpatched dependencies are unpatched attack surface",
          "It only affects build speed",
          "Dependencies cannot contain vulnerabilities"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Modern apps are built on many third-party libraries; an unpatched vulnerable dependency is a real vulnerability in the shipped application."
      },
      {
        "atom": "5.5.c",
        "type": "mcq",
        "prompt": "Which testing approach reads an application's source code without executing it?",
        "options": [
          "DAST",
          "SAST",
          "Penetration testing",
          "Fuzzing only"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "SAST (static application security testing) parses source code directly and never runs the program."
      },
      {
        "atom": "5.5.c",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe the tradeoffs between SAST and DAST.",
        "options": [
          "SAST can run before the code is even merged, giving very early feedback",
          "DAST requires a running, reachable instance of the application",
          "SAST tends to produce more false positives because it cannot always confirm attacker-controlled input reaches a flagged line",
          "DAST can see every code path in the application, including rarely-used admin features"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "SAST runs early and over-flags because it lacks runtime context; DAST needs a live instance and only sees the paths it actually exercises, not every code path."
      },
      {
        "atom": "5.5.c",
        "type": "mcq",
        "prompt": "A dynamic scanner sends a crafted request to a live login form and observes that it can bypass authentication. What kind of finding is this?",
        "options": [
          "SAST-only, since it's about code logic",
          "DAST, since it required interacting with the running application",
          "Neither, since automated tools cannot find this",
          "A compiler warning"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "DAST tests the running application from the outside, exactly the way this scenario describes."
      },
      {
        "atom": "5.5.c",
        "type": "short",
        "prompt": "Name the kind of security testing that is performed by a skilled human who chains findings together and reasons about business logic flaws automated SAST/DAST tools cannot recognize.",
        "options": [],
        "answer": null,
        "accept": [
          "penetration testing",
          "pen testing",
          "pentest",
          "pentesting"
        ],
        "points": 1,
        "explain": "Penetration testing is human-driven and can reason about business logic in ways automated scanners cannot."
      },
      {
        "atom": "5.5.c",
        "type": "mcq",
        "prompt": "Why do mature CI/CD pipelines typically run BOTH SAST and DAST rather than picking just one?",
        "options": [
          "They find largely non-overlapping vulnerability classes, so together they give broader coverage",
          "Running both is required by law in every jurisdiction",
          "DAST always finds a superset of what SAST finds",
          "SAST and DAST are the same tool with different names"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "SAST sees the code but not runtime behavior; DAST sees runtime behavior but not the code \u2014 they complement rather than duplicate each other."
      }
    ]
  },
  {
    "topic": "5.6 Detecting Attacks on Data and Applications",
    "unit": 5,
    "title": "5.6 Detecting Attacks on Data and Applications - Quiz",
    "questions": [
      {
        "atom": "5.6.a",
        "type": "mcq",
        "prompt": "A single failed login for one user is unremarkable. Fifty failed logins from one IP across twenty usernames in two minutes is a signal. What does this illustrate?",
        "options": [
          "Individual events matter more than patterns",
          "The pattern, not the individual event, is the signal",
          "Logs should never be reviewed manually",
          "HTTP status codes are irrelevant to security"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Seen once, a failed login is unremarkable; seen repeatedly in a tight pattern from one source, it becomes a brute-force signal."
      },
      {
        "atom": "5.6.a",
        "type": "multi",
        "prompt": "Select ALL fields a well-designed security log line typically includes.",
        "options": [
          "Timestamp",
          "Requesting IP address",
          "Result/status code",
          "The victim's home address"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "Standard log fields are timestamp, source IP, user identity, resource accessed, and result code \u2014 never unrelated personal data like a home address."
      },
      {
        "atom": "5.6.a",
        "type": "mcq",
        "prompt": "What is a SIEM?",
        "options": [
          "A type of firewall rule",
          "A platform that centralizes logs from many sources and applies detection rules to raise alerts",
          "A programming language for writing exploits",
          "An encryption algorithm"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "SIEM = Security Information and Event Management, a centralized log-aggregation and alerting platform."
      },
      {
        "atom": "5.6.a",
        "type": "short",
        "prompt": "Name the log severity level at which security-relevant events (like authentication attempts) should be recorded so they are not silently dropped in production.",
        "options": [],
        "answer": null,
        "accept": [
          "INFO",
          "info level",
          "info or higher"
        ],
        "points": 1,
        "explain": "Security-relevant events should be logged at INFO or higher, since DEBUG is typically disabled in production."
      },
      {
        "atom": "5.6.a",
        "type": "mcq",
        "prompt": "Why do defenders stream logs to a remote aggregator in real time rather than only storing them locally on the application server?",
        "options": [
          "It makes the application run faster",
          "An attacker who compromises the server can delete local logs to cover their tracks; a remote copy preserves the forensic record",
          "Local logs are illegal to store",
          "It has no security benefit"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Protecting the logs themselves matters: real-time remote streaming prevents an attacker from erasing the evidence of their own intrusion."
      },
      {
        "atom": "5.6.b",
        "type": "mcq",
        "prompt": "Which DLP detection strategy inspects the actual data leaving the organization for patterns like credit-card numbers or SSNs?",
        "options": [
          "Volume/behavior-based detection",
          "Content-based detection",
          "Endpoint detection and response",
          "Least privilege"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Content-based detection scans the data itself for recognizable sensitive patterns."
      },
      {
        "atom": "5.6.b",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe volume/behavior-based DLP detection.",
        "options": [
          "It can catch exfiltration of encrypted or compressed data that has no recognizable content pattern",
          "It relies on comparing an account's current activity against its normal baseline",
          "It requires reading and understanding the literal content of every file transferred",
          "A sudden large transfer to an unfamiliar destination is a classic signal it looks for"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Behavior-based detection watches how much/when/where data moves, not what it contains, which is exactly why it catches encrypted exfiltration content inspection would miss."
      },
      {
        "atom": "5.6.b",
        "type": "mcq",
        "prompt": "Why do effective DLP programs maintain an approved-destination allowlist?",
        "options": [
          "To make transfers faster",
          "So legitimate large transfers (backups, sanctioned partners) don't drown out real alerts with false positives",
          "It is required to encrypt data",
          "It replaces the need for any volume threshold"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "An approved-destination list lets DLP distinguish sanctioned large transfers from suspicious ones, reducing alert noise."
      },
      {
        "atom": "5.6.b",
        "type": "short",
        "prompt": "Name the DLP deployment point that runs on individual laptops/workstations and can block a USB copy of a flagged file, which network DLP alone would never see.",
        "options": [],
        "answer": null,
        "accept": [
          "endpoint dlp",
          "endpoint"
        ],
        "points": 1,
        "explain": "Endpoint DLP instruments the device itself, catching exfiltration paths (USB, local print) that never touch the network."
      },
      {
        "atom": "5.6.b",
        "type": "mcq",
        "prompt": "How does DLP differ from a purely forensic control like log review?",
        "options": [
          "DLP cannot detect anything until after data has already left",
          "A well-integrated DLP system can act preventively in real time, blocking or quarantining a transfer before it completes",
          "DLP only works on encrypted traffic",
          "DLP and log review are identical in function"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Unlike a log reviewed after the fact, DLP can intervene during the attempt \u2014 blocking an email or quarantining an upload before it finishes."
      },
      {
        "atom": "5.6.c",
        "type": "mcq",
        "prompt": "A single failed-login spike is observed. What is the analyst's correct next step before declaring it a brute-force attack?",
        "options": [
          "Immediately reset all passwords",
          "Check the underlying evidence \u2014 e.g. is it one source targeting many usernames, or many sources targeting one username?",
          "Ignore it, since one indicator is never worth investigating",
          "Delete the log entries"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "An alert is a hypothesis, not a verdict; the analyst must confirm with evidence before concluding the attack type, since the same alert could indicate brute-force or credential stuffing."
      },
      {
        "atom": "5.6.c",
        "type": "multi",
        "prompt": "Select ALL statements that correctly describe an indicator of compromise (IOC).",
        "options": [
          "A single IOC is rarely conclusive proof of a specific attack type by itself",
          "Examples include a suspicious IP, a known-malware file hash, or a credential-harvesting URL",
          "Attack classification typically requires reasoning about multiple IOCs together",
          "An IOC always proves the attacker's exact identity"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "IOCs are individually weak signals; classification comes from weighing multiple IOCs together, and none of them reveal an attacker's identity by themselves."
      },
      {
        "atom": "5.6.c",
        "type": "mcq",
        "prompt": "Why does chain of custody matter for evidence even outside a courtroom?",
        "options": [
          "It doesn't matter outside a courtroom",
          "An internal investigation's credibility also depends on being able to show evidence wasn't tampered with",
          "It only applies to physical evidence",
          "It is only relevant for network logs"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Documented chain of custody (who collected/accessed evidence, hash verification) protects the credibility of internal incident reports, not just legal proceedings."
      },
      {
        "atom": "5.6.c",
        "type": "short",
        "prompt": "Name the widely-used framework that gives analysts a shared vocabulary for attack techniques so classifications are consistent across teams.",
        "options": [],
        "answer": null,
        "accept": [
          "MITRE ATT&CK",
          "ATT&CK",
          "MITRE ATTACK"
        ],
        "points": 1,
        "explain": "MITRE ATT&CK provides a common, consistent vocabulary for classifying attack techniques across analysts and teams."
      },
      {
        "atom": "5.6.c",
        "type": "mcq",
        "prompt": "An evidence bundle contains a known-malware file hash AND a suspicious email attachment. Which best describes correct classification reasoning?",
        "options": [
          "Pick whichever category is listed first alphabetically without looking at the evidence",
          "Score how many known indicators support each category and communicate which is best-supported, noting remaining uncertainty if any",
          "Always classify as the most severe possible category",
          "Ignore one of the two indicators since only one can be correct"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Mature analysis weighs all evidence, reports the best-supported classification, and honestly communicates any remaining uncertainty rather than discarding conflicting evidence."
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
