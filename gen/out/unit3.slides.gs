/**
 * slides.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and
 * writes gen/out/<unit>.slides.gs. Paste into script.google.com (or push with clasp) and run
 * buildDecks(). Creates one Google Slides deck per topic in your Drive.
 * Visual intent mirrors THEME.md (clean, text-only, no emoji/icons).
 */
var DATA = [
  {
    "topic": "3.1 Network Vulnerabilities and Attacks",
    "unit": 3,
    "slides": [
      {
        "title": "3.1 Network Vulnerabilities and Attacks",
        "subtitle": "AP Cybersecurity - Unit 3",
        "bullets": []
      },
      {
        "title": "3.1.a - TCP/IP fundamentals and network topology flaws",
        "subtitle": "LO 3.1.A  |  Analyze Risk",
        "bullets": [
          "Learning objective: TCP/IP fundamentals and network topology flaws",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / MIT OCW"
        ]
      },
      {
        "title": "3.1.b - DNS attacks (spoofing, cache poisoning)",
        "subtitle": "LO 3.1.A, 3.1.B  |  Analyze Risk, Detect Attacks",
        "bullets": [
          "Learning objective: DNS attacks (spoofing, cache poisoning)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / MIT OCW"
        ]
      },
      {
        "title": "3.1.c - Man-in-the-middle and ARP spoofing",
        "subtitle": "LO 3.1.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Man-in-the-middle and ARP spoofing",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / MIT OCW"
        ]
      },
      {
        "title": "3.1.d - Packet capture and traffic sniffing",
        "subtitle": "LO 3.1.B, 3.1.C  |  Detect Attacks",
        "bullets": [
          "Learning objective: Packet capture and traffic sniffing",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / MIT OCW"
        ]
      }
    ]
  },
  {
    "topic": "3.2 Protecting Networks: Managerial & Wireless Security",
    "unit": 3,
    "slides": [
      {
        "title": "3.2 Protecting Networks: Managerial & Wireless Security",
        "subtitle": "AP Cybersecurity - Unit 3",
        "bullets": []
      },
      {
        "title": "3.2.a - Wi-Fi basics and wireless security protocols (WPA2/WPA3)",
        "subtitle": "LO 3.2.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Wi-Fi basics and wireless security protocols (WPA2/WPA3)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      },
      {
        "title": "3.2.b - Managerial controls and security policies",
        "subtitle": "LO 3.2.A, 3.2.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Managerial controls and security policies",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      },
      {
        "title": "3.2.c - Layered network defense overview",
        "subtitle": "LO 3.2.B, 3.2.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Layered network defense overview",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "3.3 Protecting Networks: Segmentation",
    "unit": 3,
    "slides": [
      {
        "title": "3.3 Protecting Networks: Segmentation",
        "subtitle": "AP Cybersecurity - Unit 3",
        "bullets": []
      },
      {
        "title": "3.3.a - VLANs and network segmentation",
        "subtitle": "LO 3.3.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: VLANs and network segmentation",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      },
      {
        "title": "3.3.b - Traffic isolation and zero-trust segmentation",
        "subtitle": "LO 3.3.B, 3.3.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Traffic isolation and zero-trust segmentation",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "3.4 Protecting Networks: Firewalls",
    "unit": 3,
    "slides": [
      {
        "title": "3.4 Protecting Networks: Firewalls",
        "subtitle": "AP Cybersecurity - Unit 3",
        "bullets": []
      },
      {
        "title": "3.4.a - Firewall types (stateful vs. stateless)",
        "subtitle": "LO 3.4.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Firewall types (stateful vs. stateless)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / NIST"
        ]
      },
      {
        "title": "3.4.b - Firewall rules and access control lists (ACLs)",
        "subtitle": "LO 3.4.B, 3.4.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Firewall rules and access control lists (ACLs)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / NIST"
        ]
      }
    ]
  },
  {
    "topic": "3.5 Detecting Network Attacks",
    "unit": 3,
    "slides": [
      {
        "title": "3.5 Detecting Network Attacks",
        "subtitle": "AP Cybersecurity - Unit 3",
        "bullets": []
      },
      {
        "title": "3.5.a - Intrusion detection and prevention systems (IDS/IPS)",
        "subtitle": "LO 3.5.A  |  Detect Attacks",
        "bullets": [
          "Learning objective: Intrusion detection and prevention systems (IDS/IPS)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      },
      {
        "title": "3.5.b - Network monitoring and traffic analysis",
        "subtitle": "LO 3.5.B  |  Detect Attacks",
        "bullets": [
          "Learning objective: Network monitoring and traffic analysis",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      },
      {
        "title": "3.5.c - Incident response sequence",
        "subtitle": "LO 3.5.C  |  Detect Attacks, Collaborate",
        "bullets": [
          "Learning objective: Incident response sequence",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      }
    ]
  }
];

function buildDecks() {
  DATA.forEach(function (deck) {
    var pres = SlidesApp.create(deck.topic + " - AP Cybersecurity");
    var slides = pres.getSlides();
    // first default slide -> title
    fillTitle(slides[0], deck.slides[0].title, deck.slides[0].subtitle || "");
    for (var i = 1; i < deck.slides.length; i++) {
      var s = pres.appendSlide(SlidesApp.PredefinedLayout.TITLE_AND_BODY);
      var sp = deck.slides[i];
      s.getShapes()[0].getText().setText(sp.title);
      var body = sp.subtitle ? (sp.subtitle + "\n\n") : "";
      body += (sp.bullets || []).map(function (b) { return "- " + b; }).join("\n");
      s.getShapes()[1].getText().setText(body);
    }
    Logger.log("Created deck: " + pres.getUrl());
  });
}

function fillTitle(slide, title, subtitle) {
  var shapes = slide.getShapes();
  if (shapes.length > 0) shapes[0].getText().setText(title);
  if (shapes.length > 1) shapes[1].getText().setText(subtitle);
}
