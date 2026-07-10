# Research Reading — 1.3.b: Evil Twin Attack

> **Unit 1 · 1.3 The Dangers of Public Wi-Fi**
> **AP Learning Objective(s):** 1.3.B
> **Document type:** Extended reference reading — approximately 3,200 words
> **Prerequisite atom:** Read `atom.md` first for the core lesson.

---

## AP Learning Objectives

**LO 1.3.B:** Explain how specific wireless attacks — including evil twin, jamming, and war driving — exploit characteristics of the 802.11 standard to threaten users on public Wi-Fi networks.

Students who have mastered this objective as applied to evil twin attacks can: (1) explain the technical mechanism by which a rogue access point impersonates a legitimate one; (2) identify the 802.11 protocol design assumptions that the evil twin attack exploits; (3) enumerate the observable indicators that distinguish a rogue AP from a legitimate one; and (4) describe defenses available to end users, device manufacturers, and network administrators.

---

## I. The Trust Problem in 802.11

The 802.11 Wi-Fi standard, ratified by the IEEE in 1997 and continually amended since, was designed to solve the problem of convenient wireless connectivity. It was not designed to solve the problem of mutual authentication between clients and access points. This design omission is the root cause of the evil twin attack.

When a Wi-Fi client (your phone, laptop, or tablet) scans for networks, it listens for 802.11 Beacon frames. A Beacon frame is a management frame broadcast periodically — typically ten times per second — by an access point to announce its presence. The Beacon frame contains the SSID (the human-readable network name), the BSSID (the hardware MAC address of the AP's radio), supported data rates, channel information, and security configuration. Critically, nothing in the baseline 802.11 specification requires the Beacon frame to be cryptographically authenticated. Any device with a Wi-Fi radio capable of sending in access-point mode can broadcast a Beacon frame claiming any SSID it chooses.

The client sees the SSID "AirportFreeWifi" and connects. The client did not ask — and the standard did not require it to ask — whether the device broadcasting that name is the same device that broadcast it yesterday, or whether it is operated by the airport authority. The client trusts the SSID.

This is the attack surface the evil twin exploits.

---

## II. Attack Mechanics: Step-by-Step Protocol Analysis

### Phase 1: Reconnaissance

Before setting up the rogue access point, the attacker surveys the environment. Using a Wi-Fi adapter in monitor mode and a tool such as airodump-ng (part of the Aircrack-ng suite) or Kismet, the attacker captures all Beacon frames in the vicinity. From these frames, the attacker learns:

- The SSID of each visible network
- The BSSID of each AP
- The channel each AP operates on
- The security configuration (open, WEP, WPA2-Personal, WPA2-Enterprise, WPA3)
- The approximate signal strength (RSSI) of each AP

The attacker selects a target network. Typical targets are open or WPA2-Personal networks with known SSIDs (venue-named public hotspots such as "HotelGuest", "CoffeeShopWiFi", or "AirportFreeAccess"). Open networks are most attractive because the evil twin does not need to replicate any authentication challenge.

### Phase 2: Rogue AP Configuration

The attacker configures their own hardware — typically a laptop with a wireless adapter in AP mode, a dedicated device such as a Wi-Fi Pineapple, or a modified portable router — to broadcast the target SSID. The configuration tool of record for this operation is hostapd, an open-source daemon that implements 802.11 access point functionality on Linux systems.

A minimal hostapd configuration for a rogue open-network AP requires only a few parameters: the interface name, the SSID to broadcast, the channel, and the mode (infrastructure). The BSSID is determined by the attacker's hardware MAC address unless they MAC-spoof it (which is trivial on Linux using the `ip link` command).

To attract more victims, the attacker typically:
- Increases transmit power to the regulatory maximum (or beyond, using modified firmware) to make the rogue AP appear stronger than the legitimate one.
- Moves physically closer to the victim pool.
- Uses a high-gain directional antenna aimed at the area where victims are concentrated.

Clients connecting for the first time select the access point based on signal strength alone. Clients whose devices have previously connected to a network with this SSID may reconnect automatically — a behavior discussed further in the KARMA section below.

### Phase 3: Forced Disconnection

If the legitimate AP is present and clients are already connected to it, the attacker can accelerate victim capture using deauthentication frames. A deauthentication frame is an 802.11 management frame that instructs a client to disconnect from an AP. In the baseline 802.11 specification, these frames are unauthenticated: any device in radio range can send a deauthentication frame with a spoofed source address claiming to be any AP.

The attacker sends a stream of deauthentication frames to all clients on the legitimate AP's channel. Clients, seeing what appears to be a disconnect request from their AP, terminate their current association and immediately begin scanning for the best available network. At this moment, the attacker's rogue AP — broadcasting the same SSID with a stronger signal — is selected, and the victim connects to it.

This is a one-two punch: the legitimate connection is severed (via deauthentication) and immediately replaced with the rogue one (via signal-strength selection). The entire process can happen in under two seconds, often without the victim noticing any interruption.

### Phase 4: Man-in-the-Middle Positioning

Once a victim is connected to the rogue AP, the attacker is positioned as a man-in-the-middle: all traffic from the victim flows through the attacker's hardware before reaching the internet. The attacker has full visibility into:

- All DNS queries (which websites the victim is visiting)
- All unencrypted HTTP traffic (complete request and response content)
- All HTTPS traffic metadata (destination domains, connection timing)

For unencrypted HTTP, the attacker can read and modify every byte in transit. For HTTPS, the encrypted tunnel runs between the victim's browser and the destination server, so the content is encrypted — but the attacker can attempt to downgrade or intercept it using SSL stripping.

### Phase 5: SSL Stripping

SSL stripping is a technique in which the attacker intercepts an HTTP request from the victim and, instead of forwarding it, establishes the HTTPS connection to the destination server themselves. The attacker then serves the victim a plain HTTP version of the page. The victim's browser communicates in plain text; the attacker communicates in encrypted text with the server. The victim sees the correct page content but without the HTTPS padlock, and their credentials or payment information is transmitted in plain text to the attacker before being forwarded to the server.

Defenses against SSL stripping include HTTP Strict Transport Security (HSTS), which instructs browsers to always use HTTPS for a given domain and refuse to fall back to HTTP. However, HSTS only applies to domains the browser has previously visited (or that are on the HSTS preload list). First-visit traffic to a domain not on the preload list remains vulnerable.

### Phase 6: Captive Portal Harvesting

An alternative to SSL stripping is deploying a fake captive portal. Most public Wi-Fi networks require users to authenticate or accept terms through a captive portal page before accessing the internet. An attacker can serve a convincing replica of the legitimate venue's portal from their rogue AP infrastructure. The victim enters their credentials (which may be a hotel loyalty program login, a corporate email address and password, or a payment card number for paid hotspot access), which the attacker captures. The attacker may then forward the victim to the real network, so the victim never realizes anything went wrong.

---

## III. The KARMA and MANA Attacks

### Preferred Network Lists

Every Wi-Fi-capable device maintains a Preferred Network List (PNL) — a stored record of SSIDs the device has previously connected to. When the device's Wi-Fi radio is enabled, it broadcasts Probe Request frames for each SSID in the PNL. The purpose is to find familiar networks quickly. A device that has previously connected to "HomeNetwork", "OfficeWifi", and "AirportFreeAccess" broadcasts probe requests for all three whenever Wi-Fi is active.

These Probe Request frames are transmitted in the clear and are receivable by any device in monitor mode within radio range.

### KARMA Attack

The KARMA attack (originally described and named by Dino Dai Zovi and Shane Macaulay at Black Hat 2004) exploits Probe Requests to create a more effective rogue AP. Instead of broadcasting a single fixed SSID, a KARMA-configured rogue AP responds to every Probe Request with a Probe Response claiming to be the network being requested. In effect, the rogue AP presents itself as whatever network each individual device is looking for.

This dramatically increases victim capture: every device in range that is probing for any known network will receive a matching response from the rogue AP and will auto-connect — without the user being present or aware, without any user interaction required, and regardless of whether the legitimate network is in range.

### MANA Attack (Evolution of KARMA)

The MANA attack (developed by Dominic White and Ian de Villiers, presented at DEF CON 22 in 2014) extended KARMA to address its limitations. KARMA became less effective as operating systems were updated to suppress broadcast Probe Requests. MANA operates using directed Probe Requests only, and adds active client tracking: it maintains a list of Probe Requests it has observed and creates AP personalities that match observed client PNLs. This approach is more targeted and bypasses operating system protections introduced against KARMA.

### Practical Implication

KARMA and MANA demonstrate that the evil twin attack class extends beyond a passive rogue AP waiting for victims to connect. These variants are active: they seek out devices, impersonate their known networks, and force connections without any user action. A device in a backpack with Wi-Fi enabled can be compromised by a KARMA/MANA attack even if the owner never opens their laptop.

---

## IV. Detection Techniques

### BSSID-Based Detection

The most reliable indicator of an evil twin is a BSSID that is not in the legitimate AP's authorized set. In an enterprise environment, network administrators maintain an approved BSSID list for each deployed SSID. A Wireless Intrusion Detection System (WIDS) monitors the air for Beacon frames and alerts when an unknown BSSID is observed broadcasting an authorized SSID.

For public networks, there is typically no maintained approved BSSID list available to users. However, a user who connects to a given venue's network consistently can record the BSSID they connected to on prior visits and compare it to the current value.

### Security Configuration Downgrade Detection

An evil twin often cannot replicate the security configuration of a legitimate enterprise network. If the legitimate AP uses WPA2-Enterprise (which requires individual user authentication via a RADIUS server and certificates), the attacker cannot replicate this without access to the same RADIUS server and certificate authority. The attacker typically downgrades to WPA2-Personal (pre-shared key) or open authentication.

If a device's Wi-Fi scan shows two access points with the same SSID but different security configurations, the one with weaker security is almost certainly the rogue. Some operating systems will warn users when a previously WPA2 network is being offered as open — exploiting this warning is a useful detection mechanism.

### Signal Characteristics

A rogue AP positioned unusually close to a victim will show anomalously high signal strength. In a large venue with multiple legitimate APs, an RSSI reading significantly stronger than expected — especially appearing suddenly at a location where no AP was previously observed — warrants investigation.

### Certificate Validation

For WPA2-Enterprise networks, the authentication process involves the client validating the server's certificate. If a rogue AP attempts to impersonate a WPA2-Enterprise network, it will present an untrusted or self-signed certificate for the RADIUS server. Devices and operating systems configured to require trusted certificates for network authentication will refuse to connect and alert the user. This is a reliable mechanical detection — it is why WPA2-Enterprise is significantly more resistant to evil twin attacks than WPA2-Personal.

---

## V. Wi-Fi Security Standards and Evil Twin Resistance

### WEP (1997)

Wired Equivalent Privacy used RC4 encryption with a static shared key. WEP was demonstrated to be completely broken by 2001; tools such as Aircrack-ng can recover a WEP key from captured traffic in minutes regardless of key length. WEP provides no meaningful resistance to evil twin attacks because an attacker can trivially configure a WEP AP with any key they choose and victims have no mechanism to verify key authenticity.

### WPA (2003)

Wi-Fi Protected Access was introduced as a software upgrade path from WEP, using TKIP (Temporal Key Integrity Protocol) with per-packet key mixing. WPA provided a significant improvement over WEP but remained vulnerable to dictionary attacks against the 4-way handshake and retained RC4 as the underlying cipher. Evil twin resistance: marginally better than WEP for Personal mode; same fundamental SSID-trust problem remains.

### WPA2 (2004)

WPA2 replaced TKIP with AES-CCMP as the mandatory cipher and became the dominant Wi-Fi security standard for fourteen years. WPA2-Personal (PSK) remains vulnerable to offline dictionary attacks: an attacker who captures the 4-way handshake between a client and AP can attempt to crack the pre-shared key offline at high speed. WPA2-Enterprise is significantly stronger, using per-user credentials and certificate-based server authentication. Evil twin resistance: WPA2-Personal does not prevent evil twin attacks; WPA2-Enterprise resists them substantially through certificate validation.

### WPA3 (2018)

WPA3 introduced Simultaneous Authentication of Equals (SAE), replacing the PSK 4-way handshake with a zero-knowledge proof protocol (a Dragonfly handshake based on Diffie-Hellman). SAE prevents offline dictionary attacks: even if an attacker captures the authentication exchange, they cannot crack the password by testing guesses against the capture without access to an online oracle. WPA3 also introduced Opportunistic Wireless Encryption (OWE) for open networks, providing per-session encryption without authentication — so that even on an open network, each session's traffic is encrypted against passive capture by other clients.

WPA3 does not fully defeat evil twin attacks because the attacker's rogue AP can also implement WPA3 SAE; the fundamental SSID-trust problem remains. However, WPA3-Enterprise with 192-bit mode and mandatory server certificate validation provides the strongest currently standardized defense.

### 802.11w (Management Frame Protection)

The 802.11w amendment, finalized in 2009 and mandatory in WPA3, requires that certain management frames — including deauthentication and disassociation frames — be cryptographically authenticated. An attacker who does not possess the session keys cannot forge a valid 802.11w-protected deauthentication frame. This eliminates the deauthentication-based client-forcing step of the evil twin attack. An attacker without 802.11w protection can still set up a rogue AP and wait for victims to connect voluntarily (or through KARMA-style Probe Request exploitation), but cannot forcibly disconnect clients from a protected AP.

---

## VI. Defense Playbook

### End Users

**Use a VPN.** A VPN creates an encrypted tunnel from the device to a trusted exit point regardless of the underlying network. Even on an attacker-controlled rogue AP, traffic within a VPN tunnel is protected from inspection or modification. The VPN does not prevent the device from connecting to the rogue AP, but it renders the MitM position ineffective for reading traffic content.

**Verify the SSID with venue staff.** Before connecting, confirm the correct network name. Do not rely on what appears in your device's scan list. An evil twin cannot be easily distinguished from a legitimate AP by name alone.

**Disable automatic connection to open networks.** Most operating systems allow you to configure Wi-Fi to require confirmation before connecting to any new open network, and to forget saved open networks. This prevents silent connection to evil twins and KARMA-style attacks.

**Observe HTTPS.** Always verify that sites handling sensitive information display the HTTPS padlock. Be suspicious if a site you previously accessed over HTTPS is now served over HTTP. Modern browsers display prominent warnings for mixed content and missing HTTPS; do not dismiss these warnings on public networks.

**Look for certificate warnings.** If a WPA2-Enterprise or VPN connection presents an unexpected or untrusted certificate, do not accept it. This is a strong indicator of a rogue AP performing a certificate substitution attack.

### Network Administrators

**Deploy a Wireless Intrusion Detection System (WIDS).** A WIDS monitors the air continuously for management frames, maintains a database of authorized BSSIDs, and alerts on anomalies including rogue AP detection, deauthentication floods, and security configuration downgrades. Commercial WIDS solutions include Cisco Wireless LAN Controller with integrated rogue detection, Aruba Networks RFProtect, and open-source options such as Kismet with custom alerting.

**Use WPA2-Enterprise or WPA3-Enterprise with certificate pinning.** Require individual user credentials and server certificate validation for all enterprise Wi-Fi deployments. Configure clients to reject connections where the server certificate does not match an expected thumbprint or certificate authority.

**Enable 802.11w (Management Frame Protection).** Require MFP on all enterprise networks. This prevents deauthentication-based client forcing, eliminating one of the most common facilitating steps in evil twin attacks.

**Publish the official SSID and BSSID on the venue's website or signage.** Giving users a reference against which they can check their current connection is a low-cost, high-value defensive measure for public venues.

---

## VII. Real-World Incidents

**Republican National Convention Rogue AP (Cleveland, July 2016).** During the 2016 Republican National Convention, the cybersecurity firm Avast documented the presence of rogue Wi-Fi hotspots in the convention area. Attendees connected to hotspots mimicking known network names; thousands of devices were exposed. Traffic analysis by Avast researchers captured partial data from connected devices.

**Starbucks Buenos Aires (2017).** A researcher discovered that a Starbucks location in Buenos Aires had been compromised: a rogue AP was broadcasting the legitimate Starbucks SSID, and customers were connecting to it. Cryptocurrency mining scripts were injected into HTTP responses delivered to connected users — a variant of the evil twin attack that, rather than stealing credentials, used victim devices' CPUs for attacker profit.

**Australian Airline Rogue AP (July 2024).** Australian Federal Police charged an individual with operating a fake Wi-Fi network on at least one domestic commercial flight and at airports in Perth, Melbourne, and Adelaide. The rogue AP harvested email and social media credentials from travelers who connected. This case is notable as the first criminal prosecution of its type in Australia, resulting in charges under the Cybercrime Act 2001.

**GRU Operations Against Anti-Doping Organizations (2016-2018).** Russian military intelligence (GRU) officers, later identified through Dutch AIVD intelligence operations, conducted proximity-based Wi-Fi attacks against the World Anti-Doping Agency (WADA), the Organisation for the Prohibition of Chemical Weapons (OPCW), and other organizations. The attacks involved establishing rogue AP infrastructure in vehicles parked near target facilities, harvesting credentials from devices whose owners connected during the operation. Dutch authorities disrupted one such operation in April 2018 in The Hague.

**Hotel Business Center Attacks (Documented in Multiple DarkHotel Reports, 2014-2019).** The DarkHotel APT group, attributed by researchers to a South Korean actor, conducted targeted evil twin attacks against high-value guests at luxury hotels in Asia. The attacks involved compromising hotel business center networks and, in some cases, positioning rogue APs on hotel floors frequented by targeted guests. Victims who connected received software update prompts that delivered malware. The targeting was precise: the group appeared to know which guests were staying at which hotels and activated attacks only for specific individuals.

---

## VIII. Terminology Reference

**802.11:** The IEEE standard family governing Wi-Fi communications. Specific amendments are denoted by suffixes (e.g., 802.11a, 802.11n, 802.11w, 802.11ax). Core to understanding which protocol properties the evil twin attack exploits.

**802.11w (Management Frame Protection / MFP):** An amendment to 802.11 that provides cryptographic authentication of management frames, including deauthentication and disassociation frames. Mandatory in WPA3; optional but supported in WPA2.

**Access Point (AP):** A networking device that creates a Wi-Fi network, bridging wireless clients to a wired network or internet uplink.

**AES-CCMP:** Advanced Encryption Standard in Counter Mode with CBC-MAC Protocol. The cipher suite mandated by WPA2 and WPA3 for data encryption. Replaced WEP's RC4 and WPA's TKIP.

**Association:** The process by which a Wi-Fi client establishes a logical connection with an access point after authentication. The precondition for data exchange.

**Beacon frame:** A periodically broadcast 802.11 management frame containing network identification and capability information. Evil twin attacks exploit the unauthenticated nature of Beacon frames.

**BSSID (Basic Service Set Identifier):** The hardware MAC address of a Wi-Fi access point's radio interface. Uniquely identifies a physical AP; the primary discriminator between a legitimate AP and an evil twin.

**Captive portal:** A web page served to new Wi-Fi clients before granting full internet access, typically for authentication or terms acceptance. Attackers use fake captive portals to harvest credentials.

**Deauthentication frame:** An 802.11 management frame instructing a client to disconnect from an AP. Prior to 802.11w, these frames could be forged by any device in radio range.

**Dragonfly handshake:** The cryptographic exchange underlying WPA3's SAE authentication. Based on password-authenticated key exchange (PAKE) with offline-dictionary-attack resistance.

**Evil twin:** A rogue wireless access point configured to broadcast the same SSID as a legitimate network, intended to intercept victim traffic.

**HSTS (HTTP Strict Transport Security):** An HTTP response header instructing browsers to use HTTPS exclusively for a domain for a specified period. Partial defense against SSL stripping.

**hostapd:** An open-source software daemon implementing 802.11 access point functionality on Linux. The standard tool for configuring a software-defined AP, including rogue APs in penetration testing and attack scenarios.

**KARMA attack:** A rogue AP technique that responds to client Probe Requests by claiming to be whatever network the client is searching for, enabling connection to any device broadcasting Probe Requests.

**MANA attack:** An evolution of KARMA that uses directed Probe Requests and client fingerprinting to bypass operating system protections introduced against KARMA.

**Man-in-the-middle (MitM):** An attack in which the attacker secretly relays and can read or modify communications between two parties who believe they are communicating directly.

**Monitor mode:** A Wi-Fi adapter mode that allows reception of all 802.11 frames regardless of destination address. Used for passive wireless scanning and reconnaissance.

**OWE (Opportunistic Wireless Encryption):** A WPA3 mechanism providing per-session encryption on open networks without authentication, protecting against passive capture by co-joined clients.

**Preferred Network List (PNL):** A device-maintained list of previously connected Wi-Fi SSIDs. Used by KARMA-style attacks; source of automatic connection behavior that evil twins exploit.

**Probe Request:** An 802.11 management frame broadcast by a client to discover access points for networks in its Preferred Network List.

**RADIUS (Remote Authentication Dial-In User Service):** A network protocol providing centralized authentication, authorization, and accounting. Used in WPA2/WPA3-Enterprise for per-user credential validation.

**SAE (Simultaneous Authentication of Equals):** The WPA3 authentication protocol replacing PSK 4-way handshake. Uses zero-knowledge proof to prevent offline dictionary attacks.

**SSL stripping:** A MitM technique that downgrades an HTTPS connection to HTTP by intercepting the initial HTTP request before the browser establishes a TLS session.

**SSID (Service Set Identifier):** The human-readable name of a Wi-Fi network. Evil twin attacks impersonate an SSID; SSID alone is not a reliable identifier of a specific AP.

**WIDS (Wireless Intrusion Detection System):** A system that continuously monitors wireless spectrum for anomalous management frames and unauthorized access points.

**WPA2-Enterprise:** A WPA2 configuration using IEEE 802.1X authentication with individual per-user credentials and server certificate validation via a RADIUS server.

**WPA2-Personal (PSK):** A WPA2 configuration using a shared pre-shared key for all clients. Vulnerable to offline dictionary attacks; does not perform server certificate validation.

---

## IX. AP Exam Focus

The AP exam tests evil twin knowledge primarily through scenario identification and detection logic. Expect questions that describe a network scan showing two access points with the same SSID but different BSSIDs, and ask which is the rogue, or that describe an attacker's steps and ask which 802.11 property is being exploited.

Key facts to know:

- The evil twin exploits the 802.11 assumption that SSID alone identifies a network; BSSIDs are not authenticated.
- Deauthentication frames (pre-802.11w) can be forged by any in-range device to force client disconnection.
- The KARMA attack exploits Probe Requests to make a rogue AP impersonate multiple networks simultaneously.
- Detection relies primarily on BSSID comparison against a known-good list, security downgrade observation, and certificate validation failure.
- Defenses include VPN (protects traffic even after compromise), 802.11w (prevents deauth forcing), WPA2/3-Enterprise (prevents credential replication), and WIDS.
- The evil twin is accessible to low-skilled attackers; sophisticated variants (KARMA/MANA, targeted hotel attacks) require more skill.

---

## X. Further Study

**Open Security Training 2 (opensecuritytraining2.info):** The "WiFi Security" course material covers 802.11 frame structure, authentication protocols, and attack tooling in technical depth appropriate for this research reading.

**NIST SP 800-153:** "Guidelines for Securing Wireless Local Area Networks (WLANs)." Section 4 covers rogue AP detection and mitigation at the organizational level. Available at csrc.nist.gov.

**IEEE 802.11-2020 Standard:** The consolidated 802.11 specification. Sections 12 and 13 cover authentication, association, and management frame processing. Freely available through IEEE Xplore for academic institutions.

**Wikiversity — Wireless Security:** Module-based coverage of 802.11 security protocols, attack mechanisms, and countermeasures at an accessible level.

**CSIRT-MU Educational Resources (github.com/CSIRT-MU/edu-resources):** Includes exercises on wireless attack detection and network analysis applicable to evil twin identification.

**DEF CON Conference Proceedings:** The KARMA (2004) and MANA (2014) presentations are archived at defcon.org. Primary source material on the most significant evil twin attack variants.

**arXiv preprint 2302.00338:** "A Robust Certificate Management System to Prevent Evil Twin Attacks in IEEE 802.11 Networks." Academic treatment of certificate-based defenses with detailed analysis of attack and defense interaction.
