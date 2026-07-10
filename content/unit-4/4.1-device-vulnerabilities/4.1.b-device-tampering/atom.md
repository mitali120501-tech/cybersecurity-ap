# 4.1.b — Device tampering and physical compromise

> **Unit 4 · 4.1 Device Vulnerabilities and Attacks**
> **AP Learning Objective(s):** 4.1.B
> **Course skill(s):** Analyze Risk

## Learning objective (student-facing)
By the end of this atom you can identify physical security threats (including hardware keyloggers, malicious USB drop attacks, and unauthorized physical access), explain how physical compromise bypasses logical network defenses, and analyze strategies to mitigate device tampering.

## Lesson
The fundamental rule of hardware security is simple: *if an attacker has physical access to your device, it is no longer your device.* Logical controls—such as passwords, firewalls, and network access lists—assume that the physical chassis of the machine is secure. If an adversary can touch a computer, plug a device into it, or open its case, they can bypass almost every software-based defense. 

### Common Physical Attacks
Physical compromise does not always involve stealing the entire machine. Often, it involves subtle hardware modifications that intercept data or execute unauthorized commands.

*   **Keystroke Injection (USB Rubber Ducky):** A standard USB drive is recognized by the operating system as storage. However, a keystroke injection tool (often called a "USB Rubber Ducky") is programmed to mimic a USB keyboard. When plugged in, the computer immediately trusts the device as a typing human. The device then types out scripted commands at hundreds of words per minute—opening a terminal, downloading and executing malware, and exfiltrating data. Because it acts as a keyboard, antivirus software does not block the "typing," allowing it to bypass logical security controls.
*   **Hardware Keyloggers:** A hardware keylogger is a tiny adapter connected inline between the keyboard cable and the computer's USB port. It intercepts every electric signal from the keyboard and logs the letters typed (including passwords, emails, and credit card numbers) to its own internal storage. Because the keylogger functions entirely in hardware before the signals reach the operating system, no software-based malware scanner or antivirus can detect it. The attacker recovers the logs by returning later to retrieve the device.
*   **Offline Storage Access:** If a computer is stolen or left unattended, an attacker can simply remove the hard drive or boot the machine from a portable USB drive running a live Linux operating system. By booting into an alternative operating system, they bypass the local Windows or macOS password prompt entirely and read all user files directly from the drive.
*   **Cold Boot Attacks:** When a computer is powered off, the contents of its random-access memory (RAM) do not disappear instantly; they degrade over several seconds or minutes. In a cold boot attack, an attacker sprays the memory chips with a chemical coolant (like compressed air held upside down) to freeze them, then quickly transfers the physical RAM module to another machine. This preserves the memory state, allowing the attacker to extract cryptographic keys or passwords that were recently loaded in RAM.

### Bypassing Logical Controls
Security policies often focus heavily on preventing remote network attacks, leaving physical ports unguarded. A physical attacker takes advantage of this asymmetric trust:
1.  **Implicit Hardware Trust:** Operating systems are built to plug-and-play. They automatically load drivers for keyboards, mice, and network adapters without requiring administrator privileges.
2.  **Lack of Boot Integrity:** Unless configured otherwise, a computer will gladly boot from whichever storage device is connected, allowing a live USB to override the installed operating system and its active protections.

### Physical and Logical Mitigations
Defending against physical tampering requires combining physical barriers with cryptographic logical controls.

*   **BIOS/UEFI Hardening:** You should set a password on the system BIOS/UEFI to prevent unauthorized changes, and disable the option to boot from external media (USB, DVD, or Network). This forces the machine to only boot the trusted internal operating system.
*   **Full Disk Encryption (FDE):** FDE (using tools like BitLocker or LUKS) encrypts the entire hard drive, including the operating system files. If an attacker removes the drive or boots from a USB, they cannot read the files without the decryption key. FDE is typically bound to a **Trusted Platform Module (TPM)**—a specialized security chip on the motherboard that verifies the boot files haven't been tampered with before releasing the decryption key.
*   **Port Blocking and Physical Locks:** Port blockers are physical plastic inserts locked into unused USB or Ethernet ports to prevent malicious devices from being inserted. Workstations can be locked to desks with security cables, and servers must be locked inside server racks with chassis intrusion switches that alert administrators if the case is opened.
*   **User Training (USB Drop Awareness):** Attackers often scatter malicious USB drives in office parking lots or lobbies, hoping an employee will find one and plug it into a work computer out of curiosity. Training employees to never plug untrusted media into their devices is a crucial human defense.

## Key terms
- **Device tampering** — unauthorized physical modification or interception of a device to compromise its security.
- **USB Rubber Ducky** — a keystroke injection tool disguised as a standard USB flash drive that executes pre-programmed commands by mimicking a keyboard.
- **Hardware keylogger** — a physical device connected between a keyboard and computer that records all keystrokes.
- **Full Disk Encryption (FDE)** — a cryptographic method that encrypts all data on a storage drive, including the operating system, protecting it from offline reading if the drive is stolen.
- **Trusted Platform Module (TPM)** — a dedicated microchip on the motherboard designed to secure hardware by integrating cryptographic keys and verifying boot sequence integrity.
- **Port blockers** — physical inserts placed into unused external ports (like USB or Ethernet) to prevent unauthorized devices from being plugged in.

## Common misconceptions
- "Operating system passwords protect my data if my laptop is stolen." → Bypassed. An attacker can remove the hard drive and read it on another system, or boot from a Linux USB to browse files, unless Full Disk Encryption (FDE) is enabled.
- "Antivirus software will block malicious USB keyboard emulators." → Antivirus scans files, but a USB Rubber Ducky acts as a keyboard. The OS trusts it as a typing human, meaning it bypasses software-level malware scans unless specific USB device whitelisting is active.

## Try it
- **Simulation:** open `sim.html` (offline). Goal: Detect physical tampering anomalies on a corporate workstation network and deploy physical/logical mitigations.
- **Coding problem:** `problem/` — Parse a hardware system audit log to detect physical security events (chassis intrusion, unauthorized USB device insertion).
- **Quiz:** `quiz.yaml` (self-check; also generated into a Google Form).

## Sources (local / vendor / rebuilt)
- Deep: Open Security Training (hardware security modules) — rebuilt as original prose above.
- Reference: GeeksforGeeks (physical cybersecurity threats) — cross-checked for accuracy.
- Practice: Cybrary device security labs — rebuilt locally as `sim.html`.
- Repo: her0marodeur/awesome-free-cybersecurity → `vendor/repos/her0marodeur-awesome-free-cybersecurity`.
