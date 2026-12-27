/* Wishora Smart Visiting Card (Digital Business Card) – by JMR Apps.
   4 luxury visiting card templates, clean details form, live canvas rendering with a real
   scannable QR code, 1-page clickable PDF, and clickable action buttons in the 3D share viewer.
   100% on-device: nothing is uploaded when downloading PNG / PDF. */
(function () {
  "use strict";

  var IDS = ["vcard-obsidian-gold", "vcard-royal-purple", "vcard-emerald-gold", "vcard-ivory-gold", "vcard-sapphire-neon", "vcard-crimson-velvet"];

  var THEMES = {
    "vcard-obsidian-gold": {
      name: "Obsidian & Gold", light: false,
      bg1: "#1b1b1d", bg2: "#0b0b0c", grid: "rgba(255,255,255,0.035)",
      accent: "#f28a1e", accent2: "#ffb347", accentInk: "#14100a",
      title: "#ffffff", sub: "#f0a24a", text: "#f4f1ec", muted: "#a9a39b",
      row: "rgba(255,255,255,0.045)", rowLine: "rgba(242,138,30,0.28)",
      tile: "rgba(255,255,255,0.04)", tileLine: "rgba(255,255,255,0.10)",
      panel: "rgba(255,255,255,0.035)", panelLine: "rgba(242,138,30,0.55)",
      frame: "rgba(242,138,30,0.55)", iconBg: "rgba(242,138,30,0.16)", line: "rgba(242,138,30,0.7)"
    },
    "vcard-royal-purple": {
      name: "Royal Arch & Gold", light: false, layout: "arch",
      bg1: "#2a1250", bg2: "#0e0522", grid: "rgba(255,220,140,0.04)",
      accent: "#e9b94f", accent2: "#fff0b8", accentInk: "#2a1604",
      title: "#fff6dc", sub: "#f3cf78", text: "#fbf4e4", muted: "#c3b4dc",
      row: "rgba(255,255,255,0.05)", rowLine: "rgba(233,185,79,0.35)",
      tile: "rgba(255,255,255,0.05)", tileLine: "rgba(233,185,79,0.25)",
      panel: "rgba(255,255,255,0.04)", panelLine: "rgba(233,185,79,0.65)",
      frame: "rgba(233,185,79,0.65)", iconBg: "rgba(233,185,79,0.16)", line: "rgba(233,185,79,0.75)"
    },
    "vcard-emerald-gold": {
      name: "Emerald Executive", light: false, layout: "split",
      bg1: "#0d3b2e", bg2: "#03140f", grid: "rgba(240,220,170,0.04)",
      accent: "#d9bd86", accent2: "#f6e7c1", accentInk: "#0b2419",
      title: "#fbf6e8", sub: "#e2c892", text: "#f3f7f2", muted: "#a9c3b6",
      row: "rgba(255,255,255,0.05)", rowLine: "rgba(217,189,134,0.35)",
      tile: "rgba(255,255,255,0.05)", tileLine: "rgba(217,189,134,0.25)",
      panel: "rgba(255,255,255,0.04)", panelLine: "rgba(217,189,134,0.65)",
      frame: "rgba(217,189,134,0.65)", iconBg: "rgba(217,189,134,0.16)", line: "rgba(217,189,134,0.75)"
    },
    "vcard-ivory-gold": {
      name: "Ivory Corporate", light: true, layout: "ivory",
      bg1: "#fffaf0", bg2: "#f3e8d2", grid: "rgba(120,85,30,0.05)",
      accent: "#b8862f", accent2: "#d9a94a", accentInk: "#fffaf0",
      title: "#221c16", sub: "#9a6a1e", text: "#2a231c", muted: "#6f6254",
      row: "rgba(255,255,255,0.75)", rowLine: "rgba(184,134,47,0.45)",
      tile: "rgba(255,255,255,0.75)", tileLine: "rgba(184,134,47,0.35)",
      panel: "rgba(255,255,255,0.7)", panelLine: "rgba(184,134,47,0.7)",
      frame: "rgba(184,134,47,0.75)", iconBg: "rgba(184,134,47,0.14)", line: "rgba(184,134,47,0.8)"
    },
    "vcard-sapphire-neon": {
      name: "Sapphire Tech", light: false, layout: "neon",
      bg1: "#0b1d4a", bgMid: "#0a1640", bg2: "#04081c", grid: "rgba(120,220,255,0.05)",
      accent: "#22e0ff", accent2: "#f5c451", accentInk: "#06122a",
      title: "#ffffff", sub: "#a9d8ff", text: "#f2f8ff", muted: "#9fb6d9",
      row: "rgba(255,255,255,0.08)", rowLine: "rgba(120,225,255,0.4)",
      tile: "rgba(255,255,255,0.08)", tileLine: "rgba(120,225,255,0.3)",
      panel: "rgba(255,255,255,0.07)", panelLine: "rgba(120,225,255,0.6)",
      frame: "rgba(120,225,255,0.5)", iconBg: "rgba(34,224,255,0.14)", line: "rgba(120,225,255,0.7)"
    },
    "vcard-crimson-velvet": {
      name: "Crimson Boutique", light: false, layout: "velvet",
      bg1: "#6e1426", bgMid: "#4a0c1a", bg2: "#26040c", grid: "rgba(255,220,160,0.04)",
      accent: "#f0c878", accent2: "#fbe6b0", accentInk: "#4a0a16",
      title: "#fff4dc", sub: "#f3cf8a", text: "#fff1e0", muted: "#dcb9a8",
      row: "rgba(255,235,210,0.07)", rowLine: "rgba(240,200,120,0.55)",
      tile: "rgba(255,235,210,0.08)", tileLine: "rgba(240,200,120,0.35)",
      panel: "rgba(255,235,210,0.06)", panelLine: "rgba(240,200,120,0.7)",
      frame: "rgba(240,200,120,0.6)", iconBg: "rgba(240,200,120,0.16)", line: "rgba(240,200,120,0.75)"
    }
  };

  var L = {
    en: { cat: "💼 Visiting Card", details: "💼 Visiting Card Details", detailsSub: "Services · Social · Call · Website · QR",
      name: "Business / Person Name", tagline: "Role / Tagline", phone: "Phone (Tap to Call)", wa: "WhatsApp Number",
      web: "Website URL", maps: "Google Maps Link", services: "Service / Link Buttons", svcTitle: "Button title", svcSub: "Short description", svcUrl: "Link (https://...)",
      more: "+ Add 2 more buttons", less: "− Show 2 buttons", social: "Social Links", socialHint: "Paste a link or @handle",
      logo: "🖼️ Add Logo / Photo", welcome: "WELCOME TO", connect: "CONNECT WITH US", visit: "VISIT US ONLINE",
      tapScan: "Tap any button or scan QR to open", scan: "SCAN TO OPEN", call: "Call", whatsapp: "WhatsApp", map: "Location",
      actions: "Tap to connect", pdfName: "wishora-visiting-card.pdf", dlPdf: "Save Clickable Visiting Card PDF", dlPdfSub: "1 page · every button, social & QR is clickable",
      shPdf: "Send Clickable Visiting Card PDF", shPdfSub: "Opens inside WhatsApp · all buttons clickable" },
    ta: { cat: "💼 விசிட்டிங் கார்டு", details: "💼 விசிட்டிங் கார்டு விவரங்கள்", detailsSub: "சேவைகள் · சோஷியல் · அழைப்பு · வெப்சைட் · QR",
      name: "வணிகம் / நபர் பெயர்", tagline: "பதவி / குறிக்கோள் வரி", phone: "போன் (தொட்டு அழைக்க)", wa: "WhatsApp எண்",
      web: "வெப்சைட் லிங்க்", maps: "Google Maps லிங்க்", services: "சேவை / லிங்க் பட்டன்கள்", svcTitle: "பட்டன் தலைப்பு", svcSub: "சிறிய விளக்கம்", svcUrl: "லிங்க் (https://...)",
      more: "+ மேலும் 2 பட்டன்கள்", less: "− 2 பட்டன்கள் மட்டும்", social: "சோஷியல் லிங்க்குகள்", socialHint: "லிங்க் அல்லது @handle ஒட்டவும்",
      logo: "🖼️ லோகோ / போட்டோ சேர்", welcome: "WELCOME TO", connect: "CONNECT WITH US", visit: "VISIT US ONLINE",
      tapScan: "Tap any button or scan QR to open", scan: "SCAN TO OPEN", call: "அழைப்பு", whatsapp: "WhatsApp", map: "இடம்",
      actions: "தொடர்பு கொள்ள தொடவும்", pdfName: "wishora-visiting-card.pdf", dlPdf: "கிளிக் செய்யக்கூடிய விசிட்டிங் கார்டு PDF சேமி", dlPdfSub: "1 பக்கம் · எல்லா பட்டன், சோஷியல் & QR கிளிக் செய்யலாம்",
      shPdf: "கிளிக் செய்யக்கூடிய விசிட்டிங் கார்டு PDF அனுப்பு", shPdfSub: "WhatsApp உள்ளேயே திறக்கும் · எல்லா பட்டனும் கிளிக் செய்யலாம்" },
    hi: { cat: "💼 विज़िटिंग कार्ड", details: "💼 विज़िटिंग कार्ड विवरण", detailsSub: "सेवाएँ · सोशल · कॉल · वेबसाइट · QR",
      name: "बिज़नेस / व्यक्ति का नाम", tagline: "पद / टैगलाइन", phone: "फ़ोन (कॉल के लिए टैप)", wa: "WhatsApp नंबर",
      web: "वेबसाइट लिंक", maps: "Google Maps लिंक", services: "सेवा / लिंक बटन", svcTitle: "बटन शीर्षक", svcSub: "छोटा विवरण", svcUrl: "लिंक (https://...)",
      more: "+ 2 और बटन जोड़ें", less: "− केवल 2 बटन", social: "सोशल लिंक", socialHint: "लिंक या @handle पेस्ट करें",
      logo: "🖼️ लोगो / फ़ोटो जोड़ें", welcome: "WELCOME TO", connect: "CONNECT WITH US", visit: "VISIT US ONLINE",
      tapScan: "Tap any button or scan QR to open", scan: "SCAN TO OPEN", call: "कॉल", whatsapp: "WhatsApp", map: "लोकेशन",
      actions: "संपर्क के लिए टैप करें", pdfName: "wishora-visiting-card.pdf", dlPdf: "क्लिक करने योग्य विज़िटिंग कार्ड PDF सेव करें", dlPdfSub: "1 पेज · हर बटन, सोशल और QR क्लिक करने योग्य",
      shPdf: "क्लिक करने योग्य विज़िटिंग कार्ड PDF भेजें", shPdfSub: "WhatsApp में ही खुलेगा · सभी बटन क्लिक करने योग्य" },
    te: { cat: "💼 విజిటింగ్ కార్డ్", details: "💼 విజిటింగ్ కార్డ్ వివరాలు", detailsSub: "సేవలు · సోషల్ · కాల్ · వెబ్‌సైట్ · QR",
      name: "వ్యాపారం / వ్యక్తి పేరు", tagline: "హోదా / ట్యాగ్‌లైన్", phone: "ఫోన్ (కాల్ చేయడానికి ట్యాప్)", wa: "WhatsApp నంబర్",
      web: "వెబ్‌సైట్ లింక్", maps: "Google Maps లింక్", services: "సేవ / లింక్ బటన్లు", svcTitle: "బటన్ శీర్షిక", svcSub: "చిన్న వివరణ", svcUrl: "లింక్ (https://...)",
      more: "+ మరో 2 బటన్లు", less: "− 2 బటన్లు మాత్రమే", social: "సోషల్ లింకులు", socialHint: "లింక్ లేదా @handle పేస్ట్ చేయండి",
      logo: "🖼️ లోగో / ఫోటో జోడించండి", welcome: "WELCOME TO", connect: "CONNECT WITH US", visit: "VISIT US ONLINE",
      tapScan: "Tap any button or scan QR to open", scan: "SCAN TO OPEN", call: "కాల్", whatsapp: "WhatsApp", map: "లొకేషన్",
      actions: "సంప్రదించడానికి ట్యాప్ చేయండి", pdfName: "wishora-visiting-card.pdf", dlPdf: "క్లిక్ చేయగల విజిటింగ్ కార్డ్ PDF సేవ్ చేయండి", dlPdfSub: "1 పేజీ · ప్రతి బటన్, సోషల్ & QR క్లిక్ చేయవచ్చు",
      shPdf: "క్లిక్ చేయగల విజిటింగ్ కార్డ్ PDF పంపండి", shPdfSub: "WhatsApp లోనే తెరుచుకుంటుంది · అన్ని బటన్లు క్లిక్ చేయవచ్చు" },
    ml: { cat: "💼 വിസിറ്റിംഗ് കാർഡ്", details: "💼 വിസിറ്റിംഗ് കാർഡ് വിവരങ്ങൾ", detailsSub: "സേവനങ്ങൾ · സോഷ്യൽ · കോൾ · വെബ്സൈറ്റ് · QR",
      name: "ബിസിനസ് / വ്യക്തിയുടെ പേര്", tagline: "പദവി / ടാഗ്‌ലൈൻ", phone: "ഫോൺ (വിളിക്കാൻ ടാപ്പ്)", wa: "WhatsApp നമ്പർ",
      web: "വെബ്സൈറ്റ് ലിങ്ക്", maps: "Google Maps ലിങ്ക്", services: "സേവന / ലിങ്ക് ബട്ടണുകൾ", svcTitle: "ബട്ടൺ തലക്കെട്ട്", svcSub: "ചെറിയ വിവരണം", svcUrl: "ലിങ്ക് (https://...)",
      more: "+ 2 ബട്ടണുകൾ കൂടി", less: "− 2 ബട്ടണുകൾ മാത്രം", social: "സോഷ്യൽ ലിങ്കുകൾ", socialHint: "ലിങ്ക് അല്ലെങ്കിൽ @handle ഒട്ടിക്കുക",
      logo: "🖼️ ലോഗോ / ഫോട്ടോ ചേർക്കൂ", welcome: "WELCOME TO", connect: "CONNECT WITH US", visit: "VISIT US ONLINE",
      tapScan: "Tap any button or scan QR to open", scan: "SCAN TO OPEN", call: "വിളിക്കൂ", whatsapp: "WhatsApp", map: "ലൊക്കേഷൻ",
      actions: "ബന്ധപ്പെടാൻ ടാപ്പ് ചെയ്യൂ", pdfName: "wishora-visiting-card.pdf", dlPdf: "ക്ലിക്ക് ചെയ്യാവുന്ന വിസിറ്റിംഗ് കാർഡ് PDF സേവ് ചെയ്യൂ", dlPdfSub: "1 പേജ് · എല്ലാ ബട്ടണും സോഷ്യലും QR-ഉം ക്ലിക്ക് ചെയ്യാം",
      shPdf: "ക്ലിക്ക് ചെയ്യാവുന്ന വിസിറ്റിംഗ് കാർഡ് PDF അയക്കൂ", shPdfSub: "WhatsApp-ൽ തന്നെ തുറക്കും · എല്ലാ ബട്ടണും ക്ലിക്ക് ചെയ്യാം" },
    kn: { cat: "💼 ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್", details: "💼 ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ವಿವರಗಳು", detailsSub: "ಸೇವೆಗಳು · ಸೋಷಿಯಲ್ · ಕರೆ · ವೆಬ್‌ಸೈಟ್ · QR",
      name: "ವ್ಯಾಪಾರ / ವ್ಯಕ್ತಿಯ ಹೆಸರು", tagline: "ಹುದ್ದೆ / ಟ್ಯಾಗ್‌ಲೈನ್", phone: "ಫೋನ್ (ಕರೆ ಮಾಡಲು ಟ್ಯಾಪ್)", wa: "WhatsApp ಸಂಖ್ಯೆ",
      web: "ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್", maps: "Google Maps ಲಿಂಕ್", services: "ಸೇವೆ / ಲಿಂಕ್ ಬಟನ್‌ಗಳು", svcTitle: "ಬಟನ್ ಶೀರ್ಷಿಕೆ", svcSub: "ಚಿಕ್ಕ ವಿವರಣೆ", svcUrl: "ಲಿಂಕ್ (https://...)",
      more: "+ ಇನ್ನೂ 2 ಬಟನ್‌ಗಳು", less: "− 2 ಬಟನ್‌ಗಳು ಮಾತ್ರ", social: "ಸೋಷಿಯಲ್ ಲಿಂಕ್‌ಗಳು", socialHint: "ಲಿಂಕ್ ಅಥವಾ @handle ಅಂಟಿಸಿ",
      logo: "🖼️ ಲೋಗೋ / ಫೋಟೋ ಸೇರಿಸಿ", welcome: "WELCOME TO", connect: "CONNECT WITH US", visit: "VISIT US ONLINE",
      tapScan: "Tap any button or scan QR to open", scan: "SCAN TO OPEN", call: "ಕರೆ", whatsapp: "WhatsApp", map: "ಸ್ಥಳ",
      actions: "ಸಂಪರ್ಕಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ", pdfName: "wishora-visiting-card.pdf", dlPdf: "ಕ್ಲಿಕ್ ಮಾಡಬಹುದಾದ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ PDF ಉಳಿಸಿ", dlPdfSub: "1 ಪುಟ · ಪ್ರತಿ ಬಟನ್, ಸೋಷಿಯಲ್ & QR ಕ್ಲಿಕ್ ಮಾಡಬಹುದು",
      shPdf: "ಕ್ಲಿಕ್ ಮಾಡಬಹುದಾದ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ PDF ಕಳುಹಿಸಿ", shPdfSub: "WhatsApp ಒಳಗೇ ತೆರೆಯುತ್ತದೆ · ಎಲ್ಲಾ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಬಹುದು" }
  };

  var SITE = "https://wishora.jmrapps.com/";
  var DEFAULTS = {
    name: "Your Business Name",
    tagline: "Professional Services & Solutions",
    phone: "", whatsapp: "", website: SITE, maps: "",
    services: [
      { title: "Our Services", subtitle: "Explore what we offer", url: SITE },
      { title: "Portfolio & Gallery", subtitle: "See our latest work", url: SITE },
      { title: "", subtitle: "", url: "" },
      { title: "", subtitle: "", url: "" }
    ],
    youtube: "", instagram: "", facebook: "", linkedin: ""
  };

  var data = JSON.parse(JSON.stringify(DEFAULTS));
  var showAllServices = false;
  var bridge = null;
  var hitsBySize = {};
  var lastActive = false;
  var savedNameBefore = null;

  function $(id) { return document.getElementById(id); }
  function lang() {
    var l = "en";
    try { l = (bridge && bridge.lang()) || document.documentElement.lang || "en"; } catch (_) {}
    return L[l] ? l : "en";
  }
  function t(k) { var d = L[lang()] || L.en; return d[k] || L.en[k] || k; }
  function isVcardId(id) { return IDS.indexOf(String(id || "")) >= 0; }
  function active() {
    try { return !!(bridge && isVcardId(bridge.template())); } catch (_) { return false; }
  }

  /* ---------------- URL safety ---------------- */
  function safeHttp(raw) {
    var s = String(raw || "").trim();
    if (!s) return "";
    if (/^(javascript|data|vbscript|file|blob|about):/i.test(s)) return "";
    if (!/^https?:\/\//i.test(s)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return "";
      if (!/^[\w-]+(\.[\w-]+)+/.test(s)) return "";
      s = "https://" + s.replace(/^\/+/, "");
    }
    try {
      var u = new URL(s);
      if (u.protocol !== "http:" && u.protocol !== "https:") return "";
      return u.href;
    } catch (_) { return ""; }
  }
  function socialUrl(kind, raw) {
    var s = String(raw || "").trim();
    if (!s) return "";
    if (/^(javascript|data|vbscript|file|blob):/i.test(s)) return "";
    if (/^https?:\/\//i.test(s)) return safeHttp(s);
    if (/^(www\.)?(youtube\.com|youtu\.be|instagram\.com|facebook\.com|fb\.com|linkedin\.com|m\.facebook\.com)\//i.test(s)) return safeHttp(s);
    if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return "";
    var h = s.replace(/^@+/, "").replace(/^\/+|\/+$/g, "").replace(/\s+/g, "");
    if (!h || !/^[\w.\-]+$/.test(h)) return "";
    if (kind === "youtube") return "https://www.youtube.com/@" + h;
    if (kind === "instagram") return "https://www.instagram.com/" + h + "/";
    if (kind === "facebook") return "https://www.facebook.com/" + h;
    if (kind === "linkedin") return /^company\//i.test(s.replace(/^@/, "")) ? "https://www.linkedin.com/" + h : "https://www.linkedin.com/in/" + h;
    return "";
  }
  function socialLabel(kind, raw) {
    var s = String(raw || "").trim();
    if (!s) return "";
    if (/^https?:\/\//i.test(s) || /\.(com|be)\//i.test(s)) {
      try {
        var u = new URL(/^https?:/i.test(s) ? s : "https://" + s);
        var parts = u.pathname.split("/").filter(Boolean);
        var p = parts.length ? parts[parts.length - 1] : u.hostname.replace(/^www\./, "");
        if (/^(in|company)$/i.test(p) && parts.length > 1) p = parts[parts.length - 1];
        p = decodeURIComponent(p);
        return (kind === "youtube" || kind === "instagram") && p.charAt(0) !== "@" ? "@" + p : p;
      } catch (_) { return s; }
    }
    return s.charAt(0) === "@" || kind === "facebook" || kind === "linkedin" ? s : "@" + s;
  }
  function digitsOf(s) { return String(s || "").replace(/\D/g, ""); }
  function telUrl(s) {
    var raw = String(s || "").trim();
    var d = digitsOf(raw);
    if (d.length < 7 || d.length > 16) return "";
    return "tel:" + (raw.charAt(0) === "+" ? "+" : "") + d;
  }
  function waUrl(s) {
    var d = digitsOf(s);
    if (d.length === 10) d = "91" + d;
    if (d.length === 11 && d.charAt(0) === "0") d = "91" + d.slice(1);
    if (d.length < 8 || d.length > 16) return "";
    return "https://wa.me/" + d;
  }
  function mapsUrl(s) {
    var v = String(s || "").trim();
    if (!v) return "";
    var h = safeHttp(v);
    if (h) return h;
    if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return "";
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v);
  }
  function prettyHost(u) {
    try { var x = new URL(u); return (x.hostname.replace(/^www\./, "") + (x.pathname && x.pathname !== "/" ? x.pathname.replace(/\/$/, "") : "")); } catch (_) { return u; }
  }

  function cleanData(src) {
    src = src && typeof src === "object" ? src : {};
    var out = JSON.parse(JSON.stringify(DEFAULTS));
    ["name", "tagline", "phone", "whatsapp", "website", "maps", "youtube", "instagram", "facebook", "linkedin"].forEach(function (k) {
      if (typeof src[k] === "string") out[k] = src[k].slice(0, 300);
    });
    if (Array.isArray(src.services)) {
      for (var i = 0; i < 4; i++) {
        var s = src.services[i] || {};
        out.services[i] = {
          title: typeof s.title === "string" ? s.title.slice(0, 80) : "",
          subtitle: typeof s.subtitle === "string" ? s.subtitle.slice(0, 120) : "",
          url: typeof s.url === "string" ? s.url.slice(0, 400) : ""
        };
      }
    }
    return out;
  }

  function model(forThumb) {
    var d = forThumb ? JSON.parse(JSON.stringify(DEFAULTS)) : data;
    if (forThumb) {
      d.youtube = "@yourbrand"; d.instagram = "@yourbrand"; d.facebook = "yourbrand"; d.linkedin = "Your Brand";
      d.services[2] = { title: "Book a Consultation", subtitle: "Talk to our team", url: SITE };
      d.services[3] = { title: "Offers & Updates", subtitle: "Latest news from us", url: SITE };
    }
    var nm = forThumb ? DEFAULTS.name : String((bridge && bridge.name()) || "").trim();
    if (!nm) nm = d.name || DEFAULTS.name;
    var services = [];
    (d.services || []).forEach(function (s, i) {
      var title = String(s.title || "").trim();
      var url = safeHttp(s.url);
      if (!title && !url) return;
      services.push({ title: title || prettyHost(url), subtitle: String(s.subtitle || "").trim(), url: url, idx: i });
    });
    var socials = [];
    [["youtube", "YouTube"], ["instagram", "Instagram"], ["facebook", "Facebook"], ["linkedin", "LinkedIn"]].forEach(function (p) {
      var raw = String(d[p[0]] || "").trim();
      var url = socialUrl(p[0], raw);
      if (url) socials.push({ kind: p[0], label: p[1], handle: socialLabel(p[0], raw), url: url });
    });
    var website = safeHttp(d.website);
    var wa = waUrl(d.whatsapp);
    var tel = telUrl(d.phone);
    var maps = mapsUrl(d.maps);
    var qr = website || wa || "";
    if (!qr) {
      try { qr = (bridge && bridge.peekShareLink && bridge.peekShareLink()) || ""; } catch (_) {}
      qr = safeHttp(qr) || SITE;
    }
    return {
      name: nm, tagline: String(d.tagline || "").trim(), services: services, socials: socials,
      website: website, wa: wa, tel: tel, maps: maps, qr: qr,
      phoneText: String(d.phone || "").trim(), waText: String(d.whatsapp || "").trim()
    };
  }

  /* ---------------- Drawing helpers ---------------- */
  var SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Noto Sans Tamil", "Noto Sans Devanagari", "Noto Sans Telugu", "Noto Sans Malayalam", "Noto Sans Kannada", sans-serif';
  var SERIF = '"Playfair Display", Georgia, "Noto Serif Tamil", serif';

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function fit(ctx, text, maxW, size, weight, family, minSize) {
    var s = size;
    ctx.font = weight + " " + s + "px " + family;
    while (ctx.measureText(text).width > maxW && s > (minSize || 10)) {
      s -= Math.max(1, s * 0.04);
      ctx.font = weight + " " + s + "px " + family;
    }
    return s;
  }
  function ellipsize(ctx, text, maxW) {
    if (ctx.measureText(text).width <= maxW) return text;
    var s = text;
    while (s.length > 1 && ctx.measureText(s + "…").width > maxW) s = s.slice(0, -1);
    return s + "…";
  }
  function spaced(ctx, text, cx, y, gap) {
    var chars = String(text).split("");
    var total = 0, ws = [];
    chars.forEach(function (c) { var w = ctx.measureText(c).width; ws.push(w); total += w + gap; });
    total -= gap;
    var x = cx - total / 2;
    ctx.textAlign = "left";
    chars.forEach(function (c, i) { ctx.fillText(c, x, y); x += ws[i] + gap; });
    ctx.textAlign = "center";
  }

  function drawLogoMark(ctx, cx, cy, s, th) {
    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = th.light ? th.accent : "#ffffff";
    ctx.lineWidth = s * 0.11;
    ctx.beginPath();
    ctx.moveTo(cx, cy - s * 0.55);
    ctx.lineTo(cx + s * 0.55, cy + s * 0.38);
    ctx.lineTo(cx - s * 0.55, cy + s * 0.38);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = th.accent;
    ctx.fillRect(cx - s * 0.2, cy + s * 0.38, s * 0.4, s * 0.12);
    ctx.fillRect(cx - s * 0.06, cy + s * 0.5, s * 0.12, s * 0.2);
    ctx.restore();
  }

  function drawLogo(ctx, cx, cy, size, th, img) {
    if (img && img.naturalWidth) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.62, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      var iw = img.naturalWidth, ih = img.naturalHeight;
      var k = Math.max(size * 1.24 / iw, size * 1.24 / ih);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, cx - iw * k / 2, cy - ih * k / 2, iw * k, ih * k);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = th.accent;
      ctx.lineWidth = Math.max(2, size * 0.05);
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      drawLogoMark(ctx, cx, cy, size * 0.9, th);
    }
  }

  function iconService(ctx, kind, cx, cy, s, color) {
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color;
    ctx.lineWidth = Math.max(1.5, s * 0.09);
    ctx.lineJoin = "round";
    var k = kind % 4;
    if (k === 0) { // calculator
      rr(ctx, cx - s * 0.38, cy - s * 0.48, s * 0.76, s * 0.96, s * 0.1); ctx.stroke();
      ctx.fillRect(cx - s * 0.24, cy - s * 0.34, s * 0.48, s * 0.18);
      for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) ctx.fillRect(cx - s * 0.26 + c * s * 0.2, cy - s * 0.02 + r * s * 0.2, s * 0.1, s * 0.1);
    } else if (k === 1) { // grid app
      rr(ctx, cx - s * 0.45, cy - s * 0.45, s * 0.9, s * 0.9, s * 0.12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - s * 0.45); ctx.lineTo(cx, cy + s * 0.45); ctx.moveTo(cx - s * 0.45, cy); ctx.lineTo(cx + s * 0.45, cy); ctx.stroke();
    } else if (k === 2) { // book
      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.32);
      ctx.quadraticCurveTo(cx - s * 0.25, cy - s * 0.48, cx - s * 0.48, cy - s * 0.36);
      ctx.lineTo(cx - s * 0.48, cy + s * 0.36);
      ctx.quadraticCurveTo(cx - s * 0.25, cy + s * 0.26, cx, cy + s * 0.42);
      ctx.quadraticCurveTo(cx + s * 0.25, cy + s * 0.26, cx + s * 0.48, cy + s * 0.36);
      ctx.lineTo(cx + s * 0.48, cy - s * 0.36);
      ctx.quadraticCurveTo(cx + s * 0.25, cy - s * 0.48, cx, cy - s * 0.32);
      ctx.lineTo(cx, cy + s * 0.42);
      ctx.stroke();
    } else { // document
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.34, cy - s * 0.46); ctx.lineTo(cx + s * 0.14, cy - s * 0.46); ctx.lineTo(cx + s * 0.34, cy - s * 0.24);
      ctx.lineTo(cx + s * 0.34, cy + s * 0.46); ctx.lineTo(cx - s * 0.34, cy + s * 0.46); ctx.closePath(); ctx.stroke();
      for (var i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(cx - s * 0.2, cy - s * 0.1 + i * s * 0.17); ctx.lineTo(cx + s * 0.2, cy - s * 0.1 + i * s * 0.17); ctx.stroke(); }
    }
    ctx.restore();
  }

  function iconSocial(ctx, kind, cx, cy, s) {
    ctx.save();
    if (kind === "youtube") {
      ctx.fillStyle = "#ff0000";
      rr(ctx, cx - s * 0.5, cy - s * 0.35, s, s * 0.7, s * 0.2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.moveTo(cx - s * 0.12, cy - s * 0.18); ctx.lineTo(cx + s * 0.2, cy); ctx.lineTo(cx - s * 0.12, cy + s * 0.18); ctx.closePath(); ctx.fill();
    } else if (kind === "instagram") {
      var g = ctx.createLinearGradient(cx - s / 2, cy + s / 2, cx + s / 2, cy - s / 2);
      g.addColorStop(0, "#f9ce34"); g.addColorStop(0.45, "#ee2a7b"); g.addColorStop(1, "#6228d7");
      ctx.fillStyle = g;
      rr(ctx, cx - s * 0.46, cy - s * 0.46, s * 0.92, s * 0.92, s * 0.26); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = s * 0.08;
      rr(ctx, cx - s * 0.32, cy - s * 0.32, s * 0.64, s * 0.64, s * 0.18); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, s * 0.15, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx + s * 0.18, cy - s * 0.18, s * 0.045, 0, Math.PI * 2); ctx.fill();
    } else if (kind === "facebook") {
      ctx.fillStyle = "#1877f2";
      ctx.beginPath(); ctx.arc(cx, cy, s * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "700 " + (s * 0.78) + "px Arial, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
      ctx.fillText("f", cx + s * 0.04, cy + s * 0.32);
    } else if (kind === "linkedin") {
      ctx.fillStyle = "#0a66c2";
      rr(ctx, cx - s * 0.46, cy - s * 0.46, s * 0.92, s * 0.92, s * 0.14); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "700 " + (s * 0.5) + "px Arial, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("in", cx, cy + s * 0.03);
    } else if (kind === "call") {
      ctx.fillStyle = "#34c759";
      ctx.beginPath(); ctx.arc(cx, cy, s * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = (s * 0.55) + "px " + SANS; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("☎", cx, cy);
    } else if (kind === "whatsapp") {
      ctx.fillStyle = "#25d366";
      ctx.beginPath(); ctx.arc(cx, cy, s * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = (s * 0.5) + "px " + SANS; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("✆", cx, cy);
    } else if (kind === "maps") {
      ctx.fillStyle = "#ea4335";
      ctx.beginPath(); ctx.arc(cx, cy - s * 0.1, s * 0.32, Math.PI, 0);
      ctx.lineTo(cx, cy + s * 0.48); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy - s * 0.1, s * 0.12, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawQr(ctx, text, x, y, size) {
    if (!window.qrcode) return false;
    var qr;
    try {
      qr = window.qrcode(0, "M");
      qr.addData(text);
      qr.make();
    } catch (_) {
      try { qr = window.qrcode(0, "L"); qr.addData(text); qr.make(); } catch (__) { return false; }
    }
    var n = qr.getModuleCount();
    var quiet = 3;
    var cell = Math.floor(size / (n + quiet * 2));
    if (cell < 1) cell = 1;
    var real = cell * (n + quiet * 2);
    var ox = Math.round(x + (size - real) / 2), oy = Math.round(y + (size - real) / 2);
    ctx.save();
    ctx.fillStyle = "#ffffff";
    rr(ctx, x, y, size, size, size * 0.07);
    ctx.fill();
    ctx.fillStyle = "#0d0d0f";
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      if (qr.isDark(r, c)) ctx.fillRect(ox + (c + quiet) * cell, oy + (r + quiet) * cell, cell, cell);
    }
    ctx.restore();
    return true;
  }

  /* ---------------- Main renderer ---------------- */
  function draw(ctx, W, H, opts) {
    opts = opts || {};
    var tplId = opts.templateId || (bridge && bridge.template()) || IDS[0];
    var th = THEMES[tplId] || THEMES[IDS[0]];
    var m = opts.model || model(!!opts.thumb);
    var hits = [];
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Background + subtle grid
    var bg = ctx.createLinearGradient(0, 0, W * 0.3, H);
    bg.addColorStop(0, th.bg1); bg.addColorStop(1, th.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    var gs = W / 24;
    ctx.strokeStyle = th.grid;
    ctx.lineWidth = Math.max(1, W / 1080);
    ctx.beginPath();
    for (var gx = gs; gx < W; gx += gs) { ctx.moveTo(Math.round(gx) + 0.5, 0); ctx.lineTo(Math.round(gx) + 0.5, H); }
    for (var gy = gs; gy < H; gy += gs) { ctx.moveTo(0, Math.round(gy) + 0.5); ctx.lineTo(W, Math.round(gy) + 0.5); }
    ctx.stroke();

    // Luxury frame with corner accents
    var inset = W * 0.035;
    ctx.strokeStyle = th.frame;
    ctx.lineWidth = Math.max(1.5, W * 0.0022);
    ctx.strokeRect(inset, inset * (H / W) * 0.8, W - inset * 2, H - inset * (H / W) * 1.6);
    var fy0 = inset * (H / W) * 0.8, fy1 = H - fy0;
    var cl = W * 0.045;
    ctx.strokeStyle = th.accent;
    ctx.lineWidth = Math.max(2.5, W * 0.005);
    [[inset, fy0, 1, 1], [W - inset, fy0, -1, 1], [inset, fy1, 1, -1], [W - inset, fy1, -1, -1]].forEach(function (c) {
      ctx.beginPath();
      ctx.moveTo(c[0] + c[2] * cl, c[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0], c[1] + c[3] * cl * 0.8);
      ctx.stroke();
    });

    // Layout in a virtual design space: width 1000, height proportional
    var U = W / 1000;            // unit
    var VH = H / U;              // virtual height (1250 for 4:5, 1778 for 9:16)
    var tall = VH > 1400;
    var padX = 78;
    var contentW = 1000 - padX * 2;
    var cx = 500;

    var contacts = [];
    if (m.tel) contacts.push({ kind: "call", label: t("call"), sub: m.phoneText, url: m.tel });
    if (m.wa) contacts.push({ kind: "whatsapp", label: t("whatsapp"), sub: m.waText, url: m.wa });
    if (m.maps) contacts.push({ kind: "maps", label: t("map"), sub: "", url: m.maps });

    var nSvc = m.services.length;
    // Section heights (virtual units)
    var topPad = tall ? 120 : 70;
    var headH = tall ? 330 : 290;
    var bottomH = tall ? 330 : 290;
    var socialH = m.socials.length ? (tall ? 230 : 200) : 0;
    var contactH = contacts.length ? (tall ? 130 : 112) : 0;
    var bottomPad = tall ? 110 : 66;
    var avail = VH - topPad - headH - socialH - contactH - bottomH - bottomPad;
    var rowGap = tall ? 22 : 16;
    var rows = Math.max(1, nSvc);
    var rowH = Math.min(tall ? 150 : 124, (avail - rowGap * (rows - 1)) / rows);
    var svcBlockH = nSvc ? rowH * nSvc + rowGap * (nSvc - 1) : 0;
    var extra = Math.max(0, avail - svcBlockH);
    var y = topPad + extra * 0.35;

    function X(v) { return v * U; }

    // WELCOME TO
    ctx.fillStyle = th.accent;
    ctx.font = "700 " + X(tall ? 24 : 22) + "px " + SANS;
    ctx.textBaseline = "alphabetic";
    spaced(ctx, t("welcome"), X(cx), X(y + 24), X(9));

    // Logo
    var logoSize = X(tall ? 150 : 128);
    var logoCy = X(y + (tall ? 130 : 112));
    drawLogo(ctx, X(cx), logoCy, logoSize, th, opts.logo || null);

    // Name
    var nameY = y + (tall ? 285 : 245);
    ctx.fillStyle = th.title;
    ctx.textAlign = "center";
    var ns = fit(ctx, m.name.toUpperCase(), X(contentW), X(tall ? 70 : 64), "800", SANS, X(30));
    ctx.font = "800 " + ns + "px " + SANS;
    ctx.fillText(ellipsize(ctx, m.name.toUpperCase(), X(contentW)), X(cx), X(nameY));

    // Tagline
    if (m.tagline) {
      ctx.fillStyle = th.sub;
      var ts = fit(ctx, m.tagline, X(contentW), X(tall ? 36 : 33), "italic 600", SERIF, X(18));
      ctx.font = "italic 600 " + ts + "px " + SERIF;
      ctx.fillText(ellipsize(ctx, m.tagline, X(contentW)), X(cx), X(nameY + (tall ? 56 : 50)));
    }
    // divider with diamond
    var dvY = nameY + (tall ? 92 : 82);
    var lg = ctx.createLinearGradient(X(padX + 60), 0, X(1000 - padX - 60), 0);
    lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(0.5, th.line); lg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.strokeStyle = lg;
    ctx.lineWidth = Math.max(1, X(2));
    ctx.beginPath(); ctx.moveTo(X(padX + 60), X(dvY)); ctx.lineTo(X(1000 - padX - 60), X(dvY)); ctx.stroke();
    ctx.fillStyle = th.accent;
    ctx.save(); ctx.translate(X(cx), X(dvY)); ctx.rotate(Math.PI / 4); ctx.fillRect(-X(6), -X(6), X(12), X(12)); ctx.restore();

    y = Math.max(topPad + headH + extra * 0.35, dvY + (tall ? 40 : 30));

    // Services
    m.services.forEach(function (s, i) {
      var ry = y + i * (rowH + rowGap);
      var x0 = padX, w0 = contentW;
      ctx.fillStyle = th.row;
      rr(ctx, X(x0), X(ry), X(w0), X(rowH), X(22)); ctx.fill();
      ctx.strokeStyle = th.rowLine; ctx.lineWidth = Math.max(1, X(1.6));
      rr(ctx, X(x0), X(ry), X(w0), X(rowH), X(22)); ctx.stroke();
      var ib = rowH * 0.62;
      var ibx = x0 + 22, iby = ry + (rowH - ib) / 2;
      ctx.fillStyle = th.iconBg;
      rr(ctx, X(ibx), X(iby), X(ib), X(ib), X(16)); ctx.fill();
      iconService(ctx, s.idx, X(ibx + ib / 2), X(iby + ib / 2), X(ib * 0.62), th.accent);
      var tx = ibx + ib + 26;
      var arrowR = rowH * 0.25;
      var arrowCx = x0 + w0 - 26 - arrowR;
      var textMax = arrowCx - arrowR - 20 - tx;
      ctx.textAlign = "left";
      ctx.fillStyle = th.text;
      var hasSub = !!s.subtitle;
      var tSize = fit(ctx, s.title, X(textMax), X(Math.min(38, rowH * 0.32)), "700", SANS, X(18));
      ctx.font = "700 " + tSize + "px " + SANS;
      ctx.fillText(ellipsize(ctx, s.title, X(textMax)), X(tx), X(hasSub ? ry + rowH * 0.45 : ry + rowH * 0.5 + 12));
      if (hasSub) {
        ctx.fillStyle = th.muted;
        var sSize = fit(ctx, s.subtitle, X(textMax), X(Math.min(27, rowH * 0.23)), "400", SANS, X(14));
        ctx.font = "400 " + sSize + "px " + SANS;
        ctx.fillText(ellipsize(ctx, s.subtitle, X(textMax)), X(tx), X(ry + rowH * 0.74));
      }
      ctx.strokeStyle = th.rowLine; ctx.lineWidth = Math.max(1, X(1.6));
      ctx.beginPath(); ctx.arc(X(arrowCx), X(ry + rowH / 2), X(arrowR), 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = th.accent;
      ctx.font = "700 " + X(arrowR * 1.2) + "px " + SANS;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("→", X(arrowCx), X(ry + rowH / 2 + 1));
      ctx.textBaseline = "alphabetic";
      if (s.url) hits.push({ kind: "service", x: X(x0), y: X(ry), w: X(w0), h: X(rowH), uri: s.url });
    });
    y += svcBlockH + extra * 0.3;

    // Socials
    if (m.socials.length) {
      var labY = y + (tall ? 40 : 34);
      ctx.fillStyle = th.accent;
      ctx.font = "700 " + X(22) + "px " + SANS;
      ctx.textAlign = "center";
      var labTxt = t("connect");
      spaced(ctx, labTxt, X(cx), X(labY), X(7));
      ctx.font = "700 " + X(22) + "px " + SANS;
      var labW = ctx.measureText(labTxt).width + X(7) * labTxt.length + X(40);
      ctx.strokeStyle = th.line; ctx.lineWidth = Math.max(1, X(1.6));
      ctx.beginPath();
      ctx.moveTo(X(padX), X(labY - 7)); ctx.lineTo(X(cx) - labW / 2, X(labY - 7));
      ctx.moveTo(X(cx) + labW / 2, X(labY - 7)); ctx.lineTo(X(1000 - padX), X(labY - 7));
      ctx.stroke();
      var tileTop = labY + (tall ? 26 : 22);
      var tileH = socialH - (tileTop - y) - (tall ? 24 : 18);
      var gap = 18;
      var n = m.socials.length;
      var tileW = (contentW - gap * (n - 1)) / n;
      m.socials.forEach(function (so, i) {
        var tx0 = padX + i * (tileW + gap);
        ctx.fillStyle = th.tile;
        rr(ctx, X(tx0), X(tileTop), X(tileW), X(tileH), X(20)); ctx.fill();
        ctx.strokeStyle = th.tileLine; ctx.lineWidth = Math.max(1, X(1.5));
        rr(ctx, X(tx0), X(tileTop), X(tileW), X(tileH), X(20)); ctx.stroke();
        var isz = Math.min(tileW * 0.34, tileH * 0.36, 64);
        iconSocial(ctx, so.kind, X(tx0 + tileW / 2), X(tileTop + tileH * 0.3), X(isz));
        ctx.textAlign = "center";
        ctx.fillStyle = th.text;
        var lsz = fit(ctx, so.label, X(tileW - 16), X(n >= 4 ? 28 : 32), "700", SANS, X(14));
        ctx.font = "700 " + lsz + "px " + SANS;
        ctx.fillText(ellipsize(ctx, so.label, X(tileW - 16)), X(tx0 + tileW / 2), X(tileTop + tileH * 0.66));
        if (so.handle) {
          ctx.fillStyle = th.muted;
          var hsz = fit(ctx, so.handle, X(tileW - 16), X(n >= 4 ? 21 : 24), "400", SANS, X(11));
          ctx.font = "400 " + hsz + "px " + SANS;
          ctx.fillText(ellipsize(ctx, so.handle, X(tileW - 16)), X(tx0 + tileW / 2), X(tileTop + tileH * 0.86));
        }
        hits.push({ kind: "social", x: X(tx0), y: X(tileTop), w: X(tileW), h: X(tileH), uri: so.url });
      });
      y += socialH;
    }

    // Contact buttons (Call / WhatsApp / Maps) – only when provided
    if (contacts.length) {
      var cGap = 18;
      var cn = contacts.length;
      var cW = (contentW - cGap * (cn - 1)) / cn;
      var cH = contactH - (tall ? 30 : 24);
      contacts.forEach(function (c, i) {
        var x0 = padX + i * (cW + cGap);
        ctx.fillStyle = th.row;
        rr(ctx, X(x0), X(y), X(cW), X(cH), X(cH / 2)); ctx.fill();
        ctx.strokeStyle = th.rowLine; ctx.lineWidth = Math.max(1, X(1.6));
        rr(ctx, X(x0), X(y), X(cW), X(cH), X(cH / 2)); ctx.stroke();
        var isz = cH * 0.56;
        var label = c.label + (c.sub && cn <= 2 ? "  " + c.sub : "");
        var cSize = Math.min(30, cH * 0.36);
        ctx.font = "700 " + X(cSize) + "px " + SANS;
        var iszProbe = cH * 0.56;
        if (c.sub && ctx.measureText(label).width / U > cW - iszProbe - 50) label = c.label;
        while (ctx.measureText(label).width / U > cW - iszProbe - 50 && cSize > 14) { cSize -= 1; ctx.font = "700 " + X(cSize) + "px " + SANS; }
        var lw = ctx.measureText(label).width / U;
        var startX = x0 + Math.max(18, (cW - isz - 14 - lw) / 2);
        iconSocial(ctx, c.kind, X(startX + isz / 2), X(y + cH / 2), X(isz));
        ctx.fillStyle = th.text;
        ctx.textAlign = "left"; ctx.textBaseline = "middle";
        ctx.fillText(ellipsize(ctx, label, X(x0 + cW - 14 - startX - isz - 14)), X(startX + isz + 14), X(y + cH / 2 + 1));
        ctx.textBaseline = "alphabetic";
        hits.push({ kind: c.kind, x: X(x0), y: X(y), w: X(cW), h: X(cH), uri: c.url });
      });
      y += contactH;
    }

    // Bottom panel: website CTA + QR
    var pTop = VH - bottomPad - bottomH;
    if (y > pTop) pTop = y;
    var pH = VH - bottomPad - pTop;
    ctx.fillStyle = th.panel;
    rr(ctx, X(padX), X(pTop), X(contentW), X(pH), X(26)); ctx.fill();
    ctx.strokeStyle = th.panelLine; ctx.lineWidth = Math.max(1.5, X(2.2));
    rr(ctx, X(padX), X(pTop), X(contentW), X(pH), X(26)); ctx.stroke();

    var qrSize = Math.min(pH - 56, tall ? 250 : 220);
    var qrX = 1000 - padX - 30 - qrSize;
    var qrY = pTop + (pH - qrSize - 26) / 2;
    drawQr(ctx, m.qr, X(qrX), X(qrY), X(qrSize));
    hits.push({ kind: "qr", x: X(qrX), y: X(qrY), w: X(qrSize), h: X(qrSize), uri: m.qr });
    ctx.fillStyle = th.muted;
    ctx.font = "600 " + X(17) + "px " + SANS;
    ctx.textAlign = "center";
    spaced(ctx, t("scan"), X(qrX + qrSize / 2), X(qrY + qrSize + 22), X(4));

    var leftX = padX + 40;
    var leftMax = qrX - 30 - leftX;
    ctx.textAlign = "left";
    ctx.fillStyle = th.accent;
    ctx.font = "700 " + X(22) + "px " + SANS;
    var vt = t("visit");
    var vx = leftX;
    vt.split("").forEach(function (ch) { ctx.fillText(ch, X(vx), X(pTop + pH * 0.3)); vx += ctx.measureText(ch).width / U + 6; });

    var pillH = Math.min(92, pH * 0.32);
    var pillY = pTop + pH * 0.38;
    var site = m.website || m.qr;
    var siteTxt = prettyHost(site);
    ctx.font = "800 " + X(pillH * 0.46) + "px " + SANS;
    var stW = ctx.measureText(siteTxt).width / U;
    var pillW = Math.min(leftMax, stW + pillH * 1.5);
    var grad = ctx.createLinearGradient(X(leftX), 0, X(leftX + pillW), 0);
    grad.addColorStop(0, th.accent); grad.addColorStop(1, th.accent2);
    ctx.fillStyle = grad;
    rr(ctx, X(leftX), X(pillY), X(pillW), X(pillH), X(pillH / 2)); ctx.fill();
    ctx.fillStyle = th.accentInk;
    var psz = fit(ctx, siteTxt, X(pillW - pillH * 1.3), X(pillH * 0.46), "800", SANS, X(16));
    ctx.font = "800 " + psz + "px " + SANS;
    ctx.textBaseline = "middle";
    ctx.fillText(ellipsize(ctx, siteTxt, X(pillW - pillH * 1.3)), X(leftX + pillH * 0.45), X(pillY + pillH / 2 + 1));
    ctx.font = "800 " + X(pillH * 0.46) + "px " + SANS;
    ctx.textAlign = "right";
    ctx.fillText("→", X(leftX + pillW - pillH * 0.4), X(pillY + pillH / 2 + 1));
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    hits.push({ kind: "website", x: X(leftX), y: X(pillY), w: X(pillW), h: X(pillH), uri: site });

    ctx.fillStyle = th.muted;
    ctx.font = "400 " + X(22) + "px " + SANS;
    var hint = t("tapScan");
    var hsz2 = fit(ctx, hint, X(leftMax), X(22), "400", SANS, X(12));
    ctx.font = "400 " + hsz2 + "px " + SANS;
    ctx.fillText(hint, X(leftX), X(pillY + pillH + pH * 0.14));

    ctx.restore();
    hitsBySize[W + "x" + H] = hits;
    window.__wishoraVcardHits = { size: W + "x" + H, hits: hits, qr: m.qr };
    return hits;
  }

  function logoFor(photoImg, thumb) {
    if (thumb) return null;
    try {
      if (bridge && bridge.hasUpload() && photoImg && photoImg.naturalWidth) return photoImg;
    } catch (_) {}
    return null;
  }

  /* ---------------- Editor form ---------------- */
  function inputEl(id, type, ph, max) {
    var i = document.createElement("input");
    i.type = type || "text"; i.id = id; i.placeholder = ph || ""; i.maxLength = max || 200;
    i.autocomplete = "off"; i.spellcheck = false;
    return i;
  }
  function field(labelKey, input) {
    var f = document.createElement("div");
    f.className = "field vc-field";
    var l = document.createElement("label");
    l.setAttribute("for", input.id);
    l.setAttribute("data-vc-k", labelKey);
    l.textContent = t(labelKey);
    f.appendChild(l); f.appendChild(input);
    return f;
  }
  function grid2(a, b) {
    var g = document.createElement("div");
    g.className = "vc-grid-2";
    g.appendChild(a); g.appendChild(b);
    return g;
  }

  function buildForm() {
    if ($("vcard-panel")) return;
    var anchor = document.querySelector(".simple-inputs-block");
    if (!anchor) return;
    var d = document.createElement("details");
    d.className = "smart-invite-panel vcard-panel";
    d.id = "vcard-panel";
    d.hidden = true;
    d.open = true;
    var sum = document.createElement("summary");
    sum.className = "smart-invite-summary";
    sum.innerHTML = '<span class="smart-invite-summary-title" data-vc-k="details"></span><span class="smart-invite-summary-sub" data-vc-k="detailsSub"></span>';
    d.appendChild(sum);
    var body = document.createElement("div");
    body.className = "smart-invite-body vcard-body";

    body.appendChild(field("tagline", inputEl("vc-tagline", "text", "Professional Services & Solutions", 120)));
    body.appendChild(grid2(
      field("phone", inputEl("vc-phone", "tel", "+91 98765 43210", 24)),
      field("wa", inputEl("vc-whatsapp", "tel", "+91 98765 43210", 24))
    ));
    body.appendChild(grid2(
      field("web", inputEl("vc-website", "url", "https://yourwebsite.com", 300)),
      field("maps", inputEl("vc-maps", "text", "https://maps.app.goo.gl/...", 300))
    ));

    var sh = document.createElement("div");
    sh.className = "vc-section-lbl"; sh.setAttribute("data-vc-k", "services");
    body.appendChild(sh);
    var svcWrap = document.createElement("div");
    svcWrap.id = "vc-services";
    for (var i = 0; i < 4; i++) {
      var row = document.createElement("div");
      row.className = "vc-svc-row";
      row.setAttribute("data-vc-svc", String(i));
      var n = document.createElement("span");
      n.className = "vc-svc-num"; n.textContent = String(i + 1);
      row.appendChild(n);
      var cols = document.createElement("div");
      cols.className = "vc-svc-cols";
      var a = inputEl("vc-svc-title-" + i, "text", "", 80); a.setAttribute("data-vc-k-ph", "svcTitle");
      var b = inputEl("vc-svc-sub-" + i, "text", "", 120); b.setAttribute("data-vc-k-ph", "svcSub");
      var c = inputEl("vc-svc-url-" + i, "url", "https://...", 400); c.setAttribute("data-vc-k-ph", "svcUrl");
      cols.appendChild(a); cols.appendChild(b); cols.appendChild(c);
      row.appendChild(cols);
      svcWrap.appendChild(row);
    }
    body.appendChild(svcWrap);
    var more = document.createElement("button");
    more.type = "button"; more.className = "vc-more-btn"; more.id = "vc-more-services";
    body.appendChild(more);

    var so = document.createElement("div");
    so.className = "vc-section-lbl"; so.setAttribute("data-vc-k", "social");
    body.appendChild(so);
    var hint = document.createElement("div");
    hint.className = "smart-invite-hint"; hint.setAttribute("data-vc-k", "socialHint");
    body.appendChild(hint);
    body.appendChild(grid2(
      field2("▶ YouTube", inputEl("vc-youtube", "text", "@yourchannel", 200)),
      field2("◎ Instagram", inputEl("vc-instagram", "text", "@yourhandle", 200))
    ));
    body.appendChild(grid2(
      field2("f Facebook", inputEl("vc-facebook", "text", "yourpage", 200)),
      field2("in LinkedIn", inputEl("vc-linkedin", "text", "your-profile", 200))
    ));
    d.appendChild(body);
    anchor.parentNode.insertBefore(d, anchor.nextSibling);

    function bind(id, key) {
      var el = $(id);
      if (!el) return;
      el.addEventListener("input", function () { data[key] = el.value; });
    }
    bind("vc-tagline", "tagline"); bind("vc-phone", "phone"); bind("vc-whatsapp", "whatsapp");
    bind("vc-website", "website"); bind("vc-maps", "maps");
    bind("vc-youtube", "youtube"); bind("vc-instagram", "instagram"); bind("vc-facebook", "facebook"); bind("vc-linkedin", "linkedin");
    for (var k = 0; k < 4; k++) {
      (function (idx) {
        [["title", "title"], ["sub", "subtitle"], ["url", "url"]].forEach(function (p) {
          var el = $("vc-svc-" + p[0] + "-" + idx);
          if (el) el.addEventListener("input", function () { data.services[idx][p[1]] = el.value; });
        });
      })(k);
    }
    more.addEventListener("click", function () { showAllServices = !showAllServices; syncServiceRows(); });
    syncInputs();
    applyLabels();
  }
  function field2(label, input) {
    var f = document.createElement("div");
    f.className = "field vc-field";
    var l = document.createElement("label");
    l.setAttribute("for", input.id);
    l.textContent = label;
    f.appendChild(l); f.appendChild(input);
    return f;
  }

  function syncInputs() {
    var set = function (id, v) { var el = $(id); if (el && el.value !== (v || "")) el.value = v || ""; };
    set("vc-tagline", data.tagline); set("vc-phone", data.phone); set("vc-whatsapp", data.whatsapp);
    set("vc-website", data.website); set("vc-maps", data.maps);
    set("vc-youtube", data.youtube); set("vc-instagram", data.instagram); set("vc-facebook", data.facebook); set("vc-linkedin", data.linkedin);
    for (var i = 0; i < 4; i++) {
      set("vc-svc-title-" + i, data.services[i].title);
      set("vc-svc-sub-" + i, data.services[i].subtitle);
      set("vc-svc-url-" + i, data.services[i].url);
    }
    if ((data.services[2].title || data.services[2].url || data.services[3].title || data.services[3].url)) showAllServices = true;
    syncServiceRows();
  }
  function syncServiceRows() {
    for (var i = 2; i < 4; i++) {
      var r = document.querySelector('[data-vc-svc="' + i + '"]');
      if (r) r.hidden = !showAllServices;
    }
    var b = $("vc-more-services");
    if (b) b.textContent = showAllServices ? t("less") : t("more");
  }

  function applyLabels() {
    var p = $("vcard-panel");
    if (!p) return;
    Array.prototype.forEach.call(p.querySelectorAll("[data-vc-k]"), function (el) { el.textContent = t(el.getAttribute("data-vc-k")); });
    Array.prototype.forEach.call(p.querySelectorAll("[data-vc-k-ph]"), function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-vc-k-ph"))); });
    syncServiceRows();
    var tabs = document.querySelectorAll('[data-simple-cat="visiting-card"], [data-simple-cat="business"]');
    Array.prototype.forEach.call(tabs, function (tb) { tb.textContent = t("cat"); });
    IDS.forEach(function (id) {
      Array.prototype.forEach.call(document.querySelectorAll('.gallery-card[data-gallery-template="' + id + '"] .gallery-card-name'), function (n) {
        n.textContent = THEMES[id].name;
      });
    });
  }

  function syncEditor() {
    buildForm();
    var on = active();
    var p = $("vcard-panel");
    if (p) p.hidden = !on;
    document.body.classList.toggle("vcard-active", on);
    var inputs = document.querySelector(".simple-inputs-block");
    if (inputs) {
      var wish = $("message");
      var wishField = wish ? wish.closest(".field") : null;
      if (wishField) wishField.hidden = on;
      var lbl = $("to-label");
      if (lbl) {
        if (on) lbl.textContent = t("name");
        else if (lastActive && bridge && bridge.restoreNameLabel) bridge.restoreNameLabel();
      }
    }
    var sp = $("smart-invite-panel");
    if (sp) sp.hidden = on;
    var pt = $("photo-upload-text");
    if (pt && on && bridge && !bridge.hasUpload()) pt.textContent = t("logo");
    if (on && !lastActive) {
      // First activation: give the card a gorgeous business name unless the user typed their own.
      var cur = String((bridge && bridge.name()) || "").trim();
      if (!cur || (bridge && bridge.isDefaultName && bridge.isDefaultName(cur))) {
        savedNameBefore = cur;
        if (bridge && bridge.setName) bridge.setName(data.name || DEFAULTS.name);
      }
    }
    if (!on && lastActive) {
      var now = String((bridge && bridge.name()) || "").trim();
      if (savedNameBefore !== null && (now === (data.name || DEFAULTS.name) || now === DEFAULTS.name)) {
        if (bridge && bridge.setName) bridge.setName(savedNameBefore);
      }
      savedNameBefore = null;
      var pt2 = $("photo-upload-text");
      if (pt2 && bridge && bridge.refreshPhotoLabel) bridge.refreshPhotoLabel();
    }
    lastActive = on;
    applyLabels();
    syncPdfLabels();
    if (!on) hideViewerActions();
  }

  /* ---------------- 3D viewer: full card image + clickable actions ---------------- */
  var tiltImgCache = { key: "", url: "" };
  function tiltImage() {
    var m = model(false);
    var logo = null;
    try { logo = bridge && bridge.hasUpload() ? bridge.photoImg() : null; } catch (_) {}
    var key = JSON.stringify([bridge.template(), m, logo ? (logo.src || "").length : 0, lang(), bridge.ratioDims().join("x")]);
    if (tiltImgCache.key === key) return tiltImgCache.url;
    var dims = bridge.ratioDims();
    var c = document.createElement("canvas");
    c.width = Math.round(dims[0] / 2); c.height = Math.round(dims[1] / 2);
    draw(c.getContext("2d"), c.width, c.height, { logo: logo, model: m });
    tiltImgCache = { key: key, url: c.toDataURL("image/jpeg", 0.92) };
    return tiltImgCache.url;
  }

  function syncTilt() {
    var modal = $("tilt-modal");
    if (!modal) return;
    var on = active();
    modal.classList.toggle("vcard-tilt", on);
    if (!on) { hideViewerActions(); return; }
    try {
      var url = tiltImage();
      ["tilt-bg-img", "tilt-flip-front-bg"].forEach(function (id) { var im = $(id); if (im) im.src = url; });
      var faces = modal.querySelectorAll(".tilt-face-bg");
      Array.prototype.forEach.call(faces, function (im) { if (!im.id) im.src = url; });
    } catch (_) {}
    if (document.body.classList.contains("wishora-share-viewer")) showViewerActions();
    else hideViewerActions();
  }

  function actionList() {
    var m = model(false);
    var out = [];
    if (m.tel) out.push({ kind: "call", label: "📞 " + t("call"), url: m.tel });
    if (m.wa) out.push({ kind: "whatsapp", label: "💬 " + t("whatsapp"), url: m.wa });
    if (m.website) out.push({ kind: "website", label: "🌐 " + prettyHost(m.website), url: m.website });
    if (m.maps) out.push({ kind: "maps", label: "📍 " + t("map"), url: m.maps });
    m.services.forEach(function (s) { if (s.url) out.push({ kind: "service", label: s.title + " →", url: s.url }); });
    m.socials.forEach(function (s) { out.push({ kind: s.kind, label: s.label, url: s.url }); });
    return out;
  }
  function showViewerActions() {
    var modal = $("tilt-modal");
    if (!modal) return;
    var box = $("vcard-viewer-actions");
    if (!box) {
      box = document.createElement("div");
      box.id = "vcard-viewer-actions";
      box.className = "vcard-viewer-actions";
      var shell = modal.querySelector(".tilt-shell") || modal;
      var cta = $("tilt-viewer-cta");
      if (cta && cta.parentNode === shell) shell.insertBefore(box, cta); else shell.appendChild(box);
    }
    box.innerHTML = "";
    actionList().forEach(function (a) {
      var link = document.createElement("a");
      link.className = "vcard-viewer-btn is-" + a.kind;
      link.href = a.url;
      if (!/^tel:/i.test(a.url)) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
      link.textContent = a.label;
      link.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
      box.appendChild(link);
    });
    box.hidden = !box.children.length;
    modal.classList.toggle("has-vcard-actions", !box.hidden);
  }
  function hideViewerActions() {
    var box = $("vcard-viewer-actions");
    if (box) box.hidden = true;
    var modal = $("tilt-modal");
    if (modal) modal.classList.remove("has-vcard-actions");
  }

  /* ---------------- Clickable PDF ---------------- */
  function buildPdf() {
    var dims = bridge.ratioDims();
    var W = 2160, Hh = Math.round(2160 * dims[1] / dims[0]);
    if (dims[0] > dims[1]) { W = 2700; Hh = Math.round(2700 * dims[1] / dims[0]); }
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    return ready.then(function () {
      var c = document.createElement("canvas");
      c.width = W; c.height = Hh;
      var ctx = c.getContext("2d");
      var logo = null;
      try { logo = bridge.hasUpload() ? bridge.photoImg() : null; } catch (_) {}
      var hits = draw(ctx, W, Hh, { logo: logo });
      var jpeg = c.toDataURL("image/jpeg", 0.95);
      var pageW = W * 72 / 240, pageH = Hh * 72 / 240;
      var links = hits.filter(function (h) { return /^(https?:\/\/|tel:|mailto:)/i.test(h.uri); });
      var blob = window.WishoraPdf.build({
        jpegDataUrl: jpeg, imgW: W, imgH: Hh, pageW: pageW, pageH: pageH,
        links: links, title: (model(false).name || "Wishora") + " - Visiting Card"
      });
      window.__wishoraLastPdf = { bytes: blob.size, links: links.map(function (l) { return l.uri; }), vcard: true, w: W, h: Hh };
      window.__wishoraLastVcardPdfLinks = links;
      return blob;
    });
  }

  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (_) {} }, 5000);
  }

  function syncPdfLabels() {
    var on = active();
    var dl = $("download-pdf");
    if (dl) {
      var b = dl.querySelector("b"), s = dl.querySelector("small");
      if (on) { if (b) b.textContent = t("dlPdf"); if (s) s.textContent = t("dlPdfSub"); }
      else if (dl.getAttribute("data-vc-relabel") === "1" && window.WishoraSharePlusLabels) { /* labels restored below */ }
    }
    var sh = $("share-pdf");
    if (sh && on) {
      var b2 = sh.querySelector("b") || sh.querySelector("[data-k='shPdf']");
      var s2 = sh.querySelector("small") || sh.querySelector("[data-k='shPdfSub']");
      if (b2) b2.textContent = t("shPdf");
      if (s2) s2.textContent = t("shPdfSub");
    }
  }

  // Intercept Clickable PDF buttons while a visiting card is active (capture phase beats existing handlers).
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("#download-pdf, #share-pdf") : null;
    if (!btn || !active()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (btn.disabled) return;
    btn.disabled = true;
    var note = btn.id === "download-pdf" ? $("download-note") : $("share-sheet-note");
    buildPdf().then(function (blob) {
      if (btn.id === "share-pdf") {
        var file = new File([blob], t("pdfName"), { type: "application/pdf" });
        if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
          return navigator.share({ files: [file], title: model(false).name || "Visiting Card" }).catch(function () { downloadBlob(blob, t("pdfName")); });
        }
        downloadBlob(blob, t("pdfName"));
        return;
      }
      downloadBlob(blob, t("pdfName"));
    }).then(function () { btn.disabled = false; }, function () { btn.disabled = false; if (note) note.textContent = "PDF failed"; });
  }, true);


  /* ================= 5 additional DISTINCT visiting card layouts ================= */
  function drawAltLayout(ctx, W, H, opts, tplId) {
    var th = THEMES[tplId];
    var m = opts.model || model(!!opts.thumb);
    var hits = [];
    var U = W / 1000;
    var VH = H / U;
    var tall = VH > 1400;
    function X(v) { return v * U; }
    var padX = 76;
    var contentW = 1000 - padX * 2;
    var cx = 500;
    var layout = th.layout;

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // ---- background ----
    var bg = ctx.createLinearGradient(0, 0, W * 0.2, H);
    bg.addColorStop(0, th.bg1);
    if (th.bgMid) bg.addColorStop(0.5, th.bgMid);
    bg.addColorStop(1, th.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    if (layout === "arch") {
      // soft radial glow behind arch
      var rg = ctx.createRadialGradient(W / 2, H * 0.12, 10, W / 2, H * 0.12, W * 0.7);
      rg.addColorStop(0, "rgba(233,185,79,0.20)"); rg.addColorStop(1, "rgba(233,185,79,0)");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(233,185,79,0.55)";
      ctx.lineWidth = Math.max(1.5, X(2.5));
      ctx.strokeRect(X(30), X(30), W - X(60), H - X(60));
      ctx.strokeStyle = "rgba(233,185,79,0.25)";
      ctx.lineWidth = Math.max(1, X(1.2));
      ctx.strokeRect(X(42), X(42), W - X(84), H - X(84));
    } else if (layout === "split") {
      ctx.strokeStyle = "rgba(217,189,134,0.35)";
      ctx.lineWidth = Math.max(1, X(1.5));
      var st = W / 18;
      ctx.beginPath();
      for (var sx = st; sx < W; sx += st) { ctx.moveTo(sx, 0); ctx.lineTo(sx, H); }
      ctx.stroke();
      ctx.strokeStyle = th.frame; ctx.lineWidth = Math.max(2, X(3));
      ctx.strokeRect(X(28), X(28), W - X(56), H - X(56));
    } else if (layout === "ivory") {
      // double-line gold frame
      ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(2, X(3.2));
      ctx.strokeRect(X(34), X(34), W - X(68), H - X(68));
      ctx.lineWidth = Math.max(1, X(1.3));
      ctx.strokeRect(X(46), X(46), W - X(92), H - X(92));
      // corner squares
      ctx.fillStyle = th.accent;
      [[34, 34], [966, 34], [34, VH - 34], [966, VH - 34]].forEach(function (p) {
        ctx.save(); ctx.translate(X(p[0]), X(p[1])); ctx.rotate(Math.PI / 4); ctx.fillRect(-X(9), -X(9), X(18), X(18)); ctx.restore();
      });
    } else if (layout === "neon") {
      // subtle diagonal tech lines
      ctx.strokeStyle = "rgba(80,220,255,0.06)";
      ctx.lineWidth = Math.max(1, X(2));
      ctx.beginPath();
      for (var dx = -VH; dx < 1000; dx += 70) { ctx.moveTo(X(dx), H); ctx.lineTo(X(dx + VH), 0); }
      ctx.stroke();
      var ng = ctx.createRadialGradient(W * 0.85, H * 0.05, 5, W * 0.85, H * 0.05, W * 0.8);
      ng.addColorStop(0, "rgba(40,220,255,0.22)"); ng.addColorStop(1, "rgba(40,220,255,0)");
      ctx.fillStyle = ng; ctx.fillRect(0, 0, W, H);
      // neon accent bar at very top: cyan -> gold
      var nb = ctx.createLinearGradient(0, 0, W, 0);
      nb.addColorStop(0, "#22e0ff"); nb.addColorStop(0.55, "#6f8cff"); nb.addColorStop(1, "#f5c451");
      ctx.fillStyle = nb;
      ctx.fillRect(0, 0, W, X(16));
      ctx.strokeStyle = "rgba(90,220,255,0.45)"; ctx.lineWidth = Math.max(1.5, X(2));
      rr(ctx, X(26), X(34), W - X(52), H - X(60), X(34)); ctx.stroke();
    } else if (layout === "velvet") {
      var vg = ctx.createRadialGradient(W / 2, H * 0.3, 20, W / 2, H * 0.4, H * 0.7);
      vg.addColorStop(0, "rgba(255,120,120,0.10)"); vg.addColorStop(1, "rgba(0,0,0,0.25)");
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(240,200,120,0.6)"; ctx.lineWidth = Math.max(1.5, X(2.4));
      ctx.strokeRect(X(36), X(36), W - X(72), H - X(72));
      // ornamental corner flourishes
      ctx.strokeStyle = "#f0c878"; ctx.lineWidth = Math.max(2, X(3.2));
      ctx.lineCap = "round";
      [[60, 60, 1, 1], [940, 60, -1, 1], [60, VH - 60, 1, -1], [940, VH - 60, -1, -1]].forEach(function (c) {
        var x0 = c[0], y0 = c[1], fx = c[2], fy = c[3];
        ctx.beginPath();
        ctx.moveTo(X(x0 + fx * 120), X(y0));
        ctx.quadraticCurveTo(X(x0), X(y0), X(x0), X(y0 + fy * 120));
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(X(x0 + fx * 80), X(y0 + fy * 22));
        ctx.quadraticCurveTo(X(x0 + fx * 22), X(y0 + fy * 22), X(x0 + fx * 22), X(y0 + fy * 80));
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(X(x0 + fx * 46), X(y0 + fy * 46), X(9), 0, Math.PI * 2);
        ctx.stroke();
        // small leaf curls
        ctx.beginPath();
        ctx.moveTo(X(x0 + fx * 120), X(y0));
        ctx.quadraticCurveTo(X(x0 + fx * 100), X(y0 + fy * 30), X(x0 + fx * 76), X(y0 + fy * 18));
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(X(x0), X(y0 + fy * 120));
        ctx.quadraticCurveTo(X(x0 + fx * 30), X(y0 + fy * 100), X(x0 + fx * 18), X(y0 + fy * 76));
        ctx.stroke();
      });
    }

    var contacts = [];
    if (m.tel) contacts.push({ kind: "call", label: t("call"), url: m.tel });
    if (m.wa) contacts.push({ kind: "whatsapp", label: t("whatsapp"), url: m.wa });
    if (m.maps) contacts.push({ kind: "maps", label: t("map"), url: m.maps });

    var nameFont = (layout === "ivory" || layout === "velvet" || layout === "arch") ? SERIF : SANS;
    var top = tall ? 110 : 72;

    // ---- header ----
    if (layout === "split") {
      // split header: circular logo left, name + tagline right, on a champagne band
      var bandY = tall ? 90 : 64;
      var bandH = tall ? 330 : 290;
      ctx.fillStyle = "rgba(217,189,134,0.10)";
      rr(ctx, X(padX - 16), X(bandY), X(contentW + 32), X(bandH), X(30)); ctx.fill();
      ctx.strokeStyle = "rgba(217,189,134,0.45)"; ctx.lineWidth = Math.max(1, X(1.8));
      rr(ctx, X(padX - 16), X(bandY), X(contentW + 32), X(bandH), X(30)); ctx.stroke();
      var lSize = X(bandH * 0.62);
      var lcx = X(padX + 30) + lSize * 0.62;
      var lcy = X(bandY + bandH / 2);
      ctx.save();
      ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(2, X(4));
      ctx.beginPath(); ctx.arc(lcx, lcy, lSize * 0.74, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      drawLogo(ctx, lcx, lcy, lSize, th, opts.logo || null);
      var tx0 = padX + 30 + (lSize * 1.48) / U + 36;
      var tmax = 1000 - padX - 20 - tx0;
      ctx.textAlign = "left";
      ctx.fillStyle = th.accent;
      ctx.font = "700 " + X(20) + "px " + SANS;
      var wtxt = t("welcome");
      var wx = tx0;
      wtxt.split("").forEach(function (ch) { ctx.fillText(ch, X(wx), X(bandY + bandH * 0.27)); wx += ctx.measureText(ch).width / U + 5; });
      ctx.fillStyle = th.title;
      var nsz = fit(ctx, m.name.toUpperCase(), X(tmax), X(tall ? 64 : 58), "800", SANS, X(26));
      ctx.font = "800 " + nsz + "px " + SANS;
      ctx.fillText(ellipsize(ctx, m.name.toUpperCase(), X(tmax)), X(tx0), X(bandY + bandH * 0.55));
      if (m.tagline) {
        ctx.fillStyle = th.sub;
        var tsz = fit(ctx, m.tagline, X(tmax), X(30), "500", SANS, X(16));
        ctx.font = "500 " + tsz + "px " + SANS;
        ctx.fillText(ellipsize(ctx, m.tagline, X(tmax)), X(tx0), X(bandY + bandH * 0.76));
      }
      top = bandY + bandH + (tall ? 60 : 44);
    } else if (layout === "neon") {
      // geometric header: hexagon badge left of a left-aligned name block, with neon underline
      var hy = tall ? 120 : 84;
      var hexR = tall ? 92 : 80;
      var hcx = padX + hexR;
      var hcy = hy + hexR;
      ctx.save();
      ctx.beginPath();
      for (var k = 0; k < 6; k++) {
        var ang = Math.PI / 6 + k * Math.PI / 3;
        var px = X(hcx + Math.cos(ang) * hexR * 1.12), py = X(hcy + Math.sin(ang) * hexR * 1.12);
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fill();
      var hg = ctx.createLinearGradient(X(hcx - hexR), X(hcy - hexR), X(hcx + hexR), X(hcy + hexR));
      hg.addColorStop(0, "#22e0ff"); hg.addColorStop(1, "#f5c451");
      ctx.strokeStyle = hg; ctx.lineWidth = Math.max(2, X(4)); ctx.stroke();
      ctx.restore();
      drawLogo(ctx, X(hcx), X(hcy), X(hexR * 1.25), th, opts.logo || null);
      var nx0 = hcx + hexR * 1.12 + 40;
      var nmax = 1000 - padX - nx0;
      ctx.textAlign = "left";
      ctx.fillStyle = "#5fe6ff";
      ctx.font = "700 " + X(20) + "px " + SANS;
      ctx.fillText("// " + t("welcome"), X(nx0), X(hy + hexR * 0.55));
      ctx.fillStyle = th.title;
      var nsz2 = fit(ctx, m.name, X(nmax), X(tall ? 66 : 58), "800", SANS, X(26));
      ctx.font = "800 " + nsz2 + "px " + SANS;
      ctx.fillText(ellipsize(ctx, m.name, X(nmax)), X(nx0), X(hy + hexR * 1.15));
      if (m.tagline) {
        ctx.fillStyle = th.sub;
        var tsz2 = fit(ctx, m.tagline, X(nmax), X(28), "500", SANS, X(15));
        ctx.font = "500 " + tsz2 + "px " + SANS;
        ctx.fillText(ellipsize(ctx, m.tagline, X(nmax)), X(nx0), X(hy + hexR * 1.62));
      }
      var ulY = hy + hexR * 2 + 36;
      var ul = ctx.createLinearGradient(X(padX), 0, X(1000 - padX), 0);
      ul.addColorStop(0, "#22e0ff"); ul.addColorStop(1, "#f5c451");
      ctx.fillStyle = ul;
      rr(ctx, X(padX), X(ulY), X(contentW), X(6), X(3)); ctx.fill();
      top = ulY + (tall ? 60 : 44);
    } else {
      // centered headers: arch / ivory / velvet
      ctx.textAlign = "center";
      if (layout === "arch") {
        // ornate arch framing the logo
        var aTop = top + 10;
        var aW = tall ? 330 : 290;
        var aH = tall ? 330 : 290;
        var ax = cx - aW / 2;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(X(ax), X(aTop + aH));
        ctx.lineTo(X(ax), X(aTop + aW / 2));
        ctx.arc(X(cx), X(aTop + aW / 2), X(aW / 2), Math.PI, 0);
        ctx.lineTo(X(ax + aW), X(aTop + aH));
        ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(2, X(4));
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(X(ax + 14), X(aTop + aH));
        ctx.lineTo(X(ax + 14), X(aTop + aW / 2));
        ctx.arc(X(cx), X(aTop + aW / 2), X(aW / 2 - 14), Math.PI, 0);
        ctx.lineTo(X(ax + aW - 14), X(aTop + aH));
        ctx.strokeStyle = "rgba(255,240,184,0.55)"; ctx.lineWidth = Math.max(1, X(1.6));
        ctx.stroke();
        // finial
        ctx.fillStyle = th.accent;
        ctx.beginPath(); ctx.arc(X(cx), X(aTop - 8), X(9), 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawLogo(ctx, X(cx), X(aTop + aH * 0.56), X(aH * 0.5), th, opts.logo || null);
        var ny = aTop + aH + (tall ? 80 : 68);
        ctx.fillStyle = th.title;
        var ns3 = fit(ctx, m.name.toUpperCase(), X(contentW), X(tall ? 70 : 62), "700", SERIF, X(28));
        ctx.font = "700 " + ns3 + "px " + SERIF;
        ctx.fillText(ellipsize(ctx, m.name.toUpperCase(), X(contentW)), X(cx), X(ny));
        if (m.tagline) {
          ctx.fillStyle = th.sub;
          var ts3 = fit(ctx, m.tagline, X(contentW), X(32), "italic 600", SERIF, X(16));
          ctx.font = "italic 600 " + ts3 + "px " + SERIF;
          ctx.fillText(ellipsize(ctx, m.tagline, X(contentW)), X(cx), X(ny + 48));
        }
        // glowing gold divider with flourishes
        var dvy = ny + 84;
        ctx.save();
        ctx.shadowColor = "rgba(255,220,130,0.9)"; ctx.shadowBlur = X(14);
        var gl = ctx.createLinearGradient(X(padX + 40), 0, X(960 - padX), 0);
        gl.addColorStop(0, "rgba(233,185,79,0)"); gl.addColorStop(0.5, "#ffe9a8"); gl.addColorStop(1, "rgba(233,185,79,0)");
        ctx.strokeStyle = gl; ctx.lineWidth = Math.max(1.5, X(2.6));
        ctx.beginPath(); ctx.moveTo(X(padX + 40), X(dvy)); ctx.lineTo(X(960 - padX), X(dvy)); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#ffe9a8";
        ctx.font = "700 " + X(26) + "px " + SERIF;
        ctx.fillText("❦", X(cx), X(dvy + 9));
        top = dvy + (tall ? 56 : 40);
      } else if (layout === "ivory") {
        ctx.fillStyle = th.accent;
        ctx.font = "600 " + X(22) + "px " + SERIF;
        spaced(ctx, t("welcome"), X(cx), X(top + 30), X(8));
        drawLogo(ctx, X(cx), X(top + 130), X(tall ? 140 : 124), th, opts.logo || null);
        var iy = top + (tall ? 275 : 250);
        ctx.fillStyle = th.title;
        var ns4 = fit(ctx, m.name, X(contentW), X(tall ? 76 : 68), "700", SERIF, X(30));
        ctx.font = "700 " + ns4 + "px " + SERIF;
        ctx.fillText(ellipsize(ctx, m.name, X(contentW)), X(cx), X(iy));
        if (m.tagline) {
          ctx.fillStyle = th.sub;
          var ts4 = fit(ctx, m.tagline, X(contentW), X(32), "italic 500", SERIF, X(16));
          ctx.font = "italic 500 " + ts4 + "px " + SERIF;
          ctx.fillText(ellipsize(ctx, m.tagline, X(contentW)), X(cx), X(iy + 50));
        }
        var dvy2 = iy + 84;
        ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(1, X(1.6));
        ctx.beginPath();
        ctx.moveTo(X(cx - 230), X(dvy2)); ctx.lineTo(X(cx - 26), X(dvy2));
        ctx.moveTo(X(cx + 26), X(dvy2)); ctx.lineTo(X(cx + 230), X(dvy2));
        ctx.stroke();
        ctx.fillStyle = th.accent;
        ctx.save(); ctx.translate(X(cx), X(dvy2)); ctx.rotate(Math.PI / 4); ctx.fillRect(-X(7), -X(7), X(14), X(14)); ctx.restore();
        top = dvy2 + (tall ? 56 : 40);
      } else {
        // velvet: ribbon header
        var ry0 = top + (tall ? 40 : 20);
        drawLogo(ctx, X(cx), X(ry0 + 80), X(tall ? 140 : 120), th, opts.logo || null);
        var ribY = ry0 + (tall ? 190 : 170);
        var ribH = tall ? 120 : 108;
        var ribX = padX - 26, ribW = contentW + 52;
        // ribbon tails
        ctx.fillStyle = "#9c7426";
        ctx.beginPath();
        ctx.moveTo(X(ribX - 22), X(ribY + 26)); ctx.lineTo(X(ribX + 30), X(ribY + 26)); ctx.lineTo(X(ribX + 30), X(ribY + ribH + 22));
        ctx.lineTo(X(ribX - 22), X(ribY + ribH + 22)); ctx.lineTo(X(ribX + 2), X(ribY + ribH / 2 + 24)); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(X(ribX + ribW + 22), X(ribY + 26)); ctx.lineTo(X(ribX + ribW - 30), X(ribY + 26)); ctx.lineTo(X(ribX + ribW - 30), X(ribY + ribH + 22));
        ctx.lineTo(X(ribX + ribW + 22), X(ribY + ribH + 22)); ctx.lineTo(X(ribX + ribW - 2), X(ribY + ribH / 2 + 24)); ctx.closePath(); ctx.fill();
        var rgold = ctx.createLinearGradient(0, X(ribY), 0, X(ribY + ribH));
        rgold.addColorStop(0, "#f8e2a0"); rgold.addColorStop(0.5, "#e2b75a"); rgold.addColorStop(1, "#c8963a");
        ctx.fillStyle = rgold;
        ctx.fillRect(X(ribX), X(ribY), X(ribW), X(ribH));
        ctx.strokeStyle = "rgba(90,50,10,0.35)"; ctx.lineWidth = Math.max(1, X(1.5));
        ctx.strokeRect(X(ribX + 8), X(ribY + 8), X(ribW - 16), X(ribH - 16));
        ctx.fillStyle = "#4a0a16";
        var ns5 = fit(ctx, m.name.toUpperCase(), X(ribW - 80), X(tall ? 62 : 56), "700", SERIF, X(26));
        ctx.font = "700 " + ns5 + "px " + SERIF;
        ctx.textBaseline = "middle";
        ctx.fillText(ellipsize(ctx, m.name.toUpperCase(), X(ribW - 80)), X(cx), X(ribY + ribH / 2 + 2));
        ctx.textBaseline = "alphabetic";
        if (m.tagline) {
          ctx.fillStyle = "#f6dca0";
          var ts5 = fit(ctx, m.tagline, X(contentW), X(32), "italic 600", SERIF, X(16));
          ctx.font = "italic 600 " + ts5 + "px " + SERIF;
          ctx.fillText(ellipsize(ctx, m.tagline, X(contentW)), X(cx), X(ribY + ribH + 70));
        }
        top = ribY + ribH + (m.tagline ? 104 : 50) + (tall ? 20 : 0);
      }
    }

    // ---- vertical budget ----
    var bottomPad = tall ? 100 : 64;
    var bottomH = tall ? 320 : 280;
    var socialH = m.socials.length ? (tall ? 210 : 180) : 0;
    var contactH = contacts.length ? (tall ? 120 : 104) : 0;
    var nSvc = m.services.length;
    var grid = layout === "split";
    var avail = VH - top - socialH - contactH - bottomH - bottomPad - (tall ? 30 : 16);
    var gap = tall ? 22 : 16;
    var svcRows = grid ? Math.ceil(nSvc / 2) : nSvc;
    var rowH = svcRows ? Math.min(grid ? (tall ? 230 : 200) : (tall ? 146 : 120), (avail - gap * Math.max(0, svcRows - 1)) / Math.max(1, svcRows)) : 0;
    var svcBlockH = svcRows ? rowH * svcRows + gap * (svcRows - 1) : 0;
    var extra = Math.max(0, avail - svcBlockH);
    var y = top + extra * 0.25;

    // ---- services ----
    function serviceText(s, tx, maxW, midY, h, titleFont, align) {
      ctx.textAlign = align || "left";
      ctx.fillStyle = th.text;
      var hasSub = !!s.subtitle;
      var tSize = fit(ctx, s.title, X(maxW), X(Math.min(38, h * 0.3)), "700", titleFont, X(16));
      ctx.font = "700 " + tSize + "px " + titleFont;
      ctx.fillText(ellipsize(ctx, s.title, X(maxW)), X(tx), X(hasSub ? midY - h * 0.04 : midY + 12));
      if (hasSub) {
        ctx.fillStyle = th.muted;
        var sSize = fit(ctx, s.subtitle, X(maxW), X(Math.min(26, h * 0.2)), "400", SANS, X(13));
        ctx.font = "400 " + sSize + "px " + SANS;
        ctx.fillText(ellipsize(ctx, s.subtitle, X(maxW)), X(tx), X(midY + h * 0.26));
      }
    }

    m.services.forEach(function (s, i) {
      var x0, ry, w0, h0 = rowH;
      if (grid) {
        var col = i % 2, rw = Math.floor(i / 2);
        var cols = (nSvc === 1) ? 1 : 2;
        w0 = cols === 1 ? contentW : (contentW - gap) / 2;
        x0 = padX + col * (w0 + gap);
        ry = y + rw * (rowH + gap);
      } else {
        x0 = padX; w0 = contentW;
        ry = y + i * (rowH + gap);
      }
      var midY = ry + rowH / 2;
      if (grid) {
        // 2x2 compact cards: icon on top, title, subtitle, arrow bottom-right
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = X(16); ctx.shadowOffsetY = X(6);
        ctx.fillStyle = "rgba(255,255,255,0.07)";
        rr(ctx, X(x0), X(ry), X(w0), X(h0), X(24)); ctx.fill();
        ctx.restore();
        ctx.strokeStyle = th.rowLine; ctx.lineWidth = Math.max(1, X(1.8));
        rr(ctx, X(x0), X(ry), X(w0), X(h0), X(24)); ctx.stroke();
        var ib = Math.min(70, h0 * 0.34);
        ctx.fillStyle = th.iconBg;
        ctx.beginPath(); ctx.arc(X(x0 + 26 + ib / 2), X(ry + 22 + ib / 2), X(ib / 2), 0, Math.PI * 2); ctx.fill();
        iconService(ctx, s.idx, X(x0 + 26 + ib / 2), X(ry + 22 + ib / 2), X(ib * 0.58), th.accent);
        ctx.textAlign = "left";
        ctx.fillStyle = th.text;
        var tS = fit(ctx, s.title, X(w0 - 48), X(Math.min(34, h0 * 0.18)), "700", SANS, X(16));
        ctx.font = "700 " + tS + "px " + SANS;
        ctx.fillText(ellipsize(ctx, s.title, X(w0 - 48)), X(x0 + 24), X(ry + h0 * 0.66));
        if (s.subtitle) {
          ctx.fillStyle = th.muted;
          var sS = fit(ctx, s.subtitle, X(w0 - 90), X(Math.min(24, h0 * 0.13)), "400", SANS, X(12));
          ctx.font = "400 " + sS + "px " + SANS;
          ctx.fillText(ellipsize(ctx, s.subtitle, X(w0 - 90)), X(x0 + 24), X(ry + h0 * 0.84));
        }
        ctx.fillStyle = th.accent;
        ctx.font = "700 " + X(30) + "px " + SANS;
        ctx.textAlign = "right";
        ctx.fillText("→", X(x0 + w0 - 22), X(ry + 22 + ib / 2 + 10));
      } else if (layout === "arch") {
        // royal pill badges
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        rr(ctx, X(x0), X(ry), X(w0), X(h0), X(h0 / 2)); ctx.fill();
        ctx.strokeStyle = "rgba(243,207,120,0.7)"; ctx.lineWidth = Math.max(1.2, X(2));
        rr(ctx, X(x0), X(ry), X(w0), X(h0), X(h0 / 2)); ctx.stroke();
        var bd = h0 * 0.66;
        ctx.fillStyle = th.accent;
        ctx.beginPath(); ctx.arc(X(x0 + h0 / 2), X(midY), X(bd / 2), 0, Math.PI * 2); ctx.fill();
        iconService(ctx, s.idx, X(x0 + h0 / 2), X(midY), X(bd * 0.56), th.accentInk);
        var txA = x0 + h0 + 18;
        serviceText(s, txA, w0 - (txA - x0) - h0 * 0.9, midY, h0, SERIF);
        ctx.fillStyle = "#ffe9a8";
        ctx.font = "700 " + X(h0 * 0.34) + "px " + SANS;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("›", X(x0 + w0 - h0 * 0.45), X(midY));
        ctx.textBaseline = "alphabetic";
      } else if (layout === "ivory") {
        // crisp white elevated cards with gold left rule
        ctx.save();
        ctx.shadowColor = "rgba(90,60,20,0.18)"; ctx.shadowBlur = X(18); ctx.shadowOffsetY = X(8);
        ctx.fillStyle = "#ffffff";
        rr(ctx, X(x0), X(ry), X(w0), X(h0), X(10)); ctx.fill();
        ctx.restore();
        ctx.strokeStyle = "rgba(184,134,47,0.35)"; ctx.lineWidth = Math.max(1, X(1.4));
        rr(ctx, X(x0), X(ry), X(w0), X(h0), X(10)); ctx.stroke();
        ctx.fillStyle = th.accent;
        ctx.fillRect(X(x0), X(ry + 14), X(6), X(h0 - 28));
        iconService(ctx, s.idx, X(x0 + 58), X(midY), X(h0 * 0.4), th.accent);
        serviceText(s, x0 + 100, w0 - 190, midY, h0, SERIF);
        ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(1, X(1.6));
        ctx.beginPath(); ctx.moveTo(X(x0 + w0 - 70), X(midY)); ctx.lineTo(X(x0 + w0 - 30), X(midY)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(x0 + w0 - 42), X(midY - 10)); ctx.lineTo(X(x0 + w0 - 30), X(midY)); ctx.lineTo(X(x0 + w0 - 42), X(midY + 10)); ctx.stroke();
      } else if (layout === "neon") {
        // frosted glass cards with neon left edge
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        rr(ctx, X(x0), X(ry), X(w0), X(h0), X(18)); ctx.fill();
        ctx.strokeStyle = "rgba(160,230,255,0.35)"; ctx.lineWidth = Math.max(1, X(1.6));
        rr(ctx, X(x0), X(ry), X(w0), X(h0), X(18)); ctx.stroke();
        var eg = ctx.createLinearGradient(0, X(ry), 0, X(ry + h0));
        eg.addColorStop(0, "#22e0ff"); eg.addColorStop(1, "#f5c451");
        ctx.fillStyle = eg;
        rr(ctx, X(x0), X(ry + 16), X(7), X(h0 - 32), X(3.5)); ctx.fill();
        var ibN = h0 * 0.58;
        ctx.fillStyle = "rgba(34,224,255,0.14)";
        rr(ctx, X(x0 + 28), X(midY - ibN / 2), X(ibN), X(ibN), X(14)); ctx.fill();
        iconService(ctx, s.idx, X(x0 + 28 + ibN / 2), X(midY), X(ibN * 0.6), "#7fe9ff");
        serviceText(s, x0 + 28 + ibN + 24, w0 - ibN - 170, midY, h0, SANS);
        ctx.fillStyle = "rgba(34,224,255,0.16)";
        rr(ctx, X(x0 + w0 - 78), X(midY - 24), X(52), X(48), X(12)); ctx.fill();
        ctx.fillStyle = "#9ff0ff";
        ctx.font = "700 " + X(28) + "px " + SANS;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("→", X(x0 + w0 - 52), X(midY + 1));
        ctx.textBaseline = "alphabetic";
      } else {
        // velvet: ornate rows with gold diamond bullets
        ctx.fillStyle = "rgba(255,235,210,0.07)";
        rr(ctx, X(x0 + 10), X(ry), X(w0 - 20), X(h0), X(14)); ctx.fill();
        ctx.strokeStyle = "rgba(240,200,120,0.55)"; ctx.lineWidth = Math.max(1, X(1.8));
        rr(ctx, X(x0 + 10), X(ry), X(w0 - 20), X(h0), X(14)); ctx.stroke();
        ctx.save();
        ctx.translate(X(x0 + 62), X(midY)); ctx.rotate(Math.PI / 4);
        ctx.fillStyle = "rgba(240,200,120,0.18)";
        ctx.fillRect(-X(h0 * 0.27), -X(h0 * 0.27), X(h0 * 0.54), X(h0 * 0.54));
        ctx.strokeStyle = "#f0c878"; ctx.lineWidth = Math.max(1, X(1.6));
        ctx.strokeRect(-X(h0 * 0.27), -X(h0 * 0.27), X(h0 * 0.54), X(h0 * 0.54));
        ctx.restore();
        iconService(ctx, s.idx, X(x0 + 62), X(midY), X(h0 * 0.34), "#f6d58a");
        serviceText(s, x0 + 112, w0 - 220, midY, h0, SERIF);
        ctx.fillStyle = "#f0c878";
        ctx.font = "700 " + X(h0 * 0.34) + "px " + SERIF;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("→", X(x0 + w0 - 56), X(midY));
        ctx.textBaseline = "alphabetic";
      }
      if (s.url) hits.push({ kind: "service", x: X(grid ? x0 : (layout === "velvet" ? x0 + 10 : x0)), y: X(ry), w: X(grid ? w0 : (layout === "velvet" ? w0 - 20 : w0)), h: X(h0), uri: s.url });
    });
    y += svcBlockH + extra * 0.35;

    // ---- socials ----
    if (m.socials.length) {
      var n = m.socials.length;
      var labY = y + (tall ? 30 : 24);
      ctx.textAlign = "center";
      ctx.fillStyle = layout === "neon" ? "#5fe6ff" : th.accent;
      ctx.font = "700 " + X(21) + "px " + (layout === "ivory" || layout === "velvet" ? SERIF : SANS);
      spaced(ctx, t("connect"), X(cx), X(labY), X(6));
      var tileTop = labY + 20;
      var tileH = socialH - (tileTop - y) - 14;
      if (layout === "arch" || layout === "velvet") {
        // circular social badges
        var slot = contentW / n;
        var rad = Math.min(tileH * 0.36, slot * 0.32, 62);
        m.socials.forEach(function (so, i) {
          var scx = padX + slot * i + slot / 2;
          var scy = tileTop + rad + 6;
          ctx.fillStyle = layout === "velvet" ? "rgba(255,235,210,0.08)" : "rgba(255,255,255,0.06)";
          ctx.beginPath(); ctx.arc(X(scx), X(scy), X(rad + 8), 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(1.2, X(2));
          ctx.beginPath(); ctx.arc(X(scx), X(scy), X(rad + 8), 0, Math.PI * 2); ctx.stroke();
          iconSocial(ctx, so.kind, X(scx), X(scy), X(rad * 1.25));
          ctx.fillStyle = th.text;
          ctx.textAlign = "center";
          var ls = fit(ctx, so.label, X(slot - 10), X(24), "700", SERIF, X(13));
          ctx.font = "700 " + ls + "px " + SERIF;
          ctx.fillText(so.label, X(scx), X(scy + rad + 36));
          hits.push({ kind: "social", x: X(scx - slot / 2 + 4), y: X(tileTop), w: X(slot - 8), h: X(tileH), uri: so.url });
        });
      } else {
        var sgap = 16;
        var tileW = (contentW - sgap * (n - 1)) / n;
        m.socials.forEach(function (so, i) {
          var tx0 = padX + i * (tileW + sgap);
          if (layout === "neon") {
            ctx.fillStyle = "rgba(255,255,255,0.08)";
            rr(ctx, X(tx0), X(tileTop), X(tileW), X(tileH), X(16)); ctx.fill();
            ctx.strokeStyle = "rgba(120,225,255,0.4)";
          } else if (layout === "ivory") {
            ctx.save();
            ctx.shadowColor = "rgba(90,60,20,0.16)"; ctx.shadowBlur = X(14); ctx.shadowOffsetY = X(6);
            ctx.fillStyle = "#ffffff";
            rr(ctx, X(tx0), X(tileTop), X(tileW), X(tileH), X(8)); ctx.fill();
            ctx.restore();
            ctx.strokeStyle = "rgba(184,134,47,0.35)";
          } else {
            ctx.fillStyle = th.tile;
            rr(ctx, X(tx0), X(tileTop), X(tileW), X(tileH), X(18)); ctx.fill();
            ctx.strokeStyle = th.tileLine;
          }
          ctx.lineWidth = Math.max(1, X(1.5));
          rr(ctx, X(tx0), X(tileTop), X(tileW), X(tileH), X(layout === "ivory" ? 8 : 16)); ctx.stroke();
          var isz = Math.min(tileW * 0.34, tileH * 0.38, 62);
          iconSocial(ctx, so.kind, X(tx0 + tileW / 2), X(tileTop + tileH * 0.32), X(isz));
          ctx.textAlign = "center";
          ctx.fillStyle = th.text;
          var lsz = fit(ctx, so.label, X(tileW - 14), X(n >= 4 ? 26 : 30), "700", layout === "ivory" ? SERIF : SANS, X(13));
          ctx.font = "700 " + lsz + "px " + (layout === "ivory" ? SERIF : SANS);
          ctx.fillText(ellipsize(ctx, so.label, X(tileW - 14)), X(tx0 + tileW / 2), X(tileTop + tileH * 0.7));
          if (so.handle) {
            ctx.fillStyle = th.muted;
            var hsz = fit(ctx, so.handle, X(tileW - 14), X(20), "400", SANS, X(11));
            ctx.font = "400 " + hsz + "px " + SANS;
            ctx.fillText(ellipsize(ctx, so.handle, X(tileW - 14)), X(tx0 + tileW / 2), X(tileTop + tileH * 0.88));
          }
          hits.push({ kind: "social", x: X(tx0), y: X(tileTop), w: X(tileW), h: X(tileH), uri: so.url });
        });
      }
      y += socialH;
    }

    // ---- contacts ----
    if (contacts.length) {
      var cGap = 16;
      var cn = contacts.length;
      var cW = (contentW - cGap * (cn - 1)) / cn;
      var cH = contactH - 22;
      contacts.forEach(function (c, i) {
        var x0 = padX + i * (cW + cGap);
        ctx.fillStyle = layout === "ivory" ? "#ffffff" : (layout === "neon" ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.06)");
        rr(ctx, X(x0), X(y), X(cW), X(cH), X(layout === "ivory" ? 8 : cH / 2)); ctx.fill();
        ctx.strokeStyle = layout === "neon" ? "rgba(120,225,255,0.45)" : th.rowLine; ctx.lineWidth = Math.max(1, X(1.6));
        rr(ctx, X(x0), X(y), X(cW), X(cH), X(layout === "ivory" ? 8 : cH / 2)); ctx.stroke();
        var isz = cH * 0.56;
        ctx.font = "700 " + X(Math.min(28, cH * 0.36)) + "px " + SANS;
        var lw = ctx.measureText(c.label).width / U;
        var startX = x0 + Math.max(14, (cW - isz - 12 - lw) / 2);
        iconSocial(ctx, c.kind, X(startX + isz / 2), X(y + cH / 2), X(isz));
        ctx.fillStyle = th.text;
        ctx.textAlign = "left"; ctx.textBaseline = "middle";
        ctx.fillText(c.label, X(startX + isz + 12), X(y + cH / 2 + 1));
        ctx.textBaseline = "alphabetic";
        hits.push({ kind: c.kind, x: X(x0), y: X(y), w: X(cW), h: X(cH), uri: c.url });
      });
      y += contactH;
    }

    // ---- bottom: website + QR ----
    var pTop = VH - bottomPad - bottomH;
    if (y > pTop) pTop = y;
    var pH = VH - bottomPad - pTop;
    var site = m.website || m.qr;
    var siteTxt = prettyHost(site);

    if (layout === "neon") {
      // glass panel with neon outline
      ctx.fillStyle = "rgba(255,255,255,0.07)";
      rr(ctx, X(padX), X(pTop), X(contentW), X(pH), X(24)); ctx.fill();
      var og = ctx.createLinearGradient(X(padX), 0, X(1000 - padX), 0);
      og.addColorStop(0, "#22e0ff"); og.addColorStop(1, "#f5c451");
      ctx.strokeStyle = og; ctx.lineWidth = Math.max(1.5, X(2.6));
      rr(ctx, X(padX), X(pTop), X(contentW), X(pH), X(24)); ctx.stroke();
    } else if (layout === "ivory") {
      ctx.save();
      ctx.shadowColor = "rgba(90,60,20,0.16)"; ctx.shadowBlur = X(18); ctx.shadowOffsetY = X(8);
      ctx.fillStyle = "#ffffff";
      rr(ctx, X(padX), X(pTop), X(contentW), X(pH), X(10)); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(1, X(1.8));
      rr(ctx, X(padX), X(pTop), X(contentW), X(pH), X(10)); ctx.stroke();
    } else {
      ctx.fillStyle = th.panel;
      rr(ctx, X(padX), X(pTop), X(contentW), X(pH), X(layout === "arch" ? 40 : 22)); ctx.fill();
      ctx.strokeStyle = th.panelLine; ctx.lineWidth = Math.max(1.5, X(2.2));
      rr(ctx, X(padX), X(pTop), X(contentW), X(pH), X(layout === "arch" ? 40 : 22)); ctx.stroke();
    }

    var qrSize = Math.min(pH - 56, tall ? 240 : 210);
    var qrX = 1000 - padX - 30 - qrSize;
    var qrY = pTop + (pH - qrSize - 26) / 2;
    if (layout === "velvet" || layout === "arch") {
      ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(2, X(4));
      rr(ctx, X(qrX - 8), X(qrY - 8), X(qrSize + 16), X(qrSize + 16), X(qrSize * 0.09)); ctx.stroke();
    }
    drawQr(ctx, m.qr, X(qrX), X(qrY), X(qrSize));
    hits.push({ kind: "qr", x: X(qrX - 8), y: X(qrY - 8), w: X(qrSize + 16), h: X(qrSize + 16), uri: m.qr });
    ctx.fillStyle = th.muted;
    ctx.font = "600 " + X(17) + "px " + SANS;
    ctx.textAlign = "center";
    spaced(ctx, t("scan"), X(qrX + qrSize / 2), X(qrY + qrSize + 24), X(4));

    var leftX = padX + 40;
    var leftMax = qrX - 34 - leftX;
    ctx.textAlign = "left";
    ctx.fillStyle = layout === "neon" ? "#5fe6ff" : th.accent;
    ctx.font = "700 " + X(22) + "px " + (layout === "ivory" || layout === "velvet" ? SERIF : SANS);
    var vx = leftX;
    t("visit").split("").forEach(function (ch) { ctx.fillText(ch, X(vx), X(pTop + pH * 0.3)); vx += ctx.measureText(ch).width / U + 6; });

    var pillH = Math.min(90, pH * 0.32);
    var pillY = pTop + pH * 0.38;
    ctx.font = "800 " + X(pillH * 0.46) + "px " + SANS;
    var pillW = Math.min(leftMax, ctx.measureText(siteTxt).width / U + pillH * 1.5);
    if (layout === "ivory") {
      ctx.fillStyle = "#2a231c";
      rr(ctx, X(leftX), X(pillY), X(pillW), X(pillH), X(8)); ctx.fill();
      ctx.strokeStyle = th.accent; ctx.lineWidth = Math.max(1, X(2));
      rr(ctx, X(leftX), X(pillY), X(pillW), X(pillH), X(8)); ctx.stroke();
      ctx.fillStyle = "#f3d58c";
    } else if (layout === "neon") {
      var pg = ctx.createLinearGradient(X(leftX), 0, X(leftX + pillW), 0);
      pg.addColorStop(0, "#22e0ff"); pg.addColorStop(1, "#f5c451");
      ctx.fillStyle = pg;
      rr(ctx, X(leftX), X(pillY), X(pillW), X(pillH), X(14)); ctx.fill();
      ctx.fillStyle = "#06122a";
    } else {
      var pg2 = ctx.createLinearGradient(X(leftX), 0, X(leftX + pillW), 0);
      pg2.addColorStop(0, th.accent); pg2.addColorStop(1, th.accent2);
      ctx.fillStyle = pg2;
      rr(ctx, X(leftX), X(pillY), X(pillW), X(pillH), X(pillH / 2)); ctx.fill();
      ctx.fillStyle = th.accentInk;
    }
    var psz = fit(ctx, siteTxt, X(pillW - pillH * 1.3), X(pillH * 0.46), "800", SANS, X(16));
    ctx.font = "800 " + psz + "px " + SANS;
    ctx.textBaseline = "middle";
    ctx.fillText(ellipsize(ctx, siteTxt, X(pillW - pillH * 1.3)), X(leftX + pillH * 0.45), X(pillY + pillH / 2 + 1));
    ctx.font = "800 " + X(pillH * 0.46) + "px " + SANS;
    ctx.textAlign = "right";
    ctx.fillText("→", X(leftX + pillW - pillH * 0.4), X(pillY + pillH / 2 + 1));
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    hits.push({ kind: "website", x: X(leftX), y: X(pillY), w: X(pillW), h: X(pillH), uri: site });

    ctx.fillStyle = th.muted;
    ctx.font = "400 " + X(22) + "px " + SANS;
    var hint = t("tapScan");
    ctx.font = "400 " + fit(ctx, hint, X(leftMax), X(22), "400", SANS, X(12)) + "px " + SANS;
    ctx.fillText(hint, X(leftX), X(pillY + pillH + pH * 0.14));

    ctx.restore();
    hitsBySize[W + "x" + H] = hits;
    window.__wishoraVcardHits = { size: W + "x" + H, hits: hits, qr: m.qr, layout: layout, template: tplId };
    return hits;
  }

  var drawObsidianClassic = draw;
  draw = function (ctx, W, H, opts) {
    opts = opts || {};
    var tplId = opts.templateId || (bridge && bridge.template()) || IDS[0];
    var th = THEMES[tplId];
    if (th && th.layout && th.layout !== "classic") return drawAltLayout(ctx, W, H, opts, tplId);
    var hits = drawObsidianClassic(ctx, W, H, opts);
    if (window.__wishoraVcardHits) { window.__wishoraVcardHits.layout = "classic"; window.__wishoraVcardHits.template = tplId; }
    return hits;
  };


  function landOnGallery() {
    var go = function () {
      try {
        if (/#maker/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search + "#gallery");
      } catch (_) {}
      var g = $("gallery");
      if (g) {
        var hdr = document.querySelector("header.site");
        var off = (hdr ? hdr.getBoundingClientRect().height : 0) + 6;
        var top = g.getBoundingClientRect().top + (window.pageYOffset || 0) - off;
        window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: "auto" });
      }
      var pill = document.querySelector('[data-simple-cat="visiting-card"]');
      if (pill && pill.scrollIntoView) { try { pill.scrollIntoView({ inline: "center", block: "nearest" }); } catch (_) {} }
    };
    go();
    setTimeout(go, 350);
    setTimeout(go, 1200);
  }
  function syncGalleryMode() {
    var on = false;
    var tab = document.querySelector('[data-simple-cat="visiting-card"]');
    if (tab) on = tab.getAttribute("aria-pressed") === "true";
    document.body.classList.toggle("vcard-gallery-mode", on);
  }

  /* ---------------- Public API ---------------- */
  window.WishoraVisitingCard = {
    ids: IDS,
    isId: isVcardId,
    isActive: active,
    categoryLabel: function () { return t("cat"); },
    templateName: function (id) { return (THEMES[id] || {}).name || id; },
    attach: function (b) { bridge = b; },
    draw: function (ctx, W, H, photoImg, thumb) {
      draw(ctx, W, H, { logo: logoFor(photoImg, thumb), thumb: !!thumb, templateId: bridge ? bridge.template() : IDS[0] });
    },
    syncEditor: function () { syncEditor(); syncGalleryMode(); },
    landOnGallery: landOnGallery,
    syncTilt: syncTilt,
    buildPdf: buildPdf,
    getData: function () { return JSON.parse(JSON.stringify(data)); },
    setData: function (d) { data = cleanData(d); if (d && typeof d.name === "string" && d.name && bridge) bridge.setName(d.name); syncInputs(); },
    shareData: function () {
      var out = JSON.parse(JSON.stringify(data));
      out.name = String((bridge && bridge.name()) || "").slice(0, 120);
      return out;
    },
    model: function () { return model(false); },
    hits: function (W, H) { return hitsBySize[W + "x" + H] || []; },
    sanitize: { http: safeHttp, social: socialUrl, tel: telUrl, wa: waUrl, maps: mapsUrl }
  };
})();
