/**
 * slides.gs — Google Apps Script template. gen/make_apps_script.py inlines DATA below and
 * writes gen/out/<unit>.slides.gs. Paste into script.google.com (or push with clasp) and run
 * buildDecks(). Creates one Google Slides deck per topic in your Drive.
 * Visual intent mirrors THEME.md (clean, text-only, no emoji/icons).
 */
var DATA = [
  {
    "topic": "1.1 Understanding Social Engineering",
    "unit": 1,
    "slides": [
      {
        "title": "1.1 Understanding Social Engineering",
        "subtitle": "AP Cybersecurity - Unit 1",
        "bullets": []
      },
      {
        "title": "1.1.a - Psychological tactics (intimidation, urgency, authority, scarcity)",
        "subtitle": "LO 1.1.A, 1.1.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Psychological tactics (intimidation, urgency, authority, scarcity)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "1.1.b - Elicitation; malicious links and files",
        "subtitle": "LO 1.1.A, 1.1.C  |  Analyze Risk",
        "bullets": [
          "Learning objective: Elicitation; malicious links and files",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "1.1.c - Email, text, and social media attacks",
        "subtitle": "LO 1.1.A, 1.1.C  |  Analyze Risk, Detect Attacks",
        "bullets": [
          "Learning objective: Email, text, and social media attacks",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "1.2 Suspicious Wi-Fi Login",
    "unit": 1,
    "slides": [
      {
        "title": "1.2 Suspicious Wi-Fi Login",
        "subtitle": "AP Cybersecurity - Unit 1",
        "bullets": []
      },
      {
        "title": "1.2.a - Password-attack signs (failed attempts, unusual times, unknown devices)",
        "subtitle": "LO 1.2.A  |  Detect Attacks",
        "bullets": [
          "Learning objective: Password-attack signs (failed attempts, unusual times, unknown devices)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: SANS Cyber Aces / NIST"
        ]
      },
      {
        "title": "1.2.b - Weak authentication patterns; adversary dictionary construction",
        "subtitle": "LO 1.2.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Weak authentication patterns; adversary dictionary construction",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: SANS Cyber Aces / NIST"
        ]
      },
      {
        "title": "1.2.c - Strengthening authentication: length/complexity, randomness, MFA",
        "subtitle": "LO 1.2.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: Strengthening authentication: length/complexity, randomness, MFA",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: NIST / NIST SP 800-63B"
        ]
      }
    ]
  },
  {
    "topic": "1.3 The Dangers of Public Wi-Fi",
    "unit": 1,
    "slides": [
      {
        "title": "1.3 The Dangers of Public Wi-Fi",
        "subtitle": "AP Cybersecurity - Unit 1",
        "bullets": []
      },
      {
        "title": "1.3.a - Adversary skill levels (low-skilled vs high-skilled / zero-days); motivation",
        "subtitle": "LO 1.3.A  |  Analyze Risk",
        "bullets": [
          "Learning objective: Adversary skill levels (low-skilled vs high-skilled / zero-days); motivation",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      },
      {
        "title": "1.3.b - Evil twin attack",
        "subtitle": "LO 1.3.B  |  Analyze Risk, Detect Attacks",
        "bullets": [
          "Learning objective: Evil twin attack",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      },
      {
        "title": "1.3.c - Jamming / denial-of-service attack",
        "subtitle": "LO 1.3.B  |  Analyze Risk",
        "bullets": [
          "Learning objective: Jamming / denial-of-service attack",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      },
      {
        "title": "1.3.d - War driving; protecting yourself (verify SSIDs, avoid open networks, VPN)",
        "subtitle": "LO 1.3.B, 1.3.C  |  Mitigate Risk",
        "bullets": [
          "Learning objective: War driving; protecting yourself (verify SSIDs, avoid open networks, VPN)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: Open Security Training / NIST"
        ]
      }
    ]
  },
  {
    "topic": "1.4 AI-Based Cybersecurity Attacks",
    "unit": 1,
    "slides": [
      {
        "title": "1.4 AI-Based Cybersecurity Attacks",
        "subtitle": "AP Cybersecurity - Unit 1",
        "bullets": []
      },
      {
        "title": "1.4.a - Voice/image cloning for impersonation",
        "subtitle": "LO 1.4.A  |  Analyze Risk",
        "bullets": [
          "Learning objective: Voice/image cloning for impersonation",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "1.4.b - Generative-AI phishing; prompt injection against LLM apps",
        "subtitle": "LO 1.4.A  |  Analyze Risk, Mitigate Risk",
        "bullets": [
          "Learning objective: Generative-AI phishing; prompt injection against LLM apps",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / OWASP LLM Top 10"
        ]
      },
      {
        "title": "1.4.c - Prompt extraction of sensitive info",
        "subtitle": "LO 1.4.A  |  Analyze Risk",
        "bullets": [
          "Learning objective: Prompt extraction of sensitive info",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / OWASP LLM Top 10"
        ]
      },
      {
        "title": "1.4.d - False information in LLM training sets (data poisoning)",
        "subtitle": "LO 1.4.A  |  Analyze Risk",
        "bullets": [
          "Learning objective: False information in LLM training sets (data poisoning)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "1.4.e - AI reconnaissance and enhanced malware coding; defenses (shared secrets, MFA, verify output)",
        "subtitle": "LO 1.4.A, 1.4.B  |  Analyze Risk, Mitigate Risk",
        "bullets": [
          "Learning objective: AI reconnaissance and enhanced malware coding; defenses (shared secrets, MFA, verify output)",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      }
    ]
  },
  {
    "topic": "1.5 Leveraging AI in Cyber Defense",
    "unit": 1,
    "slides": [
      {
        "title": "1.5 Leveraging AI in Cyber Defense",
        "subtitle": "AP Cybersecurity - Unit 1",
        "bullets": []
      },
      {
        "title": "1.5.a - AI reviewing security configurations",
        "subtitle": "LO 1.5.A  |  Mitigate Risk, Collaborate",
        "bullets": [
          "Learning objective: AI reviewing security configurations",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "1.5.b - AI analyzing code for vulnerabilities",
        "subtitle": "LO 1.5.A  |  Detect Attacks, Collaborate",
        "bullets": [
          "Learning objective: AI analyzing code for vulnerabilities",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "1.5.c - AI suggesting detection rules",
        "subtitle": "LO 1.5.A  |  Detect Attacks",
        "bullets": [
          "Learning objective: AI suggesting detection rules",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
        ]
      },
      {
        "title": "1.5.d - Faster, more accurate threat detection and response",
        "subtitle": "LO 1.5.B  |  Detect Attacks, Collaborate",
        "bullets": [
          "Learning objective: Faster, more accurate threat detection and response",
          "Try the simulation (sim.html) and the coding problem.",
          "Sources: MIT OCW / GeeksforGeeks"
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
