# Research Reading: AI Suggesting Detection Rules

> **Atom:** 1.5.c — AI Suggesting Detection Rules
> **AP Learning Objective:** 1.5.A — Explain how AI tools are used to strengthen cyber defenses.
> **Bullet:** AI suggesting detection rules
> **Depth level:** Extended reference (2000-4000 words)

---

## AP Learning Objectives

**LO 1.5.A** — Students will be able to explain how artificial intelligence tools support cyber defense by automating the detection of security weaknesses across systems, configurations, and code. For this atom, the focus is on how AI accelerates the creation and refinement of detection rules — the machine-readable conditions that trigger alerts when log events match patterns associated with attacks.

Mastery requires understanding: (1) the architecture of detection rules and the languages used to write them (Sigma, YARA, Suricata); (2) how AI tools propose new rules from labeled log data using statistical and ML-based methods; (3) how detection rules map to the MITRE ATT&CK framework; (4) what makes a detection rule operationally useful versus noisy (the precision-recall tradeoff, threshold tuning, alert fatigue); (5) real-world platforms where AI-assisted detection engineering is deployed (SOC Prime, Microsoft Sentinel, Splunk, Elastic SIEM); and (6) the mandatory role of human review before any AI-generated rule is deployed.

---

## The Detection Engineering Problem

A modern Security Operations Center (SOC) receives between one million and one billion log events per day, depending on organizational scale. These events flow from firewalls, endpoint agents, identity providers, DNS resolvers, email gateways, cloud service API logs, web proxies, and container orchestration platforms. Each individual event is a fact about system state: a user authenticated, a process executed, a network connection was established, a file was written. Most events are benign. A small fraction — often far less than one percent — represent attacker activity.

The task of detection engineering is to write machine-readable rules that distinguish the attacker's actions from the overwhelming volume of normal activity, in real time, with enough precision to be actionable and enough recall to avoid missing real threats. This is fundamentally a signal-to-noise problem at enormous scale.

Historically, detection rules were written by senior SOC analysts who observed attack patterns, recognized them as not yet captured by existing rules, and manually crafted queries in their SIEM's native query language. This process was slow (hours to days per rule), required deep expertise, produced rules tied to a specific SIEM platform (Splunk SPL, Elastic EQL, Microsoft KQL, ArcSight regex), and did not scale with the evolving threat landscape. AI-assisted detection engineering accelerates all of these steps while retaining human judgment at the critical approval gate.

---

## The Anatomy of a Detection Rule

A detection rule has four components:

**Condition** — The log field values or patterns that must be present for the rule to match. Example: source IP address generating failed authentication events for a specific destination system.

**Threshold** — The count or rate at which the condition must occur within a time window to trigger an alert. Example: five or more failed logins from the same source IP within sixty seconds.

**Action** — What happens when the rule fires: emit an alert to the analyst queue, create an incident ticket, trigger an automated response (isolate endpoint, block IP), or annotate an existing case.

**Context metadata** — Descriptive fields attached to the rule for operational use: the rule name, severity level, MITRE ATT&CK technique and tactic tags, a description of what the rule detects, the data source required, and the author and creation date.

The coding problem in this atom implements the condition-and-threshold layer in pure Python: given a stream of log events, count failures per source per time window, and emit structured rule strings when a threshold is crossed. The rule string format — `ALERT brute_force src=<IP> count=<N> window=60s` — mirrors the structured output that production SIEMs produce when a detection rule fires.

---

## Detection Rule Languages and Formats

### Sigma

Sigma is a vendor-agnostic, open-source detection rule language created by Florian Roth and Thomas Patzke and first released in 2017. A Sigma rule is a YAML document that specifies the log source type, the detection condition as field-value patterns, optional filters to reduce false positives, and metadata including MITRE ATT&CK tags, severity level, and author.

The critical feature of Sigma is portability: a Sigma rule can be compiled by the `sigmac` tool or modern backends (pySigma, Uncoder.IO) into native query syntax for Splunk SPL, Elastic Query DSL, Microsoft Sentinel KQL, IBM QRadar AQL, CrowdStrike Falcon LQL, and dozens of other platforms. A detection engineer writes a rule once in Sigma and deploys it everywhere. This eliminates the maintenance burden of maintaining parallel rule sets for each SIEM platform in a multi-vendor environment.

Example Sigma rule structure (simplified):

```yaml
title: Failed Authentication Brute Force
status: production
description: Detects repeated failed authentication attempts from a single source
logsource:
    category: authentication
detection:
    selection:
        EventID: 4625
    condition: selection | count(SourceAddress) > 5
timeframe: 60s
falsepositives:
    - Legitimate lockout from user error
level: high
tags:
    - attack.credential_access
    - attack.t1110
```

The rule detects Windows Event ID 4625 (failed logon), counts occurrences by source address within a 60-second window, and fires at high severity when the count exceeds five. The ATT&CK tag `T1110` maps the rule to the "Brute Force" technique in the MITRE ATT&CK framework.

The Sigma community maintains an open-source repository of thousands of rules covering Windows Event Log, Linux auditd, cloud provider logs, network device logs, proxy logs, and endpoint detection telemetry. This shared knowledge base means that when a new attack technique is observed and rules are written for it, the entire community benefits immediately.

### YARA

YARA (Yet Another Recursive Acronym) is a pattern-matching language designed for identifying and classifying malware in files and memory. Where Sigma detects behavioral patterns in log streams, YARA detects structural patterns in binary artifacts: file headers, byte sequences, string literals, and their combinations.

A YARA rule consists of a set of string patterns (text, hex sequences, or regular expressions) and a boolean condition expressing when the combination of those patterns constitutes a match. YARA is used by malware analysts to write signatures for malware families, by endpoint detection tools to scan files and memory for known-malicious patterns, and by network security tools to inspect file transfers.

Example YARA rule structure (simplified):

```
rule Ransomware_FileExtensionChange {
    meta:
        description = "Detects ransomware file extension modification patterns"
        severity = "critical"
    strings:
        $ext1 = ".locky" nocase
        $ext2 = ".encrypted" nocase
        $ext3 = ".crypted" nocase
    condition:
        any of them
}
```

YARA and Sigma are complementary: Sigma detects what an attacker *did* (behavioral, log-based); YARA detects what they *left behind* (artifact-based, file/memory-based). A comprehensive detection program uses both.

### Suricata Rules

Suricata is an open-source network intrusion detection and prevention system (IDS/IPS). Suricata rules inspect network traffic at the packet level: they match on protocol fields, IP addresses and ranges, port numbers, payload content (strings and regex), and protocol-specific fields decoded by Suricata's application layer parsers.

A Suricata rule triggering on an HTTP request to a known-malicious domain would specify: alert the traffic class, match HTTP traffic from any source to any destination, check the HTTP Host header against a list of known-malicious domains, and emit an alert with a specific signature ID and severity. Suricata can also perform full packet capture when a rule fires, providing the incident responder with complete evidence.

Suricata rules form a network-layer complement to host-based and log-based detection: they catch traffic to known-bad infrastructure even if the endpoint agent is compromised or absent.

---

## How AI Generates Detection Rules

### Statistical Pattern Mining

The most basic AI-assisted rule generation uses statistical analysis of labeled log data. Given a set of log events labeled as "attack" and "normal" (from historical incidents, threat hunt exercises, or attack simulation), the system counts how often each detectable pattern co-occurs with the attack label. Patterns with high co-occurrence become rule candidates. The candidate rules are then evaluated for precision (how often does this pattern appear in normal traffic? — false positive rate) and recall (what fraction of the attack events does this pattern capture?). Rules that exceed precision and recall thresholds are surfaced to a human analyst for review.

### ML-Based Anomaly Detection for Rule Seeding

Unsupervised machine learning techniques — clustering, autoencoders, isolation forests — can identify clusters of events that are statistically anomalous without requiring labeled training data. When the ML system identifies a cluster of log events that deviates significantly from the established baseline, it surfaces this as a candidate rule: "events matching these field-value combinations occur 50 times more frequently during the anomalous period than in baseline." A human analyst reviews the candidate, confirms it represents a genuine threat pattern, and formalizes it as a Sigma rule.

This approach is valuable for novel attack patterns where no labeled training data exists: the ML system catches the anomaly; the human converts it into a reusable, explainable rule.

### LLM-Driven Rule Generation from Threat Intelligence

Large Language Models enable a new approach: given unstructured threat intelligence (a threat report, a blog post describing a new attack technique, a MITRE ATT&CK technique description), the LLM extracts the key indicators and behaviors, identifies the relevant log sources and field values, and generates a Sigma rule template. The analyst reviews and refines the template.

SOC Prime's Uncoder AI implements this workflow: it uses ML trained on over 20,000 manually annotated detections to predict MITRE ATT&CK tags for Sigma rules and can generate detection content from natural-language threat intelligence descriptions. SigmaGen, a research system described at MITRE ATT&CK APAC 2025, automates the full pipeline from ATT&CK technique description to Sigma rule, including correct condition syntax and false-positive filters.

**Important limitation:** LLM-generated Sigma rules have been found to frequently contain errors: incorrect MITRE ATT&CK technique mappings, logic errors in the condition syntax, inappropriate log source specifications, and excessively broad conditions that generate high false-positive rates. LLM generation is best understood as a first-draft tool that accelerates initial rule authoring, not a production-ready automation. Human review and testing are mandatory before deployment.

---

## MITRE ATT&CK Framework and Detection Coverage

The MITRE ATT&CK framework (Adversarial Tactics, Techniques, and Common Knowledge) is a globally accessible knowledge base of adversary behaviors, organized as a matrix of tactics (high-level objectives: Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, Command and Control, Exfiltration, Impact) and techniques (specific methods within each tactic, identified by T-numbers).

Detection engineers map their rules to ATT&CK techniques to understand coverage: which techniques in the matrix have detection rules, and which remain undetected. AI tools that generate rules from ATT&CK descriptions help fill coverage gaps: an organization can identify techniques with no detection coverage, query the tool to generate candidate rules for those techniques, and systematically improve their detection posture.

The brute-force detection rule in this atom maps to ATT&CK T1110 (Brute Force), under the Credential Access tactic. A complete detection program would also cover the techniques that typically follow successful credential access: T1078 (Valid Accounts), T1021 (Remote Services), T1036 (Masquerading), and others.

---

## Real-World Deployments

### SOC Prime Detection as Code Platform

SOC Prime operates a Detection as Code platform hosting thousands of Sigma-format detection rules contributed by security researchers and mapped to MITRE ATT&CK. The platform's Uncoder AI tool automatically predicts ATT&CK tags for new rules and translates Sigma rules into platform-specific query syntax for Splunk, Microsoft Sentinel, Elastic SIEM, CrowdStrike, and others. Organizations subscribe to streams of new rules that are relevant to their threat model (industry vertical, attack patterns observed in peer organizations, newly disclosed CVEs).

### Microsoft Sentinel (AI-Assisted Detection)

Microsoft Sentinel is a cloud-native SIEM and SOAR platform with built-in ML-based detection capabilities. Sentinel's Analytics Rules include scheduled rules (Sigma-like KQL queries), Near Real-Time rules (sub-minute evaluation), and Anomaly rules (ML-based behavioral baselines). Sentinel's "Anomalies" feature automatically generates behavioral baselines for users and entities and surfaces statistically significant deviations as anomaly alerts, which analysts can convert into Sentinel Analytics Rules for ongoing monitoring.

Sentinel also integrates with MITRE ATT&CK through the Threat Intelligence blade, which maps ingested threat indicators to ATT&CK techniques and suggests relevant detection rules from the Sentinel Content Hub.

### Splunk SIEM with Splunk ES

Splunk Enterprise Security (ES) uses correlation searches — SPL (Splunk Processing Language) queries run on a schedule — as its detection rule mechanism. Splunk's AI and ML Toolkit (MLTK) provides anomaly detection models that security teams use to baseline network traffic, authentication patterns, and process behavior. When the MLTK model identifies a statistical outlier, it triggers a Notable Event in Splunk ES, which an analyst reviews.

Splunk also maintains the Splunk Attack Range, an open-source tool for simulating attacks in a lab environment and collecting labeled log data. Security teams use Attack Range to generate training data for custom ML models and to test detection rules before deploying them to production.

### Elastic SIEM with EQL

Elastic SIEM uses Event Query Language (EQL) as its detection rule syntax. EQL is sequence-aware: a single rule can express multi-event patterns like "PowerShell executes, followed within 30 seconds by a network connection to an external IP." This sequence capability allows detection of multi-stage attack chains that would require multiple correlated rules in other SIEMs. Elastic's prebuilt detection rules library covers common attack patterns; AI tooling in Elastic SIEM (the "AI Assistant") helps analysts write custom rules in EQL from natural-language descriptions.

---

## Threshold Tuning and Alert Fatigue

Alert fatigue is one of the most serious operational problems in security operations. It occurs when detection rules generate so many alerts — mostly false positives — that analysts become desensitized, miss real threats buried in noise, and reduce their response rate to new alerts. A 2023 Enterprise Strategy Group survey found that SOC teams routinely ignored large fractions of their alert queues due to alert fatigue.

The threshold is the primary lever for controlling alert volume. For a brute-force rule: a threshold of 1 failure would alert on every mistyped password; a threshold of 100 would miss low-and-slow password spraying attacks. Industry practice for brute-force detection commonly uses 5-10 failures per source per minute. But the optimal threshold is environment-specific and must be tuned using historical data.

AI-assisted threshold tuning works by testing candidate thresholds against labeled historical logs: at threshold N, how many true positive alerts are generated? How many false positives? The tool plots precision-recall curves and recommends the threshold that achieves acceptable precision (typically 80-90% of alerts should be true positives) while maintaining acceptable recall. This empirical, data-driven approach replaces the educated guesses that operators historically made when writing rules.

Additionally, AI tools can detect when a rule is generating unusual alert volumes — a sudden spike in alerts from a rule that historically fires rarely may indicate either a genuine attack or a change in legitimate behavior that is causing false positives. Automated "noisy rule" detection routes these rules back to the analyst for re-evaluation.

---

## Defense Playbook

**Step 1 — Baseline your log sources and data quality.** Detection rules are only as good as the logs they query. Before building rules, verify that required log sources are ingested completely, with consistent timestamps and field names. Gaps in logging are blind spots.

**Step 2 — Assess current ATT&CK coverage.** Use a tool such as MITRE ATT&CK Navigator to map your existing detection rules to ATT&CK techniques. Identify tactics and techniques with no coverage — these are your detection blind spots.

**Step 3 — Prioritize rules by threat model.** Not all ATT&CK techniques are equally relevant to every organization. A healthcare provider should prioritize ransomware-related techniques (T1486 Data Encrypted for Impact, T1490 Inhibit System Recovery); a financial institution should prioritize credential theft and wire fraud patterns. Align rule development to the most likely threat actors and their observed techniques.

**Step 4 — Use AI to generate rule candidates for coverage gaps.** For each uncovered high-priority technique, use AI tooling (SOC Prime Uncoder AI, Elastic AI Assistant, Sentinel's rule suggestion features, SigmaGen) to generate candidate Sigma rules. Treat these as first drafts requiring expert review.

**Step 5 — Test rules in a staging environment.** Before deploying any rule to production, test it against synthetic attack data (from attack simulation tools such as Atomic Red Team or Caldera) to verify it fires on true positives, and against a sample of production logs to estimate the false-positive rate. Rules that generate too many false positives in staging will overwhelm the SOC in production.

**Step 6 — Deploy rules with monitoring.** Newly deployed rules should be monitored closely for the first two weeks. Track the alert rate, analyst disposition rate, and true-positive rate. Adjust thresholds and filters as needed.

**Step 7 — Implement detection-as-code practices.** Store rules in version control (Git). Use pull requests for rule changes, with peer review by at least one other detection engineer. Write automated tests that verify rules fire on known-attack samples and do not fire on known-benign samples. This brings software engineering discipline to detection engineering, reducing the risk of rule regressions.

---

## Terminology Reference

**Alert fatigue** — The desensitization of analysts caused by excessive volumes of low-quality alerts, resulting in delayed or missed responses to genuine threats.

**Anomaly detection** — A machine learning approach that models normal system behavior and flags statistically significant deviations, without requiring labeled attack data.

**ATT&CK Navigator** — A web-based visualization tool from MITRE that displays coverage and annotations on the ATT&CK framework matrix; used by SOC teams to map detection coverage.

**Brute-force attack** — An attack that systematically tries many credential combinations to gain unauthorized access; typically detectable by high volumes of failed authentication events from a single source.

**Correlation search** — In Splunk ES and similar SIEMs, a detection rule that aggregates and correlates events from multiple log sources to identify complex attack patterns.

**Detection as Code** — The practice of managing detection rules in version-controlled repositories with automated testing, peer review, and CI/CD-style deployment processes.

**Detection engineering** — The discipline of writing, testing, deploying, and maintaining security detection rules for a SOC environment.

**EQL (Event Query Language)** — A sequence-aware query language used by Elastic SIEM for expressing detection logic across ordered series of events.

**False negative** — A genuine attack event that is not detected by any rule; the "missed" case. High false-negative rates leave threats undetected.

**False positive** — An alert triggered by a benign event; the primary driver of alert fatigue.

**KQL (Kusto Query Language)** — The query language used by Microsoft Sentinel and Azure Monitor for detection rules and log analysis.

**MITRE ATT&CK** — A globally accessible, continuously updated knowledge base of adversary tactics, techniques, and procedures; the primary framework for structuring and communicating threat detection coverage.

**Precision** — The fraction of fired alerts that are true positives; a high-precision rule rarely generates false positives.

**Recall** — The fraction of genuine attacks that trigger a rule; a high-recall rule catches most attacks but may generate more false positives.

**Sigma** — A vendor-agnostic, YAML-based detection rule language that can be compiled into native SIEM query syntax; developed by Florian Roth and Thomas Patzke in 2017.

**SIEM (Security Information and Event Management)** — A platform that aggregates log events from multiple sources, applies detection rules, correlates events across sources, and surfaces alerts to security analysts.

**SigmaGen** — An LLM-driven research system that automates the generation of Sigma rules from MITRE ATT&CK technique descriptions and unstructured threat intelligence.

**SOC Prime** — A commercial detection-as-code platform offering a library of community-contributed Sigma rules, AI-assisted rule tagging, and multi-SIEM translation.

**SPL (Splunk Processing Language)** — The query language used by Splunk for detection rules, searches, and dashboards.

**Suricata** — An open-source network intrusion detection and prevention system that applies signature rules to network traffic at the packet level.

**Threshold** — In a detection rule, the minimum count of matching events within a defined time window required to trigger an alert; the primary control for balancing precision and recall.

**True positive** — An alert that correctly identifies genuine attacker activity.

**Uncoder AI** — SOC Prime's AI-powered tool for automating MITRE ATT&CK tagging of Sigma rules and generating detection content from threat intelligence.

**YARA** — A pattern-matching language for identifying malware in files and memory through string, hex, and regex-based signatures.

---

## AP Exam Focus

**Conceptual questions:**
- What is a detection rule and what are its three structural components (condition, threshold, action)?
- What is a SIEM and how does it use detection rules?
- What is alert fatigue and how does threshold tuning help address it?
- What is the Sigma rule language and why is its portability significant?
- How does AI assist detection engineers in generating new rules from log data?

**Application questions:**
- Given a log stream with multiple authentication failure events from different source IPs with different frequencies, identify which sources exceed a brute-force threshold and what the resulting alert strings would look like.
- Given a Sigma rule, identify the detection condition, the log source, the threshold, and the MITRE ATT&CK technique it maps to.
- Explain why a threshold of 1 failed login is operationally unacceptable for a brute-force detection rule.

**Analysis questions:**
- Compare the complementary roles of Sigma (behavioral, log-based) and YARA (artifact-based, file/memory) in a complete detection strategy.
- Evaluate the limitations of AI-generated Sigma rules and explain what human review must verify before deployment.
- Assess the tradeoff between a high-recall rule (catches more attacks, more false positives) and a high-precision rule (fewer false positives, misses some attacks) for a SOC with limited analyst capacity.

**Key facts to memorize:**
- Sigma rules are YAML-based, vendor-agnostic, and can be compiled to any major SIEM query language.
- YARA detects file/memory patterns; Sigma detects behavioral patterns in log streams.
- MITRE ATT&CK T1110 = Brute Force (Credential Access tactic).
- AI generates rule candidates; humans must approve before production deployment.
- Alert fatigue occurs when too many false-positive alerts desensitize analysts to genuine threats.
- Detection as Code applies software engineering discipline (version control, peer review, automated testing) to detection rule management.

---

## Further Study

**MIT OpenCourseWare**
- 6.858 Computer Systems Security — lectures on intrusion detection systems and anomaly detection. Available at ocw.mit.edu.
- 6.857 Computer and Network Security — covers network-level detection and defense-in-depth strategies.

**GeeksforGeeks**
- "SIEM — Security Information and Event Management" — overview of SIEM architecture, log aggregation, and correlation.
- "Intrusion Detection System (IDS)" — covers signature-based and anomaly-based detection mechanisms.
- "What is MITRE ATT&CK Framework?" — introduction to the tactic and technique taxonomy.

**Cybrary**
- "SOC Analyst Level 1" learning path — practical exercises in alert triage, log analysis, and detection rule interpretation.
- "Threat Intelligence" course — covers how threat intelligence feeds inform detection rule development.

**LetsDefend**
- "SOC Analyst" learning path — hands-on labs involving real SIEM alert queues, detection rule evaluation, and incident triage.
- "Cyber Threat Intelligence" module — bridges threat intelligence and detection engineering.

**Official Resources**
- MITRE ATT&CK Framework — attack.mitre.org — complete tactic and technique reference with detection notes and data sources.
- MITRE ATT&CK Navigator — mitre-attack.github.io/attack-navigator — visualization tool for mapping detection coverage.
- Sigma GitHub repository — github.com/SigmaHQ/sigma — community rule library with thousands of contributed rules.
- SOC Prime Uncoder.IO — uncoder.io — free online Sigma rule translator supporting multiple SIEM platforms.
- Atomic Red Team — github.com/redcanaryco/atomic-red-team — library of attack simulations for testing detection rules.
