/**
 * slides.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and
 * writes gen/out/<unit>.slides.gs. Paste into script.google.com (or push with clasp) and run
 * buildDecks(). Creates one Google Slides deck per topic in your Drive.
 * Visual intent mirrors THEME.md (clean, text-only, no emoji/icons).
 */
var DATA = [
  {
    "topic": "5.1 Application and Data Vulnerabilities and Attacks",
    "unit": 5,
    "slides": [
      {
        "title": "5.1 Application and Data Vulnerabilities and Attacks",
        "subtitle": "AP Cybersecurity - Unit 5",
        "bullets": []
      },
      {
        "title": "5.1.a - SQL injection",
        "subtitle": "LO 5.1.A, 5.1.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: SQL injection",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / GeeksforGeeks"
        ]
      },
      {
        "title": "5.1.b - Cross-site scripting (XSS)",
        "subtitle": "LO 5.1.A, 5.1.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Cross-site scripting (XSS)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / GeeksforGeeks"
        ]
      },
      {
        "title": "5.1.c - API vulnerabilities",
        "subtitle": "LO 5.1.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: API vulnerabilities",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / GeeksforGeeks"
        ]
      },
      {
        "title": "5.1.d - Data breaches and their impact",
        "subtitle": "LO 5.1.C  |  Analyze Risk",
        "bullets": [
          "Learning objective: Data breaches and their impact",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "5.2 Protecting Applications and Data: Access Controls",
    "unit": 5,
    "slides": [
      {
        "title": "5.2 Protecting Applications and Data: Access Controls",
        "subtitle": "AP Cybersecurity - Unit 5",
        "bullets": []
      },
      {
        "title": "5.2.a - Access control models (RBAC, DAC, MAC)",
        "subtitle": "LO 5.2.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Access control models (RBAC, DAC, MAC)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "5.2.b - Roles, permissions, and least privilege",
        "subtitle": "LO 5.2.A, 5.2.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Roles, permissions, and least privilege",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      },
      {
        "title": "5.2.c - Credential theft prevention and lateral movement",
        "subtitle": "LO 5.2.B, 5.2.C  |  Mitigate Risk, Detect Attacks",
        "bullets": [
          "Learning objective: Credential theft prevention and lateral movement",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / Wikiversity"
        ]
      }
    ]
  },
  {
    "topic": "5.3 Protecting Stored Data with Cryptography",
    "unit": 5,
    "slides": [
      {
        "title": "5.3 Protecting Stored Data with Cryptography",
        "subtitle": "AP Cybersecurity - Unit 5",
        "bullets": []
      },
      {
        "title": "5.3.a - Encryption vs. hashing",
        "subtitle": "LO 5.3.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Encryption vs. hashing",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / Deep readings"
        ]
      },
      {
        "title": "5.3.b - Symmetric encryption and key management",
        "subtitle": "LO 5.3.A, 5.3.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Symmetric encryption and key management",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / Deep readings"
        ]
      },
      {
        "title": "5.3.c - Integrity and authenticity (HMAC)",
        "subtitle": "LO 5.3.B, 5.3.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Integrity and authenticity (HMAC)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / Deep readings"
        ]
      }
    ]
  },
  {
    "topic": "5.4 Asymmetric Cryptography",
    "unit": 5,
    "slides": [
      {
        "title": "5.4 Asymmetric Cryptography",
        "subtitle": "AP Cybersecurity - Unit 5",
        "bullets": []
      },
      {
        "title": "5.4.a - Public/private key pairs",
        "subtitle": "LO 5.4.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Public/private key pairs",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / NIST"
        ]
      },
      {
        "title": "5.4.b - RSA algorithm",
        "subtitle": "LO 5.4.A, 5.4.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: RSA algorithm",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / NIST"
        ]
      },
      {
        "title": "5.4.c - Digital signatures",
        "subtitle": "LO 5.4.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Digital signatures",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / NIST"
        ]
      },
      {
        "title": "5.4.d - PKI and digital certificates",
        "subtitle": "LO 5.4.B, 5.4.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: PKI and digital certificates",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / NIST"
        ]
      }
    ]
  },
  {
    "topic": "5.5 Protecting Applications",
    "unit": 5,
    "slides": [
      {
        "title": "5.5 Protecting Applications",
        "subtitle": "AP Cybersecurity - Unit 5",
        "bullets": []
      },
      {
        "title": "5.5.a - Input validation and sanitization",
        "subtitle": "LO 5.5.A  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Input validation and sanitization",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / GeeksforGeeks"
        ]
      },
      {
        "title": "5.5.b - Secure coding practices",
        "subtitle": "LO 5.5.A, 5.5.B  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Secure coding practices",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / GeeksforGeeks"
        ]
      },
      {
        "title": "5.5.c - Application security testing (SAST/DAST)",
        "subtitle": "LO 5.5.B, 5.5.C  |  Detect Attacks, Mitigate Risk",
        "bullets": [
          "Learning objective: Application security testing (SAST/DAST)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "5.6 Detecting Attacks on Data and Applications",
    "unit": 5,
    "slides": [
      {
        "title": "5.6 Detecting Attacks on Data and Applications",
        "subtitle": "AP Cybersecurity - Unit 5",
        "bullets": []
      },
      {
        "title": "5.6.a - Application monitoring and logging",
        "subtitle": "LO 5.6.A  |  Detect Attacks",
        "bullets": [
          "Learning objective: Application monitoring and logging",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / NIST"
        ]
      },
      {
        "title": "5.6.b - Data loss detection (DLP)",
        "subtitle": "LO 5.6.B  |  Detect Attacks",
        "bullets": [
          "Learning objective: Data loss detection (DLP)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / NIST"
        ]
      },
      {
        "title": "5.6.c - Digital evidence analysis and attack classification",
        "subtitle": "LO 5.6.B, 5.6.C  |  Detect Attacks, Collaborate",
        "bullets": [
          "Learning objective: Digital evidence analysis and attack classification",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: OWASP / NIST"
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
