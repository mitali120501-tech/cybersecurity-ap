# Research Reading — 1.3.c: Jamming and Denial-of-Service Attacks

> **Unit 1 · 1.3 The Dangers of Public Wi-Fi**
> **AP Learning Objective(s):** 1.3.B
> **Document type:** Extended reference reading — approximately 3,000 words
> **Prerequisite atom:** Read `atom.md` first for the core lesson.

---

## AP Learning Objectives

**LO 1.3.B:** Explain how specific wireless attacks — including evil twin, jamming, and war driving — exploit characteristics of the 802.11 standard to threaten users on public Wi-Fi networks.

Students who have mastered this objective as applied to jamming and denial-of-service can: (1) explain the physical mechanism by which radio-frequency jamming prevents 802.11 communication; (2) distinguish RF jamming from management-frame DoS attacks; (3) explain how CSMA/CA makes Wi-Fi clients particularly vulnerable to interference; (4) describe the detection approach for sustained jamming using signal-threshold analysis; and (5) identify applicable legal and regulatory frameworks governing jammer use.

---

## I. The Availability Pillar of Security

Security is classically described through three properties: confidentiality (information is disclosed only to authorized parties), integrity (information is modified only by authorized parties), and availability (systems and data are accessible when authorized users need them). The evil twin attack primarily threatens confidentiality and integrity. Jamming and denial-of-service attacks threaten availability.

A denial-of-service attack does not steal information. It prevents legitimate users from communicating, accessing resources, or conducting operations that depend on network access. On public Wi-Fi, a denial-of-service attack is especially damaging because users in an airport, hospital, conference center, or examination hall may have no viable alternative communication channel.

Wireless denial-of-service attacks divide into two fundamentally different categories: physical-layer attacks (radio-frequency jamming) and management-layer attacks (protocol-based DoS exploiting 802.11 management frame vulnerabilities). Both result in the same observable outcome — users cannot connect or maintain connections — but through entirely different mechanisms.

---

## II. Radio-Frequency Jamming: Physical Layer Attack

### The Wireless Medium as a Shared Resource

Wi-Fi operates in unlicensed radio spectrum: 2.4 GHz (roughly 2.400 to 2.4835 GHz), 5 GHz (5.15 to 5.85 GHz), and, in Wi-Fi 6E and later, 6 GHz (5.925 to 7.125 GHz). These bands are designated "unlicensed" because the FCC (in the United States) and equivalent regulators worldwide allow any device meeting the applicable technical standard (Part 15 in the U.S.) to transmit without requiring a license.

This openness is deliberate: it eliminated the licensing bottleneck that would otherwise have prevented the rapid proliferation of Wi-Fi, Bluetooth, microwave ovens, baby monitors, and dozens of other consumer technologies. The tradeoff is that the medium is inherently shared and uncontrolled. No regulatory agency can prevent a device within the power limits from transmitting. And a device that transmits continuously at maximum power will degrade the experience of every other device on the same channel.

Deliberate, malicious transmission of radio energy intended to disrupt legitimate communication is called radio-frequency (RF) jamming. It is distinct from accidental interference (which is pervasive and acceptable within the framework of unlicensed spectrum) in intent only — the physical mechanism is identical.

### CSMA/CA: The Protocol Property That Jamming Exploits

802.11 Wi-Fi uses a medium-access protocol called CSMA/CA: Carrier Sense Multiple Access with Collision Avoidance. The protocol works as follows:

1. Before transmitting, a device listens to the channel for a specified duration (the Distributed Coordination Function Interframe Space, or DIFS, plus a random backoff period).
2. If the channel is idle for the required period, the device transmits.
3. If the channel is busy, the device backs off and waits. After each failed wait, the backoff window is doubled (binary exponential backoff), further extending the wait.

This courteous behavior — listen before talking — is what allows multiple devices to share a single channel without constant collisions. It is also precisely what a jammer exploits. By continuously emitting noise above the channel's activity threshold, the jammer causes every legitimate device on that channel to conclude that the medium is busy. Every device backs off. Every device waits. The jammer emits nothing useful — just noise — and the entire channel becomes effectively unusable for legitimate communication.

The attack is asymmetric in the attacker's favor: the jammer need not transmit any valid data. Even a simple continuous-tone transmitter with no intelligence whatsoever defeats CSMA/CA. The attacker expends minimal resources; every legitimate user on the channel is denied service.

### Jammer Types and Capabilities

**Spot jammer:** Targets a single frequency or narrow channel. Effective against single-channel deployments; ineffective against frequency-hopping or multi-channel systems. The simplest and cheapest to construct.

**Sweep jammer:** Sweeps continuously across a range of frequencies, spending a fraction of time on each channel. A sweep jammer can cover the entire 2.4 GHz Wi-Fi band (channels 1 through 11 in North America) in a single sweep cycle, degrading performance on all channels rather than denying service on one.

**Barrage jammer:** Transmits broadband noise across the entire target frequency range simultaneously. More power-intensive than a sweep jammer but achieves continuous denial across all channels without sweep gaps.

**Reactive jammer:** Listens passively and begins transmitting only when it detects legitimate transmission. This approach is harder to detect (it is silent when no one is transmitting) and more energy-efficient. It targets specific transmission events — such as Acknowledgment (ACK) frames — to selectively disrupt communication while transmitting for shorter periods.

**Deceptive jammer:** Transmits signals that mimic valid 802.11 frames, causing receiving devices to process them as legitimate communications. This is more sophisticated than noise-based jamming and can selectively target specific devices or transaction types.

### Signal-to-Noise Ratio and the Noise Floor

The usable quality of a wireless signal is determined not by its raw power, but by its relationship to background noise. The signal-to-noise ratio (SNR) is calculated as:

SNR (dB) = RSSI (dBm) - Noise Floor (dBm)

Where RSSI is the received signal strength of the AP's signal and Noise Floor is the background electromagnetic energy on the channel. Since both RSSI and Noise Floor are expressed in dBm (negative values, where higher absolute values indicate weaker signals), SNR is typically a positive number of decibels. A higher SNR means better communication quality.

A jammer does not need to overpower the AP's signal; it only needs to raise the noise floor enough to reduce SNR below the minimum threshold required for reliable decoding. For 802.11n/ac/ax at higher modulation rates, this threshold is roughly 25 dB SNR. By raising the noise floor by 25 dB, the jammer degrades a perfectly acceptable channel to unusable — even if the AP is transmitting at full power.

This is why jamming is effective even at low power: the noise floor needs to rise, not the AP's signal needs to be drowned out.

---

## III. Management Frame DoS: Protocol Layer Attack

### Unauthenticated Management Frames (Pre-802.11w)

Before the 802.11w amendment, all 802.11 management frames were unauthenticated. Any device in radio range could send a management frame with any source address. The classes of management frames that can be exploited for DoS include:

**Deauthentication frames:** Instruct a client that their session has been terminated. A stream of spoofed deauthentication frames — appearing to come from the legitimate AP — causes all clients to repeatedly disconnect. When clients immediately attempt to reconnect, the attacker sends another deauthentication frame, cycling the clients perpetually between disconnected and reconnecting states. Effective connection uptime approaches zero.

**Disassociation frames:** Similar to deauthentication but at a different layer of the connection state machine. Both deauthentication and disassociation frames can be forged in the same way.

**Authentication request flooding:** Sending thousands of authentication requests from spoofed random MAC addresses to fill the AP's association table. The AP maintains a finite table of current and pending associations; flooding this table prevents legitimate clients from associating.

**Association request flooding:** Similar to authentication flooding but at the association stage. Fills the AP's client management state and may cause the AP to crash or stop accepting new associations.

**Beacon flood attack:** Transmitting thousands of counterfeit Beacon frames announcing non-existent APs with different SSIDs. This fills the client's visible-networks list with noise, making it difficult for the user to locate the legitimate AP, and may degrade the client's scan performance.

### The aireplay-ng Tool and Deauthentication Floods

In the penetration testing and security research community, aireplay-ng (part of the Aircrack-ng suite) is the standard tool for sending deauthentication frames. It requires a Wi-Fi adapter capable of packet injection (the ability to transmit arbitrary 802.11 frames, not just data frames) — a capability that distinguishes security-research adapters from standard consumer devices.

A deauthentication attack using aireplay-ng requires: the target AP's BSSID, the target client's MAC address (or broadcast address to hit all clients), and the channel. The tool then sends a specified number (or infinite stream) of deauthentication frames in rapid succession. Even brief bursts are sufficient to disrupt an active connection.

### 802.11w Protection

The 802.11w amendment (Management Frame Protection, MFP) addresses management-frame DoS by requiring cryptographic authentication of unicast management frames using the PTK (Pairwise Transient Key) negotiated during the 4-way handshake for WPA2 or the SAE handshake for WPA3. Broadcast management frames use the IGTK (Integrity Group Temporal Key).

An attacker who does not possess the session key cannot generate a valid authenticated management frame. Spoofed deauthentication frames are rejected. 802.11w is mandatory in WPA3 and strongly recommended in WPA2 deployments.

Limitation: 802.11w protects only against management-frame DoS. It provides no protection against RF jamming at the physical layer. These are distinct attack classes requiring distinct defenses.

---

## IV. Distinguishing Jamming from Accidental Interference

A key practical skill for wireless defenders is distinguishing deliberate jamming from the accidental interference that is pervasive in unlicensed spectrum. The 2.4 GHz band in particular is congested: Wi-Fi networks on channels 1, 6, and 11 (the three non-overlapping channels in North America), Bluetooth (which frequency-hops across the entire band), ZigBee and Z-Wave IoT devices, microwave ovens (which leak 2.4 GHz radiation during operation), baby monitors, and cordless phones all share the same spectrum.

### Characteristics of Accidental Interference

- **Transient duration.** A microwave oven runs for thirty seconds and stops. A Bluetooth device's interference is distributed across frequency hops. These produce momentary spikes or brief elevated noise readings that quickly subside.
- **Periodic pattern.** Baby monitors and older cordless phones often produce regular, predictable interference patterns corresponding to their transmission schedule.
- **Spatial correlation with known sources.** Accidental interference sources are typically in fixed locations (the kitchen microwave, the adjacent office's Bluetooth speaker) and their interference pattern correlates with their operation.
- **No correlation with network activity.** Accidental interference is uncorrelated with the presence or absence of a sensitive event.

### Characteristics of Deliberate Jamming

- **Sustained duration.** A deliberate jammer runs continuously (or reactively) for as long as the attack is intended to last — minutes to hours. The noise floor remains elevated across many consecutive measurement samples.
- **Temporal correlation with a target event.** Jamming attacks frequently begin at the start of a specific event (an examination, a court proceeding, a board meeting) and cease when the event ends. This temporal correlation with a known event is a significant indicator.
- **Absence of a plausible natural source.** If the noise floor spikes on a channel where no microwave ovens or Bluetooth devices are in use, in an environment with no known accidental interference sources, a deliberate source is more plausible.
- **Channel-specific or broadband pattern.** A spot jammer creates elevated noise on a specific channel; a barrage jammer elevates noise across all channels simultaneously. Neither pattern is consistent with typical accidental interference sources.

### Detection Implementation

The practical detection algorithm described in the atom uses a consecutive-sample threshold: declare a jamming event when the measured noise value exceeds threshold T for at least N consecutive samples. This approach:

- Filters out transient accidental interference (a single spike does not trigger the alarm).
- Detects sustained deliberate interference (elevated noise maintained across multiple consecutive samples does trigger the alarm).
- Is computationally trivial to implement (a sliding window check over a noise-floor measurement series).

This same detection logic — sustained anomaly above a threshold for a minimum duration — underlies many intrusion detection systems for other attack types, including network-level volumetric DDoS detection and host-based anomaly detection.

---

## V. Techniques and Taxonomy

### Physical-Layer Attacks

| Attack Type | Mechanism | Equipment Required | Countermeasure |
|---|---|---|---|
| Spot jamming | Continuous noise on one channel | Simple RF transmitter | Switch channel |
| Sweep jamming | Sweep across all channels | Tunable transmitter | Move to 5 GHz or 6 GHz |
| Barrage jamming | Broadband noise across full band | Wideband power amplifier | Directional antenna, shielding |
| Reactive jamming | Transmit only when signal detected | Monitor + transmitter | Rapid channel hopping |

### Management-Layer Attacks (Pre-802.11w)

| Attack Type | Mechanism | Tool Example | Countermeasure |
|---|---|---|---|
| Deauth flood | Spoofed deauth frames | aireplay-ng | Enable 802.11w |
| Disassociation flood | Spoofed disassoc frames | aireplay-ng | Enable 802.11w |
| Auth table exhaustion | Random-MAC auth requests | Scapy scripts | Rate limiting on AP |
| Association table flood | Random-MAC assoc requests | Scapy scripts | Rate limiting on AP |
| Beacon flood | Fake AP beacons | mdk3, mdk4 | Client-side filtering |

---

## VI. Legal and Regulatory Framework

### United States: FCC Prohibition

Under 47 U.S.C. 333, it is unlawful to willfully or maliciously interfere with or cause interference to any radio communications of any station licensed or authorized by or under the Communications Act. Under 47 C.F.R. Part 15, devices in unlicensed bands may not cause harmful interference to licensed services and must accept interference from other users.

The sale, importation, marketing, and operation of signal jammers in the United States is illegal under these provisions. The FCC has made explicit that this applies to Wi-Fi jammers as well as cellular jammers. There are no exceptions for private businesses, schools, or individuals. Law enforcement requires a separate statutory authorization to operate jamming equipment.

### FCC Enforcement Actions

The FCC's Enforcement Bureau has issued numerous citations, fines, and consent decrees related to jammer use. Notable documented cases include:

- A Florida resident who operated a cell phone jammer on his daily commute was fined $48,000 (2014). The device was discovered because it disrupted communications outside his vehicle.
- A high school teacher who installed a jammer in his classroom to prevent student cell phone use was identified by Enforcement Bureau direction-finding equipment and faced enforcement action.
- A Florida retailer (RGS Group Inc., 2024) received a Citation and Order for marketing combined cell phone and Wi-Fi signal jammers at retail stores.

Penalties for jammer violations include fines up to $100,000 per violation per day, seizure of equipment, and criminal prosecution with potential imprisonment.

### International Equivalents

Most countries maintain similar prohibitions. In the European Union, jammers violate the Radio Equipment Directive and national telecommunications laws. In the United Kingdom, the Wireless Telegraphy Act 2006 prohibits intentional interference. In Australia, the Radiocommunications Act 1992 governs the same. The common principle is that causing intentional harmful interference to legitimate radio communications is a criminal offense regardless of the medium or motivation.

### Legitimate Uses and Exemptions

Military and intelligence agencies in most jurisdictions have explicit statutory authority to operate jamming equipment as part of national security operations. No civilian entity — including private corporations, schools, restaurants, or prisons — holds such authority in the United States, despite occasional reports of unauthorized use in those contexts.

---

## VII. Defense Playbook

### For End Users

**Recognize the symptom.** Sustained inability to connect or maintain a Wi-Fi connection — especially when co-occurring with an event that might motivate an attacker — may indicate jamming rather than a network outage.

**Switch frequencies.** Move from 2.4 GHz to 5 GHz, or vice versa. A spot or sweep jammer targeting one band may not cover the other. Most modern devices and APs support automatic band selection or allow manual selection in network settings.

**Use cellular data.** If Wi-Fi is degraded by jamming, a cellular connection operates on entirely different spectrum (700 MHz to 2.7 GHz, depending on carrier and band) and is unaffected by Wi-Fi jammers.

**Report to venue security.** A jammer must be physically present in or near the venue. Venue security personnel can attempt to locate and remove the device. In the United States, the FCC's Enforcement Bureau can be contacted to investigate persistent jammer use.

### For Network Administrators

**Deploy spectrum monitoring.** Wireless management platforms such as Cisco, Aruba, and Ruckus include spectrum analysis tools that display real-time noise floor measurements per channel. Sustained noise anomalies trigger alerts.

**Enable 802.11w.** Management Frame Protection eliminates the deauthentication-based DoS vector. This is a zero-cost configuration change on any modern AP.

**Distribute across multiple channels and bands.** A jammer targeting a single channel causes less disruption when clients can automatically associate with APs on other channels.

**Use directional antennas.** In environments where physical directionality is possible, directional antennas improve SNR by focusing receive sensitivity in the direction of legitimate clients, reducing the jammer's impact.

**Implement rate limiting on management frame processing.** Configure APs to rate-limit incoming authentication and association requests, mitigating authentication and association table flooding attacks.

---

## VIII. Real-World Incidents

**FCC Enforcement: Seffner, Florida (2014).** A Hillsborough County resident was fined $48,000 by the FCC for operating a cell phone jammer daily on his commute on U.S. Route 301. The jammer was identified after complaints from other drivers and tracked to his vehicle by FCC direction-finding equipment. The case established that "private" jammer use in a personal vehicle is no less illegal than public use.

**High School Classroom Jamming (Location Withheld, United States, Date Not Disclosed).** FCC Enforcement Bureau agents investigated a high school after students consistently lost cellular service during one period. The source was tracked to a jammer installed in a locked cabinet in the metal shop classroom; a teacher had installed it to prevent student phone use.

**Hotel Wi-Fi Jamming (Marriott, 2014).** Marriott International was fined $600,000 by the FCC in 2014 for using management-frame interference techniques to prevent hotel guests from using their personal Wi-Fi hotspots, with the intent of forcing guests to pay for the hotel's Wi-Fi service. This is an unusual case in which the jammer was the venue operator rather than a malicious third party. The enforcement action established that even legitimate network operators cannot interfere with guest devices' ability to connect to their own hotspots.

**Wi-Fi Jamming as Physical Intrusion Support.** Security researchers and incident responders have documented cases in which RF jamming was used to disable wireless alarm systems and wireless security cameras during physical intrusion events. The jammer creates a brief window during which the physical security perimeter relies only on wired systems. This use case demonstrates the intersection of wireless DoS with physical security: the denial-of-service attack is not the primary goal, but an enabling step in a larger intrusion chain.

**Examination Hall Jamming (Multiple Reported Cases, India and Nigeria, 2018-2023).** Documented reports from educational authorities in India and Nigeria describe the use of Wi-Fi and cellular jammers in examination halls to prevent students from accessing electronic resources during standardized tests. In several cases, jammers were deployed without proper authorization, violating local telecommunications regulations. Some deployments caused collateral interference with emergency communications.

---

## IX. Terminology Reference

**802.11w (Management Frame Protection):** Amendment requiring cryptographic authentication of management frames. Eliminates deauthentication- and disassociation-based DoS attacks. Mandatory in WPA3.

**ACK (Acknowledgment) frame:** An 802.11 frame sent by a receiver to confirm successful receipt of a data frame. Reactive jammers that target ACK frames can selectively destroy data throughput while being harder to detect.

**Association table:** A data structure maintained by an AP recording currently and recently associated clients. Flooding this table with fake MAC addresses can prevent legitimate clients from associating.

**Availability:** The security property that a system is accessible and functional when legitimate users need it. The primary security property targeted by denial-of-service attacks.

**Backoff period:** The random waiting interval a device selects before attempting retransmission when CSMA/CA detects a busy channel. Jamming attacks exploit the backoff mechanism to indefinitely defer legitimate transmissions.

**Barrage jammer:** A jammer that transmits broadband noise continuously across a wide frequency range, affecting all channels in the target band simultaneously.

**Beacon frame:** A management frame broadcast by an AP to announce its presence. In a beacon flood attack, an attacker generates thousands of counterfeit Beacon frames to degrade client scanning performance.

**CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance):** The Wi-Fi medium-access protocol. Devices listen before transmitting and back off when the channel is busy. Jamming exploits this courtesy to deny channel access.

**Deauthentication attack:** A management-frame DoS that sends forged deauthentication frames to clients, forcing them to disconnect. Mitigated by 802.11w.

**Denial-of-service (DoS):** An attack that makes a resource unavailable to legitimate users without necessarily compromising data.

**DIFS (Distributed Coordination Function Interframe Space):** The minimum idle channel time a device must observe before transmitting. A component of the CSMA/CA protocol that jammers exploit.

**dBm:** Decibel-milliwatt. A unit for measuring absolute radio power. All Wi-Fi RSSI and noise floor values are expressed in dBm; values are always negative (0 dBm = 1 milliwatt; -90 dBm = a very small fraction of a milliwatt).

**Directed deauthentication:** A deauthentication attack targeting a specific client MAC address rather than broadcasting to all clients.

**FCC (Federal Communications Commission):** The U.S. regulatory agency governing radio spectrum use. Issues rules under the Communications Act and enforces prohibitions on jamming.

**Frequency hopping:** A spread-spectrum technique in which a transmitter rapidly changes carrier frequency across many channels. Disrupts spot jammers; requires barrage or sweep jammers to be effective.

**IGTK (Integrity Group Temporal Key):** The key used in 802.11w to authenticate broadcast management frames. Derived during the 4-way handshake.

**Noise floor:** The level of background electromagnetic energy on a channel. Measured in dBm; elevated by jamming, reducing SNR.

**Part 15:** Section of the FCC's Code of Federal Regulations (47 C.F.R. Part 15) governing unlicensed devices. Establishes power limits and prohibits causing harmful interference.

**PTK (Pairwise Transient Key):** The session key negotiated between a client and AP during WPA2 4-way handshake or WPA3 SAE handshake. Used in 802.11w to authenticate unicast management frames.

**Reactive jammer:** A jammer that transmits only when it detects a legitimate transmission on the target frequency, improving energy efficiency and making the jammer harder to detect in idle periods.

**RF jamming:** Deliberate transmission of radio-frequency energy intended to prevent legitimate wireless communication. Illegal in most jurisdictions.

**RSSI (Received Signal Strength Indicator):** A measurement of received radio signal power, expressed in dBm. Used in jamming detection as one component of SNR calculation.

**Signal-to-noise ratio (SNR):** The ratio of received signal power to background noise power, expressed in dB. The primary determinant of wireless link quality. Jamming attacks reduce SNR by raising the noise floor.

**Spot jammer:** A jammer targeting a single frequency or narrow channel. Effective only when victims are constrained to that channel.

**Sustained anomaly:** A condition maintained across multiple consecutive measurement samples. The key distinguishing characteristic of deliberate jamming versus transient accidental interference.

**Sweep jammer:** A jammer that sweeps across a range of frequencies. Can cover all Wi-Fi channels in a band with a single sweep pass.

**47 U.S.C. 333:** U.S. federal statute prohibiting willful interference with radio communications. The primary legal basis for FCC enforcement against jammers.

---

## X. AP Exam Focus

The AP exam tests jamming and DoS knowledge through conceptual explanation and attack-versus-defense matching. Expect questions that describe a sustained Wi-Fi outage and ask for the most likely cause, or that ask which protocol property is exploited by deauthentication flooding.

Key distinctions to know:

- RF jamming operates at the physical layer (radio frequency); management-frame DoS operates at the 802.11 protocol layer. Both cause denial-of-service but through different mechanisms.
- CSMA/CA is the 802.11 property that makes clients vulnerable to RF jamming: they back off when they detect noise.
- Deauthentication DoS is mitigated by 802.11w (Management Frame Protection); RF jamming is not.
- Sustained noise readings distinguish jamming from transient interference; the detection algorithm uses consecutive-sample thresholding.
- Jammers are illegal for civilian use under FCC regulations in the United States; penalties include fines and imprisonment.
- Defense options include channel switching, band switching (2.4 to 5 GHz), enabling 802.11w, and cellular fallback.

---

## XI. Further Study

**NIST SP 800-153:** "Guidelines for Securing Wireless Local Area Networks (WLANs)." Section 3.3 covers DoS attack categories and defensive configurations. Available at csrc.nist.gov.

**FCC Jammer Enforcement Page (fcc.gov/general/jammer-enforcement):** Official FCC documentation on the legal status of jammers, penalty structures, and reporting mechanisms.

**GIAC GAWN Paper 341:** "802.11 Denial of Service Attacks and Mitigation" by Robert Olson. A comprehensive technical treatment of management-frame DoS attack types and mitigation approaches available in the GIAC reading room.

**Open Security Training 2 (opensecuritytraining2.info):** Covers spectrum analysis fundamentals and CSMA/CA protocol mechanics in the wireless security track.

**Wikiversity — Wireless Networking:** Covers unlicensed spectrum allocation, CSMA/CA, and 802.11 frame types in accessible module format.

**CSIRT-MU Educational Resources (github.com/CSIRT-MU/edu-resources):** Includes exercises on anomaly detection applicable to jamming event identification from sample data series.

**arXiv preprint 1604.05255:** "Cascading Denial of Service Attacks on Wi-Fi Networks." Academic analysis of multi-vector DoS attack composition and impact amplification in 802.11 environments.
