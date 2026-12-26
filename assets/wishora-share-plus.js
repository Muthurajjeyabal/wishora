/* Wishora Share Sheet · Clickable PDF E-Invite · Voice Greeting · Greeting of the Day – by JMR Apps */
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }
  function lang() {
    var l = (document.documentElement.lang || "en").slice(0, 2);
    return T[l] ? l : "en";
  }
  function t(key) {
    var d = T[lang()] || T.en;
    return d[key] || T.en[key] || key;
  }

  var T = {
    en: {
      shareTitle: "💬 Share",
      shPhoto: "Send Card Photo (No Link)", shPhotoSub: "HD photo goes straight into WhatsApp chat",
      shVideo: "Send 3D Video / WhatsApp Status", shVideoSub: "9:16 3D video · chat or Status · no link",
      shPdf: "Send Clickable PDF E-Invite", shPdfSub: "Opens inside WhatsApp · Map, RSVP & Call buttons",
      shLink: "Send 3D Link on WhatsApp", shCopy: "Copy 3D Link",
      dlPdf: "Save Clickable PDF E-Invite", dlPdfSub: "1-page invite · Map, RSVP, Call & QR code",
      preparing: "Preparing…", recording: "Recording 3D video…",
      tapAgain: "Ready ✓ Tap again to send",
      savedPhoto: "Saved HD photo — attach it in WhatsApp",
      savedVideo: "Saved 3D video — attach it in WhatsApp",
      savedPdf: "Saved PDF invite — attach it in WhatsApp",
      pdfSaved: "PDF E-Invite saved ✓",
      copied: "3D link copied ✓", shared: "Shared ✓", failed: "Could not prepare. Please try again.",
      voiceTitle: "🎙️ Voice Greeting (up to 15s)", voiceRec: "● Record", voiceStop: "■ Stop", voicePlay: "▶ Play", voicePause: "❚❚ Pause", voiceRemove: "✕ Remove",
      voiceHint: "Added to your 3D Video / WhatsApp Status", voiceDenied: "Microphone not available",
      gotd: "✨ Greeting of the Day", gotdCreate: "Create Now →",
      pdfMaps: "Open Venue in Google Maps", pdfRsvp: "RSVP on WhatsApp", pdfCall: "Call Host", pdfOpen3d: "Open Interactive 3D Card",
      pdfScan: "Scan for 3D Invite & Map", pdfDate: "Date", pdfTime: "Muhurtham / Time", pdfReception: "Reception", pdfVenue: "Venue", pdfHost: "Host",
      pdfMade: "Made with Wishora · JMR Apps"
    },
    ta: {
      shareTitle: "💬 பகிர்",
      shPhoto: "கார்டு போட்டோ அனுப்பு (Link இல்லாமல்)", shPhotoSub: "HD போட்டோ நேராக WhatsApp சாட்டில் போகும்",
      shVideo: "3D வீடியோ / WhatsApp Status அனுப்பு", shVideoSub: "9:16 3D வீடியோ · சாட் அல்லது Status · Link இல்லை",
      shPdf: "கிளிக் செய்யக்கூடிய PDF அழைப்பிதழ் அனுப்பு", shPdfSub: "WhatsApp உள்ளேயே திறக்கும் · மேப், RSVP & அழைப்பு",
      shLink: "3D Link WhatsApp-ல் அனுப்பு", shCopy: "3D Link காப்பி செய்",
      dlPdf: "கிளிக் செய்யக்கூடிய PDF அழைப்பிதழ் சேமி", dlPdfSub: "1 பக்க அழைப்பிதழ் · மேப், RSVP, அழைப்பு & QR",
      preparing: "தயாராகிறது…", recording: "3D வீடியோ பதிவாகிறது…",
      tapAgain: "தயார் ✓ அனுப்ப மீண்டும் தட்டவும்",
      savedPhoto: "HD போட்டோ சேமிக்கப்பட்டது — WhatsApp-ல் இணைக்கவும்",
      savedVideo: "3D வீடியோ சேமிக்கப்பட்டது — WhatsApp-ல் இணைக்கவும்",
      savedPdf: "PDF அழைப்பிதழ் சேமிக்கப்பட்டது — WhatsApp-ல் இணைக்கவும்",
      pdfSaved: "PDF அழைப்பிதழ் சேமிக்கப்பட்டது ✓",
      copied: "3D Link காப்பி ஆனது ✓", shared: "பகிரப்பட்டது ✓", failed: "தயாரிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      voiceTitle: "🎙️ குரல் வாழ்த்து (15 வினாடி வரை)", voiceRec: "● பதிவு", voiceStop: "■ நிறுத்து", voicePlay: "▶ கேள்", voicePause: "❚❚ நிறுத்து", voiceRemove: "✕ நீக்கு",
      voiceHint: "உங்கள் 3D வீடியோ / WhatsApp Status-ல் சேர்க்கப்படும்", voiceDenied: "மைக்ரோஃபோன் கிடைக்கவில்லை",
      gotd: "✨ இன்றைய வாழ்த்து", gotdCreate: "இப்போது உருவாக்கு →",
      pdfMaps: "Google Maps-ல் இடம் பார்", pdfRsvp: "WhatsApp-ல் RSVP", pdfCall: "அழைப்பு செய்", pdfOpen3d: "3D கார்டை திற",
      pdfScan: "3D அழைப்பிதழ் & மேப் ஸ்கேன் செய்", pdfDate: "தேதி", pdfTime: "முகூர்த்தம் / நேரம்", pdfReception: "வரவேற்பு", pdfVenue: "இடம்", pdfHost: "அழைப்பவர்",
      pdfMade: "Wishora · JMR Apps மூலம் உருவாக்கப்பட்டது"
    },
    hi: {
      shareTitle: "💬 शेयर",
      shPhoto: "कार्ड फ़ोटो भेजें (बिना Link)", shPhotoSub: "HD फ़ोटो सीधे WhatsApp चैट में जाएगी",
      shVideo: "3D वीडियो / WhatsApp स्टेटस भेजें", shVideoSub: "9:16 3D वीडियो · चैट या स्टेटस · बिना Link",
      shPdf: "क्लिक करने योग्य PDF निमंत्रण भेजें", shPdfSub: "WhatsApp में ही खुलेगा · मैप, RSVP और कॉल बटन",
      shLink: "3D Link WhatsApp पर भेजें", shCopy: "3D Link कॉपी करें",
      dlPdf: "क्लिक करने योग्य PDF निमंत्रण सेव करें", dlPdfSub: "1 पेज निमंत्रण · मैप, RSVP, कॉल और QR",
      preparing: "तैयार हो रहा है…", recording: "3D वीडियो रिकॉर्ड हो रहा है…",
      tapAgain: "तैयार ✓ भेजने के लिए फिर टैप करें",
      savedPhoto: "HD फ़ोटो सेव हुई — WhatsApp में अटैच करें",
      savedVideo: "3D वीडियो सेव हुआ — WhatsApp में अटैच करें",
      savedPdf: "PDF निमंत्रण सेव हुआ — WhatsApp में अटैच करें",
      pdfSaved: "PDF निमंत्रण सेव हुआ ✓",
      copied: "3D Link कॉपी हो गया ✓", shared: "शेयर किया गया ✓", failed: "तैयार नहीं हो सका। फिर कोशिश करें।",
      voiceTitle: "🎙️ वॉइस शुभकामना (15 सेकंड तक)", voiceRec: "● रिकॉर्ड", voiceStop: "■ रोकें", voicePlay: "▶ सुनें", voicePause: "❚❚ रोकें", voiceRemove: "✕ हटाएं",
      voiceHint: "आपके 3D वीडियो / WhatsApp स्टेटस में जुड़ेगी", voiceDenied: "माइक्रोफ़ोन उपलब्ध नहीं",
      gotd: "✨ आज की शुभकामना", gotdCreate: "अभी बनाएँ →",
      pdfMaps: "Google Maps में जगह देखें", pdfRsvp: "WhatsApp पर RSVP", pdfCall: "कॉल करें", pdfOpen3d: "3D कार्ड खोलें",
      pdfScan: "3D निमंत्रण और मैप के लिए स्कैन करें", pdfDate: "तारीख", pdfTime: "मुहूर्त / समय", pdfReception: "रिसेप्शन", pdfVenue: "स्थान", pdfHost: "आयोजक",
      pdfMade: "Wishora · JMR Apps से बनाया गया"
    },
    te: {
      shareTitle: "💬 షేర్",
      shPhoto: "కార్డ్ ఫోటో పంపండి (Link లేకుండా)", shPhotoSub: "HD ఫోటో నేరుగా WhatsApp చాట్‌కు వెళ్తుంది",
      shVideo: "3D వీడియో / WhatsApp స్టేటస్ పంపండి", shVideoSub: "9:16 3D వీడియో · చాట్ లేదా స్టేటస్ · Link లేదు",
      shPdf: "క్లిక్ చేయగల PDF ఆహ్వానం పంపండి", shPdfSub: "WhatsApp లోనే తెరుచుకుంటుంది · మ్యాప్, RSVP & కాల్",
      shLink: "3D Link WhatsApp లో పంపండి", shCopy: "3D Link కాపీ చేయండి",
      dlPdf: "క్లిక్ చేయగల PDF ఆహ్వానం సేవ్ చేయండి", dlPdfSub: "1 పేజీ ఆహ్వానం · మ్యాప్, RSVP, కాల్ & QR",
      preparing: "సిద్ధమవుతోంది…", recording: "3D వీడియో రికార్డ్ అవుతోంది…",
      tapAgain: "సిద్ధం ✓ పంపడానికి మళ్లీ నొక్కండి",
      savedPhoto: "HD ఫోటో సేవ్ అయింది — WhatsApp లో జత చేయండి",
      savedVideo: "3D వీడియో సేవ్ అయింది — WhatsApp లో జత చేయండి",
      savedPdf: "PDF ఆహ్వానం సేవ్ అయింది — WhatsApp లో జత చేయండి",
      pdfSaved: "PDF ఆహ్వానం సేవ్ అయింది ✓",
      copied: "3D Link కాపీ అయింది ✓", shared: "షేర్ చేయబడింది ✓", failed: "సిద్ధం చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.",
      voiceTitle: "🎙️ వాయిస్ శుభాకాంక్ష (15 సెకన్ల వరకు)", voiceRec: "● రికార్డ్", voiceStop: "■ ఆపు", voicePlay: "▶ వినండి", voicePause: "❚❚ ఆపు", voiceRemove: "✕ తొలగించు",
      voiceHint: "మీ 3D వీడియో / WhatsApp స్టేటస్‌కు జోడించబడుతుంది", voiceDenied: "మైక్రోఫోన్ అందుబాటులో లేదు",
      gotd: "✨ నేటి శుభాకాంక్ష", gotdCreate: "ఇప్పుడే సృష్టించండి →",
      pdfMaps: "Google Maps లో వేదిక చూడండి", pdfRsvp: "WhatsApp లో RSVP", pdfCall: "కాల్ చేయండి", pdfOpen3d: "3D కార్డ్ తెరవండి",
      pdfScan: "3D ఆహ్వానం & మ్యాప్ కోసం స్కాన్ చేయండి", pdfDate: "తేదీ", pdfTime: "ముహూర్తం / సమయం", pdfReception: "రిసెప్షన్", pdfVenue: "వేదిక", pdfHost: "ఆహ్వానించేవారు",
      pdfMade: "Wishora · JMR Apps తో రూపొందించబడింది"
    },
    ml: {
      shareTitle: "💬 ഷെയർ",
      shPhoto: "കാർഡ് ഫോട്ടോ അയയ്ക്കൂ (Link ഇല്ലാതെ)", shPhotoSub: "HD ഫോട്ടോ നേരിട്ട് WhatsApp ചാറ്റിൽ എത്തും",
      shVideo: "3D വീഡിയോ / WhatsApp സ്റ്റാറ്റസ് അയയ്ക്കൂ", shVideoSub: "9:16 3D വീഡിയോ · ചാറ്റ് അല്ലെങ്കിൽ സ്റ്റാറ്റസ് · Link ഇല്ല",
      shPdf: "ക്ലിക്ക് ചെയ്യാവുന്ന PDF ക്ഷണക്കത്ത് അയയ്ക്കൂ", shPdfSub: "WhatsApp-ൽ തന്നെ തുറക്കും · മാപ്പ്, RSVP & കോൾ",
      shLink: "3D Link WhatsApp-ൽ അയയ്ക്കൂ", shCopy: "3D Link കോപ്പി ചെയ്യൂ",
      dlPdf: "ക്ലിക്ക് ചെയ്യാവുന്ന PDF ക്ഷണക്കത്ത് സേവ് ചെയ്യൂ", dlPdfSub: "1 പേജ് ക്ഷണക്കത്ത് · മാപ്പ്, RSVP, കോൾ & QR",
      preparing: "തയ്യാറാക്കുന്നു…", recording: "3D വീഡിയോ റെക്കോർഡ് ചെയ്യുന്നു…",
      tapAgain: "തയ്യാർ ✓ അയയ്ക്കാൻ വീണ്ടും ടാപ്പ് ചെയ്യൂ",
      savedPhoto: "HD ഫോട്ടോ സേവ് ചെയ്തു — WhatsApp-ൽ അറ്റാച്ച് ചെയ്യൂ",
      savedVideo: "3D വീഡിയോ സേവ് ചെയ്തു — WhatsApp-ൽ അറ്റാച്ച് ചെയ്യൂ",
      savedPdf: "PDF ക്ഷണക്കത്ത് സേവ് ചെയ്തു — WhatsApp-ൽ അറ്റാച്ച് ചെയ്യൂ",
      pdfSaved: "PDF ക്ഷണക്കത്ത് സേവ് ചെയ്തു ✓",
      copied: "3D Link കോപ്പി ചെയ്തു ✓", shared: "ഷെയർ ചെയ്തു ✓", failed: "തയ്യാറാക്കാനായില്ല. വീണ്ടും ശ്രമിക്കൂ.",
      voiceTitle: "🎙️ വോയ്സ് ആശംസ (15 സെക്കൻഡ് വരെ)", voiceRec: "● റെക്കോർഡ്", voiceStop: "■ നിർത്തൂ", voicePlay: "▶ കേൾക്കൂ", voicePause: "❚❚ നിർത്തൂ", voiceRemove: "✕ നീക്കൂ",
      voiceHint: "നിങ്ങളുടെ 3D വീഡിയോ / WhatsApp സ്റ്റാറ്റസിൽ ചേർക്കും", voiceDenied: "മൈക്രോഫോൺ ലഭ്യമല്ല",
      gotd: "✨ ഇന്നത്തെ ആശംസ", gotdCreate: "ഇപ്പോൾ ഉണ്ടാക്കൂ →",
      pdfMaps: "Google Maps-ൽ സ്ഥലം കാണൂ", pdfRsvp: "WhatsApp-ൽ RSVP", pdfCall: "കോൾ ചെയ്യൂ", pdfOpen3d: "3D കാർഡ് തുറക്കൂ",
      pdfScan: "3D ക്ഷണക്കത്തും മാപ്പും സ്കാൻ ചെയ്യൂ", pdfDate: "തീയതി", pdfTime: "മുഹൂർത്തം / സമയം", pdfReception: "സ്വീകരണം", pdfVenue: "സ്ഥലം", pdfHost: "ക്ഷണിക്കുന്നവർ",
      pdfMade: "Wishora · JMR Apps ഉപയോഗിച്ച് തയ്യാറാക്കി"
    },
    kn: {
      shareTitle: "💬 ಶೇರ್",
      shPhoto: "ಕಾರ್ಡ್ ಫೋಟೋ ಕಳುಹಿಸಿ (Link ಇಲ್ಲದೆ)", shPhotoSub: "HD ಫೋಟೋ ನೇರವಾಗಿ WhatsApp ಚಾಟ್‌ಗೆ ಹೋಗುತ್ತದೆ",
      shVideo: "3D ವೀಡಿಯೊ / WhatsApp ಸ್ಟೇಟಸ್ ಕಳುಹಿಸಿ", shVideoSub: "9:16 3D ವೀಡಿಯೊ · ಚಾಟ್ ಅಥವಾ ಸ್ಟೇಟಸ್ · Link ಇಲ್ಲ",
      shPdf: "ಕ್ಲಿಕ್ ಮಾಡಬಹುದಾದ PDF ಆಹ್ವಾನ ಕಳುಹಿಸಿ", shPdfSub: "WhatsApp ಒಳಗೇ ತೆರೆಯುತ್ತದೆ · ಮ್ಯಾಪ್, RSVP & ಕರೆ",
      shLink: "3D Link WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ", shCopy: "3D Link ಕಾಪಿ ಮಾಡಿ",
      dlPdf: "ಕ್ಲಿಕ್ ಮಾಡಬಹುದಾದ PDF ಆಹ್ವಾನ ಉಳಿಸಿ", dlPdfSub: "1 ಪುಟದ ಆಹ್ವಾನ · ಮ್ಯಾಪ್, RSVP, ಕರೆ & QR",
      preparing: "ಸಿದ್ಧವಾಗುತ್ತಿದೆ…", recording: "3D ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ…",
      tapAgain: "ಸಿದ್ಧ ✓ ಕಳುಹಿಸಲು ಮತ್ತೆ ಟ್ಯಾಪ್ ಮಾಡಿ",
      savedPhoto: "HD ಫೋಟೋ ಉಳಿಸಲಾಗಿದೆ — WhatsApp ನಲ್ಲಿ ಲಗತ್ತಿಸಿ",
      savedVideo: "3D ವೀಡಿಯೊ ಉಳಿಸಲಾಗಿದೆ — WhatsApp ನಲ್ಲಿ ಲಗತ್ತಿಸಿ",
      savedPdf: "PDF ಆಹ್ವಾನ ಉಳಿಸಲಾಗಿದೆ — WhatsApp ನಲ್ಲಿ ಲಗತ್ತಿಸಿ",
      pdfSaved: "PDF ಆಹ್ವಾನ ಉಳಿಸಲಾಗಿದೆ ✓",
      copied: "3D Link ಕಾಪಿ ಆಗಿದೆ ✓", shared: "ಹಂಚಲಾಗಿದೆ ✓", failed: "ಸಿದ್ಧಪಡಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      voiceTitle: "🎙️ ಧ್ವನಿ ಶುಭಾಶಯ (15 ಸೆಕೆಂಡ್‌ವರೆಗೆ)", voiceRec: "● ರೆಕಾರ್ಡ್", voiceStop: "■ ನಿಲ್ಲಿಸಿ", voicePlay: "▶ ಕೇಳಿ", voicePause: "❚❚ ನಿಲ್ಲಿಸಿ", voiceRemove: "✕ ತೆಗೆಯಿರಿ",
      voiceHint: "ನಿಮ್ಮ 3D ವೀಡಿಯೊ / WhatsApp ಸ್ಟೇಟಸ್‌ಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ", voiceDenied: "ಮೈಕ್ರೊಫೋನ್ ಲಭ್ಯವಿಲ್ಲ",
      gotd: "✨ ಇಂದಿನ ಶುಭಾಶಯ", gotdCreate: "ಈಗ ರಚಿಸಿ →",
      pdfMaps: "Google Maps ನಲ್ಲಿ ಸ್ಥಳ ನೋಡಿ", pdfRsvp: "WhatsApp ನಲ್ಲಿ RSVP", pdfCall: "ಕರೆ ಮಾಡಿ", pdfOpen3d: "3D ಕಾರ್ಡ್ ತೆರೆಯಿರಿ",
      pdfScan: "3D ಆಹ್ವಾನ & ಮ್ಯಾಪ್‌ಗಾಗಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ", pdfDate: "ದಿನಾಂಕ", pdfTime: "ಮುಹೂರ್ತ / ಸಮಯ", pdfReception: "ಸ್ವಾಗತ", pdfVenue: "ಸ್ಥಳ", pdfHost: "ಆಹ್ವಾನಿಸುವವರು",
      pdfMade: "Wishora · JMR Apps ಮೂಲಕ ರಚಿಸಲಾಗಿದೆ"
    }
  };

  var SITE = "https://wishora.jmrapps.com/";

  /* ---------------- toast ---------------- */
  var toastTimer = 0;
  function toast(msg) {
    var el = $("wishora-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "wishora-toast";
      el.className = "wishora-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-show"); }, 3200);
  }

  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (_) {} }, 4000);
  }

  function api() { return window.WishoraExport || null; }

  /* ---------------- share sheet ---------------- */
  var sheet, pending = {};
  function buildShareSheet() {
    if ($("simple-share-sheet")) return;
    sheet = document.createElement("div");
    sheet.className = "simple-dl-sheet simple-share-sheet";
    sheet.id = "simple-share-sheet";
    sheet.hidden = true;
    sheet.innerHTML =
      '<div class="simple-dl-backdrop" id="simple-share-backdrop"></div>' +
      '<div class="simple-dl-panel" role="dialog" aria-modal="true" aria-labelledby="simple-share-title">' +
        '<div class="simple-dl-grab" aria-hidden="true"></div>' +
        '<div class="simple-dl-head">' +
          '<span class="simple-dl-title" id="simple-share-title"></span>' +
          '<button type="button" class="simple-dl-close" id="simple-share-close" aria-label="Close">✕</button>' +
        '</div>' +
        row("share-photo", "🖼️", "shPhoto", "shPhotoSub") +
        row("share-video", "🎬", "shVideo", "shVideoSub") +
        row("share-pdf", "📄", "shPdf", "shPdfSub") +
        '<div class="simple-share-divider" aria-hidden="true"></div>' +
        '<div class="simple-share-linkrow">' +
          '<button type="button" class="simple-share-mini" id="share-link"><span aria-hidden="true">🔗</span> <span class="mini-lbl"></span></button>' +
          '<button type="button" class="simple-share-mini" id="share-copy"><span aria-hidden="true">📋</span> <span class="mini-lbl"></span></button>' +
        '</div>' +
        '<div class="caption simple-dl-note" id="share-sheet-note" role="status" aria-live="polite" style="text-align:center"></div>' +
      '</div>';
    document.body.appendChild(sheet);
    $("simple-share-close").addEventListener("click", closeShare);
    $("simple-share-backdrop").addEventListener("click", closeShare);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sheet && !sheet.hidden) closeShare(); });
    $("share-photo").addEventListener("click", function () { onFileOption("photo"); });
    $("share-video").addEventListener("click", function () { onFileOption("video"); });
    $("share-pdf").addEventListener("click", function () { onFileOption("pdf"); });
    $("share-link").addEventListener("click", sendLink);
    $("share-copy").addEventListener("click", copyLink);
    applyShareLabels();
  }
  function row(id, ico, titleKey, subKey) {
    return '<button type="button" class="simple-dl-choice" id="' + id + '">' +
      '<span class="simple-dl-ico" aria-hidden="true">' + ico + '</span>' +
      '<span class="simple-dl-txt"><b data-k="' + titleKey + '"></b><small data-k="' + subKey + '"></small></span>' +
      '<span class="simple-dl-arrow" aria-hidden="true">›</span></button>';
  }
  function applyShareLabels() {
    if (!sheet) return;
    $("simple-share-title").textContent = t("shareTitle");
    Array.prototype.forEach.call(sheet.querySelectorAll("[data-k]"), function (el) { el.textContent = t(el.getAttribute("data-k")); });
    $("share-link").querySelector(".mini-lbl").textContent = t("shLink");
    $("share-copy").querySelector(".mini-lbl").textContent = t("shCopy");
    var dl = $("download-pdf");
    if (dl) {
      dl.querySelector("b").textContent = t("dlPdf");
      dl.querySelector("small").textContent = t("dlPdfSub");
    }
    applyVoiceLabels();
    applyGotdLabels();
  }
  function note(msg) { var n = $("share-sheet-note"); if (n) n.textContent = msg || ""; }
  function openShare() {
    buildShareSheet();
    sheet.hidden = false;
    document.body.classList.add("simple-dl-open");
    requestAnimationFrame(function () { sheet.classList.add("is-open"); });
    note("");
    // Pre-render the HD photo so tapping "Send Card Photo" can share instantly (keeps the user gesture).
    if (!pending.photo && api() && api().makePng) {
      api().makePng().then(function (item) {
        pending.photo = new File([item.blob], (item.name || "wishora-card.png").replace(/[^\w.-]+/g, "-"), { type: "image/png" });
      }, function () {});
    }
  }
  function closeShare() {
    if (!sheet) return;
    sheet.classList.remove("is-open");
    document.body.classList.remove("simple-dl-open");
    setTimeout(function () { if (!sheet.classList.contains("is-open")) sheet.hidden = true; }, 220);
  }

  function canShareFile(file) {
    try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [file] })); } catch (_) { return false; }
  }
  function savedMsg(kind) { return kind === "photo" ? t("savedPhoto") : kind === "video" ? t("savedVideo") : t("savedPdf"); }

  function deliverFile(kind, file, btn) {
    if (canShareFile(file)) {
      return navigator.share({ files: [file], title: "Wishora" }).then(function () {
        note(t("shared"));
        window.__wishoraLastShare = { mode: "file", kind: kind, name: file.name, type: file.type, bytes: file.size };
      }, function (err) {
        if (err && err.name === "AbortError") { note(""); return; }
        // Lost user activation (long render) -> ask for one more tap, which carries a fresh gesture.
        pending["retry-" + kind] = file;
        setSub(btn, t("tapAgain"));
        note(t("tapAgain"));
      });
    }
    downloadBlob(file, file.name);
    note(savedMsg(kind));
    toast(savedMsg(kind));
    window.__wishoraLastShare = { mode: "download-fallback", kind: kind, name: file.name, bytes: file.size };
    return Promise.resolve();
  }
  function setSub(btn, text) {
    var s = btn && btn.querySelector("small");
    if (s) s.textContent = text;
  }
  function resetSub(btn, key) { setSub(btn, t(key)); }

  var busy = false;
  function onFileOption(kind) {
    var btn = $("share-" + kind);
    if (pending["retry-" + kind]) {
      var f = pending["retry-" + kind];
      pending["retry-" + kind] = null;
      resetSub(btn, kind === "photo" ? "shPhotoSub" : kind === "video" ? "shVideoSub" : "shPdfSub");
      deliverFile(kind, f, btn);
      return;
    }
    if (busy) return;
    if (kind === "photo" && pending.photo) { deliverFile("photo", pending.photo, btn); return; }
    busy = true;
    note(kind === "video" ? t("recording") : t("preparing"));
    var p = kind === "photo" ? makePhotoFile() : kind === "video" ? makeVideoFile(function (s) { note(t("recording") + " " + s); }) : makePdfFile();
    p.then(function (file) {
      busy = false;
      return deliverFile(kind, file, btn);
    }, function (err) {
      busy = false;
      note(t("failed"));
      try { console.warn("Wishora share", kind, err); } catch (_) {}
    });
  }

  function makePhotoFile() {
    return api().makePng().then(function (item) {
      var f = new File([item.blob], "wishora-card-hd.png", { type: "image/png" });
      pending.photo = f;
      return f;
    });
  }

  function isFantasy() {
    var a = api();
    return !!(a && a.isFantasy && a.isFantasy());
  }
  function makeVideoFile(onProg) {
    var a = api();
    if (isFantasy() && a.makeFantasyVideo) {
      return a.makeFantasyVideo(onProg).then(function (res) {
        return new File([res.blob], "wishora-3d-fantasy." + res.ext, { type: (res.mime || "video/webm").split(";")[0] });
      });
    }
    if (!window.__wishoraRenderTiltVideo) return Promise.reject(new Error("no video renderer"));
    return window.__wishoraRenderTiltVideo(function (rem) { if (onProg) onProg(rem + "s"); }).then(function (res) {
      return new File([res.blob], "wishora-3d-video." + res.ext, { type: (res.mime || "video/webm").split(";")[0] });
    });
  }

  /* ---------------- rich preview link ---------------- */
  var linkPromise = null, linkKey = "";
  function currentKey() {
    var ids = ["to", "message", "inv-date", "inv-time", "inv-reception", "inv-venue", "inv-maps", "inv-host", "inv-phone"];
    return ids.map(function (id) { var e = $(id); return e ? e.value : ""; }).join("|") + "|" + (document.querySelector(".gallery-card.active, .gallery-card.selected") || {}).outerHTML;
  }
  function getRichLink() {
    var k = currentKey();
    if (linkPromise && k === linkKey) return linkPromise;
    linkKey = k;
    linkPromise = api().createShareLink({ reveal: "tilt" }).then(function (u) {
      window.__wishoraLastInteractiveShareUrl = u;
      return u;
    }).catch(function () { linkPromise = null; return SITE; });
    return linkPromise;
  }
  // Privacy: making a PDF must not upload the photo. Use the 3D link only if the user already
  // created one for this card; otherwise encode a local link (design + invite text, no photo).
  function getPdfQrLink() {
    var a = api();
    try {
      if (a && typeof a.peekShareLink === "function") {
        var cached = a.peekShareLink({ reveal: "tilt" });
        if (cached && /^https:\/\//i.test(cached)) return Promise.resolve(cached);
      }
      if (a && typeof a.localShareUrl === "function") {
        var local = a.localShareUrl({ reveal: "tilt" });
        if (local && /^https:\/\//i.test(local)) return Promise.resolve(local);
      }
    } catch (_) {}
    return Promise.resolve(SITE);
  }
  function sendLink() {
    note(t("preparing"));
    getRichLink().then(function (u) {
      note("");
      // Compact WhatsApp preview: send ONLY the short share link (no extra message text).
      var text = String(u || SITE).trim();
      window.__wishoraLastShare = { mode: "interactive-3d-link", url: u };
      var a = document.createElement("a");
      a.href = "https://wa.me/?text=" + encodeURIComponent(text);
      a.target = "_blank"; a.rel = "noopener noreferrer";
      document.body.appendChild(a); a.click(); a.remove();
    });
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    } catch (_) {}
  }
  function copyLink() {
    note(t("preparing"));
    getRichLink().then(function (u) {
      var done = function () { note(t("copied")); toast(t("copied")); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done, function () { fallbackCopy(u); done(); });
      else { fallbackCopy(u); done(); }
    });
  }

  /* ---------------- PDF E-Invite ---------------- */
  function val(id) { var e = $(id); return e ? String(e.value || "").trim() : ""; }
  function readInvite() {
    return {
      date: val("inv-date"), time: val("inv-time"), reception: val("inv-reception"),
      venue: val("inv-venue"), maps: val("inv-maps"), host: val("inv-host"), phone: val("inv-phone"),
      name: val("to")
    };
  }
  function httpUrl(s) {
    try { var u = new URL(s); return (u.protocol === "http:" || u.protocol === "https:") ? u.href : ""; } catch (_) { return ""; }
  }
  function phoneDigits(s) {
    var d = String(s || "").replace(/[^0-9]/g, "");
    if (d.length === 10) d = "91" + d;
    return (d.length >= 7 && d.length <= 16) ? d : "";
  }
  function fmtDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return s;
    try {
      var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
      return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    } catch (_) { return s; }
  }
  function fmtTime(s) {
    var m = /^(\d{2}):(\d{2})$/.exec(s);
    if (!m) return s;
    var h = +m[1], ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + m[2] + " " + ap;
  }
  function blobToImage(blob) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(blob);
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error("image")); };
      img.src = url;
    });
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function fitText(ctx, text, maxW, size, weight, family) {
    var s = size;
    do {
      ctx.font = (weight || "") + " " + s + "px " + family;
      if (ctx.measureText(text).width <= maxW) break;
      s -= 1;
    } while (s > 12);
    return s;
  }
  function wrapLines(ctx, text, maxW, maxLines) {
    var words = String(text).split(/\s+/), lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + " " + words[i] : words[i];
      if (ctx.measureText(test).width <= maxW || !cur) cur = test;
      else { lines.push(cur); cur = words[i]; }
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "") + "…";
    }
    return lines;
  }

  function drawQr(ctx, text, x, y, size) {
    if (!window.qrcode) return false;
    var qr = window.qrcode(0, "M");
    qr.addData(text);
    qr.make();
    var n = qr.getModuleCount();
    var quiet = 2;
    var cell = Math.floor(size / (n + quiet * 2));
    var real = cell * (n + quiet * 2);
    var ox = x + Math.floor((size - real) / 2), oy = y + Math.floor((size - real) / 2);
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, ox, oy, real, real, 10);
    ctx.fill();
    ctx.fillStyle = "#1a0d05";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect(ox + (c + quiet) * cell, oy + (r + quiet) * cell, cell, cell);
      }
    }
    return true;
  }

  var SERIF = '"Playfair Display", "Noto Serif", Georgia, "Noto Sans Tamil", "Noto Sans Devanagari", serif';
  var SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Noto Sans Tamil", "Noto Sans Devanagari", "Noto Sans Telugu", "Noto Sans Malayalam", "Noto Sans Kannada", sans-serif';

  function buildPdfBlob() {
    var inv = readInvite();
    return Promise.all([
      api().makePng().then(function (it) { return blobToImage(it.blob); }),
      getPdfQrLink(),
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
    ]).then(function (res) {
      var card = res[0], link = res[1] || SITE;
      var W = 1240, H = 1754; // A4 ratio (logical layout units)
      // HQ: render the PDF page at 1.6x (1984x2806, ~240 dpi on A4) so the embedded card art stays crisp.
      var PS = 1.6;
      var c = document.createElement("canvas");
      c.width = Math.round(W * PS); c.height = Math.round(H * PS);
      var ctx = c.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
      ctx.scale(PS, PS);
      var links = [];

      // Dark velvet background
      var bg = ctx.createRadialGradient(W / 2, H * 0.35, 80, W / 2, H * 0.5, H * 0.75);
      bg.addColorStop(0, "#3a1d4d");
      bg.addColorStop(0.55, "#1d0f2c");
      bg.addColorStop(1, "#0b0612");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      // subtle velvet texture lines
      ctx.save();
      ctx.globalAlpha = 0.05;
      ctx.strokeStyle = "#ffd98a";
      for (var i = -H; i < W; i += 46) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + H, H); ctx.stroke();
      }
      ctx.restore();

      // Gold double border
      var gold = ctx.createLinearGradient(0, 0, W, H);
      gold.addColorStop(0, "#f9e3a1"); gold.addColorStop(0.5, "#c9963a"); gold.addColorStop(1, "#f6dc95");
      ctx.strokeStyle = gold; ctx.lineWidth = 6;
      roundRect(ctx, 34, 34, W - 68, H - 68, 26); ctx.stroke();
      ctx.lineWidth = 2;
      roundRect(ctx, 52, 52, W - 104, H - 104, 18); ctx.stroke();
      // corner ornaments
      [[70, 70], [W - 70, 70], [70, H - 70], [W - 70, H - 70]].forEach(function (p) {
        ctx.fillStyle = gold;
        ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.PI / 4);
        ctx.fillRect(-9, -9, 18, 18); ctx.restore();
      });

      // Header
      ctx.textAlign = "center";
      ctx.fillStyle = gold;
      ctx.font = "700 34px " + SERIF;
      ctx.fillText("✦  W I S H O R A  ✦", W / 2, 118);

      var hasEvent = !!(inv.date || inv.time || inv.reception || inv.venue || inv.host || inv.maps || inv.phone);

      // Card artwork
      var qrSize = 190;
      var bottomZoneTop = 1300; // details + buttons area
      var cardTop = 150;
      var cardBottom = hasEvent ? 1230 : 1250;
      var maxH = cardBottom - cardTop;
      var maxW = 760;
      var iw = card.naturalWidth || card.width, ih = card.naturalHeight || card.height;
      var sc = Math.min(maxW / iw, maxH / ih);
      var dw = Math.round(iw * sc), dh = Math.round(ih * sc);
      var dx = Math.round((W - dw) / 2), dy = Math.round(cardTop + (maxH - dh) / 2);
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.65)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
      ctx.fillStyle = "#000";
      roundRect(ctx, dx, dy, dw, dh, 22); ctx.fill();
      ctx.restore();
      ctx.save();
      roundRect(ctx, dx, dy, dw, dh, 22); ctx.clip();
      ctx.drawImage(card, dx, dy, dw, dh);
      ctx.restore();
      ctx.strokeStyle = gold; ctx.lineWidth = 5;
      roundRect(ctx, dx, dy, dw, dh, 22); ctx.stroke();

      // Details panel
      var panelX = 90, panelW = W - 180;
      var y = bottomZoneTop;
      if (hasEvent) {
        var lines = [];
        if (inv.date) lines.push([t("pdfDate"), fmtDate(inv.date)]);
        if (inv.time) lines.push([t("pdfTime"), fmtTime(inv.time)]);
        if (inv.reception) lines.push([t("pdfReception"), inv.reception]);
        if (inv.venue) lines.push([t("pdfVenue"), inv.venue]);
        if (inv.host) lines.push([t("pdfHost"), inv.host]);
        var rowH = 44;
        var textW0 = panelW - qrSize - 30;
        ctx.font = "600 26px " + SANS;
        var labW = 0;
        lines.forEach(function (ln) { labW = Math.max(labW, ctx.measureText(ln[0]).width); });
        var valX = Math.min(Math.max(250, labW + 50), textW0 - 200);
        var valW = textW0 - valX - 22;
        // Fit every value on ONE line (shrink 30px -> 21px), wrap to 2 lines only if still too long.
        lines.forEach(function (ln) {
          var sz = 30;
          ctx.font = "700 " + sz + "px " + SANS;
          while (ctx.measureText(ln[1]).width > valW && sz > 21) { sz -= 1; ctx.font = "700 " + sz + "px " + SANS; }
          ln[3] = sz;
          ln[2] = ctx.measureText(ln[1]).width <= valW ? [ln[1]] : wrapLines(ctx, ln[1], valW, 2);
        });
        var totalRows = lines.reduce(function (a, ln) { return a + ln[2].length; }, 0);
        var panelH = 30 + totalRows * rowH;
        ctx.fillStyle = "rgba(255, 226, 150, 0.07)";
        roundRect(ctx, panelX, y, panelW - qrSize - 30, panelH, 18); ctx.fill();
        ctx.strokeStyle = "rgba(240, 196, 96, 0.45)"; ctx.lineWidth = 2;
        roundRect(ctx, panelX, y, panelW - qrSize - 30, panelH, 18); ctx.stroke();
        var textW = panelW - qrSize - 30;
        var lineIdx = 0;
        lines.forEach(function (ln) {
          var ly = y + 30 + lineIdx * rowH + 12;
          ctx.textAlign = "left";
          ctx.fillStyle = "#e8c77a";
          ctx.font = "600 26px " + SANS;
          ctx.fillText(ln[0], panelX + 26, ly);
          ctx.fillStyle = "#fff6df";
          ctx.font = "700 " + (ln[3] || 30) + "px " + SANS;
          ln[2].forEach(function (part, pi) {
            ctx.fillText(part, panelX + valX, ly + pi * rowH);
          });
          lineIdx += ln[2].length;
        });
        y += panelH + 26;
      } else {
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffe9b0";
        ctx.font = "700 40px " + SERIF;
        ctx.fillText(inv.name ? inv.name : "Wishora 3D Greeting", W / 2 - (qrSize + 30) / 2, y + 70);
        ctx.fillStyle = "rgba(255, 240, 210, 0.8)";
        ctx.font = "500 28px " + SANS;
        ctx.fillText(t("pdfMade"), W / 2 - (qrSize + 30) / 2, y + 118);
        y += 170;
      }

      // QR code in the corner
      var qrX = W - 90 - qrSize, qrY = bottomZoneTop + 4;
      if (drawQr(ctx, link, qrX, qrY, qrSize)) {
        ctx.textAlign = "center";
        ctx.fillStyle = "#f3d99a";
        fitText(ctx, t("pdfScan"), qrSize + 40, 22, "700", SANS);
        ctx.fillText(t("pdfScan"), qrX + qrSize / 2, qrY + qrSize + 34);
        links.push({ x: qrX, y: qrY, w: qrSize, h: qrSize, uri: link });
      }

      // Buttons
      var btns = [];
      var maps = httpUrl(inv.maps) || (inv.venue ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(inv.venue) : "");
      var ph = phoneDigits(inv.phone);
      if (maps) btns.push({ label: "📍 " + t("pdfMaps"), uri: maps, kind: "gold" });
      if (ph) btns.push({ label: "✅ " + t("pdfRsvp"), uri: "https://wa.me/" + ph + "?text=" + encodeURIComponent("RSVP ✅ " + (inv.name || "")).replace(/%20$/, ""), kind: "emerald" });
      if (ph) btns.push({ label: "📞 " + t("pdfCall"), uri: "tel:+" + ph, kind: "gold" });
      btns.push({ label: "✨ " + t("pdfOpen3d"), uri: link, kind: "emerald" });

      var btnTop = Math.max(y, qrY + qrSize + 56);
      var avail = (H - 110) - btnTop;
      var gap = 16;
      var cols = btns.length > 2 ? 2 : btns.length;
      var rows = Math.ceil(btns.length / cols);
      var bh = Math.min(78, Math.floor((avail - gap * (rows - 1)) / rows));
      var bw = (panelW - gap * (cols - 1)) / cols;
      btns.forEach(function (b, idx) {
        var r = Math.floor(idx / cols), col = idx % cols;
        var inRow = (r === rows - 1) ? btns.length - r * cols : cols;
        var rowW = inRow * bw + (inRow - 1) * gap;
        var bx = panelX + (panelW - rowW) / 2 + col * (bw + gap);
        var by = btnTop + r * (bh + gap);
        var g = ctx.createLinearGradient(bx, by, bx, by + bh);
        if (b.kind === "emerald") { g.addColorStop(0, "#1fbf7a"); g.addColorStop(1, "#0d7a4c"); }
        else { g.addColorStop(0, "#f8e2a0"); g.addColorStop(1, "#c8943a"); }
        ctx.fillStyle = g;
        roundRect(ctx, bx, by, bw, bh, bh / 2); ctx.fill();
        ctx.strokeStyle = b.kind === "emerald" ? "rgba(190, 255, 220, 0.7)" : "rgba(255, 246, 214, 0.85)";
        ctx.lineWidth = 2.5;
        roundRect(ctx, bx, by, bw, bh, bh / 2); ctx.stroke();
        ctx.fillStyle = b.kind === "emerald" ? "#ffffff" : "#2a1a05";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        fitText(ctx, b.label, bw - 40, 30, "800", SANS);
        ctx.fillText(b.label, bx + bw / 2, by + bh / 2 + 1);
        ctx.textBaseline = "alphabetic";
        links.push({ x: bx, y: by, w: bw, h: bh, uri: b.uri });
      });

      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(243, 217, 154, 0.75)";
      ctx.font = "500 22px " + SANS;
      ctx.fillText("wishora.jmrapps.com", W / 2, H - 70);

      var jpeg = c.toDataURL("image/jpeg", 0.95);
      var blob = window.WishoraPdf.build({
        jpegDataUrl: jpeg, imgW: c.width, imgH: c.height,
        links: links.map(function (l) { return { x: l.x * PS, y: l.y * PS, w: l.w * PS, h: l.h * PS, uri: l.uri }; }),
        pageW: 595.28, pageH: 841.89,
        title: "Wishora E-Invite"
      });
      window.__wishoraLastPdf = { bytes: blob.size, links: links.map(function (l) { return l.uri; }) };
      return blob;
    });
  }

  function makePdfFile() {
    return buildPdfBlob().then(function (b) { return new File([b], "wishora-e-invite.pdf", { type: "application/pdf" }); });
  }

  function addPdfToDownloadSheet() {
    var tilt = $("simple-download-tilt-video");
    if (!tilt || $("download-pdf")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "simple-dl-choice";
    b.id = "download-pdf";
    b.innerHTML = '<span class="simple-dl-ico" aria-hidden="true">📄</span>' +
      '<span class="simple-dl-txt"><b></b><small></small></span>' +
      '<span class="simple-dl-arrow" aria-hidden="true">›</span>';
    var fantasy = $("simple-export-3d-video");
    var anchor = fantasy || tilt;
    anchor.parentNode.insertBefore(b, anchor.nextSibling);
    b.querySelector("b").textContent = t("dlPdf");
    b.querySelector("small").textContent = t("dlPdfSub");
    b.addEventListener("click", function () {
      var n = $("download-note");
      if (b.disabled) return;
      b.disabled = true;
      if (n) n.textContent = t("preparing");
      buildPdfBlob().then(function (blob) {
        downloadBlob(blob, "wishora-e-invite.pdf");
        if (n) n.textContent = t("pdfSaved");
      }, function () {
        if (n) n.textContent = t("failed");
      }).then(function () { b.disabled = false; });
    });
  }

  /* ---------------- Voice greeting ---------------- */
  var voice = { blob: null, buffer: null, rec: null, stream: null, timer: 0, start: 0, url: "", audio: null };
  function buildVoice() {
    var body = document.querySelector("#more-options-drawer .more-options-body");
    if (!body || $("voice-greeting")) return;
    var box = document.createElement("div");
    box.className = "adv-group voice-greeting";
    box.id = "voice-greeting";
    box.innerHTML =
      '<div class="voice-head"><span class="lbl" id="voice-title"></span><span class="voice-timer" id="voice-timer">0:00</span></div>' +
      '<div class="voice-controls">' +
        '<button type="button" class="voice-btn voice-rec" id="voice-rec"></button>' +
        '<button type="button" class="voice-btn" id="voice-play" hidden></button>' +
        '<button type="button" class="voice-btn voice-remove" id="voice-remove" hidden></button>' +
      '</div>' +
      '<div class="voice-hint" id="voice-hint"></div>';
    var extras = $("simple-preview-extras");
    if (extras && extras.nextSibling) body.insertBefore(box, extras.nextSibling);
    else body.appendChild(box);
    $("voice-rec").addEventListener("click", toggleRecord);
    $("voice-play").addEventListener("click", togglePlay);
    $("voice-remove").addEventListener("click", removeVoice);
    applyVoiceLabels();
  }
  function applyVoiceLabels() {
    if (!$("voice-greeting")) return;
    $("voice-title").textContent = t("voiceTitle");
    var rec = $("voice-rec");
    rec.textContent = voice.rec ? t("voiceStop") : t("voiceRec");
    $("voice-play").textContent = (voice.audio && !voice.audio.paused) ? t("voicePause") : t("voicePlay");
    $("voice-remove").textContent = t("voiceRemove");
    $("voice-hint").textContent = t("voiceHint");
  }
  function fmtSec(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function toggleRecord() {
    if (voice.rec) { stopRecord(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      $("voice-hint").textContent = t("voiceDenied"); return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      voice.stream = stream;
      var mime = "";
      ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].some(function (m) {
        try { if (MediaRecorder.isTypeSupported(m)) { mime = m; return true; } } catch (_) {}
        return false;
      });
      var rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      var chunks = [];
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (tr) { tr.stop(); });
        var blob = new Blob(chunks, { type: rec.mimeType || mime || "audio/webm" });
        setVoice(blob);
      };
      voice.rec = rec;
      rec.start(250);
      voice.start = Date.now();
      $("voice-timer").textContent = "0:00";
      voice.timer = setInterval(function () {
        var el = (Date.now() - voice.start) / 1000;
        $("voice-timer").textContent = fmtSec(Math.min(15, el));
        if (el >= 15) stopRecord();
      }, 200);
      applyVoiceLabels();
      $("voice-rec").classList.add("is-recording");
    }, function () {
      $("voice-hint").textContent = t("voiceDenied");
    });
  }
  function stopRecord() {
    clearInterval(voice.timer);
    var rec = voice.rec;
    voice.rec = null;
    if (rec && rec.state !== "inactive") { try { rec.stop(); } catch (_) {} }
    var b = $("voice-rec");
    if (b) b.classList.remove("is-recording");
    applyVoiceLabels();
  }
  function setVoice(blob) {
    voice.blob = blob;
    voice.buffer = null;
    if (voice.url) try { URL.revokeObjectURL(voice.url); } catch (_) {}
    voice.url = URL.createObjectURL(blob);
    $("voice-play").hidden = false;
    $("voice-remove").hidden = false;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      blob.arrayBuffer().then(function (ab) {
        var ctx = new AC();
        return ctx.decodeAudioData(ab).then(function (buf) {
          voice.buffer = buf;
          $("voice-timer").textContent = fmtSec(buf.duration);
          try { ctx.close(); } catch (_) {}
        });
      }).catch(function () {});
    }
    window.__wishoraVoice = { bytes: blob.size, type: blob.type };
    applyVoiceLabels();
  }
  function togglePlay() {
    if (!voice.url) return;
    if (!voice.audio) {
      voice.audio = new Audio(voice.url);
      voice.audio.addEventListener("ended", applyVoiceLabels);
      voice.audio.addEventListener("pause", applyVoiceLabels);
    }
    if (voice.audio.paused) voice.audio.play().catch(function () {});
    else voice.audio.pause();
    setTimeout(applyVoiceLabels, 30);
  }
  function removeVoice() {
    if (voice.audio) { try { voice.audio.pause(); } catch (_) {} voice.audio = null; }
    if (voice.url) try { URL.revokeObjectURL(voice.url); } catch (_) {}
    voice.blob = null; voice.buffer = null; voice.url = "";
    $("voice-play").hidden = true;
    $("voice-remove").hidden = true;
    $("voice-timer").textContent = "0:00";
    window.__wishoraVoice = null;
  }

  // Mix the recorded voice greeting into a canvas/video MediaStream (returns original stream if no voice).
  function mixVoiceInto(stream) {
    if (!voice.blob) return Promise.resolve(stream);
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return Promise.resolve(stream);
    var ctx;
    try { ctx = new AC(); } catch (_) { return Promise.resolve(stream); }
    var ready = voice.buffer ? Promise.resolve(voice.buffer) : voice.blob.arrayBuffer().then(function (ab) { return ctx.decodeAudioData(ab); });
    return ready.then(function (buf) {
      if (ctx.state === "suspended") { try { ctx.resume(); } catch (_) {} }
      var dest = ctx.createMediaStreamDestination();
      var existing = stream.getAudioTracks();
      if (existing.length) {
        try {
          var srcIn = ctx.createMediaStreamSource(new MediaStream(existing));
          var gIn = ctx.createGain();
          gIn.gain.value = 0.45; // keep background music softer than the voice
          srcIn.connect(gIn); gIn.connect(dest);
        } catch (_) {}
      }
      var src = ctx.createBufferSource();
      src.buffer = buf;
      var g = ctx.createGain();
      g.gain.value = 1.0;
      src.connect(g); g.connect(dest);
      src.start();
      var out = new MediaStream(stream.getVideoTracks().concat(dest.stream.getAudioTracks()));
      window.__wishoraVoiceMixed = { seconds: buf.duration, hadMusic: existing.length > 0 };
      return out;
    }, function () { return stream; });
  }
  function voiceDuration() { return voice.buffer ? voice.buffer.duration : 0; }
  window.WishoraVoice = {
    mixInto: mixVoiceInto,
    has: function () { return !!voice.blob; },
    duration: voiceDuration
  };

  /* ---------------- Greeting of the Day ---------------- */
  var GOTD_ROTATE = [
    "birthday-luxury-gold", "wedding-royal-mandapam", "anniversary-candlelight-roses", "diwali-golden-diya",
    "housewarming-royal-lamp", "wedding-palace-reception", "babyshower-valaikappu-gold", "diwali-palace-fireworks",
    "engagement-royal-rings", "naming-royal-cradle", "earpiercing-festive-gold"
  ];
  function dayOfYear(d) {
    var start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
  }
  function pickGotd(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    if (m === 12 && day >= 26) return "newyear-special-grand-2027-fireworks";
    if (m === 1 && day <= 16) return "pongal-golden-harvest";
    return GOTD_ROTATE[dayOfYear(d) % GOTD_ROTATE.length];
  }
  function buildGotd() {
    var gallery = $("template-gallery");
    if (!gallery || $("greeting-of-day")) return;
    var id = pickGotd(new Date());
    var strip = document.createElement("div");
    strip.className = "gotd-strip";
    strip.id = "greeting-of-day";
    strip.setAttribute("data-gotd-template", id);
    strip.innerHTML =
      '<span class="gotd-thumb"><canvas width="90" height="160" aria-hidden="true"></canvas></span>' +
      '<span class="gotd-txt"><small id="gotd-label"></small><b id="gotd-name"></b></span>' +
      '<button type="button" class="gotd-btn" id="gotd-create"></button>';
    gallery.parentNode.insertBefore(strip, gallery);
    $("gotd-create").addEventListener("click", function () {
      var card = document.querySelector('#template-gallery [data-gallery-template="' + id + '"]');
      if (card) { card.click(); return; }
      var mk = $("maker");
      if (mk) mk.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    applyGotdLabels();
    setTimeout(drawGotdThumb, 800);
  }
  function drawGotdThumb() {
    var strip = $("greeting-of-day");
    if (!strip) return;
    var id = strip.getAttribute("data-gotd-template");
    var src = document.querySelector('#template-gallery [data-gallery-template="' + id + '"] canvas');
    var dst = strip.querySelector("canvas");
    if (src && dst) {
      try { dst.getContext("2d").drawImage(src, 0, 0, dst.width, dst.height); } catch (_) {}
    }
  }
  function applyGotdLabels() {
    if (!$("greeting-of-day")) return;
    var id = $("greeting-of-day").getAttribute("data-gotd-template");
    $("gotd-label").textContent = t("gotd");
    $("gotd-create").textContent = t("gotdCreate");
    var card = document.querySelector('#template-gallery [data-gallery-template="' + id + '"]');
    var nm = card && (card.querySelector(".gallery-card-name") || card.querySelector(".g-name"));
    $("gotd-name").textContent = nm ? nm.textContent : "Studio 3D";
    drawGotdThumb();
  }

  /* ---------------- init ---------------- */
  function init() {
    if (!$("simple-share-wa") || !document.querySelector(".simple-two-actions")) return;
    buildShareSheet();
    addPdfToDownloadSheet();
    buildVoice();
    buildGotd();

    // Main bar: keep only the 2 primary buttons; Copy 3D Link lives inside the Share sheet.
    var copy = $("simple-copy-3d-link");
    if (copy) copy.hidden = true;

    var shareBtn = $("simple-share-wa");
    shareBtn.setAttribute("aria-haspopup", "dialog");
    shareBtn.setAttribute("aria-controls", "simple-share-sheet");
    shareBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openShare();
    });

    // Card edits invalidate the pre-rendered photo.
    ["to", "message"].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener("input", function () { pending.photo = null; });
    });
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-gallery-template], #photos, .lang-btn, [data-lang-btn]")) {
        setTimeout(function () { pending.photo = null; }, 0);
      }
    }, true);

    if (window.MutationObserver) {
      new MutationObserver(function () { applyShareLabels(); pending.photo = null; }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    applyShareLabels();
    window.WishoraSharePlus = { buildPdf: buildPdfBlob, openShare: openShare, pickGotd: pickGotd };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
