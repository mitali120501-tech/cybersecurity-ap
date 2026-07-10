# Research Reading — 1.3.d: War Driving and Personal Wi-Fi Protection

> **Unit 1 · 1.3 The Dangers of Public Wi-Fi**
> **AP Learning Objective(s):** 1.3.B, 1.3.C
> **Document type:** Extended reference reading — approximately 3,400 words
> **Prerequisite atom:** Read `atom.md` first for the core lesson.

---

## AP Learning Objectives

**LO 1.3.B:** Explain how specific wireless attacks — including evil twin, jamming, and war driving — exploit characteristics of the 802.11 standard to threaten users on public Wi-Fi networks.

**LO 1.3.C:** Apply protective measures — including SSID verification, avoiding open networks, and VPN use — to reduce personal risk when connecting to public Wi-Fi.

Students who have mastered these objectives can: (1) explain what war driving is, how it is conducted, and what information it yields; (2) describe how war-driving data enables targeted follow-on attacks; (3) explain the technical risk profile of open, WEP-secured, WPA2-Personal, and WPA3 networks; (4) apply the three-step personal protection protocol (verify SSID, avoid open networks, use VPN) with correct ordering and rationale; and (5) explain how each protection step addresses a specific attack vector.

---

## I. War Driving: Definition and Context

War driving is the practice of moving through a geographic area — by vehicle, on foot (sometimes called "war walking"), by bicycle, or by drone — while operating wireless scanning equipment to discover, log, and map Wi-Fi access points. The result is a structured database associating each discovered network's technical parameters with its geographic location.

The practice is named by analogy to "war dialing," the 1983-era technique (depicted in the film WarGames) of systematically dialing telephone numbers to discover connected modems. War driving applies the same systematic enumeration principle to the wireless medium.

### Origins

War driving became technically feasible with the introduction of affordable 802.11b hardware in 1999-2000 and GPS receivers small enough to fit in a laptop bag. The earliest documented public war-driving experiments were conducted by Peter Shipley, who presented results at DEF CON 9 in August 2001 after systematically scanning the San Francisco Bay Area. Shipley found that the majority of corporate wireless networks he discovered had no security configured — they were broadcasting SSIDs revealing the company name and accepting connections from any device. This demonstration of the scale of open wireless exposure catalyzed the security industry's initial focus on Wi-Fi risk.

### Modern War Driving

The equipment required for war driving has shrunk dramatically since 2001. A modern war driver needs:

- A smartphone (iOS or Android) running a scanning application.
- Optionally, an external GPS receiver for greater accuracy than the phone's internal GPS.
- Optionally, an external Wi-Fi adapter with monitor mode for more complete capture.

The Android application WiGLE WiFi Wardriving (developed by the same team that operates the WiGLE database) automates the entire process: it scans continuously, records SSID, BSSID, security type, channel, signal strength, and GPS coordinates for each discovered AP, and uploads results to the WiGLE crowd-sourced database.

---

## II. WiGLE: The Global War-Driving Database

### Organization and Scale

WiGLE (Wireless Geographic Logging Engine, at wigle.net) is the largest crowd-sourced wireless network database in existence. As of 2024, WiGLE contains records for over one billion individual Wi-Fi networks and hundreds of millions of Bluetooth devices, contributed by tens of thousands of users across every country in the world.

The first network record uploaded to WiGLE was contributed in September 2001. The database has grown continuously since, with the explosion of mobile war-driving apps accelerating contribution rates dramatically after 2010.

### Data Fields

Each WiGLE record contains:

- **SSID:** The network name as broadcast.
- **BSSID:** The AP's hardware MAC address.
- **Security type:** Open, WEP, WPA, WPA2, WPA3.
- **Channel:** The 802.11 channel on which the network was observed.
- **First seen / last seen:** Timestamps of first and most recent observations.
- **Last GPS coordinates:** The most recently recorded location of the AP.
- **Signal strength (RSSI):** The measured signal level at the time of observation.

### Legitimate and Research Uses

WiGLE and war driving broadly serve several legitimate purposes:

- **Academic research.** Researchers use WiGLE data to study Wi-Fi adoption rates, security protocol migration (what fraction of networks use WPA3 vs. WPA2 vs. WEP in a given region), network density in urban versus rural areas, and the relationship between poverty and Wi-Fi security practices.
- **Coverage planning.** Organizations planning Wi-Fi deployments use war-driving data to understand channel utilization and interference environment.
- **Rogue AP detection.** Security teams use war-driving scans within their facility to identify unauthorized access points that are not in their inventory.
- **Geolocation.** WiGLE data is used by geolocation services to estimate device position based on visible Wi-Fi BSSIDs, a technique known as Wi-Fi positioning.

### Malicious Uses of War-Driving Data

The same data that serves legitimate research can serve attack planning:

- **Target identification.** A war driver discovers a corporate network broadcasting from a parking lot with WEP security and an SSID that includes the company name. This is an actionable intrusion target requiring minimal additional reconnaissance.
- **Evil twin preparation.** A war driver records the SSID and approximate BSSID of a target network. They later return with a rogue AP configured to impersonate that network.
- **Social engineering support.** An attacker who knows a target organization's SSID from a public war-driving database can construct more plausible phishing messages: "Your corporate Wi-Fi password has expired. Please update your credentials at [malicious link]" — referencing the actual known SSID increases perceived legitimacy.
- **Physical intrusion planning.** War-driving data reveals where wireless infrastructure is physically located, which can inform physical security bypass: an attacker who knows a warehouse has Wi-Fi coverage in its loading dock has a more complete picture of the facility's network footprint.

---

## III. Wi-Fi Security Standards: Technical Risk Profiles

Understanding the risk posed by each security standard requires understanding what each standard protects and how each has been compromised. War-driving databases record which standard each network uses; this data directly predicts the difficulty of unauthorized access.

### WEP (Wired Equivalent Privacy, 1997)

WEP was the original 802.11 security mechanism. It uses RC4 stream cipher encryption with a static key shared by all clients. The implementation was fatally flawed: it reused initialization vectors (IVs) at high traffic volumes, and the IVs were transmitted in plaintext alongside encrypted data. In 2001, Fluhrer, Mantin, and Shamir published a cryptanalytic attack against WEP's IV selection mechanism. By 2004, tools such as AirSnort and later Aircrack-ng automated the attack: given sufficient captured traffic (at the time, approximately 500,000 packets; later attacks reduced this to under 100,000), a WEP key of any length could be recovered in seconds of computation.

WEP was officially deprecated by the IEEE in 2004 and formally withdrawn in 2020. Any network still using WEP should be treated as completely unprotected: WEP provides no meaningful barrier to an attacker with basic tooling.

### WPA (Wi-Fi Protected Access, 2003)

WPA was introduced as an emergency interim replacement for WEP that could be deployed as a firmware update on existing hardware. It replaced WEP's static IV with TKIP (Temporal Key Integrity Protocol), which generates a new encryption key for each packet. WPA provided a substantial improvement over WEP for practical attack resistance. However, TKIP retained RC4 as the underlying cipher and the 4-way handshake remained vulnerable to offline dictionary attacks: an attacker who captures the handshake exchange can test passwords offline at high speed.

WPA is no longer considered secure. Dictionary attacks against WPA-PSK handshakes using GPU-accelerated tools (such as Hashcat) can test billions of password guesses per second, making all but the longest and most random passphrases recoverable.

### WPA2 (2004-present)

WPA2 replaced TKIP/RC4 with AES-CCMP (AES in Counter Mode with CBC-MAC Protocol), a cipher with no known practical weaknesses. WPA2 has been the dominant Wi-Fi security standard for over twenty years.

WPA2 vulnerabilities:

- **WPA2-Personal (PSK) offline dictionary attack.** The 4-way handshake can be captured by any passive observer (it occurs each time a client connects). The PSK is not transmitted directly; instead, the handshake contains values derived from it. An attacker can test candidate passwords offline by generating the same derived values from each candidate and comparing. GPU-accelerated cracking tools can test many billions of candidates per second. Passphrases shorter than 20 random characters are practically vulnerable.
- **KRACK (Key Reinstallation Attack, 2017).** Discovered by Mathy Vanhoef, KRACK exploited a flaw in the WPA2 4-way handshake key installation procedure. An attacker who could perform a man-in-the-middle attack could force key reinstallation, in some configurations allowing decryption and injection of encrypted traffic. KRACK was patched by OS vendors within months of disclosure; fully patched devices are not vulnerable.
- **PMKID Attack (2018).** Jens Steube (author of Hashcat) discovered that the PMKID (Pairwise Master Key Identifier), included in the first EAPOL frame of the WPA2 handshake, can be used to conduct an offline dictionary attack without capturing a complete 4-way handshake. The PMKID can be obtained from a single EAPOL frame sent by the AP in response to a probe, with no client interaction required.

### WPA3 (2018-present)

WPA3 addresses the major weaknesses of WPA2-Personal through two key mechanisms:

**SAE (Simultaneous Authentication of Equals).** WPA3-Personal replaces PSK with SAE, a password-authenticated key exchange based on the Dragonfly handshake. SAE's key property is forward secrecy and offline-attack resistance: each session derives a unique session key that does not expose the passphrase even if captured. An attacker who captures a WPA3-SAE handshake cannot crack the passphrase offline; they would need to run an online brute-force attack against a live AP, which is slow, detectable, and limited by the AP's rate limiting.

**OWE (Opportunistic Wireless Encryption).** WPA3 introduces OWE for open networks. OWE provides per-session encryption without authentication: each client and AP negotiate a unique session key using an unauthenticated Diffie-Hellman exchange. This protects against passive capture by co-joined clients on open networks, though it does not prevent an active attacker from impersonating the AP (it does not solve the evil twin problem).

WPA3 is mandatory on all Wi-Fi 6E (802.11ax, 6 GHz band) devices. WPA3 vulnerabilities have been discovered (including Dragonblood, 2019, affecting early implementations of SAE), but all known practical attacks have been patched in subsequent implementations.

---

## IV. Personal Protection: The Three-Step Protocol

The atom describes three protective measures. This section provides the technical depth behind each measure and explains precisely what attack vector each one mitigates.

### Step 1: Verify the SSID

**What it protects against:** Evil twin attacks, accidental connection to lookalike networks.

**Technical basis:** SSID is not a reliable network identifier. Any device can broadcast any SSID. Two networks within radio range can have identical SSIDs with different BSSIDs, security configurations, and operators. A client's scan list shows the SSID and security type; it does not show a verified operator identity or any authenticatable credential that distinguishes the legitimate AP from a rogue one.

**How to verify:** The authoritative source for the correct SSID is the venue itself. Airport and hotel Wi-Fi networks typically publish their SSID on signage, on printed materials, or on the venue's official website. Staff at any venue can confirm the correct network name. Verification should happen before connecting, not after.

**Common failure mode:** Users assume that a plausible-sounding SSID ("HotelGuest", "AirportFree") is legitimate because it matches what they expect. This is the assumption the evil twin exploits. An attacker who researches the venue's Wi-Fi name in advance — easily done by checking the hotel's website — can name their rogue AP identically.

**Limitation:** Verification with staff is effective but not universal. Staff may themselves not know the SSID precisely. In high-volume venues, asking staff is not always practical. This is why SSID verification is the first step but not the only step.

### Step 2: Avoid Open Networks

**What it protects against:** Passive capture of unencrypted traffic by co-joined clients, trivial connection by unauthorized users, lack of per-session traffic encryption.

**Technical basis:** An open Wi-Fi network uses no authentication and, in the absence of WPA3 OWE, no encryption at the wireless layer. 802.11 data frames are transmitted in plaintext, decodable by any device within radio range operating a Wi-Fi adapter in monitor mode. All DNS queries, all HTTP requests and responses, and all other unencrypted application-layer traffic is fully visible to any passive observer.

Additionally, an open network has no barrier to entry: any device can associate. This means co-joined users on a public open network are members of the same Layer 2 network segment. Depending on the AP's configuration, co-joined users may be able to communicate directly with each other without passing through any firewall, enabling ARP spoofing, broadcast poisoning, and other LAN-layer attacks.

**The open-network risk quantified:** On an open 2.4 GHz network operating on channel 6 in a coffee shop, every device within approximately 30-50 meters with a passive capture tool can decode every data frame from every connected device in real time. This requires no special equipment beyond a $25 USB Wi-Fi adapter capable of monitor mode and freely available software.

**WPA3 OWE as a partial mitigation:** WPA3-open (OWE) addresses passive capture by co-joined clients: each session is independently encrypted, so other clients cannot decode your traffic even if they are on the same network. However, an active attacker (running a rogue AP) can still intercept your session if they can attract your connection to their AP. OWE does not provide mutual authentication.

**Alternative when no safe network is available:** Use a mobile device's cellular data connection (LTE or 5G) as a personal hotspot. Cellular data operates on separate, carrier-authenticated spectrum and does not share a medium with potentially hostile co-users. This is the preferred fallback when no verified, password-protected Wi-Fi is available.

### Step 3: Use a VPN

**What it protects against:** Traffic interception by the network operator, passive capture of metadata, MitM attacks mounted at the access point, and residual exposure from connecting to an unverified or open network.

**Technical basis:** A VPN creates an encrypted tunnel from the user's device to a trusted VPN server (the "exit node") before any traffic is sent to its destination. In tunnel mode, all traffic — DNS queries, HTTP/HTTPS requests, application data — is encapsulated inside encrypted VPN packets. The local network (whether the coffee shop AP, a rogue AP, or any co-joined user) sees only the encrypted tunnel to the VPN server; the content and destination of individual requests is hidden.

**What a VPN does not protect against:** VPN protects against interception of traffic in transit across the hostile local network. It does not protect against:

- Compromise of the device before the VPN tunnel is established (e.g., malware already present on the device).
- Compromise of the device through a firmware-level zero-day that executes before the VPN client runs.
- DNS leaks if the VPN client is not configured to route all DNS queries through the tunnel.
- Traffic generated after the VPN session has ended or after a VPN disconnect event.

**VPN Protocol Comparison:**

*IPsec (Internet Protocol Security):* A suite of protocols for encrypting IP traffic at the network layer. IPsec has been the standard for corporate VPN deployments for over two decades. Operates in tunnel or transport mode; tunnel mode encapsulates entire IP packets, suitable for site-to-site VPNs and road-warrior configurations. Uses IKEv2 for key exchange in modern deployments. Supported natively on all major operating systems.

*OpenVPN:* An open-source VPN protocol introduced in 2002. Runs over TCP or UDP on any port (configurable to port 443/TCP to blend with HTTPS traffic). Uses TLS for control channel and AES-GCM for data channel encryption. Widely deployed; supported on all platforms via client software.

*WireGuard:* A newer, simpler VPN protocol introduced in 2015 and merged into the Linux kernel in 2020. Uses a minimal cryptographic suite: Curve25519 for key exchange, ChaCha20-Poly1305 for authenticated encryption, and BLAKE2s for hashing. WireGuard's code base is approximately 4,000 lines — compared to tens of thousands for OpenVPN — making it more auditable. Performance benchmarks consistently show WireGuard outperforming OpenVPN and IPsec on throughput and latency. Increasingly adopted as the default in commercial VPN services.

**Choosing a VPN service:** For personal use, relevant criteria include: the VPN provider's logging policy (a provider that logs connection metadata can be compelled to produce it), the jurisdiction in which the provider operates, the protocol supported, and whether the provider publishes independently verified no-logging audit results. For organizational use, corporate VPN deployments use dedicated infrastructure controlled by the organization, eliminating the need to trust a third-party provider.

**VPN and the defense-in-depth model:** A VPN is described as the third step because it functions as a defense-in-depth layer: it provides protection even when the first two steps are imperfect or have failed. If a user inadvertently connects to an evil twin (step 1 failed) on an open network (step 2 failed), a correctly configured VPN tunnel still protects the content of their traffic. The attacker sees only encrypted VPN packets; they cannot read DNS queries, HTTP requests, or application data.

---

## V. Techniques and Taxonomy

### War-Driving Attack Enablement Chain

| War-Driving Finding | Enabled Attack | Required Follow-on Skill |
|---|---|---|
| Open network in corporate parking lot | Direct join, passive capture | None (any device) |
| WEP network with corporate SSID | Key crack, network join | Low (Aircrack-ng) |
| WPA2-Personal with known SSID | Evil twin setup | Low |
| Organization's SSID and location | Spear phishing referencing Wi-Fi | None (social engineering) |
| WPA2-Personal handshake capture | Offline dictionary attack | Low-Moderate |
| WPA2-Enterprise SSID | Targeted evil twin, certificate spoof | Moderate-High |

### Personal Risk Assessment Framework

| Network Property | Risk Level | Recommended Action |
|---|---|---|
| Open, unverified SSID, no VPN | Critical | Do not connect |
| Open, verified SSID, no VPN | High | Use cellular instead |
| Open, verified SSID, VPN active | Moderate | Acceptable for non-sensitive use |
| WPA2-Personal, verified SSID, no VPN | Moderate | Activate VPN before use |
| WPA2-Personal, verified SSID, VPN active | Low | Standard acceptable risk |
| WPA3, verified SSID, VPN active | Minimal | Best-achievable configuration |

---

## VI. Defense Playbook

### For End Users

**Follow the three-step protocol in order.** Verify the SSID before connecting; choose protected over open networks; activate VPN before accessing any resource. The ordering matters: connecting to the wrong network first (an evil twin) undermines all subsequent protections.

**Maintain a VPN client with auto-connect.** Many VPN clients can be configured to automatically activate when the device connects to any Wi-Fi network other than designated trusted networks (typically your home network). This eliminates the risk of forgetting to activate the VPN.

**Forget open networks after use.** When you connect to a public open network, instruct your device to forget it after you disconnect. This prevents your device from automatically reconnecting in the future and prevents KARMA-style attacks from exploiting that SSID in your PNL.

**Verify HTTPS on all sensitive sites.** Even with a VPN, verify that sites handling sensitive information present valid HTTPS certificates. This provides an additional layer of protection against certificate-substitution attacks.

**Update firmware and operating system.** Wireless driver vulnerabilities can be exploited at the protocol level before your VPN client has a chance to activate. Keeping your device's firmware and OS current closes these windows.

### For Organizations

**Publish the official network name.** Provide verified network information to employees and guests: the correct SSID, the BSSID of legitimate APs (where practicable), and how to contact IT if they observe anything anomalous.

**Enforce always-on VPN policy.** MDM (Mobile Device Management) systems such as Microsoft Intune, Jamf, and VMware Workspace ONE can configure devices to maintain a persistent VPN tunnel whenever off the corporate network. This operationalizes Step 3 automatically for all managed devices.

**Conduct periodic war-driving surveys of your own perimeter.** Scanning your parking lots, lobbies, and adjacent public spaces periodically identifies: unauthorized APs set up by employees, rogue APs set up by external attackers, and the external footprint of your corporate Wi-Fi signal. Knowing what is visible from outside your perimeter is essential to understanding attacker reconnaissance capability.

**Restrict SSID broadcasting to necessary coverage areas.** An AP installed near an exterior wall or window may broadcast strongly into public space. Physical placement and transmit power reduction can minimize the externally visible footprint without degrading internal coverage.

**Train employees on SSID verification.** Social engineering attacks that reference the organization's specific SSID have higher plausibility. Employees who understand that SSIDs are trivially spoofable and that credential requests arriving by email are suspicious regardless of SSID reference are more resistant to these attacks.

---

## VII. Real-World Incidents

**TJX Companies and Partners Breach (2005-2007).** The most consequential known war-driving attack in history. Albert Gonzalez led a group that systematically drove Route 1 near Miami and other suburban corridors, discovering wireless networks at major retail chain stores — including TJX Companies (parent of T.J. Maxx and Marshalls), Barnes & Noble, DSW, OfficeMax, and Sports Authority — operating with WEP security or no security. The attackers parked outside store locations, cracked WEP keys using freely available tools, and installed packet-capture software on store networks to harvest payment card data. Over 45.6 million credit and debit card numbers were compromised over an 18-month period. In August 2008, the DOJ called this the largest identity theft case it had ever prosecuted. Gonzalez was sentenced to 20 years in federal prison in 2010.

**Operation DarkHotel (Documented 2014, Active Earlier).** The DarkHotel APT group targeted executives at luxury hotels in Asia. The group's methodology combined war-driving-style reconnaissance of hotel networks with targeted spear-phishing delivered through the hotel's Wi-Fi network. Targets who connected to the hotel network were served software update prompts that delivered malware. The group appeared to obtain advance knowledge of which executives would be staying at specific hotels — likely from open-source intelligence including travel records and conference programs — demonstrating the intersection of digital and physical reconnaissance.

**Florida Man War-Driving for Network Intrusion (Case Documented by Darkreading, 2012).** A case reported by Darkreading described individuals who drove through business districts in Florida, identified small businesses operating with open or WEP-protected Wi-Fi networks, parked, connected, and used the business's network infrastructure to conduct further attacks — including unauthorized use of the business's internet connection for illegal activity, attribution for which then initially pointed to the business. This case illustrates how war-driving-discovered networks are used as intermediate infrastructure, not just as direct targets.

**WiGLE Data Use in Academic Research (Ongoing).** Researchers at Princeton University and other institutions have used WiGLE data to study the diffusion of Wi-Fi security standards over time. Studies have documented that WEP adoption has declined from a majority of networks in 2003 to near-zero by 2020, while WPA2 adoption has become near-universal and WPA3 has grown steadily since 2018. This research directly informs policy arguments about mandating minimum security standards.

**Wardriving and Geolocation Privacy (2024).** A paper published on arXiv in 2024 ("Surveilling the Masses with Wi-Fi-Based Positioning Systems") documented how the aggregation of BSSID location data in WiGLE and similar databases enables passive surveillance of individual movements: a device's Wi-Fi scan results can be matched to BSSID geolocations to determine the device's physical location without GPS. This use of war-driving data represents a privacy threat distinct from direct network intrusion.

---

## VIII. Terminology Reference

**airodump-ng:** A component of the Aircrack-ng suite that captures 802.11 management frames and data frames, reporting discovered APs and clients in a continuously updated terminal display. The standard tool for wireless reconnaissance.

**Aircrack-ng:** An open-source suite of tools for 802.11 network analysis, including packet capture (airodump-ng), deauthentication injection (aireplay-ng), WEP key recovery, and WPA2 handshake cracking (aircrack-ng).

**ARP spoofing:** A Layer 2 attack in which an attacker sends forged ARP replies to redirect traffic through their device. Enabled on open networks where attacker and victim are on the same Layer 2 segment.

**BSSID:** The hardware MAC address of an access point's radio interface. The primary technical identifier distinguishing one physical AP from another, even when SSIDs are identical.

**Channel:** A sub-band of the Wi-Fi frequency band assigned to a specific AP-client communication. The 2.4 GHz band has 11 partially overlapping channels (in North America), with channels 1, 6, and 11 being non-overlapping. The 5 GHz band has significantly more non-overlapping channels.

**ChaCha20-Poly1305:** An authenticated encryption algorithm used by WireGuard. ChaCha20 provides stream cipher encryption; Poly1305 provides message authentication. Together, they provide confidentiality and integrity. Preferred in mobile contexts for its performance on devices without hardware AES acceleration.

**Curve25519:** An elliptic curve used for Diffie-Hellman key exchange in WireGuard. Provides approximately 128-bit security with compact key sizes and fast computation.

**DNS leak:** A condition in which a device's DNS queries are sent to a resolver outside the VPN tunnel, revealing browsing destinations to the local network even when application traffic is tunneled.

**Forward secrecy (perfect forward secrecy / PFS):** A property of key exchange protocols in which the compromise of a long-term key does not compromise the session keys derived from it. WPA3 SAE and WireGuard both provide forward secrecy; WPA2-Personal does not.

**GPS (Global Positioning System):** A satellite-based positioning system used in war-driving equipment to associate discovered network records with geographic coordinates.

**Hashcat:** An open-source, GPU-accelerated password cracking tool. Used to conduct offline dictionary and brute-force attacks against captured WPA2 handshakes and PMKID values.

**IKEv2 (Internet Key Exchange version 2):** The key exchange protocol used in modern IPsec VPN deployments. Provides fast reconnect capability, suitable for mobile devices that switch between Wi-Fi and cellular.

**IPsec (Internet Protocol Security):** A suite of network-layer protocols for encrypting and authenticating IP packets. Long-established standard for corporate VPN deployments.

**Kismet:** An open-source wireless network detector, sniffer, and intrusion detection system. Detects APs and clients via passive monitoring; supports a wider range of wireless protocols than Aircrack-ng.

**MDM (Mobile Device Management):** Software platforms that allow organizations to manage configuration, policy, and security posture of employee mobile devices and laptops, including enforcement of VPN-always-on policies.

**Monitor mode:** A Wi-Fi adapter operating mode enabling reception of all 802.11 frames regardless of destination. Required for passive wireless reconnaissance.

**Open network:** A Wi-Fi network requiring no authentication and providing no wireless-layer encryption. All traffic is decodable by any device operating in monitor mode within range.

**OWE (Opportunistic Wireless Encryption):** WPA3 mechanism providing per-session encryption on open networks via unauthenticated Diffie-Hellman. Protects against passive capture; does not prevent evil twin attacks.

**PMKID attack:** A WPA2 attack technique (2018) enabling offline dictionary attacks using only the PMKID from the first EAPOL frame, without requiring a full 4-way handshake capture.

**PSK (Pre-Shared Key):** A shared passphrase used by all clients on a WPA2-Personal network. Vulnerable to offline dictionary attacks if captured during 4-way handshake.

**SAE (Simultaneous Authentication of Equals):** WPA3's password-authenticated key exchange replacing PSK. Provides offline-dictionary-attack resistance and forward secrecy.

**SSID (Service Set Identifier):** The human-readable name of a Wi-Fi network. Not authenticated; any AP can broadcast any SSID.

**SSID verification:** Confirming the correct network name from an authoritative source (venue staff, official website, official signage) before connecting.

**TKIP (Temporal Key Integrity Protocol):** The WPA encryption protocol, using per-packet key mixing atop RC4. Deprecated; not considered secure.

**VPN (Virtual Private Network):** Software that creates an encrypted tunnel from a device to a trusted exit node. Protects traffic from interception on hostile or uncontrolled networks.

**War driving:** Moving through a geographic area while scanning for Wi-Fi networks, logging network parameters and GPS coordinates.

**WEP (Wired Equivalent Privacy):** The original 802.11 security protocol. Completely broken since 2001; any WEP network should be treated as open.

**WiGLE (Wireless Geographic Logging Engine):** A crowd-sourced wireless network database containing over one billion records contributed by war-driving users worldwide.

**WireGuard:** A modern, high-performance VPN protocol using a minimal, auditable cryptographic suite. Merged into the Linux kernel in 2020.

**WPA2 (Wi-Fi Protected Access 2):** The current dominant Wi-Fi security standard, using AES-CCMP encryption. WPA2-Personal is vulnerable to offline dictionary attacks; WPA2-Enterprise uses per-user credentials.

**WPA3 (Wi-Fi Protected Access 3):** The current Wi-Fi security standard, introducing SAE for personal networks and OWE for open networks. Mandatory on Wi-Fi 6E devices.

---

## IX. AP Exam Focus

The AP exam tests war-driving and personal protection knowledge through both factual recall and applied scenario analysis.

For LO 1.3.B (war driving as an attack technique):
- Know that war driving produces a database of SSIDs, BSSIDs, security types, and GPS coordinates.
- Know that this data enables evil twin setup, follow-on network intrusion (especially against WEP networks), and social engineering.
- Know that WiGLE is the primary public war-driving database.
- Know that war driving itself (passive scanning) is not inherently illegal, but using the data to access networks without authorization violates the Computer Fraud and Abuse Act.

For LO 1.3.C (protective measures):
- Know the three protective steps and their order: verify SSID first, avoid open networks second, use VPN third.
- Know precisely what each step protects against (verification protects against evil twin; avoiding open networks protects against passive capture; VPN protects against MitM and network-operator surveillance).
- Know that VPN does not protect against device compromise; it protects traffic in transit.
- Know that WPA2-Personal is vulnerable to offline dictionary attacks; WPA3 is not.
- Know that WEP provides no meaningful protection.

---

## X. Further Study

**NIST SP 800-153:** "Guidelines for Securing Wireless Local Area Networks (WLANs)." Sections 2 and 4 cover wireless security architecture and organizational controls including VPN and network access policy. Available at csrc.nist.gov.

**NIST SP 800-77:** "Guide to IPsec VPNs." Technical reference for IPsec architecture and deployment. Available at csrc.nist.gov.

**WiGLE (wigle.net):** The WiGLE website provides interactive maps, statistical analysis tools, and API access to the war-driving database. Useful for understanding the geographic distribution of network security types.

**Wikiversity — Wireless Security:** Covers WEP/WPA/WPA2/WPA3 protocol mechanics, key exchange procedures, and vulnerability details at accessible depth.

**Open Security Training 2 (opensecuritytraining2.info):** The wireless security track covers packet structure, 4-way handshake mechanics, and practical attack tooling at depth suitable for advanced study.

**CSIRT-MU Educational Resources (github.com/CSIRT-MU/edu-resources):** Includes network risk assessment exercises and VPN configuration lab materials applicable to the protection-step framework.

**arXiv preprint 2405.14975:** "Surveilling the Masses with Wi-Fi-Based Positioning Systems." Academic analysis of the privacy implications of war-driving databases and BSSID geolocation data.

**Mathy Vanhoef, "KRACK Attacks" (krackattacks.com):** The primary disclosure site for the KRACK vulnerability, including technical paper, proof-of-concept demonstrations, and patch tracking. Essential reading for WPA2 vulnerability depth.
