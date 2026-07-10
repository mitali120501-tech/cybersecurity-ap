# Research Reading: AI Analyzing Code for Vulnerabilities

> **Atom:** 1.5.b — AI Analyzing Code for Vulnerabilities
> **AP Learning Objective:** 1.5.A — Explain how AI tools are used to strengthen cyber defenses.
> **Bullet:** AI analyzing code for vulnerabilities
> **Depth level:** Extended reference (2000-4000 words)

---

## AP Learning Objectives

**LO 1.5.A** — Students will be able to explain how artificial intelligence tools support cyber defense by automating the detection of security weaknesses across systems, configurations, and code. For this atom, the focus is on AI-assisted static application security testing (SAST): how tools read source code without executing it, model data flows and syntax trees, match patterns against vulnerability databases, and surface findings ranked by severity before the code reaches production.

Mastery requires understanding: (1) the difference between static analysis, dynamic analysis, and fuzzing; (2) how rule-engine and semantic analysis approaches work mechanically; (3) the vulnerability categories most commonly detected by SAST (injection, insecure deserialization, broken cryptography, hardcoded credentials); (4) specific tools and their technical approaches (CodeQL, Semgrep, GitHub Copilot Autofix); and (5) the precision-recall tradeoff and the irreplaceable role of human review.

---

## The Problem: Security at Scale in Software Development

Modern software projects are large, fast-moving, and security-sensitive. An enterprise web application may contain millions of lines of code across dozens of languages, developed by hundreds of engineers deploying multiple times per day. A single security flaw in that codebase — a SQL injection sink, an insecure deserialization call, a hardcoded API key — may be exploitable by anyone who discovers it, potentially exposing user data, enabling account takeover, or granting remote code execution on production servers.

Traditional approaches to finding these flaws do not scale. Manual code review by a security engineer is thorough but slow: a typical security-focused review covers perhaps 200-500 lines per hour. Penetration testing finds real, exploitable vulnerabilities but only captures a snapshot and misses flaws in rarely-exercised code paths. Bug bounty programs catch issues post-deployment. AI-powered static analysis occupies a different position: it scans the entire codebase on every commit, at machine speed, finding known-dangerous patterns before the code ever runs.

The OWASP Top 10, the authoritative list of the most critical web application security risks, has consistently included categories that are directly detectable by static analysis: injection flaws (A03), insecure design and broken access control (A01, A04), security misconfigurations (A05), vulnerable components (A06), and cryptographic failures (A02). SAST tools are specifically designed to cover these categories.

---

## Static Analysis: Mechanisms

### Lexical (Substring/Regex) Matching

The simplest form of code scanning is pattern matching on raw source text. Tools grep for dangerous function names: `eval(`, `os.system(`, `pickle.loads(`, `password =`. This is fast, language-agnostic, and requires no parsing infrastructure. It is also the noisiest: it cannot distinguish between `eval(trusted_config_constant)` and `eval(user_input)`, producing false positives. Nonetheless, for a first pass and for teaching purposes, this layer captures a large proportion of real-world vulnerabilities because developers make recognizable mistakes.

### Abstract Syntax Tree (AST) Analysis

A more sophisticated approach parses source code into an Abstract Syntax Tree — a hierarchical data structure representing the syntactic structure of the program. Each node in the AST corresponds to a language construct: a function call, an assignment, an import statement, a control flow branch. Rule-based analysis on ASTs is more precise than regex: a rule can check not just that `eval` is called but what argument is passed and whether that argument is a string literal (safe) or a variable (potentially tainted).

Tools like Semgrep operate at this level. Semgrep rules are written in a YAML-based DSL that allows pattern matching against AST structures, including metavariables that capture sub-expressions for further conditions. A Semgrep rule for detecting `subprocess` with `shell=True` would match the function call node, check that the `shell` keyword argument is set to `True`, and optionally check that any string arguments contain variable interpolation.

### Dataflow and Taint Analysis

The most powerful static analysis technique is taint analysis, also called dataflow analysis. The tool identifies all sources of untrusted input (user-supplied request parameters, form fields, file uploads, environment variables, network socket data) and all security-sensitive sinks (function calls that execute code, query databases, read/write files, make network requests). It then traces the flow of data through the program — through function calls, variable assignments, conditionals, and loops — to determine whether any path exists from a source to a sink without passing through a sanitization function.

If user input can reach `os.system()` without being sanitized, the tool reports an OS command injection vulnerability with high confidence. If user input reaches a SQL query string without parameterization, it reports SQL injection. Taint analysis eliminates most false positives from purely lexical matching because it requires an actual data flow from untrusted input to dangerous sink.

GitHub's CodeQL operates at this level. CodeQL compiles source code into a relational database of facts about the program (what functions call what, what variables hold what values, what types are passed where) and then runs declarative queries against that database. A CodeQL query for SQL injection asks: "does any path exist from a user-controlled value to a SQL query construction without sanitization?" If the query finds such a path, it reports the source, the sink, and the complete data flow chain as a finding.

### LLM-Augmented Semantic Analysis

Large Language Models have recently been incorporated into the vulnerability detection pipeline. Where rule-based SAST excels at finding known patterns, LLMs can reason about code semantics and identify subtle bugs that require understanding the code's intent — for example, an authentication bypass where the logic is correct syntactically but incorrect in its business-logic flow.

Research in 2025-2026 found that LLMs such as Claude and Mistral achieve very high recall (finding nearly all vulnerabilities in test sets) but at the cost of low precision (many false positives). Rule-based SAST tools achieve high precision but low recall. Hybrid systems that use rule-based tools for initial filtering and LLMs for triage and explanation achieve better overall performance than either approach alone. GitHub Copilot Autofix exemplifies this architecture: it uses static analysis to detect the vulnerability and then invokes an LLM to generate the remediation patch, placed directly in the pull request review interface.

---

## Vulnerability Categories Detected by SAST

### Injection Vulnerabilities

**Code injection via eval** — Python's `eval()` function executes its argument as Python source code. When user-supplied data reaches `eval()`, an attacker can execute arbitrary Python expressions on the server. Payload: `eval("__import__('os').system('rm -rf /')")`. Static analysis detects this by identifying `eval()` calls where the argument is not a string literal.

**OS command injection** — `os.system()`, `subprocess.run()` with `shell=True`, and equivalent functions in other languages pass their arguments to a shell interpreter. Shell metacharacters (`;`, `|`, `&&`, `` ` ``, `$()`) allow argument injection. A call like `os.system("ping " + user_input)` allows an attacker to supply `; cat /etc/shadow` as the user input, executing a second command. SAST detects this by tracing user input to shell execution functions.

**SQL injection** — String concatenation of user input into SQL query strings allows an attacker to alter the query's logic. The canonical payload is `' OR '1'='1`. SAST detects SQL injection by finding string concatenation or format-string operations that include tainted variables and feed the result to database query functions, in the absence of parameterized query APIs.

**XML/LDAP/XPath injection** — Similar patterns apply to other query languages. SAST tools covering Java and .NET typically include rules for LDAP and XPath injection alongside SQL injection.

### Insecure Deserialization

Python's `pickle` module and Java's `ObjectInputStream.readObject()` execute code during deserialization. A maliciously crafted serialized payload can encode arbitrary method calls. When an application deserializes data from an untrusted source (network socket, HTTP request body, uploaded file), it executes attacker-controlled code. This vulnerability category (OWASP A08: Software and Data Integrity Failures) is consistently rated among the most severe because exploitation is often trivial — no exploit development needed, just sending a crafted payload.

SAST detection: identify calls to `pickle.loads()`, `pickle.load()`, or Java deserialization APIs where the argument originates from an untrusted source (network, file, user input).

### Cryptographic Failures

**Broken hash functions** — MD5 and SHA-1 are cryptographically broken. MD5 collision attacks were demonstrated in 2004-2005 (the Wang-Yu attack); SHA-1 was shattered with a practical collision attack in 2017. For password storage, both are defeated by precomputed rainbow tables regardless of collision resistance. SAST rules flag any use of MD5 or SHA-1 in security contexts (password hashing, file integrity verification, digital signatures) and recommend SHA-256 or SHA-3 (for hashing) or bcrypt/Argon2 (for password storage).

**Hardcoded secrets** — API keys, database passwords, cryptographic keys, and authentication tokens embedded in source code are exposed to anyone with access to the repository. Credential exposure from public GitHub repositories is one of the most consistently reported attack vectors in cloud security incidents. SAST tools scan for patterns like `password = "..."`, `api_key = "..."`, `secret = "..."`, and also for high-entropy strings that resemble cryptographic material or tokens.

**Weak random number generation** — `random.random()` in Python and `Math.random()` in JavaScript use non-cryptographic pseudorandom number generators that are predictable. Use in security contexts (token generation, CSRF tokens, session IDs) is a vulnerability. `secrets.token_hex()` (Python) or `crypto.randomBytes()` (Node.js) are the correct alternatives.

### Cross-Site Scripting (XSS)

In web application code, XSS vulnerabilities arise when user-supplied data is interpolated directly into HTML output without escaping. An attacker who can inject `<script>` tags into a page can steal session cookies or execute actions on behalf of other users. SAST tools trace user input to HTML rendering functions and flag cases where escaping is absent.

---

## Key Tools and Platforms

### CodeQL (GitHub)

CodeQL is a semantic code analysis engine developed by Semmle and acquired by GitHub in 2019. It compiles source code into a queryable database and provides a declarative query language (also called CodeQL) for expressing vulnerability detection logic. CodeQL queries are organized into query packs covering OWASP Top 10 categories and CWE identifiers for Python, JavaScript/TypeScript, Java, C/C++, Go, Ruby, and Swift.

CodeQL is integrated into GitHub Code Scanning, available free for public repositories and included in GitHub Advanced Security for enterprises. When a pull request is opened, Code Scanning runs automatically and annotates any vulnerable lines directly in the PR review interface. Security researchers use CodeQL to discover zero-day vulnerabilities in major open-source projects; the same queries then protect downstream users who run them in their own pipelines.

**Technical strength:** Deep semantic analysis, inter-procedural taint tracking, low false-positive rate.
**Limitation:** Analysis is slow (minutes to hours for large codebases); requires database compilation step; queries require CodeQL language expertise to write or customize.

### Semgrep

Semgrep is an open-source static analysis tool developed by r2c (now Semgrep Inc.) that matches patterns against Abstract Syntax Trees using a lightweight, YAML-based rule language. Rules are written in a syntax that closely resembles the target programming language, making them approachable for developers without formal compiler theory background. Semgrep supports Python, JavaScript, Java, Go, Ruby, PHP, C, C++, and dozens of other languages.

Semgrep's community registry (semgrep.dev/r) contains thousands of open-source rules covering security, correctness, and style for major languages. Semgrep Pro extends this with inter-file and inter-procedural analysis, approaching CodeQL-level depth while maintaining Semgrep's faster execution model. GitHub Advanced Security, GitLab, and many CI/CD platforms natively integrate Semgrep.

**Technical strength:** Fast, easy to write custom rules, large open-source rule set, good developer experience.
**Limitation:** Default rules use AST pattern matching rather than full taint analysis; can miss vulnerabilities that span function boundaries without Pro tier.

### GitHub Copilot Autofix

Copilot Autofix is an AI-powered remediation feature built on top of GitHub Code Scanning. When Code Scanning detects a vulnerability, Copilot Autofix generates a suggested fix — the corrected code — and places it as a suggested change directly in the pull request interface. The developer reviews the fix, adjusts if needed, and commits it without leaving their workflow. This closes the feedback loop between detection (SAST) and remediation (developer action) within a single interface.

A 2025 GitHub study reported that developers using Copilot Autofix resolved security vulnerabilities approximately three times faster than developers working without it. The fix quality varies by vulnerability type: injection fixes (parameterized queries, escaping) are typically correct; complex architectural issues (insecure session management, broken access control) require more developer judgment.

### Snyk Code

Snyk Code is a developer-first SAST tool that integrates with IDEs (VS Code, IntelliJ, JetBrains), CI/CD pipelines, and version control. It uses a hybrid approach: DeepCode AI, the underlying engine, was trained on hundreds of millions of lines of open-source code to learn vulnerability patterns. Results surface in the developer's IDE in real time as they write code, turning security feedback into an ambient part of the development experience rather than a gated step.

---

## Precision-Recall Tradeoff in SAST

Every SAST tool must balance two competing objectives:

**Precision** — of the findings the tool reports, what fraction are genuine vulnerabilities? Low precision means many false positives: developers waste time reviewing non-issues, begin to distrust the tool, and may disable it or suppress findings wholesale.

**Recall** — of the genuine vulnerabilities in the codebase, what fraction does the tool find? Low recall means missed vulnerabilities: the tool provides false confidence while real flaws remain undetected.

Research findings (2025-2026 studies comparing SAST tools and LLMs):
- Semgrep (rule-based): precision approximately 0.83, recall approximately 0.29. Highly precise but misses many vulnerabilities.
- CodeQL (semantic): improved recall over Semgrep but still misses novel patterns.
- LLM-only approaches: recall approaching 0.97, precision very low. Finds nearly everything but produces overwhelming false-positive rates.
- Hybrid (SAST + LLM triage): better balanced performance than either alone.

For production use, teams typically configure SAST tools to run at high-precision settings for blocking findings (those that halt a CI/CD pipeline) and broader recall settings for advisory findings (those surfaced for human review without blocking).

---

## Defense Playbook

**Step 1 — Select and configure a SAST tool appropriate for your stack.** CodeQL for deep semantic analysis on GitHub-hosted repositories; Semgrep for fast, customizable AST-level analysis; Snyk Code for developer-first IDE integration. Configure the tool with a rule set that covers your languages and the vulnerability categories most relevant to your threat model.

**Step 2 — Integrate into CI/CD at the pull request stage.** Run SAST on every pull request that modifies source code. Configure the pipeline to block merges on critical-severity findings. This makes SAST a process gate rather than an advisory-only tool.

**Step 3 — Triage findings with context.** Not every finding is exploitable in context. Review each finding: does untrusted input actually reach this sink? Is there a sanitization function the tool missed? Is this `eval()` operating on a compiled constant, not user input? Document decisions: fix, suppress with justification, or escalate.

**Step 4 — Track vulnerability classes over time.** Aggregate SAST findings by vulnerability class (injection, cryptographic failure, hardcoded credential). If a class is recurring, the root cause is likely a training or pattern problem, not just individual bugs. Address it with developer training, secure coding templates, or custom rules that prevent the pattern from appearing.

**Step 5 — Combine with dynamic analysis and penetration testing.** SAST finds known patterns in code; dynamic analysis (DAST) finds vulnerabilities only visible at runtime; penetration testing finds complex multi-step attack chains. A complete AppSec program uses all three in combination.

**Step 6 — Rotate and vault all secrets discovered.** When SAST finds a hardcoded credential, treat it as compromised regardless of whether there is evidence of exploitation. Rotate the credential, remove it from the codebase, move future secrets to a secrets management service (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault), and add a SAST rule to prevent hardcoded credentials in future commits.

---

## Terminology Reference

**Abstract Syntax Tree (AST)** — A tree data structure representing the syntactic structure of source code; the primary intermediate representation used by AST-based SAST tools for pattern matching.

**Broken cryptography** — The use of cryptographic algorithms (MD5, SHA-1, DES, RC4) that are no longer computationally secure for their intended security purpose due to known attacks or insufficient key lengths.

**Code injection** — An attack class where user-supplied input is executed as code by the target application; encompasses eval-based attacks, OS command injection, SQL injection, and similar vulnerabilities.

**CodeQL** — A semantic code analysis engine by GitHub that compiles source code into a queryable relational database and detects vulnerabilities through declarative queries expressing dataflow paths.

**CWE (Common Weakness Enumeration)** — A hierarchical catalog of software security weakness types maintained by MITRE; SAST findings are typically tagged with CWE identifiers to standardize vulnerability classification across tools.

**DAST (Dynamic Application Security Testing)** — Testing that exercises a running application with test inputs to detect vulnerabilities visible at runtime, complementary to SAST.

**Dataflow analysis** — Static analysis that tracks how values move through a program from sources (untrusted input) to sinks (security-sensitive operations), identifying paths that represent vulnerabilities.

**Deserialization vulnerability** — A class of vulnerabilities where loading serialized object data from an untrusted source executes attacker-controlled code during the deserialization process.

**False positive** — A SAST finding that identifies code as vulnerable when it is not; high false-positive rates cause developers to distrust or suppress the tool.

**False negative** — A genuine vulnerability that the SAST tool fails to detect; the "missed" case. High false-negative rates provide false security confidence.

**Fuzzing** — A dynamic testing technique that sends large volumes of random or mutated inputs to a program to trigger crashes, assertion failures, or unexpected behavior.

**Hardcoded credential** — A password, API key, or cryptographic secret embedded directly in source code, making it accessible to anyone with access to the repository.

**IaC scanning** — Running SAST-like tools against Infrastructure as Code files (Terraform, Kubernetes manifests) to detect security misconfigurations before deployment.

**Insecure deserialization** — OWASP Top 10 A08; vulnerabilities arising from deserializing objects from untrusted sources without validation; `pickle.loads()` from user input is the canonical Python example.

**LLM (Large Language Model)** — A machine learning model trained on large text corpora; in SAST, used to reason about code semantics, generate remediation suggestions, and triage findings.

**OWASP Top 10** — A regularly updated list of the ten most critical web application security risk categories, published by the Open Web Application Security Project; the primary taxonomy for SAST rule coverage.

**OS command injection** — A vulnerability where user input is incorporated into a shell command string and executed, allowing the attacker to append additional commands using shell metacharacters.

**Precision** — In SAST: the fraction of reported findings that are genuine vulnerabilities (true positives / (true positives + false positives)).

**Recall** — In SAST: the fraction of all genuine vulnerabilities in the codebase that the tool detects (true positives / (true positives + false negatives)).

**Sanitization** — The process of transforming or validating untrusted input to make it safe for use in a security-sensitive context; parameterized queries, HTML escaping, and allowlist validation are examples.

**SAST (Static Application Security Testing)** — Analysis of source code without execution to detect security vulnerabilities through pattern matching, AST analysis, and dataflow tracing.

**Semgrep** — An open-source SAST tool that matches patterns against Abstract Syntax Trees using a YAML-based rule language; widely used in CI/CD pipelines.

**Sink** — In dataflow analysis, a function or operation that is security-sensitive and potentially dangerous if it receives untrusted input (e.g., database query execution, shell invocation, file write).

**Source** — In dataflow analysis, a point where untrusted external input enters the program (e.g., HTTP request parameters, form fields, file reads from external sources).

**SQL injection** — A vulnerability where user-controlled input is concatenated into SQL query strings, allowing attackers to alter query logic or extract unauthorized data.

**Taint analysis** — A form of dataflow analysis that marks inputs from untrusted sources as "tainted" and tracks the propagation of taint through the program, flagging any tainted value that reaches a dangerous sink.

---

## AP Exam Focus

**Conceptual questions:**
- What is static analysis and how does it differ from dynamic analysis and fuzzing?
- What is taint analysis and how does it improve on simple substring matching?
- Why is MD5 considered a broken cryptographic hash function?
- What makes `pickle.loads()` from user input a critical vulnerability?
- How does Copilot Autofix use AI to accelerate the remediation of detected vulnerabilities?

**Application questions:**
- Given a Python code snippet containing `os.system("ping " + user_input)`, identify the vulnerability category, explain the attack mechanism, and describe the correct remediation.
- Given a code snippet using `hashlib.md5(password).hexdigest()` for password storage, identify the cryptographic failure and recommend the correct alternative.
- Explain why `subprocess.run(cmd, shell=True)` with a user-controlled `cmd` variable has the same risk as `os.system(cmd)`.

**Analysis questions:**
- Compare the precision-recall characteristics of rule-based SAST tools versus LLM-based vulnerability detection. When is each approach preferable?
- Evaluate why hardcoded credentials in source code represent a systemic risk beyond the immediate credential exposure.
- Assess why SAST alone is insufficient for a complete application security program.

**Key facts to memorize:**
- SAST analyzes code without executing it; DAST tests running applications.
- Taint analysis traces data from untrusted sources to dangerous sinks.
- CodeQL uses a queryable relational database of code facts; Semgrep uses AST pattern matching.
- MD5 and SHA-1 are broken for security use; SHA-256 or bcrypt/Argon2 should replace them.
- `subprocess` with `shell=True` is as dangerous as `os.system()` when user input is involved.
- `pickle.loads()` from an untrusted source is a remote code execution vulnerability.

---

## Further Study

**MIT OpenCourseWare**
- 6.858 Computer Systems Security — lectures on software security, memory safety, injection vulnerabilities, and static analysis. Available at ocw.mit.edu.
- 6.829 Computer Networks — relevant background on network-layer threats that complement code-level vulnerabilities.

**GeeksforGeeks**
- "Python Security Anti-Patterns" — covers eval, pickle, os.system, and hardcoded credentials with code examples.
- "OWASP Top 10 Vulnerabilities" — overview of all ten categories with explanations and mitigations.
- "Static vs Dynamic Analysis" — comparison of testing approaches.
- "SQL Injection in Python" — mechanics of the attack and parameterized query remediation.

**Cybrary**
- "Secure Coding Practices" — developer-focused course covering injection prevention, cryptography, and secret management.
- "Application Security Fundamentals" — OWASP-aligned introduction to web application vulnerability categories.

**LetsDefend**
- "Malicious Document Analysis" — introduces pattern-based analysis applicable to code scanning.
- "SOC Analyst" learning path — includes case studies where vulnerable code enables network-level attacks.

**Official Tool Documentation**
- CodeQL documentation — codeql.github.com — includes query writing tutorials and query packs.
- Semgrep documentation — semgrep.dev/docs — rule writing guide and community registry.
- Snyk Learn — learn.snyk.io — free interactive lessons on specific vulnerability types with code examples.
- OWASP Testing Guide — owasp.org/www-project-web-security-testing-guide — comprehensive methodology for application security testing.
