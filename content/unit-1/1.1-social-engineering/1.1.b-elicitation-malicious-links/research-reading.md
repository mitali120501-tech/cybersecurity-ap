# Research Reading — 1.1.b: Elicitation; Malicious Links and Files

> **Unit 1 · 1.1 Understanding Social Engineering**
> **AP Learning Objectives:** 1.1.A, 1.1.C
> **Depth level:** Reference / Extended Study
> **Recommended use:** Read after completing atom.md and sim.html; consult before AP exam review.

---

## AP Learning Objectives Addressed

**LO 1.1.A** — Describe social engineering and explain why it is effective against human targets.

**LO 1.1.C** — Identify the technical indicators of malicious links and files used to deliver social engineering payloads.

LO 1.1.C distinguishes this atom from 1.1.a by introducing a technical analysis dimension. The AP framework expects students to analyze a URL or filename and state specific structural reasons why it is suspicious — not merely assert that it "looks wrong." This document provides the technical vocabulary and reasoning process required to meet that standard.

---

## 1. Elicitation: The Conversational Extraction Technique

### 1.1 Definition and Origins

Elicitation is the covert extraction of information from a person through conversation, without the target's awareness that they are being interrogated. It differs from direct questioning in that direct questions put the target on guard — they know they are being asked for something. Elicitation bypasses that guard by structuring the conversation so that the target volunteers information as a natural conversational act.

Elicitation is a well-documented technique in intelligence tradecraft. The Federal Bureau of Investigation's "Elicitation Techniques" guidance document classifies elicitation as a core tactic used by foreign intelligence services against U.S. government personnel and defense contractors. The FBI identifies it as particularly dangerous because targets typically report no sense of having been interrogated after an elicitation interaction — they recall a pleasant or routine conversation. This makes elicitation difficult to detect in after-the-fact incident analysis.

In information security, elicitation moved from the intelligence community into broader attacker practice through the social engineering methodology documented by practitioners including Kevin Mitnick, who described in detail how telephone conversations with employees — conducted without any technical attack — could yield VPN configurations, server naming conventions, organizational charts, and active project names.

### 1.2 Why Elicitation Succeeds

Elicitation exploits several social norms that are adaptive in legitimate contexts but exploitable in adversarial ones:

**The norm of reciprocity.** When someone shares information (even false or trivial information) with us, we experience social pressure to share equivalent information in return. The attacker discloses something about themselves — their stated role, a complaint, a mutual contact — and the target's implicit obligation of reciprocity leads them to respond in kind.

**The impulse to correct errors.** Humans experience mild discomfort when they hear a factual error stated with confidence. The near-universal response is to correct it. An attacker who states something slightly incorrect about a target organization's architecture, personnel, or procedures will frequently receive a correction that is more useful than any answer they could have obtained by asking directly.

**The desire to appear helpful and competent.** Flattery directed at the target's expertise — "You clearly know this system better than most people here" — activates the desire to demonstrate that expertise. A target who is flattered into the role of knowledgeable helper will often explain processes and systems at length, providing architecture details, exception procedures, and configuration information that serves the attacker's mapping goals.

**The assumption of legitimate context.** When a caller identifies themselves as a new IT contractor, a vendor representative, or a colleague from another office, targets extend the same assumption of good faith they extend to colleagues. The social norm of professional trust is exploited. The attacker's investment is a plausible cover identity; the payoff is information that would otherwise require technical exploitation to obtain.

### 1.3 Elicitation Gambits: A Technical Taxonomy

Intelligence and security practitioners have catalogued specific conversational moves that reliably elicit information. Students should recognize these as they may appear in AP exam scenarios.

**Appeal to ego / flattery.** "I have to say, the documentation I found suggests whoever designed your authentication workflow really knew what they were doing. Could you walk me through how it handles token expiration?" The target is positioned as an expert and invited to demonstrate expertise.

**Deliberate false statement.** "I believe the primary database is on the 10.0.5.x subnet — that was from the diagram I saw last month." The target corrects the error: "No, that was moved to 10.0.12.x after the Q3 migration." The attacker now has accurate network topology information they could not have obtained directly.

**Mutual disclosure (quid pro quo).** The attacker shares something that sounds credible and personal — a detail about their own professional background, a complaint about a shared vendor — establishing reciprocal disclosure as the conversational norm. Having established that norm, the attacker asks for information.

**Third-party reference.** "I was speaking with your IT manager Davis about this, and he suggested I check with your team for the configuration details." The invocation of a known name — which the attacker may have obtained from LinkedIn — shifts the target's calculus. The action is framed as already endorsed by a colleague.

**Feigned ignorance / naive questioning.** "I'm still learning the ropes here. Can you explain how the system handles password resets? I want to make sure I'm following the right procedure." Presenting as less knowledgeable than the target invites explanation.

**Bracketing.** The attacker establishes a range: "I assume the backup cadence is somewhere between daily and weekly?" The target corrects to the specific value: "We do it every four hours, actually." Any answer fills in a data point the attacker wanted.

### 1.4 What Elicitation Extracts

In practice, elicitation against organizational targets aims to gather:
- Network topology and IP ranges
- Server naming conventions and directory structure
- Active usernames and organizational hierarchy
- Physical access procedures and security checkpoints
- Active projects, contracts, or partnerships
- Password policy rules (which inform brute-force or password-spray attacks)
- VPN or remote access procedures
- Vendor relationships (which inform supply-chain pretexting)

Each piece appears harmless in isolation. Across several conversations with different employees, an attacker can construct a complete operational picture of a target organization without triggering any technical detection system.

### 1.5 Defense Against Elicitation

**Need-to-know verification.** Before answering any question about systems, processes, or organizational structure, the target should ask: does this person have a verified, legitimate need for this information, and have I independently verified who they are? Verification must happen through an official channel, not through information the caller provides.

**Information classification and handling training.** Organizations should explicitly train employees on which categories of information require verification before disclosure. Server topology, authentication procedures, and personnel rosters fall into this category even if they feel like mundane operational details.

**Reporting suspicious inquiries.** Employees who receive calls or messages they believe may be elicitation attempts should report them to the security team. Even unsuccessful elicitation attempts provide intelligence about what an attacker is mapping.

**Awareness of conversation norms.** Employees trained to recognize elicitation gambits — particularly deliberate false statements and flattery-based appeals — can interrupt the conversational script that elicitation depends on.

---

## 2. Malicious Links: Technical Structure and Detection

### 2.1 The Fundamental Principle of URL Deception

A malicious link is a URL engineered so that what the recipient perceives and what the URL actually addresses diverge. The attacker controls both the perception (the visible text, the surrounding context, the implied trustworthiness) and the actual destination. The victim's decision to click is based on the perception, not the reality.

Understanding URL deception requires understanding URL structure. A complete URL has the following anatomy:

```
scheme://subdomain.rootdomain.TLD/path?query#fragment
```

For example:
```
https://login.bankofamerica.com/secure/auth?token=abc123
```

Breaking this down:
- `https` — the scheme (protocol)
- `login` — a subdomain of bankofamerica.com
- `bankofamerica` — the registered domain name
- `.com` — the top-level domain (TLD)
- `/secure/auth` — the path
- `?token=abc123` — the query string

**The critical rule for reading URLs:** authority flows from right to left within the domain section. The root domain and TLD, taken together (everything before the first `/`), determine who controls the server. Subdomains are controlled by whoever owns the root domain. This rule allows correct analysis of all URL deception techniques.

### 2.2 Typosquatting (Domain Misspelling Attacks)

**Mechanism.** Typosquatting involves registering a domain name that is visually or typographically similar to a legitimate domain, with the intent that users will navigate to the typosquatted domain by mistyping the legitimate domain or by failing to inspect the URL carefully.

**Categories of typosquatting:**

- **Transposition errors:** Characters swapped in common sequences. `microsofot.com`, `amazno.com`. These exploit the known pattern of keystroke transposition errors.
- **Adjacent key substitutions:** Characters replaced with adjacent keys on the keyboard. `goohle.com` (l adjacent to k), `facebok.com` (missing a key).
- **Missing characters:** `microsft.com`, `paypa.com`.
- **Added characters:** `microssoft.com`, `gooogle.com`.
- **Character substitution (visual similarity):** Replacing one ASCII character with a visually similar one — the numeral `1` for lowercase `l`, the numeral `0` for the letter `O`. `paypa1.com` instead of `paypal.com`.
- **Different TLD:** `microsoft.net`, `apple.org` — legitimate domain with a different TLD, registered by a third party.
- **Combosquatting:** Adding a word to the legitimate domain. `microsoft-support.com`, `paypal-secure.com`. The legitimate brand appears in the domain but is not the root domain.

**Detection.** Read the full URL from the domain's root, left to right, and compare character by character to the known legitimate domain. Do not rely on visual scanning at normal reading speed — visual scanning is what typosquatting is designed to defeat.

**Historical scale.** Research has found that for major brands, hundreds to thousands of typosquatted domains exist at any given time. A 2019 study of typosquatting pop-up scams found tens of thousands of distinct typosquatting URLs in a two-month measurement window.

### 2.3 Homograph Attacks (IDN Homoglyph Attacks)

**Mechanism.** Internationalized Domain Names (IDN) allow domain names containing non-ASCII characters from scripts including Cyrillic, Greek, Arabic, and others. An IDN homograph attack registers a domain that contains characters from a non-Latin script that are visually indistinguishable from Latin characters in common rendering environments.

**Technical basis.** Unicode contains many characters that are visually identical to Latin letters but encoded differently. The Cyrillic lowercase letter а (Unicode U+0430) is visually identical to the Latin lowercase letter a (U+0061) in most typefaces. A domain containing the Cyrillic а instead of the Latin a is technically a different domain — it resolves to a different IP address — but renders identically in a browser's address bar.

**Example.** The registered domain `apple.com` using Cyrillic а renders as `apple.com` in browsers that do not apply punycode rendering for Cyrillic characters in `.com` domains. The actual domain, in punycode form, would be `xn--pple-43d.com` — unambiguously not apple.com — but the rendered form may appear identical.

**Defenses.** Modern browsers apply punycode display rules that show the ASCII-compatible encoding for domains mixing scripts (e.g., `xn--pple-43d.com` instead of the rendered Cyrillic form), which partially mitigates IDN homograph attacks. However, browser behavior varies, and the defense depends on the user recognizing punycode as anomalous.

**Distinction from typosquatting.** Typosquatting depends on the user mistyping or misreading. IDN homograph attacks work even when the user reads the URL carefully, because the characters they see are genuinely visually identical to the legitimate characters. This makes homograph attacks more dangerous from a detection standpoint.

### 2.4 Subdomain Manipulation

**Mechanism.** Because subdomains are defined by whoever controls the root domain, an attacker can register `evil.net` and create the subdomain `bankofamerica.com.evil.net`. A victim reading this URL from left to right (the wrong direction) sees `bankofamerica.com` and may not notice that the actual root domain is `evil.net`.

**Application of the root-domain rule.** Reading from the right of the domain section: root domain is `evil`, TLD is `.net`. All subdomains to the left — including `bankofamerica.com` — are controlled by whoever registered `evil.net`. The legitimate institution has no relationship to this URL.

This technique is effective in email and social media contexts where URLs are displayed in truncated or styled form, and where the attacker can provide surrounding text that reinforces the apparent legitimacy of the trusted brand name.

### 2.5 IP-Literal URLs

**Mechanism.** An IP-literal URL routes directly to a numeric IP address: `http://185.212.44.73/login`. Legitimate consumer-facing services almost never send users to raw IP addresses in communications. The absence of a domain name serves two attacker purposes: it avoids domain reputation checks, and it prevents the victim from reading a domain name that would signal the site's illegitimacy.

**Detection.** Any unsolicited communication containing a numeric IP address instead of a hostname should be treated as suspicious. The structure `http://[digits].[digits].[digits].[digits]/path` is an immediate indicator.

### 2.6 URL Shorteners

**Mechanism.** URL shortening services (`bit.ly`, `tinyurl.com`, `t.co`, and others) replace a long URL with a short opaque token. The real destination is not visible without following the redirect. Attackers use URL shorteners in phishing because: the malicious destination is not visible to the recipient; the shortener itself may have a trustworthy reputation that passes gateway filters; and the short format appears less suspicious in SMS, social media, and email contexts where long URLs look unusual.

**Defense.** Services that preview the destination before redirecting (browser extensions, URL preview services) can resolve a short URL without navigating to it. In practice, treat any shortened URL in an unsolicited message as requiring verification. Legitimate security-sensitive communications from organizations — password resets, account alerts, financial confirmations — should use full, readable URLs.

### 2.7 Mismatched Anchor Text

**Mechanism.** In HTML email and web content, hyperlinks contain two components: the visible anchor text and the underlying `href` attribute. These can be entirely different. An email that displays "Click here to log in to Chase Bank" may have an `href` of `http://chase-secure.phishing-domain.xyz/`.

**Detection in email.** Hover over a link (on desktop) to reveal the actual destination URL in the browser's status bar or tooltip before clicking. Examine the revealed URL using the root-domain reading rule.

**Detection on mobile.** On touchscreen devices, hover is not available. Long-pressing a link typically reveals a preview of the destination URL in most mobile browsers and email clients. Always use long-press before following any link in an unsolicited message.

---

## 3. Malicious Files: Extensions, Execution, and Evasion

### 3.1 The Execution Chain

Understanding which files are dangerous requires understanding how an operating system decides whether a file can execute code. On Windows, the operating system uses the file extension (the characters after the final period in a filename) to determine how to handle the file. Some extensions indicate binary executables that the OS will run directly; others indicate scripts that an interpreter will process; others indicate documents that an application will open. The attacker's goal is to deliver a file that the OS or an application will execute on behalf of the attacker.

### 3.2 Directly Executable Formats

**`.exe` (Portable Executable).** The primary Windows executable format. Any `.exe` file is a compiled binary program that runs with the permissions of the user who opens it. Receiving an unsolicited `.exe` via email or download is the clearest possible indicator of a malicious payload.

**`.scr` (Screen Saver).** On Windows, `.scr` files are treated as executables by the OS — they are functionally identical to `.exe` files in terms of what they can do. The extension is chosen by attackers because users associate it with the benign concept of a screensaver and may be less suspicious than they would be of a `.exe`.

**`.bat` and `.cmd` (Batch Scripts).** Windows command-line scripts. Opening a `.bat` file executes the commands it contains in a command interpreter. Batch scripts can delete files, modify the registry, download additional payloads, and perform any action available through the Windows command line.

**`.ps1` (PowerShell Script).** PowerShell is Windows' modern scripting environment with extensive system access. `.ps1` scripts can perform administrative operations, access the network, manipulate processes, and interact with Windows APIs. PowerShell is increasingly preferred by attackers because it is a built-in tool (not a third-party executable that security tools might flag), can be obfuscated heavily, and can run entirely in memory without writing files to disk.

**`.vbs` (VBScript).** Windows Script Host scripts. Historically common in malware; can perform most actions available via the Windows Scripting Host.

**`.js` (JScript / JavaScript).** On Windows, `.js` files can be executed directly by the Windows Script Host (not a browser), where they have access to file system, registry, and network resources.

**`.jar` (Java Archive).** Requires a Java Runtime Environment (JRE) to execute. When Java is installed, double-clicking a `.jar` file launches the JRE and executes the contained code. JARs are common in cross-platform malware targeting environments with Java installed.

### 3.3 Document Files with Macro Capabilities

**`.docm`, `.xlsm`, `.pptm` (Macro-enabled Office formats).** The `m` suffix in Office 2007+ formats indicates the file contains macros — scripts written in Visual Basic for Applications (VBA) that can execute system commands. Modern Microsoft Office versions disable macros by default for files received from the internet. Attackers overcome this through social engineering: the malicious document contains a message instructing the target to "enable content" or "enable editing" to view the document. This click bypasses the macro protection.

**The Protected View bypass attack.** Office's Protected View mode opens files from external sources in a read-only, sandboxed mode. Attackers design documents with misleading instructions — "This document requires you to exit Protected View to display correctly" — to persuade the target to click "Enable Editing," which exits the sandbox.

**Legacy formats (`.doc`, `.xls`, `.ppt`).** The older Office binary formats also support macros without the explicit `m` suffix indicator. Files in these legacy formats from untrusted sources should be treated with the same caution as `.docm`.

### 3.4 Archive Wrappers

**`.zip`, `.rar`, `.7z`, `.tar.gz` (Compressed Archives).** Archive files do not execute on their own, but they serve two attacker purposes: email gateway filters that block known dangerous extensions will pass an archive containing an executable inside it, and the extraction process (which requires the user to actively open the archive and then open a file inside it) adds a step that makes the delivery seem less suspicious.

A common payload pattern is an archive containing an executable with an innocuous name: `invoice_Q4_2025.zip` contains `invoice_Q4_2025.pdf.exe`.

**ISO and IMG files.** Disk image files (`.iso`, `.img`) can be mounted as virtual drives on modern Windows systems. Attackers deliver executables inside ISO images because ISO files bypass the Mark of the Web (MOTW) — the flag Windows applies to files downloaded from the internet that triggers Protected View and security warnings. Files extracted from an ISO may not carry the MOTW flag, so they execute without the warnings that a directly downloaded `.exe` would trigger. This technique became common in malware distribution after 2021 when Microsoft changed macro behavior.

### 3.5 Double Extension Exploitation

**Mechanism.** A filename like `document.pdf.exe` has two extensions. Windows, by default, hides "known" file extensions in File Explorer — so this file, with the extension `.exe` hidden, appears as `document.pdf` with the PDF icon. The user double-clicks what they believe is a document and executes an arbitrary binary.

**Detection.** Configure Windows to display all file extensions (File Explorer > View > File name extensions). With extensions visible, `document.pdf.exe` is unambiguous.

**Variant: right-to-left override (RTLO) attack.** Unicode contains a right-to-left override character (U+202E) that reverses the display direction of subsequent characters. A filename containing this character can be constructed to display as, for example, `fdp.invoice` while the actual filename is `invoice[RTLO]fdp.exe`. The `.exe` extension appears as a `.pdf` when the RTLO character is present. This attack works regardless of the file-extension display setting because the extension is genuinely `.exe` — it is the display of the characters before the extension that is manipulated.

---

## 4. Defense Playbook

### 4.1 For Malicious Links

**Read URLs methodically using the root-domain rule.** Before clicking any link in an unsolicited communication, identify the root domain (the registered second-level domain plus TLD, immediately to the left of the first `/`). Verify this root domain matches the legitimate organization. Everything else — subdomains, paths, query strings — is subordinate to the root domain identity.

**Hover before clicking on desktop systems.** Hovering over a hyperlink reveals the `href` destination in the browser or email client's status bar. If the displayed text and the `href` destination differ, the link is a mismatch attack.

**Long-press before following links on mobile.** Mobile email clients and browsers offer URL preview on long-press. Use it before following any link in a message that asks for any action.

**Do not follow shortened URLs in unsolicited messages.** If a legitimate organization sends a shortened URL, navigate to their website directly rather than following the shortened link. URL preview extensions can expand short URLs without navigating to the destination.

**Verify through an independent channel.** If a message claims to be from your bank, package carrier, or employer and contains a link, navigate directly to the organization's official website by typing the URL yourself — do not use the link provided.

### 4.2 For Malicious Files

**Never open unsolicited attachments without out-of-band sender verification.** A file that arrives without prior expectation — regardless of whether the sending address looks legitimate — should not be opened until the sender is confirmed through an independent channel (phone call to a known number, in-person confirmation).

**Treat "enable macros" or "enable content" instructions as a red flag.** Legitimate documents do not require users to disable security features to display correctly. Any document that requests macro enablement should be treated as malicious until proven otherwise.

**Configure the operating system to display all file extensions.** This defeats double-extension attacks. On Windows: File Explorer > View tab > check "File name extensions."

**Check file extensions before opening downloaded files.** An expected PDF should have the extension `.pdf`. If a downloaded file's extension is `.exe`, `.scr`, `.ps1`, `.bat`, or any other executable type, do not open it regardless of the icon displayed.

**Apply least privilege.** Operating as a standard user (not an administrator) limits the damage a malicious file can cause if executed. Many payload types require administrative access to achieve persistence; executing them under a standard account may prevent their most damaging effects.

---

## 5. Real-World Incidents

### 5.1 Operation Aurora (2009-2010)

Operation Aurora was a series of cyberattacks originating from China, disclosed publicly in January 2010, targeting Google, Adobe, Juniper Networks, Rackspace, and approximately 20 other large organizations. The initial access vector in several cases was a spear-phishing email containing a malicious link that exploited an Internet Explorer zero-day vulnerability (CVE-2010-0249). Targets received emails crafted to their roles and interests, directing them to a malicious URL. When the link was followed in Internet Explorer, the zero-day executed and installed a Remote Access Trojan (RAT). The elicitation dimension of Aurora was substantial: attackers had conducted extensive reconnaissance of individual targets using social media and professional networking sites to craft convincing spear-phishing pretexts.

**Lessons for this atom:** The attack combined elicitation (reconnaissance for targeting), malicious link delivery (a URL exploiting a browser vulnerability), and a payload that appeared legitimate until execution. No single detection measure was sufficient; detection required inspecting both the social engineering pretext and the technical URL.

### 5.2 RSA SecurID Breach (2011)

Described more fully in the 1.1.a research reading, the RSA breach's initial access was via a malicious Excel file (`.xls` format with embedded Flash exploit) attached to a spear-phishing email. The file exploited CVE-2011-0609, an Adobe Flash vulnerability. The social engineering component — a convincing subject line, a file format employees expect to open, and targeted delivery to the right recipients — delivered the payload to inside the network perimeter, where technical defenses were insufficient to contain the damage.

**Lessons for this atom:** An Office document in legacy format (`.xls` rather than the macro-flagging `.xlsm`) evaded detection partially because the format did not carry the explicit macro-enabled marker. The delivered payload exploited an embedded object (Flash) rather than a native macro, illustrating that dangerous Office files can exploit embedded content as well as macros.

### 5.3 Target Corporation Point-of-Sale Breach (2013)

The 2013 Target breach compromised approximately 40 million payment card records. The initial access vector was a credential-harvesting attack against Fazio Mechanical, a heating and ventilation contractor that held remote network access to Target's facilities management systems. The attack on Fazio was a phishing email delivering the Citadel malware. The malicious file was delivered through a phishing campaign targeting Fazio employees.

**Lessons for this atom:** This incident illustrates third-party supply chain risk mediated through social engineering. The eventual target (Target Corporation's POS network) was not attacked directly; an intermediate target (a vendor with network access) was attacked via malicious file delivery. Elicitation reconnaissance would have identified Fazio as a target with privileged access.

### 5.4 Ukrainian Power Grid Attacks (2015, 2016)

In December 2015, attackers compromised three Ukrainian regional power distribution companies, causing power outages affecting approximately 230,000 customers. The initial access vector was spear-phishing emails with malicious Microsoft Word attachments containing macro-based droppers. The macros, when enabled by a target who followed the social engineering instruction to "enable content," downloaded and executed BlackEnergy malware. The 2016 attack used a similar initial access approach with a different malware family (Industroyer/Crashoverride). Both attacks are attributed to Sandworm, a Russian state-sponsored threat actor.

**Lessons for this atom:** The macro-based delivery technique — documents instructing users to enable macros — was the direct application of the social engineering principle that any instruction to disable a security feature is itself a red flag. Users who had been trained on this specific indicator could have identified the delivery mechanism even without recognizing the malware payload.

---

## 6. AP Exam Focus

LO 1.1.C requires students to analyze technical artifacts — URLs and filenames — and identify specific indicators of malicious intent. The expected depth is:

**For URLs:** Name the specific category of attack (typosquatting, subdomain manipulation, mismatched anchor, IP-literal, URL shortener, homograph) and explain the mechanism. "The URL is suspicious" is insufficient. A full answer states: "The root domain is `evil.net`, not `bankofamerica.com`. The string `bankofamerica.com` appears as a subdomain, controlled by the owner of `evil.net`. This is a subdomain manipulation attack."

**For filenames:** Identify the extension and its executable category. "The file `invoice.pdf.exe` uses a double extension. Windows hides known extensions by default, so the `.exe` extension is hidden and the file displays as `invoice.pdf`. Opening it executes arbitrary code."

**Common exam formats:**
- A URL is presented; identify the attack type and explain why the URL is deceptive.
- A screenshot of an email is described; identify both the social engineering tactic (1.1.a) and the technical indicator (1.1.b) present.
- A list of filenames is given; identify which ones are dangerous and explain why.
- An elicitation conversation is described; identify the specific gambit being used.

---

## 7. Terminology Reference

**Elicitation** — covert extraction of information through conversation, structured so the target volunteers information without perceiving that they are being interrogated.

**Pretexting** — the construction of a false identity and narrative used to establish trust and context for elicitation or other social engineering techniques.

**Need-to-know principle** — the security discipline of sharing information only with parties who have a verified, legitimate operational need for it.

**URL (Uniform Resource Locator)** — the full address of a resource on a network, comprising scheme, hostname (subdomain, root domain, TLD), path, and optional query string and fragment.

**Root domain** — the registered second-level domain and TLD (e.g., `bankofamerica.com`), which identifies who controls the server; the authoritative identifier in URL analysis.

**Subdomain** — a component of a hostname to the left of the root domain, controlled by whoever owns the root domain; subdomains do not confer authority to third-party organizations whose names may appear in them.

**Typosquatting** — the registration of a domain name visually or typographically similar to a legitimate domain to deceive users into navigating to an attacker-controlled site.

**Combosquatting** — a variant of typosquatting in which the legitimate brand name appears alongside an added word in the domain (e.g., `paypal-secure.com`), presenting the legitimate name as part of the domain rather than the root.

**IDN homograph attack** — an attack using Unicode characters from non-Latin scripts that are visually indistinguishable from Latin characters to register domains that appear identical to legitimate domains.

**Punycode** — the ASCII-compatible encoding format for IDN domains (prefixed `xn--`) that browsers display when a domain mixes scripts, partially mitigating homograph attacks.

**IP-literal URL** — a URL in which the hostname field contains a raw numeric IP address rather than a domain name; a strong indicator of deception in unsolicited communications.

**URL shortener** — a service that maps a long URL to a short opaque token, hiding the destination; used by attackers to obscure malicious destinations and evade gateway URL reputation filters.

**Anchor text mismatch** — a hyperlink in which the visible anchor text differs from the actual `href` destination URL; a fundamental phishing link technique.

**Mark of the Web (MOTW)** — a metadata flag applied by Windows to files downloaded from the internet or external locations, triggering security warnings when the file is opened; certain container formats (ISO) can bypass MOTW propagation.

**Portable Executable (PE)** — the Windows binary executable format; files with `.exe`, `.dll`, `.scr`, and related extensions in this format.

**Double extension** — a filename with two extensions (e.g., `document.pdf.exe`) exploiting Windows' default hiding of known file extensions to disguise the executable nature of the file.

**Right-to-left override (RTLO)** — a Unicode character (U+202E) that reverses the display direction of subsequent characters, allowing a filename's extension to be visually reversed while the actual extension remains dangerous.

**Macro (VBA macro)** — a script written in Visual Basic for Applications embedded in an Office document; macro-based malware requires the target to enable macros and can execute arbitrary system commands through the Office process.

**Protected View** — a Microsoft Office security mode that opens externally sourced files in a read-only, sandboxed state, preventing macro execution and other active content; disabled when a user clicks "Enable Editing."

**Payload** — the component of a malware delivery that performs the attacker's intended malicious action, as distinguished from the delivery mechanism (the link or file that carries it).

**PowerShell** — Windows' primary modern scripting environment; a built-in, trusted tool with extensive system access, making `.ps1` scripts attractive for attackers seeking to avoid third-party executable detection.

**Living off the land (LotL)** — an attack technique in which the attacker uses tools and capabilities built into the operating system (PowerShell, WMI, certutil, etc.) rather than third-party malware, reducing detectability.

**CVE (Common Vulnerabilities and Exposures)** — the standardized identifier system for publicly known software vulnerabilities; relevant to understanding documented exploitation of file-format vulnerabilities in incidents referenced in this document.

**RTLO attack** — see Right-to-left override.

---

## 8. Further Study

- **MIT OCW — Human Factors in Information Security and Network Security** — available at `vendor/web/mit-ocw/`; covers both the behavioral dimension of elicitation and the technical dimension of network-layer attack delivery.
- **GeeksforGeeks — Social Engineering and Malicious URLs Overview** — introductory taxonomy; referenced in this atom's development.
- **Cybrary / Try Cyber Phishing Awareness Challenges** — rebuilt locally as `sim.html`; interactive URL and attachment analysis exercises.
- **labex-labs/cybersecurity-free-tutorials** — at `vendor/repos/labex-cybersecurity-free-tutorials`; hands-on labs covering URL analysis and file extension identification.
- **FBI — Elicitation Techniques** — public guidance document from the FBI's Counterintelligence Division; describes elicitation gambits from an intelligence tradecraft perspective directly applicable to social engineering defense.
- **APWG (Anti-Phishing Working Group) eCrime Research Summit proceedings** — primary research venue for academic and practitioner work on URL-based phishing detection.
- **MITRE ATT&CK Framework, Tactic TA0001 (Initial Access) and Technique T1566 (Phishing)** — the ATT&CK framework documents malicious link and file delivery sub-techniques with real-world actor associations; available at attack.mitre.org.
- **Mitnick, K. and Simon, W. (2002). "The Art of Deception."** Wiley. — chapters on telephone-based elicitation attacks remain the definitive practitioner description of elicitation tradecraft adapted for corporate targets.
