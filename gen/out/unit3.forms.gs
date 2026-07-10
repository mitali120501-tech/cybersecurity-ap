/**
 * forms.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and writes
 * gen/out/<unit>.forms.gs. Paste into script.google.com and run buildForms(). Creates one GRADED
 * Google Form quiz per topic (a "class") in your Drive, with answer keys + point values.
 */
var DATA = [
  {
    "topic": "3.1 Network Vulnerabilities and Attacks",
    "unit": 3,
    "title": "3.1 Network Vulnerabilities and Attacks - Quiz",
    "questions": [
      {
        "atom": "3.1.a",
        "type": "mcq",
        "prompt": "Which TCP/IP layer is responsible for routing packets between networks using IP addresses?",
        "options": [
          "Application layer",
          "Transport layer",
          "Internet layer",
          "Network access layer"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "The internet layer (IP) assigns addresses and routes packets between networks. The transport layer manages ports and reliability; the network access layer handles local delivery using MAC addresses."
      },
      {
        "atom": "3.1.a",
        "type": "multi",
        "prompt": "Which of the following are structural weaknesses built into TCP/IP that attackers exploit? Select ALL that apply.",
        "options": [
          "IP addresses are not authenticated",
          "DNS caches can accept forged replies",
          "TCP uses encrypted sequence numbers by default",
          "ARP operates on trust with no authentication"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "IP has no source-address verification (spoofing), DNS caches forgeable replies (poisoning), and ARP trusts any reply broadcast (ARP spoofing). TCP sequence numbers are NOT encrypted by default \u2014 that is a weakness, not a safeguard."
      },
      {
        "atom": "3.1.a",
        "type": "mcq",
        "prompt": "An attacker floods a switch with thousands of fake MAC addresses until it begins broadcasting all frames to every port. What attack is this?",
        "options": [
          "IP spoofing",
          "MAC flooding",
          "ARP poisoning",
          "DNS spoofing"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "MAC flooding exhausts the switch's CAM table, forcing it to broadcast like a hub, enabling passive sniffing of all frames."
      },
      {
        "atom": "3.1.a",
        "type": "short",
        "prompt": "What network design practice limits how far an attacker can move laterally after compromising a single internal host?",
        "options": [],
        "answer": null,
        "accept": [
          "segmentation",
          "network segmentation",
          "vlan",
          "subnetting",
          "subnet"
        ],
        "points": 1,
        "explain": "Network segmentation (VLANs, subnets with controlled routing) contains a breach to one zone, preventing a compromised host from reaching all others."
      },
      {
        "atom": "3.1.a",
        "type": "mcq",
        "prompt": "During a TCP three-way handshake, what is the correct order of messages?",
        "options": [
          "ACK, SYN, SYN-ACK",
          "SYN, ACK, SYN-ACK",
          "SYN, SYN-ACK, ACK",
          "SYN-ACK, SYN, ACK"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "The client sends SYN, the server replies SYN-ACK, the client completes with ACK. Early implementations used predictable sequence numbers, enabling session hijacking."
      },
      {
        "atom": "3.1.a",
        "type": "mcq",
        "prompt": "Which layer of the TCP/IP stack does IP spoofing primarily target?",
        "options": [
          "Application layer",
          "Transport layer",
          "Internet layer",
          "Network access layer"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "IP spoofing forges the source address field in the IP header, which lives at the internet layer. Defenses (ingress filtering) also operate at this layer."
      },
      {
        "atom": "3.1.b",
        "type": "mcq",
        "prompt": "Why can an attacker forge a DNS response over UDP more easily than they could tamper with a TCP connection?",
        "options": [
          "UDP is connectionless, so there is no handshake the resolver can use to verify the reply's origin",
          "UDP always encrypts responses",
          "UDP requires the attacker to be on the same physical cable",
          "UDP responses are digitally signed by default"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "DNS over UDP is a single stateless query/reply pair; the resolver has no session state to verify the reply actually came from the authoritative server, so a correctly-guessed forged reply is accepted."
      },
      {
        "atom": "3.1.b",
        "type": "mcq",
        "prompt": "Which THREE fields must a forged DNS reply match for a resolver to accept it as the answer to an outstanding query?",
        "options": [
          "Destination port, query domain name, transaction ID",
          "Source IP address only",
          "TTL, checksum, and MAC address",
          "HTTP status code, cookie, and referrer"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "The resolver checks the reply's transaction ID, source port (the port it sent the query from), and query name against the outstanding query before accepting the answer."
      },
      {
        "atom": "3.1.b",
        "type": "multi",
        "prompt": "Which of the following are effective defenses against DNS cache poisoning? Select ALL that apply.",
        "options": [
          "Source port randomization",
          "DNSSEC cryptographic signatures",
          "Hiding the resolver's IP address",
          "Increasing the TTL of all records to one week"
        ],
        "answer": [
          0,
          1
        ],
        "accept": [],
        "points": 2,
        "explain": "Source port randomization widens the guessing space an attacker must brute-force, and DNSSEC lets a resolver cryptographically verify a reply even if an attacker wins the UDP race. Hiding the resolver's IP and raising TTLs do not address the underlying spoofing vulnerability."
      },
      {
        "atom": "3.1.b",
        "type": "mcq",
        "prompt": "In the Kaminsky attack, why does the attacker query unique, non-existent subdomains (e.g. 1.bank.com, 2.bank.com) instead of the base domain?",
        "options": [
          "It forces the resolver to issue a fresh query to the authoritative server every time, since there is no cached answer, giving the attacker repeated chances to win the race",
          "It bypasses DNSSEC entirely",
          "It is required by the DNS protocol specification",
          "It reduces the number of packets the attacker needs to send"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "A unique subdomain guarantees a cache miss, forcing a new query-and-race cycle each time, which multiplies the attacker's opportunities to guess the transaction ID before the real reply arrives."
      },
      {
        "atom": "3.1.b",
        "type": "short",
        "prompt": "Name the DNS extension that adds cryptographic signatures so a resolver can verify a reply even if an attacker wins the UDP timing race.",
        "options": [],
        "answer": null,
        "accept": [
          "DNSSEC",
          "domain name system security extensions"
        ],
        "points": 1,
        "explain": "DNSSEC signs DNS records with a key hierarchy rooted at the DNS root zone, letting resolvers reject unsigned or incorrectly signed forged replies."
      },
      {
        "atom": "3.1.b",
        "type": "mcq",
        "prompt": "A resolver's outstanding query has tx_id=500 and source port=9000. A reply arrives with tx_id=500, port=9000, but for a different query name than was asked. What should the resolver do?",
        "options": [
          "Reject the reply as a mismatch",
          "Cache it anyway since the tx_id matches",
          "Cache it anyway since the port matches",
          "Forward it to the authoritative server for verification"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "All three fields (tx_id, port, AND query name) must match; a mismatched query name means this reply does not answer the outstanding query and must be rejected."
      },
      {
        "atom": "3.1.c",
        "type": "mcq",
        "prompt": "Why does ARP allow spoofing so easily?",
        "options": [
          "ARP requires a password for every reply",
          "ARP has no built-in authentication, so any device can send a reply and it will be trusted",
          "ARP only works over encrypted channels",
          "ARP replies must be digitally signed by the gateway"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "ARP was designed for a small trusted network in 1982 and has no cryptographic authentication \u2014 any host can send a reply (even unsolicited) and receiving hosts will update their ARP table."
      },
      {
        "atom": "3.1.c",
        "type": "mcq",
        "prompt": "An attacker wants to intercept all of a victim's internet-bound traffic on a LAN using ARP spoofing. Which two devices' ARP tables does the attacker typically poison?",
        "options": [
          "The victim's and the default gateway's",
          "Two random unrelated hosts on the network",
          "Only the DNS server's",
          "Only the victim's web browser cache"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "To intercept traffic between the victim and the internet, the attacker poisons the victim's ARP table (to point 'gateway' at the attacker) and the gateway's ARP table (to point 'victim' at the attacker), placing itself in the middle of that path."
      },
      {
        "atom": "3.1.c",
        "type": "multi",
        "prompt": "Which of the following are effective technical controls against ARP spoofing? Select ALL that apply.",
        "options": [
          "Dynamic ARP Inspection (DAI) on switches",
          "Static ARP entries for critical hosts like the gateway",
          "Renaming the Wi-Fi network's SSID",
          "Network segmentation with VLANs"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 2,
        "explain": "DAI validates ARP against a trusted binding table, static entries prevent the OS from accepting a forged update for a specific IP, and VLAN segmentation limits which hosts share a broadcast domain (and thus can spoof each other). Renaming an SSID has no effect on ARP spoofing."
      },
      {
        "atom": "3.1.c",
        "type": "mcq",
        "prompt": "Does HTTPS fully prevent damage from a successful ARP-spoofing man-in-the-middle position?",
        "options": [
          "Yes \u2014 HTTPS makes MITM positioning impossible",
          "No \u2014 HTTPS protects the confidentiality/integrity of the payload, but the attacker can still see which servers are contacted and can attempt downgrade or certificate-warning attacks",
          "No \u2014 HTTPS provides no protection at all against MITM",
          "Yes \u2014 once ARP is poisoned, HTTPS automatically re-routes traffic safely"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "HTTPS does not stop the attacker from occupying the MITM position via ARP spoofing; it limits what the attacker can do with that position (cannot read/alter the encrypted payload without detection), but metadata like destination server and connection timing remain visible, and downgrade/certificate attacks are still possible against unwary users."
      },
      {
        "atom": "3.1.c",
        "type": "short",
        "prompt": "Name the switch-level feature that validates ARP packets against a trusted IP-to-MAC binding table and drops forged ones.",
        "options": [],
        "answer": null,
        "accept": [
          "dynamic arp inspection",
          "dai"
        ],
        "points": 1,
        "explain": "Dynamic ARP Inspection (DAI) uses a trusted binding table (often built from DHCP snooping records) to validate and drop ARP packets that don't match a legitimate binding."
      },
      {
        "atom": "3.1.c",
        "type": "mcq",
        "prompt": "An ARP-watch tool observes IP 192.168.1.1 first bound to MAC aa:11, then 40 seconds later sees a reply claiming 192.168.1.1 is at MAC bb:22. How should this be classified?",
        "options": [
          "LEGIT \u2014 ARP bindings change routinely",
          "SPOOFED \u2014 a different MAC now claims an IP that was already bound to a different MAC",
          "Cannot be determined without a packet capture",
          "LEGIT \u2014 only DNS bindings can be spoofed, not ARP"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A second, different MAC claiming an already-bound IP is exactly the ARP spoofing signature that arpwatch-style tools flag."
      },
      {
        "atom": "3.1.d",
        "type": "mcq",
        "prompt": "What NIC setting must a capture tool typically use to see traffic not addressed to its own MAC address?",
        "options": [
          "Promiscuous mode",
          "Airplane mode",
          "DHCP mode",
          "Bridge mode"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "Promiscuous mode tells the network stack to accept and process every frame the NIC physically receives, not just frames addressed to its own MAC \u2014 necessary for a capture tool to see traffic beyond its own."
      },
      {
        "atom": "3.1.d",
        "type": "mcq",
        "prompt": "What is the difference between a capture filter and a display filter in a tool like Wireshark?",
        "options": [
          "A capture filter determines what is recorded at all; a display filter narrows the view of what was already captured",
          "They are the same thing with different names",
          "A display filter determines what is recorded; a capture filter only changes colors",
          "Capture filters only work on Windows"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "A capture filter is applied before/during capture and discards non-matching packets permanently; a display filter is applied afterward to a full capture and only changes what is shown, not what was recorded."
      },
      {
        "atom": "3.1.d",
        "type": "multi",
        "prompt": "Which of the following protocols send credentials in plaintext, making them fully readable in a packet capture? Select ALL that apply.",
        "options": [
          "Telnet",
          "HTTPS",
          "FTP (control channel)",
          "SSH"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Telnet and FTP's control channel send authentication data in cleartext. HTTPS and SSH both encrypt the connection, so credentials are not readable in a capture."
      },
      {
        "atom": "3.1.d",
        "type": "mcq",
        "prompt": "On a fully switched (non-hub) network, which technique lets an attacker still see another host's traffic without physical access to a SPAN port?",
        "options": [
          "ARP spoofing to redirect the victim's traffic through the attacker's machine",
          "Simply plugging into any switch port",
          "Changing their own IP address",
          "Renaming their hostname"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "A switch normally isolates traffic to the correct destination port; ARP spoofing (3.1.c) tricks two hosts into routing traffic through the attacker, restoring visibility that switching would otherwise prevent."
      },
      {
        "atom": "3.1.d",
        "type": "short",
        "prompt": "Name the legitimate switch feature, intended for monitoring tools, that copies traffic from one or more ports to a monitoring port \u2014 and which becomes a risk if granted to the wrong party.",
        "options": [],
        "answer": null,
        "accept": [
          "port mirroring",
          "span port",
          "span",
          "mirror port"
        ],
        "points": 1,
        "explain": "Port mirroring (a SPAN port) duplicates traffic to a monitoring port for legitimate analysis; if misconfigured or given to an unauthorized party, it enables unauthorized sniffing."
      },
      {
        "atom": "3.1.d",
        "type": "mcq",
        "prompt": "A capture log entry shows TCP port 443 traffic to a banking site with payload described only as encrypted binary data. What should an analyst conclude?",
        "options": [
          "No credential can be extracted from this capture because TLS encrypts the payload",
          "The password is visible if you look closely enough",
          "Port 443 is always cleartext",
          "This is definitely a Telnet session"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "Port 443 (HTTPS) encrypts the payload end-to-end; even if login data is being transmitted, the captured bytes are unreadable ciphertext without the decryption key."
      }
    ]
  },
  {
    "topic": "3.2 Protecting Networks: Managerial & Wireless Security",
    "unit": 3,
    "title": "3.2 Protecting Networks: Managerial & Wireless Security - Quiz",
    "questions": [
      {
        "atom": "3.2.a",
        "type": "mcq",
        "prompt": "Which cipher suite does WPA2 use to provide both confidentiality and data integrity?",
        "options": [
          "RC4-TKIP",
          "DES-CBC",
          "AES-CCMP",
          "3DES-ECB"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "WPA2 uses AES in Counter Mode with CBC-MAC (CCMP), replacing the broken RC4-based WEP and TKIP."
      },
      {
        "atom": "3.2.a",
        "type": "mcq",
        "prompt": "What is the primary security advantage of WPA3-SAE over WPA2-PSK?",
        "options": [
          "WPA3 uses a longer password by default",
          "WPA3-SAE prevents offline dictionary attacks against captured handshakes",
          "WPA3 does not require any password",
          "WPA3 uses RC4, which is faster"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "SAE uses a zero-knowledge proof so captured handshake traffic cannot be used for offline brute-force or dictionary attacks."
      },
      {
        "atom": "3.2.a",
        "type": "mcq",
        "prompt": "A student says 'I hid my SSID so attackers cannot find my network.' What is wrong with this reasoning?",
        "options": [
          "Nothing is wrong; hidden SSIDs are invisible to all scanners",
          "Hidden SSIDs still appear in probe responses and any passive scanner reveals them",
          "SSID hiding increases encryption strength",
          "SSID hiding is only available on WPA3"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "SSID hiding is security theater. Probe responses expose the network name to any passive wireless scanner in seconds."
      },
      {
        "atom": "3.2.a",
        "type": "multi",
        "prompt": "Select ALL configuration choices that represent best practice for a school Wi-Fi network.",
        "options": [
          "Use WPA2-AES or WPA3 for the student SSID",
          "Use WEP for legacy device compatibility",
          "Isolate guest devices on a separate VLAN",
          "Keep AP firmware updated to patch protocol vulnerabilities"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "WPA2-AES/WPA3, VLAN isolation, and firmware updates are best practice. WEP is completely broken and must not be used."
      },
      {
        "atom": "3.2.a",
        "type": "mcq",
        "prompt": "Which WPA2 mode requires individual credentials via a RADIUS server and is preferred for corporate environments?",
        "options": [
          "WPA2-PSK (Personal)",
          "WPA2-EAP (Enterprise)",
          "WPA2-TKIP",
          "WPA2-OWE"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "WPA2-Enterprise uses 802.1X and a RADIUS server so each user or device has individual credentials and accountability."
      },
      {
        "atom": "3.2.a",
        "type": "short",
        "prompt": "Name the WPA3 property that ensures compromising today's session key cannot decrypt previously captured sessions.",
        "options": [],
        "answer": null,
        "accept": [
          "forward secrecy",
          "perfect forward secrecy",
          "pfs",
          "forward secret"
        ],
        "points": 1,
        "explain": "Forward secrecy ensures each session derives fresh keys; past captured sessions remain protected even if the current key is exposed."
      },
      {
        "atom": "3.2.b",
        "type": "mcq",
        "prompt": "What distinguishes a managerial (administrative) control from a technical control?",
        "options": [
          "Managerial controls are always more expensive",
          "Managerial controls are policies/procedures enforced through training and process, not automatically by hardware or software",
          "Managerial controls only apply to physical security",
          "There is no meaningful difference"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Managerial controls are documented policies and processes governing human behavior, backed by training and review, rather than something enforced automatically by a technical mechanism."
      },
      {
        "atom": "3.2.b",
        "type": "mcq",
        "prompt": "An organization requires new employees to sign a document defining permitted and prohibited use of company systems. What is this document called?",
        "options": [
          "Acceptable Use Policy (AUP)",
          "Firewall configuration",
          "Access control list",
          "Badge access log"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "An Acceptable Use Policy (AUP) defines what employees are and are not permitted to do with organizational systems and data."
      },
      {
        "atom": "3.2.b",
        "type": "multi",
        "prompt": "Which of the following are examples of managerial controls? Select ALL that apply.",
        "options": [
          "A documented least-privilege access review process",
          "A locked server room door",
          "Annual security awareness training",
          "A firewall rule blocking a malicious IP"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "A documented access-review process and awareness training are both policy/process-driven managerial controls. The locked door is a physical control, and the firewall rule is a technical control."
      },
      {
        "atom": "3.2.b",
        "type": "mcq",
        "prompt": "Why is 'privilege creep' a problem that a least-privilege policy specifically addresses?",
        "options": [
          "It refers to accounts gradually accumulating unnecessary access rights over time without review",
          "It refers to passwords getting weaker over time",
          "It only affects physical badge access, not digital accounts",
          "It is a technical vulnerability in firewalls"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "Privilege creep happens when access rights accumulate as employees change roles without being revoked; a documented least-privilege review policy catches and corrects this over time."
      },
      {
        "atom": "3.2.b",
        "type": "short",
        "prompt": "Name the recurring managerial control that teaches employees to recognize social engineering and follow security policy, often including simulated phishing emails.",
        "options": [],
        "answer": null,
        "accept": [
          "security awareness training",
          "awareness training",
          "security training"
        ],
        "points": 1,
        "explain": "Security awareness training is a recurring program (often annual, with phishing simulations) that changes employee behavior through education and reinforcement."
      },
      {
        "atom": "3.2.b",
        "type": "mcq",
        "prompt": "A badge reader that requires a PIN and physical badge to open a data center door \u2014 is this a technical or physical control?",
        "options": [
          "Physical \u2014 it restricts physical access to a space, regardless of using electronic components",
          "Technical \u2014 anything involving electronics is automatically technical",
          "Managerial \u2014 it requires an employee to remember a PIN",
          "None of the above"
        ],
        "answer": 0,
        "accept": [],
        "points": 1,
        "explain": "Classification depends on what the control restricts (physical access to a space), not on whether it involves electronic components \u2014 this is a physical control."
      },
      {
        "atom": "3.2.c",
        "type": "mcq",
        "prompt": "What is the core justification for defense in depth (layered defense)?",
        "options": [
          "It is required by law in every jurisdiction",
          "Every individual control has weaknesses or can be misconfigured, so no single control should be relied on alone",
          "It reduces the total number of controls an organization needs",
          "It guarantees an attacker can never succeed"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Because every control has known or undiscovered weaknesses, or can be misconfigured, defense in depth ensures a single failure does not cause a full compromise."
      },
      {
        "atom": "3.2.c",
        "type": "mcq",
        "prompt": "Endpoint antivirus/EDR software installed on individual employee laptops belongs to which defense-in-depth layer?",
        "options": [
          "Perimeter",
          "Host",
          "Data",
          "Human"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Host-layer controls protect the individual device itself, assuming outer layers (perimeter, network) may fail."
      },
      {
        "atom": "3.2.c",
        "type": "multi",
        "prompt": "Which of the following are examples of network-layer controls (as distinct from perimeter or host)? Select ALL that apply.",
        "options": [
          "VLAN segmentation separating departments",
          "WPA3 wireless security protocol",
          "A border firewall at the internet gateway",
          "Full-disk encryption on a laptop"
        ],
        "answer": [
          0,
          1
        ],
        "accept": [],
        "points": 2,
        "explain": "VLAN segmentation and WPA3 both operate inside the internal network to limit lateral movement and secure the wireless segment. The border firewall is perimeter-layer, and full-disk encryption is data-layer."
      },
      {
        "atom": "3.2.c",
        "type": "mcq",
        "prompt": "Why does the human/managerial layer 'span' all the other layers rather than sitting at one specific point?",
        "options": [
          "It only applies to physical security",
          "It keeps every technical layer correctly configured, monitored, and improved, and catches what automated controls miss",
          "It replaces the need for any technical controls",
          "It only matters during an active breach"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Policy, training, and process (the human/managerial layer) reinforce and maintain every technical layer, and often catch things automated tools miss, such as an employee reporting a phishing email."
      },
      {
        "atom": "3.2.c",
        "type": "short",
        "prompt": "Name the layer that protects data itself (e.g., via encryption) regardless of which device or network segment it is currently on.",
        "options": [],
        "answer": null,
        "accept": [
          "data layer",
          "data"
        ],
        "points": 1,
        "explain": "The data layer is the innermost layer \u2014 even if every outer layer fails, strong data-layer controls like encryption can still prevent stolen data from being usable."
      },
      {
        "atom": "3.2.c",
        "type": "mcq",
        "prompt": "An organization deploys only a single, very strong perimeter firewall and no other controls. What is the main risk of this approach?",
        "options": [
          "None \u2014 a strong enough single control is always sufficient",
          "Different attack vectors (e.g., ARP spoofing on the internal network, phishing) bypass the perimeter entirely, so a single control leaves other layers completely undefended",
          "Firewalls are technically incapable of stopping any attacks",
          "It costs more than layered defenses"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A single control, however strong, only addresses the attack vectors it specifically covers; other vectors (internal MITM, social engineering, compromised devices) require controls at other layers entirely."
      }
    ]
  },
  {
    "topic": "3.3 Protecting Networks: Segmentation",
    "unit": 3,
    "title": "3.3 Protecting Networks: Segmentation - Quiz",
    "questions": [
      {
        "atom": "3.3.a",
        "type": "mcq",
        "prompt": "A host on VLAN 10 wants to send data to a host on VLAN 20. What device must the traffic pass through?",
        "options": [
          "A hub",
          "A router or layer-3 switch",
          "Another VLAN-tagged host",
          "The same switch port"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "VLANs are separate broadcast domains. Traffic crossing VLANs must pass through a router (inter-VLAN routing) where firewall rules are applied."
      },
      {
        "atom": "3.3.a",
        "type": "multi",
        "prompt": "Which of the following are TRUE about VLANs? Select ALL that apply.",
        "options": [
          "VLANs are logical, not physical, separations",
          "A single switch can host multiple VLANs simultaneously",
          "VLANs prevent all forms of attack with no additional configuration",
          "Broadcast traffic on one VLAN is not visible to hosts on a different VLAN"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "VLANs are logical, one switch supports many, and broadcasts are confined per VLAN. VLANs alone do not prevent attacks \u2014 firewall rules at the routing boundary are also required."
      },
      {
        "atom": "3.3.a",
        "type": "mcq",
        "prompt": "An attacker compromises a guest device on the visitor VLAN. The corporate file server is on the server VLAN. Assuming correct VLAN configuration and restrictive firewall rules, what can the attacker reach from the guest device?",
        "options": [
          "The file server and all other internal servers",
          "Only devices on the same guest VLAN; the file server is unreachable",
          "Any device on any VLAN because they share the same switch",
          "Only trunk ports"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Segmentation confines the attacker to their VLAN. The file server is in a different VLAN and the router/firewall blocks cross-VLAN access to internal servers from the guest VLAN."
      },
      {
        "atom": "3.3.a",
        "type": "mcq",
        "prompt": "What is the purpose of a trunk port?",
        "options": [
          "To block all VLAN traffic",
          "To connect an end-user workstation to exactly one VLAN",
          "To carry 802.1Q-tagged frames for multiple VLANs on a single physical link",
          "To assign IP addresses to hosts"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Trunk ports carry frames tagged with VLAN IDs (802.1Q), allowing multiple VLANs to share an uplink between a switch and a router."
      },
      {
        "atom": "3.3.a",
        "type": "short",
        "prompt": "Name the attack technique where an intruder who has compromised one host attempts to reach additional hosts deeper in the network.",
        "options": [],
        "answer": null,
        "accept": [
          "lateral movement",
          "lateral",
          "pivoting",
          "hopping"
        ],
        "points": 1,
        "explain": "Lateral movement (also called pivoting) is the technique of moving from one compromised host to another. Segmentation limits it by requiring the attacker to break through a new access control boundary at each VLAN boundary."
      },
      {
        "atom": "3.3.b",
        "type": "mcq",
        "prompt": "What is the core paradigm of a Zero Trust Architecture (ZTA)?",
        "options": [
          "Trust but verify internal hosts based on their physical network connection",
          "Implicit trust is granted once a device successfully authenticates to the VPN",
          "Never trust, always verify, regardless of where the connection request originates",
          "Trust all devices connected to the internal Management VLAN"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Zero Trust assumes that all network traffic is untrusted by default, whether it originates from outside the perimeter or inside the local network. It requires explicit, continuous verification."
      },
      {
        "atom": "3.3.b",
        "type": "multi",
        "prompt": "Which of the following are core practices of a Zero Trust Network Architecture? Select ALL that apply.",
        "options": [
          "Verifying device health and compliance posture before granting resource access",
          "Permitting unlimited lateral movement within the server VLAN",
          "Using microsegmentation to limit the blast radius of a breach",
          "Granting broad access privileges based on physical location in the office"
        ],
        "answer": [
          0,
          2
        ],
        "accept": [],
        "points": 2,
        "explain": "Zero Trust relies on explicit posture verification and microsegmentation. It removes implicit trust based on network location or physical presence, and blocks unrestricted lateral movement."
      },
      {
        "atom": "3.3.b",
        "type": "mcq",
        "prompt": "In a Private VLAN (PVLAN) setup, what type of port is completely blocked from communicating with any other ports in the same PVLAN, except for promiscuous ports?",
        "options": [
          "Community port",
          "Isolated port",
          "Trunk port",
          "Secondary port"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Isolated ports in a Private VLAN cannot communicate with other isolated ports or community ports. They can only send and receive traffic from promiscuous ports (typically routers or gateways)."
      },
      {
        "atom": "3.3.b",
        "type": "short",
        "prompt": "Name the security technique that applies fine-grained security policies to individual hosts or workloads, treating each device as its own isolated boundary to limit lateral movement.",
        "options": [],
        "answer": null,
        "accept": [
          "microsegmentation",
          "micro-segmentation",
          "micro segmentation"
        ],
        "points": 1,
        "explain": "Microsegmentation divides the network into fine-grained zones, down to individual hosts or application containers, to prevent unauthorized east-west (lateral) traffic."
      }
    ]
  },
  {
    "topic": "3.4 Protecting Networks: Firewalls",
    "unit": 3,
    "title": "3.4 Protecting Networks: Firewalls - Quiz",
    "questions": [
      {
        "atom": "3.4.a",
        "type": "mcq",
        "prompt": "A firewall examines each packet independently without remembering previous packets. Which type is this?",
        "options": [
          "Stateful firewall",
          "Stateless (packet-filter) firewall",
          "Application-layer firewall",
          "Intrusion detection system"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A stateless (packet-filter) firewall evaluates each packet in isolation using only header fields, with no memory of prior packets or connections."
      },
      {
        "atom": "3.4.a",
        "type": "mcq",
        "prompt": "Which data structure does a stateful firewall use to recognize legitimate return traffic?",
        "options": [
          "Routing table",
          "ARP cache",
          "Connection-tracking table",
          "MAC address table"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "The connection-tracking table records active sessions (source/destination IP, ports, protocol, state). Return packets matching an established entry are automatically permitted."
      },
      {
        "atom": "3.4.a",
        "type": "multi",
        "prompt": "Select ALL fields a stateless packet-filter firewall can use in its rules.",
        "options": [
          "Source IP address",
          "Destination port number",
          "TCP connection state (ESTABLISHED)",
          "Protocol (TCP/UDP)"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Stateless firewalls operate on header fields: source/destination IP, port numbers, and protocol. They cannot inspect TCP connection state because they track no state."
      },
      {
        "atom": "3.4.a",
        "type": "mcq",
        "prompt": "An attacker sends a TCP packet with the ACK flag set, spoofing a session that was never established. A stateful firewall will:",
        "options": [
          "Forward it because ACK packets are always allowed",
          "Drop it because no matching session exists in the connection-tracking table",
          "Forward it because the destination port matches a permit rule",
          "Drop it because ACK packets are never allowed inbound"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A stateful firewall checks whether the packet belongs to a tracked session. An ACK for a session not in the table is dropped as an unsolicited or spoofed packet."
      },
      {
        "atom": "3.4.a",
        "type": "short",
        "prompt": "Name the three-packet exchange that a stateful firewall uses to detect the start of a legitimate TCP connection.",
        "options": [],
        "answer": null,
        "accept": [
          "three-way handshake",
          "SYN SYN-ACK ACK",
          "TCP handshake",
          "syn synack ack"
        ],
        "points": 1,
        "explain": "The TCP three-way handshake (SYN, SYN-ACK, ACK) establishes a connection. Stateful firewalls track this sequence to know when a session is legitimately open."
      },
      {
        "atom": "3.4.a",
        "type": "mcq",
        "prompt": "Which scenario BEST justifies using a stateless firewall instead of a stateful one?",
        "options": [
          "Protecting an internal database server from spoofed packets",
          "High-throughput edge router where simple IP/port rules and raw speed are the priority",
          "Filtering encrypted HTTPS traffic for malware",
          "Tracking which users are currently logged in to the network"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Stateless firewalls excel where raw throughput matters and simple permit/deny rules are sufficient \u2014 such as high-speed edge routers. Richer inspection requires stateful or application-layer firewalls."
      },
      {
        "atom": "3.4.b",
        "type": "mcq",
        "prompt": "A firewall ACL evaluates a packet against its rule list. Which rule's action is applied?",
        "options": [
          "The last rule that matches",
          "The rule with the most specific source address",
          "The first rule (top to bottom) that matches",
          "All matching rules, combined"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "ACLs use first-match-wins: evaluation stops at the first rule whose conditions match the packet, regardless of any later rules that might also match."
      },
      {
        "atom": "3.4.b",
        "type": "mcq",
        "prompt": "A packet reaches the bottom of an ACL without matching any explicit rule. What happens?",
        "options": [
          "It is allowed by default",
          "It is dropped by the implicit deny",
          "The firewall crashes",
          "It is queued for manual review"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "A well-formed ACL ends with an implicit (or explicit) deny-all rule. Unmatched traffic is dropped by default."
      },
      {
        "atom": "3.4.b",
        "type": "multi",
        "prompt": "Select ALL fields a typical ACL rule matches on.",
        "options": [
          "Source IP/subnet",
          "Destination port",
          "Protocol (TCP/UDP)",
          "The packet's payload text"
        ],
        "answer": [
          0,
          1,
          2
        ],
        "accept": [],
        "points": 3,
        "explain": "ACL rules match header fields: source, destination, port, and protocol. Inspecting payload content is beyond a basic ACL (that is application-layer inspection)."
      },
      {
        "atom": "3.4.b",
        "type": "mcq",
        "prompt": "An admin places 'allow TCP any any port 22' as rule 1, then 'deny TCP 203.0.113.0 to 10.0.1.10 port 22' as rule 4. What happens to traffic from 203.0.113.0 to port 22?",
        "options": [
          "It is denied, because rule 4 is more specific",
          "It is allowed, because rule 1 matches first and rule 4 is shadowed",
          "The firewall evaluates both rules and denies since deny takes priority",
          "It depends on which rule was written most recently"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Rule 1 is broader and matches first, so its allow action applies. Rule 4 is unreachable (shadowed) for that traffic \u2014 specificity does not override rule order."
      },
      {
        "atom": "3.4.b",
        "type": "short",
        "prompt": "Name the anomaly where a broad rule earlier in an ACL makes a more specific rule below it unreachable.",
        "options": [],
        "answer": null,
        "accept": [
          "shadowing",
          "rule shadowing",
          "shadowed rule"
        ],
        "points": 1,
        "explain": "Rule shadowing: an earlier, broader-matching rule prevents a later, more specific rule from ever being evaluated."
      },
      {
        "atom": "3.4.b",
        "type": "mcq",
        "prompt": "What is the safest general pattern for ordering ACL rules?",
        "options": [
          "Broadest allow rules first, specific denies last",
          "Most specific rules (denies/exceptions) first, general allows next, implicit deny-all last",
          "Alphabetical order by source IP",
          "Order does not matter if the rule set is small"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Placing specific exceptions and denies before general allow rules prevents shadowing and keeps the default-deny posture intact."
      }
    ]
  },
  {
    "topic": "3.5 Detecting Network Attacks",
    "unit": 3,
    "title": "3.5 Detecting Network Attacks - Quiz",
    "questions": [
      {
        "atom": "3.5.a",
        "type": "mcq",
        "prompt": "An IDS raises an alert on a packet that turns out to be a legitimate network scanner run by the IT team. This outcome is called a:",
        "options": [
          "True positive",
          "False negative",
          "False positive",
          "True negative"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "The sensor fired (positive) but the traffic was benign (false). That is a false positive \u2014 wasted analyst effort but no missed attack."
      },
      {
        "atom": "3.5.a",
        "type": "mcq",
        "prompt": "Which statement BEST distinguishes an IPS from an IDS?",
        "options": [
          "An IPS uses anomaly detection; an IDS uses signatures.",
          "An IPS can drop malicious packets in real time; an IDS only generates alerts.",
          "An IDS monitors host logs; an IPS monitors network traffic.",
          "An IPS is deployed outside the firewall; an IDS is deployed inside."
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "The defining difference is action: IDS is passive (alerts only); IPS is inline and can block traffic before it reaches the target."
      },
      {
        "atom": "3.5.a",
        "type": "multi",
        "prompt": "Select ALL true statements about signature-based detection.",
        "options": [
          "It can detect zero-day exploits that have no known signature.",
          "It requires the signature database to be kept current.",
          "It matches traffic against patterns of known attacks.",
          "It typically has a lower false-positive rate than anomaly detection for known attacks."
        ],
        "answer": [
          1,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Signatures must be updated (1), work by pattern matching (2), and are precise for known attacks (3). Zero-days have no signature, so option 0 is false."
      },
      {
        "atom": "3.5.a",
        "type": "mcq",
        "prompt": "A real attack passes through the IDS without triggering any alert. This is called a:",
        "options": [
          "True positive",
          "False positive",
          "True negative",
          "False negative"
        ],
        "answer": 3,
        "accept": [],
        "points": 1,
        "explain": "The sensor said benign (negative) but the traffic was an attack (false) \u2014 a false negative, the most dangerous outcome."
      },
      {
        "atom": "3.5.a",
        "type": "short",
        "prompt": "Name the detection method that builds a behavioral baseline of normal activity and alerts on deviations \u2014 even for attacks with no known signature.",
        "options": [],
        "answer": null,
        "accept": [
          "anomaly",
          "anomaly-based",
          "anomaly based",
          "behavior",
          "behavioral",
          "heuristic"
        ],
        "points": 1,
        "explain": "Anomaly-based (behavioral) detection learns a normal baseline and flags statistical deviations, making it capable of catching novel attacks."
      },
      {
        "atom": "3.5.b",
        "type": "mcq",
        "prompt": "Which data source summarizes a conversation (endpoints, ports, protocol, byte counts) WITHOUT storing packet payload?",
        "options": [
          "Full packet capture (pcap)",
          "A flow record (NetFlow)",
          "A signature database",
          "A connection-tracking table"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Flow records summarize a conversation's metadata without payload, making them far cheaper to store and query at scale than full packet capture."
      },
      {
        "atom": "3.5.b",
        "type": "mcq",
        "prompt": "A host normally sends a few MB per day and suddenly uploads several GB to an external server overnight. This is a classic indicator of:",
        "options": [
          "Beaconing",
          "Data exfiltration",
          "Rule shadowing",
          "A false positive"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "An abnormal spike in outbound data volume, especially to an external destination, is a strong exfiltration indicator \u2014 volume alone is the signal, no payload inspection required."
      },
      {
        "atom": "3.5.b",
        "type": "mcq",
        "prompt": "Malware checking in with a command-and-control server at exact 60-second intervals is exhibiting:",
        "options": [
          "Baselining",
          "Beaconing",
          "Rule shadowing",
          "A true negative"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Regular, machine-precise timing (as opposed to irregular human-driven traffic) is the hallmark of beaconing malware."
      },
      {
        "atom": "3.5.b",
        "type": "multi",
        "prompt": "Select ALL indicators that traffic analysis (not signature matching) is well suited to catch.",
        "options": [
          "Unusual destination port for a host",
          "A known malware file hash",
          "A data-volume spike outside business hours",
          "Beaconing at regular intervals"
        ],
        "answer": [
          0,
          2,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Port anomalies, volume spikes, and beaconing are all traffic-pattern indicators. A known file hash match is signature-based detection, not traffic analysis."
      },
      {
        "atom": "3.5.b",
        "type": "short",
        "prompt": "Name the process of recording a host's typical traffic pattern (volume, ports, timing) so deviations can later be detected.",
        "options": [],
        "answer": null,
        "accept": [
          "baselining",
          "baseline",
          "establishing a baseline"
        ],
        "points": 1,
        "explain": "Baselining establishes the 'normal' profile that anomaly detection compares current traffic against."
      },
      {
        "atom": "3.5.b",
        "type": "mcq",
        "prompt": "Why do most enterprise monitoring pipelines rely on flow records rather than full packet capture for day-to-day analysis?",
        "options": [
          "Flow records are more secure than packet captures",
          "Flow records are far cheaper to store and query at scale",
          "Packet capture cannot see TCP ports",
          "Flow records include the full payload, which is more useful"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Full packet capture is precise but storage- and search-expensive at scale; flow records trade payload detail for cost efficiency, which suits continuous monitoring."
      },
      {
        "atom": "3.5.c",
        "type": "mcq",
        "prompt": "Which NIST SP 800-61 phase involves isolating an infected host from the network WITHOUT yet removing the malware?",
        "options": [
          "Identification",
          "Containment",
          "Eradication",
          "Recovery"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Containment stops the incident from spreading (e.g., isolating a host) before the root cause is removed in Eradication."
      },
      {
        "atom": "3.5.c",
        "type": "mcq",
        "prompt": "Put in order: which phase comes immediately AFTER Containment?",
        "options": [
          "Preparation",
          "Identification",
          "Eradication",
          "Lessons Learned"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "The canonical order is Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned \u2014 Eradication follows Containment."
      },
      {
        "atom": "3.5.c",
        "type": "multi",
        "prompt": "Select ALL reasons eradicating malware BEFORE containment is a mistake.",
        "options": [
          "It can tip off the attacker before the host is isolated",
          "The host may be immediately reinfected from another compromised host on the same network",
          "It skips the Preparation phase entirely",
          "It removes the root cause before the spread is stopped"
        ],
        "answer": [
          0,
          1,
          3
        ],
        "accept": [],
        "points": 3,
        "explain": "Eradicating before containing risks tipping off the attacker, reinfection from the still-connected network, and generally removes the cause before the spread is controlled. It has nothing to do with skipping Preparation."
      },
      {
        "atom": "3.5.c",
        "type": "mcq",
        "prompt": "A team documents a full incident timeline and updates its response plan afterward. Which phase is this?",
        "options": [
          "Recovery",
          "Eradication",
          "Lessons Learned",
          "Identification"
        ],
        "answer": 2,
        "accept": [],
        "points": 1,
        "explain": "Lessons Learned (Post-Incident Activity) is the closing phase: documenting what happened and updating the plan/tools/training."
      },
      {
        "atom": "3.5.c",
        "type": "short",
        "prompt": "Name the NIST publication that defines the six-phase incident response lifecycle used in this course.",
        "options": [],
        "answer": null,
        "accept": [
          "nist sp 800-61",
          "800-61",
          "sp 800-61",
          "nist 800-61"
        ],
        "points": 1,
        "explain": "NIST Special Publication 800-61, 'Computer Security Incident Handling Guide,' defines the standard IR lifecycle."
      },
      {
        "atom": "3.5.c",
        "type": "mcq",
        "prompt": "Which phase happens continuously BEFORE any incident occurs, and includes writing the IR plan and running tabletop exercises?",
        "options": [
          "Identification",
          "Preparation",
          "Containment",
          "Recovery"
        ],
        "answer": 1,
        "accept": [],
        "points": 1,
        "explain": "Preparation is ongoing readiness work done before any incident \u2014 plans, roles, tooling, and rehearsal."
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
