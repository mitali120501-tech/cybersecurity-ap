/**
 * slides.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and
 * writes gen/out/<unit>.slides.gs. Paste into script.google.com (or push with clasp) and run
 * buildDecks(). Creates one Google Slides deck per topic in your Drive.
 * Visual intent mirrors THEME.md (clean, text-only, no emoji/icons).
 */
var DATA = [
  {
    "topic": "4.1 Device Vulnerabilities and Attacks",
    "unit": 4,
    "slides": [
      {
        "title": "4.1 Device Vulnerabilities and Attacks",
        "subtitle": "AP Cybersecurity - Unit 4",
        "bullets": []
      },
      {
        "title": "4.1.a - Malware types (viruses, worms, trojans, ransomware)",
        "subtitle": "LO 4.1.A, 4.1.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Malware types (viruses, worms, trojans, ransomware)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / GeeksforGeeks"
        ]
      },
      {
        "title": "4.1.b - Device tampering and physical compromise",
        "subtitle": "LO 4.1.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Device tampering and physical compromise",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / GeeksforGeeks"
        ]
      },
      {
        "title": "4.1.c - IoT device vulnerabilities",
        "subtitle": "LO 4.1.A, 4.1.C  |  Analyze Risk",
        "bullets": [
          "Learning objective: IoT device vulnerabilities",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "4.2 Authentication",
    "unit": 4,
    "slides": [
      {
        "title": "4.2 Authentication",
        "subtitle": "AP Cybersecurity - Unit 4",
        "bullets": []
      },
      {
        "title": "4.2.a - Passwords and password policies",
        "subtitle": "LO 4.2.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Passwords and password policies",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "4.2.b - Multi-factor authentication",
        "subtitle": "LO 4.2.A, 4.2.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Multi-factor authentication",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "4.2.c - Session security",
        "subtitle": "LO 4.2.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Session security",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "4.2.d - Least privilege and access control models",
        "subtitle": "LO 4.2.B, 4.2.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Least privilege and access control models",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      }
    ]
  },
  {
    "topic": "4.3 Protecting Devices",
    "unit": 4,
    "slides": [
      {
        "title": "4.3 Protecting Devices",
        "subtitle": "AP Cybersecurity - Unit 4",
        "bullets": []
      },
      {
        "title": "4.3.a - Device hardening",
        "subtitle": "LO 4.3.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Device hardening",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      },
      {
        "title": "4.3.b - Antivirus and endpoint protection",
        "subtitle": "LO 4.3.A, 4.3.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Antivirus and endpoint protection",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      },
      {
        "title": "4.3.c - Patching and regular updates",
        "subtitle": "LO 4.3.B, 4.3.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Patching and regular updates",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "4.4 Detecting Attacks on Devices",
    "unit": 4,
    "slides": [
      {
        "title": "4.4 Detecting Attacks on Devices",
        "subtitle": "AP Cybersecurity - Unit 4",
        "bullets": []
      },
      {
        "title": "4.4.a - Endpoint detection and response (EDR)",
        "subtitle": "LO 4.4.A  |  Detect Attacks",
        "bullets": [
          "Learning objective: Endpoint detection and response (EDR)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      },
      {
        "title": "4.4.b - Log analysis",
        "subtitle": "LO 4.4.B  |  Detect Attacks",
        "bullets": [
          "Learning objective: Log analysis",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      },
      {
        "title": "4.4.c - Identifying compromised devices (indicators of compromise)",
        "subtitle": "LO 4.4.B, 4.4.C  |  Detect Attacks",
        "bullets": [
          "Learning objective: Identifying compromised devices (indicators of compromise)",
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
