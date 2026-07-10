/**
 * slides.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and
 * writes gen/out/<unit>.slides.gs. Paste into script.google.com (or push with clasp) and run
 * buildDecks(). Creates one Google Slides deck per topic in your Drive.
 * Visual intent mirrors THEME.md (clean, text-only, no emoji/icons).
 */
var DATA = [
  {
    "topic": "2.1 Cyber Foundations",
    "unit": 2,
    "slides": [
      {
        "title": "2.1 Cyber Foundations",
        "subtitle": "AP Cybersecurity - Unit 2",
        "bullets": []
      },
      {
        "title": "2.1.a - CIA triad: confidentiality, integrity, availability",
        "subtitle": "LO 2.1.A  |  Analyze Risk",
        "bullets": [
          "Learning objective: CIA triad: confidentiality, integrity, availability",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "2.1.b - Threat actors and their motivations",
        "subtitle": "LO 2.1.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Threat actors and their motivations",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "2.1.c - Risk language: likelihood, impact, and security goals",
        "subtitle": "LO 2.1.C  |  Analyze Risk",
        "bullets": [
          "Learning objective: Risk language: likelihood, impact, and security goals",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      }
    ]
  },
  {
    "topic": "2.2 Physical Vulnerabilities and Attacks",
    "unit": 2,
    "slides": [
      {
        "title": "2.2 Physical Vulnerabilities and Attacks",
        "subtitle": "AP Cybersecurity - Unit 2",
        "bullets": []
      },
      {
        "title": "2.2.a - Unauthorized physical access (tailgating, piggybacking, lock bypass)",
        "subtitle": "LO 2.2.A, 2.2.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Unauthorized physical access (tailgating, piggybacking, lock bypass)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "2.2.b - Environmental vulnerabilities (power, HVAC, fire, water)",
        "subtitle": "LO 2.2.A  |  Analyze Risk",
        "bullets": [
          "Learning objective: Environmental vulnerabilities (power, HVAC, fire, water)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "2.2.c - Device theft and tampering",
        "subtitle": "LO 2.2.B, 2.2.C  |  Analyze Risk",
        "bullets": [
          "Learning objective: Device theft and tampering",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "2.3 Protecting Physical Spaces",
    "unit": 2,
    "slides": [
      {
        "title": "2.3 Protecting Physical Spaces",
        "subtitle": "AP Cybersecurity - Unit 2",
        "bullets": []
      },
      {
        "title": "2.3.a - Physical access controls (locks, badges, biometrics, mantraps)",
        "subtitle": "LO 2.3.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Physical access controls (locks, badges, biometrics, mantraps)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      },
      {
        "title": "2.3.b - Surveillance systems (CCTV, monitoring)",
        "subtitle": "LO 2.3.A  |  Mitigate Risk, Detect Attacks",
        "bullets": [
          "Learning objective: Surveillance systems (CCTV, monitoring)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      },
      {
        "title": "2.3.c - Security guards and layered defense-in-depth",
        "subtitle": "LO 2.3.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Security guards and layered defense-in-depth",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      },
      {
        "title": "2.3.d - Environmental controls (HVAC, fire suppression, power)",
        "subtitle": "LO 2.3.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Environmental controls (HVAC, fire suppression, power)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "2.4 Detecting Physical Attacks",
    "unit": 2,
    "slides": [
      {
        "title": "2.4 Detecting Physical Attacks",
        "subtitle": "AP Cybersecurity - Unit 2",
        "bullets": []
      },
      {
        "title": "2.4.a - Access logs and monitoring",
        "subtitle": "LO 2.4.A  |  Detect Attacks",
        "bullets": [
          "Learning objective: Access logs and monitoring",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "2.4.b - Alarm systems",
        "subtitle": "LO 2.4.B  |  Detect Attacks",
        "bullets": [
          "Learning objective: Alarm systems",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "2.4.c - Motion detectors and sensor-based detection",
        "subtitle": "LO 2.4.B, 2.4.C  |  Detect Attacks",
        "bullets": [
          "Learning objective: Motion detectors and sensor-based detection",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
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
