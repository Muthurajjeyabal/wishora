/* Wishora Luxury 3D – by JMR Apps.
 * 3D Canvas Invitation Engine + Original Web Audio Music + HD/4K PNG & Video Export + Cloudflare Workers AI.
 * No API keys in client code; photos stay in the visitor's browser. */
(function () {
  "use strict";

  var AI_ENDPOINT = "https://wishora-ai.muthurajjeyabal.workers.dev/";

  var SECTIONS = [
    { id: "festival", label: "பண்டிகை வாழ்த்துக்கள்", hint: "பொங்கல், தீபாவளி, புத்தாண்டு போன்ற பண்டிகைகளுக்கு" },
    { id: "invite", label: "அழைப்பிதழ்கள்", hint: "திருமணம், பிறந்தநாள் விழா, வீடு புகுவிழா" },
    { id: "birthday", label: "பிறந்தநாள் வாழ்த்துக்கள்", hint: "குடும்பம், நண்பர்களின் பிறந்தநாளுக்கு" },
    { id: "anniversary", label: "திருமண நாள் வாழ்த்துக்கள்", hint: "தம்பதியரின் திருமண நாளுக்கு" }
  ];

  var OCCASIONS = {
    festival: [
      { id: "pongal", label: "பொங்கல் (Pongal)", title: "இனிய பொங்கல் நல்வாழ்த்துக்கள்", subtitle: "தைத் திருநாள்", message: "பொங்கல் பொங்கி, உங்கள் இல்லத்தில் மகிழ்ச்சியும் வளமும் பொங்கட்டும்.", motif: "☀" },
      { id: "newyear", label: "புத்தாண்டு (New Year)", title: "இனிய புத்தாண்டு நல்வாழ்த்துக்கள்", subtitle: "புதிய தொடக்கம்", message: "புதிய ஆண்டு உங்கள் வாழ்வில் மகிழ்ச்சியும் ஆரோக்கியமும் வெற்றியும் தரட்டும்.", motif: "✦" },
      { id: "diwali", label: "தீபாவளி (Diwali)", title: "இனிய தீபாவளி நல்வாழ்த்துக்கள்", subtitle: "ஒளித் திருநாள்", message: "தீபங்கள் போல் உங்கள் வாழ்க்கை என்றும் ஒளிரட்டும்.", motif: "❈" },
      { id: "christmas", label: "கிறிஸ்துமஸ் (Christmas)", title: "கிறிஸ்துமஸ் நல்வாழ்த்துக்கள்", subtitle: "அன்பின் திருநாள்", message: "அன்பும் அமைதியும் நிறைந்த கிறிஸ்துமஸ் அமையட்டும்.", motif: "✧" },
      { id: "eid", label: "ரம்ஜான் (Eid)", title: "ரம்ஜான் நல்வாழ்த்துக்கள்", subtitle: "ஈத் முபாரக்", message: "அமைதியும் மகிழ்ச்சியும் நிறைந்த ரம்ஜான் திருநாள் அமையட்டும்.", motif: "☾" },
      { id: "tamilnewyear", label: "தமிழ்ப் புத்தாண்டு", title: "தமிழ்ப் புத்தாண்டு நல்வாழ்த்துக்கள்", subtitle: "சித்திரைத் திருநாள்", message: "இந்தப் புத்தாண்டு நலம், வளம், மகிழ்ச்சி தரட்டும்.", motif: "✿" },
      { id: "onam", label: "ஓணம் (Onam)", title: "ஓணம் நல்வாழ்த்துக்கள்", subtitle: "திருவோணம்", message: "மகிழ்ச்சியும் செழிப்பும் நிறைந்த ஓணம் அமையட்டும்.", motif: "❀" },
      { id: "holi", label: "ஹோலி (Holi)", title: "ஹோலி நல்வாழ்த்துக்கள்", subtitle: "வண்ணத் திருநாள்", message: "வண்ணங்கள் போல் உங்கள் வாழ்வு மகிழ்ச்சியால் நிறையட்டும்.", motif: "✺" },
      { id: "republic", label: "குடியரசு தினம் (Republic Day)", title: "குடியரசு தின நல்வாழ்த்துக்கள்", subtitle: "ஜனவரி 26", message: "ஒற்றுமையும் பெருமையும் நிறைந்த குடியரசு தின நல்வாழ்த்துக்கள்.", motif: "❋" }
    ],
    invite: [
      { id: "wedding", label: "திருமண அழைப்பிதழ் (Wedding)", title: "திருமண அழைப்பிதழ்", subtitle: "சுப முகூர்த்தம்", message: "எங்கள் இல்லத் திருமண விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை வாழ்த்திட அன்புடன் அழைக்கிறோம்.", motif: "❦" },
      { id: "engagement", label: "நிச்சயதார்த்தம் (Engagement)", title: "நிச்சயதார்த்த அழைப்பிதழ்", subtitle: "சுப நிச்சயம்", message: "எங்கள் நிச்சயதார்த்த விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தர அன்புடன் அழைக்கிறோம்.", motif: "❦" },
      { id: "housewarming", label: "வீடு புகுவிழா (Housewarming)", title: "வீடு புகுவிழா அழைப்பிதழ்", subtitle: "புதுமனைப் புகுவிழா", message: "எங்கள் புதிய இல்லத்தின் புகுவிழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து வாழ்த்திட அன்புடன் அழைக்கிறோம்.", motif: "⌂" },
      { id: "bdayparty", label: "பிறந்தநாள் விழா (Birthday party)", title: "பிறந்தநாள் அழைப்பிதழ்", subtitle: "இனிய விழா", message: "எங்கள் குழந்தையின் பிறந்தநாள் விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தர அன்புடன் அழைக்கிறோம்.", motif: "★" },
      { id: "naming", label: "பெயர் சூட்டு விழா", title: "பெயர் சூட்டு விழா அழைப்பிதழ்", subtitle: "மங்கள விழா", message: "எங்கள் குழந்தையின் பெயர் சூட்டு விழாவிற்கு தாங்கள் வருகை தந்து வாழ்த்திட அன்புடன் அழைக்கிறோம்.", motif: "✿" },
      { id: "babyshower", label: "வளைகாப்பு (Baby Shower)", title: "வளைகாப்பு விழா அழைப்பிதழ்", subtitle: "சீமந்த மங்களம்", message: "எங்கள் இல்ல வளைகாப்பு விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து தாயையும் சேயையும் வாழ்த்திட அன்புடன் அழைக்கிறோம்.", motif: "❀" },
      { id: "earpiercing", label: "காதணி விழா (Ear Piercing)", title: "காதணி விழா அழைப்பிதழ்", subtitle: "சுப காதணி விழா", message: "எங்கள் குழந்தையின் காதணி விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து வாழ்த்திட அன்புடன் அழைக்கிறோம்.", motif: "✦" }
    ],
    birthday: [
      { id: "bday", label: "பிறந்தநாள் (Birthday)", title: "இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்", subtitle: "பல்லாண்டு வாழ்க", message: "உங்கள் வாழ்வில் மகிழ்ச்சியும் ஆரோக்கியமும் வெற்றியும் என்றும் நிலைத்திருக்க மனமார்ந்த வாழ்த்துக்கள்.", motif: "★" }
    ],
    anniversary: [
      { id: "anniv", label: "திருமண நாள் (Anniversary)", title: "திருமண நாள் நல்வாழ்த்துக்கள்", subtitle: "அன்பின் பயணம்", message: "உங்கள் அன்பும் ஒற்றுமையும் மகிழ்ச்சியும் என்றும் தொடர மனமார்ந்த வாழ்த்துக்கள்.", motif: "♥" }
    ]
  };

  var TEMPLATES = [
    { id: "royal-crimson", name: "அரச பட்டு 3D", paid: false, bg1: "#5c0d1b", bg2: "#1e0409", card1: "#751426", card2: "#3b0711", ink: "#fff6e3", gold1: "#fae19c", gold2: "#c28e32", petal: "#f4c96b", env1: "#681121", env2: "#380710", arch: "temple" },
    { id: "ivory-gold", name: "தங்க மல்லிகை", paid: false, bg1: "#302418", bg2: "#130d08", card1: "#fff9ee", card2: "#f1e2c5", ink: "#3a2210", gold1: "#c98b2c", gold2: "#8f5b14", petal: "#e4b252", env1: "#e8d5b3", env2: "#bfa376", arch: "royal" },
    { id: "emerald-palace", name: "மரகத மாளிகை", paid: false, bg1: "#0d3d2f", bg2: "#051913", card1: "#14523f", card2: "#092a20", ink: "#f2fff8", gold1: "#f5dc93", gold2: "#ba8b34", petal: "#d9e89f", env1: "#114635", env2: "#07231a", arch: "temple" },
    { id: "midnight-saffron", name: "நட்சத்திர மண்டபம் 3D", paid: true, bg1: "#162044", bg2: "#060917", card1: "#182654", card2: "#0b1129", ink: "#fff6df", gold1: "#ffe08a", gold2: "#d49a2a", petal: "#ffd26e", env1: "#142047", env2: "#090f24", arch: "celestial" },
    { id: "rose-velvet", name: "மலர் மழை 3D", paid: true, bg1: "#4a1730", bg2: "#1a0711", card1: "#611f3f", card2: "#2e0c1d", ink: "#fff1f6", gold1: "#ffd8e4", gold2: "#e090a8", petal: "#ff9ebb", env1: "#581b39", env2: "#2d0b1c", arch: "royal" },
    { id: "imperial-violet", name: "அரச ஒளி 3D", paid: true, bg1: "#2f1552", bg2: "#100620", card1: "#3c1c69", card2: "#1b0a33", ink: "#ffffff", gold1: "#ffe494", gold2: "#d69c36", petal: "#f6cf78", env1: "#35175c", env2: "#18082d", arch: "celestial" },
    { id: "crystal-palace", name: "💎 கிறிஸ்டல் அரண்மனை", paid: false, crystal: true, crystalTint: "ruby", bg1: "#2a0820", bg2: "#0a0312", card1: "#6a1040", card2: "#180520", ink: "#ffffff", gold1: "#ffe8a3", gold2: "#d8a440", petal: "#ffb8e0", env1: "#3a1458", env2: "#140826", arch: "crystal" },
    { id: "crystal-aurora", name: "💎 கிறிஸ்டல் அரோரா", paid: false, crystal: true, crystalTint: "sapphire", bg1: "#0c1842", bg2: "#040718", card1: "#183878", card2: "#081232", ink: "#ffffff", gold1: "#bceeff", gold2: "#6cc8ff", petal: "#a8e6ff", env1: "#182c64", env2: "#09102e", arch: "crystal" },
    { id: "crystal-jade", name: "💎 கிறிஸ்டல் மரகதம்", paid: false, crystal: true, crystalTint: "jade", bg1: "#093026", bg2: "#03120e", card1: "#125c48", card2: "#06241b", ink: "#ffffff", gold1: "#ffe99e", gold2: "#5ce6b8", petal: "#a4ffd8", env1: "#104a3a", env2: "#061e18", arch: "crystal" },
    { id: "crystal-sakura", name: "💎 கிறிஸ்டல் நிலா", paid: false, crystal: true, crystalTint: "sakura", bg1: "#381244", bg2: "#10051e", card1: "#6e2468", card2: "#220a30", ink: "#ffffff", gold1: "#ffd6f0", gold2: "#d892e8", petal: "#ffc2ec", env1: "#4a1a56", env2: "#1a0828", arch: "crystal" }
  ];

  /* ===== New premium 3D templates (added alongside the 10 existing templates) ===== */
  var NEW_3D_TEMPLATES = [
    { id: "3d-royal-palace-wedding", name: "👑 அரச மாளிகை 3D தங்க திருமணம்", paid: false, is3d: true, l3d: "gold-3d", forOcc: ["wedding"], decor: "palace", bg1: "#5a0b1c", bg1: "#5a0b1c", bg2: "#180309", card1: "#7a1228", card2: "#330812", ink: "#fff6e3", gold1: "#ffe39a", gold2: "#c8912f", petal: "#f6cf78", env1: "#681121", env2: "#380710", arch: "royal", words: { en: { title: "Royal Wedding Invitation", subtitle: "The Royal Celebration", message: "With joy in our hearts, we invite you and your family to bless our wedding and share this royal celebration." }, ta: { title: "அரச திருமண அழைப்பிதழ்", subtitle: "மங்களத் திருநாள்", message: "மகிழ்ச்சியுடன் உங்களையும் உங்கள் குடும்பத்தாரையும் எங்கள் திருமண விழாவிற்கு அன்புடன் அழைக்கிறோம்." }, hi: { title: "शाही विवाह निमंत्रण", subtitle: "राजसी उत्सव", message: "हर्ष के साथ हम आपको और आपके परिवार को हमारे विवाह समारोह में सादर आमंत्रित करते हैं।" }, te: { title: "రాజ వివాహ ఆహ్వానం", subtitle: "రాజ వేడుక", message: "మా వివాహ వేడుకకు మిమ్మల్ని, మీ కుటుంబాన్ని సాదరంగా ఆహ్వానిస్తున్నాము." }, ml: { title: "രാജകീയ വിവാഹ ക്ഷണം", subtitle: "രാജകീയ ആഘോഷം", message: "ഞങ്ങളുടെ വിവാഹ ആഘോഷത്തിലേക്ക് നിങ്ങളെയും കുടുംബത്തെയും സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." }, kn: { title: "ರಾಜ ವಿವಾಹ ಆಹ್ವಾನ", subtitle: "ರಾಜ ವೈಭವ", message: "ನಮ್ಮ ವಿವಾಹ ಸಮಾರಂಭಕ್ಕೆ ನಿಮ್ಮನ್ನು ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬವನ್ನು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತೇವೆ." } } },
    { id: "3d-rosegold-reception", name: "🌹 ரோஸ் கோல்ட் மலர் வரவேற்பு", paid: false, is3d: true, l3d: "rosegold-3d", forOcc: ["wedding"], decor: "floral", bg1: "#4a1a28", bg1: "#4a1a28", bg2: "#180810", card1: "#6a2a3a", card2: "#2c0e1a", ink: "#fff3ee", gold1: "#ffd9cc", gold2: "#d98a78", petal: "#ffc2b4", env1: "#5a2230", env2: "#2a0e18", arch: "royal", words: { en: { title: "Wedding Reception", subtitle: "An Evening of Love", message: "Join us for an elegant rose-gold reception to celebrate the newlyweds. Your presence will make it unforgettable." }, ta: { title: "திருமண வரவேற்பு", subtitle: "அன்பின் மாலை", message: "புதுமணத் தம்பதியை வாழ்த்தும் வரவேற்பு விழாவிற்கு தங்களை அன்புடன் அழைக்கிறோம்." }, hi: { title: "विवाह स्वागत समारोह", subtitle: "प्रेम की शाम", message: "नवविवाहित जोड़े के स्वागत समारोह में आप सादर आमंत्रित हैं।" }, te: { title: "వివాహ రిసెప్షన్", subtitle: "ప్రేమ సాయంత్రం", message: "నూతన వధూవరుల రిసెప్షన్‌కు మిమ్మల్ని ఆహ్వానిస్తున్నాము." }, ml: { title: "വിവാഹ സ്വീകരണം", subtitle: "സ്നേഹത്തിന്റെ സായാഹ്നം", message: "നവദമ്പതികളുടെ സ്വീകരണത്തിലേക്ക് നിങ്ങളെ ക്ഷണിക്കുന്നു." }, kn: { title: "ವಿವಾಹ ಆರತಕ್ಷತೆ", subtitle: "ಪ್ರೀತಿಯ ಸಂಜೆ", message: "ನವ ದಂಪತಿಗಳ ಆರತಕ್ಷತೆಗೆ ನಿಮ್ಮನ್ನು ಆಹ್ವಾನಿಸುತ್ತೇವೆ." } } },
    { id: "3d-diamond-starlight", name: "💎 வைர நட்சத்திர நிக்காஹ் / கிறிஸ்தவ திருமணம்", paid: false, is3d: true, l3d: "diamond-3d", forOcc: ["wedding"], decor: "stars", bg1: "#0e1c4a", bg1: "#0e1c4a", bg2: "#030614", card1: "#162a66", card2: "#08102e", ink: "#ffffff", gold1: "#d8f0ff", gold2: "#8fb8e8", petal: "#cfe8ff", env1: "#14245a", env2: "#070e2a", arch: "royal", words: { en: { title: "Wedding Invitation", subtitle: "A Starlight Union", message: "Under a sky of stars, two hearts become one. We joyfully invite you to witness and bless our wedding." }, ta: { title: "திருமண அழைப்பிதழ்", subtitle: "நட்சத்திர இணைவு", message: "நட்சத்திர வானின் கீழ் இரு இதயங்கள் ஒன்றாகும் நன்னாளில் தங்களை அன்புடன் அழைக்கிறோம்." }, hi: { title: "विवाह निमंत्रण", subtitle: "सितारों का मिलन", message: "सितारों भरे आसमान के नीचे दो दिल एक हो रहे हैं। हमारे विवाह में आप सादर आमंत्रित हैं।" }, te: { title: "వివాహ ఆహ్వానం", subtitle: "నక్షత్ర కలయిక", message: "మా వివాహ వేడుకకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము." }, ml: { title: "വിവാഹ ക്ഷണം", subtitle: "നക്ഷത്ര സംഗമം", message: "ഞങ്ങളുടെ വിവാഹത്തിലേക്ക് നിങ്ങളെ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." }, kn: { title: "ವಿವಾಹ ಆಹ್ವಾನ", subtitle: "ನಕ್ಷತ್ರ ಮಿಲನ", message: "ನಮ್ಮ ವಿವಾಹಕ್ಕೆ ನಿಮ್ಮನ್ನು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತೇವೆ." } } },
    { id: "3d-ring-ceremony", name: "💍 நிச்சயதார்த்த 3D ரோஸ் கோல்ட்", paid: false, is3d: true, l3d: "rosegold-3d", forOcc: ["engagement"], decor: "rings", bg1: "#4a1c30", bg1: "#4a1c30", bg2: "#160810", card1: "#6a2c46", card2: "#2c0f1e", ink: "#fff3f0", gold1: "#ffdcd0", gold2: "#dc907e", petal: "#ffc6ba", env1: "#5a2438", env2: "#2a101c", arch: "royal", words: { en: { title: "Engagement Ceremony", subtitle: "The Ring Ceremony", message: "Two families, one beautiful promise. Please join us as we celebrate our engagement." }, ta: { title: "நிச்சயதார்த்த அழைப்பிதழ்", subtitle: "மோதிர மாற்று விழா", message: "இரு குடும்பங்கள் இணையும் நிச்சயதார்த்த விழாவிற்கு தங்களை அன்புடன் அழைக்கிறோம்." }, hi: { title: "सगाई समारोह", subtitle: "अंगूठी समारोह", message: "हमारी सगाई के शुभ अवसर पर आप सादर आमंत्रित हैं।" }, te: { title: "నిశ్చితార్థ ఆహ్వానం", subtitle: "ఉంగరాల వేడుక", message: "మా నిశ్చితార్థ వేడుకకు మిమ్మల్ని ఆహ్వానిస్తున్నాము." }, ml: { title: "വിവാഹ നിശ്ചയ ക്ഷണം", subtitle: "മോതിരം മാറ്റം", message: "ഞങ്ങളുടെ വിവാഹ നിശ്ചയത്തിലേക്ക് നിങ്ങളെ ക്ഷണിക്കുന്നു." }, kn: { title: "ನಿಶ್ಚಿತಾರ್ಥ ಆಹ್ವಾನ", subtitle: "ಉಂಗುರ ಬದಲಾವಣೆ", message: "ನಮ್ಮ ನಿಶ್ಚಿತಾರ್ಥಕ್ಕೆ ನಿಮ್ಮನ್ನು ಆಹ್ವಾನಿಸುತ್ತೇವೆ." } } },
    { id: "3d-neon-party-birthday", name: "⚡ 3D நியான் பார்ட்டி பிறந்தநாள்", paid: false, is3d: true, l3d: "neon-3d", forOcc: ["bday","bdayparty"], decor: "neon", bg1: "#2a0a5a", bg1: "#2a0a5a", bg2: "#07021a", card1: "#3a1280", card2: "#140532", ink: "#ffffff", gold1: "#7ff4ff", gold2: "#ff5fe0", petal: "#ff7be8", env1: "#32107a", env2: "#10042e", arch: "royal", words: { en: { title: "Happy Birthday", subtitle: "Let's Glow & Celebrate", message: "Wishing you a birthday full of neon lights, music, laughter and unforgettable moments!" }, ta: { title: "இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்", subtitle: "கொண்டாட்ட நேரம்", message: "உங்கள் பிறந்தநாள் ஒளி, இசை, சிரிப்பு நிறைந்த மகிழ்ச்சியான நாளாக அமையட்டும்!" }, hi: { title: "जन्मदिन मुबारक", subtitle: "जश्न का समय", message: "आपका जन्मदिन रोशनी, संगीत और खुशियों से भरा हो!" }, te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "వేడుక సమయం", message: "మీ పుట్టినరోజు ఆనందంతో నిండాలని కోరుకుంటున్నాము!" }, ml: { title: "ജന്മദിനാശംസകൾ", subtitle: "ആഘോഷ നേരം", message: "നിങ്ങളുടെ ജന്മദിനം സന്തോഷം നിറഞ്ഞതാകട്ടെ!" }, kn: { title: "ಜನ್ಮದಿನದ ಶುಭಾಶಯಗಳು", subtitle: "ಸಂಭ್ರಮದ ಸಮಯ", message: "ನಿಮ್ಮ ಜನ್ಮದಿನ ಸಂತೋಷದಿಂದ ತುಂಬಿರಲಿ!" } } },
    { id: "3d-royal-crown-birthday", name: "👑 அரச கிரீட பிறந்தநாள்", paid: false, is3d: true, l3d: "gold-3d", forOcc: ["bday","bdayparty"], decor: "crown", bg1: "#1c2456", bg1: "#1c2456", bg2: "#06081c", card1: "#26306e", card2: "#0d1236", ink: "#fff8e6", gold1: "#ffe39a", gold2: "#cc9633", petal: "#ffd980", env1: "#202a62", env2: "#0b1030", arch: "royal", words: { en: { title: "Happy Birthday", subtitle: "Our Little Prince & Princess", message: "May your special day be filled with crowns of joy, magical wishes and endless smiles!" }, ta: { title: "இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்", subtitle: "எங்கள் செல்லக் குழந்தை", message: "உங்கள் சிறப்பு நாள் மகிழ்ச்சி, அழகான கனவுகள், புன்னகையால் நிறையட்டும்!" }, hi: { title: "जन्मदिन मुबारक", subtitle: "हमारा नन्हा राजकुमार", message: "आपका खास दिन खुशियों और मुस्कान से भरा हो!" }, te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "మా చిన్నారి", message: "మీ ప్రత్యేక రోజు ఆనందంతో నిండాలి!" }, ml: { title: "ജന്മദിനാശംസകൾ", subtitle: "ഞങ്ങളുടെ കുഞ്ഞ്", message: "നിങ്ങളുടെ പ്രത്യേക ദിവസം സന്തോഷം നിറയട്ടെ!" }, kn: { title: "ಜನ್ಮದಿನದ ಶುಭಾಶಯಗಳು", subtitle: "ನಮ್ಮ ಪುಟ್ಟ ರಾಜಕುಮಾರ", message: "ನಿಮ್ಮ ವಿಶೇಷ ದಿನ ಸಂತೋಷದಿಂದ ತುಂಬಿರಲಿ!" } } },
    { id: "3d-diamond-jubilee-anniv", name: "💎 3D வைர வெள்ளி / தங்க விழா", paid: false, is3d: true, l3d: "diamond-3d", forOcc: ["anniv"], decor: "diamond", bg1: "#14203e", bg1: "#14203e", bg2: "#04060f", card1: "#1e2e58", card2: "#0a1126", ink: "#ffffff", gold1: "#e4f2ff", gold2: "#a8c4e6", petal: "#d6e8ff", env1: "#1a284e", env2: "#080e22", arch: "royal", words: { en: { title: "Happy Anniversary", subtitle: "A Love That Shines Forever", message: "Celebrating years of love, trust and togetherness. May your bond shine brighter than diamonds!" }, ta: { title: "திருமண நாள் நல்வாழ்த்துக்கள்", subtitle: "என்றும் ஒளிரும் அன்பு", message: "அன்பு, நம்பிக்கை, ஒற்றுமையுடன் கடந்த ஆண்டுகளைக் கொண்டாடும் இந்நாளில் வைரம் போல் உங்கள் உறவு ஒளிரட்டும்!" }, hi: { title: "सालगिरह मुबारक", subtitle: "सदा चमकता प्रेम", message: "आपका रिश्ता हीरे की तरह हमेशा चमकता रहे!" }, te: { title: "వివాహ వార్షికోత్సవ శుభాకాంక్షలు", subtitle: "ఎప్పటికీ మెరిసే ప్రేమ", message: "మీ బంధం వజ్రంలా మెరవాలని కోరుకుంటున్నాము!" }, ml: { title: "വിവാഹ വാർഷികാശംസകൾ", subtitle: "എന്നും തിളങ്ങുന്ന സ്നേഹം", message: "നിങ്ങളുടെ ബന്ധം വജ്രം പോലെ തിളങ്ങട്ടെ!" }, kn: { title: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು", subtitle: "ಎಂದಿಗೂ ಹೊಳೆಯುವ ಪ್ರೀತಿ", message: "ನಿಮ್ಮ ಬಾಂಧವ್ಯ ವಜ್ರದಂತೆ ಹೊಳೆಯಲಿ!" } } },
    { id: "3d-temple-brass-housewarming", name: "🔥 3D கோவில் பித்தளை வீடு புகுவிழா", paid: false, is3d: true, l3d: "brass-3d", forOcc: ["housewarming"], decor: "brass", bg1: "#4a2208", bg1: "#4a2208", bg2: "#160a03", card1: "#6a3410", card2: "#2c1506", ink: "#fff4dc", gold1: "#ffd27a", gold2: "#d0801e", petal: "#ffbf5a", env1: "#5a2a0c", env2: "#261204", arch: "royal", words: { en: { title: "Housewarming Invitation", subtitle: "Griha Pravesh", message: "With the blessings of the divine, we invite you and your family to grace our new home and share our joy." }, ta: { title: "வீடு புகுவிழா அழைப்பிதழ்", subtitle: "கிரகப்பிரவேசம்", message: "இறைவன் அருளால் எங்கள் புதிய இல்லத்தின் வீடு புகுவிழாவிற்கு தங்களை குடும்பத்துடன் அன்புடன் அழைக்கிறோம்." }, hi: { title: "गृह प्रवेश निमंत्रण", subtitle: "नया घर", message: "हमारे नए घर के गृह प्रवेश समारोह में आप सपरिवार सादर आमंत्रित हैं।" }, te: { title: "గృహప్రవేశ ఆహ్వానం", subtitle: "నూతన గృహం", message: "మా నూతన గృహప్రవేశానికి మిమ్మల్ని ఆహ్వానిస్తున్నాము." }, ml: { title: "ഗൃഹപ്രവേശ ക്ഷണം", subtitle: "പുതിയ ഭവനം", message: "ഞങ്ങളുടെ ഗൃഹപ്രവേശത്തിലേക്ക് നിങ്ങളെ ക്ഷണിക്കുന്നു." }, kn: { title: "ಗೃಹಪ್ರವೇಶ ಆಹ್ವಾನ", subtitle: "ಹೊಸ ಮನೆ", message: "ನಮ್ಮ ಗೃಹಪ್ರವೇಶಕ್ಕೆ ನಿಮ್ಮನ್ನು ಆಹ್ವಾನಿಸುತ್ತೇವೆ." } } },
    { id: "3d-dreamy-gold-babyshower", name: "🍼 கனவு 3D தங்க வளைகாப்பு / பெயர்சூட்டு", paid: false, is3d: true, l3d: "gold-3d", forOcc: ["naming"], decor: "baby", bg1: "#3a2450", bg1: "#3a2450", bg2: "#120a1e", card1: "#523468", card2: "#221434", ink: "#fff6ea", gold1: "#ffe0a8", gold2: "#d6a050", petal: "#ffd2e2", env1: "#462c5c", env2: "#1c1030", arch: "royal", words: { en: { title: "Baby Shower & Naming Ceremony", subtitle: "A Little Miracle", message: "A tiny bundle of joy is on the way! Join us to bless the mother-to-be and celebrate our little miracle." }, ta: { title: "வளைகாப்பு / பெயர்சூட்டு விழா", subtitle: "சின்னஞ்சிறு அற்புதம்", message: "எங்கள் குடும்பத்தில் மலரப்போகும் சின்னஞ்சிறு அற்புதத்தை வாழ்த்த தங்களை அன்புடன் அழைக்கிறோம்." }, hi: { title: "गोद भराई / नामकरण", subtitle: "नन्हा चमत्कार", message: "हमारे नन्हे चमत्कार के स्वागत में आप सादर आमंत्रित हैं।" }, te: { title: "సీమంతం / నామకరణం", subtitle: "చిన్న అద్భుతం", message: "మా చిన్నారి వేడుకకు మిమ్మల్ని ఆహ్వానిస్తున్నాము." }, ml: { title: "സീമന്തം / നാമകരണം", subtitle: "കുഞ്ഞു അത്ഭുതം", message: "ഞങ്ങളുടെ കുഞ്ഞിന്റെ ആഘോഷത്തിലേക്ക് ക്ഷണിക്കുന്നു." }, kn: { title: "ಸೀಮಂತ / ನಾಮಕರಣ", subtitle: "ಪುಟ್ಟ ಅದ್ಭುತ", message: "ನಮ್ಮ ಪುಟ್ಟ ಮಗುವಿನ ಸಮಾರಂಭಕ್ಕೆ ಆಹ್ವಾನಿಸುತ್ತೇವೆ." } } },
    { id: "3d-grand-pongal-harvest", name: "🔥 மகத்தான 3D பொங்கல் திருநாள்", paid: false, is3d: true, l3d: "brass-3d", forOcc: ["pongal","tamilnewyear"], decor: "pongal", bg1: "#4a2a06", bg1: "#4a2a06", bg2: "#160c02", card1: "#6a3e0c", card2: "#2e1a05", ink: "#fff6dc", gold1: "#ffd870", gold2: "#d68a1c", petal: "#c8e070", env1: "#5a3408", env2: "#281604", arch: "royal", words: { en: { title: "Happy Pongal", subtitle: "Harvest Festival", message: "May the sweet Pongal fill your home with prosperity, happiness and a bountiful harvest!" }, ta: { title: "இனிய பொங்கல் நல்வாழ்த்துக்கள்", subtitle: "தைத் திருநாள்", message: "பொங்கலோ பொங்கல்! உங்கள் இல்லத்தில் செல்வமும் மகிழ்ச்சியும் பொங்கிப் பெருகட்டும்!" }, hi: { title: "पोंगल की शुभकामनाएं", subtitle: "फसल का त्योहार", message: "पोंगल आपके घर में समृद्धि और खुशियां लाए!" }, te: { title: "పొంగల్ శుభాకాంక్షలు", subtitle: "సంక్రాంతి", message: "పొంగల్ మీ ఇంటికి సిరిసంపదలు తీసుకురావాలి!" }, ml: { title: "പൊങ്കൽ ആശംസകൾ", subtitle: "വിളവെടുപ്പ് ഉത്സവം", message: "പൊങ്കൽ നിങ്ങളുടെ വീട്ടിൽ സമൃദ്ധി നൽകട്ടെ!" }, kn: { title: "ಪೊಂಗಲ್ ಶುಭಾಶಯಗಳು", subtitle: "ಸುಗ್ಗಿಯ ಹಬ್ಬ", message: "ಪೊಂಗಲ್ ನಿಮ್ಮ ಮನೆಗೆ ಸಮೃದ್ಧಿ ತರಲಿ!" } } },
    { id: "3d-royal-diwali-lights", name: "🪔 அரச 3D தீபாவளி தீபங்கள்", paid: false, is3d: true, l3d: "gold-3d", forOcc: ["diwali"], decor: "diyas", bg1: "#3a0c3a", bg1: "#3a0c3a", bg2: "#100414", card1: "#54145a", card2: "#220826", ink: "#fff4dc", gold1: "#ffe08a", gold2: "#d6982e", petal: "#ffb85a", env1: "#48124e", env2: "#1c0620", arch: "royal", words: { en: { title: "Happy Diwali", subtitle: "Festival of Lights", message: "May the glowing diyas light up your life with happiness, prosperity and success. Happy Diwali!" }, ta: { title: "இனிய தீபாவளி நல்வாழ்த்துக்கள்", subtitle: "ஒளித் திருநாள்", message: "தீபங்கள் போல் உங்கள் வாழ்க்கை மகிழ்ச்சி, செல்வம், வெற்றியால் என்றும் ஒளிரட்டும்!" }, hi: { title: "शुभ दीपावली", subtitle: "रोशनी का त्योहार", message: "दीपों की रोशनी आपके जीवन को खुशियों से भर दे। शुभ दीपावली!" }, te: { title: "దీపావళి శుభాకాంక్షలు", subtitle: "దీపాల పండుగ", message: "దీపాల వెలుగు మీ జీవితాన్ని ఆనందంతో నింపాలి!" }, ml: { title: "ദീപാവലി ആശംസകൾ", subtitle: "വിളക്കുകളുടെ ഉത്സവം", message: "ദീപങ്ങളുടെ വെളിച്ചം നിങ്ങളുടെ ജീവിതം നിറയ്ക്കട്ടെ!" }, kn: { title: "ದೀಪಾವಳಿ ಶುಭಾಶಯಗಳು", subtitle: "ದೀಪಗಳ ಹಬ್ಬ", message: "ದೀಪಗಳ ಬೆಳಕು ನಿಮ್ಮ ಜೀವನವನ್ನು ಬೆಳಗಲಿ!" } } },
    { id: "3d-sparkling-newyear-2027", name: "🎆 பிரகாசமான 3D புத்தாண்டு 2027", paid: false, is3d: true, l3d: "diamond-3d", forOcc: ["newyear"], decor: "fireworks", bg1: "#0c1840", bg1: "#0c1840", bg2: "#02030c", card1: "#14265e", card2: "#070d28", ink: "#ffffff", gold1: "#e8f4ff", gold2: "#c8a64a", petal: "#ffe08a", env1: "#122258", env2: "#060c24", arch: "royal", words: { en: { title: "Happy New Year 2027", subtitle: "A Sparkling New Beginning", message: "May 2027 sparkle with new hopes, good health, happiness and success for you and your family!" }, ta: { title: "இனிய புத்தாண்டு 2027 நல்வாழ்த்துக்கள்", subtitle: "புதிய தொடக்கம்", message: "2027 புத்தாண்டு உங்களுக்கும் குடும்பத்தாருக்கும் புதிய நம்பிக்கை, ஆரோக்கியம், வெற்றி தரட்டும்!" }, hi: { title: "नव वर्ष 2027 की शुभकामनाएं", subtitle: "नई शुरुआत", message: "2027 आपके लिए नई उम्मीदें और सफलता लाए!" }, te: { title: "నూతన సంవత్సర 2027 శుభాకాంక్షలు", subtitle: "కొత్త ఆరంభం", message: "2027 మీకు కొత్త ఆశలు, విజయాలు తీసుకురావాలి!" }, ml: { title: "പുതുവത്സര 2027 ആശംസകൾ", subtitle: "പുതിയ തുടക്കം", message: "2027 നിങ്ങൾക്ക് പുതിയ പ്രതീക്ഷകൾ നൽകട്ടെ!" }, kn: { title: "ಹೊಸ ವರ್ಷ 2027 ಶುಭಾಶಯಗಳು", subtitle: "ಹೊಸ ಆರಂಭ", message: "2027 ನಿಮಗೆ ಹೊಸ ಭರವಸೆ ತರಲಿ!" } } },
  ];
  NEW_3D_TEMPLATES.forEach(function (nt) { TEMPLATES.push(nt); });
  /* 4 Ultra-Luxury Black & Gold Templates (100% original procedural Canvas artwork) */
  var NEW_LUXURY_TEMPLATES = [
    {
      id: "lux-blackgold-wedding",
      name: "🖤 கருப்பு & தங்க அரச திருமணம்",
      paid: false, is3d: true, isLuxury: true, luxStyle: "wedding-foil", l3d: "gold-3d",
      forOcc: ["wedding", "engagement"],
      bg1: "#141016", bg2: "#060508", card1: "#151118", card2: "#070609",
      ink: "#faf5ea", gold1: "#f5d27a", gold2: "#c8952e", petal: "#f5d27a",
      env1: "#1c130c", env2: "#0c0806", arch: "royal",
      words: {
        en: { title: "Royal Wedding Invitation", subtitle: "BLACK & GOLD EDITION", message: "Together with our families, we joyfully invite you to witness our union and celebrate an evening of timeless love and grace." },
        ta: { title: "அரச திருமண அழைப்பிதழ்", subtitle: "கருப்பு & தங்க ஆடம்பர பதிப்பு", message: "அன்பும் மகிழ்ச்சியும் நிறைந்த எங்கள் திருமண நன்னாளில் குடும்பத்தாருடன் வருகை தந்து மணமக்களை வாழ்த்துமாறு அன்புடன் அழைக்கிறோம்." },
        hi: { title: "शाही विवाह निमंत्रण", subtitle: "ब्लैक एंड गोल्ड संस्करण", message: "सपरिवार हमारे पावन विवाह समारोह में पधारकर नवदंपति को शुभाशीर्वाद प्रदान करने का सादर आमंत्रण है।" },
        te: { title: "రాయల్ వివాహ ఆహ్వానం", subtitle: "బ్లాక్ & గోల్డ్ ఎడిషన్", message: "మా పవిత్ర వివాహ శుభకార్యానికి మీరు మరియు మీ కుటుంబ సభ్యులు విచ్చేసి వధూవరులను ఆశీర్వదించాలని కోరుచున్నాము." },
        ml: { title: "റോയൽ വിവാഹ ക്ഷണം", subtitle: "ബ്ലാക്ക് & ഗോൾഡ് എഡിഷൻ", message: "ഞങ്ങളുടെ വിവാഹ ശുഭമുഹൂർത്തത്തിൽ കുടുംബസമേതം പങ്കെടുത്ത് നവദമ്പതികളെ അനുഗ്രഹിക്കണമെന്ന് സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
        kn: { title: "ರಾಯಲ್ ವಿವಾಹ ಆಮಂತ್ರಣ", subtitle: "ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಆವೃತ್ತಿ", message: "ನಮ್ಮ ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ಕುಟುಂಬ ಸಮೇತ ಆಗಮಿಸಿ ನವದಂಪತಿಗಳನ್ನು ಆಶೀರ್ವದಿಸಬೇಕಾಗಿ ವಿನಂತಿ." }
      }
    },
    {
      id: "lux-mandala-diwali",
      name: "✨ கருப்பு & தங்க மண்டல தீபாவளி",
      paid: false, is3d: true, isLuxury: true, luxStyle: "mandala-diwali", l3d: "gold-3d",
      forOcc: ["diwali"],
      bg1: "#131018", bg2: "#060609", card1: "#16121b", card2: "#07070a",
      ink: "#fff7e6", gold1: "#f5d27a", gold2: "#c99226", petal: "#f5d27a",
      env1: "#1c130c", env2: "#0c0806", arch: "temple",
      words: {
        en: { title: "Happy Diwali", subtitle: "FESTIVAL OF GOLDEN LIGHTS", message: "May the sacred glow of golden diyas illuminate your home with prosperity, peace, and boundless joy this Diwali." },
        ta: { title: "இனிய தீபாவளி நல்வாழ்த்துகள்", subtitle: "தங்க ஒளித் திருநாள்", message: "தங்க தீபங்களின் மங்கள ஒளி உங்கள் இல்லத்தில் செல்வம், அமைதி மற்றும் எல்லையற்ற மகிழ்ச்சியை நிறைக்கட்டும்." },
        hi: { title: "शुभ दीपावली", subtitle: "स्वर्णिम प्रकाश पर्व", message: "स्वर्णिम दीपों का दिव्य प्रकाश आपके घर को सुख, समृद्धि, शांति और अपार खुशियों से भर दे।" },
        te: { title: "దీపావళి శుభాకాంక్షలు", subtitle: "స్వర్ణ దీపాల పండుగ", message: "బంగారు దీపాల కాంతులు మీ ఇంట సిరిసంపదలు, శాంతి మరియు ఆనందాన్ని నింపాలని కోరుకుంటున్నాము." },
        ml: { title: "ദീപാവലി ആശംസകൾ", subtitle: "സുവർണ്ണ ദീപങ്ങളുടെ ഉത്സവം", message: "സ്വർണ്ണ ദീപങ്ങളുടെ പ്രകാശം നിങ്ങളുടെ ഭവനത്തിൽ ഐശ്വര്യവും സമാധാനവും സന്തോഷവും നിറയ്ക്കട്ടെ." },
        kn: { title: "ದೀಪಾವಳಿ ಶುಭಾಶಯಗಳು", subtitle: "ಸುವರ್ಣ ದೀಪಗಳ ಹಬ್ಬ", message: "ಬಂಗಾರದ ದೀಪಗಳ ಬೆಳಕು ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಸಮೃದ್ಧಿ, ಶಾಂತಿ ಮತ್ತು ಸಂತೋಷವನ್ನು ತುಂಬಲಿ." }
      }
    },
    {
      id: "lux-gold-balloons-birthday",
      name: "🎈 கருப்பு & தங்க பலூன் பிறந்தநாள்",
      paid: false, is3d: true, isLuxury: true, luxStyle: "gold-balloons", l3d: "gold-3d",
      forOcc: ["bday", "bdayparty"],
      bg1: "#151116", bg2: "#070608", card1: "#181219", card2: "#08070a",
      ink: "#fff8ec", gold1: "#f5d27a", gold2: "#d8a23c", petal: "#f4c2a8",
      env1: "#1c130c", env2: "#0c0806", arch: "modern",
      words: {
        en: { title: "Happy Birthday", subtitle: "LUXURY GOLD CELEBRATION", message: "Wishing you a dazzling year ahead filled with golden moments, laughter, good health, and every dream come true!" },
        ta: { title: "இனிய பிறந்தநாள் வாழ்த்துகள்", subtitle: "ஆடம்பர தங்கக் கொண்டாட்டம்", message: "தங்கத் தருணங்கள், நலமும் வளமும், எல்லையற்ற மகிழ்ச்சியும் நிறைந்த அற்புதமான ஆண்டாக அமைய இனிய வாழ்த்துகள்!" },
        hi: { title: "जन्मदिन की हार्दिक शुभकामनाएं", subtitle: "लक्ज़री गोल्ड सेलिब्रेशन", message: "आपका आने वाला वर्ष सुनहरे पलों, उत्तम स्वास्थ्य, सफलता और ढेर सारी खुशियों से भरा रहे!" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "లగ్జరీ గోల్డ్ వేడుక", message: "బంగారు క్షణాలు, ఆయురారోగ్యాలు మరియు అంతులేని ఆనందంతో మీ కొత్త సంవత్సరం ప్రకాశించాలి!" },
        ml: { title: "ജന്മദിനാശംസകൾ", subtitle: "ലക്ഷ്വറി ഗോൾഡ് ആഘോഷം", message: "സുവർണ്ണ നിമിഷങ്ങളും ആരോഗ്യവും സന്തോഷവും നിറഞ്ഞ ഒരു മനോഹര വർഷം ആശംസിക്കുന്നു!" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "ಲಕ್ಸುರಿ ಗೋಲ್ಡ್ ಸಂಭ್ರಮ", message: "ಸುವರ್ಣ ಕ್ಷಣಗಳು, ಉತ್ತಮ ಆರೋಗ್ಯ ಮತ್ತು ಸಂತೋಷದಿಂದ ತುಂಬಿದ ಅದ್ಭುತ ವರ್ಷ ನಿಮ್ಮದಾಗಲಿ!" }
      }
    },
    {
      id: "lux-diamond-jubilee-anniv",
      name: "💎 வைர நட்சத்திர திருமண நாள்",
      paid: false, is3d: true, isLuxury: true, luxStyle: "diamond-jubilee", l3d: "diamond-3d",
      forOcc: ["anniv"],
      bg1: "#110e17", bg2: "#06060b", card1: "#14111c", card2: "#06060b",
      ink: "#f6fbff", gold1: "#f5d27a", gold2: "#c6d8ec", petal: "#e4f2ff",
      env1: "#14111c", env2: "#08070d", arch: "royal",
      words: {
        en: { title: "Happy Anniversary", subtitle: "DIAMOND SPARKLE JUBILEE", message: "Celebrating a radiant bond that shines brighter every year. May your love sparkle like diamonds forever!" },
        ta: { title: "இனிய திருமண நாள் வாழ்த்துகள்", subtitle: "வைர ஒளி வெள்ளி & தங்க விழா", message: "ஆண்டுகள் செல்லச் செல்ல வைரம் போல் ஒளிரும் உங்கள் அன்புப் பிணைப்பு என்றென்றும் மகிழ்ச்சியுடன் திகழட்டும்!" },
        hi: { title: "शादी की सालगिरह मुबारक", subtitle: "डायमंड स्पार्कल जुबली", message: "हीरे की तरह चमकता आपका प्रेम बंधन हर वर्ष और भी प्रगाढ़ व खुशहाल होता जाए!" },
        te: { title: "వివాహ వార్షికోత్సవ శుభాకాంక్షలు", subtitle: "డైమండ్ స్పార్కిల్ జూబ్లీ", message: "వజ్రంలా మెరిసే మీ ప్రేమ బంధం ప్రతి ఏటా మరింత ఆనందంగా వెలగాలని కోరుకుంటున్నాము!" },
        ml: { title: "വിവാഹ വാർഷികാശംസകൾ", subtitle: "ഡയമണ്ട് സ്പാർക്കിൾ ജൂബിലി", message: "വജ്രം പോലെ തിളങ്ങുന്ന നിങ്ങളുടെ സ്നേഹബന്ധം എന്നെന്നും സന്തോഷത്തോടെ നിലനിൽക്കട്ടെ!" },
        kn: { title: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು", subtitle: "ಡೈಮಂಡ್ ಸ್ಪಾರ್ಕಲ್ ಜುಬಿಲಿ", message: "ವಜ್ರದಂತೆ ಹೊಳೆಯುವ ನಿಮ್ಮ ಪ್ರೀತಿಯ ಬಂಧವು ಪ್ರತಿ ವರ್ಷವೂ ಇನ್ನಷ್ಟು ಸಂತೋಷದಿಂದ ಬೆಳಗಲಿ!" }
      }
    }
  ];
  NEW_LUXURY_TEMPLATES.forEach(function (lt) { TEMPLATES.push(lt); });

  /* ===== 6 COMPLETELY DIFFERENT True 3D Sculpted Studio Master Models (Baked 3D Lettering + Distinct Architectures) ===== */
  var TRUE_3D_MODELS = [
    {
      id: "true3d-bday-diorama",
      name: "🎂 3D Diorama Studio Birthday",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isTrue3DModel: true, hasBaked3DTitle: true,
      modelLayout: "diorama-corner", l3d: "gold-3d",
      cat: "birthday", defSec: "birthday", defOcc: "bday", defPhoto: "child",
      bgImg: "assets/templates/models/model-bday-diorama.jpg",
      forOcc: ["bday", "bdayparty"],
      bg1: "#18181b", bg2: "#0a0a0c", card1: "#1f1f24", card2: "#0b0b0e",
      gold1: "#fff2b6", gold2: "#e8b648", gold3: "#946110",
      text: "#fff9eb", sub: "#f6dfaa", accent: "#ff7266",
      words: {
        en: { title: "Happy Birthday", subtitle: "", message: "" },
        ta: { title: "இனிய பிறந்தநாள்", subtitle: "", message: "" },
        hi: { title: "जन्मदिन मुबारक", subtitle: "", message: "" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "ജന്മദിനാശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "true3d-bday-chrome-tilt",
      name: "✨ 3D Chrome Tilt Birthday",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isTrue3DModel: true, hasBaked3DTitle: true,
      modelLayout: "chrome-tilted-glass", magicStyle: "holographic", l3d: "diamond-3d",
      cat: "birthday", defSec: "birthday", defOcc: "bday", defPhoto: "child",
      bgImg: "assets/templates/models/model-bday-chrome-tilt.jpg",
      forOcc: ["bday", "bdayparty"],
      bg1: "#0c1540", bg2: "#04081c", card1: "#131d52", card2: "#050920",
      gold1: "#ffffff", gold2: "#ff9ce8", gold3: "#7ce9ff",
      text: "#ffffff", sub: "#e5f6ff", accent: "#ff79df",
      words: {
        en: { title: "Happy Birthday!", subtitle: "", message: "" },
        ta: { title: "இனிய பிறந்தநாள்!", subtitle: "", message: "" },
        hi: { title: "जन्मदिन मुबारक!", subtitle: "", message: "" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు!", subtitle: "", message: "" },
        ml: { title: "ജന്മദിനാശംസകൾ!", subtitle: "", message: "" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು!", subtitle: "", message: "" }
      }
    },
    {
      id: "true3d-wedding-gold-frame",
      name: "💍 3D Gold Frame Wedding",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isTrue3DModel: true, hasBaked3DTitle: true,
      modelLayout: "wedding-gold-frame", l3d: "gold-3d",
      cat: "wedding", defSec: "invite", defOcc: "wedding", defPhoto: "couple",
      bgImg: "assets/templates/models/model-wedding-3d-frame.jpg",
      forOcc: ["wedding", "engagement", "reception"],
      bg1: "#0a1c15", bg2: "#040d0a", card1: "#0e261c", card2: "#05100c",
      gold1: "#fff2be", gold2: "#e6b74c", gold3: "#8f6114",
      text: "#fff8e8", sub: "#f2d896", accent: "#e8b648",
      words: {
        en: { title: "Wedding Invitation", subtitle: "", message: "" },
        ta: { title: "திருமண அழைப்பிதழ்", subtitle: "", message: "" },
        hi: { title: "विवाह निमंत्रण", subtitle: "", message: "" },
        te: { title: "వివాహ ఆహ్వానం", subtitle: "", message: "" },
        ml: { title: "വിവാഹ ക്ഷണക്കത്ത്", subtitle: "", message: "" },
        kn: { title: "ವಿವಾಹ ಆಮಂತ್ರಣ", subtitle: "", message: "" }
      }
    },
    {
      id: "true3d-anniv-popup-book",
      name: "💎 3D Pop-Up Card Anniversary",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isTrue3DModel: true, hasBaked3DTitle: true,
      modelLayout: "anniv-book-left", l3d: "gold-3d",
      cat: "anniversary", defSec: "anniversary", defOcc: "anniv", defPhoto: "couple",
      bgImg: "assets/templates/models/model-anniv-popup-book.jpg",
      forOcc: ["anniv"],
      bg1: "#2a1016", bg2: "#100508", card1: "#f6efe2", card2: "#e6dac4",
      gold1: "#8f5c16", gold2: "#c48a28", gold3: "#5c3508",
      text: "#4a2c0e", sub: "#7a4e1c", accent: "#b8283e",
      words: {
        en: { title: "Happy Anniversary", subtitle: "", message: "" },
        ta: { title: "இனிய திருமண நாள்", subtitle: "", message: "" },
        hi: { title: "सालगिरह मुबारक", subtitle: "", message: "" },
        te: { title: "పెళ్లి రోజు శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "വിവാഹ വാർഷികാശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "true3d-diwali-archway",
      name: "🪔 3D Temple Archway Diwali",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isTrue3DModel: true, hasBaked3DTitle: true,
      modelLayout: "diwali-magazine-cutout", l3d: "gold-3d",
      cat: "diwali", defSec: "festival", defOcc: "diwali", defPhoto: "family",
      bgImg: "assets/templates/models/model-diwali-3d-lantern.jpg",
      forOcc: ["diwali"],
      bg1: "#0c1330", bg2: "#040614", card1: "#121d48", card2: "#05091c",
      gold1: "#fff2b6", gold2: "#f0b942", gold3: "#945a0a",
      text: "#fff8e6", sub: "#ffe09c", accent: "#ff9b30",
      words: {
        en: { title: "Happy Diwali", subtitle: "", message: "" },
        ta: { title: "இனிய தீபாவளி", subtitle: "", message: "" },
        hi: { title: "शुभ दीपावली", subtitle: "", message: "" },
        te: { title: "దీపావళి శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "ദീപാവലി ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ದೀಪಾವಳಿ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "true3d-pongal-stage",
      name: "🌾 3D Brass Pot Stage Pongal",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isTrue3DModel: true, hasBaked3DTitle: true,
      modelLayout: "pongal-medallion-left", l3d: "gold-3d",
      cat: "pongal", defSec: "festival", defOcc: "pongal", defPhoto: "family",
      bgImg: "assets/templates/models/model-pongal-3d-stage.jpg",
      forOcc: ["pongal"],
      bg1: "#4a1b0c", bg2: "#1d0904", card1: "#5e2510", card2: "#260d06",
      gold1: "#fff2b8", gold2: "#ebb23e", gold3: "#8f4e0a",
      text: "#fff8e6", sub: "#ffe2a2", accent: "#e85426",
      words: {
        en: { title: "Happy Pongal", subtitle: "", message: "" },
        ta: { title: "இனிய பொங்கல்", subtitle: "", message: "" },
        hi: { title: "हैप्पी पोंगल", subtitle: "", message: "" },
        te: { title: "సంక్రాంతి శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "പൊങ്കൽ ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಸಂಕ್ರಾಂತಿ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    }
  ];
  TRUE_3D_MODELS.forEach(function (tm) { TEMPLATES.push(tm); });

  /* ===== 4 REAL INTERACTIVE FANTASY 3D WEBGL WORLDS (Three.js + Web Audio + Cinematic Video Export) ===== */
  var FANTASY_3D_MODELS = [
    {
      id: "fantasy-neon-christmas",
      name: "🎄 3D Neon Spiral Christmas",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFantasy3D: true, hasBaked3DTitle: true,
      videoDuration: 7,
      cat: "fantasy3d", defSec: "festival", defOcc: "newyear", defPhoto: "family",
      bgImg: "assets/templates/fantasy/fantasy-neon-christmas.jpg",
      forOcc: ["newyear", "bday", "bdayparty", "anniv", "diwali", "pongal", "wedding"],
      bg1: "#000000", bg2: "#050004", card1: "#0a0006", card2: "#000000",
      gold1: "#fff8c9", gold2: "#ffd84d", gold3: "#b86206",
      text: "#fff9eb", sub: "#ffd4dc", accent: "#ff1e4d",
      words: {
        en: { title: "MERRY CHRISTMAS", subtitle: "", message: "" },
        ta: { title: "MERRY CHRISTMAS", subtitle: "", message: "" },
        hi: { title: "MERRY CHRISTMAS", subtitle: "", message: "" },
        te: { title: "MERRY CHRISTMAS", subtitle: "", message: "" },
        ml: { title: "MERRY CHRISTMAS", subtitle: "", message: "" },
        kn: { title: "MERRY CHRISTMAS", subtitle: "", message: "" }
      }
    },
    {
      id: "fantasy-neon-newyear",
      name: "🎆 3D Neon Spiral 2027",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFantasy3D: true, hasBaked3DTitle: true,
      videoDuration: 7,
      cat: "fantasy3d", extraCats: ["newyear"], defSec: "festival", defOcc: "newyear", defPhoto: "family",
      bgImg: "assets/templates/fantasy/fantasy-neon-newyear.jpg",
      forOcc: ["newyear", "bday", "bdayparty", "anniv", "diwali", "pongal", "wedding"],
      bg1: "#000000", bg2: "#020512", card1: "#04081c", card2: "#000000",
      gold1: "#eaffff", gold2: "#ffd84d", gold3: "#0284c7",
      text: "#f0fdff", sub: "#bae6fd", accent: "#00e5ff",
      words: {
        en: { title: "HAPPY NEW YEAR 2027", subtitle: "", message: "" },
        ta: { title: "HAPPY NEW YEAR 2027", subtitle: "", message: "" },
        hi: { title: "HAPPY NEW YEAR 2027", subtitle: "", message: "" },
        te: { title: "HAPPY NEW YEAR 2027", subtitle: "", message: "" },
        ml: { title: "HAPPY NEW YEAR 2027", subtitle: "", message: "" },
        kn: { title: "HAPPY NEW YEAR 2027", subtitle: "", message: "" }
      }
    },
    {
      id: "fantasy-magical-portal",
      name: "Magical Portal",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFantasy3D: true, hasBaked3DTitle: true,
      cat: "fantasy3d", defSec: "birthday", defOcc: "bday", defPhoto: "child",
      bgImg: "assets/templates/fantasy/fantasy-magical-portal.jpg",
      forOcc: ["bday", "bdayparty", "wedding", "anniv", "diwali", "pongal", "newyear"],
      bg1: "#14082e", bg2: "#060211", card1: "#1c0b3d", card2: "#080316",
      gold1: "#fff2b6", gold2: "#f5be48", gold3: "#8f590e",
      text: "#fff9eb", sub: "#e5d0ff", accent: "#c084fc",
      words: {
        en: { title: "Happy Birthday", subtitle: "", message: "" },
        ta: { title: "இனிய பிறந்தநாள்", subtitle: "", message: "" },
        hi: { title: "जन्मदिन मुबारक", subtitle: "", message: "" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "ജന്മദിനാശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "fantasy-floating-universe",
      name: "Floating Universe",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFantasy3D: true, hasBaked3DTitle: true,
      cat: "fantasy3d", defSec: "birthday", defOcc: "bday", defPhoto: "child",
      bgImg: "assets/templates/fantasy/fantasy-floating-universe.jpg",
      forOcc: ["bday", "bdayparty", "anniv", "newyear", "naming"],
      bg1: "#091032", bg2: "#04081a", card1: "#111a4a", card2: "#050b22",
      gold1: "#e6fff8", gold2: "#5ce6d0", gold3: "#1c7a72",
      text: "#f2fffe", sub: "#a7f3e8", accent: "#4df7e6",
      words: {
        en: { title: "Happy Birthday", subtitle: "", message: "" },
        ta: { title: "இனிய பிறந்தநாள்", subtitle: "", message: "" },
        hi: { title: "जन्मदिन मुबारक", subtitle: "", message: "" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "ജന്മദിനാശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "fantasy-crystal-lotus",
      name: "Crystal Lotus",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFantasy3D: true, hasBaked3DTitle: true,
      cat: "fantasy3d", defSec: "birthday", defOcc: "bday", defPhoto: "couple",
      bgImg: "assets/templates/fantasy/fantasy-crystal-lotus.jpg",
      forOcc: ["bday", "wedding", "anniv", "diwali", "pongal", "housewarming"],
      bg1: "#1a0c38", bg2: "#090414", card1: "#26124d", card2: "#0c051c",
      gold1: "#fff2be", gold2: "#f5c24f", gold3: "#9b6414",
      text: "#fff8eb", sub: "#f5d7ff", accent: "#f472b6",
      words: {
        en: { title: "Warmest Wishes", subtitle: "", message: "" },
        ta: { title: "இனிய நல்வாழ்த்துகள்", subtitle: "", message: "" },
        hi: { title: "हार्दिक शुभकामनाएँ", subtitle: "", message: "" },
        te: { title: "హృదయపూర్వక శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "ഹൃദയം നിറഞ്ഞ ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಹೃತ್ಪೂರ್ವಕ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "fantasy-crystal-universe",
      name: "Crystal Universe",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFantasy3D: true, hasBaked3DTitle: true,
      cat: "fantasy3d", defSec: "birthday", defOcc: "bday", defPhoto: "couple",
      bgImg: "assets/templates/fantasy/fantasy-crystal-universe.jpg",
      forOcc: ["bday", "wedding", "anniv", "diwali", "newyear", "housewarming"],
      bg1: "#070c26", bg2: "#02040e", card1: "#0c143d", card2: "#040718",
      gold1: "#fff6cc", gold2: "#f5c452", gold3: "#8e5c12",
      text: "#f4fbff", sub: "#bae6fd", accent: "#38bdf8",
      words: {
        en: { title: "Magical Celebration", subtitle: "", message: "" },
        ta: { title: "மாய கொண்டாட்ட வாழ்த்து", subtitle: "", message: "" },
        hi: { title: "जादुई उत्सव की शुभकामनाएँ", subtitle: "", message: "" },
        te: { title: "మ్యాజికల్ సెలబ్రేషన్ శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "മാജിക്കൽ സെലിബ്രേഷൻ ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಮ್ಯಾಜಿಕಲ್ ಸೆಲೆಬ್ರೇಷನ್ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    }
  ];
  FANTASY_3D_MODELS.forEach(function (fm) { TEMPLATES.push(fm); });

  /* ===== 2 Ultra-Premium 1-Tap Instant 3D Birthday Templates (Top of Birthday!) ===== */
  var NEW_MAGIC_TEMPLATES = [
    {
      id: "magic-bday-sculptural",
      name: "🎂 3D சிற்ப ஆடம்பர பிறந்தநாள்",
      paid: false, is3d: true, isMagic: true, magicStyle: "sculptural", l3d: "gold-3d",
      bgImg: "assets/templates/bday-3d-sculptural.jpg",
      forOcc: ["bday", "bdayparty"],
      bg1: "#18171c", bg2: "#0a0a0d", card1: "#1f1d24", card2: "#0b0a0e",
      gold1: "#fff2b6", gold2: "#e8b648", gold3: "#946110",
      text: "#fff9eb", sub: "#f6dfaa", accent: "#ff7266",
      words: {
        en: { title: "Happy Birthday", subtitle: "Wishing You Golden Joy", message: "May your birthday shine with joy, love, laughter, and unforgettable golden moments!" },
        ta: { title: "இனிய பிறந்தநாள்", subtitle: "தங்க வாழ்த்துகள்", message: "அன்பும் மகிழ்ச்சியும் ஆரோக்கியமும் நிறைந்த இனிய பிறந்தநாள் நல்வாழ்த்துகள்!" },
        hi: { title: "जन्मदिन मुबारक", subtitle: "सुनहरी शुभकामनाएं", message: "आपका जन्मदिन खुशियों, प्रेम और सुनहरे पलों से जगमगाता रहे!" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "బంగారు శుభాకాంక్షలు", message: "మీ పుట్టినరోజు ఆనందం, ప్రేమ మరియు మధుర జ్ఞాపకాలతో ప్రకాశించాలి!" },
        ml: { title: "ജന്മദിനാശംസകൾ", subtitle: "സുവർണ്ണ ആശംസകൾ", message: "സന്തോഷവും സ്നേഹവും നിറഞ്ഞ മനോഹരമായ ജന്മദിനം ആശംസിക്കുന്നു!" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "ಸುವರ್ಣ ಶುಭಾಶಯಗಳು", message: "ನಿಮ್ಮ ಹುಟ್ಟುಹಬ್ಬ ಸಂತೋಷ, ಪ್ರೀತಿ ಮತ್ತು ಸುಂದರ ಕ್ಷಣಗಳಿಂದ ಬೆಳಗಲಿ!" }
      }
    },
    {
      id: "magic-bday-holographic",
      name: "✨ 3D ஹாலோகிராபிக் குரோம் பிறந்தநாள்",
      paid: false, is3d: true, isMagic: true, magicStyle: "holographic", l3d: "diamond-3d",
      bgImg: "assets/templates/bday-3d-holographic.jpg",
      forOcc: ["bday", "bdayparty"],
      bg1: "#18144a", bg2: "#07061e", card1: "#1f195d", card2: "#080622",
      gold1: "#ffffff", gold2: "#ff9ce8", gold3: "#7ce9ff",
      text: "#ffffff", sub: "#f5cfff", accent: "#ff79df",
      words: {
        en: { title: "Happy Birthday!", subtitle: "Shine Bright Today", message: "Wishing you a dazzling celebration filled with magic, sparkle, and endless happiness!" },
        ta: { title: "இனிய பிறந்தநாள்!", subtitle: "ஒளிரும் கொண்டாட்டம்", message: "மாயாஜால மகிழ்ச்சியும் ஒளிரும் வெற்றியும் நிறைந்த இனிய பிறந்தநாள் நல்வாழ்த்துகள்!" },
        hi: { title: "जन्मदिन मुबारक!", subtitle: "चमकता जश्न", message: "जादुई खुशियों, चमक और अनंत आनंद से भरा शानदार जन्मदिन मुबारक हो!" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు!", subtitle: "మెరిసే వేడుక", message: "మాయాజాల ఆనందం మరియు మెరిసే క్షణాలతో నిండిన పుట్టినరోజు శుభాకాంక్షలు!" },
        ml: { title: "ജന്മദിനാശംസകൾ!", subtitle: "തിളങ്ങുന്ന ആഘോഷം", message: "മാന്ത്രിക സന്തോഷവും തിളക്കവും നിറഞ്ഞ മനോഹരമായ ജന്മദിനം ആശംസിക്കുന്നു!" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು!", subtitle: "ಹೊಳೆಯುವ ಸಂಭ್ರಮ", message: "ಮಾಂತ್ರಿಕ ಸಂತೋಷ ಮತ್ತು ಹೊಳಪಿನಿಂದ ತುಂಬಿದ ಅದ್ಭುತ ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು!" }
      }
    }
  ];

  /* ===== 10 Brand-New 100% Original Photorealistic 3D Studio Art Templates (12 Total Real-Art 3D Templates) ===== */
  NEW_MAGIC_TEMPLATES.forEach(function (mt) {
    mt.isArt3D = true;
    mt.cat = "birthday";
    mt.defSec = "birthday";
    mt.defOcc = "bday";
    mt.defPhoto = "child";
  });
  var NEW_ART3D_TEMPLATES = [
    {
      id: "art-bday-goldcake",
      name: "🎂 தங்க பலூன் & 3D கேக் பிறந்தநாள்",
      paid: false, is3d: true, isMagic: true, isArt3D: true, l3d: "gold-3d",
      cat: "birthday", defSec: "birthday", defOcc: "bday", defPhoto: "child",
      bgImg: "assets/templates/art-bday-goldcake.jpg",
      photoZone: { cx: 0.50, cy: 0.255, w: 0.50, h: 0.32, glow: "rgba(255, 206, 112, 0.34)" },
      titleY: 0.425,
      forOcc: ["bday", "bdayparty"],
      bg1: "#181512", bg2: "#080706", card1: "#1c1915", card2: "#090807",
      gold1: "#fff2b6", gold2: "#e8b648", gold3: "#946110",
      text: "#fff9eb", sub: "#f6dfaa", accent: "#f2c45a",
      words: {
        en: { title: "Happy Birthday", subtitle: "Cheers to a Golden Year", message: "Wishing you a royal birthday filled with sweet moments, joy, and golden memories!" },
        ta: { title: "இனிய பிறந்தநாள்", subtitle: "தங்கக் கொண்டாட்டம்", message: "இனிப்பும் மகிழ்ச்சியும் அன்பும் நிறைந்த அரச பிறந்தநாள் நல்வாழ்த்துகள்!" },
        hi: { title: "जन्मदिन मुबारक", subtitle: "सुनहरा जश्न", message: "खुशियों, मिठास और सुनहरी यादों से भरा शानदार जन्मदिन मुबारक हो!" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "బంగారు వేడుక", message: "ఆనందం, ప్రేమ మరియు మధుర జ్ఞాపకాలతో నిండిన పుట్టినరోజు శుభాకాంక్షలు!" },
        ml: { title: "ജന്മദിനാശംസകൾ", subtitle: "സുവർണ്ണ ആഘോഷം", message: "മധുരവും സന്തോഷവും നിറഞ്ഞ സുവർണ്ണ ജന്മദിനം ആശംസിക്കുന്നു!" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "ಸುವರ್ಣ ಸಂಭ್ರಮ", message: "ಸಿಹಿ ಕ್ಷಣಗಳು ಮತ್ತು ಸಂತೋಷದಿಂದ ತುಂಬಿದ ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು!" }
      }
    },
    {
      id: "art-wedding-blackgold",
      name: "🖤 கருப்பு & தங்க அரச திருமணம்",
      paid: false, is3d: true, isMagic: true, isArt3D: true, l3d: "gold-3d",
      cat: "wedding", defSec: "invite", defOcc: "wedding", defPhoto: "couple",
      bgImg: "assets/templates/art-wedding-blackgold.jpg",
      photoZone: { cx: 0.50, cy: 0.275, w: 0.54, h: 0.37, glow: "rgba(255, 206, 112, 0.34)" },
      titleY: 0.49,
      forOcc: ["wedding", "engagement"],
      bg1: "#141210", bg2: "#060606", card1: "#181512", card2: "#070707",
      gold1: "#fff2b6", gold2: "#e8b648", gold3: "#946110",
      text: "#fff8e8", sub: "#f5d996", accent: "#e8b648",
      words: {
        en: { title: "Wedding Invitation", subtitle: "Two Souls · One Journey", message: "With joy and blessings, we warmly invite you to grace our wedding celebration!" },
        ta: { title: "திருமண அழைப்பிதழ்", subtitle: "இரு உள்ளம் இணையும் நன்னாள்", message: "அன்பும் ஆசியும் நிறைந்த எங்கள் திருமண விழாவிற்குத் தங்கள் குடும்பத்துடன் வருக!" },
        hi: { title: "विवाह निमंत्रण", subtitle: "शुभ विवाह", message: "स्नेह और आशीर्वाद के साथ हमारे शुभ विवाह समारोह में सादर आमंत्रित हैं!" },
        te: { title: "వివాహ ఆహ్వానం", subtitle: "శుభ వివాహం", message: "ప్రేమ మరియు ఆశీర్వాదాలతో మా వివాహ వేడుకకు కుటుంబ సమేతంగా విచ్చేయండి!" },
        ml: { title: "വിവാഹ ക്ഷണക്കത്ത്", subtitle: "ശുഭ വിവാഹം", message: "സ്നേഹത്തോടും ആശീർവാദങ്ങളോടും ഞങ്ങളുടെ വിവാഹ ചടങ്ങിലേക്ക് സ്വാഗതം!" },
        kn: { title: "ವಿವಾಹ ಆಮಂತ್ರಣ", subtitle: "ಶುಭ ವಿವಾಹ", message: "ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ ನಮ್ಮ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ಆದರದ ಸ್ವಾಗತ!" }
      }
    },
    {
      id: "art-wedding-palace",
      name: "🌸 தந்தம் & ரோஸ்-கோல்ட் அரண்மனை திருமணம்",
      paid: false, is3d: true, isMagic: true, isArt3D: true, artLight: true, l3d: "rose-3d",
      cat: "wedding", defSec: "invite", defOcc: "wedding", defPhoto: "couple",
      bgImg: "assets/templates/art-wedding-palace.jpg",
      photoZone: { cx: 0.50, cy: 0.30, w: 0.48, h: 0.34, glow: "rgba(232, 168, 178, 0.25)" },
      titleY: 0.50,
      forOcc: ["wedding", "engagement"],
      bg1: "#f9efe7", bg2: "#efe0d5", card1: "#fbf3ec", card2: "#eedcd0",
      gold1: "#8f4a28", gold2: "#b96e40", gold3: "#5c2a14",
      text: "#3a1b14", sub: "#6e3b2c", accent: "#c96f7b",
      words: {
        en: { title: "Royal Wedding", subtitle: "Together Forever", message: "Requesting the honour of your presence as we celebrate love, family, and forever!" },
        ta: { title: "அரண்மனைத் திருமணம்", subtitle: "என்றென்றும் இணையும் அன்பு", message: "மங்கள இசையும் மலர் மணமும் சூழ நடைபெறும் எங்கள் திருமண விழாவிற்கு அன்புடன் அழைக்கிறோம்!" },
        hi: { title: "शाही विवाह", subtitle: "जन्मों का बंधन", message: "प्रेम और मंगलमय आशीर्वाद के इस पावन उत्सव में आपकी गरिमामयी उपस्थिति प्रार्थनीय है!" },
        te: { title: "రాయల్ వివాహం", subtitle: "శాశ్వత బంధం", message: "ప్రేమ మరియు ఆనందాల ఈ శుభ వివాహ వేడుకకు మీ రాకను కోరుకుంటున్నాము!" },
        ml: { title: "റോയൽ വിവാഹം", subtitle: "എന്നെന്നും ഒന്നായി", message: "സ്നേഹത്തിന്റെയും അനുഗ്രഹങ്ങളുടെയും ഈ സുദിനത്തിൽ ഏവരെയും ഹൃദയപൂർവ്വം ക്ഷണിക്കുന്നു!" },
        kn: { title: "ರಾಯಲ್ ವಿವಾಹ", subtitle: "ಶಾಶ್ವತ ಬಂಧನ", message: "ಪ್ರೀತಿ ಮತ್ತು ಸಂತೋಷದ ಈ ಶುಭ ವಿವಾಹ ಸಮಾರಂಭಕ್ಕೆ ತಮ್ಮ ಉಪಸ್ಥಿತಿಯನ್ನು ಕೋರುತ್ತೇವೆ!" }
      }
    },
    {
      id: "art-anniv-diamond",
      name: "💎 வைர ஒளி திருமண நாள்",
      paid: false, is3d: true, isMagic: true, isArt3D: true, l3d: "diamond-3d",
      cat: "anniversary", defSec: "anniversary", defOcc: "anniv", defPhoto: "couple",
      bgImg: "assets/templates/art-anniv-diamond.jpg",
      photoZone: { cx: 0.50, cy: 0.33, w: 0.42, h: 0.30, glow: "rgba(220, 238, 255, 0.36)" },
      titleY: 0.565,
      forOcc: ["anniv"],
      bg1: "#0c1428", bg2: "#040812", card1: "#101b36", card2: "#050915",
      gold1: "#ffffff", gold2: "#cde8ff", gold3: "#7ea8d8",
      text: "#ffffff", sub: "#d7ebff", accent: "#a8d8ff",
      words: {
        en: { title: "Happy Anniversary", subtitle: "Sparkling Forever", message: "Celebrating another sparkling year of love, laughter, and cherished togetherness!" },
        ta: { title: "இனிய திருமண நாள்", subtitle: "வைரமாய் ஒளிரும் அன்பு", message: "அன்பும் புரிதலும் மகிழ்ச்சியும் என்றும் வைரம் போல் ஒளிரும் இனிய திருமண நாள் வாழ்த்துகள்!" },
        hi: { title: "शादी की सालगिरह", subtitle: "चमकता साथ", message: "प्रेम, विश्वास और खुशियों से भरे इस सुंदर सफर की हार्दिक शुभकामनाएं!" },
        te: { title: "వివాహ వార్షికోత్సవం", subtitle: "మెరిసే బంధం", message: "ప్రేమ, నవ్వులు మరియు మధుర జ్ఞాపకాలతో నిండిన వివాహ వార్షికోత్సవ శుభాకాంక్షలు!" },
        ml: { title: "വിവാഹ വാർഷികം", subtitle: "തിളങ്ങുന്ന സ്നേഹം", message: "സ്നേഹവും സന്തോഷവും നിറഞ്ഞ മനോഹരമായ വിവാഹ വാർഷിക ആശംസകൾ!" },
        kn: { title: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವ", subtitle: "ಹೊಳೆಯುವ ಪ್ರೀತಿ", message: "ಪ್ರೀತಿ, ನಗು ಮತ್ತು ಸುಂದರ ಕ್ಷಣಗಳಿಂದ ತುಂಬಿದ ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು!" }
      }
    },
    {
      id: "art-anniv-roses",
      name: "🌹 வெல்வெட் ரோஜா & மெழுகுவர்த்தி திருமண நாள்",
      paid: false, is3d: true, isMagic: true, isArt3D: true, l3d: "rose-3d",
      cat: "anniversary", defSec: "anniversary", defOcc: "anniv", defPhoto: "couple",
      bgImg: "assets/templates/art-anniv-roses.jpg",
      photoZone: { cx: 0.50, cy: 0.285, w: 0.50, h: 0.35, glow: "rgba(255, 190, 140, 0.32)" },
      titleY: 0.495,
      forOcc: ["anniv"],
      bg1: "#3a0914", bg2: "#160307", card1: "#450b18", card2: "#1a0409",
      gold1: "#ffe8dc", gold2: "#f3a79c", gold3: "#9e4842",
      text: "#fff2ee", sub: "#ffd2c6", accent: "#ff7e88",
      words: {
        en: { title: "Happy Anniversary", subtitle: "Forever My Love", message: "Every moment with you is a timeless love story — happy anniversary!" },
        ta: { title: "இனிய திருமண நாள்", subtitle: "என்றும் என் அன்பு", message: "ரோஜா மலர் போல் மணக்கும் அன்பும் இனிமையும் நிறைந்த இனிய திருமண நாள் வாழ்த்துகள்!" },
        hi: { title: "शादी की सालगिरह", subtitle: "अटूट प्रेम", message: "आप दोनों का प्यार हर साल और गहरा और खूबसूरत होता जाए — सालगिरह मुबारक!" },
        te: { title: "వివాహ వార్షికోత్సవం", subtitle: "అనంతమైన ప్రేమ", message: "మీ ప్రేమ బంధం ఎప్పటికీ గులాబీలా వికసిస్తూ ఉండాలని శుభాకాంక్షలు!" },
        ml: { title: "വിവാഹ വാർഷികം", subtitle: "എന്നും സ്നേഹത്തോടെ", message: "നിങ്ങളുടെ പ്രണയയാത്ര എന്നും മധുരമായി തുടരട്ടെ — വിവാഹ വാർഷിക ആശംസകൾ!" },
        kn: { title: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವ", subtitle: "ಶಾಶ್ವತ ಪ್ರೀತಿ", message: "ನಿಮ್ಮ ಪ್ರೀತಿಯ ಪಯಣ ಸದಾ ಸುಂದರವಾಗಿರಲಿ — ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು!" }
      }
    },
    {
      id: "art-diwali-mandala",
      name: "🪔 கருப்பு & தங்க மண்டல தீபாவளி",
      paid: false, is3d: true, isMagic: true, isArt3D: true, l3d: "gold-3d",
      cat: "diwali", defSec: "festival", defOcc: "diwali", defPhoto: "family",
      bgImg: "assets/templates/art-diwali-mandala.jpg",
      photoZone: { cx: 0.50, cy: 0.285, w: 0.48, h: 0.34, glow: "rgba(255, 206, 98, 0.38)" },
      titleY: 0.495,
      forOcc: ["diwali"],
      bg1: "#16120c", bg2: "#070504", card1: "#1d170e", card2: "#080604",
      gold1: "#fff2b6", gold2: "#f0b942", gold3: "#99630c",
      text: "#fff9e8", sub: "#f8dc96", accent: "#ffae38",
      words: {
        en: { title: "Happy Diwali", subtitle: "Festival of Lights", message: "May the golden glow of diyas illuminate your home with peace, prosperity, and joy!" },
        ta: { title: "இனிய தீபாவளி", subtitle: "ஒளிமயமான திருநாள்", message: "தீப ஒளி போல் உங்கள் வாழ்வில் மகிழ்ச்சியும் செல்வமும் அமைதியும் பெருக இனிய தீபாவளி வாழ்த்துகள்!" },
        hi: { title: "शुभ दीपावली", subtitle: "रोशनी का त्योहार", message: "दीपों की सुनहरी रोशनी आपके जीवन में सुख, समृद्धि और अपार खुशियाँ लेकर आए!" },
        te: { title: "దీపావళి శుభాకాంక్షలు", subtitle: "వెలుగుల పండుగ", message: "దీపాల వెలుగు మీ ఇంట ఆనందం, ఆరోగ్యం మరియు ఐశ్వర్యాన్ని నింపాలని కోరుకుంటున్నాము!" },
        ml: { title: "ദീപാവലി ആശംസകൾ", subtitle: "വെളിച്ചത്തിന്റെ ഉത്സവം", message: "ദീപങ്ങളുടെ പ്രകാശം നിങ്ങളുടെ ജീവിതത്തിൽ സന്തോഷവും സമൃദ്ധിയും നിറയ്ക്കട്ടെ!" },
        kn: { title: "ದೀಪಾವಳಿ ಶುಭಾಶಯಗಳು", subtitle: "ಬೆಳಕಿನ ಹಬ್ಬ", message: "ದೀಪಗಳ ಬೆಳಕು ನಿಮ್ಮ ಬಾಳಲ್ಲಿ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿಯನ್ನು ತರಲಿ!" }
      }
    },
    {
      id: "art-pongal-harvest",
      name: "🌾 பிரமாண்ட 3D தங்கப் பொங்கல்",
      paid: false, is3d: true, isMagic: true, isArt3D: true, artLight: true, l3d: "brass-3d",
      cat: "pongal", defSec: "festival", defOcc: "pongal", defPhoto: "family",
      bgImg: "assets/templates/art-pongal-harvest.jpg",
      photoZone: { cx: 0.50, cy: 0.285, w: 0.46, h: 0.32, glow: "rgba(255, 226, 130, 0.30)" },
      titleY: 0.465,
      forOcc: ["pongal"],
      bg1: "#f7d589", bg2: "#d89c3a", card1: "#fae1a2", card2: "#cc8f2e",
      gold1: "#7d2c0b", gold2: "#b55214", gold3: "#4a1704",
      text: "#3b1506", sub: "#61250c", accent: "#c94c14",
      words: {
        en: { title: "Happy Pongal", subtitle: "Harvest of Joy", message: "May the warmth of the harvest bring overflowing abundance, health, and happiness!" },
        ta: { title: "இனிய பொங்கல்", subtitle: "தை பிறந்தால் வழி பிறக்கும்", message: "பொங்கலோ பொங்கல்! உங்கள் இல்லத்தில் மகிழ்ச்சியும் வளமும் பொங்கிப் பெருக இனிய பொங்கல் நல்வாழ்த்துகள்!" },
        hi: { title: "शुभ पोंगल", subtitle: "समृद्धि का उत्सव", message: "पोंगल का यह पावन पर्व आपके घर में सुख, समृद्धि और खुशहाली लेकर आए!" },
        te: { title: "సంక్రాంతి శుభాకాంక్షలు", subtitle: "సిరిసంపదల పండుగ", message: "మీ ఇంట ఆనందం, ఆరోగ్యం మరియు సంపదలు పొంగిపొర్లాలని కోరుకుంటున్నాము!" },
        ml: { title: "പൊങ്കൽ ആശംസകൾ", subtitle: "സമൃദ്ധിയുടെ ഉത്സവം", message: "സന്തോഷവും ഐശ്വര്യവും നിറഞ്ഞ മനോഹരമായ പൊങ്കൽ ആശംസകൾ!" },
        kn: { title: "ಪೊಂಗಲ್ ಶುಭಾಶಯಗಳು", subtitle: "ಸಮೃದ್ಧಿಯ ಹಬ್ಬ", message: "ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿ ಸದಾ ತುಂಬಿರಲಿ!" }
      }
    },
    {
      id: "art-naming-dreamy",
      name: "☁️ கனவு 3D மேகங்கள் பெயர் சூட்டு",
      paid: false, is3d: true, isMagic: true, isArt3D: true, artLight: true, l3d: "rose-3d",
      cat: "naming", defSec: "invite", defOcc: "naming", defPhoto: "child",
      bgImg: "assets/templates/art-naming-dreamy.jpg",
      photoZone: { cx: 0.50, cy: 0.295, w: 0.48, h: 0.34, glow: "rgba(255, 215, 150, 0.24)" },
      titleY: 0.50,
      forOcc: ["naming"],
      bg1: "#fdf6ee", bg2: "#e8eff8", card1: "#fff9f2", card2: "#e5eef8",
      gold1: "#8d4d2c", gold2: "#c27a4b", gold3: "#5e2f18",
      text: "#3a221c", sub: "#6b473d", accent: "#d47c8e",
      words: {
        en: { title: "Naming Ceremony", subtitle: "Welcome Little Star", message: "Join us with love and blessings as we name and celebrate our precious little miracle!" },
        ta: { title: "பெயர் சூட்டு விழா", subtitle: "செல்லக் குழந்தைக்கு ஆசி", message: "எங்கள் அன்புச் செல்லக் குழந்தையின் பெயர் சூட்டு விழாவிற்குத் தங்கள் குடும்பத்துடன் வருக!" },
        hi: { title: "नामकरण समारोह", subtitle: "नन्हे सितारे का स्वागत", message: "हमारे नन्हे राजकुमार/राजकुमारी के नामकरण समारोह में स्नेह और आशीर्वाद देने पधारें!" },
        te: { title: "నామకరణ మహోత్సవం", subtitle: "చిన్ని తారకు ఆశీస్సులు", message: "మా చిన్ని పాపాయి నామకరణ వేడుకకు విచ్చేసి ఆశీర్వదించాలని కోరుకుంటున్నాము!" },
        ml: { title: "പേരിടൽ ചടങ്ങ്", subtitle: "കുഞ്ഞുമോന് അനുഗ്രഹം", message: "ഞങ്ങളുടെ കുഞ്ഞിന്റെ പേരിടൽ ചടങ്ങിലേക്ക് ഏവരെയും സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു!" },
        kn: { title: "ನಾಮಕರಣ ಸಮಾರಂಭ", subtitle: "ಪುಟ್ಟ ತಾರೆಗೆ ಆಶೀರ್ವಾದ", message: "ನಮ್ಮ ಮುದ್ದು ಮಗುವಿನ ನಾಮಕರಣ ಸಮಾರಂಭಕ್ಕೆ ಬಂದು ಆಶೀರ್ವದಿಸಿ!" }
      }
    },
    {
      id: "art-housewarming-lamp",
      name: "🪔 3D குத்துவிளக்கு & மாவிலை வீடு புகுவிழா",
      paid: false, is3d: true, isMagic: true, isArt3D: true, l3d: "gold-3d",
      cat: "housewarming", defSec: "invite", defOcc: "housewarming", defPhoto: "family",
      bgImg: "assets/templates/art-housewarming-lamp.jpg",
      photoZone: { cx: 0.50, cy: 0.295, w: 0.48, h: 0.33, glow: "rgba(255, 210, 118, 0.34)" },
      titleY: 0.485,
      forOcc: ["housewarming"],
      bg1: "#5e330d", bg2: "#261103", card1: "#6b3b10", card2: "#2c1404",
      gold1: "#fff4c2", gold2: "#f3be4e", gold3: "#9e6610",
      text: "#fff9ec", sub: "#f9e0a6", accent: "#ffad3b",
      words: {
        en: { title: "Housewarming", subtitle: "New Home · New Blessings", message: "We warmly invite you to bless our new home with your presence and good wishes!" },
        ta: { title: "வீடு புகுவிழா", subtitle: "புதுமனைப் புகுவிழா அழைப்பு", message: "மங்கள ஒளியும் மகிழ்ச்சியும் சூழ நடைபெறும் எங்கள் புதுமனைப் புகுவிழாவிற்கு அன்புடன் வருக!" },
        hi: { title: "गृह प्रवेश", subtitle: "नए घर की शुभ शुरुआत", message: "हमारे नए घर के पावन गृह प्रवेश समारोह में पधारकर अपना स्नेह और आशीर्वाद दें!" },
        te: { title: "గృహప్రవేశం", subtitle: "కొత్త ఇంటి శుభారంభం", message: "మా నూతన గృహప్రవేశ వేడుకకు విచ్చేసి మీ ఆశీస్సులు అందించాలని కోరుకుంటున్నాము!" },
        ml: { title: "ഗൃഹപ്രവേശം", subtitle: "പുതിയ വീടിന്റെ സന്തോഷം", message: "ഞങ്ങളുടെ പുതിയ വീടിന്റെ ഗൃഹപ്രവേശ ചടങ്ങിലേക്ക് സ്നേഹപൂർവ്വം സ്വാഗതം!" },
        kn: { title: "ಗೃಹಪ್ರವೇಶ", subtitle: "ಹೊಸ ಮನೆಯ ಶುಭಾರಂಭ", message: "ನಮ್ಮ ನೂತನ ಗೃಹಪ್ರವೇಶ ಸಮಾರಂಭಕ್ಕೆ ಬಂದು ಆಶೀರ್ವದಿಸಬೇಕಾಗಿ ವಿನಂತಿ!" }
      }
    },
    {
      id: "art-newyear-2027",
      name: "🎆 3D தங்க வாணவேடிக்கை புத்தாண்டு 2027",
      paid: false, is3d: true, isMagic: true, isArt3D: true, l3d: "diamond-3d",
      cat: "newyear", defSec: "festival", defOcc: "newyear", defPhoto: "family",
      bgImg: "assets/templates/art-newyear-2027.jpg",
      photoZone: { cx: 0.50, cy: 0.285, w: 0.52, h: 0.35, glow: "rgba(130, 232, 255, 0.34)" },
      titleY: 0.50,
      forOcc: ["newyear"],
      bg1: "#141042", bg2: "#06051c", card1: "#191552", card2: "#080624",
      gold1: "#ffffff", gold2: "#ffe08c", gold3: "#5ee2ff",
      text: "#ffffff", sub: "#d8f2ff", accent: "#4de2ff",
      words: {
        en: { title: "Happy New Year 2027", subtitle: "Cheers to New Beginnings", message: "Wishing you a dazzling 2027 filled with success, good health, and magical moments!" },
        ta: { title: "இனிய புத்தாண்டு 2027", subtitle: "புதிய தொடக்கம் · புதிய வெற்றி", message: "வெற்றியும் ஆரோக்கியமும் மகிழ்ச்சியும் நிறைந்த இனிய 2027 புத்தாண்டு நல்வாழ்த்துகள்!" },
        hi: { title: "नव वर्ष 2027 मुबारक", subtitle: "नई शुरुआत · नई ऊंचाइयाँ", message: "नया साल 2027 आपके जीवन में सफलता, स्वास्थ्य और ढेर सारी खुशियाँ लेकर आए!" },
        te: { title: "నూతన సంవత్సరం 2027", subtitle: "కొత్త ఆశలు · కొత్త విజయాలు", message: "2027 నూతన సంవత్సరం మీకు విజయం, ఆరోగ్యం మరియు ఆనందాన్ని అందించాలని శుభాకాంక్షలు!" },
        ml: { title: "പുതുവത്സരാശംസകൾ 2027", subtitle: "പുതിയ പ്രതീക്ഷകൾ", message: "വിജയവും സന്തോഷവും നിറഞ്ഞ മനോഹരമായ 2027 പുതുവത്സരം ആശംസിക്കുന്നു!" },
        kn: { title: "ಹೊಸ ವರ್ಷ 2027 ಶುಭಾಶಯ", subtitle: "ಹೊಸ ಆರಂಭ · ಹೊಸ ಯಶಸ್ಸು", message: "2027 ಹೊಸ ವರ್ಷ ನಿಮಗೆ ಯಶಸ್ಸು, ಆರೋಗ್ಯ ಮತ್ತು ಸಂತೋಷವನ್ನು ತರಲಿ!" }
      }
    }
  ];
  NEW_ART3D_TEMPLATES.forEach(function (at) { NEW_MAGIC_TEMPLATES.push(at); });

  NEW_MAGIC_TEMPLATES.forEach(function (mt) { TEMPLATES.push(mt); });


  /* ===== NEW Festive Specials: animated Christmas & New Year 2027 templates (procedural canvas, Dec 2026) ===== */
  var FESTIVE_SPECIAL_TEMPLATES = [
    {
      id: "xmas-special-snowfall-golden-tree", name: "🎄 Magical Snowfall & Golden Tree 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "xmas-tree",bgImg: "assets/templates/xmas-real-golden-tree.webp",  specialBadge: "✨ NEW · Christmas Special",
      cat: "christmas", extraCats: [], defSec: "festival", defOcc: "christmas", defPhoto: "family",
      forOcc: ["christmas"],
      bg1: "#0b2e24", bg2: "#12030a", card1: "#3a0a16", card2: "#061a14", ink: "#fff6e3", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ffffff",
      words: { en: { title: "Merry Christmas", subtitle: "", message: "" } }
    },
    {
      id: "xmas-special-santa-night-glow", name: "🎅 Santa Night Glow & Crimson Gold",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "xmas-santa",bgImg: "assets/templates/xmas-real-crimson-gold.webp",  specialBadge: "✨ NEW · Christmas Special",
      cat: "christmas", extraCats: [], defSec: "festival", defOcc: "christmas", defPhoto: "family",
      forOcc: ["christmas"],
      bg1: "#4a0714", bg2: "#0b0106", card1: "#4a0714", card2: "#1a0208", ink: "#fff6e3", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ffffff",
      words: { en: { title: "Merry Christmas", subtitle: "", message: "" } }
    },
    {
      id: "newyear-special-grand-2027-fireworks", name: "🎆 Grand 2027 Fireworks & Gold Neon",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "ny-fireworks",bgImg: "assets/templates/ny2027-real-fireworks.webp",  specialBadge: "🎆 NEW · 2027 Special",
      cat: "newyear", extraCats: [], defSec: "festival", defOcc: "newyear", defPhoto: "family",
      forOcc: ["newyear"],
      bg1: "#0b0f3d", bg2: "#03041a", card1: "#14103a", card2: "#03041a", ink: "#ffffff", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ffe08a",
      words: { en: { title: "Happy New Year 2027", subtitle: "", message: "" } }
    },
    {
      id: "newyear-special-champagne-gold-2027", name: "🥂 Champagne Gold 2027 Celebration",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "ny-champagne",bgImg: "assets/templates/ny2027-real-champagne.webp",  specialBadge: "🎆 NEW · 2027 Special",
      cat: "newyear", extraCats: [], defSec: "festival", defOcc: "newyear", defPhoto: "family",
      forOcc: ["newyear"],
      bg1: "#1c1408", bg2: "#030202", card1: "#1c1408", card2: "#030202", ink: "#ffffff", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ffe08a",
      words: { en: { title: "Happy New Year 2027", subtitle: "", message: "" } }
    },
    {
      id: "pongal-golden-harvest", name: "🌾 Royal Golden Pongal Harvest 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "pongal-harvest",
      bgImg: "assets/templates/studio-pongal-golden-harvest.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "pongal", extraCats: [], defSec: "festival", defOcc: "pongal", defPhoto: "family",
      forOcc: ["pongal"],
      bg1: "#3b1c06", bg2: "#120702", card1: "#4a2208", card2: "#180902", ink: "#fff6e3", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ffb830",
      words: {
        en: { title: "Happy Pongal", subtitle: "", message: "" },
        ta: { title: "இனிய பொங்கல் நல்வாழ்த்துக்கள்", subtitle: "", message: "" },
        hi: { title: "शुभ पोंगल", subtitle: "", message: "" },
        te: { title: "సంక్రాంతి శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "പൊങ്കൽ ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಪೊಂಗಲ್ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "pongal-temple-lamp", name: "🪔 Temple Lamp & Banana Leaf Pongal 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "pongal-lamp",
      bgImg: "assets/templates/studio-pongal-temple-lamp.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "pongal", extraCats: [], defSec: "festival", defOcc: "pongal", defPhoto: "family",
      forOcc: ["pongal"],
      bg1: "#2a1905", bg2: "#0d0702", card1: "#3a2208", card2: "#120a03", ink: "#fff6e3", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ff9d28",
      words: {
        en: { title: "Happy Pongal", subtitle: "", message: "" },
        ta: { title: "இனிய பொங்கல் நல்வாழ்த்துக்கள்", subtitle: "", message: "" },
        hi: { title: "शुभ पोंगल", subtitle: "", message: "" },
        te: { title: "సంక్రాంతి శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "പൊങ്കൽ ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಪೊಂಗಲ್ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "wedding-royal-mandapam", name: "💍 Royal South Indian Temple Wedding 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "wedding-mandapam",
      bgImg: "assets/templates/studio-wedding-royal-mandapam.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "wedding", extraCats: [], defSec: "invite", defOcc: "wedding", defPhoto: "couple",
      forOcc: ["wedding", "engagement"],
      bg1: "#4a0614", bg2: "#140206", card1: "#580818", card2: "#1a0308", ink: "#fff6e3", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ff9eb5",
      words: {
        en: { title: "Wedding Invitation", subtitle: "", message: "" },
        ta: { title: "திருமண அழைப்பிதழ்", subtitle: "", message: "" },
        hi: { title: "शुभ विवाह निमंत्रण", subtitle: "", message: "" },
        te: { title: "శుభ వివాహ ఆహ్వానం", subtitle: "", message: "" },
        ml: { title: "വിവാഹ ക്ഷണക്കത്ത്", subtitle: "", message: "" },
        kn: { title: "ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ", subtitle: "", message: "" }
      }
    },
    {
      id: "wedding-palace-reception", name: "👑 Grand Palace Velvet & Gold Reception 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "wedding-palace",
      bgImg: "assets/templates/studio-wedding-palace-reception.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "wedding", extraCats: [], defSec: "invite", defOcc: "wedding", defPhoto: "couple",
      forOcc: ["wedding", "engagement"],
      bg1: "#291c0d", bg2: "#0c0703", card1: "#382612", card2: "#120a04", ink: "#fff8eb", gold1: "#ffe49a", gold2: "#c98a1c", petal: "#ffd9e2",
      words: {
        en: { title: "Wedding Reception", subtitle: "", message: "" },
        ta: { title: "திருமண வரவேற்பு அழைப்பிதழ்", subtitle: "", message: "" },
        hi: { title: "विवाह स्वागत समारोह", subtitle: "", message: "" },
        te: { title: "వివాహ విందు ఆహ్వానం", subtitle: "", message: "" },
        ml: { title: "വിവാഹ സൽക്കാരം", subtitle: "", message: "" },
        kn: { title: "ವಿವಾಹ ಆರತಕ್ಷತೆ ಆಮಂತ್ರಣ", subtitle: "", message: "" }
      }
    },
    {
      id: "diwali-golden-diya", name: "🪔 Grand Golden Diya & Rangoli Diwali 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "diwali-diya",
      bgImg: "assets/templates/studio-diwali-golden-diya.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "diwali", extraCats: [], defSec: "festival", defOcc: "diwali", defPhoto: "family",
      forOcc: ["diwali"],
      bg1: "#0c1438", bg2: "#040718", card1: "#141d4a", card2: "#06091e", ink: "#fff6e3", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ffb830",
      words: {
        en: { title: "Happy Diwali", subtitle: "", message: "" },
        ta: { title: "இனிய தீபாவளி நல்வாழ்த்துக்கள்", subtitle: "", message: "" },
        hi: { title: "शुभ दीपावली", subtitle: "", message: "" },
        te: { title: "దీపావళి శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "ദീപാവലി ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ದೀಪಾವಳಿ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "diwali-palace-fireworks", name: "🎆 Royal Palace Fireworks & Lantern Diwali 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "diwali-fireworks",
      bgImg: "assets/templates/studio-diwali-palace-fireworks.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "diwali", extraCats: [], defSec: "festival", defOcc: "diwali", defPhoto: "family",
      forOcc: ["diwali"],
      bg1: "#0f0b36", bg2: "#040314", card1: "#181048", card2: "#06041c", ink: "#ffffff", gold1: "#ffe08a", gold2: "#c98a1c", petal: "#ff90d8",
      words: {
        en: { title: "Happy Diwali", subtitle: "", message: "" },
        ta: { title: "இனிய தீபாவளி நல்வாழ்த்துக்கள்", subtitle: "", message: "" },
        hi: { title: "शुभ दीपावली", subtitle: "", message: "" },
        te: { title: "దీపావళి శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "ദീപാവലി ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ದೀಪಾವಳಿ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "birthday-luxury-gold", name: "🎂 Luxury Gold & Velvet Birthday 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "bday-gold",
      bgImg: "assets/templates/studio-birthday-luxury-gold.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "birthday", extraCats: [], defSec: "birthday", defOcc: "bday", defPhoto: "child",
      forOcc: ["bday", "bdayparty"],
      bg1: "#1a1306", bg2: "#050402", card1: "#241a08", card2: "#080603", ink: "#fff8e8", gold1: "#ffe494", gold2: "#c98a1c", petal: "#ffd970",
      words: {
        en: { title: "Happy Birthday", subtitle: "", message: "" },
        ta: { title: "இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்", subtitle: "", message: "" },
        hi: { title: "जन्मदिन मुबारक", subtitle: "", message: "" },
        te: { title: "పుట్టినరోజు శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "പിറന്നാൾ ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "anniversary-candlelight-roses", name: "🌹 Romantic Candlelight Roses Anniversary 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "anniv-roses",
      bgImg: "assets/templates/studio-anniversary-candlelight-roses.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "anniversary", extraCats: [], defSec: "anniversary", defOcc: "anniv", defPhoto: "couple",
      forOcc: ["anniv"],
      bg1: "#3a0714", bg2: "#120206", card1: "#4a0a1a", card2: "#180309", ink: "#fff5f0", gold1: "#ffe09a", gold2: "#c98a1c", petal: "#ff8fab",
      words: {
        en: { title: "Happy Anniversary", subtitle: "", message: "" },
        ta: { title: "இனிய திருமண நாள் நல்வாழ்த்துக்கள்", subtitle: "", message: "" },
        hi: { title: "शादी की सालगिरह मुबारक", subtitle: "", message: "" },
        te: { title: "పెళ్లిరోజు శుభాకాంక్షలు", subtitle: "", message: "" },
        ml: { title: "വിവാഹ വാർഷിക ആശംസകൾ", subtitle: "", message: "" },
        kn: { title: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು", subtitle: "", message: "" }
      }
    },
    {
      id: "housewarming-royal-lamp", name: "🏡 Royal Brass Lamp & Mango Leaf Housewarming 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "housewarming-lamp",
      bgImg: "assets/templates/studio-housewarming-royal-lamp.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "housewarming", extraCats: [], defSec: "invite", defOcc: "housewarming", defPhoto: "family",
      forOcc: ["housewarming"],
      bg1: "#2e1606", bg2: "#100702", card1: "#3d1e08", card2: "#160a03", ink: "#fff8eb", gold1: "#ffe296", gold2: "#c98a1c", petal: "#ffb703",
      words: {
        en: { title: "Housewarming Invitation", subtitle: "Gruhapravesham", message: "Warmly inviting you to bless our new home." },
        ta: { title: "கிரஹப்பிரவேசம் அழைப்பிதழ்", subtitle: "புதுமனைப் புகுவிழா", message: "எங்கள் புதிய இல்லத்தின் கிரஹப்பிரவேச விழாவிற்கு அன்புடன் அழைக்கிறோம்." },
        hi: { title: "गृह प्रवेश निमंत्रण", subtitle: "शुभ गृह प्रवेश", message: "हमारे नए घर के गृह प्रवेश समारोह में सादर आमंत्रण।" },
        te: { title: "గృహప్రవేశం ఆహ్వానం", subtitle: "శుభ గృహప్రవేశం", message: "మా నూతన గృహప్రవేశ వేడుకకు ఆత్మీయ ఆహ్వానం." },
        ml: { title: "ഗൃഹപ്രവേശം ക്ഷണക്കത്ത്", subtitle: "ശുഭ ഗൃഹപ്രവേശം", message: "ഞങ്ങളുടെ പുതിയ വീടിന്റെ ഗൃഹപ്രവേശത്തിന് സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
        kn: { title: "ಗೃಹಪ್ರವೇಶ ಆಹ್ವಾನ", subtitle: "ಶುಭ ಗೃಹಪ್ರವೇಶ", message: "ನಮ್ಮ ಹೊಸ ಮನೆಯ ಗೃಹಪ್ರವೇಶ ಸಮಾರಂಭಕ್ಕೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ." }
      }
    },
    {
      id: "babyshower-valaikappu-gold", name: "💐 Golden Bangles & Jasmine Valaikappu 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "babyshower-valaikappu",
      bgImg: "assets/templates/studio-babyshower-valaikappu-gold.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "babyshower", extraCats: ["naming"], defSec: "invite", defOcc: "babyshower", defPhoto: "couple",
      forOcc: ["babyshower", "naming"],
      bg1: "#4a1226", bg2: "#18050d", card1: "#5e1730", card2: "#200711", ink: "#fff6f8", gold1: "#ffe0a3", gold2: "#c98a1c", petal: "#ffb3c6",
      words: {
        en: { title: "Valaikappu Baby Shower", subtitle: "Blessings & Joy", message: "Join us to bless the mother-to-be with love and happiness." },
        ta: { title: "வளைகாப்பு விழா அழைப்பிதழ்", subtitle: "சீமந்த மங்களம்", message: "எங்கள் இல்ல வளைகாப்பு விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தர அன்புடன் அழைக்கிறோம்." },
        hi: { title: "गोद भराई निमंत्रण", subtitle: "शुभ आशीर्वाद", message: "गोद भराई के पावन अवसर पर सपरिवार पधारने का सादर निमंत्रण।" },
        te: { title: "శ్రీమంతం ఆహ్వానం", subtitle: "శుభ ఆశీస్సులు", message: "మా శ్రీమంతం వేడుకకు కుటుంబ సమేతంగా విచ్చేసి ఆశీర్వదించగలరు." },
        ml: { title: "വളക്കാപ്പ് ക്ഷണക്കത്ത്", subtitle: "മംഗളാശംസകൾ", message: "ഞങ്ങളുടെ വളക്കാപ്പ് ചടങ്ങിലേക്ക് സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
        kn: { title: "ಸೀಮಂತ ಆಹ್ವಾನ", subtitle: "ಶುಭ ಹಾರೈಕೆಗಳು", message: "ನಮ್ಮ ಸೀಮಂತ ಸಮಾರಂಭಕ್ಕೆ ಕುಟುಂಬ ಸಮೇತ ಬಂದು ಆಶೀರ್ವದಿಸಲು ಆಹ್ವಾನ." }
      }
    },
    {
      id: "earpiercing-festive-gold", name: "✨ Festive Temple Garland Ear Piercing 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "earpiercing-festive",
      bgImg: "assets/templates/studio-earpiercing-festive-gold.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "earpiercing", extraCats: ["naming"], defSec: "invite", defOcc: "earpiercing", defPhoto: "child",
      forOcc: ["earpiercing", "naming"],
      bg1: "#4a0e10", bg2: "#180405", card1: "#5c1412", card2: "#1f0606", ink: "#fff9ec", gold1: "#ffe184", gold2: "#d4941a", petal: "#ffb703",
      words: {
        en: { title: "Ear Piercing Ceremony", subtitle: "Joyful Family Celebration", message: "Warmly inviting you to bless our little star on this joyous day." },
        ta: { title: "காதணி விழா அழைப்பிதழ்", subtitle: "சுப காதணி விழா", message: "எங்கள் குழந்தையின் காதணி விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து வாழ்த்திட அழைக்கிறோம்." },
        hi: { title: "कर्णवेध संस्कार निमंत्रण", subtitle: "शुभ उत्सव", message: "हमारे नन्हे तारे के कर्णवेध संस्कार में सादर आमंत्रण।" },
        te: { title: "చెవులు కుట్టించే వేడుక", subtitle: "శుభ ఆహ్వానం", message: "మా చిన్నారి చెవులు కుట్టించే వేడుకకు ఆత్మీయ ఆహ్వానం." },
        ml: { title: "കാതുകുത്ത് കല്യാണം", subtitle: "ശുഭ ക്ഷണക്കത്ത്", message: "ഞങ്ങളുടെ കുഞ്ഞിന്റെ കാതുകുത്ത് കല്യാണത്തിന് സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
        kn: { title: "ಕಿವಿ ಚುಚ್ಚುವ ಸಮಾರಂಭ", subtitle: "ಶುಭ ಆಹ್ವಾನ", message: "ನಮ್ಮ ಮಗುವಿನ ಕಿವಿ ಚುಚ್ಚುವ ಸಮಾರಂಭಕ್ಕೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ." }
      }
    },
    {
      id: "engagement-royal-rings", name: "💍 Royal Velvet Rings & Roses Engagement 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "engagement-rings",
      bgImg: "assets/templates/studio-engagement-royal-rings.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "engagement", extraCats: ["wedding"], defSec: "invite", defOcc: "engagement", defPhoto: "couple",
      forOcc: ["engagement", "wedding"],
      bg1: "#072b20", bg2: "#03120d", card1: "#0b3a2b", card2: "#041812", ink: "#fff8ee", gold1: "#ffe29a", gold2: "#c98a1c", petal: "#e63946",
      words: {
        en: { title: "Royal Engagement", subtitle: "Ring Ceremony", message: "Join us as two hearts begin their forever journey together." },
        ta: { title: "நிச்சயதார்த்த அழைப்பிதழ்", subtitle: "சுப நிச்சயம்", message: "எங்கள் நிச்சயதார்த்த விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து வாழ்த்திட அன்புடன் அழைக்கிறோம்." },
        hi: { title: "सगाई समारोह निमंत्रण", subtitle: "शुभ सगाई", message: "सगाई के इस पावन अवसर पर सपरिवार पधारने का सादर निमंत्रण।" },
        te: { title: "నిశ్చితార్థం ఆహ్వానం", subtitle: "శుభ నిశ్చితార్థం", message: "మా నిశ్చితార్థ వేడుకకు కుటుంబ సమేతంగా విచ్చేయగలరు." },
        ml: { title: "വിവാഹനിശ്ചയം ക്ഷണക്കത്ത്", subtitle: "ശുഭ നിശ്ചയം", message: "ഞങ്ങളുടെ വിവാഹനിശ്ചയ ചടങ്ങിലേക്ക് സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
        kn: { title: "ನಿಶ್ಚಿತಾರ್ಥ ಆಹ್ವಾನ", subtitle: "ಶುಭ ನಿಶ್ಚಿತಾರ್ಥ", message: "ನಮ್ಮ ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ ಕುಟುಂಬ ಸಮೇತ ಆತ್ಮೀಯ ಆಹ್ವಾನ." }
      }
    },
    {
      id: "naming-royal-cradle", name: "🌙 Dreamy Royal Cradle & Gold Stars Naming 3D",
      paid: false, is3d: true, isMagic: true, isArt3D: true, isFestiveSpecial: true, festiveStyle: "naming-cradle",
      bgImg: "assets/templates/studio-naming-royal-cradle.webp", specialBadge: "✨ NEW · Studio 3D",
      cat: "naming", extraCats: [], defSec: "invite", defOcc: "naming", defPhoto: "child",
      forOcc: ["naming"],
      bg1: "#0a1438", bg2: "#040818", card1: "#101e4d", card2: "#050b20", ink: "#fff9ec", gold1: "#ffe599", gold2: "#d49a2a", petal: "#ffd8b1",
      words: {
        en: { title: "Naming Ceremony", subtitle: "Cradle Celebration", message: "Join us to bless and welcome our little bundle of joy." },
        ta: { title: "பெயர் சூட்டு விழா அழைப்பிதழ்", subtitle: "மங்கள விழா", message: "எங்கள் குழந்தையின் பெயர் சூட்டு விழாவிற்கு தாங்கள் வருகை தந்து வாழ்த்திட அன்புடன் அழைக்கிறோம்." },
        hi: { title: "नामकरण संस्कार निमंत्रण", subtitle: "शुभ नामकरण", message: "हमारे नन्हे शिशु के नामकरण संस्कार में सादर आमंत्रण।" },
        te: { title: "నామకరణం ఆహ్వానం", subtitle: "శుభ నామకరణం", message: "మా చిన్నారి నామకరణ మహోత్సవానికి ఆత్మీయ ఆహ్వానం." },
        ml: { title: "പേരിടൽ ചടങ്ങ് ക്ഷണക്കത്ത്", subtitle: "മംഗള ക്ഷണം", message: "ഞങ്ങളുടെ കുഞ്ഞിന്റെ പേരിടൽ ചടങ്ങിലേക്ക് സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
        kn: { title: "ನಾಮಕರಣ ಆಹ್ವಾನ", subtitle: "ಶುಭ ನಾಮಕರಣ", message: "ನಮ್ಮ ಮಗುವಿನ ನಾಮಕರಣ ಸಮಾರಂಭಕ್ಕೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ." }
      }
    }
  ];
  FESTIVE_SPECIAL_TEMPLATES.forEach(function (ft) { TEMPLATES.push(ft); });

  /* ===== Smart Visiting Card (Digital Business Card) – 4 luxury templates, all free ===== */
  var VISITING_CARD_TEMPLATES = [
    { id: "vcard-obsidian-gold", name: "Obsidian & Gold", paid: false, isVisitingCard: true, isArt3D: true, cat: "visiting-card", bg1: "#1b1b1d", bg2: "#0b0b0c", card1: "#1b1b1d", card2: "#0b0b0c", ink: "#ffffff", gold1: "#ffb347", gold2: "#f28a1e" },
    { id: "vcard-royal-purple", name: "Royal Arch & Gold", paid: false, isVisitingCard: true, isArt3D: true, cat: "visiting-card", bg1: "#2a1250", bg2: "#0e0522", card1: "#2a1250", card2: "#0e0522", ink: "#fff6dc", gold1: "#fff0b8", gold2: "#e9b94f" },
    { id: "vcard-emerald-gold", name: "Emerald Executive", paid: false, isVisitingCard: true, isArt3D: true, cat: "visiting-card", bg1: "#0d3b2e", bg2: "#03140f", card1: "#0d3b2e", card2: "#03140f", ink: "#fbf6e8", gold1: "#f6e7c1", gold2: "#d9bd86" },
    { id: "vcard-ivory-gold", name: "Ivory Corporate", paid: false, isVisitingCard: true, isArt3D: true, cat: "visiting-card", bg1: "#fffaf0", bg2: "#f3e8d2", card1: "#fffaf0", card2: "#f3e8d2", ink: "#221c16", gold1: "#d9a94a", gold2: "#b8862f" },
    { id: "vcard-sapphire-neon", name: "Sapphire Tech", paid: false, isVisitingCard: true, isArt3D: true, cat: "visiting-card", bg1: "#0b1d4a", bg2: "#04081c", card1: "#0b1d4a", card2: "#04081c", ink: "#ffffff", gold1: "#f5c451", gold2: "#22e0ff" },
    { id: "vcard-crimson-velvet", name: "Crimson Boutique", paid: false, isVisitingCard: true, isArt3D: true, cat: "visiting-card", bg1: "#6e1426", bg2: "#26040c", card1: "#6e1426", card2: "#26040c", ink: "#fff4dc", gold1: "#fbe6b0", gold2: "#f0c878" }
  ];
  VISITING_CARD_TEMPLATES.forEach(function (vt) { TEMPLATES.push(vt); });

  var TAGLINE = "Every Moment. Every Emotion. Every Celebration.";

  var ENGINES = [
    { id: "luxury-3d", icon: "💎", pill: "3D Gold", name: "Ultra Luxury 3D", desc: "தங்கம், வைரங்கள், 3D சுழலும் வடிவங்கள்" },
    { id: "hollywood", icon: "🎬", pill: "Cinema", name: "Hollywood Cinematic", desc: "திரைப்பட அறிமுகம், கேமரா நகர்வு, ஒளி விளைவுகள்" },
    { id: "magical", icon: "🌸", pill: "Fantasy", name: "Magical Animation", desc: "பூக்கள், மின்மினித் துகள்கள், மாயாஜால ஒளி" },
    { id: "pro-motion", icon: "⚡", pill: "Motion", name: "Professional Motion", desc: "டைப்போகிராபி அனிமேஷன், வீடியோ கிராபிக்ஸ்" }
  ];

  var CARD_STYLES = [
    { id: "dream-world", key: "csDream",      name: "🌌 கனவு உலகம்" },
    { id: "crystal-asian", key: "csCrystal",    name: "💎 ஆசிய கிறிஸ்டல் (புல் ஸ்க்ரீன்)" },
    { id: "neon-pulse", key: "csNeon",       name: "⚡ நியான் எபெக்ட் அனிமேஷன்" },
    { id: "cinematic-scenic", key: "csCinematic", name: "🎬 சினிமா காட்சி கார்டு" },
    { id: "premium-foil", key: "csFoil",     name: "✨ தங்க வேலைப்பாடு கார்டு" },
    { id: "wishora-v2", key: "csV2",       name: "🌟 விஷோரா 2.0 சினிமா" },
    { id: "luxury-3d-v1", key: "csLuxury",     name: "👑 3D ஆடம்பர கார்டு" },
    { id: "classic-simple", key: "csClassic",   name: "📜 எளிய கிளாசிக் கார்டு" }
  ];

  var SAMPLE_ART = {
    couple: "assets/samples/couple.jpg",
    family: "assets/samples/family.jpg",
    child: "assets/samples/child.jpg",
    pot: "assets/samples/pot.jpg"
  };

  var REVEALS = [
    { id: "envelope", label: "3D தங்க உறை திறப்பு" },
    { id: "curtain", label: "3D வெல்வெட் திரை" },
    { id: "float", label: "3D நேரடி அட்டை" }
  ];

  var LETTER_FX = [
    { id: "mega", label: "✨ அனைத்து 3D எபெக்ட் (மேகா)" },
    { id: "updown-spin", label: "↕ மேலே-கீழே 3D சுழற்சி" },
    { id: "neon-zoom", label: "⚡ நியான் + ஜூம் இன்/அவுட்" },
    { id: "fireworks", label: "🎆 வெடி வெடிப்பு + ஒளி சுழல்" },
    { id: "flowers", label: "🌸 பூ பறக்கும் + 3D சுழல்" }
  ];

  var CAMERA_FX = [
    { id: "both-zoom", label: "↕ கீழிருந்து மேல் + மேலிருந்து கீழ் + ஜூம்" },
    { id: "bottom-up", label: "↑ கீழிருந்து மேல் காட்சி" },
    { id: "top-down", label: "↓ மேலிருந்து கீழ் காட்சி" },
    { id: "zoom-in-out", label: "🔍 ஜூம் இன் & ஜூம் அவுட்" },
    { id: "steady", label: "◻ நிலையான வியூ" }
  ];

  var TRACKS = [
    { id: "wedding", label: "திருமண மங்கள இசை" },
    { id: "festive", label: "பண்டிகை நாதம்" },
    { id: "celebration", label: "கொண்டாட்ட இசை" },
    { id: "none", label: "இசை வேண்டாம்" }
  ];

  var AI_TONES = [
    { id: "அரச மற்றும் கௌரவமான", label: "அரச & கௌரவமான" },
    { id: "அன்பான மற்றும் நெருக்கமான", label: "அன்பான" },
    { id: "கவிதை மற்றும் இனிமையான", label: "கவிதை நடை" },
    { id: "எளிமையான மற்றும் தெளிவான", label: "எளிமை" }
  ];

  var PHOTOS = [
    { id: "none", label: "புகைப்படம் வேண்டாம்" },
    { id: "couple", label: "மாதிரி: மணமக்கள்" },
    { id: "family", label: "மாதிரி: குடும்பம்" },
    { id: "child", label: "மாதிரி: குழந்தை" },
    { id: "pot", label: "மாதிரி: பொங்கல் பானை" }
  ];

  var DEFAULTS = {
    festival: { to: "அனைவருக்கும்", from: "உங்கள் குடும்பத்தினர்", when: "", place: "" },
    invite: { to: "பிரியா & கார்த்திக்", from: "இப்படிக்கு: இருவீட்டுக் குடும்பத்தினர்", when: "ஞாயிறு, காலை 9:00", place: "மதுரை" },
    birthday: { to: "அன்பு", from: "அப்பா & அம்மா", when: "", place: "" },
    anniversary: { to: "ராஜா & லட்சுமி", from: "உங்கள் குடும்பம்", when: "", place: "" }
  };

  var RATIOS = [
    { id: "status", label: "Reels / Status 9:16", hd: [1080, 1920], k4: [2160, 3840], wide: false },
    { id: "post", label: "Instagram 4:5", hd: [1080, 1350], k4: [2160, 2700], wide: false },
    { id: "square", label: "சதுரம் 1:1", hd: [1080, 1080], k4: [2160, 2160], wide: false },
    { id: "landscape", label: "YouTube / TV 16:9", hd: [1920, 1080], k4: [3840, 2160], wide: true }
  ];

  var QUALITIES = [
    { id: "hd", label: "HD (1080p)" },
    { id: "4k", label: "4K Ultra HD (2160p)" }
  ];

  var FONT_SERIF = '"Noto Serif Tamil", "Noto Sans Devanagari", "Noto Sans Telugu", "Noto Sans Malayalam", "Noto Sans Kannada", "Noto Sans Tamil", "Catamaran", Georgia, serif';
  var FONT_SANS = '"Noto Sans Tamil", "Noto Sans Devanagari", "Noto Sans Telugu", "Noto Sans Malayalam", "Noto Sans Kannada", "Catamaran", "Hind Madurai", system-ui, sans-serif';

  /* Designer invitation typography (luxury upgrade) */
  var FONT_DESIGN_LATIN_TITLE = "'Playfair Display', 'Cinzel Decorative', 'Noto Serif Tamil', Georgia, serif";
  var FONT_DESIGN_CINZEL_TITLE = "'Cinzel Decorative', 'Playfair Display', 'Noto Serif Tamil', Georgia, serif";
  var FONT_DESIGN_LATIN_NAMES = '"Playfair Display", "Noto Serif Tamil", Georgia, serif';
  var FONT_DESIGN_LATIN_BODY = '"Playfair Display", "Noto Serif Tamil", Georgia, serif';
  var FONT_DESIGN_SCRIPT = '"Great Vibes", "Playfair Display", "Noto Serif Tamil", cursive';
  var FONT_DESIGN_INDIC_TITLE = '"Noto Serif Tamil", "Kavivanar", "Catamaran", "Noto Sans Devanagari", "Noto Sans Telugu", "Noto Sans Malayalam", "Noto Sans Kannada", serif';
  var FONT_DESIGN_INDIC_BODY = '"Catamaran", "Noto Sans Tamil", "Noto Sans Devanagari", "Noto Sans Telugu", "Noto Sans Malayalam", "Noto Sans Kannada", "Hind Madurai", sans-serif';
  function isLatinText(str) { return !/[\u0900-\u0DFF]/.test(String(str || "")); }
  function designerFontFor(role, text) {
    var latin = isLatinText(text);
    if (role === "title") return latin ? FONT_DESIGN_LATIN_TITLE : FONT_DESIGN_INDIC_TITLE;
    if (role === "names") return latin ? FONT_DESIGN_LATIN_NAMES : FONT_DESIGN_INDIC_TITLE;
    if (role === "from") return latin ? FONT_DESIGN_SCRIPT : FONT_DESIGN_INDIC_TITLE;
    return latin ? FONT_DESIGN_LATIN_BODY : FONT_DESIGN_INDIC_BODY;
  }
  /* Enlarges & restyles the text blocks unless the user picked a custom font in the text editor */
  function applyDesignerType(blocks, boost) {
    var custom = state.text && state.text.font && state.text.font !== "default";
    var k = boost || {};
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      var latin = isLatinText(b.text);
      var mult = b.role === "title" ? (k.title || 1.26) : b.role === "names" ? (k.names || 1.26) : b.role === "when" ? (k.when || 1.22) : b.role === "message" ? (k.msg || 1.18) : b.role === "from" ? (k.from || 1.2) : (k.sub || 1.12);
      b.size *= mult;
      if (!custom) {
        b.font = designerFontFor(b.role, b.text);
        if (b.role === "from" && latin) { b.italic = false; b.size *= 1.22; b.script = true; }
        if (b.role === "names" && latin) b.weight = "800";
        if (b.role === "message") b.weight = latin ? "600" : "600";
      }
      b.designer = true;
    }
    return blocks;
  }
  function drawOrnamentDivider(ctx, cx, cy, u, color, glow) {
    ctx.save();
    var half = u * 13;
    var g1 = ctx.createLinearGradient(cx - half, cy, cx, cy);
    g1.addColorStop(0, "rgba(255, 226, 150, 0)"); g1.addColorStop(1, color);
    var g2 = ctx.createLinearGradient(cx, cy, cx + half, cy);
    g2.addColorStop(0, color); g2.addColorStop(1, "rgba(255, 226, 150, 0)");
    ctx.lineWidth = Math.max(1, u * 0.22);
    ctx.shadowColor = glow || color; ctx.shadowBlur = u * 1.2;
    ctx.strokeStyle = g1; ctx.beginPath(); ctx.moveTo(cx - half, cy); ctx.lineTo(cx - u * 2.2, cy); ctx.stroke();
    ctx.strokeStyle = g2; ctx.beginPath(); ctx.moveTo(cx + u * 2.2, cy); ctx.lineTo(cx + half, cy); ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(cx, cy - u * 0.95); ctx.lineTo(cx + u * 1.25, cy); ctx.lineTo(cx, cy + u * 0.95); ctx.lineTo(cx - u * 1.25, cy); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(cx - u * 2.0, cy, u * 0.32, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + u * 2.0, cy, u * 0.32, 0, Math.PI * 2); ctx.fill();
    // small side curls
    ctx.lineWidth = Math.max(0.8, u * 0.16);
    ctx.strokeStyle = color;
    ctx.beginPath(); ctx.arc(cx - half * 0.62, cy - u * 0.55, u * 0.55, Math.PI * 0.15, Math.PI * 1.25); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + half * 0.62, cy - u * 0.55, u * 0.55, Math.PI * 1.75, Math.PI * 0.85, true); ctx.stroke();
    ctx.restore();
  }
  function metallicGold(ctx, cx, top, height, light) {
    var g = ctx.createLinearGradient(cx, top, cx, top + Math.max(1, height));
    if (light) {
      g.addColorStop(0, "#7a4a0a"); g.addColorStop(0.45, "#b8791a"); g.addColorStop(0.6, "#8a5410"); g.addColorStop(1, "#5e3606");
    } else {
      g.addColorStop(0, "#fffbe8");
      g.addColorStop(0.28, "#fbe7a6");
      g.addColorStop(0.5, "#e9b94f");
      g.addColorStop(0.62, "#fff4cc");
      g.addColorStop(0.82, "#d9a13a");
      g.addColorStop(1, "#f8dc8e");
    }
    return g;
  }

  var state = {
    section: "invite",
    occ: { festival: "pongal", invite: "wedding", birthday: "bday", anniversary: "anniv" },
    to: DEFAULTS.invite.to,
    from: DEFAULTS.invite.from,
    when: DEFAULTS.invite.when,
    place: DEFAULTS.invite.place,
    messages: {},
    photo: "couple",
    upload: null,
    engine: "luxury-3d",
    template: "crystal-palace",
    cardStyle: "dream-world",
    reveal: "envelope",
    letterFx: "mega",
    cameraFx: "both-zoom",
    track: "wedding",
    aiTone: AI_TONES[0].id,
    premium: false,
    ratio: "status",
    quality: "hd",
    videoFormat: "auto",
    duration: 10,
    text: { font: "default", scale: 1, title: "", names: "", message: "" },
    letter3d: "auto",
    crop: { zoom: 1, x: 0, y: 0 },
    lang: "en",
    aiLang: "en",
    uploadOriginal: null,
    bgRemoved: false,
    uploadCutout: null,
    bgAutoState: "",
    bgPref: "auto",
    bgJob: 0,
    bgMethod: "",
    bgSensitivity: 50,
    bgHalo: true,
    prevDesign: null,
    inv: { date: "", time: "", reception: "", venue: "", mapsUrl: "", host: "", phone: "" }
  };

  var TEXT_FONTS = [
    { id: "default", label: "டெம்ப்ளேட் இயல்பு", css: "" },
    { id: "serif", label: "நோட்டோ செரிஃப்", css: '"Noto Serif Tamil", "Noto Sans Tamil", serif' },
    { id: "sans", label: "நோட்டோ சான்ஸ்", css: '"Noto Sans Tamil", "Catamaran", sans-serif' },
    { id: "catamaran", label: "கடமரம்", css: '"Catamaran", "Noto Sans Tamil", sans-serif' },
    { id: "hind", label: "ஹிந்த் மதுரை", css: '"Hind Madurai", "Noto Sans Tamil", sans-serif' }
  ];
  var TEXT_COLORS = [
    { id: "", label: "இயல்பு நிறம்" },
    { id: "#fae19c", label: "தங்கம்" },
    { id: "#ffffff", label: "வெள்ளை" },
    { id: "#fff1c9", label: "கிரீம்" },
    { id: "#ff8fb3", label: "இளஞ்சிவப்பு" },
    { id: "#8ff0d0", label: "மரகதம்" },
    { id: "#7fd4ff", label: "நீலம்" },
    { id: "#3a2210", label: "அடர் பழுப்பு" }
  ];
  var GALLERY_GROUPS = [
    { section: "invite", occ: "wedding", photo: "couple", label: "திருமண அழைப்பிதழ்" },
    { section: "invite", occ: "engagement", photo: "couple", label: "நிச்சயதார்த்தம்" },
    { section: "invite", occ: "housewarming", photo: "family", label: "வீடு புகுவிழா" },
    { section: "invite", occ: "bdayparty", photo: "child", label: "பிறந்தநாள் விழா" },
    { section: "invite", occ: "naming", photo: "family", label: "பெயர் சூட்டு விழா" },
    { section: "festival", occ: "pongal", photo: "pot", label: "பொங்கல்" },
    { section: "festival", occ: "diwali", photo: "family", label: "தீபாவளி" },
    { section: "festival", occ: "newyear", photo: "family", label: "புத்தாண்டு" },
    { section: "festival", occ: "tamilnewyear", photo: "family", label: "தமிழ்ப் புத்தாண்டு" },
    { section: "festival", occ: "christmas", photo: "family", label: "கிறிஸ்துமஸ்" },
    { section: "festival", occ: "eid", photo: "family", label: "ரம்ஜான்" },
    { section: "festival", occ: "onam", photo: "family", label: "ஓணம்" },
    { section: "festival", occ: "holi", photo: "family", label: "ஹோலி" },
    { section: "festival", occ: "republic", photo: "family", label: "குடியரசு தினம்" },
    { section: "birthday", occ: "bday", photo: "child", label: "பிறந்தநாள்" },
    { section: "anniversary", occ: "anniv", photo: "couple", label: "திருமண நாள்" }
  ];

  var cachedPhotoKey = "";
  var cachedPhotoImg = null;
  var stageStart = performance.now();
  var tiltX = 0, tiltY = 0;
  var liveAudioCtx = null;
  var liveAudioTimer = null;
  var engineLoadPromises = {};

  function getActiveEngine() {
    var map = window.WishoraEngines || {};
    return map[state.engine] || null;
  }

  function ensureEngineLoaded(engineId) {
    var id = engineId || state.engine || "luxury-3d";
    if (window.WishoraEngines && window.WishoraEngines[id]) {
      return Promise.resolve(window.WishoraEngines[id]);
    }
    if (engineLoadPromises[id]) return engineLoadPromises[id];
    engineLoadPromises[id] = new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = "assets/engines/" + id + ".js";
      s.async = true;
      s.onload = function () {
        resolve((window.WishoraEngines && window.WishoraEngines[id]) || null);
      };
      s.onerror = function () {
        delete engineLoadPromises[id];
        resolve(null);
      };
      document.head.appendChild(s);
    });
    return engineLoadPromises[id];
  }

  function $(id) { return document.getElementById(id); }
  function withLovePrefix() {
    var f = String(state.from || "").trim().toLowerCase();
    var starts = ["அன்புடன்", "with love", "with wishes", "सप्रेम", "स्नेह", "ప్రేమతో", "సప్రేమ", "സ്നേഹ", "ಪ್ರೀತಿ"];
    for (var i = 0; i < starts.length; i++) if (f.indexOf(starts[i].toLowerCase()) === 0) return "";
    return tr("withLove");
  }
  function fill(key, vars) {
    var s = tr(key);
    Object.keys(vars || {}).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function tr(key) { return window.WishoraI18n ? window.WishoraI18n.t(state.lang, key) : key; }
  function trLbl(group, id, fallback) { return window.WishoraI18n ? window.WishoraI18n.label(state.lang, group, id, fallback) : fallback; }
  function currentDefaults(sec, occId) {
    var oid = occId || (state.occ && state.occ[sec]) || "";
    return window.WishoraI18n ? window.WishoraI18n.defaultsFor(state.lang, sec, oid) : DEFAULTS[sec];
  }
  function currentOcc() {
    var list = OCCASIONS[state.section];
    var found = list[0];
    for (var i = 0; i < list.length; i++) if (list[i].id === state.occ[state.section]) { found = list[i]; break; }
    var base = window.WishoraI18n ? window.WishoraI18n.occasionInfo(state.lang, found) : found;
    var tp = null;
    for (var ti = 0; ti < TEMPLATES.length; ti++) if (TEMPLATES[ti].id === state.template) tp = TEMPLATES[ti];
    if (tp && tp.words && tp.forOcc && tp.forOcc.indexOf(found.id) >= 0) {
      var wd = tp.words[state.lang] || tp.words.en;
      if (wd) return { id: base.id, label: base.label, title: wd.title || base.title, subtitle: wd.subtitle || base.subtitle, message: wd.message || base.message, motif: base.motif, _tplWords: true };
    }
    return base;
  }
  function templatesForOccasion(occId) {
    var magic = TEMPLATES.filter(function (x) { return x.isMagic && x.forOcc && x.forOcc.indexOf(occId) >= 0; });
    var lux = TEMPLATES.filter(function (x) { return x.isLuxury && !x.isMagic && x.forOcc && x.forOcc.indexOf(occId) >= 0; });
    var mine = TEMPLATES.filter(function (x) { return x.is3d && !x.isLuxury && !x.isMagic && x.forOcc && x.forOcc.indexOf(occId) >= 0; });
    var rest = TEMPLATES.filter(function (x) { return !x.is3d; });
    return magic.concat(lux).concat(mine).concat(rest);
  }
  function currentTpl() {
    for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].id === state.template) return TEMPLATES[i];
    return TEMPLATES[0];
  }
  function currentRatio() {
    for (var i = 0; i < RATIOS.length; i++) if (RATIOS[i].id === state.ratio) return RATIOS[i];
    return RATIOS[0];
  }
  function currentDims() {
    var r = currentRatio();
    var pair = state.quality === "4k" ? r.k4 : r.hd;
    return { w: pair[0], h: pair[1], wide: r.wide };
  }
  function msgKey() { return state.lang + ":" + state.section + ":" + currentOcc().id; }
  function currentMessage() {
    var k = msgKey();
    return Object.prototype.hasOwnProperty.call(state.messages, k) ? state.messages[k] : currentOcc().message;
  }
  function hasWatermark() { return !(state.premium && currentTpl().paid); }

  /* ---------- Sample portraits (SVG -> Image) ---------- */
  function personSvg(x, y, s, shirt, skin, gold) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-28 74 C-28 38 -14 30 0 30 C14 30 28 38 28 74 Z" fill="' + shirt + '"/><path d="M-12 34 Q0 46 12 34" stroke="' + gold + '" stroke-width="3" fill="none"/><circle cx="0" cy="12" r="15" fill="' + skin + '"/><path d="M-15 8 C-15 -9 15 -9 15 8 C10 -1 -10 -1 -15 8 Z" fill="#23140e"/></g>';
  }
  function samplePhotoSvg(id) {
    var bg = id === "pot" ? "#3b1708" : id === "couple" ? "#3d1022" : id === "child" ? "#10283d" : "#1c2d1f";
    var body = "";
    if (id === "family") body = personSvg(62, 78, 1.15, "#2b5d9e", "#c28255", "#f2cf7c") + personSvg(138, 78, 1.15, "#a8244d", "#d19264", "#f2cf7c") + personSvg(100, 112, 0.82, "#d69422", "#d19264", "#fff0c2");
    if (id === "couple") body = personSvg(70, 78, 1.25, "#f5ecd8", "#c28255", "#d9a23b") + personSvg(130, 78, 1.25, "#a61c34", "#d19264", "#fae093");
    if (id === "child") body = personSvg(100, 78, 1.35, "#2d8a64", "#d19264", "#fae093");
    if (id === "pot") body = '<path d="M70 72 C60 42 80 30 75 10 M100 68 C95 40 110 30 105 5 M130 72 C125 45 140 35 135 12" stroke="#fff7df" stroke-width="6" fill="none" opacity="0.85" stroke-linecap="round"/><ellipse cx="100" cy="78" rx="48" ry="11" fill="#fffdf5"/><path d="M52 78 C52 152 70 182 100 182 C130 182 148 152 148 78 Z" fill="#c46a2b"/><path d="M60 102 L140 102" stroke="#f7d67e" stroke-width="6"/><path d="M58 122 C80 134 120 134 142 122" stroke="#6e3310" stroke-width="3.5" fill="none"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><defs><radialGradient id="sg" cx="50%" cy="35%" r="65%"><stop offset="0" stop-color="#f7d788" stop-opacity="0.35"/><stop offset="1" stop-color="' + bg + '"/></radialGradient></defs><rect width="200" height="200" fill="' + bg + '"/><rect width="200" height="200" fill="url(#sg)"/>' + body + "</svg>";
  }
  function samplePhotoSrc(id) {
    return SAMPLE_ART[id] || ("data:image/svg+xml;charset=utf-8," + encodeURIComponent(samplePhotoSvg(id)));
  }
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = document.createElement("img");
      if (src.indexOf("data:") !== 0) img.crossOrigin = "anonymous";
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error("image load failed")); };
      img.src = src;
    });
  }
  var SCENE_ART = {
    wedding: "assets/scenes/wedding.jpg",
    diwali: "assets/scenes/diwali.jpg",
    pongal: "assets/scenes/pongal.jpg",
    birthday: "assets/scenes/birthday.jpg",
    anniversary: "assets/scenes/anniversary.jpg",
    housewarming: "assets/scenes/housewarming.jpg"
  };
  var CRYSTAL_SCENE_ART = {
    wedding: "assets/scenes-crystal/wedding.jpg",
    diwali: "assets/scenes-crystal/diwali.jpg",
    pongal: "assets/scenes-crystal/pongal.jpg",
    birthday: "assets/scenes-crystal/birthday.jpg",
    anniversary: "assets/scenes-crystal/anniversary.jpg",
    housewarming: "assets/scenes-crystal/housewarming.jpg"
  };
  var DREAM_SCENE_ART = {
    wedding: "assets/scenes-dream/wedding.jpg",
    diwali: "assets/scenes-dream/diwali.jpg",
    pongal: "assets/scenes-dream/pongal.jpg",
    birthday: "assets/scenes-dream/birthday.jpg",
    anniversary: "assets/scenes-dream/anniversary.jpg",
    housewarming: "assets/scenes-dream/housewarming.jpg"
  };
  var sceneCache = {};
  var scenePromises = {};

  function sceneKeyFor(occId, section) {
    if (occId === "wedding" || occId === "engagement") return "wedding";
    if (occId === "diwali" || occId === "newyear" || occId === "christmas" || occId === "eid") return "diwali";
    if (occId === "pongal" || occId === "tamilnewyear" || occId === "onam" || occId === "holi") return "pongal";
    if (occId === "housewarming") return "housewarming";
    if (occId === "anniv" || section === "anniversary") return "anniversary";
    if (occId === "bday" || occId === "bday-invite" || occId === "naming" || section === "birthday") return "birthday";
    if (section === "invite") return "wedding";
    return "pongal";
  }

  function currentSceneKey() {
    var occ = currentOcc();
    return sceneKeyFor(occ ? occ.id : "", state.section);
  }

  function resolveSceneMode(modeOpt) {
    if (modeOpt === "dream") return "dream";
    if (modeOpt === true || modeOpt === "crystal") return "crystal";
    if (modeOpt === false || modeOpt === "std") return "std";
    if (state.cardStyle === "dream-world") return "dream";
    if (state.cardStyle === "crystal-asian" || !!currentTpl().crystal) return "crystal";
    return "std";
  }

  function ensureSceneLoaded(keyOpt, modeOpt) {
    var key = keyOpt || currentSceneKey();
    var mode = resolveSceneMode(modeOpt);
    var cacheKey = (mode === "std" ? "" : mode + ":") + key;
    if (sceneCache[cacheKey]) return Promise.resolve(sceneCache[cacheKey]);
    if (scenePromises[cacheKey]) return scenePromises[cacheKey];
    var map = mode === "dream" ? DREAM_SCENE_ART : (mode === "crystal" ? CRYSTAL_SCENE_ART : SCENE_ART);
    var src = map[key] || map.wedding;
    scenePromises[cacheKey] = loadImage(src).then(function (img) {
      sceneCache[cacheKey] = img;
      return img;
    }).catch(function () {
      delete scenePromises[cacheKey];
      return null;
    });
    return scenePromises[cacheKey];
  }

  function getCachedSceneImg(modeOpt) {
    var key = currentSceneKey();
    var mode = resolveSceneMode(modeOpt);
    var cacheKey = (mode === "std" ? "" : mode + ":") + key;
    if (!sceneCache[cacheKey]) ensureSceneLoaded(key, mode);
    return sceneCache[cacheKey] || null;
  }

  function ensurePhotoLoaded() {
    var sceneP = ensureSceneLoaded();
    var key = state.upload !== null ? "up:" + state.upload.slice(0, 64) + ":" + state.upload.length : "sp:" + state.photo;
    if (key === cachedPhotoKey) {
      return sceneP.then(function () { return cachedPhotoImg; });
    }
    cachedPhotoKey = key;
    if (state.hidePhoto || (state.upload === null && state.photo === "none")) {
      cachedPhotoImg = null;
      return sceneP.then(function () { return null; });
    }
    var src = state.upload !== null ? state.upload : samplePhotoSrc(state.photo);
    var photoP = loadImage(src).then(function (img) {
      if (cachedPhotoKey === key) {
        cachedPhotoImg = img;
        img._wishoraCustomerPhoto = state.upload !== null;
        window.__wishoraCustomerPhotoImg = img;
        window.__wishoraCustomerPhotoActive = state.upload !== null;
      }
      if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(false);
      return img;
    }).catch(function () {
      if (state.upload === null && SAMPLE_ART[state.photo]) {
        return loadImage("data:image/svg+xml;charset=utf-8," + encodeURIComponent(samplePhotoSvg(state.photo))).then(function (fb) {
          if (cachedPhotoKey === key) cachedPhotoImg = fb;
          return fb;
        }).catch(function () { return null; });
      }
      return null;
    });
    return Promise.all([photoP, sceneP]).then(function (res) { return res[0]; });
  }

  /* ---------- Deterministic 3D Particles ---------- */
  var PETALS = [];
  for (var pi = 0; pi < 36; pi++) {
    var s1 = Math.sin(pi * 12.9898) * 43758.5453; s1 = s1 - Math.floor(s1);
    var s2 = Math.sin(pi * 78.233 + 1.3) * 43758.5453; s2 = s2 - Math.floor(s2);
    var s3 = Math.sin(pi * 39.425 + 2.7) * 43758.5453; s3 = s3 - Math.floor(s3);
    PETALS.push({
      x: s1,
      y: s2,
      z: 0.35 + s3 * 0.95,
      speed: 0.06 + s3 * 0.11,
      sway: 0.02 + s1 * 0.04,
      phase: s2 * Math.PI * 2,
      rotSpeed: 1.2 + s1 * 2.2,
      size: 0.7 + s3 * 0.9,
      kind: pi % 3
    });
  }

  /* ---------- 3D Math Helpers ---------- */
  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }
  function easeInOutCubic(x) {
    x = Math.max(0, Math.min(1, x));
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function wrapText(ctx, text, maxWidth) {
    var words = String(text).trim().split(/\s+/).filter(Boolean);
    var lines = [], line = "";
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var next = line ? line + " " + w : w;
      if (line && ctx.measureText(next).width > maxWidth) { lines.push(line); line = w; }
      else line = next;
    }
    if (line) lines.push(line);
    return lines;
  }

  function studio3dFx(ctx, img, x, y, w, h, o) {
    var S = window.WishoraPhotoStudio3D;
    if (S && img) { try { S.overlay(ctx, img, x, y, w, h, o || {}); } catch (_) {} }
  }

  function drawCoverCircle(ctx, img, cx, cy, r) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    var crop = (state.upload !== null && img === cachedPhotoImg) ? state.crop : { zoom: 1, x: 0, y: 0 };
    var s = Math.max(2 * r / iw, 2 * r / ih) * (crop.zoom || 1), dw = iw * s, dh = ih * s;
    var maxX = Math.max(0, (dw - 2 * r) / 2), maxY = Math.max(0, (dh - 2 * r) / 2);
    var ox = Math.max(-maxX, Math.min(maxX, (crop.x || 0) * 2 * r));
    var oy = Math.max(-maxY, Math.min(maxY, (crop.y || 0) * 2 * r));
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    if (state.bgRemoved && state.bgHalo && img === cachedPhotoImg) {
      var aura = ctx.createRadialGradient(cx, cy - r * 0.1, r * 0.1, cx, cy, r * 1.05);
      aura.addColorStop(0, "rgba(250, 225, 156, 0.45)");
      aura.addColorStop(0.65, "rgba(194, 142, 50, 0.22)");
      aura.addColorStop(1, "rgba(18, 12, 24, 0.35)");
      ctx.fillStyle = aura;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    ctx.drawImage(img, cx - dw / 2 + ox, cy - dh / 2 + oy, dw, dh);
    studio3dFx(ctx, img, cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
  }

  /* Draw a true 3D-projected rotating ornate mandala/halo */
  function draw3DMandala(ctx, cx, cy, radius, tSec, color1, color2, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    var rotY = tSec * 0.55;
    var rotX = 0.42 + Math.sin(tSec * 0.7) * 0.18;
    var rotZ = tSec * 0.25;
    var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    var cosZ = Math.cos(rotZ), sinZ = Math.sin(rotZ);
    var fov = radius * 4.2;

    function proj(x, y, z) {
      // Z rot
      var x1 = x * cosZ - y * sinZ, y1 = x * sinZ + y * cosZ, z1 = z;
      // Y rot
      var x2 = x1 * cosY + z1 * sinY, y2 = y1, z2 = -x1 * sinY + z1 * cosY;
      // X rot
      var y3 = y2 * cosX - z2 * sinX, z3 = y2 * sinX + z2 * cosX;
      var sc = fov / (fov + z3);
      return { x: cx + x2 * sc, y: cy + y3 * sc, sc: sc, z: z3 };
    }

    var grad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    grad.addColorStop(0, color1); grad.addColorStop(1, color2);
    ctx.strokeStyle = grad;

    // Two intersecting 3D rings
    for (var ring = 0; ring < 2; ring++) {
      ctx.beginPath();
      ctx.lineWidth = Math.max(1.2, radius * 0.012);
      var r = ring === 0 ? radius : radius * 0.78;
      for (var i = 0; i <= 48; i++) {
        var a = (i / 48) * Math.PI * 2;
        var px = ring === 0 ? Math.cos(a) * r : Math.cos(a) * r;
        var py = ring === 0 ? Math.sin(a) * r : Math.sin(a) * r * 0.4;
        var pz = ring === 0 ? Math.sin(a * 2) * r * 0.12 : Math.sin(a) * r * 0.85;
        var p = proj(px, py, pz);
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // 16 orbiting 3D lotus petals / diamonds
    for (var k = 0; k < 16; k++) {
      var ak = (k / 16) * Math.PI * 2;
      var p1 = proj(Math.cos(ak) * radius * 0.86, Math.sin(ak) * radius * 0.86, 0);
      var p2 = proj(Math.cos(ak) * radius * 1.06, Math.sin(ak) * radius * 1.06, 0);
      ctx.beginPath();
      ctx.lineWidth = Math.max(1, radius * 0.01 * p2.sc);
      ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      ctx.fillStyle = color1;
      ctx.beginPath();
      ctx.arc(p2.x, p2.y, Math.max(1.5, radius * 0.022 * p2.sc), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- Premium card artwork (gold foil filigree, velvet, jewel photo frame) ---------- */
  var velvetPatternCache = {};
  function velvetPattern(ctx) {
    if (velvetPatternCache.p) return velvetPatternCache.p;
    var c = document.createElement("canvas"); c.width = 96; c.height = 96;
    var g = c.getContext("2d");
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 1500; i++) {
      var v = rnd();
      g.fillStyle = v > 0.5 ? "rgba(255,240,210," + (0.05 + rnd() * 0.09).toFixed(3) + ")" : "rgba(0,0,0," + (0.06 + rnd() * 0.12).toFixed(3) + ")";
      g.fillRect(rnd() * 96, rnd() * 96, 1 + rnd() * 1.2, 1 + rnd() * 1.2);
    }
    // faint velvet nap streaks
    g.strokeStyle = "rgba(255,235,200,0.035)"; g.lineWidth = 1;
    for (var s = -96; s < 192; s += 7) { g.beginPath(); g.moveTo(s, 0); g.lineTo(s + 96, 96); g.stroke(); }
    velvetPatternCache.p = ctx.createPattern(c, "repeat");
    return velvetPatternCache.p;
  }

  function foilGradient(ctx, x0, y0, x1, y1, t) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, t.gold2);
    g.addColorStop(0.18, t.gold1);
    g.addColorStop(0.32, "#fffbe8");
    g.addColorStop(0.46, t.gold1);
    g.addColorStop(0.62, t.gold2);
    g.addColorStop(0.78, t.gold1);
    g.addColorStop(0.9, "#fff4c4");
    g.addColorStop(1, t.gold2);
    return g;
  }

  function innerFramePath(ctx, t, x, y, w, h, u, rad) {
    if (t.arch === "temple" || t.arch === "royal") {
      var archH = Math.min(w * 0.26, h * 0.18);
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + archH);
      ctx.quadraticCurveTo(x, y, x + w * 0.5, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + archH);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
    } else {
      ctx.beginPath(); ctx.roundRect(x, y, w, h, rad);
    }
  }

  // Embossed stroke: dark shadow below-right, bright highlight above-left, foil in the middle
  function embossStroke(ctx, buildPath, foil, lw, u, light) {
    ctx.save();
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.translate(u * 0.18, u * 0.22);
    ctx.strokeStyle = light ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)";
    ctx.lineWidth = lw; buildPath(ctx); ctx.stroke();
    ctx.translate(-u * 0.34, -u * 0.4);
    ctx.strokeStyle = light ? "rgba(90,55,10,0.45)" : "rgba(255,246,210,0.42)";
    ctx.lineWidth = lw * 0.8; buildPath(ctx); ctx.stroke();
    ctx.translate(u * 0.16, u * 0.18);
    ctx.strokeStyle = foil;
    ctx.lineWidth = lw; buildPath(ctx); ctx.stroke();
    ctx.restore();
  }

  // Corner filigree drawn in a local frame where +x and +y point into the card
  function filigreeLeaf(ctx, lx, ly, ang, len, wid, foil, light) {
    ctx.save();
    ctx.translate(lx, ly); ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.3, -wid, len * 0.75, -wid * 0.8, len, 0);
    ctx.bezierCurveTo(len * 0.75, wid * 0.8, len * 0.3, wid, 0, 0);
    ctx.closePath();
    ctx.fillStyle = foil;
    ctx.fill();
    ctx.strokeStyle = "rgba(60,30,0,0.45)";
    ctx.lineWidth = Math.max(0.5, len * 0.025);
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(len * 0.12, 0); ctx.lineTo(len * 0.82, 0);
    ctx.strokeStyle = "rgba(255,250,225,0.55)"; ctx.lineWidth = Math.max(0.5, len * 0.03); ctx.stroke();
    ctx.restore();
  }

  function drawCornerFiligree(ctx, px, py, sx, sy, s, foil, u, light) {
    ctx.save();
    ctx.translate(px, py); ctx.scale(sx, sy);
    var lw = Math.max(1.1, s * 0.04);
    function vines(c) {
      c.beginPath();
      c.moveTo(s * 0.2, s * 0.2);
      c.bezierCurveTo(s * 0.8, s * 0.12, s * 1.35, s * 0.1, s * 1.75, s * 0.2);
      c.bezierCurveTo(s * 2.05, s * 0.28, s * 2.05, s * 0.62, s * 1.78, s * 0.64);
      c.bezierCurveTo(s * 1.6, s * 0.65, s * 1.58, s * 0.44, s * 1.74, s * 0.42);
      c.moveTo(s * 0.2, s * 0.2);
      c.bezierCurveTo(s * 0.12, s * 0.8, s * 0.1, s * 1.35, s * 0.2, s * 1.75);
      c.bezierCurveTo(s * 0.28, s * 2.05, s * 0.62, s * 2.05, s * 0.64, s * 1.78);
      c.bezierCurveTo(s * 0.65, s * 1.6, s * 0.44, s * 1.58, s * 0.42, s * 1.74);
      c.moveTo(s * 0.3, s * 0.3);
      c.quadraticCurveTo(s * 0.78, s * 0.5, s * 0.92, s * 0.92);
      c.moveTo(s * 1.05, s * 0.13);
      c.bezierCurveTo(s * 1.1, s * 0.42, s * 1.32, s * 0.5, s * 1.4, s * 0.36);
      c.moveTo(s * 0.13, s * 1.05);
      c.bezierCurveTo(s * 0.42, s * 1.1, s * 0.5, s * 1.32, s * 0.36, s * 1.4);
    }
    embossStroke(ctx, vines, foil, lw, u, light);
    filigreeLeaf(ctx, s * 0.62, s * 0.15, -0.35, s * 0.36, s * 0.1, foil, light);
    filigreeLeaf(ctx, s * 0.15, s * 0.62, Math.PI / 2 + 0.35, s * 0.36, s * 0.1, foil, light);
    filigreeLeaf(ctx, s * 1.42, s * 0.14, 0.25, s * 0.3, s * 0.085, foil, light);
    filigreeLeaf(ctx, s * 0.14, s * 1.42, Math.PI / 2 - 0.25, s * 0.3, s * 0.085, foil, light);
    filigreeLeaf(ctx, s * 0.52, s * 0.52, Math.PI / 4 - 0.55, s * 0.34, s * 0.1, foil, light);
    filigreeLeaf(ctx, s * 0.52, s * 0.52, Math.PI / 4 + 0.55, s * 0.34, s * 0.1, foil, light);
    filigreeLeaf(ctx, s * 0.78, s * 0.78, Math.PI / 4, s * 0.3, s * 0.1, foil, light);
    ctx.save(); ctx.translate(s * 0.26, s * 0.26); ctx.rotate(Math.PI / 4);
    var d = s * 0.34;
    ctx.shadowColor = "rgba(0,0,0,0.55)"; ctx.shadowBlur = u * 1.0; ctx.shadowOffsetY = u * 0.3;
    ctx.fillStyle = foil;
    ctx.fillRect(-d / 2, -d / 2, d, d);
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(255,252,235,0.85)"; ctx.lineWidth = Math.max(0.6, u * 0.12);
    ctx.strokeRect(-d / 2, -d / 2, d, d);
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.beginPath(); ctx.moveTo(-d / 2, -d / 2); ctx.lineTo(d / 2, -d / 2); ctx.lineTo(-d / 2, d / 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(80,45,5,0.45)"; ctx.lineWidth = Math.max(0.5, u * 0.08);
    ctx.strokeRect(-d * 0.24, -d * 0.24, d * 0.48, d * 0.48);
    ctx.restore();
    [[s * 1.74, s * 0.42], [s * 0.42, s * 1.74]].forEach(function (p) {
      var pr = s * 0.06;
      var pg = ctx.createRadialGradient(p[0] - pr * 0.3, p[1] - pr * 0.3, pr * 0.1, p[0], p[1], pr);
      pg.addColorStop(0, "#fffdf2"); pg.addColorStop(1, "#b9852c");
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(p[0], p[1], pr, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  // Side-centre ornaments on the outer border (top, bottom, left, right)
  function drawEdgeOrnament(ctx, cx, cy, angle, s, foil, u, light) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle);
    function curls(c) {
      c.beginPath();
      c.moveTo(-s * 1.3, 0);
      c.bezierCurveTo(-s * 0.9, -s * 0.42, -s * 0.45, -s * 0.36, -s * 0.3, 0);
      c.moveTo(s * 1.3, 0);
      c.bezierCurveTo(s * 0.9, s * 0.42, s * 0.45, s * 0.36, s * 0.3, 0);
      c.moveTo(-s * 0.62, 0);
      c.quadraticCurveTo(-s * 0.95, s * 0.34, -s * 1.2, s * 0.12);
      c.moveTo(s * 0.62, 0);
      c.quadraticCurveTo(s * 0.95, -s * 0.34, s * 1.2, -s * 0.12);
    }
    embossStroke(ctx, curls, foil, Math.max(1, s * 0.07), u, light);
    ctx.save(); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = foil;
    ctx.fillRect(-s * 0.2, -s * 0.2, s * 0.4, s * 0.4);
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fillRect(-s * 0.2, -s * 0.2, s * 0.2, s * 0.2);
    ctx.restore();
    ctx.restore();
  }

  // Elegant divider: thin gold lines fading out, centre flourish
  function drawDivider(ctx, cx, cy, halfW, foil, u, light) {
    ctx.save();
    var lg = ctx.createLinearGradient(cx - halfW, cy, cx + halfW, cy);
    lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(0.25, foil && typeof foil === "string" ? foil : "#e8c474"); lg.addColorStop(0.75, "#e8c474"); lg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.strokeStyle = foil; ctx.lineWidth = Math.max(1, u * 0.2);
    ctx.beginPath(); ctx.moveTo(cx - halfW, cy); ctx.lineTo(cx - u * 3.2, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + u * 3.2, cy); ctx.lineTo(cx + halfW, cy); ctx.stroke();
    function fl(c) {
      c.beginPath();
      c.moveTo(cx - u * 3.0, cy);
      c.bezierCurveTo(cx - u * 2.2, cy - u * 1.1, cx - u * 1.2, cy - u * 0.9, cx - u * 0.9, cy);
      c.moveTo(cx + u * 3.0, cy);
      c.bezierCurveTo(cx + u * 2.2, cy + u * 1.1, cx + u * 1.2, cy + u * 0.9, cx + u * 0.9, cy);
    }
    embossStroke(ctx, fl, foil, Math.max(1, u * 0.2), u, light);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = foil; ctx.fillRect(-u * 0.62, -u * 0.62, u * 1.24, u * 1.24);
    ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fillRect(-u * 0.62, -u * 0.62, u * 0.62, u * 0.62);
    ctx.restore();
    ctx.fillStyle = foil;
    ctx.beginPath(); ctx.arc(cx - u * 3.1, cy, u * 0.26, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + u * 3.1, cy, u * 0.26, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawCoverRect(ctx, img, x, y, w, h, zoom, panX, panY) {
    if (!img) return;
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    var z = zoom || 1;
    var s = Math.max(w / iw, h / ih) * z;
    var dw = iw * s, dh = ih * s;
    var dx = x + (w - dw) / 2 + (panX || 0);
    var dy = y + (h - dh) / 2 + (panY || 0);
    ctx.drawImage(img, dx, dy, dw, dh);
    studio3dFx(ctx, img, x, y, w, h);
  }

  function traceHeroFramePath(ctx, shape, cx, cy, rx, ry) {
    ctx.beginPath();
    if (shape === "circle") {
      var r = Math.min(rx, ry);
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
    } else if (shape === "oval") {
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    } else if (shape === "octagon") {
      var ch = Math.min(rx, ry) * 0.34;
      ctx.moveTo(cx - rx + ch, cy - ry);
      ctx.lineTo(cx + rx - ch, cy - ry);
      ctx.lineTo(cx + rx, cy - ry + ch);
      ctx.lineTo(cx + rx, cy + ry - ch);
      ctx.lineTo(cx + rx - ch, cy + ry);
      ctx.lineTo(cx - rx + ch, cy + ry);
      ctx.lineTo(cx - rx, cy + ry - ch);
      ctx.lineTo(cx - rx, cy - ry + ch);
      ctx.closePath();
    } else if (shape === "plaque") {
      var rr = Math.min(rx, ry) * 0.18;
      ctx.roundRect(cx - rx, cy - ry, rx * 2, ry * 2, rr);
    } else if (shape === "portal") {
      var pr = rx * 0.96;
      var topY = cy - ry, botY = cy + ry, archMid = topY + pr;
      ctx.moveTo(cx - rx, botY);
      ctx.lineTo(cx - rx, archMid);
      ctx.arc(cx, archMid, rx, Math.PI, 0, false);
      ctx.lineTo(cx + rx, botY);
      ctx.closePath();
    } else {
      // "arch": Royal Mughal / South Indian ogee temple arch
      var top = cy - ry, bot = cy + ry;
      var shoulder = top + ry * 0.72;
      ctx.moveTo(cx - rx, bot - rx * 0.14);
      ctx.quadraticCurveTo(cx - rx, bot, cx - rx * 0.86, bot);
      ctx.lineTo(cx + rx * 0.86, bot);
      ctx.quadraticCurveTo(cx + rx, bot, cx + rx, bot - rx * 0.14);
      ctx.lineTo(cx + rx, shoulder);
      ctx.bezierCurveTo(cx + rx, top + ry * 0.24, cx + rx * 0.36, top + ry * 0.16, cx, top);
      ctx.bezierCurveTo(cx - rx * 0.36, top + ry * 0.16, cx - rx, top + ry * 0.24, cx - rx, shoulder);
      ctx.closePath();
    }
  }

  function drawCoverInShape(ctx, img, shape, cx, cy, rx, ry) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    var crop = (state.upload !== null && img === cachedPhotoImg) ? state.crop : { zoom: 1, x: 0, y: 0 };
    var bw = rx * 2, bh = ry * 2;
    var s = Math.max(bw / iw, bh / ih) * (crop.zoom || 1), dw = iw * s, dh = ih * s;
    var maxX = Math.max(0, (dw - bw) / 2), maxY = Math.max(0, (dh - bh) / 2);
    var ox = Math.max(-maxX, Math.min(maxX, (crop.x || 0) * bw));
    var oy = Math.max(-maxY, Math.min(maxY, (crop.y || 0) * bh));
    ctx.save();
    traceHeroFramePath(ctx, shape, cx, cy, rx, ry);
    ctx.clip();
    if (state.bgRemoved && state.bgHalo && img === cachedPhotoImg) {
      var aura = ctx.createRadialGradient(cx, cy - ry * 0.1, rx * 0.1, cx, cy, Math.max(rx, ry) * 1.1);
      aura.addColorStop(0, "rgba(255, 232, 175, 0.45)");
      aura.addColorStop(0.6, "rgba(210, 152, 58, 0.18)");
      aura.addColorStop(1, "rgba(18, 8, 12, 0.45)");
      ctx.fillStyle = aura;
      ctx.fillRect(cx - rx, cy - ry, bw, bh);
    }
    ctx.drawImage(img, cx - dw / 2 + ox, cy - dh / 2 + oy, dw, dh);
    // Warm cinematic edge lighting & subtle vignette so the portrait sits naturally inside the scene
    var iv = ctx.createRadialGradient(cx, cy - ry * 0.08, Math.min(rx, ry) * 0.55, cx, cy, Math.max(rx, ry) * 1.08);
    iv.addColorStop(0, "rgba(255, 235, 200, 0.04)");
    iv.addColorStop(0.72, "rgba(0, 0, 0, 0)");
    iv.addColorStop(1, "rgba(18, 8, 4, 0.46)");
    ctx.fillStyle = iv;
    ctx.fillRect(cx - rx, cy - ry, bw, bh);
    studio3dFx(ctx, img, cx - rx, cy - ry, bw, bh);
    ctx.restore();
  }

  // Sculpted 3D Hero Portrait Frame with scene-matched rim glow, multi-bevel brushed gold & moving specular sheen
  function drawJewelPhoto(ctx, img, cx, cy, rx, ry, shape, t, foil, u, tSec, light) {
    ctx.save();
    var rimR = Math.max(rx, ry);

    // 1. Ambient scene rim-glow behind frame
    ctx.save();
    ctx.globalCompositeOperation = light ? "source-over" : "lighter";
    var glow = ctx.createRadialGradient(cx, cy, rimR * 0.65, cx, cy, rimR * 1.48);
    glow.addColorStop(0, light ? "rgba(210,160,72,0.22)" : "rgba(255,214,128,0.34)");
    glow.addColorStop(0.55, light ? "rgba(210,160,72,0.06)" : "rgba(235,155,65,0.10)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy, rimR * 1.48, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 2. Subtle sunburst rays for Diwali/Pongal medallion/heritage styles
    if (shape === "circle") {
      ctx.save();
      ctx.globalAlpha = light ? 0.35 : 0.45;
      ctx.strokeStyle = foil;
      ctx.lineWidth = Math.max(0.8, u * 0.14);
      var rot = tSec * 0.08;
      for (var k = 0; k < 48; k++) {
        var a = rot + (k / 48) * Math.PI * 2;
        var r1 = rx * 1.07, r2 = rx * (k % 2 ? 1.15 : 1.24);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Deep 3D cast shadow behind the sculpted frame
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.78)";
    ctx.shadowBlur = u * 4.8;
    ctx.shadowOffsetY = u * 1.8;
    traceHeroFramePath(ctx, shape, cx, cy, rx * 1.055, ry * 1.055);
    var bevel = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
    bevel.addColorStop(0, "#fff8df");
    bevel.addColorStop(0.22, t.gold1);
    bevel.addColorStop(0.48, "#8e5c14");
    bevel.addColorStop(0.72, t.gold1);
    bevel.addColorStop(0.88, "#fff5cf");
    bevel.addColorStop(1, t.gold2);
    ctx.fillStyle = bevel;
    ctx.fill();
    ctx.restore();

    // 4. Recessed dark antique channel between outer bezel and inner photo rim
    ctx.save();
    traceHeroFramePath(ctx, shape, cx, cy, rx * 1.018, ry * 1.018);
    ctx.fillStyle = light ? "#5e3c14" : "#221008";
    ctx.fill();
    ctx.restore();

    // 5. Hero Photo clipped into the sculpted frame
    drawCoverInShape(ctx, img, shape, cx, cy, rx * 0.985, ry * 0.985);

    // 6. Crisp inner brushed-gold rim + outer specular highlight
    ctx.save();
    traceHeroFramePath(ctx, shape, cx, cy, rx * 0.988, ry * 0.988);
    ctx.strokeStyle = bevel;
    ctx.lineWidth = Math.max(1.4, u * 0.42);
    ctx.stroke();

    traceHeroFramePath(ctx, shape, cx, cy, rx * 1.055, ry * 1.055);
    ctx.strokeStyle = "rgba(255,250,226,0.72)";
    ctx.lineWidth = Math.max(0.8, u * 0.16);
    ctx.stroke();
    ctx.restore();

    // 7. Moving metallic light sheen sweeping across the gold bezel
    ctx.save();
    traceHeroFramePath(ctx, shape, cx, cy, rx * 1.06, ry * 1.06);
    ctx.clip();
    var shP = ((tSec * 0.35) % 2.2) - 0.5;
    var sx = cx - rx * 1.4 + shP * rx * 2.8;
    var shg = ctx.createLinearGradient(sx - rx * 0.28, cy - ry, sx + rx * 0.28, cy + ry);
    shg.addColorStop(0, "rgba(255,255,255,0)");
    shg.addColorStop(0.5, "rgba(255,250,225,0.22)");
    shg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = shg;
    ctx.fillRect(cx - rx * 1.2, cy - ry * 1.2, rx * 2.4, ry * 2.4);
    ctx.restore();

    // 8. Delicate royal crown jewel dot at top apex (for arch/oval/portal)
    if (shape === "arch" || shape === "oval" || shape === "portal") {
      var apexY = cy - ry * 1.06;
      ctx.save();
      ctx.translate(cx, apexY);
      ctx.rotate(Math.PI / 4);
      var ds = u * 0.95;
      ctx.fillStyle = "#fff7d6";
      ctx.shadowColor = "rgba(255,220,130,0.85)";
      ctx.shadowBlur = u * 1.4;
      ctx.fillRect(-ds, -ds, ds * 2, ds * 2);
      ctx.restore();
    }

    ctx.restore();
  }

  function drawLuxuryOrnamentDivider(ctx, cx, cy, halfW, foil, u, light) {
    ctx.save();
    var grad = ctx.createLinearGradient(cx - halfW, cy, cx + halfW, cy);
    grad.addColorStop(0, "rgba(250,225,156,0)");
    grad.addColorStop(0.25, light ? "#a8701a" : "#fae19c");
    grad.addColorStop(0.5, light ? "#c98b2c" : "#fff7dc");
    grad.addColorStop(0.75, light ? "#a8701a" : "#fae19c");
    grad.addColorStop(1, "rgba(250,225,156,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(1, u * 0.22);
    ctx.beginPath();
    ctx.moveTo(cx - halfW, cy);
    ctx.lineTo(cx - u * 1.6, cy);
    ctx.moveTo(cx + u * 1.6, cy);
    ctx.lineTo(cx + halfW, cy);
    ctx.stroke();

    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    var d = u * 0.72;
    ctx.fillStyle = light ? "#a8701a" : "#fff4cc";
    ctx.fillRect(-d, -d, d * 2, d * 2);
    ctx.restore();
  }

  /* Draw luxury cinematic 3D invitation card interior into (x, y, w, h) */
  function drawInvitationCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic) {
    var t = currentTpl(), occ = currentOcc();
    var isInvite = state.section === "invite";
    var hasPhoto = photoImg !== null;
    var u = (wide ? Math.min(w, h * 1.45) : w) / 100;
    var sceneKey = currentSceneKey();
    // Housewarming keeps its rich dark doorway scene even on the ivory template (no pale fog)
    var premLight = t.id === "ivory-gold" && sceneKey !== "housewarming";
    var sceneImg = getCachedSceneImg();

    // Distinct composition profile per occasion
    var compMap = {
      wedding:      { shape: "arch",    heroY: 0.34, rx: 0.235, ry: 0.275, topTitle: true,  scrimStart: 0.42 },
      diwali:       { shape: "circle",  heroY: 0.33, rx: 0.225, ry: 0.225, topTitle: true,  scrimStart: 0.40 },
      pongal:       { shape: "arch",    heroY: 0.35, rx: 0.230, ry: 0.255, topTitle: true,  scrimStart: 0.44 },
      birthday:     { shape: "octagon", heroY: 0.34, rx: 0.230, ry: 0.255, topTitle: true,  scrimStart: 0.42 },
      anniversary:  { shape: "oval",    heroY: 0.34, rx: 0.225, ry: 0.275, topTitle: true,  scrimStart: 0.42 },
      housewarming: { shape: "portal",  heroY: 0.35, rx: 0.235, ry: 0.260, topTitle: true,  scrimStart: 0.43 }
    };
    var comp = compMap[sceneKey] || compMap.wedding;

    ctx.save();
    // Deep 3D card elevation drop shadow
    ctx.shadowColor = "rgba(0, 0, 0, 0.82)";
    ctx.shadowBlur = u * 6.0;
    ctx.shadowOffsetY = u * 2.6;

    var rad = u * 2.8;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, rad);
    ctx.fillStyle = t.card2;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.clip();

    // 1. Full-bleed Original Cinematic Scenic Background (with gentle 3D Ken Burns & parallax)
    if (sceneImg) {
      var kbZoom = isStatic ? 1.03 : (1.05 + 0.03 * Math.sin(tSec * 0.42));
      var px = isStatic ? 0 : Math.sin(tSec * 0.45) * w * 0.014;
      var py = isStatic ? 0 : Math.cos(tSec * 0.38) * h * 0.010;
      drawCoverRect(ctx, sceneImg, x, y, w, h, kbZoom, px, py);
    } else {
      var cg = ctx.createRadialGradient(x + w * 0.5, y + h * 0.3, 0, x + w * 0.5, y + h * 0.45, Math.max(w, h) * 0.8);
      cg.addColorStop(0, t.card1); cg.addColorStop(1, t.card2);
      ctx.fillStyle = cg;
      ctx.fillRect(x, y, w, h);
    }

    // 2. Template-specific Cinematic Color Grade (keeps rich photography while differentiating all 6 themes!)
    ctx.save();
    if (premLight) {
      // Warm champagne-ivory pearl atmosphere for Ivory Gold — crisp contrast at top & bottom while scene glows through middle
      var lightGrade = ctx.createLinearGradient(x, y, x, y + h);
      lightGrade.addColorStop(0, "rgba(255, 248, 234, 0.82)");
      lightGrade.addColorStop(0.18, "rgba(255, 246, 226, 0.56)");
      lightGrade.addColorStop(0.36, "rgba(255, 246, 224, 0.16)");
      lightGrade.addColorStop(0.56, "rgba(252, 239, 210, 0.62)");
      lightGrade.addColorStop(0.74, "rgba(255, 248, 232, 0.90)");
      lightGrade.addColorStop(1, "rgba(246, 230, 198, 0.95)");
      ctx.fillStyle = lightGrade;
      ctx.fillRect(x, y, w, h);
    } else {
      // Rich tinted multiply veil matching the template palette
      var tintAlpha = t.id === "royal-crimson" ? 0.20 : 0.32;
      ctx.globalCompositeOperation = "color";
      ctx.globalAlpha = tintAlpha;
      ctx.fillStyle = t.card1;
      ctx.fillRect(x, y, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;

      // Upper soft readability mist behind title + deep velvety lower stage for typography
      var topScrim = ctx.createLinearGradient(x, y, x, y + h * 0.28);
      topScrim.addColorStop(0, "rgba(8, 3, 6, 0.62)");
      topScrim.addColorStop(0.65, "rgba(8, 3, 6, 0.26)");
      topScrim.addColorStop(1, "rgba(8, 3, 6, 0)");
      ctx.fillStyle = topScrim;
      ctx.fillRect(x, y, w, h * 0.28);

      var botScrim = ctx.createLinearGradient(x, y + h * comp.scrimStart, x, y + h);
      botScrim.addColorStop(0, "rgba(10, 4, 8, 0)");
      botScrim.addColorStop(0.28, "rgba(10, 4, 8, 0.52)");
      botScrim.addColorStop(0.68, "rgba(10, 4, 8, 0.72)");
      botScrim.addColorStop(1, "rgba(6, 2, 5, 0.64)");
      ctx.fillStyle = botScrim;
      ctx.fillRect(x, y + h * comp.scrimStart, w, h * (1 - comp.scrimStart));

      // Subtle template-hue bottom glow so each theme feels unmistakably distinct
      var hueGlow = ctx.createRadialGradient(x + w * 0.5, y + h * 0.82, 0, x + w * 0.5, y + h * 0.82, w * 0.72);
      hueGlow.addColorStop(0, t.card1);
      hueGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = hueGlow;
      ctx.fillRect(x, y + h * 0.45, w, h * 0.55);
      ctx.globalAlpha = 1;
    }
    ctx.restore();

    // 3. Soft cinematic edge vignette for 3D depth
    var vig = ctx.createRadialGradient(x + w * 0.5, y + h * 0.36, Math.min(w, h) * 0.22, x + w * 0.5, y + h * 0.48, Math.max(w, h) * 0.76);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, premLight ? "rgba(85, 52, 16, 0.28)" : "rgba(0, 0, 0, 0.52)");
    ctx.fillStyle = vig;
    ctx.fillRect(x, y, w, h);

    // 4. Refined Architectural Gold Hairline Frame (sculpted, never cluttered)
    var gg = foilGradient(ctx, x, y, x + w, y + h, t);
    var pad = u * 2.4;
    ctx.save();
    // Outer metallic rim
    ctx.strokeStyle = gg;
    ctx.lineWidth = Math.max(1.6, u * 0.55);
    ctx.beginPath(); ctx.roundRect(x + pad * 0.45, y + pad * 0.45, w - pad * 0.9, h - pad * 0.9, rad * 0.9); ctx.stroke();
    // Fine inner hairline inset
    ctx.globalAlpha = 0.68;
    ctx.lineWidth = Math.max(0.8, u * 0.18);
    ctx.beginPath(); ctx.roundRect(x + pad * 1.15, y + pad * 1.15, w - pad * 2.3, h - pad * 2.3, rad * 0.72); ctx.stroke();
    // Minimal sculpted corner L-filigree accents
    var ca = u * 4.5, cp = pad * 1.15;
    ctx.globalAlpha = 0.9;
    ctx.lineWidth = Math.max(1.3, u * 0.36);
    [
      [x + cp, y + cp, 1, 1],
      [x + w - cp, y + cp, -1, 1],
      [x + cp, y + h - cp, 1, -1],
      [x + w - cp, y + h - cp, -1, -1]
    ].forEach(function (c) {
      ctx.beginPath();
      ctx.moveTo(c[0], c[1] + c[3] * ca);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(c[0] + c[2] * ca, c[1]);
      ctx.stroke();
    });
    ctx.restore();

    // 5. Typography blocks
    var inkMain = premLight ? "#2a1506" : "#fff8eb";
    var inkGold = premLight ? "#8f550d" : t.gold1;
    var blocks = [];
    if (occ.subtitle) {
      blocks.push({ role: "subtitle", text: "✦  " + occ.subtitle + "  ✦", size: (wide ? 2.6 : 2.95) * u, weight: "600", color: inkGold, font: FONT_SANS, gap: 0.9 * u });
    }
    blocks.push({ role: "title", text: occ.title, size: (wide ? 5.2 : 5.9) * u, weight: "700", color: inkMain, font: FONT_SERIF, goldTitle: true, gap: 1.5 * u });
    if (state.to.trim()) {
      blocks.push({ role: "names", text: state.to, size: (isInvite ? 5.9 : 5.1) * u, weight: "700", color: inkGold, font: FONT_SERIF, gap: 1.4 * u });
    }
    if (isInvite && (state.when.trim() || state.place.trim())) {
      var wl = state.when.trim() && state.place.trim() ? state.when + "  ·  " + state.place : state.when + state.place;
      blocks.push({ role: "when", text: wl, size: 3.35 * u, weight: "600", color: inkMain, font: FONT_SANS, pill: true, gap: 1.6 * u });
    }
    var msg = currentMessage();
    if (msg.trim()) {
      blocks.push({ role: "message", text: msg, size: 3.3 * u, weight: "500", color: inkMain, font: FONT_SANS, gap: 1.6 * u });
    }
    if (state.from.trim()) {
      blocks.push({ role: "from", text: isInvite ? state.from : withLovePrefix() + state.from, size: 3.25 * u, weight: "600", color: inkGold, font: FONT_SERIF, italic: true, gap: 0 });
    }

    var tx = state.text || {};
    var txScale = tx.scale || 1;
    var txFont = "";
    for (var fi = 0; fi < TEXT_FONTS.length; fi++) if (TEXT_FONTS[fi].id === tx.font) txFont = TEXT_FONTS[fi].css;
    blocks.forEach(function (b) {
      b.size *= txScale;
      if (txFont) b.font = txFont;
      if (b.role === "title" && tx.title) { b.color = tx.title; b.goldTitle = false; }
      if ((b.role === "names" || b.role === "from") && tx.names) b.color = tx.names;
      if (b.role === "message" && tx.message) b.color = tx.message;
    });

    function fontStr(b) { return (b.italic ? "italic " : "") + b.weight + " " + b.size + "px " + b.font; }
    function measureList(list, maxW) {
      var totalH = 0;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        ctx.font = fontStr(b);
        totalH += wrapText(ctx, b.text, maxW).length * b.size * 1.35 + b.gap + (b.pill ? u * 1.5 : 0);
      }
      return totalH;
    }
    function shrinkList(list, availH, maxW) {
      var totalH = measureList(list, maxW);
      if (totalH <= availH || totalH <= 0) return;
      var k = availH / totalH;
      for (var i = 0; i < list.length; i++) { list[i].size *= k; list[i].gap *= k; }
    }

    var blockCursor = 0;
    function drawBlockList(list, cx, startY, maxW, isStaticMode) {
      var cy = startY;
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      var fx = state.letterFx || "mega";
      var revealBase = (state.reveal === "float" || isStaticMode) ? 0.12 : 1.3;

      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        var bIdx = blockCursor++;
        ctx.font = fontStr(b);
        var lines = wrapText(ctx, b.text, maxW);
        var blockStart = revealBase + bIdx * 0.52;
        var pillAlpha = isStaticMode ? 1 : easeOutCubic((tSec - blockStart) / 0.55);

        if (b.pill) {
          var pw = Math.min(maxW, ctx.measureText(lines[0] || "").width + u * 6.5);
          var ph = lines.length * b.size * 1.35 + u * 1.4;
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, pillAlpha));
          ctx.fillStyle = premLight ? "rgba(255, 250, 238, 0.85)" : "rgba(16, 8, 10, 0.62)";
          ctx.strokeStyle = premLight ? "#a66c18" : t.gold1;
          ctx.lineWidth = Math.max(1, u * 0.24);
          ctx.beginPath(); ctx.roundRect(cx - pw / 2, cy - u * 0.35, pw, ph, ph / 2); ctx.fill(); ctx.stroke();
          // Subtle inner gold accent dots at left & right of plaque
          ctx.fillStyle = premLight ? "#a66c18" : t.gold1;
          ctx.beginPath(); ctx.arc(cx - pw / 2 + u * 1.6, cy - u * 0.35 + ph / 2, u * 0.32, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(cx + pw / 2 - u * 1.6, cy - u * 0.35 + ph / 2, u * 0.32, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          cy += u * 0.35;
        }

        var fillStyle = b.color;
        if (b.role === "names" && !tx.names) {
          var ng = ctx.createLinearGradient(cx, cy, cx, cy + b.size * lines.length * 1.3);
          if (premLight) {
            ng.addColorStop(0, "#5e3307"); ng.addColorStop(0.5, "#9c6010"); ng.addColorStop(1, "#4e2805");
          } else {
            ng.addColorStop(0, "#fffbe8"); ng.addColorStop(0.4, "#fae095"); ng.addColorStop(0.75, "#d89c34"); ng.addColorStop(1, "#fff2c2");
          }
          fillStyle = ng;
        }
        if (b.goldTitle && !tx.title) {
          var tg = ctx.createLinearGradient(cx, cy, cx, cy + b.size * lines.length * 1.3);
          if (premLight) {
            tg.addColorStop(0, "#3d1e05"); tg.addColorStop(0.55, "#874f0b"); tg.addColorStop(1, "#2c1404");
          } else {
            tg.addColorStop(0, "#ffffff"); tg.addColorStop(0.45, "#fff2cc"); tg.addColorStop(0.85, t.gold1); tg.addColorStop(1, "#d69b36");
          }
          fillStyle = tg;
        }

        var isHero = b.goldTitle || b.role === "names";
        for (var j = 0; j < lines.length; j++) {
          var lineStart = blockStart + j * 0.20;
          var l3Here = active3DForRole(b.role);
          if (l3Here) draw3DLineEntry(ctx, lines[j], cx, cy, b.size, l3Here, u, tSec, lineStart, isStaticMode);
          else drawKineticTamilLine(ctx, lines[j], cx, cy, b.size, fillStyle, t, u, tSec, lineStart, isHero, isStaticMode, fx, bIdx * 17 + j * 7, premLight);
          cy += b.size * 1.35;
        }
        cy += b.gap + (b.pill ? u * 0.85 : 0);
      }
      return cy;
    }

    applyDesignerType(blocks);
    var headCount = occ.subtitle ? 2 : 1;
    var headBlocks = blocks.slice(0, headCount);
    var bodyBlocks = blocks.slice(headCount);

    if (wide) {
      var left = x + w * 0.06, right = x + w * 0.94, textLeft = left;
      if (hasPhoto) {
        var prx = Math.min(w * 0.19, h * 0.34);
        var pry = comp.shape === "circle" ? prx : prx * 1.15;
        var pcx = left + prx + w * 0.02, pcy = y + h * 0.5;
        drawJewelPhoto(ctx, photoImg, pcx, pcy, prx, pry, comp.shape, t, gg, u, tSec, premLight);
        textLeft = pcx + prx + w * 0.045;
      }
      var tw = right - textLeft;
      shrinkList(blocks, h * 0.78, tw * 0.94);
      var th = measureList(blocks, tw * 0.94);
      drawBlockList(blocks, textLeft + tw / 2, y + (h - th) / 2, tw * 0.94, !!isStatic);
    } else {
      var maxW = w * 0.84;
      // Top header zone (centered nicely if no photo, or crowning the hero photo)
      var headY = hasPhoto ? (y + h * 0.062) : (y + h * 0.24);
      shrinkList(headBlocks, h * 0.16, maxW);
      var afterHeadY = drawBlockList(headBlocks, x + w / 2, headY, maxW, !!isStatic);

      // Large Hero Photo with sculpted occasion-specific gold frame
      var bodyStartY = afterHeadY + (hasPhoto ? u * 2.0 : u * 5.0);
      if (hasPhoto) {
        var prxP = w * comp.rx * 1.2;
        var pryP = (comp.shape === "circle" ? prxP : w * comp.ry * 1.2);
        // Clamp hero photo nicely in vertical space between header and lower typography
        var maxPry = h * 0.215;
        if (pryP > maxPry) {
          var rScale = maxPry / pryP;
          pryP *= rScale;
          prxP *= rScale;
        }
        var pcyP = Math.max(afterHeadY + pryP + u * 2.2, y + h * comp.heroY);
        drawJewelPhoto(ctx, photoImg, x + w / 2, pcyP, prxP, pryP, comp.shape, t, gg, u, tSec, premLight);
        bodyStartY = pcyP + pryP + u * 4.4;
      }

      // Delicate gold divider above names/body
      drawLuxuryOrnamentDivider(ctx, x + w / 2, bodyStartY - u * 2.0, w * 0.24, gg, u, premLight);

      var availBodyH = (y + h - u * 8.2) - bodyStartY;
      shrinkList(bodyBlocks, Math.max(h * 0.22, availBodyH), maxW);
      var endBodyY = drawBlockList(bodyBlocks, x + w / 2, bodyStartY, maxW, !!isStatic);
      if (endBodyY < y + h - u * 7.5) {
        drawLuxuryOrnamentDivider(ctx, x + w / 2, endBodyY + u * 1.8, w * 0.14, gg, u * 0.85, premLight);
      }
    }

    // Subtle cinematic diagonal gold light sweep across the card
    var sweepCycle = ((tSec * 0.28) % 2.0) - 0.4;
    var sx = x + sweepCycle * (w + h);
    var sg = ctx.createLinearGradient(sx - w * 0.22, y, sx + w * 0.22, y + h);
    sg.addColorStop(0, "rgba(255, 245, 215, 0)");
    sg.addColorStop(0.5, "rgba(255, 243, 205, 0.11)");
    sg.addColorStop(1, "rgba(255, 245, 215, 0)");
    ctx.fillStyle = sg;
    ctx.fillRect(x, y, w, h);

    if (hasWatermark()) {
      ctx.font = "600 " + (2.15 * u) + "px " + FONT_SANS;
      ctx.fillStyle = premLight ? "#7a4c14" : t.gold1;
      ctx.globalAlpha = 0.72;
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.fillText("Wishora · JMR Apps", x + w / 2, y + h - pad * 1.55);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  /* Draw 3D Opening Luxury Envelope over/around the card */
  function draw3DEnvelopeReveal(ctx, W, H, tSec, photoImg, wide) {
    var t = currentTpl(), occ = currentOcc();
    var pOpen = easeInOutCubic(tSec / 1.15);          // 0 -> 1: flap opens in 3D
    var pRise = easeOutCubic((tSec - 0.65) / 1.45);   // 0 -> 1: card rises out & expands
    var pFadeEnv = easeInOutCubic((tSec - 1.75) / 0.75); // 0 -> 1: envelope recedes away

    var cardW = W * (0.76 + 0.14 * pRise);
    var cardH = H * (0.76 + 0.14 * pRise);
    var envW = W * 0.82;
    var envH = H * (wide ? 0.56 : 0.44);
    var envX = (W - envW) / 2;
    var envY = H * 0.52 - envH * 0.42 + pFadeEnv * H * 0.55;

    // 1) Envelope back inside
    if (pFadeEnv < 0.99) {
      ctx.save();
      ctx.globalAlpha = 1 - pFadeEnv;
      ctx.fillStyle = t.env2;
      ctx.strokeStyle = t.gold1;
      ctx.lineWidth = Math.max(1.5, W * 0.004);
      ctx.beginPath(); ctx.roundRect(envX, envY, envW, envH, W * 0.02); ctx.fill(); ctx.stroke();

      // Top flap when OPEN (behind card, flipped upward in 3D)
      if (pOpen > 0.5) {
        var flapH = envH * 0.52 * Math.sin((pOpen - 0.5) * Math.PI);
        ctx.fillStyle = t.env1;
        ctx.beginPath();
        ctx.moveTo(envX, envY);
        ctx.lineTo(envX + envW / 2, envY - flapH);
        ctx.lineTo(envX + envW, envY);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // 2) Rising Invitation Card with 3D perspective scale
    var cardX = (W - cardW) / 2;
    var cardYStart = envY + envH * 0.15;
    var cardYEnd = (H - cardH) / 2;
    var cardY = cardYStart + (cardYEnd - cardYStart) * pRise;
    if (pRise > 0.02) {
      ctx.save();
      // Clip card inside envelope pocket only while rising early
      if (pFadeEnv < 0.85) {
        ctx.beginPath();
        ctx.rect(0, 0, W, envY + envH * (1 - pFadeEnv * 0.2) + H * pFadeEnv);
        ctx.clip();
      }
      // Subtle 3D tilt during float
      var sway = pRise >= 0.99 ? Math.sin((tSec - 2.1) * 1.1) * 0.015 : 0;
      ctx.translate(W / 2, H / 2);
      ctx.transform(1 - Math.abs(sway), sway * 0.4, -sway * 0.2, 1, 0, Math.sin(tSec * 1.4) * H * 0.004 * pRise);
      ctx.translate(-W / 2, -H / 2);
      drawInvitationCard(ctx, cardX, cardY, cardW, cardH, tSec, photoImg, wide);
      ctx.restore();
    }

    // 3) Envelope front pocket + closing flap + wax seal
    if (pFadeEnv < 0.99) {
      ctx.save();
      ctx.globalAlpha = 1 - pFadeEnv;
      var eg = ctx.createLinearGradient(envX, envY, envX + envW, envY + envH);
      eg.addColorStop(0, t.env1); eg.addColorStop(1, t.env2);
      ctx.fillStyle = eg;
      ctx.strokeStyle = t.gold1;
      ctx.lineWidth = Math.max(1.5, W * 0.004);

      // Left & right & bottom triangular pocket folds
      ctx.beginPath();
      ctx.moveTo(envX, envY);
      ctx.lineTo(envX + envW * 0.5, envY + envH * 0.52);
      ctx.lineTo(envX + envW, envY);
      ctx.lineTo(envX + envW, envY + envH);
      ctx.lineTo(envX, envY + envH);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Gold V-trim
      ctx.beginPath();
      ctx.moveTo(envX, envY + envH);
      ctx.lineTo(envX + envW * 0.5, envY + envH * 0.46);
      ctx.lineTo(envX + envW, envY + envH);
      ctx.stroke();

      // Top flap when CLOSED (in front of card, folding upward in 3D)
      if (pOpen <= 0.5) {
        var flapDown = envH * 0.56 * Math.cos(pOpen * Math.PI);
        ctx.fillStyle = t.env1;
        ctx.beginPath();
        ctx.moveTo(envX, envY);
        ctx.lineTo(envX + envW * 0.5, envY + flapDown);
        ctx.lineTo(envX + envW, envY);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Gold Wax Seal
        var sealY = envY + flapDown;
        var sealR = W * 0.075;
        var sg = ctx.createRadialGradient(envX + envW * 0.5 - sealR * 0.3, sealY - sealR * 0.3, sealR * 0.1, envX + envW * 0.5, sealY, sealR);
        sg.addColorStop(0, "#fff5cc"); sg.addColorStop(0.5, t.gold1); sg.addColorStop(1, t.gold2);
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(envX + envW * 0.5, sealY, sealR, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = t.env2;
        ctx.font = "700 " + (sealR * 0.95) + "px " + FONT_SERIF;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(occ.motif, envX + envW * 0.5, sealY + sealR * 0.05);
      }
      ctx.restore();
    }
  }

  /* Draw 3D Velvet Curtain Reveal */
  function draw3DCurtainReveal(ctx, W, H, tSec, photoImg, wide) {
    var t = currentTpl();
    var p = easeInOutCubic(tSec / 1.9);
    var scale = 0.86 + 0.04 * p;
    var cw = W * scale, ch = H * scale;
    drawInvitationCard(ctx, (W - cw) / 2, (H - ch) / 2, cw, ch, tSec, photoImg, wide);

    if (p < 0.99) {
      var half = (W / 2) * (1 - p);
      for (var side = 0; side < 2; side++) {
        ctx.save();
        var sx = side === 0 ? 0 : W - half;
        var g = ctx.createLinearGradient(sx, 0, sx + half, 0);
        g.addColorStop(0, t.env2);
        g.addColorStop(0.35, t.env1);
        g.addColorStop(0.7, t.env2);
        g.addColorStop(1, t.env1);
        ctx.fillStyle = g;
        ctx.fillRect(sx, 0, half, H);
        // Gold tassel trim edge
        ctx.fillStyle = t.gold1;
        var edgeX = side === 0 ? half - W * 0.012 : sx;
        ctx.fillRect(edgeX, 0, W * 0.012, H);
        ctx.restore();
      }
    }
  }

  /* ========== ADDITIONAL FULL-SCREEN ASIAN ANIMATED CRYSTAL RENDERER ========== */
  function drawCrystalStar(ctx, x, y, r, alpha, tint) {
    if (alpha < 0.04) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha;
    var rg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.7);
    rg.addColorStop(0, "rgba(255,255,255,1)");
    rg.addColorStop(0.35, tint || "rgba(175,238,255,0.75)");
    rg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r * 0.13, -r * 0.13);
    ctx.lineTo(r, 0); ctx.lineTo(r * 0.13, r * 0.13);
    ctx.lineTo(0, r); ctx.lineTo(-r * 0.13, r * 0.13);
    ctx.lineTo(-r, 0); ctx.lineTo(-r * 0.13, -r * 0.13);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawFacetedShard(ctx, x, y, rx, ry, rot, tSec, phase, prismColors) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    var lightAng = tSec * 1.3 + phase;
    var pts = [
      [0, -ry],
      [rx, -ry * 0.16],
      [rx * 0.72, ry * 0.56],
      [0, ry],
      [-rx * 0.72, ry * 0.56],
      [-rx, -ry * 0.16]
    ];
    var apex = [Math.cos(lightAng) * rx * 0.24, Math.sin(lightAng) * ry * 0.18];

    ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < pts.length; i++) {
      var p1 = pts[i], p2 = pts[(i + 1) % pts.length];
      var midAng = Math.atan2((p1[1] + p2[1]) * 0.5 - apex[1], (p1[0] + p2[0]) * 0.5 - apex[0]);
      var lit = 0.5 + 0.5 * Math.cos(midAng - lightAng);
      var col = prismColors[i % prismColors.length];
      ctx.beginPath();
      ctx.moveTo(apex[0], apex[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.globalAlpha = 0.14 + lit * 0.36;
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255," + (0.28 + lit * 0.52) + ")";
      ctx.lineWidth = Math.max(0.7, Math.min(rx, ry) * 0.045);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var j = 1; j < pts.length; j++) ctx.lineTo(pts[j][0], pts[j][1]);
    ctx.closePath();
    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(0.9, Math.min(rx, ry) * 0.06);
    ctx.stroke();
    ctx.restore();
  }

  function drawCrystalEdgeArchitecture(ctx, x, y, w, h, u, tSec, prismColors) {
    ctx.save();
    var clusters = [
      { cx: x + w * 0.03, cy: y + h * 0.04, rx: u * 4.2, ry: u * 11.5, rot: 0.42, ph: 0.2 },
      { cx: x + w * 0.09, cy: y + h * 0.015, rx: u * 2.8, ry: u * 7.8, rot: 0.72, ph: 1.1 },
      { cx: x + w * 0.97, cy: y + h * 0.04, rx: u * 4.2, ry: u * 11.5, rot: -0.42, ph: 2.3 },
      { cx: x + w * 0.91, cy: y + h * 0.015, rx: u * 2.8, ry: u * 7.8, rot: -0.72, ph: 3.1 },
      { cx: x + w * 0.025, cy: y + h * 0.95, rx: u * 4.6, ry: u * 12.2, rot: -0.38, ph: 1.7 },
      { cx: x + w * 0.095, cy: y + h * 0.985, rx: u * 3.0, ry: u * 8.0, rot: -0.68, ph: 4.0 },
      { cx: x + w * 0.975, cy: y + h * 0.95, rx: u * 4.6, ry: u * 12.2, rot: 0.38, ph: 2.9 },
      { cx: x + w * 0.905, cy: y + h * 0.985, rx: u * 3.0, ry: u * 8.0, rot: 0.68, ph: 5.1 }
    ];
    for (var i = 0; i < clusters.length; i++) {
      var c = clusters[i];
      var breathe = Math.sin(tSec * 0.9 + c.ph) * 0.035;
      drawFacetedShard(ctx, c.cx, c.cy, c.rx, c.ry, c.rot + breathe, tSec, c.ph, prismColors);
    }

    ctx.globalCompositeOperation = "lighter";
    var topPrism = ctx.createLinearGradient(x, y, x + w, y);
    topPrism.addColorStop(0, "rgba(155,235,255,0.45)");
    topPrism.addColorStop(0.33, "rgba(255,255,255,0.75)");
    topPrism.addColorStop(0.66, "rgba(255,195,245,0.55)");
    topPrism.addColorStop(1, "rgba(255,230,150,0.45)");
    ctx.fillStyle = topPrism;
    ctx.fillRect(x, y, w, Math.max(2, u * 0.35));
    ctx.fillRect(x, y + h - Math.max(2, u * 0.35), w, Math.max(2, u * 0.35));
    ctx.restore();
  }

  function drawFloatingCrystalShards(ctx, x, y, w, h, u, tSec, prismColors, isStatic) {
    var count = 14;
    for (var i = 0; i < count; i++) {
      var seed = i * 1.6180339;
      var side = i % 2 === 0 ? 0.05 + ((seed * 0.23) % 0.16) : 0.79 + ((seed * 0.23) % 0.16);
      var baseY = ((seed * 0.37) % 0.88) + 0.06;
      var driftY = isStatic ? 0 : (((tSec * (0.025 + (i % 4) * 0.008) + baseY) % 1.0) - baseY);
      var py = y + h * ((baseY - driftY + 1.0) % 1.0);
      var px = x + w * side + (isStatic ? 0 : Math.sin(tSec * (0.7 + (i % 3) * 0.25) + i) * u * 2.2);
      var sz = u * (1.25 + (i % 4) * 0.62);
      var rot = (i * 0.85) + (isStatic ? 0 : tSec * (0.45 + (i % 3) * 0.18) * (i % 2 === 0 ? 1 : -1));
      drawFacetedShard(ctx, px, py, sz * 0.56, sz * 1.25, rot, tSec, i * 0.9, prismColors);
    }
  }

  function drawCrystalPortrait(ctx, img, cx, cy, rx, ry, shape, u, tSec, sceneKey, prismColors) {
    var pCols = prismColors || ["rgba(170,240,255,0.85)", "rgba(255,205,245,0.85)", "rgba(255,235,165,0.85)"];
    ctx.save();
    var rimR = Math.max(rx, ry);

    // 1. Prismatic Crystal Aurora Halo
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var halo = ctx.createRadialGradient(cx, cy, rimR * 0.62, cx, cy, rimR * 1.68);
    halo.addColorStop(0, "rgba(255,255,255,0.34)");
    halo.addColorStop(0.38, pCols[0].replace("0.85", "0.28"));
    halo.addColorStop(0.68, pCols[1].replace("0.85", "0.14"));
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(cx, cy, rimR * 1.68, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 2. Occasion-specific Animated Faceted Crystal Crown / Starburst / Halo
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if (sceneKey === "diwali") {
      var rotD = tSec * 0.14;
      for (var d = 0; d < 16; d++) {
        var angD = rotD + (d / 16) * Math.PI * 2;
        var longR = rx * (d % 2 === 0 ? 1.38 : 1.22);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angD - 0.06) * rx * 1.03, cy + Math.sin(angD - 0.06) * rx * 1.03);
        ctx.lineTo(cx + Math.cos(angD) * longR, cy + Math.sin(angD) * longR);
        ctx.lineTo(cx + Math.cos(angD + 0.06) * rx * 1.03, cy + Math.sin(angD + 0.06) * rx * 1.03);
        ctx.closePath();
        ctx.fillStyle = d % 2 === 0 ? "rgba(255,235,165,0.42)" : "rgba(155,230,255,0.38)";
        ctx.fill();
      }
    } else if (sceneKey === "birthday") {
      for (var ring = 0; ring < 2; ring++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((ring === 0 ? 1 : -1) * tSec * (0.22 + ring * 0.12));
        var rr = rimR * (1.14 + ring * 0.10);
        ctx.strokeStyle = ring === 0 ? "rgba(185,240,255,0.62)" : "rgba(255,195,248,0.52)";
        ctx.lineWidth = Math.max(1.2, u * 0.28);
        ctx.beginPath();
        for (var v = 0; v < 8; v++) {
          var va = (v / 8) * Math.PI * 2;
          var vx = Math.cos(va) * rr, vy = Math.sin(va) * rr;
          if (v === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
        }
        ctx.closePath(); ctx.stroke();
        ctx.restore();
      }
    } else if (sceneKey === "anniversary") {
      ctx.strokeStyle = "rgba(255,215,248,0.68)";
      ctx.lineWidth = Math.max(1.5, u * 0.36);
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 1.15, ry * 1.12, Math.sin(tSec * 0.4) * 0.08, -Math.PI * 0.85, -Math.PI * 0.15);
      ctx.stroke();
      ctx.strokeStyle = "rgba(185,238,255,0.62)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 1.15, ry * 1.12, -Math.sin(tSec * 0.4) * 0.08, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    } else {
      var crownShards = [
        [0, -ry * 1.16, u * 2.1, u * 4.4, 0],
        [-rx * 0.52, -ry * 0.98, u * 1.4, u * 3.1, -0.42],
        [rx * 0.52, -ry * 0.98, u * 1.4, u * 3.1, 0.42],
        [-rx * 1.08, -ry * 0.12, u * 1.4, u * 3.3, -1.25],
        [rx * 1.08, -ry * 0.12, u * 1.4, u * 3.3, 1.25]
      ];
      for (var cs = 0; cs < crownShards.length; cs++) {
        var s = crownShards[cs];
        drawFacetedShard(ctx, cx + s[0], cy + s[1], s[2], s[3], s[4], tSec, cs * 1.2, pCols);
      }
    }
    ctx.restore();

    // 3. Refractive Multi-Faceted Crystal Bezel
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.72)";
    ctx.shadowBlur = u * 4.4;
    ctx.shadowOffsetY = u * 1.6;
    traceHeroFramePath(ctx, shape, cx, cy, rx * 1.068, ry * 1.068);
    var cGrad = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
    var shift = 0.5 + 0.5 * Math.sin(tSec * 1.1);
    cGrad.addColorStop(0, "#ffffff");
    cGrad.addColorStop(0.22, pCols[0]);
    cGrad.addColorStop(0.48, "#fff8e2");
    cGrad.addColorStop(0.72, pCols[1]);
    cGrad.addColorStop(1, shift > 0.5 ? "#ffffff" : pCols[2]);
    ctx.fillStyle = cGrad;
    ctx.fill();
    ctx.restore();

    // Chromatic dispersion offsets
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.55;
    traceHeroFramePath(ctx, shape, cx - u * 0.35, cy, rx * 1.07, ry * 1.07);
    ctx.strokeStyle = "rgba(115,235,255,0.85)";
    ctx.lineWidth = Math.max(1.2, u * 0.30);
    ctx.stroke();
    traceHeroFramePath(ctx, shape, cx + u * 0.35, cy, rx * 1.07, ry * 1.07);
    ctx.strokeStyle = "rgba(255,160,235,0.75)";
    ctx.lineWidth = Math.max(1.2, u * 0.30);
    ctx.stroke();
    ctx.restore();

    // 4. Deep jewel-glass inner groove & clipped portrait
    ctx.save();
    traceHeroFramePath(ctx, shape, cx, cy, rx * 1.018, ry * 1.018);
    ctx.fillStyle = "rgba(12, 8, 28, 0.88)";
    ctx.fill();
    ctx.restore();
    drawCoverInShape(ctx, img, shape, cx, cy, rx * 0.985, ry * 0.985);

    // 5. Sweeping crystal glass specular reflection
    ctx.save();
    traceHeroFramePath(ctx, shape, cx, cy, rx * 1.05, ry * 1.05);
    ctx.clip();
    var shP = ((tSec * 0.38) % 2.1) - 0.5;
    var sx = cx - rx * 1.5 + shP * rx * 3.0;
    var shg = ctx.createLinearGradient(sx - rx * 0.32, cy - ry, sx + rx * 0.32, cy + ry);
    shg.addColorStop(0, "rgba(255,255,255,0)");
    shg.addColorStop(0.46, "rgba(215,248,255,0.16)");
    shg.addColorStop(0.50, "rgba(255,255,255,0.34)");
    shg.addColorStop(0.54, "rgba(255,210,248,0.16)");
    shg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = shg;
    ctx.fillRect(cx - rx * 1.3, cy - ry * 1.3, rx * 2.6, ry * 2.6);
    ctx.restore();

    // 6. Diamond hairline rims & 4-point glints
    ctx.save();
    traceHeroFramePath(ctx, shape, cx, cy, rx * 0.988, ry * 0.988);
    ctx.strokeStyle = "rgba(255,255,255,0.92)";
    ctx.lineWidth = Math.max(1.2, u * 0.30);
    ctx.stroke();
    traceHeroFramePath(ctx, shape, cx, cy, rx * 1.068, ry * 1.068);
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = Math.max(0.9, u * 0.18);
    ctx.stroke();
    ctx.restore();

    var glint1 = Math.pow(0.5 + 0.5 * Math.sin(tSec * 2.4), 3);
    var glint2 = Math.pow(0.5 + 0.5 * Math.cos(tSec * 2.1 + 1.2), 3);
    drawCrystalStar(ctx, cx, cy - ry * 1.06, u * (2.6 + glint1 * 2.2), 0.55 + glint1 * 0.45, pCols[0]);
    drawCrystalStar(ctx, cx + rx * 0.92, cy - ry * 0.35, u * (1.8 + glint2 * 1.6), 0.35 + glint2 * 0.55, pCols[1]);
    drawCrystalStar(ctx, cx - rx * 0.92, cy + ry * 0.35, u * (1.6 + glint1 * 1.5), 0.30 + glint1 * 0.50, pCols[2]);
    ctx.restore();
  }

  function drawCrystalGlassStage(ctx, cx, topY, stageW, stageH, u, tSec, prismColors) {
    var x0 = cx - stageW * 0.5;
    var y0 = topY;
    var cut = Math.min(u * 4.2, stageH * 0.22);

    function traceCutOctagon(pad) {
      var lx = x0 + pad, rx = x0 + stageW - pad;
      var ty = y0 + pad, by = y0 + stageH - pad;
      var c = Math.max(2, cut - pad * 0.5);
      ctx.beginPath();
      ctx.moveTo(lx + c, ty);
      ctx.lineTo(rx - c, ty);
      ctx.lineTo(rx, ty + c);
      ctx.lineTo(rx, by - c);
      ctx.lineTo(rx - c, by);
      ctx.lineTo(lx + c, by);
      ctx.lineTo(lx, by - c);
      ctx.lineTo(lx, ty + c);
      ctx.closePath();
    }

    ctx.save();
    traceCutOctagon(0);
    var bg = ctx.createLinearGradient(x0, y0, x0 + stageW, y0 + stageH);
    bg.addColorStop(0, "rgba(10, 6, 24, 0.58)");
    bg.addColorStop(0.5, "rgba(16, 10, 34, 0.66)");
    bg.addColorStop(1, "rgba(8, 5, 20, 0.60)");
    ctx.fillStyle = bg;
    ctx.fill();

    ctx.save();
    traceCutOctagon(0);
    ctx.clip();
    var sh = ((tSec * 0.24) % 1.8) - 0.4;
    var gx = x0 + sh * stageW;
    var sheen = ctx.createLinearGradient(gx - stageW * 0.22, y0, gx + stageW * 0.22, y0 + stageH);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(0.5, "rgba(210,245,255,0.11)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(x0, y0, stageW, stageH);

    var topBevel = ctx.createLinearGradient(x0, y0, x0, y0 + u * 3.5);
    topBevel.addColorStop(0, "rgba(255,255,255,0.18)");
    topBevel.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = topBevel;
    ctx.fillRect(x0, y0, stageW, u * 3.5);
    ctx.restore();

    traceCutOctagon(0);
    var edgeG = ctx.createLinearGradient(x0, y0, x0 + stageW, y0 + stageH);
    edgeG.addColorStop(0, "rgba(255,255,255,0.88)");
    edgeG.addColorStop(0.28, prismColors[0]);
    edgeG.addColorStop(0.55, "rgba(255,250,235,0.82)");
    edgeG.addColorStop(0.80, prismColors[1]);
    edgeG.addColorStop(1, "rgba(255,255,255,0.88)");
    ctx.strokeStyle = edgeG;
    ctx.lineWidth = Math.max(1.2, u * 0.30);
    ctx.stroke();

    traceCutOctagon(u * 0.9);
    ctx.strokeStyle = "rgba(255,255,255,0.24)";
    ctx.lineWidth = Math.max(0.7, u * 0.14);
    ctx.stroke();

    var gPulse = 0.45 + 0.55 * Math.sin(tSec * 2.2);
    drawCrystalStar(ctx, x0 + cut, y0, u * (1.8 + gPulse * 1.1), 0.72, prismColors[0]);
    drawCrystalStar(ctx, x0 + stageW - cut, y0, u * (1.8 + (1 - gPulse) * 1.1), 0.72, prismColors[1]);
    ctx.restore();
  }

  function drawCrystalDivider(ctx, cx, cy, halfW, u) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var grad = ctx.createLinearGradient(cx - halfW, cy, cx + halfW, cy);
    grad.addColorStop(0, "rgba(180,240,255,0)");
    grad.addColorStop(0.25, "rgba(180,240,255,0.72)");
    grad.addColorStop(0.5, "#ffffff");
    grad.addColorStop(0.75, "rgba(255,205,245,0.72)");
    grad.addColorStop(1, "rgba(255,205,245,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(1, u * 0.22);
    ctx.beginPath();
    ctx.moveTo(cx - halfW, cy);
    ctx.lineTo(cx - u * 1.8, cy);
    ctx.moveTo(cx + u * 1.8, cy);
    ctx.lineTo(cx + halfW, cy);
    ctx.stroke();

    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    var d = u * 0.85;
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(170,240,255,0.9)";
    ctx.shadowBlur = u * 1.6;
    ctx.fillRect(-d, -d, d * 2, d * 2);
    ctx.restore();
  }

  function drawCrystalCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic) {
    var t = currentTpl(), occ = currentOcc();
    var isInvite = state.section === "invite";
    var hasPhoto = photoImg !== null;
    var u = (wide ? Math.min(w, h * 1.45) : w) / 100;
    var sceneKey = currentSceneKey();
    var sceneImg = getCachedSceneImg(true);
    var isFullScreen = (x <= 1 && y <= 1);

    var compMap = {
      wedding:      { shape: "arch",    heroY: 0.355, rx: 0.245, ry: 0.285, prism: ["rgba(255,175,220,0.85)", "rgba(255,230,155,0.85)", "rgba(180,238,255,0.85)"] },
      diwali:       { shape: "circle",  heroY: 0.345, rx: 0.235, ry: 0.235, prism: ["rgba(145,225,255,0.85)", "rgba(255,225,135,0.85)", "rgba(195,165,255,0.85)"] },
      pongal:       { shape: "arch",    heroY: 0.360, rx: 0.240, ry: 0.265, prism: ["rgba(135,255,205,0.85)", "rgba(255,228,135,0.85)", "rgba(190,250,255,0.85)"] },
      birthday:     { shape: "octagon", heroY: 0.350, rx: 0.240, ry: 0.260, prism: ["rgba(175,235,255,0.85)", "rgba(235,165,255,0.85)", "rgba(255,215,245,0.85)"] },
      anniversary:  { shape: "oval",    heroY: 0.355, rx: 0.235, ry: 0.280, prism: ["rgba(255,190,235,0.85)", "rgba(215,245,255,0.85)", "rgba(255,230,190,0.85)"] },
      housewarming: { shape: "portal",  heroY: 0.360, rx: 0.245, ry: 0.268, prism: ["rgba(255,225,130,0.85)", "rgba(130,245,220,0.85)", "rgba(255,248,215,0.85)"] }
    };
    var comp = compMap[sceneKey] || compMap.wedding;

    ctx.save();
    ctx.beginPath();
    if (!isFullScreen) ctx.roundRect(x, y, w, h, u * 2.2);
    else ctx.rect(x, y, w, h);
    ctx.clip();

    // 1. Edge-to-Edge Full-Screen Asian Animated Crystal Artwork
    if (sceneImg) {
      var kbZoom = isStatic ? 1.03 : (1.06 + 0.035 * Math.sin(tSec * 0.45));
      var px = isStatic ? 0 : Math.sin(tSec * 0.48) * w * 0.016;
      var py = isStatic ? 0 : Math.cos(tSec * 0.36) * h * 0.012;
      drawCoverRect(ctx, sceneImg, x, y, w, h, kbZoom, px, py);
    } else {
      var cg = ctx.createRadialGradient(x + w * 0.5, y + h * 0.3, 0, x + w * 0.5, y + h * 0.45, Math.max(w, h) * 0.85);
      cg.addColorStop(0, t.card1); cg.addColorStop(1, t.card2);
      ctx.fillStyle = cg;
      ctx.fillRect(x, y, w, h);
    }

    // 2. Subtle Crystal Template Hue Grade (differentiates crystal-palace / aurora / jade / sakura while keeping artwork vibrant)
    ctx.save();
    if (t.id !== "crystal-palace") {
      ctx.globalCompositeOperation = "color";
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = t.card1;
      ctx.fillRect(x, y, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }

    var topScrim = ctx.createLinearGradient(x, y, x, y + h * 0.24);
    topScrim.addColorStop(0, "rgba(6, 4, 18, 0.72)");
    topScrim.addColorStop(0.62, "rgba(6, 4, 18, 0.34)");
    topScrim.addColorStop(1, "rgba(6, 4, 18, 0)");
    ctx.fillStyle = topScrim;
    ctx.fillRect(x, y, w, h * 0.24);

    var botScrim = ctx.createLinearGradient(x, y + h * 0.54, x, y + h);
    botScrim.addColorStop(0, "rgba(6, 4, 18, 0)");
    botScrim.addColorStop(0.65, "rgba(6, 4, 18, 0.42)");
    botScrim.addColorStop(1, "rgba(4, 2, 14, 0.68)");
    ctx.fillStyle = botScrim;
    ctx.fillRect(x, y + h * 0.54, w, h * 0.46);
    ctx.restore();

    // 3. Prismatic Crystal Caustic Light Wash
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var rayShift = Math.sin(tSec * 0.55) * w * 0.08;
    var rGrad = ctx.createLinearGradient(x + w * 0.1 + rayShift, y, x + w * 0.85 + rayShift, y + h * 0.75);
    rGrad.addColorStop(0, "rgba(175,240,255,0.08)");
    rGrad.addColorStop(0.45, "rgba(255,255,255,0.04)");
    rGrad.addColorStop(0.75, "rgba(255,195,245,0.07)");
    rGrad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = rGrad;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    // 4. Floating 3D Crystal Shards & Edge Crystal Architecture
    drawFloatingCrystalShards(ctx, x, y, w, h, u, tSec, comp.prism, !!isStatic);
    drawCrystalEdgeArchitecture(ctx, x, y, w, h, u, tSec, comp.prism);

    // 5. Crystal Typography Blocks
    var blocks = [];
    if (occ.subtitle) {
      blocks.push({ role: "subtitle", text: "✦  " + occ.subtitle + "  ✦", size: (wide ? 2.7 : 3.05) * u, weight: "700", color: "#d8f6ff", font: FONT_SANS, gap: 0.9 * u });
    }
    blocks.push({ role: "title", text: occ.title, size: (wide ? 5.3 : 6.1) * u, weight: "700", color: "#ffffff", font: FONT_SERIF, goldTitle: true, gap: 1.4 * u });
    if (state.to.trim()) {
      blocks.push({ role: "names", text: state.to, size: (isInvite ? 6.0 : 5.2) * u, weight: "700", color: "#fff0ba", font: FONT_SERIF, gap: 1.3 * u });
    }
    if (isInvite && (state.when.trim() || state.place.trim())) {
      var wl = state.when.trim() && state.place.trim() ? state.when + "  ·  " + state.place : state.when + state.place;
      blocks.push({ role: "when", text: wl, size: 3.35 * u, weight: "600", color: "#ffffff", font: FONT_SANS, pill: true, gap: 1.5 * u });
    }
    var msg = currentMessage();
    if (msg.trim()) {
      blocks.push({ role: "message", text: msg, size: 3.35 * u, weight: "500", color: "#f6f8ff", font: FONT_SANS, gap: 1.5 * u });
    }
    if (state.from.trim()) {
      blocks.push({ role: "from", text: isInvite ? state.from : withLovePrefix() + state.from, size: 3.3 * u, weight: "600", color: "#d8f6ff", font: FONT_SERIF, italic: true, gap: 0 });
    }

    var tx = state.text || {};
    var txScale = tx.scale || 1;
    var txFont = "";
    for (var fi = 0; fi < TEXT_FONTS.length; fi++) if (TEXT_FONTS[fi].id === tx.font) txFont = TEXT_FONTS[fi].css;
    blocks.forEach(function (b) {
      b.size *= txScale;
      if (txFont) b.font = txFont;
      if (b.role === "title" && tx.title) { b.color = tx.title; b.goldTitle = false; }
      if ((b.role === "names" || b.role === "from") && tx.names) b.color = tx.names;
      if (b.role === "message" && tx.message) b.color = tx.message;
    });

    function fontStr(b) { return (b.italic ? "italic " : "") + b.weight + " " + b.size + "px " + b.font; }
    function measureList(list, maxW) {
      var totalH = 0;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        ctx.font = fontStr(b);
        totalH += wrapText(ctx, b.text, maxW).length * b.size * 1.35 + b.gap + (b.pill ? u * 1.6 : 0);
      }
      return totalH;
    }
    function shrinkList(list, availH, maxW) {
      var totalH = measureList(list, maxW);
      if (totalH <= availH || totalH <= 0) return;
      var k = availH / totalH;
      for (var i = 0; i < list.length; i++) { list[i].size *= k; list[i].gap *= k; }
    }

    var blockCursor = 0;
    function drawBlockList(list, cx, startY, maxW, isStaticMode) {
      var cy = startY;
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      var fx = state.letterFx || "mega";
      var revealBase = (state.reveal === "float" || isStaticMode) ? 0.12 : 1.25;

      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        var bIdx = blockCursor++;
        ctx.font = fontStr(b);
        var lines = wrapText(ctx, b.text, maxW);
        var blockStart = revealBase + bIdx * 0.48;
        var pillAlpha = isStaticMode ? 1 : easeOutCubic((tSec - blockStart) / 0.52);

        if (b.pill) {
          var pw = Math.min(maxW, ctx.measureText(lines[0] || "").width + u * 7.2);
          var ph = lines.length * b.size * 1.35 + u * 1.5;
          var pCut = ph * 0.34;
          var px0 = cx - pw / 2, py0 = cy - u * 0.35;
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, pillAlpha));
          ctx.beginPath();
          ctx.moveTo(px0 + pCut, py0);
          ctx.lineTo(px0 + pw - pCut, py0);
          ctx.lineTo(px0 + pw, py0 + ph * 0.5);
          ctx.lineTo(px0 + pw - pCut, py0 + ph);
          ctx.lineTo(px0 + pCut, py0 + ph);
          ctx.lineTo(px0, py0 + ph * 0.5);
          ctx.closePath();
          ctx.fillStyle = "rgba(18, 28, 56, 0.62)";
          ctx.fill();
          var pStroke = ctx.createLinearGradient(px0, py0, px0 + pw, py0);
          pStroke.addColorStop(0, comp.prism[0]);
          pStroke.addColorStop(0.5, "#ffffff");
          pStroke.addColorStop(1, comp.prism[1]);
          ctx.strokeStyle = pStroke;
          ctx.lineWidth = Math.max(1.1, u * 0.26);
          ctx.stroke();
          ctx.restore();
          cy += u * 0.35;
        }

        var fillStyle = b.color;
        if (b.role === "names" && !tx.names) {
          var ng = ctx.createLinearGradient(cx, cy, cx, cy + b.size * lines.length * 1.3);
          ng.addColorStop(0, "#ffffff");
          ng.addColorStop(0.42, "#fff2bd");
          ng.addColorStop(0.78, t.gold1);
          ng.addColorStop(1, "#e8f8ff");
          fillStyle = ng;
        }
        if (b.goldTitle && !tx.title) {
          var tg = ctx.createLinearGradient(cx, cy, cx, cy + b.size * lines.length * 1.3);
          tg.addColorStop(0, "#ffffff");
          tg.addColorStop(0.45, "#e6faff");
          tg.addColorStop(0.80, "#fff0b8");
          tg.addColorStop(1, "#ffffff");
          fillStyle = tg;
        }

        var isHero = b.goldTitle || b.role === "names";
        for (var j = 0; j < lines.length; j++) {
          var lineStart = blockStart + j * 0.20;
          var l3Here = active3DForRole(b.role);
          if (l3Here) draw3DLineEntry(ctx, lines[j], cx, cy, b.size, l3Here, u, tSec, lineStart, isStaticMode);
          else drawKineticTamilLine(ctx, lines[j], cx, cy, b.size, fillStyle, t, u, tSec, lineStart, isHero, isStaticMode, fx, bIdx * 17 + j * 7, false);
          cy += b.size * 1.35;
        }
        cy += b.gap + (b.pill ? u * 0.85 : 0);
      }
      return cy;
    }

    applyDesignerType(blocks);
    var headCount = occ.subtitle ? 2 : 1;
    var headBlocks = blocks.slice(0, headCount);
    var bodyBlocks = blocks.slice(headCount);

    if (wide) {
      var left = x + w * 0.05, right = x + w * 0.95, textLeft = left;
      if (hasPhoto) {
        var prx = Math.min(w * 0.19, h * 0.35);
        var pry = comp.shape === "circle" ? prx : prx * 1.15;
        var pcx = left + prx + w * 0.02, pcy = y + h * 0.5;
        drawCrystalPortrait(ctx, photoImg, pcx, pcy, prx, pry, comp.shape, u, tSec, sceneKey, comp.prism);
        textLeft = pcx + prx + w * 0.04;
      }
      var tw = right - textLeft;
      shrinkList(blocks, h * 0.74, tw * 0.90);
      var th = measureList(blocks, tw * 0.90);
      drawCrystalGlassStage(ctx, textLeft + tw / 2, y + (h - th) / 2 - u * 3.0, tw * 0.98, th + u * 6.0, u, tSec, comp.prism);
      drawBlockList(blocks, textLeft + tw / 2, y + (h - th) / 2, tw * 0.90, !!isStatic);
    } else {
      var maxW = w * 0.84;
      var headY = hasPhoto ? (y + h * 0.048) : (y + h * 0.22);
      shrinkList(headBlocks, h * 0.16, maxW);
      var afterHeadY = drawBlockList(headBlocks, x + w / 2, headY, maxW, !!isStatic);

      var bodyStartY = afterHeadY + (hasPhoto ? u * 2.2 : u * 5.0);
      if (hasPhoto) {
        var prxP = w * comp.rx * 1.2;
        var pryP = (comp.shape === "circle" ? prxP : w * comp.ry * 1.2);
        var maxPry = h * 0.222;
        if (pryP > maxPry) {
          var rScale = maxPry / pryP;
          pryP *= rScale;
          prxP *= rScale;
        }
        var pcyP = Math.max(afterHeadY + pryP + u * 2.2, y + h * comp.heroY);
        drawCrystalPortrait(ctx, photoImg, x + w / 2, pcyP, prxP, pryP, comp.shape, u, tSec, sceneKey, comp.prism);
        bodyStartY = pcyP + pryP + u * 5.2;
      }

      var availBodyH = (y + h - u * 9.5) - bodyStartY;
      shrinkList(bodyBlocks, Math.max(h * 0.22, availBodyH), maxW * 0.94);
      var measuredBodyH = measureList(bodyBlocks, maxW * 0.94);
      var stagePadTop = u * 3.2, stagePadBot = u * 3.2;
      var stageTop = bodyStartY - stagePadTop;
      var stageH = measuredBodyH + stagePadTop + stagePadBot;

      drawCrystalGlassStage(ctx, x + w / 2, stageTop, w * 0.91, stageH, u, tSec, comp.prism);
      drawCrystalDivider(ctx, x + w / 2, stageTop + u * 1.4, w * 0.26, u * 0.85);

      var endBodyY = drawBlockList(bodyBlocks, x + w / 2, bodyStartY, maxW * 0.94, !!isStatic);
      if (endBodyY < y + h - u * 6.5) {
        drawCrystalDivider(ctx, x + w / 2, endBodyY + u * 1.5, w * 0.15, u * 0.78);
      }
    }

    // Live prismatic crystal light sweep
    var sweepCycle = ((tSec * 0.30) % 2.0) - 0.4;
    var sx = x + sweepCycle * (w + h);
    var sg = ctx.createLinearGradient(sx - w * 0.24, y, sx + w * 0.24, y + h);
    sg.addColorStop(0, "rgba(255,255,255,0)");
    sg.addColorStop(0.42, "rgba(170,240,255,0.08)");
    sg.addColorStop(0.50, "rgba(255,255,255,0.16)");
    sg.addColorStop(0.58, "rgba(255,195,245,0.08)");
    sg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = sg;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    if (hasWatermark()) {
      ctx.font = "600 " + (2.15 * u) + "px " + FONT_SANS;
      ctx.fillStyle = "rgba(225, 246, 255, 0.78)";
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.fillText("Wishora · JMR Apps", x + w / 2, y + h - u * 2.2);
    }

    ctx.restore();
  }

  function drawCrystalEnvelopeReveal(ctx, W, H, tSec, photoImg, wide) {
    var occ = currentOcc();
    var pOpen = easeInOutCubic(tSec / 1.05);
    var pRise = easeOutCubic((tSec - 0.55) / 1.35);
    var pFadeEnv = easeInOutCubic((tSec - 1.55) / 0.70);

    var cardW = W * (0.82 + 0.18 * pRise);
    var cardH = H * (0.82 + 0.18 * pRise);
    var cardX = (W - cardW) / 2;
    var cardY = (H - cardH) / 2 + (1 - pRise) * H * 0.10;

    if (pRise > 0.02) {
      drawCrystalCard(ctx, cardX, cardY, cardW, cardH, tSec, photoImg, wide, false);
    }

    if (pFadeEnv < 0.99) {
      var envW = W * 0.86;
      var envH = H * (wide ? 0.56 : 0.44);
      var envX = (W - envW) / 2;
      var envY = H * 0.52 - envH * 0.42 + pFadeEnv * H * 0.58;

      ctx.save();
      ctx.globalAlpha = 1 - pFadeEnv;
      var eg = ctx.createLinearGradient(envX, envY, envX + envW, envY + envH);
      eg.addColorStop(0, "rgba(24, 18, 52, 0.92)");
      eg.addColorStop(0.5, "rgba(42, 28, 78, 0.88)");
      eg.addColorStop(1, "rgba(18, 12, 42, 0.94)");
      ctx.fillStyle = eg;
      ctx.strokeStyle = "rgba(210, 246, 255, 0.88)";
      ctx.lineWidth = Math.max(1.6, W * 0.004);

      ctx.beginPath();
      ctx.moveTo(envX, envY);
      ctx.lineTo(envX + envW * 0.5, envY + envH * 0.52);
      ctx.lineTo(envX + envW, envY);
      ctx.lineTo(envX + envW, envY + envH);
      ctx.lineTo(envX, envY + envH);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      if (pOpen <= 0.5) {
        var flapDown = envH * 0.54 * Math.cos(pOpen * Math.PI);
        ctx.fillStyle = "rgba(56, 36, 98, 0.92)";
        ctx.beginPath();
        ctx.moveTo(envX, envY);
        ctx.lineTo(envX + envW * 0.5, envY + flapDown);
        ctx.lineTo(envX + envW, envY);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        var sealY = envY + flapDown;
        var sealR = W * 0.075;
        var sg = ctx.createRadialGradient(envX + envW * 0.5 - sealR * 0.3, sealY - sealR * 0.3, sealR * 0.1, envX + envW * 0.5, sealY, sealR);
        sg.addColorStop(0, "#ffffff"); sg.addColorStop(0.45, "#a8ecff"); sg.addColorStop(1, "#6c48c8");
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(envX + envW * 0.5, sealY, sealR, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#160c32";
        ctx.font = "700 " + (sealR * 0.92) + "px " + FONT_SERIF;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(occ.motif, envX + envW * 0.5, sealY + sealR * 0.05);
      }
      ctx.restore();
    }
  }

  function drawCrystalCurtainReveal(ctx, W, H, tSec, photoImg, wide) {
    var p = easeInOutCubic(tSec / 1.8);
    drawCrystalCard(ctx, 0, 0, W, H, tSec, photoImg, wide, false);

    if (p < 0.99) {
      var half = (W / 2) * (1 - p);
      for (var side = 0; side < 2; side++) {
        ctx.save();
        var sx = side === 0 ? 0 : W - half;
        var g = ctx.createLinearGradient(sx, 0, sx + half, 0);
        g.addColorStop(0, "rgba(12, 8, 30, 0.94)");
        g.addColorStop(0.5, "rgba(38, 26, 76, 0.90)");
        g.addColorStop(1, "rgba(16, 12, 42, 0.94)");
        ctx.fillStyle = g;
        ctx.fillRect(sx, 0, half, H);
        var edgeX = side === 0 ? half - W * 0.012 : sx;
        var eg = ctx.createLinearGradient(0, 0, 0, H);
        eg.addColorStop(0, "#b8f2ff");
        eg.addColorStop(0.5, "#ffffff");
        eg.addColorStop(1, "#ffc2f0");
        ctx.fillStyle = eg;
        ctx.fillRect(edgeX, 0, W * 0.012, H);
        ctx.restore();
      }
    }
  }


  /* ========== FULL-SCREEN DREAM WORLD ("🌌 கனவு உலகம்") LIVING UNIVERSE RENDERER ========== */
  function drawDreamAurora(ctx, x, y, w, h, u, tSec, tealCol, amberCol, alphaScale) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.36 * alphaScale;
    for (var band = 0; band < 3; band++) {
      var baseY = y + h * (0.09 + band * 0.065);
      var grad = ctx.createLinearGradient(x, baseY - h * 0.05, x + w, baseY + h * 0.06);
      grad.addColorStop(0, "rgba(76, 230, 216, 0)");
      grad.addColorStop(0.28, band % 2 === 0 ? tealCol : "rgba(182, 224, 255, 0.55)");
      grad.addColorStop(0.65, band === 1 ? amberCol : tealCol);
      grad.addColorStop(1, "rgba(76, 230, 216, 0)");
      ctx.beginPath();
      for (var i = 0; i <= 24; i++) {
        var px = x + (i / 24) * w;
        var py = baseY + Math.sin(i * 0.34 + tSec * (0.42 + band * 0.14) + band * 1.9) * h * 0.026
                       + Math.cos(i * 0.19 - tSec * 0.25 + band) * h * 0.012;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = u * (5.2 - band * 1.1);
      ctx.lineCap = "round";
      ctx.filter = "none";
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDreamLightCreatures(ctx, x, y, w, h, u, tSec, layer, isStatic, tealCol, amberCol) {
    // Graceful luminous koi / sky-birds swimming in depth layers
    var count = layer === "back" ? 7 : 5;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < count; i++) {
      var seed = (layer === "back" ? 13 : 41) + i * 7.3;
      var speed = (layer === "back" ? 0.055 : 0.075) + (i % 3) * 0.014;
      var prog = isStatic ? ((0.18 + i * 0.15) % 0.88) : (((tSec * speed + i * 0.19) % 1.24) - 0.12);
      var dir = i % 2 === 0 ? 1 : -1;
      var cx = dir > 0 ? (x + prog * w) : (x + (1 - prog) * w);
      var baseBandY = layer === "back" ? (0.19 + (i % 4) * 0.11) : (0.56 + (i % 3) * 0.13);
      var cy = y + h * baseBandY + Math.sin(prog * Math.PI * 3.2 + seed + (isStatic ? 0 : tSec * 1.2)) * h * 0.032;
      var ang = Math.atan2(
        Math.cos(prog * Math.PI * 3.2 + seed + (isStatic ? 0 : tSec * 1.2)) * h * 0.032 * Math.PI * 3.2,
        dir * w
      );
      var sc = (layer === "back" ? 0.72 : 1.05) * (0.85 + (i % 3) * 0.18) * u;
      var col = i % 3 === 0 ? amberCol : (i % 3 === 1 ? tealCol : "#e8f4ff");

      // Shimmering stardust tail trail
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      var tailLen = sc * 6.2;
      var tGrad = ctx.createLinearGradient(-tailLen, 0, sc * 1.5, 0);
      tGrad.addColorStop(0, "rgba(255,255,255,0)");
      tGrad.addColorStop(0.55, col);
      tGrad.addColorStop(1, "#ffffff");
      ctx.strokeStyle = tGrad;
      ctx.lineWidth = Math.max(1, sc * 0.45);
      ctx.globalAlpha = layer === "back" ? 0.34 : 0.48;
      ctx.beginPath();
      ctx.moveTo(-tailLen, Math.sin(tSec * 5 + seed) * sc * 0.9);
      ctx.quadraticCurveTo(-tailLen * 0.45, -Math.sin(tSec * 5 + seed) * sc * 0.7, 0, 0);
      ctx.stroke();

      // Luminous wing / koi-fin silhouette
      var flap = Math.sin((isStatic ? i : tSec * 4.2) + seed) * sc * 0.85;
      ctx.globalAlpha = layer === "back" ? 0.56 : 0.78;
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = sc * 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, sc * 1.35, sc * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();

      // Translucent wings / fins
      ctx.beginPath();
      ctx.moveTo(-sc * 0.2, 0);
      ctx.quadraticCurveTo(-sc * 1.3, -sc * 1.5 - flap, -sc * 2.4, -sc * 0.4 - flap * 0.5);
      ctx.quadraticCurveTo(-sc * 1.1, -sc * 0.2, -sc * 0.2, 0);
      ctx.moveTo(-sc * 0.2, 0);
      ctx.quadraticCurveTo(-sc * 1.3, sc * 1.5 + flap, -sc * 2.4, sc * 0.4 + flap * 0.5);
      ctx.quadraticCurveTo(-sc * 1.1, sc * 0.2, -sc * 0.2, 0);
      ctx.fillStyle = "rgba(235, 248, 255, 0.72)";
      ctx.fill();

      // Bright core head dot
      ctx.beginPath();
      ctx.arc(sc * 0.8, 0, sc * 0.34, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawDreamWovenRibbon(ctx, cx, cy, rx, ry, u, tSec, isStatic, half, tealCol, amberCol) {
    // Braided twin-strand ribbon of woven light circling the floating world & orb
    // half === "back" draws the behind-the-orb arc, half === "front" draws the foreground arc
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var steps = 48;
    var startA = half === "back" ? Math.PI : 0;
    var endA = half === "back" ? Math.PI * 2 : Math.PI;
    var phase = isStatic ? 0.6 : tSec * 0.75;

    for (var strand = 0; strand < 2; strand++) {
      ctx.beginPath();
      for (var i = 0; i <= steps; i++) {
        var frac = i / steps;
        var a = startA + frac * (endA - startA);
        var braid = Math.sin(a * 6 + phase * 2.2 + strand * Math.PI) * u * 1.25;
        var px = cx + Math.cos(a) * (rx + braid * 0.4);
        var py = cy + Math.sin(a) * ry + braid;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      var col = strand === 0 ? tealCol : amberCol;
      ctx.strokeStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = u * 2.4;
      ctx.lineWidth = Math.max(1.2, u * (half === "front" ? 0.52 : 0.34));
      ctx.globalAlpha = half === "front" ? 0.72 : 0.36;
      ctx.stroke();

      // Delicate woven light beads along the front ribbon
      if (half === "front") {
        for (var b = 0; b < 6; b++) {
          var ba = ((b / 6) * Math.PI + (isStatic ? 0.25 : (tSec * 0.35) % Math.PI)) % Math.PI;
          var bBraid = Math.sin(ba * 6 + phase * 2.2 + strand * Math.PI) * u * 1.25;
          var bx = cx + Math.cos(ba) * (rx + bBraid * 0.4);
          var by = cy + Math.sin(ba) * ry + bBraid;
          ctx.beginPath();
          ctx.arc(bx, by, u * 0.52, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = 0.82;
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  function drawDreamMoonPearlOrb(ctx, img, cx, cy, r, u, tSec, isStatic, revealP, tealCol, amberCol) {
    if (revealP <= 0.01) return;
    var breathe = isStatic ? 0 : Math.sin(tSec * 1.7) * u * 0.75;
    var scaleP = 0.65 + 0.35 * easeOutCubic(revealP);
    var rad = r * scaleP;
    var oy = cy + breathe;

    ctx.save();
    ctx.globalAlpha = Math.min(1, revealP * 1.2);

    // 1. Soft breathing outer lunar corona (aurora teal + moon-silver + warm amber)
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var pulse = isStatic ? 1 : (0.92 + 0.08 * Math.sin(tSec * 2.1));
    var aura = ctx.createRadialGradient(cx, oy, rad * 0.72, cx, oy, rad * 1.62 * pulse);
    aura.addColorStop(0, "rgba(230, 245, 255, 0.36)");
    aura.addColorStop(0.36, "rgba(76, 230, 216, 0.24)");
    aura.addColorStop(0.68, "rgba(255, 207, 112, 0.14)");
    aura.addColorStop(1, "rgba(10, 18, 52, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, oy, rad * 1.62 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Expanding gentle surface ripple rings radiating from the moon-pearl
    for (var rp = 0; rp < 2; rp++) {
      var rpT = isStatic ? (0.3 + rp * 0.4) : ((tSec * 0.36 + rp * 0.5) % 1);
      var rpR = rad * (1.03 + rpT * 0.34);
      ctx.beginPath();
      ctx.arc(cx, oy, rpR, 0, Math.PI * 2);
      ctx.strokeStyle = rp === 0 ? tealCol : amberCol;
      ctx.lineWidth = Math.max(1, u * (0.36 * (1 - rpT)));
      ctx.globalAlpha = (1 - rpT) * 0.45 * revealP;
      ctx.stroke();
    }
    ctx.restore();

    // 2. Photo living inside the translucent moon-pearl sphere with depth
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, oy, rad, 0, Math.PI * 2);
    ctx.clip();

    // Deep luminous base behind photo
    var baseG = ctx.createRadialGradient(cx, oy - rad * 0.25, rad * 0.1, cx, oy, rad);
    baseG.addColorStop(0, "#1c2d62");
    baseG.addColorStop(1, "#090f2b");
    ctx.fillStyle = baseG;
    ctx.fillRect(cx - rad, oy - rad, rad * 2, rad * 2);

    if (img) {
      var cZoom = (state.crop ? state.crop.zoom : 1) * (isStatic ? 1.04 : (1.04 + 0.025 * Math.sin(tSec * 0.9)));
      var cOffX = state.crop ? state.crop.x * rad * 2 : 0;
      var cOffY = state.crop ? state.crop.y * rad * 2 : 0;
      drawCoverRect(ctx, img, cx - rad, oy - rad, rad * 2, rad * 2, cZoom, cOffX, cOffY);
    }

    // Spherical inner edge depth shading (makes photo feel submerged inside a pearl orb)
    var innerShade = ctx.createRadialGradient(cx - rad * 0.18, oy - rad * 0.22, rad * 0.46, cx, oy, rad);
    innerShade.addColorStop(0, "rgba(255,255,255,0)");
    innerShade.addColorStop(0.76, "rgba(18, 42, 88, 0.16)");
    innerShade.addColorStop(0.92, "rgba(140, 235, 240, 0.34)");
    innerShade.addColorStop(1, "rgba(255, 250, 235, 0.62)");
    ctx.fillStyle = innerShade;
    ctx.fillRect(cx - rad, oy - rad, rad * 2, rad * 2);

    // Subtle slow water/pearl surface caustic highlight across upper crescent
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var caustA = isStatic ? 0.35 : Math.sin(tSec * 1.1) * 0.22;
    ctx.translate(cx, oy);
    ctx.rotate(-0.45 + caustA);
    var spec = ctx.createRadialGradient(0, -rad * 0.56, rad * 0.04, 0, -rad * 0.52, rad * 0.58);
    spec.addColorStop(0, "rgba(255, 255, 255, 0.42)");
    spec.addColorStop(0.5, "rgba(185, 245, 255, 0.14)");
    spec.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = spec;
    ctx.beginPath();
    ctx.ellipse(0, -rad * 0.52, rad * 0.62, rad * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();

    // 3. Iridescent moon-pearl halo ring (delicate, non-boxed, glowing)
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var rimG = ctx.createLinearGradient(cx - rad, oy - rad, cx + rad, oy + rad);
    rimG.addColorStop(0, "#ffffff");
    rimG.addColorStop(0.32, tealCol);
    rimG.addColorStop(0.68, "#e6f0ff");
    rimG.addColorStop(1, amberCol);
    ctx.strokeStyle = rimG;
    ctx.shadowColor = tealCol;
    ctx.shadowBlur = u * 2.2;
    ctx.lineWidth = Math.max(1.8, u * 0.62);
    ctx.beginPath();
    ctx.arc(cx, oy, rad + u * 0.18, 0, Math.PI * 2);
    ctx.stroke();

    // Orbiting moon-pearl firefly motes
    for (var m = 0; m < 5; m++) {
      var ma = (isStatic ? 0.5 : tSec * (0.55 + m * 0.08)) + m * (Math.PI * 2 / 5);
      var mr = rad + u * (1.8 + (m % 2) * 1.4);
      var mx = cx + Math.cos(ma) * mr;
      var my = oy + Math.sin(ma) * mr * 0.94;
      ctx.beginPath();
      ctx.arc(mx, my, u * (0.48 + (m % 2) * 0.24), 0, Math.PI * 2);
      ctx.fillStyle = m % 2 === 0 ? "#fff6d6" : "#b8fff8";
      ctx.shadowColor = m % 2 === 0 ? amberCol : tealCol;
      ctx.shadowBlur = u * 1.8;
      ctx.fill();
    }
    ctx.restore();

    ctx.restore();
  }

  function drawDreamMistStage(ctx, cx, topY, stageW, stageH, u, tSec, isStatic, revealP, tealCol, amberCol) {
    if (revealP <= 0.01) return;
    var left = cx - stageW / 2;
    var r = Math.min(u * 6.2, stageH * 0.28);

    ctx.save();
    ctx.globalAlpha = Math.min(1, revealP);

    // Organic dream-mist glass cloud stage (deep translucent indigo so Tamil calligraphy pops cleanly)
    ctx.beginPath();
    ctx.roundRect(left, topY, stageW, stageH, r);
    var bg = ctx.createLinearGradient(left, topY, left, topY + stageH);
    bg.addColorStop(0, "rgba(10, 17, 46, 0.72)");
    bg.addColorStop(0.5, "rgba(7, 12, 34, 0.80)");
    bg.addColorStop(1, "rgba(11, 20, 50, 0.76)");
    ctx.fillStyle = bg;
    ctx.fill();

    // Soft inner aurora moonlight shimmer along top edge
    var topGlow = ctx.createRadialGradient(cx, topY, 0, cx, topY, stageW * 0.55);
    topGlow.addColorStop(0, "rgba(130, 238, 235, 0.16)");
    topGlow.addColorStop(0.6, "rgba(255, 214, 130, 0.06)");
    topGlow.addColorStop(1, "rgba(10, 17, 46, 0)");
    ctx.fillStyle = topGlow;
    ctx.fill();

    // Hairline moon-silver & aurora-teal border
    var borderG = ctx.createLinearGradient(left, topY, left + stageW, topY + stageH);
    borderG.addColorStop(0, "rgba(180, 245, 245, 0.58)");
    borderG.addColorStop(0.5, "rgba(255, 224, 152, 0.48)");
    borderG.addColorStop(1, "rgba(165, 235, 245, 0.55)");
    ctx.strokeStyle = borderG;
    ctx.lineWidth = Math.max(1.1, u * 0.28);
    ctx.stroke();

    // Delicate glowing firefly lanterns perched softly on the top & bottom centers
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var pulse = isStatic ? 1 : (0.78 + 0.22 * Math.sin(tSec * 2.6));
    [[cx, topY], [cx, topY + stageH]].forEach(function (pt, idx) {
      var col = idx === 0 ? amberCol : tealCol;
      var g = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], u * 2.8 * pulse);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.35, col);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], u * 2.8 * pulse, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    ctx.restore();
  }

  /* ---------- Firefly-Carried Tamil Grapheme Calligraphy ---------- */
  function drawDreamFireflyLine(ctx, line, cx, cy, fontSize, fillStyle, u, tSec, startSec, isHero, isStatic, seedOffset, tealCol, amberCol) {
    var clusters = splitTamilGraphemes(line);
    if (!clusters.length) return;

    var widths = [];
    var totalW = 0;
    for (var i = 0; i < clusters.length; i++) {
      var cw = ctx.measureText(clusters[i]).width;
      widths.push(cw);
      totalW += cw;
    }

    var stagger = isHero ? 0.055 : 0.018;
    var dur = isHero ? 0.92 : 0.56;
    var xCursor = cx - totalW / 2;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (var idx = 0; idx < clusters.length; idx++) {
      var ch = clusters[idx];
      var gw = widths[idx];
      var gx = xCursor + gw / 2;
      var gy = cy + fontSize * 0.54;
      xCursor += gw;
      if (!ch || !ch.trim()) continue;

      var localT = isStatic ? 10 : (tSec - (startSec + idx * stagger));
      if (localT < -0.22) continue;

      var p = isStatic ? 1 : Math.max(0, Math.min(1, localT / dur));
      var e = easeOutCubic(p);

      // Alternating from above (-1) and below (+1) along a gentle firefly spiral arc
      var dir = ((idx + seedOffset) % 2 === 0) ? -1 : 1;
      var spiralAng = (1 - e) * Math.PI * 1.15 * dir;
      var dist = (1 - e) * fontSize * (isHero ? 2.5 : 1.5);
      var curX = gx + Math.sin(spiralAng) * dist * 0.55;
      var curY = gy + dir * Math.cos(spiralAng * 0.5) * dist;

      // Glowing firefly lantern carrying the grapheme in, then drifting softly upward
      if (!isStatic && localT < dur + 0.85) {
        var ffAlpha = localT < dur ? Math.min(1, (localT + 0.22) / 0.25) : Math.max(0, 1 - (localT - dur) / 0.85);
        var driftT = Math.max(0, localT - dur);
        var ffX = curX + Math.sin(driftT * 4.5 + idx) * u * 1.4;
        var ffY = curY - driftT * u * 5.2 - (1 - e) * fontSize * 0.15;
        var ffCol = (idx + seedOffset) % 3 === 0 ? tealCol : amberCol;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = ffAlpha * 0.92;
        var fg = ctx.createRadialGradient(ffX, ffY, 0, ffX, ffY, u * (isHero ? 2.4 : 1.5));
        fg.addColorStop(0, "#ffffff");
        fg.addColorStop(0.38, ffCol);
        fg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(ffX, ffY, u * (isHero ? 2.4 : 1.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Unfurl Tamil grapheme cleanly into luminous calligraphy as the lantern lands
      var charAlpha = isStatic ? 1 : Math.max(0, Math.min(1, (p - 0.18) / 0.55));
      if (charAlpha <= 0.01) continue;

      var charScale = isStatic ? 1 : (0.52 + 0.48 * e);
      ctx.save();
      ctx.translate(curX, curY);
      ctx.scale(charScale, charScale);
      ctx.globalAlpha = charAlpha;

      // Deep indigo contrast halo so every Tamil letter is razor-sharp at HD and 4K
      ctx.shadowColor = "rgba(4, 7, 24, 0.95)";
      ctx.shadowBlur = Math.max(3, u * 1.25);
      ctx.shadowOffsetY = Math.max(1, u * 0.24);
      ctx.fillStyle = fillStyle;
      ctx.fillText(ch, 0, 0);

      // Subtle moonlight glow on hero lines
      if (isHero) {
        ctx.shadowColor = "rgba(255, 206, 110, 0.62)";
        ctx.shadowBlur = u * 2.6;
        ctx.shadowOffsetY = 0;
        ctx.fillText(ch, 0, 0);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function drawDreamAmbientFireflies(ctx, x, y, w, h, u, tSec, isStatic, sceneKey, tealCol, amberCol) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var count = sceneKey === "diwali" || sceneKey === "birthday" ? 30 : 22;
    for (var i = 0; i < count; i++) {
      var sx = ((Math.sin(i * 19.37 + 1.1) * 0.5 + 0.5));
      var sy = ((Math.cos(i * 31.71 + 2.4) * 0.5 + 0.5));
      var rise = (sceneKey === "diwali" || sceneKey === "birthday") ? 0.045 : 0.018;
      var fx = x + ((sx + (isStatic ? 0 : Math.sin(tSec * 0.55 + i) * 0.03)) % 1) * w;
      var fy = y + ((sy - (isStatic ? 0 : (tSec * rise) % 1) + 1) % 1) * h;
      var tw = isStatic ? (0.55 + (i % 4) * 0.12) : (0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(tSec * (1.8 + (i % 4) * 0.5) + i * 2.1), 2));
      var rad = u * (0.38 + (i % 3) * 0.28);
      var inTextBand = (fy > y + h * 0.56 && fy < y + h * 0.88 && fx > x + w * 0.08 && fx < x + w * 0.92);
      var col = i % 3 === 0 ? tealCol : (i % 3 === 1 ? amberCol : "#e8f4ff");
      var g = ctx.createRadialGradient(fx, fy, 0, fx, fy, rad * 2.6);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.34, col);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = tw * (inTextBand ? 0.34 : 0.78);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(fx, fy, rad * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawDreamWorldCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic) {
    var occ = currentOcc();
    var isInvite = state.section === "invite";
    var hasPhoto = photoImg !== null;
    var u = (wide ? Math.min(w, h * 1.45) : w) / 100;
    var sceneKey = currentSceneKey();
    var sceneImg = getCachedSceneImg("dream");

    // Signature Dream World palette: Deep Indigo, Moon-Silver, Soft Aurora Teal & Warm Amber
    var paletteMap = {
      wedding:      { teal: "#56e8dc", amber: "#ffd078", moon: "#eef6ff", skyTop: "#060920", skyBot: "#0d163c" },
      pongal:       { teal: "#4ee0cf", amber: "#ffcf66", moon: "#fff6df", skyTop: "#080e28", skyBot: "#151e42" },
      diwali:       { teal: "#4ce6d8", amber: "#ffbe5c", moon: "#fff3d6", skyTop: "#060a22", skyBot: "#0e1538" },
      birthday:     { teal: "#62ecdf", amber: "#ffd682", moon: "#f2f8ff", skyTop: "#070c26", skyBot: "#121c48" },
      anniversary:  { teal: "#5ee6df", amber: "#ffd99a", moon: "#eaf3ff", skyTop: "#05091e", skyBot: "#0f1940" },
      housewarming: { teal: "#4de0d2", amber: "#ffca68", moon: "#fff5de", skyTop: "#060b22", skyBot: "#111b40" }
    };
    var pal = paletteMap[sceneKey] || paletteMap.wedding;

    // Animation timeline:
    // 0.0 - 0.65s: Single seed of warm light falls in deep indigo night & creates expanding ripple
    // 0.50 - 2.15s: Floating island world rises out of clouds + camera dives in & gently orbits
    // 1.15 - 2.40s: Moon-pearl orb illuminates + woven light ribbon + fireflies carry Tamil calligraphy
    // 2.40s+: Gentle living breathing hover
    var worldP = isStatic ? 1 : easeOutCubic(Math.max(0, Math.min(1, (tSec - 0.48) / 1.55)));
    var orbP   = isStatic ? 1 : easeOutCubic(Math.max(0, Math.min(1, (tSec - 1.05) / 0.95)));
    var stageP = isStatic ? 1 : easeOutCubic(Math.max(0, Math.min(1, (tSec - 1.35) / 0.85)));

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";

    // 1. Deep Starry Indigo Night Base
    var skyG = ctx.createLinearGradient(x, y, x, y + h);
    skyG.addColorStop(0, pal.skyTop);
    skyG.addColorStop(0.55, pal.skyBot);
    skyG.addColorStop(1, "#050818");
    ctx.fillStyle = skyG;
    ctx.fillRect(x, y, w, h);

    // Subtle twinkling starfield in upper indigo sky
    ctx.save();
    for (var st = 0; st < 34; st++) {
      var stx = x + ((Math.sin(st * 47.3) * 0.5 + 0.5)) * w;
      var sty = y + ((Math.cos(st * 23.7) * 0.5 + 0.5)) * h * 0.42;
      var stTw = isStatic ? 0.65 : (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(tSec * 2.2 + st * 1.7)));
      ctx.fillStyle = st % 4 === 0 ? pal.teal : pal.moon;
      ctx.globalAlpha = stTw * 0.62;
      ctx.beginPath();
      ctx.arc(stx, sty, u * (0.16 + (st % 3) * 0.10), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Living Floating Island World Artwork (rises from clouds & camera dives/orbits smoothly)
    if (sceneImg && worldP > 0.01) {
      ctx.save();
      ctx.globalAlpha = worldP;
      var diveZoom = isStatic ? 1.04 : (1.18 - 0.13 * worldP + 0.025 * Math.sin(tSec * 0.45));
      var orbitX = isStatic ? 0 : (Math.sin(tSec * 0.42) * w * 0.018 * worldP);
      var riseY = isStatic ? 0 : ((1 - worldP) * h * 0.075 + Math.cos(tSec * 0.38) * h * 0.010);
      drawCoverRect(ctx, sceneImg, x, y, w, h, diveZoom, orbitX, riseY);
      ctx.restore();
    }

    // 3. Soft Aurora Teal Sky Ribbons & Readability Scrims (keeps top title & lower stage luminous and crisp)
    drawDreamAurora(ctx, x, y, w, h, u, tSec, pal.teal, pal.amber, 0.45 + 0.55 * worldP);

    ctx.save();
    var topScrim = ctx.createLinearGradient(x, y, x, y + h * 0.25);
    topScrim.addColorStop(0, "rgba(5, 8, 28, 0.76)");
    topScrim.addColorStop(0.62, "rgba(6, 10, 32, 0.34)");
    topScrim.addColorStop(1, "rgba(6, 10, 32, 0)");
    ctx.fillStyle = topScrim;
    ctx.fillRect(x, y, w, h * 0.25);

    var botMist = ctx.createLinearGradient(x, y + h * 0.62, x, y + h);
    botMist.addColorStop(0, "rgba(6, 10, 30, 0)");
    botMist.addColorStop(0.65, "rgba(6, 10, 30, 0.40)");
    botMist.addColorStop(1, "rgba(5, 8, 24, 0.74)");
    ctx.fillStyle = botMist;
    ctx.fillRect(x, y + h * 0.62, w, h * 0.38);
    ctx.restore();

    // 4. Opening Falling Seed of Warm Light & Expanding Whole-Frame Ripple (t = 0.0s .. 1.55s)
    if (!isStatic && tSec < 1.65) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      var landT = 0.55;
      var landX = x + w * 0.5, landY = y + h * 0.48;
      if (tSec <= landT) {
        var fp = easeOutCubic(tSec / landT);
        var syPos = y - h * 0.04 + (landY - (y - h * 0.04)) * fp;
        var sxPos = landX + Math.sin(fp * Math.PI * 2) * w * 0.025;
        var tailG = ctx.createLinearGradient(sxPos, syPos - h * 0.14, sxPos, syPos);
        tailG.addColorStop(0, "rgba(255, 210, 125, 0)");
        tailG.addColorStop(1, "rgba(255, 230, 165, 0.85)");
        ctx.strokeStyle = tailG;
        ctx.lineWidth = u * 0.9;
        ctx.beginPath(); ctx.moveTo(sxPos, syPos - h * 0.14); ctx.lineTo(sxPos, syPos); ctx.stroke();

        var sg = ctx.createRadialGradient(sxPos, syPos, 0, sxPos, syPos, u * 4.5);
        sg.addColorStop(0, "#ffffff");
        sg.addColorStop(0.35, pal.amber);
        sg.addColorStop(1, "rgba(255,200,110,0)");
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(sxPos, syPos, u * 4.5, 0, Math.PI * 2); ctx.fill();
      } else {
        var rp = (tSec - landT) / 1.1;
        for (var ring = 0; ring < 3; ring++) {
          var rProg = Math.max(0, rp - ring * 0.14);
          if (rProg <= 0 || rProg >= 1) continue;
          var rRad = easeOutCubic(rProg) * Math.max(w, h) * 0.78;
          ctx.beginPath();
          ctx.arc(landX, landY, rRad, 0, Math.PI * 2);
          ctx.strokeStyle = ring === 0 ? pal.amber : (ring === 1 ? pal.teal : pal.moon);
          ctx.lineWidth = Math.max(1.5, u * (1.2 - ring * 0.25) * (1 - rProg));
          ctx.globalAlpha = (1 - rProg) * 0.85;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 5. Background Luminous Koi / Sky-Birds (behind the moon-pearl orb)
    if (worldP > 0.2) {
      drawDreamLightCreatures(ctx, x, y, w, h, u, tSec, "back", isStatic, pal.teal, pal.amber);
    }

    // 6. Typography Blocks (respects custom fonts, scale & colors from state.text)
    var tx = state.text || {};
    var fScale = Math.max(0.78, Math.min(1.3, tx.scale || 1));
    var fSerif = tx.font === "sans" ? FONT_SANS : FONT_SERIF;
    var fSans  = tx.font === "serif" ? FONT_SERIF : FONT_SANS;

    var blocks = [];
    if (occ.subtitle) {
      blocks.push({ role: "subtitle", text: "✦  " + occ.subtitle + "  ✦", size: (wide ? 2.55 : 2.95) * u * fScale, weight: "600", color: pal.teal, font: fSans, gap: 0.85 * u });
    }
    blocks.push({ role: "title", text: occ.title, size: (wide ? 5.1 : 5.85) * u * fScale, weight: "700", color: tx.title || pal.moon, font: fSerif, heroTitle: true, gap: 1.3 * u });
    if (state.to.trim()) {
      blocks.push({ role: "names", text: state.to, size: (isInvite ? 5.65 : 5.05) * u * fScale, weight: "700", color: tx.names || pal.amber, font: fSerif, gap: 1.2 * u });
    }
    if (isInvite && (state.when.trim() || state.place.trim())) {
      var wl = state.when.trim() && state.place.trim() ? state.when + "  ·  " + state.place : state.when + state.place;
      blocks.push({ role: "when", text: wl, size: 3.15 * u * fScale, weight: "600", color: pal.moon, font: fSans, pill: true, gap: 1.3 * u });
    }
    var msg = currentMessage().trim();
    if (msg) {
      blocks.push({ role: "message", text: msg, size: (wide ? 3.15 : 3.5) * u * fScale, weight: "500", color: tx.message || "#e8f1ff", font: fSans, gap: 1.25 * u });
    }
    if (state.from.trim()) {
      blocks.push({ role: "from", text: state.from, size: (wide ? 3.05 : 3.35) * u * fScale, weight: "600", color: "#ffe4a8", font: fSerif, gap: 0 });
    }

    function measureDreamList(list, maxW) {
      var total = 0;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        ctx.font = b.weight + " " + b.size + "px " + b.font;
        var lines = wrapText(ctx, b.text, maxW);
        total += lines.length * b.size * 1.34 + b.gap + (b.pill ? u * 1.6 : 0);
      }
      return total;
    }

    function shrinkDreamList(list, maxH, maxW) {
      var tries = 0;
      while (measureDreamList(list, maxW) > maxH && tries < 10) {
        for (var i = 0; i < list.length; i++) { list[i].size *= 0.91; list[i].gap *= 0.91; }
        tries++;
      }
    }

    function drawDreamBlockList(list, cx, startY, maxW, baseStartSec) {
      var cy = startY;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        ctx.font = b.weight + " " + b.size + "px " + b.font;
        var lines = wrapText(ctx, b.text, maxW);
        var bStart = baseStartSec + i * 0.28;

        if (b.pill) {
          var pw = Math.min(maxW, ctx.measureText(lines[0] || "").width + u * 6.4);
          var ph = lines.length * b.size * 1.34 + u * 1.4;
          var px0 = cx - pw / 2, py0 = cy - u * 0.35;
          var pillA = isStatic ? 1 : easeOutCubic(Math.max(0, Math.min(1, (tSec - bStart) / 0.45)));
          ctx.save();
          ctx.globalAlpha = pillA;
          ctx.beginPath();
          ctx.roundRect(px0, py0, pw, ph, ph * 0.5);
          ctx.fillStyle = "rgba(18, 36, 72, 0.72)";
          ctx.fill();
          ctx.strokeStyle = "rgba(92, 232, 222, 0.62)";
          ctx.lineWidth = Math.max(1, u * 0.24);
          ctx.stroke();
          ctx.restore();
          cy += u * 0.35;
        }

        var fillStyle = b.color;
        if (b.heroTitle && !tx.title) {
          fillStyle = metallicGold(ctx, cx, cy, b.size * lines.length * 1.3, false);
        } else if (b.role === "names" && !tx.names) {
          fillStyle = metallicGold(ctx, cx, cy, b.size * lines.length * 1.3, false);
        } else if (b.role === "from" && b.script) {
          fillStyle = "#ffe6a6";
        }

        var isHero = !!b.heroTitle || b.role === "names";
        for (var j = 0; j < lines.length; j++) {
          var l3Here = active3DForRole(b.role);
          if (l3Here) draw3DLineEntry(ctx, lines[j], cx, cy, b.size, l3Here, u, tSec, bStart + j * 0.16, isStatic);
          else drawDreamFireflyLine(ctx, lines[j], cx, cy, b.size, fillStyle, u, tSec, bStart + j * 0.16, isHero, isStatic, i * 19 + j * 7, pal.teal, pal.amber);
          cy += b.size * 1.34;
        }
        cy += b.gap + (b.pill ? u * 0.75 : 0);
        if ((b.heroTitle || b.role === "names") && i < list.length - 1) {
          drawOrnamentDivider(ctx, cx, cy - b.gap * 0.5 - (b.pill ? u * 0.3 : 0), u * 0.92, "#f3cf78", pal.amber);
        }
      }
      return cy;
    }

    applyDesignerType(blocks);
    var headCount = occ.subtitle ? 2 : 1;
    var headBlocks = blocks.slice(0, headCount);
    var bodyBlocks = blocks.slice(headCount);

    // 7. Layout: Wide (16:9 / 1:1 landscape) vs Portrait (9:16 phone full-screen)
    if (wide) {
      var left = x + w * 0.055, right = x + w * 0.945, textLeft = left;
      if (hasPhoto) {
        var orbR = Math.min(w * 0.225, h * 0.40);
        var orbCx = left + orbR + w * 0.03, orbCy = y + h * 0.50;
        drawDreamWovenRibbon(ctx, orbCx, orbCy, orbR * 1.48, orbR * 0.52, u, tSec, isStatic, "back", pal.teal, pal.amber);
        drawDreamMoonPearlOrb(ctx, photoImg, orbCx, orbCy, orbR, u, tSec, isStatic, orbP, pal.teal, pal.amber);
        drawDreamWovenRibbon(ctx, orbCx, orbCy, orbR * 1.48, orbR * 0.52, u, tSec, isStatic, "front", pal.teal, pal.amber);
        textLeft = orbCx + orbR + w * 0.055;
      }
      var tw = right - textLeft;
      shrinkDreamList(blocks, h * 0.74, tw * 0.88);
      var th = measureDreamList(blocks, tw * 0.88);
      var sTop = y + (h - th) / 2 - u * 3.0;
      drawDreamMistStage(ctx, textLeft + tw / 2, sTop, tw * 0.96, th + u * 6.0, u, tSec, isStatic, stageP, pal.teal, pal.amber);
      drawDreamBlockList(blocks, textLeft + tw / 2, y + (h - th) / 2, tw * 0.88, 1.15);
    } else {
      var maxW = w * 0.86;
      var headY = hasPhoto ? (y + h * 0.048) : (y + h * 0.20);
      shrinkDreamList(headBlocks, h * 0.16, maxW);
      var afterHeadY = drawDreamBlockList(headBlocks, x + w / 2, headY, maxW, 1.10);
      if (hasPhoto) drawOrnamentDivider(ctx, x + w / 2, afterHeadY + u * 0.2, u * 0.8, "#f3cf78", pal.amber);

      var bodyStartY = afterHeadY + (hasPhoto ? u * 2.4 : u * 5.0);
      if (hasPhoto) {
        var orbRP = Math.min(w * 0.30, h * 0.212);
        var orbCyP = Math.max(afterHeadY + orbRP + u * 2.8, y + h * 0.345);
        var orbCxP = x + w / 2;
        // Woven light ribbon circles gracefully behind and in front of the floating orb
        drawDreamWovenRibbon(ctx, orbCxP, orbCyP + orbRP * 0.12, orbRP * 1.62, orbRP * 0.44, u, tSec, isStatic, "back", pal.teal, pal.amber);
        drawDreamMoonPearlOrb(ctx, photoImg, orbCxP, orbCyP, orbRP, u, tSec, isStatic, orbP, pal.teal, pal.amber);
        drawDreamWovenRibbon(ctx, orbCxP, orbCyP + orbRP * 0.12, orbRP * 1.62, orbRP * 0.44, u, tSec, isStatic, "front", pal.teal, pal.amber);
        bodyStartY = orbCyP + orbRP + u * 5.2;
      }

      var availH = (y + h - u * 4.5) - bodyStartY;
      shrinkDreamList(bodyBlocks, Math.max(h * 0.22, availH), maxW * 0.92);
      var bodyH = measureDreamList(bodyBlocks, maxW * 0.92);
      var padT = u * 3.1, padB = u * 3.1;
      drawDreamMistStage(ctx, x + w / 2, bodyStartY - padT, w * 0.90, bodyH + padT + padB, u, tSec, isStatic, stageP, pal.teal, pal.amber);
      drawDreamBlockList(bodyBlocks, x + w / 2, bodyStartY, maxW * 0.92, 1.45);
    }

    // 8. Foreground Luminous Koi/Birds & Drifting Dream Fireflies (depth in front of island & stage)
    if (worldP > 0.35) {
      drawDreamLightCreatures(ctx, x, y, w, h, u, tSec, "front", isStatic, pal.teal, pal.amber);
      drawDreamAmbientFireflies(ctx, x, y, w, h, u, tSec, isStatic, sceneKey, pal.teal, pal.amber);
    }

    ctx.restore();
  }

  /* ========== FULL-SCREEN NEON EFFECT ANIMATION RENDERER ========== */
  function drawNeonCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic) {
    var t = currentTpl(), occ = currentOcc();
    var isInvite = state.section === "invite";
    var hasPhoto = photoImg !== null;
    var u = (wide ? Math.min(w, h * 1.45) : w) / 100;

    var neonA = "#00f5ff"; // Electric Cyan
    var neonB = "#ff2bd6"; // Hot Neon Magenta
    var neonC = "#ffe047"; // Laser Gold

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    // 1. Deep Cyber-Festive Obsidian Neon Backdrop
    var bg = ctx.createRadialGradient(x + w * 0.5, y + h * 0.34, 0, x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.85);
    bg.addColorStop(0, "#19083a");
    bg.addColorStop(0.48, "#09041c");
    bg.addColorStop(1, "#03010a");
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);

    // 2. Animated Neon Perspective Light Grid & Laser Wave Ribbons
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    // Glowing neon perspective horizon grid in lower half
    ctx.strokeStyle = "rgba(0, 245, 255, 0.14)";
    ctx.lineWidth = Math.max(1, u * 0.16);
    var gridY0 = y + h * 0.55;
    for (var gi = 0; gi < 10; gi++) {
      var gp = ((gi / 10) + (isStatic ? 0 : (tSec * 0.18) % 0.1)) % 1;
      var gy = gridY0 + Math.pow(gp, 1.8) * (h * 0.45);
      ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
    }
    for (var gx = -4; gx <= 4; gx++) {
      ctx.beginPath();
      ctx.moveTo(x + w * 0.5 + gx * w * 0.06, gridY0);
      ctx.lineTo(x + w * 0.5 + gx * w * 0.32, y + h);
      ctx.stroke();
    }

    // Flowing animated neon laser ribbons across background
    for (var r = 0; r < 3; r++) {
      ctx.beginPath();
      var rCol = r === 0 ? neonA : (r === 1 ? neonB : neonC);
      ctx.strokeStyle = rCol;
      ctx.shadowColor = rCol;
      ctx.shadowBlur = u * 2.8;
      ctx.lineWidth = Math.max(1.4, u * 0.34);
      ctx.globalAlpha = 0.42;
      for (var sx = 0; sx <= 24; sx++) {
        var rx = x + (sx / 24) * w;
        var ry = y + h * (0.20 + r * 0.24) + Math.sin(sx * 0.45 + tSec * (1.4 + r * 0.35) + r * 2.1) * h * 0.045;
        if (sx === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
      }
      ctx.stroke();
    }
    ctx.restore();

    // 3. Rotating Neon Mandala behind Hero Zone
    draw3DMandala(ctx, x + w * 0.5, y + h * (wide ? 0.5 : 0.35), Math.min(w, h) * 0.42, tSec * 1.4, neonA, neonB, 0.34);

    // 4. Pulsing Full-Screen Neon Edge Laser Frame (right along outer screen edges)
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var pulse = 0.65 + 0.35 * Math.sin(tSec * 3.2);
    var eGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    eGrad.addColorStop(0, neonA);
    eGrad.addColorStop(0.5, neonB);
    eGrad.addColorStop(1, neonC);
    ctx.strokeStyle = eGrad;
    ctx.shadowColor = neonA;
    ctx.shadowBlur = u * (2.6 + pulse * 1.8);
    ctx.lineWidth = Math.max(2.2, u * 0.62);
    ctx.strokeRect(x + u * 1.1, y + u * 1.1, w - u * 2.2, h - u * 2.2);

    // Neon corner energy arcs
    var ca = u * 7.5;
    ctx.strokeStyle = "#ffffff";
    ctx.shadowColor = neonB;
    ctx.shadowBlur = u * 2.4;
    ctx.lineWidth = Math.max(1.8, u * 0.42);
    [[x + u * 2.2, y + u * 2.2, 1, 1], [x + w - u * 2.2, y + u * 2.2, -1, 1],
     [x + u * 2.2, y + h - u * 2.2, 1, -1], [x + w - u * 2.2, y + h - u * 2.2, -1, -1]].forEach(function (c) {
      ctx.beginPath();
      ctx.moveTo(c[0], c[1] + c[3] * ca);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(c[0] + c[2] * ca, c[1]);
      ctx.stroke();
    });
    ctx.restore();

    // 5. Typography Blocks
    var blocks = [];
    if (occ.subtitle) {
      blocks.push({ role: "subtitle", text: "⚡  " + occ.subtitle + "  ⚡", size: (wide ? 2.7 : 3.05) * u, weight: "700", color: neonA, font: FONT_SANS, gap: 0.9 * u });
    }
    blocks.push({ role: "title", text: occ.title, size: (wide ? 5.3 : 6.0) * u, weight: "700", color: "#ffffff", font: FONT_SERIF, goldTitle: true, gap: 1.4 * u });
    if (state.to.trim()) {
      blocks.push({ role: "names", text: state.to, size: (isInvite ? 6.0 : 5.2) * u, weight: "700", color: neonC, font: FONT_SERIF, gap: 1.3 * u });
    }
    if (isInvite && (state.when.trim() || state.place.trim())) {
      var wl = state.when.trim() && state.place.trim() ? state.when + "  ·  " + state.place : state.when + state.place;
      blocks.push({ role: "when", text: wl, size: 3.35 * u, weight: "600", color: "#ffffff", font: FONT_SANS, pill: true, gap: 1.5 * u });
    }
    var msg = currentMessage();
    if (msg.trim()) {
      blocks.push({ role: "message", text: msg, size: 3.35 * u, weight: "500", color: "#f2f8ff", font: FONT_SANS, gap: 1.5 * u });
    }
    if (state.from.trim()) {
      blocks.push({ role: "from", text: isInvite ? state.from : withLovePrefix() + state.from, size: 3.3 * u, weight: "600", color: neonA, font: FONT_SERIF, italic: true, gap: 0 });
    }

    function fontStr(b) { return (b.italic ? "italic " : "") + b.weight + " " + b.size + "px " + b.font; }
    function measureList(list, maxW) {
      var totalH = 0;
      for (var i = 0; i < list.length; i++) {
        ctx.font = fontStr(list[i]);
        totalH += wrapText(ctx, list[i].text, maxW).length * list[i].size * 1.35 + list[i].gap + (list[i].pill ? u * 1.6 : 0);
      }
      return totalH;
    }
    function shrinkList(list, availH, maxW) {
      var totalH = measureList(list, maxW);
      if (totalH <= availH || totalH <= 0) return;
      var k = availH / totalH;
      for (var i = 0; i < list.length; i++) { list[i].size *= k; list[i].gap *= k; }
    }

    function drawNeonPhoto(pcx, pcy, pr) {
      ctx.save();
      // Pulsing concentric neon electric rings
      ctx.globalCompositeOperation = "lighter";
      for (var k = 0; k < 3; k++) {
        var rRing = pr * (1.06 + k * 0.09 + 0.025 * Math.sin(tSec * 3.5 + k * 1.4));
        var col = k === 0 ? neonA : (k === 1 ? neonB : neonC);
        ctx.strokeStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = u * 2.8;
        ctx.lineWidth = Math.max(1.5, u * (0.48 - k * 0.1));
        ctx.beginPath();
        ctx.arc(pcx, pcy, rRing, tSec * (k % 2 ? -1.2 : 1.5), tSec * (k % 2 ? -1.2 : 1.5) + Math.PI * (1.55 + k * 0.12));
        ctx.stroke();
      }
      ctx.restore();
      drawCoverCircle(ctx, photoImg, pcx, pcy, pr);
      ctx.save();
      ctx.strokeStyle = "#ffffff";
      ctx.shadowColor = neonA;
      ctx.shadowBlur = u * 2.4;
      ctx.lineWidth = Math.max(1.8, u * 0.44);
      ctx.beginPath(); ctx.arc(pcx, pcy, pr, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    var blockCursor = 0;
    function drawNeonBlocks(list, cx, startY, maxW, isStaticMode) {
      var cy = startY;
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      var fx = "neon-zoom";
      var revealBase = isStaticMode ? 0.05 : 0.35;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        var bIdx = blockCursor++;
        ctx.font = fontStr(b);
        var lines = wrapText(ctx, b.text, maxW);
        var blockStart = revealBase + bIdx * 0.42;
        if (b.pill) {
          var pw = Math.min(maxW, ctx.measureText(lines[0] || "").width + u * 6.5);
          var ph = lines.length * b.size * 1.35 + u * 1.4;
          ctx.save();
          ctx.fillStyle = "rgba(8, 4, 28, 0.78)";
          ctx.strokeStyle = neonA;
          ctx.shadowColor = neonA;
          ctx.shadowBlur = u * 1.8;
          ctx.lineWidth = Math.max(1.3, u * 0.28);
          ctx.beginPath(); ctx.roundRect(cx - pw / 2, cy - u * 0.35, pw, ph, ph / 2); ctx.fill(); ctx.stroke();
          ctx.restore();
          cy += u * 0.35;
        }
        var isHero = b.goldTitle || b.role === "names";
        var col = b.goldTitle ? "#ffffff" : (b.role === "names" ? neonC : b.color);
        for (var j = 0; j < lines.length; j++) {
          ctx.save();
          ctx.shadowColor = b.goldTitle ? neonB : (b.role === "names" ? neonA : neonB);
          ctx.shadowBlur = u * (isHero ? 3.2 : 1.4);
          var l3Here = active3DForRole(b.role);
          if (l3Here) draw3DLineEntry(ctx, lines[j], cx, cy, b.size, l3Here, u, tSec, blockStart + j * 0.18, isStaticMode);
          else drawKineticTamilLine(ctx, lines[j], cx, cy, b.size, col, t, u, tSec, blockStart + j * 0.18, isHero, isStaticMode, fx, bIdx * 13 + j * 5, false);
          ctx.restore();
          cy += b.size * 1.35;
        }
        cy += b.gap + (b.pill ? u * 0.85 : 0);
      }
      return cy;
    }

    applyDesignerType(blocks);
    var headCount = occ.subtitle ? 2 : 1;
    var headBlocks = blocks.slice(0, headCount);
    var bodyBlocks = blocks.slice(headCount);
    var maxW = w * 0.85;
    var headY = hasPhoto ? (y + h * 0.055) : (y + h * 0.22);
    shrinkList(headBlocks, h * 0.16, maxW);
    var afterHeadY = drawNeonBlocks(headBlocks, x + w / 2, headY, maxW, !!isStatic);

    var bodyStartY = afterHeadY + (hasPhoto ? u * 2.5 : u * 5.0);
    if (hasPhoto) {
      var pr = Math.min(w * 0.295, h * 0.208);
      var pcy = Math.max(afterHeadY + pr + u * 3.0, y + h * 0.355);
      drawNeonPhoto(x + w / 2, pcy, pr);
      bodyStartY = pcy + pr + u * 5.2;
    }

    var availBodyH = (y + h - u * 9.0) - bodyStartY;
    shrinkList(bodyBlocks, Math.max(h * 0.22, availBodyH), maxW * 0.94);
    var mBodyH = measureList(bodyBlocks, maxW * 0.94);

    // Neon dark-glass stage behind body text
    ctx.save();
    var sx0 = x + w * 0.05, sy0 = bodyStartY - u * 2.8, sw = w * 0.90, sh = mBodyH + u * 5.6;
    ctx.fillStyle = "rgba(8, 3, 24, 0.72)";
    ctx.strokeStyle = neonB;
    ctx.shadowColor = neonB;
    ctx.shadowBlur = u * 2.2;
    ctx.lineWidth = Math.max(1.3, u * 0.28);
    ctx.beginPath(); ctx.roundRect(sx0, sy0, sw, sh, u * 2.4); ctx.fill(); ctx.stroke();
    ctx.restore();

    drawNeonBlocks(bodyBlocks, x + w / 2, bodyStartY, maxW * 0.94, !!isStatic);

    // Floating Neon Electric Sparks
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (var sp = 0; sp < 26; sp++) {
      var sxp = x + w * (((sp * 0.173 + 0.05) % 0.90) + 0.05) + Math.sin(tSec * 1.8 + sp) * u * 2.0;
      var syp = y + h * (1 - ((tSec * (0.04 + (sp % 4) * 0.015) + sp * 0.11) % 1));
      var sr = u * (0.45 + (sp % 3) * 0.35);
      var sc = sp % 3 === 0 ? neonA : (sp % 3 === 1 ? neonB : neonC);
      ctx.fillStyle = sc;
      ctx.shadowColor = sc;
      ctx.shadowBlur = u * 1.6;
      ctx.beginPath(); ctx.arc(sxp, syp, sr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    if (hasWatermark()) {
      ctx.font = "600 " + (2.15 * u) + "px " + FONT_SANS;
      ctx.fillStyle = "rgba(0, 245, 255, 0.75)";
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.fillText("Wishora · JMR Apps", x + w / 2, y + h - u * 2.4);
    }
    ctx.restore();
  }

  /* ========== PRESERVED EARLIER CARD GENERATIONS (73fdfc4, 0d7755d/25778c2, 3521c32, fe2de0c) ========== */
  function drawLegacyGenerationCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic, styleId) {
    var t = currentTpl(), occ = currentOcc();
    var isInvite = state.section === "invite";
    var hasPhoto = photoImg !== null;
    var u = (wide ? Math.min(w, h * 1.45) : w) / 100;
    var premLight = t.id === "ivory-gold";

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = u * 4.5;
    ctx.shadowOffsetY = u * 2.2;

    var rad = styleId === "classic-simple" ? u * 1.8 : u * 2.6;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, rad);
    var cg = ctx.createRadialGradient(x + w * 0.5, y + h * 0.25, 0, x + w * 0.5, y + h * 0.48, Math.max(w, h) * 0.85);
    cg.addColorStop(0, t.card1); cg.addColorStop(1, t.card2);
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.clip();

    var gg = foilGradient(ctx, x, y, x + w, y + h, t);
    var pad = u * 3.4;

    if (styleId === "classic-simple") {
      // 73fdfc4: Earliest simple clean card — crisp double border, calm layout
      ctx.strokeStyle = t.gold1;
      ctx.lineWidth = Math.max(1.5, u * 0.45);
      ctx.beginPath(); ctx.roundRect(x + pad, y + pad, w - 2 * pad, h - 2 * pad, rad * 0.7); ctx.stroke();
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = Math.max(0.8, u * 0.18);
      ctx.beginPath(); ctx.roundRect(x + pad + u * 1.3, y + pad + u * 1.3, w - 2 * (pad + u * 1.3), h - 2 * (pad + u * 1.3), rad * 0.5); ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (styleId === "luxury-3d-v1" || styleId === "wishora-v2") {
      // 0d7755d / 25778c2 / 3521c32: Velvet + silk damask + rotating 3D mandala + royal borders
      ctx.save();
      ctx.strokeStyle = t.gold1;
      ctx.globalAlpha = 0.06;
      ctx.lineWidth = Math.max(1, u * 0.2);
      var step = u * 11;
      for (var gx = x; gx < x + w + step; gx += step) {
        for (var gy = y; gy < y + h + step; gy += step) {
          ctx.beginPath(); ctx.arc(gx, gy, step * 0.42, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.restore();

      draw3DMandala(ctx, x + w * 0.5, y + h * (wide ? 0.5 : 0.28), Math.min(w, h) * 0.34, tSec, t.gold1, t.gold2, styleId === "wishora-v2" ? 0.28 : 0.20);

      ctx.strokeStyle = gg;
      ctx.lineWidth = Math.max(1.5, u * 0.55);
      ctx.beginPath(); ctx.roundRect(x + pad, y + pad, w - 2 * pad, h - 2 * pad, rad * 0.7); ctx.stroke();
      var pad2 = pad + u * 1.5;
      ctx.lineWidth = Math.max(1, u * 0.24);
      innerFramePath(ctx, t, x + pad2, y + pad2, w - 2 * pad2, h - 2 * pad2, u, rad * 0.5);
      ctx.stroke();
    } else if (styleId === "premium-foil") {
      // fe2de0c: Premium Gold-Foil Card — velvet grain, wide embossed gold foil band, ornate corner filigree, edge ornaments
      ctx.save();
      ctx.globalAlpha = premLight ? 0.55 : 0.9;
      ctx.fillStyle = velvetPattern(ctx);
      ctx.fillRect(x, y, w, h);
      ctx.restore();

      draw3DMandala(ctx, x + w * 0.5, y + h * (wide ? 0.5 : 0.28), Math.min(w, h) * 0.34, tSec, t.gold1, t.gold2, 0.22);

      var bandW = u * 1.35;
      ctx.save();
      ctx.strokeStyle = gg;
      ctx.lineWidth = bandW;
      ctx.beginPath(); ctx.roundRect(x + bandW * 0.75, y + bandW * 0.75, w - bandW * 1.5, h - bandW * 1.5, rad * 0.9); ctx.stroke();
      ctx.restore();

      embossStroke(ctx, function (c) { c.beginPath(); c.roundRect(x + pad, y + pad, w - 2 * pad, h - 2 * pad, rad * 0.7); }, gg, Math.max(1.5, u * 0.62), u, premLight);
      var pad2f = pad + u * 1.65;
      embossStroke(ctx, function (c) { innerFramePath(c, t, x + pad2f, y + pad2f, w - 2 * pad2f, h - 2 * pad2f, u, rad * 0.5); }, gg, Math.max(1, u * 0.30), u, premLight);

      var cs = u * 1.15;
      drawCornerFiligree(ctx, x + pad, y + pad, 1, 1, cs, gg, u, premLight);
      drawCornerFiligree(ctx, x + w - pad, y + pad, -1, 1, cs, gg, u, premLight);
      drawCornerFiligree(ctx, x + pad, y + h - pad, 1, -1, cs, gg, u, premLight);
      drawCornerFiligree(ctx, x + w - pad, y + h - pad, -1, -1, cs, gg, u, premLight);
      drawEdgeOrnament(ctx, x + w / 2, y + pad, 0, cs, gg, u, premLight);
      drawEdgeOrnament(ctx, x + w / 2, y + h - pad, Math.PI, cs, gg, u, premLight);
    }

    // Typography & Photo for preserved legacy generations
    var inkMain = premLight ? "#2a1506" : "#fff8eb";
    var inkGold = premLight ? "#8f550d" : t.gold1;
    var blocks = [];
    if (occ.subtitle) blocks.push({ role: "subtitle", text: "✦  " + occ.subtitle + "  ✦", size: 2.9 * u, weight: "600", color: inkGold, font: FONT_SANS, gap: 0.9 * u });
    blocks.push({ role: "title", text: occ.title, size: 5.5 * u, weight: "700", color: inkMain, font: FONT_SERIF, goldTitle: true, gap: 1.5 * u });
    if (state.to.trim()) blocks.push({ role: "names", text: state.to, size: (isInvite ? 5.6 : 4.9) * u, weight: "700", color: inkGold, font: FONT_SERIF, gap: 1.3 * u });
    if (isInvite && (state.when.trim() || state.place.trim())) {
      var wl = state.when.trim() && state.place.trim() ? state.when + "  ·  " + state.place : state.when + state.place;
      blocks.push({ role: "when", text: wl, size: 3.3 * u, weight: "600", color: inkMain, font: FONT_SANS, gap: 1.4 * u });
    }
    var msg = currentMessage();
    if (msg.trim()) blocks.push({ role: "message", text: msg, size: 3.25 * u, weight: "500", color: inkMain, font: FONT_SANS, gap: 1.5 * u });
    if (state.from.trim()) blocks.push({ role: "from", text: isInvite ? state.from : withLovePrefix() + state.from, size: 3.2 * u, weight: "600", color: inkGold, font: FONT_SERIF, italic: true, gap: 0 });

    function fontStr(b) { return (b.italic ? "italic " : "") + b.weight + " " + b.size + "px " + b.font; }
    function measureList(list, maxW) {
      var th = 0;
      for (var i = 0; i < list.length; i++) { ctx.font = fontStr(list[i]); th += wrapText(ctx, list[i].text, maxW).length * list[i].size * 1.35 + list[i].gap; }
      return th;
    }
    function shrinkList(list, availH, maxW) {
      var th = measureList(list, maxW);
      if (th <= availH || th <= 0) return;
      var k = availH / th;
      for (var i = 0; i < list.length; i++) { list[i].size *= k; list[i].gap *= k; }
    }
    var cursor = 0;
    function drawList(list, cx, startY, maxW) {
      var cy = startY;
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      var staticTxt = isStatic || styleId === "classic-simple";
      for (var i = 0; i < list.length; i++) {
        var b = list[i], bi = cursor++;
        ctx.font = fontStr(b);
        var lines = wrapText(ctx, b.text, maxW);
        for (var j = 0; j < lines.length; j++) {
          var l3Here = active3DForRole(b.role);
          if (l3Here) draw3DLineEntry(ctx, lines[j], cx, cy, b.size, l3Here, u, tSec, 0.2 + bi * 0.4 + j * 0.18, staticTxt);
          else drawKineticTamilLine(ctx, lines[j], cx, cy, b.size, b.color, t, u, tSec, 0.2 + bi * 0.4 + j * 0.18, b.goldTitle || b.role === "names", staticTxt, state.letterFx || "mega", bi * 11 + j * 5, premLight);
          cy += b.size * 1.35;
        }
        cy += b.gap;
      }
      return cy;
    }

    var maxW = w * 0.78;
    applyDesignerType(blocks);
    var headCount = occ.subtitle ? 2 : 1;
    var headBlocks = blocks.slice(0, headCount);
    var bodyBlocks = blocks.slice(headCount);
    shrinkList(headBlocks, h * 0.16, maxW);
    var afterH = drawList(headBlocks, x + w / 2, y + h * 0.095, maxW);

    var bodyY = afterH + u * 2.5;
    if (hasPhoto) {
      var pr = Math.min(w * 0.265, h * 0.195);
      var pcy = Math.max(afterH + pr + u * 2.2, y + h * 0.35);
      if (styleId === "premium-foil") {
        drawJewelPhoto(ctx, photoImg, x + w / 2, pcy, pr, pr, "circle", t, gg, u, tSec, premLight);
      } else {
        drawCoverCircle(ctx, photoImg, x + w / 2, pcy, pr);
        ctx.strokeStyle = gg; ctx.lineWidth = Math.max(1.8, u * 0.55);
        ctx.beginPath(); ctx.arc(x + w / 2, pcy, pr, 0, Math.PI * 2); ctx.stroke();
      }
      bodyY = pcy + pr + u * 4.2;
    }
    drawDivider(ctx, x + w / 2, bodyY - u * 1.8, w * 0.22, gg, u, premLight);
    shrinkList(bodyBlocks, Math.max(h * 0.22, (y + h - u * 9.0) - bodyY), maxW);
    drawList(bodyBlocks, x + w / 2, bodyY, maxW);

    if (hasWatermark()) {
      ctx.font = "600 " + (2.1 * u) + "px " + FONT_SANS;
      ctx.fillStyle = inkGold; ctx.globalAlpha = 0.72;
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.fillText("Wishora · JMR Apps", x + w / 2, y + h - pad * 1.5);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  /* Draw 3D tumbling foreground petals & gold sparkles */
  function draw3DPetals(ctx, W, H, tSec, t) {
    for (var i = 0; i < PETALS.length; i++) {
      var p = PETALS[i];
      var yNorm = (p.y + tSec * p.speed * 0.65) % 1.12 - 0.06;
      var xNorm = p.x + Math.sin(tSec * 0.9 + p.phase) * p.sway;
      var inCenter = xNorm > 0.18 && xNorm < 0.82 && yNorm > 0.45 && yNorm < 0.88;
      var px = xNorm * W;
      var py = yNorm * H;
      var rx = tSec * p.rotSpeed + p.phase;
      var ry = tSec * p.rotSpeed * 0.7 + p.phase;
      var sz = Math.min(W, H) * 0.011 * p.size * p.z;

      ctx.save();
      ctx.translate(px, py);
      if (p.kind === 0 && !inCenter) {
        // Subtle translucent drifting gold-tinted silk petal near edges
        ctx.rotate(rx * 0.45);
        ctx.scale(Math.max(0.25, Math.abs(Math.cos(ry))), 1);
        ctx.globalAlpha = Math.min(0.55, 0.18 + p.z * 0.28);
        ctx.fillStyle = t.petal;
        ctx.beginPath();
        ctx.moveTo(0, -sz);
        ctx.bezierCurveTo(sz * 0.85, -sz * 0.45, sz * 0.75, sz * 0.55, 0, sz);
        ctx.bezierCurveTo(-sz * 0.7, sz * 0.45, -sz * 0.8, -sz * 0.4, 0, -sz);
        ctx.closePath();
        ctx.fill();
      } else {
        // Soft shimmering gold dust bokeh orb
        var a = inCenter ? 0.18 : 0.42;
        ctx.globalCompositeOperation = "lighter";
        var bg = ctx.createRadialGradient(0, 0, 0, 0, 0, sz * 1.6);
        bg.addColorStop(0, "rgba(255, 244, 205, " + a + ")");
        bg.addColorStop(0.45, "rgba(248, 208, 118, " + (a * 0.4) + ")");
        bg.addColorStop(1, "rgba(255, 240, 190, 0)");
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(0, 0, sz * 1.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  /* ---------- Whole Tamil Grapheme Cluster Segmenter ---------- */
  var tamilSegmenter = (typeof Intl !== "undefined" && Intl.Segmenter)
    ? new Intl.Segmenter("ta", { granularity: "grapheme" })
    : null;

  /* ========== TRUE 3D BEVELED / EXTRUDED DESIGNER TYPOGRAPHY ENGINE ========== */
  var LETTER3D = {
    "gold-3d":     { extTop: "#8a5a12", extBot: "#3a2104", rim: "#fff1b8", rimW: 0.034, face: [[0, "#fffbe6"], [0.22, "#ffe28a"], [0.46, "#f2b93c"], [0.62, "#fff0b0"], [0.84, "#d8931f"], [1, "#a8640c"]], spec: "rgba(255,255,246,0.80)", glint: "rgba(255,255,255,0.92)", shadow: "rgba(0,0,0,0.62)", glow: null },
    "diamond-3d":  { extTop: "#2b4a86", extBot: "#0b1530", rim: "#ffffff", rimW: 0.036, face: [[0, "#ffffff"], [0.2, "#e6f4ff"], [0.42, "#a9d4f5"], [0.56, "#ffffff"], [0.78, "#c9dcf0"], [1, "#7fa6d6"]], spec: "rgba(255,255,255,0.95)", glint: "rgba(255,255,255,1)", shadow: "rgba(0,0,12,0.66)", glow: "rgba(170,220,255,0.55)", stars: true },
    "rosegold-3d": { extTop: "#7a2f3c", extBot: "#34101a", rim: "#ffe3d6", rimW: 0.034, face: [[0, "#fff4ee"], [0.24, "#ffd0c0"], [0.48, "#e79a86"], [0.64, "#ffe2d4"], [0.86, "#c9746a"], [1, "#9c4a4a"]], spec: "rgba(255,246,232,0.85)", glint: "rgba(255,250,244,0.95)", shadow: "rgba(20,0,6,0.62)", glow: null },
    "neon-3d":     { extTop: "#3a1a7a", extBot: "#12063a", rim: "#e8ffff", rimW: 0.05, face: [[0, "#ffffff"], [0.25, "#8ff6ff"], [0.5, "#22d8ff"], [0.72, "#ff6fe0"], [1, "#c02ad8"]], spec: "rgba(255,255,255,0.9)", glint: "rgba(255,255,255,0.95)", shadow: "rgba(0,0,0,0.7)", glow: "#35e6ff", glow2: "#ff4fd8", tube: true },
    "brass-3d":    { extTop: "#7a2a10", extBot: "#330e06", rim: "#ffd98a", rimW: 0.036, face: [[0, "#fff4c8"], [0.22, "#ffc95a"], [0.46, "#f29a1e"], [0.62, "#ffe08a"], [0.84, "#d0701a"], [1, "#8e3c0a"]], spec: "rgba(255,250,226,0.82)", glint: "rgba(255,255,240,0.95)", shadow: "rgba(10,0,0,0.66)", glow: "rgba(255,140,40,0.55)" }
  };
  var LETTER3D_LIST = [
    { id: "auto", ta: "✨ தானியங்கி" },
    { id: "gold-3d", ta: "👑 அரச 3D தங்கம்" },
    { id: "diamond-3d", ta: "💎 3D வைர கிறிஸ்டல்" },
    { id: "rosegold-3d", ta: "🌹 3D ரோஸ் கோல்ட்" },
    { id: "neon-3d", ta: "⚡ 3D நியான் கிளாஸ்" },
    { id: "brass-3d", ta: "🔥 3D கோவில் பித்தளை" },
    { id: "flat", ta: "◻ கிளாசிக் (தட்டையான)" }
  ];
  function active3DStyle() {
    var sel = state.letter3d || "auto";
    if (sel === "flat") return null;
    if (LETTER3D[sel]) return sel;
    var tp = currentTpl();
    return tp && tp.l3d && LETTER3D[tp.l3d] ? tp.l3d : null;
  }
  function active3DForRole(role) {
    if (role !== "title" && role !== "names") return null;
    return active3DStyle();
  }

  /* Draws one centred text line with real 3D depth.
     cx = centre x, topY = top of the line (textBaseline "top" convention), size = font px.
     o: { font, alpha, scale, t, static, u, weight } */
  function draw3DText(ctx, text, cx, topY, size, styleId, o) {
    o = o || {};
    var S = LETTER3D[styleId] || LETTER3D["gold-3d"];
    text = String(text || "");
    if (!text.trim()) return;
    var alpha = o.alpha == null ? 1 : Math.max(0, Math.min(1, o.alpha));
    if (alpha <= 0.01) return;
    var u = o.u || size / 6;
    ctx.save();
    if (o.font) ctx.font = o.font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var sc = o.scale == null ? 1 : o.scale;
    var midY = topY + size * 0.54;
    ctx.translate(cx, midY);
    if (sc !== 1) ctx.scale(sc, sc);
    ctx.globalAlpha = alpha;
    var tw = ctx.measureText(text).width;

    // 1. Deep grounded ambient drop shadow
    ctx.save();
    ctx.shadowColor = S.shadow;
    ctx.shadowBlur = size * 0.2;
    ctx.shadowOffsetX = size * 0.05;
    ctx.shadowOffsetY = size * 0.16;
    ctx.fillStyle = S.extBot;
    ctx.fillText(text, size * 0.02, size * 0.1);
    ctx.restore();

    // Outer neon bloom / ember glow behind the letters
    if (S.glow) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.shadowColor = S.glow;
      ctx.shadowBlur = size * (S.tube ? 0.42 : 0.26) * (o.static ? 1 : 0.9 + 0.1 * Math.sin((o.t || 0) * 3));
      ctx.strokeStyle = S.glow;
      ctx.lineWidth = Math.max(1, size * 0.03);
      ctx.lineJoin = "round";
      ctx.strokeText(text, 0, 0);
      if (S.glow2) { ctx.shadowColor = S.glow2; ctx.shadowOffsetX = size * 0.05; ctx.shadowOffsetY = size * 0.05; ctx.strokeText(text, 0, 0); }
      ctx.restore();
    }

    // 2. Multi-step extrusion stack (scaled with font size -> same depth at HD and 4K)
    var steps = size > 90 ? 12 : 9;
    var depth = size * 0.16;
    var eg = ctx.createLinearGradient(0, -size * 0.5, 0, size * 0.62);
    eg.addColorStop(0, S.extTop); eg.addColorStop(1, S.extBot);
    ctx.lineJoin = "round";
    for (var i = steps; i >= 1; i--) {
      var k = i / steps;
      var dx = depth * 0.62 * k, dy = depth * k;
      ctx.fillStyle = k > 0.7 ? S.extBot : eg;
      ctx.fillText(text, dx, dy);
      ctx.strokeStyle = k > 0.55 ? S.extBot : eg;
      ctx.lineWidth = Math.max(0.6, size * 0.012);
      ctx.strokeText(text, dx, dy);
    }

    // 3. Crisp metallic / crystal outer rim (bevel edge)
    ctx.lineJoin = "round";
    ctx.strokeStyle = S.extBot;
    ctx.lineWidth = Math.max(1, size * (S.rimW + 0.03));
    ctx.strokeText(text, size * 0.012, size * 0.02);
    ctx.strokeStyle = S.rim;
    ctx.lineWidth = Math.max(1, size * S.rimW);
    ctx.strokeText(text, 0, 0);

    // 4. Rich multi-stop vertical metallic / crystal face gradient + diagonal sheen band
    var fg = ctx.createLinearGradient(0, -size * 0.5, 0, size * 0.5);
    for (var f = 0; f < S.face.length; f++) fg.addColorStop(S.face[f][0], S.face[f][1]);
    ctx.fillStyle = fg;
    ctx.fillText(text, 0, 0);
    var dg = ctx.createLinearGradient(-tw / 2, -size * 0.5, tw / 2, size * 0.5);
    dg.addColorStop(0, "rgba(255,255,255,0.0)");
    dg.addColorStop(0.35, "rgba(255,255,255,0.0)");
    dg.addColorStop(0.5, "rgba(255,255,255,0.22)");
    dg.addColorStop(0.65, "rgba(255,255,255,0.0)");
    dg.addColorStop(1, "rgba(255,255,255,0.0)");
    ctx.fillStyle = dg;
    ctx.fillText(text, 0, 0);

    // 5a. Top-edge bright specular highlight (thin copy shifted up, masked to glyph via lighter blend is too strong;
    //     instead draw a light stroke clipped by re-filling the face on top offset down)
    ctx.save();
    ctx.globalAlpha = alpha * 0.55;
    ctx.fillStyle = S.spec;
    ctx.fillText(text, 0, -Math.max(0.6, size * 0.028));
    ctx.fillStyle = fg;
    ctx.globalAlpha = alpha;
    ctx.fillText(text, 0, 0);
    ctx.restore();

    // 5b. Animated moving diagonal light glint (masked to the glyphs on an offscreen canvas)
    var t = o.static ? 1.2 : (o.t || 0);
    var pad = Math.ceil(size * 0.45);
    var ow = Math.ceil(tw + pad * 2), oh = Math.ceil(size * 1.7 + pad * 2);
    if (ow > 2 && oh > 2 && ow < 9000) {
      if (!draw3DText._c) draw3DText._c = document.createElement("canvas");
      var oc = draw3DText._c;
      if (oc.width !== ow || oc.height !== oh) { oc.width = ow; oc.height = oh; }
      var octx = oc.getContext("2d");
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.clearRect(0, 0, ow, oh);
      octx.font = ctx.font;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillStyle = "#fff";
      octx.fillText(text, ow / 2, oh / 2);
      octx.globalCompositeOperation = "source-in";
      var cyc = ((t * 0.28) % 1.4) / 1.4; // sweeps, then pauses
      var gp = -0.25 + cyc * 1.5;
      var gx = gp * ow;
      var bw = Math.max(size * 0.55, ow * 0.09);
      var lg = octx.createLinearGradient(gx - bw, 0, gx + bw, oh * 0.6);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(0.42, "rgba(255,255,255,0)");
      lg.addColorStop(0.5, S.glint);
      lg.addColorStop(0.58, "rgba(255,255,255,0)");
      lg.addColorStop(1, "rgba(255,255,255,0)");
      octx.fillStyle = lg;
      octx.fillRect(0, 0, ow, oh);
      octx.globalCompositeOperation = "source-over";
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = alpha * 0.85;
      ctx.drawImage(oc, -ow / 2, -oh / 2);
      ctx.restore();
    }

    // Diamond sparkle stars on the lettering
    if (S.stars) {
      for (var s = 0; s < 3; s++) {
        var sx = -tw / 2 + tw * (0.12 + s * 0.37) + Math.sin(t * 0.7 + s) * size * 0.05;
        var sy = -size * (0.36 - (s % 2) * 0.1);
        var tw2 = o.static ? 0.8 : 0.35 + 0.65 * Math.abs(Math.sin(t * 2.1 + s * 1.9));
        var rr = size * 0.13 * tw2;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = alpha * tw2;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(sx, sy - rr * 1.8); ctx.quadraticCurveTo(sx, sy, sx + rr * 1.8, sy); ctx.quadraticCurveTo(sx, sy, sx, sy + rr * 1.8); ctx.quadraticCurveTo(sx, sy, sx - rr * 1.8, sy); ctx.quadraticCurveTo(sx, sy, sx, sy - rr * 1.8);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  /* Line-level wrapper with a gentle entrance (fade + rise) that keeps whole-line shaping (no ligature breaks). */
  function draw3DLineEntry(ctx, line, cx, topY, size, styleId, u, tSec, startSec, isStatic) {
    var alpha = 1, scale = 1, dy = 0;
    if (!isStatic) {
      var p = Math.max(0, Math.min(1, (tSec - startSec) / 0.75));
      if (p <= 0) return;
      var e = easeOutCubic(p);
      alpha = Math.min(1, p * 1.8);
      scale = 0.82 + 0.18 * e;
      dy = (1 - e) * size * 0.35;
    }
    draw3DText(ctx, line, cx, topY + dy, size, styleId, { alpha: alpha, scale: scale, t: tSec, static: isStatic, u: u });
  }

  /* Occasion-matched 3D decor for the new premium 3D templates (drawn over the card edges, never over text) */
  function draw3DTemplateDecor(ctx, W, H, tSec, tpl, isStatic) {
    if (!tpl || !tpl.is3d) return;
    var u = Math.min(W, H) / 100;
    var t = isStatic ? 2.5 : tSec;
    var g1 = tpl.gold1, g2 = tpl.gold2;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();

    // Palette-tinted edge vignette (skipped on light/pastel templates so they stay bright & airy)
    var prof = getTemplateProfile(tpl);
    if (!prof.light) {
      var vg = ctx.createRadialGradient(W * 0.5, H * 0.45, Math.min(W, H) * 0.42, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, tpl.bg1);
      ctx.save(); ctx.globalAlpha = 0.36; ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
    }

    // 3D bevelled double frame
    var m = u * 2.2;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(0,0,0,0.55)"; ctx.lineWidth = u * 1.1;
    ctx.strokeRect(m + u * 0.35, m + u * 0.5, W - 2 * m, H - 2 * m);
    var fg = ctx.createLinearGradient(0, 0, W, H);
    fg.addColorStop(0, "#fff6d8"); fg.addColorStop(0.25, g1); fg.addColorStop(0.5, g2); fg.addColorStop(0.75, g1); fg.addColorStop(1, "#fff2c4");
    ctx.strokeStyle = fg; ctx.lineWidth = u * 0.75;
    ctx.strokeRect(m, m, W - 2 * m, H - 2 * m);
    ctx.strokeStyle = g1; ctx.lineWidth = u * 0.22; ctx.globalAlpha = 0.8;
    ctx.strokeRect(m + u * 1.5, m + u * 1.5, W - 2 * (m + u * 1.5), H - 2 * (m + u * 1.5));
    ctx.globalAlpha = 1;

    function ball(cx, cy, r, c1, c2) {
      var bg = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
      bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.25, c1); bg.addColorStop(1, c2);
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    }
    function gem(cx, cy, r, c1, c2) {
      ctx.save(); ctx.translate(cx, cy);
      var gg = ctx.createLinearGradient(-r, -r, r, r);
      gg.addColorStop(0, "#ffffff"); gg.addColorStop(0.4, c1); gg.addColorStop(1, c2);
      ctx.fillStyle = gg;
      ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r * 0.8, -r * 0.25); ctx.lineTo(r * 0.5, r); ctx.lineTo(-r * 0.5, r); ctx.lineTo(-r * 0.8, -r * 0.25); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke();
      ctx.restore();
    }
    function sparkle(cx, cy, r, col) {
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.quadraticCurveTo(cx, cy, cx + r, cy); ctx.quadraticCurveTo(cx, cy, cx, cy + r); ctx.quadraticCurveTo(cx, cy, cx - r, cy); ctx.quadraticCurveTo(cx, cy, cx, cy - r); ctx.fill();
      ctx.restore();
    }
    function flower(cx, cy, r, col) {
      ctx.save(); ctx.translate(cx, cy);
      for (var p = 0; p < 6; p++) {
        ctx.rotate(Math.PI / 3);
        var pg = ctx.createRadialGradient(0, -r * 0.6, 0, 0, -r * 0.6, r * 0.7);
        pg.addColorStop(0, "#fff0ea"); pg.addColorStop(1, col);
        ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(0, -r * 0.62, r * 0.36, r * 0.62, 0, 0, Math.PI * 2); ctx.fill();
      }
      ball(0, 0, r * 0.28, "#ffe9a8", "#c8902e");
      ctx.restore();
    }
    var d = tpl.decor;
    var corners = [[m, m], [W - m, m], [m, H - m], [W - m, H - m]];

    if (d === "palace" || d === "crown") {
      // hanging pearl-gold garlands along the top edge
      for (var i = 0; i <= 18; i++) {
        var gx = m + (W - 2 * m) * i / 18;
        var gy = m + u * 1.8 + Math.sin(i / 18 * Math.PI * 6) * u * 0.0 + (i % 3 === 1 ? u * 2.2 : i % 3 === 2 ? u * 1.0 : 0);
        ball(gx, gy, u * (i % 3 === 1 ? 0.95 : 0.65), g1, g2);
      }
      corners.forEach(function (c, ci) {
        gem(c[0], c[1], u * 3.2, g1, g2);
      });
      if (d === "crown") {
        // 3D crown at top centre
        var kx = W / 2, ky = m + u * 7.5, kw = u * 11;
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = u * 1.5; ctx.shadowOffsetY = u * 0.6;
        var cg = ctx.createLinearGradient(0, ky - kw * 0.6, 0, ky + kw * 0.3);
        cg.addColorStop(0, "#fff4c0"); cg.addColorStop(0.5, g1); cg.addColorStop(1, g2);
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.moveTo(kx - kw / 2, ky + kw * 0.28); ctx.lineTo(kx - kw / 2, ky - kw * 0.25); ctx.lineTo(kx - kw * 0.25, ky); ctx.lineTo(kx, ky - kw * 0.55); ctx.lineTo(kx + kw * 0.25, ky); ctx.lineTo(kx + kw / 2, ky - kw * 0.25); ctx.lineTo(kx + kw / 2, ky + kw * 0.28); ctx.closePath(); ctx.fill();
        ctx.restore();
        ball(kx, ky - kw * 0.55, u * 0.9, "#ff9ad0", "#b0206a");
        ball(kx - kw / 2, ky - kw * 0.25, u * 0.7, "#9ad8ff", "#2050b0");
        ball(kx + kw / 2, ky - kw * 0.25, u * 0.7, "#9affc8", "#208050");
      }
    } else if (d === "floral" || d === "rings") {
      corners.forEach(function (c) {
        flower(c[0], c[1], u * 5.2, "#e79a9a");
        flower(c[0] + (c[0] < W / 2 ? u * 6 : -u * 6), c[1] + (c[1] < H / 2 ? u * 2.5 : -u * 2.5), u * 2.6, "#f2b8b0");
      });
      if (d === "rings") {
        var rx = W / 2, ry = m + u * 7;
        ctx.save(); ctx.strokeStyle = fg; ctx.lineWidth = u * 0.9;
        ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = u; ctx.shadowOffsetY = u * 0.4;
        ctx.beginPath(); ctx.arc(rx - u * 2.6, ry, u * 3.4, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(rx + u * 2.6, ry, u * 3.4, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        gem(rx - u * 2.6, ry - u * 3.6, u * 1.5, "#ffffff", "#9fd0ff");
      }
      // drifting rose petals
      for (var rp = 0; rp < 10; rp++) {
        var px = ((Math.sin(rp * 12.9) * 0.5 + 0.5) * 0.9 + 0.05) * W;
        var py = (((rp * 0.1) + t * 0.03) % 1) * H;
        var side = rp % 2 ? W * 0.06 : W * 0.94;
        ctx.save(); ctx.globalAlpha = 0.75; ctx.translate(rp % 3 ? side : px, py); ctx.rotate(t * 0.6 + rp);
        ctx.fillStyle = rp % 2 ? "#f4a8b0" : "#ffd0c8";
        ctx.beginPath(); ctx.ellipse(0, 0, u * 1.6, u * 0.9, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    } else if (d === "stars" || d === "diamond" || d === "fireworks") {
      for (var s = 0; s < 26; s++) {
        var sx = (Math.sin(s * 37.1) * 0.5 + 0.5) * W;
        var sy = (Math.cos(s * 19.7) * 0.5 + 0.5) * H;
        if (sx > W * 0.16 && sx < W * 0.84 && sy > H * 0.12 && sy < H * 0.9) continue;
        var tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.8 + s));
        sparkle(sx, sy, u * (0.8 + (s % 3) * 0.5) * tw, s % 4 === 0 ? "#ffe9a8" : "#e8f6ff");
      }
      corners.forEach(function (c) { gem(c[0], c[1], u * 3.4, d === "fireworks" ? "#ffe08a" : "#dff2ff", d === "fireworks" ? "#b8862a" : "#5a86c8"); });
      if (d === "fireworks") {
        [[0.16, 0.2, "#ffd76a"], [0.84, 0.24, "#8fd8ff"], [0.12, 0.8, "#ff9ad8"], [0.88, 0.78, "#ffe9a8"]].forEach(function (f, fi) {
          var ph = (t * 0.45 + fi * 0.27) % 1;
          var rad = u * (3 + ph * 9);
          ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = (1 - ph) * 0.9;
          for (var k = 0; k < 14; k++) {
            var a = k / 14 * Math.PI * 2;
            ball(f[0] * W + Math.cos(a) * rad, f[1] * H + Math.sin(a) * rad, u * 0.45, "#ffffff", f[2]);
          }
          ctx.restore();
        });
      }
    } else if (d === "neon") {
      var cols = ["#35e6ff", "#ff4fd8", "#ffe14f", "#7dff9a"];
      for (var n = 0; n < 22; n++) {
        var nx = (Math.sin(n * 29.3) * 0.5 + 0.5) * W;
        var ny = (((n * 0.07) + t * 0.05) % 1) * H;
        if (nx > W * 0.14 && nx < W * 0.86) nx = n % 2 ? W * 0.07 : W * 0.93;
        ctx.save(); ctx.globalAlpha = 0.85; ctx.shadowColor = cols[n % 4]; ctx.shadowBlur = u * 2;
        if (n % 3 === 0) { ball(nx, ny, u * 2.6, cols[n % 4], "#200840"); ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = u * 0.2; ctx.beginPath(); ctx.moveTo(nx, ny + u * 2.6); ctx.lineTo(nx + u * 0.6, ny + u * 6); ctx.stroke(); }
        else sparkle(nx, ny, u * 2.2, cols[n % 4]);
        ctx.restore();
      }
    } else if (d === "brass" || d === "diyas" || d === "pongal") {
      // brass kalasam / diya lamps along the bottom edge, mango-leaf toran on top
      for (var ml = 0; ml <= 14; ml++) {
        var mx = m + (W - 2 * m) * ml / 14;
        ctx.save(); ctx.translate(mx, m + u * 1.2);
        var lg2 = ctx.createLinearGradient(0, 0, 0, u * 5);
        lg2.addColorStop(0, ml % 2 ? "#7ccf4a" : "#4fae36"); lg2.addColorStop(1, "#1f5e1a");
        ctx.fillStyle = lg2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(u * 1.8, u * 2.4, 0, u * 5.2); ctx.quadraticCurveTo(-u * 1.8, u * 2.4, 0, 0); ctx.fill();
        ctx.restore();
        if (ml < 14) ball(mx + (W - 2 * m) / 28, m + u * 1.0, u * 0.6, "#ffd36a", "#b8741a");
      }
      var lamps = d === "pongal" ? 3 : 5;
      for (var lp = 0; lp < lamps; lp++) {
        var lx = W * (0.5 + (lp - (lamps - 1) / 2) * 0.17), ly = H - m - u * 3.2;
        if (d === "pongal" && lp === 1) {
          // 3D pongal pot
          var pot = ctx.createLinearGradient(lx - u * 5, 0, lx + u * 5, 0);
          pot.addColorStop(0, "#8a3e12"); pot.addColorStop(0.4, "#d8762a"); pot.addColorStop(1, "#5a2408");
          ctx.fillStyle = pot; ctx.beginPath(); ctx.ellipse(lx, ly, u * 5.2, u * 3.6, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#fff8e6"; ctx.beginPath(); ctx.ellipse(lx, ly - u * 2.6, u * 4.6, u * 1.6, 0, 0, Math.PI * 2); ctx.fill();
          continue;
        }
        var br = ctx.createLinearGradient(lx - u * 3, 0, lx + u * 3, 0);
        br.addColorStop(0, "#7a4a10"); br.addColorStop(0.45, "#f0b84a"); br.addColorStop(1, "#6a3a08");
        ctx.fillStyle = br; ctx.beginPath(); ctx.moveTo(lx - u * 3.2, ly); ctx.quadraticCurveTo(lx, ly + u * 3.2, lx + u * 3.2, ly); ctx.closePath(); ctx.fill();
        var fl = 1 + 0.12 * Math.sin(t * 9 + lp);
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        var flg = ctx.createRadialGradient(lx, ly - u * 1.6, 0, lx, ly - u * 1.6, u * 3.2 * fl);
        flg.addColorStop(0, "rgba(255,250,210,0.95)"); flg.addColorStop(0.4, "rgba(255,170,50,0.6)"); flg.addColorStop(1, "rgba(255,90,0,0)");
        ctx.fillStyle = flg; ctx.beginPath(); ctx.arc(lx, ly - u * 1.6, u * 3.2 * fl, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      corners.forEach(function (c) { if (c[1] > H / 2) return; ball(c[0], c[1], u * 2.2, "#ffd27a", "#8a4a10"); });
    } else if (d === "baby") {
      corners.forEach(function (c) { ball(c[0], c[1], u * 3.0, "#ffe6b8", "#d6a050"); });
      for (var bb = 0; bb < 12; bb++) {
        var bx = (Math.sin(bb * 21.3) * 0.5 + 0.5) * W;
        var byy = (Math.cos(bb * 13.1) * 0.5 + 0.5) * H;
        if (bx > W * 0.15 && bx < W * 0.85) bx = bb % 2 ? W * 0.08 : W * 0.92;
        ctx.save(); ctx.globalAlpha = 0.7;
        ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = u * 0.18;
        ctx.beginPath(); ctx.arc(bx, byy + Math.sin(t + bb) * u, u * (1.4 + (bb % 3) * 0.8), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      // crescent moon top centre
      ctx.save(); ctx.fillStyle = "#ffe9b0"; ctx.shadowColor = "#ffd98a"; ctx.shadowBlur = u * 2;
      ctx.beginPath(); ctx.arc(W / 2, m + u * 6.5, u * 3.2, Math.PI * 0.42, Math.PI * 1.58);
      ctx.quadraticCurveTo(W / 2 - u * 0.6, m + u * 6.5, W / 2 + Math.cos(Math.PI * 0.42) * u * 3.2, m + u * 6.5 + Math.sin(Math.PI * 0.42) * u * 3.2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function splitTamilGraphemes(text) {
    var str = String(text || "");
    if (!str) return [];
    if (tamilSegmenter) {
      var segs = [];
      for (var item of tamilSegmenter.segment(str)) segs.push(item.segment);
      return segs;
    }
    // Fallback: keep Tamil base letters attached to vowel signs, pulli (0BCD), and ZWJ/ZWNJ
    var re = /.[\u0B82\u0B83\u0BBE-\u0BCD\u0BD7\u200C\u200D\uFE0F]*/gu;
    return str.match(re) || [str];
  }

  /* ---------- Kinetic 3D Tamil Letter-by-Letter Renderer (Refined Gold Foil, Zero Garish Neon) ---------- */
  function drawKineticTamilLine(ctx, line, cx, cy, fontSize, fillStyle, tpl, u, tSec, startSec, isHero, isStatic, fx, seedOffset, isLight) {
    var clusters = splitTamilGraphemes(line);
    if (!clusters.length) return;

    var widths = [];
    var totalW = 0;
    for (var i = 0; i < clusters.length; i++) {
      var cw = ctx.measureText(clusters[i]).width;
      widths.push(cw);
      totalW += cw;
    }

    var isAccentGlow = (fx === "mega" || fx === "neon-zoom");
    var luxuryGlowPalette = ["#fae19c", "#ffd8a8", "#ffe8b3", "#f7c58a"];
    var stagger = isHero ? 0.08 : 0.025;
    var animDur = isHero ? 0.92 : 0.58;
    var xCursor = cx - totalW / 2;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (var idx = 0; idx < clusters.length; idx++) {
      var ch = clusters[idx];
      var gw = widths[idx];
      var gx = xCursor + gw / 2;
      var gy = cy + fontSize * 0.54;
      xCursor += gw;

      if (!ch || !ch.trim()) continue;

      var localT = isStatic ? 10 : (tSec - (startSec + idx * stagger));
      if (localT < -0.05) continue;

      var rawP = Math.max(0, Math.min(1, localT / animDur));
      var p = easeOutCubic(rawP);
      var inv = 1 - p;

      // Alternate every grapheme: even from ABOVE (-1), odd from BELOW (+1)
      var dir = ((idx + seedOffset) % 2 === 0) ? -1 : 1;

      var dy = 0, dx = 0, rotZ = 0, spinY = 0, scale = 1, alpha = Math.min(1, rawP * 2.2);

      if (fx === "mega" || fx === "updown-spin") {
        dy = dir * inv * fontSize * (isHero ? 4.4 : 2.5);
        dx = Math.sin(inv * Math.PI * 2 + idx) * inv * fontSize * 0.65;
        spinY = inv * Math.PI * (isHero ? 2.8 : 1.8) * dir;
        rotZ = inv * Math.PI * (isHero ? 1.2 : 0.65) * -dir;
        var zoomWave = rawP < 0.7 ? (0.38 + rawP * 1.3) : (1.29 - (rawP - 0.7) * 0.96);
        scale = isStatic ? 1 : (p < 1 ? zoomWave : 1 + Math.sin(tSec * 2.8 + idx * 0.45) * (isHero ? 0.022 : 0));
      } else if (fx === "neon-zoom") {
        dy = dir * inv * fontSize * 3.0;
        spinY = inv * Math.PI * 2.0 * dir;
        rotZ = inv * 0.85 * dir;
        scale = isStatic ? 1 : (p < 1 ? (2.4 - 1.4 * p) : 1 + Math.sin(tSec * 3.8 + idx * 0.5) * (isHero ? 0.035 : 0.01));
      } else if (fx === "fireworks") {
        var ang = (idx * 1.15 + seedOffset) % (Math.PI * 2);
        dx = Math.cos(ang) * inv * fontSize * 3.5;
        dy = (Math.sin(ang) * 0.6 + dir * 0.9) * inv * fontSize * 3.5;
        spinY = inv * Math.PI * 3.2 * dir;
        rotZ = inv * Math.PI * 1.5 * dir;
        scale = isStatic ? 1 : (0.25 + 0.75 * p + Math.sin(p * Math.PI) * 0.3);
      } else {
        dy = dir * inv * fontSize * 3.8;
        dx = Math.cos(inv * Math.PI * 1.5 + idx * 0.8) * inv * fontSize * 1.8;
        spinY = inv * Math.PI * 2.0 * dir;
        rotZ = Math.sin(inv * Math.PI * 2) * 0.65 * dir;
        scale = isStatic ? 1 : (0.48 + 0.52 * p + Math.sin(p * Math.PI) * 0.2);
      }

      var cosY = Math.cos(spinY);
      var sinY = Math.sin(spinY);
      var scaleX3d = (Math.abs(cosY) < 0.18 ? (cosY < 0 ? -0.18 : 0.18) : cosY) * scale;
      var skewY3d = sinY * 0.2 * inv;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.translate(gx + dx, gy + dy);
      ctx.rotate(rotZ);
      ctx.transform(scaleX3d, skewY3d, 0, scale, 0, 0);

      // Subtle warm gold light flash as letter lands
      if (!isStatic && rawP > 0.18 && rawP < 0.96 && isHero) {
        var burstA = Math.sin(rawP * Math.PI) * 0.45;
        var rg = ctx.createRadialGradient(0, 0, 0, 0, 0, fontSize * 0.95);
        rg.addColorStop(0, "rgba(255,250,235," + (burstA * 0.85) + ")");
        rg.addColorStop(0.4, "rgba(250,215,130," + (burstA * 0.45) + ")");
        rg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(0, 0, fontSize * 0.95, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Crisp luxury drop shadow for readability + tasteful embossed gold-foil aura (zero rainbow neon)
      if (isLight) {
        ctx.shadowColor = "rgba(255, 250, 240, 0.85)";
        ctx.shadowBlur = u * 0.6;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = u * 0.18;
        ctx.fillStyle = fillStyle;
        ctx.fillText(ch, 0, 0);
      } else {
        // Dark sculpted depth shadow first
        ctx.shadowColor = "rgba(0, 0, 0, 0.88)";
        ctx.shadowBlur = u * (isHero ? 1.8 : 1.1);
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = u * (isHero ? 0.42 : 0.25);
        ctx.fillStyle = fillStyle;
        ctx.fillText(ch, 0, 0);

        // Tasteful champagne-gold rim glow on hero lettering
        if (isHero && isAccentGlow) {
          var gCol = luxuryGlowPalette[(idx + Math.floor(tSec * 0.8)) % luxuryGlowPalette.length];
          ctx.shadowOffsetY = 0;
          ctx.shadowColor = gCol;
          ctx.shadowBlur = u * (fx === "neon-zoom" ? 2.2 : 1.35);
          ctx.fillStyle = fillStyle;
          ctx.fillText(ch, 0, 0);
        }
      }

      ctx.restore();
    }
    ctx.restore();
  }

  /* ---------- Realistic Champagne-Gold Fireworks Renderer ---------- */
  function drawFireworks(ctx, W, H, tSec, count) {
    var colors = ["#fff4cc", "#ffd27d", "#ffbe6b", "#ffe3a8", "#ffd4c2"];
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var capped = Math.min(count, 5);
    for (var i = 0; i < capped; i++) {
      var period = 2.8 + (i % 3) * 0.55;
      var phase = ((tSec + i * 0.93) % period) / period;
      var cx = W * (0.14 + ((i * 0.317 + 0.08) % 0.72));
      var cy = H * (0.09 + ((i * 0.173 + 0.04) % 0.26));
      var col = colors[i % colors.length];

      if (phase < 0.20) {
        var rp = phase / 0.20;
        var ry = cy + H * 0.22 * (1 - rp);
        ctx.strokeStyle = col;
        ctx.lineWidth = Math.max(1, Math.min(W, H) * 0.002);
        ctx.globalAlpha = 0.45 * rp;
        ctx.beginPath();
        ctx.moveTo(cx, ry + H * 0.035);
        ctx.lineTo(cx, ry);
        ctx.stroke();
      } else {
        var bp = (phase - 0.20) / 0.80;
        var easeB = 1 - Math.pow(1 - bp, 3);
        var fade = Math.max(0, 1 - bp * 1.05);
        var maxR = Math.min(W, H) * (0.10 + (i % 3) * 0.035);

        if (bp < 0.25) {
          var fg = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.45);
          fg.addColorStop(0, "rgba(255,250,235," + ((1 - bp / 0.25) * 0.55) + ")");
          fg.addColorStop(0.5, "rgba(255,210,120," + ((1 - bp / 0.25) * 0.22) + ")");
          fg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.globalAlpha = 1;
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.arc(cx, cy, maxR * 0.45, 0, Math.PI * 2); ctx.fill();
        }

        var sparks = 24;
        for (var s = 0; s < sparks; s++) {
          var a = (s / sparks) * Math.PI * 2 + i * 0.4;
          var spd = (s % 2 === 0 ? 1.0 : 0.65);
          var dist = maxR * easeB * spd;
          var grav = bp * bp * maxR * 0.42;
          var sx = cx + Math.cos(a) * dist;
          var sy = cy + Math.sin(a) * dist + grav;
          var tx = cx + Math.cos(a) * Math.max(0, dist - maxR * 0.16 * (1 - bp * 0.4));
          var ty = cy + Math.sin(a) * Math.max(0, dist - maxR * 0.16 * (1 - bp * 0.4)) + grav * 0.72;

          ctx.strokeStyle = col;
          ctx.globalAlpha = fade * 0.48;
          ctx.lineWidth = Math.max(0.8, Math.min(W, H) * 0.0018 * (1 - bp * 0.5));
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(sx, sy); ctx.stroke();

          ctx.fillStyle = "#fffdf5";
          ctx.globalAlpha = fade * 0.75;
          ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.9, Math.min(W, H) * 0.0022 * fade), 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  /* ---------- Realistic Drifting Silk Petals (Rose, Jasmine, Marigold — Zero Clip-Art!) ---------- */
  function drawFlyingFlowers(ctx, W, H, tSec, count) {
    var palettes = [
      { c1: "#fff8ec", c2: "#f3d7a8" }, // Ivory jasmine
      { c1: "#f5c26b", c2: "#d47e18" }, // Warm marigold
      { c1: "#f2a6b6", c2: "#a82d4a" }, // Velvet rose
      { c1: "#ffe7b8", c2: "#c99238" }  // Gold-dusted petal
    ];
    ctx.save();
    var n = Math.min(count, 16);
    for (var i = 0; i < n; i++) {
      var seed = (i + 1) * 19.37;
      var z = 0.4 + (i % 5) * 0.15;
      // Keep most petals drifting gracefully near the left/right edges so center typography stays spotless
      var lane = (i % 2 === 0) ? (0.04 + ((seed * 0.07) % 0.18)) : (0.78 + ((seed * 0.07) % 0.18));
      var px = lane * W + Math.sin(tSec * 1.1 + seed) * W * 0.045;
      var fy = ((seed * 0.291 + tSec * (0.048 + z * 0.04)) % 1.24) - 0.12;
      var py = fy * H;
      var r = Math.min(W, H) * (0.009 + z * 0.008);
      var rotZ = tSec * (0.7 + (i % 4) * 0.28) * (i % 2 === 0 ? 1 : -1) + seed;
      var tilt3d = Math.cos(tSec * 1.6 + seed);
      var pal = palettes[i % palettes.length];

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rotZ);
      ctx.scale(Math.max(0.24, Math.abs(tilt3d)), 1);
      ctx.globalAlpha = 0.35 + z * 0.42;

      var pg = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r * 1.2);
      pg.addColorStop(0, pal.c1);
      pg.addColorStop(1, pal.c2);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.bezierCurveTo(r * 0.95, -r * 0.55, r * 0.85, r * 0.65, 0, r);
      ctx.bezierCurveTo(-r * 0.75, r * 0.55, -r * 0.85, -r * 0.45, 0, -r);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  /* ---------- Soft Volumetric Bokeh & Warm Festival Lights ---------- */
  function drawGlowingLights(ctx, W, H, tSec, isNeon) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var cols = isNeon ? ["#fff2cc", "#ffd27d", "#ffcaa6", "#ffe8b8"] : ["#ffe494", "#ffbe55", "#fff4d2", "#ffd8a8"];
    var bulbs = 9;
    for (var i = 0; i < bulbs; i++) {
      var frac = (i + 0.5) / bulbs;
      var bx = W * (0.08 + frac * 0.84);
      var by = H * 0.025 + Math.sin(frac * Math.PI) * H * 0.032;
      var twinkle = 0.5 + 0.5 * Math.sin(tSec * 3.2 + i * 1.3);
      var rad = Math.min(W, H) * (0.028 + twinkle * 0.018);
      var c = cols[i % cols.length];
      var g = ctx.createRadialGradient(bx, by, 0, bx, by, rad);
      g.addColorStop(0, "rgba(255,252,240," + (0.65 * twinkle) + ")");
      g.addColorStop(0.35, c);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.42 * twinkle;
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- Camera View Sweep (Bottom->Top, Top->Bottom, Zoom In & Out) ---------- */
  function applyCameraSweep(ctx, W, H, tSec, forceRevealed) {
    if (forceRevealed) return;
    var cam = state.cameraFx || "both-zoom";
    if (cam === "steady") return;

    var scale = 1.0, panY = 0;
    if (cam === "both-zoom") {
      if (tSec < 2.8) {
        var p1 = easeInOutCubic(tSec / 2.8);
        scale = 1.0 + 0.14 * Math.sin(p1 * Math.PI * 0.85);
        panY = H * (0.09 * (1 - p1 * 2));
      } else if (tSec < 5.8) {
        var p2 = easeInOutCubic((tSec - 2.8) / 3.0);
        scale = 1.12 - 0.15 * Math.sin(p2 * Math.PI * 0.9);
        panY = H * (-0.09 + p2 * 0.16);
      } else {
        var p3 = easeOutCubic((tSec - 5.8) / 1.8);
        scale = 1.0 + Math.sin(tSec * 1.2) * 0.025 * p3;
        panY = H * 0.07 * (1 - p3);
      }
    } else if (cam === "bottom-up") {
      var pb = easeOutCubic(tSec / 3.2);
      scale = 1.14 - 0.14 * pb;
      panY = H * 0.14 * (1 - pb);
    } else if (cam === "top-down") {
      var pt = easeOutCubic(tSec / 3.2);
      scale = 1.14 - 0.14 * pt;
      panY = -H * 0.14 * (1 - pt);
    } else if (cam === "zoom-in-out") {
      scale = 1.0 + 0.13 * Math.sin(tSec * 1.15);
      panY = Math.sin(tSec * 0.75) * H * 0.025;
    }

    ctx.translate(W / 2, H / 2 + panY);
    ctx.scale(scale, scale);
    ctx.translate(-W / 2, -H / 2);
  }

  /* Master Frame Renderer (shared by Live Preview, HD/4K PNG, GIF, and HD/4K Video!) */
  /* ===== 4 Black & Gold Ultra-Luxury Procedural Canvas Templates ===== */
  function drawLuxuryBlackGoldCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic, tpl) {
    var u = Math.min(w, h) / 100;
    var t = isStatic ? 2.4 : tSec;
    var occ = currentOcc();
    var isInvite = state.section === "invite";
    var hasPhoto = !!photoImg;
    var style = tpl.luxStyle || "wedding-foil";
    var cx = x + w / 2;

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    // 1. Deep Obsidian / Midnight Velvet Base
    var baseG = ctx.createRadialGradient(cx, y + h * 0.36, u * 4, cx, y + h * 0.5, Math.max(w, h) * 0.85);
    if (style === "diamond-jubilee") {
      baseG.addColorStop(0, "#191524");
      baseG.addColorStop(0.55, "#0b0a12");
      baseG.addColorStop(1, "#040407");
    } else if (style === "mandala-diwali") {
      baseG.addColorStop(0, "#1b140d");
      baseG.addColorStop(0.52, "#0c0a0f");
      baseG.addColorStop(1, "#040406");
    } else {
      baseG.addColorStop(0, "#181312");
      baseG.addColorStop(0.55, "#0a090c");
      baseG.addColorStop(1, "#040305");
    }
    ctx.fillStyle = baseG;
    ctx.fillRect(x, y, w, h);

    // Helper: 4-point diamond star glint
    function drawStarGlint(sx, sy, r, col, alpha) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.globalAlpha = alpha;
      var sg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.4);
      sg.addColorStop(0, "#ffffff");
      sg.addColorStop(0.35, col);
      sg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fffdf5";
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.35); ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r * 1.35, 0);
      ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r * 1.35);
      ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r * 1.35, 0);
      ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r * 1.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Helper: Gold foil linear gradient
    function goldGrad(x0, y0, x1, y1) {
      var g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, "#fff4c6");
      g.addColorStop(0.28, "#f5d27a");
      g.addColorStop(0.55, "#c99228");
      g.addColorStop(0.82, "#f5d27a");
      g.addColorStop(1, "#fff2bd");
      return g;
    }

    // Helper: Intricate Mandala Vector Medallion
    function drawGoldMandala(mx, my, rad, alpha, lineCol) {
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(isStatic ? 0 : t * 0.06);
      ctx.globalAlpha = alpha;
      var rings = [1.0, 0.84, 0.66, 0.46, 0.28];
      for (var ri = 0; ri < rings.length; ri++) {
        ctx.beginPath();
        ctx.arc(0, 0, rad * rings[ri], 0, Math.PI * 2);
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = Math.max(1, u * (ri === 0 ? 0.34 : 0.2));
        ctx.stroke();
      }
      var petals = 16;
      for (var p = 0; p < petals; p++) {
        var ang = (p / petals) * Math.PI * 2;
        ctx.save();
        ctx.rotate(ang);
        // Outer lotus petal
        ctx.beginPath();
        ctx.moveTo(0, -rad * 0.46);
        ctx.quadraticCurveTo(rad * 0.13, -rad * 0.72, 0, -rad * 0.99);
        ctx.quadraticCurveTo(-rad * 0.13, -rad * 0.72, 0, -rad * 0.46);
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = Math.max(1, u * 0.24);
        ctx.stroke();
        // Inner filigree petal
        ctx.beginPath();
        ctx.moveTo(0, -rad * 0.18);
        ctx.quadraticCurveTo(rad * 0.08, -rad * 0.36, 0, -rad * 0.56);
        ctx.quadraticCurveTo(-rad * 0.08, -rad * 0.36, 0, -rad * 0.18);
        ctx.stroke();
        // Gold bead dot at tip
        ctx.fillStyle = "#fff1ba";
        ctx.beginPath();
        ctx.arc(0, -rad * 1.04, Math.max(1.2, u * 0.34), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // Helper: Glossy 3D Metallic Balloon
    function drawMetallicBalloon(bx, by, rx, ry, rot, kind) {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(rot);
      // Curly gold ribbon string
      ctx.beginPath();
      ctx.moveTo(0, ry + u * 0.5);
      ctx.bezierCurveTo(rx * 0.35, ry + u * 5, -rx * 0.35, ry + u * 10, rx * 0.15, ry + u * 16);
      ctx.strokeStyle = "rgba(245, 210, 122, 0.72)";
      ctx.lineWidth = Math.max(1, u * 0.22);
      ctx.stroke();
      // Balloon body
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      var bg = ctx.createRadialGradient(-rx * 0.34, -ry * 0.35, rx * 0.06, 0, 0, Math.max(rx, ry) * 1.15);
      if (kind === "black") {
        bg.addColorStop(0, "#6d6a75");
        bg.addColorStop(0.24, "#242228");
        bg.addColorStop(0.7, "#0b0a0e");
        bg.addColorStop(1, "#020203");
      } else if (kind === "rose") {
        bg.addColorStop(0, "#fff2ec");
        bg.addColorStop(0.24, "#f0b49d");
        bg.addColorStop(0.65, "#b86b58");
        bg.addColorStop(1, "#5c2b21");
      } else {
        bg.addColorStop(0, "#fffbe0");
        bg.addColorStop(0.24, "#f5d27a");
        bg.addColorStop(0.66, "#c28c24");
        bg.addColorStop(1, "#664308");
      }
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.strokeStyle = kind === "black" ? "rgba(245,210,122,0.38)" : "rgba(255,244,200,0.45)";
      ctx.lineWidth = Math.max(1, u * 0.16);
      ctx.stroke();
      // Crisp specular crescent highlight
      ctx.beginPath();
      ctx.ellipse(-rx * 0.36, -ry * 0.32, rx * 0.18, ry * 0.32, -0.35, 0, Math.PI * 2);
      ctx.fillStyle = kind === "black" ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.52)";
      ctx.fill();
      // Knot
      ctx.beginPath();
      ctx.moveTo(-rx * 0.12, ry * 0.96);
      ctx.lineTo(rx * 0.12, ry * 0.96);
      ctx.lineTo(0, ry * 1.14);
      ctx.closePath();
      ctx.fillStyle = kind === "black" ? "#1d1b20" : "#d8a23c";
      ctx.fill();
      ctx.restore();
    }

    // 2. Template-Specific Bespoke Black & Gold Background Art
    var gFoil = goldGrad(x, y, x + w, y + h);

    if (style === "wedding-foil") {
      // Subtle radial champagne glow behind center
      var wg = ctx.createRadialGradient(cx, y + h * 0.35, 0, cx, y + h * 0.35, Math.max(w, h) * 0.52);
      wg.addColorStop(0, "rgba(216, 171, 60, 0.12)");
      wg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = wg; ctx.fillRect(x, y, w, h);

      // Symmetrical Botanical Gold-Foil Corner Vines & Leaves
      var corners = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
      for (var ci = 0; ci < corners.length; ci++) {
        var sx = corners[ci][0], sy = corners[ci][1];
        ctx.save();
        ctx.translate(sx > 0 ? x + u * 4.5 : x + w - u * 4.5, sy > 0 ? y + u * 4.5 : y + h - u * 4.5);
        ctx.scale(sx, sy);
        // Curving gold vine stem
        ctx.beginPath();
        ctx.moveTo(0, u * 22);
        ctx.bezierCurveTo(u * 2, u * 8, u * 8, u * 2, u * 22, 0);
        ctx.strokeStyle = gFoil;
        ctx.lineWidth = Math.max(1.2, u * 0.34);
        ctx.stroke();
        // Secondary filigree swirl
        ctx.beginPath();
        ctx.moveTo(u * 2.5, u * 16);
        ctx.bezierCurveTo(u * 9, u * 12, u * 12, u * 9, u * 16, u * 2.5);
        ctx.strokeStyle = "rgba(245, 210, 122, 0.65)";
        ctx.lineWidth = Math.max(1, u * 0.2);
        ctx.stroke();
        // Gold botanical leaves along vine
        var leafPts = [[u * 3.5, u * 14, -0.9], [u * 7.5, u * 8.5, -0.6], [u * 14, u * 3.5, -0.25], [u * 10, u * 11, 0.55]];
        for (var li = 0; li < leafPts.length; li++) {
          ctx.save();
          ctx.translate(leafPts[li][0], leafPts[li][1]);
          ctx.rotate(leafPts[li][2]);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(u * 2.8, -u * 1.6, u * 5.6, 0);
          ctx.quadraticCurveTo(u * 2.8, u * 1.6, 0, 0);
          ctx.fillStyle = "rgba(245, 210, 122, 0.78)";
          ctx.fill();
          ctx.strokeStyle = "#fff4c6";
          ctx.lineWidth = Math.max(0.8, u * 0.14);
          ctx.stroke();
          ctx.restore();
        }
        // Crisp Architectural L-Bracket Accent
        ctx.beginPath();
        ctx.moveTo(-u * 1.2, u * 8.5); ctx.lineTo(-u * 1.2, -u * 1.2); ctx.lineTo(u * 8.5, -u * 1.2);
        ctx.strokeStyle = "#fff1b8";
        ctx.lineWidth = Math.max(1.5, u * 0.45);
        ctx.stroke();
        ctx.restore();
      }
      // Subtle top wax-seal crest emblem ("W")
      var sealY = y + u * 8.4;
      ctx.save();
      var sGrad = ctx.createRadialGradient(cx - u * 1.0, sealY - u * 1.0, u * 0.3, cx, sealY, u * 3.4);
      sGrad.addColorStop(0, "#fff8d6");
      sGrad.addColorStop(0.45, "#e5b546");
      sGrad.addColorStop(1, "#825410");
      ctx.fillStyle = sGrad;
      ctx.beginPath(); ctx.arc(cx, sealY, u * 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(255,244,200,0.85)";
      ctx.lineWidth = Math.max(1, u * 0.22);
      ctx.stroke();
      ctx.fillStyle = "#3c2103";
      ctx.font = "900 " + (u * 3.1) + "px 'Cinzel Decorative', Georgia, serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("W", cx, sealY + u * 0.12);
      ctx.restore();

    } else if (style === "mandala-diwali") {
      // Subtle tonal embossed background mandala
      drawGoldMandala(cx, y + h * 0.48, Math.min(w, h) * 0.52, 0.11, "#d8ab3c");
      // Warm golden light rays from upper-center mandala medallion
      var medY = hasPhoto ? y + h * 0.385 : y + h * 0.27;
      ctx.save();
      var rg = ctx.createRadialGradient(cx, medY, u * 2, cx, medY, Math.min(w, h) * 0.58);
      rg.addColorStop(0, "rgba(255, 226, 138, 0.32)");
      rg.addColorStop(0.45, "rgba(216, 171, 60, 0.12)");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(x, y, w, h);
      // Luminous layered gold vector mandala medallion
      drawGoldMandala(cx, medY, Math.min(w, h) * (hasPhoto ? 0.35 : 0.27), 0.72, gFoil);
      // Graceful curved gold accent arc sweeping around composition
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.48, Math.min(w, h) * 0.45, -Math.PI * 0.82, Math.PI * 0.18);
      ctx.strokeStyle = gFoil;
      ctx.lineWidth = Math.max(1.5, u * 0.4);
      ctx.globalAlpha = 0.65;
      ctx.stroke();
      ctx.restore();
      // Twin glowing diyas at bottom corners
      var diyaXs = [x + w * 0.16, x + w * 0.84];
      var diyaY = y + h - u * 7.8;
      for (var di = 0; di < 2; di++) {
        var dx = diyaXs[di];
        var flk = isStatic ? 1 : (0.9 + 0.12 * Math.sin(t * 7 + di * 2));
        var dg = ctx.createRadialGradient(dx, diyaY - u * 2.2, 0, dx, diyaY - u * 2.2, u * 7.5 * flk);
        dg.addColorStop(0, "rgba(255, 240, 180, 0.65)");
        dg.addColorStop(0.5, "rgba(216, 145, 30, 0.18)");
        dg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = dg;
        ctx.beginPath(); ctx.arc(dx, diyaY - u * 2.2, u * 7.5 * flk, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#c98b22";
        ctx.beginPath();
        ctx.moveTo(dx - u * 3.4, diyaY);
        ctx.quadraticCurveTo(dx, diyaY + u * 2.8, dx + u * 3.4, diyaY);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fff5be";
        ctx.beginPath();
        ctx.moveTo(dx, diyaY - u * 3.8 * flk);
        ctx.quadraticCurveTo(dx + u * 1.4, diyaY - u * 1.4, dx, diyaY - u * 0.2);
        ctx.quadraticCurveTo(dx - u * 1.4, diyaY - u * 1.4, dx, diyaY - u * 3.8 * flk);
        ctx.fill();
      }

    } else if (style === "gold-balloons") {
      // Warm champagne spotlight glow & celebratory bokeh
      var bSpot = ctx.createRadialGradient(cx, y + h * 0.34, u * 4, cx, y + h * 0.38, Math.max(w, h) * 0.58);
      bSpot.addColorStop(0, "rgba(245, 210, 122, 0.18)");
      bSpot.addColorStop(0.55, "rgba(216, 140, 90, 0.06)");
      bSpot.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bSpot; ctx.fillRect(x, y, w, h);

      // Matte-black double-gold-bordered centerpiece plaque
      var plX = x + w * 0.075, plY = y + h * 0.085, plW = w * 0.85, plH = h * 0.83;
      ctx.save();
      ctx.fillStyle = "rgba(9, 8, 12, 0.82)";
      ctx.beginPath(); ctx.roundRect(plX, plY, plW, plH, u * 2.6); ctx.fill();
      ctx.strokeStyle = gFoil; ctx.lineWidth = Math.max(1.5, u * 0.45); ctx.stroke();
      ctx.strokeStyle = "rgba(245, 210, 122, 0.45)"; ctx.lineWidth = Math.max(1, u * 0.16);
      ctx.beginPath(); ctx.roundRect(plX + u * 1.3, plY + u * 1.3, plW - u * 2.6, plH - u * 2.6, u * 1.8); ctx.stroke();
      ctx.restore();

      // Glossy 3D Black, Champagne-Gold & Rose-Gold Balloons framing the top & upper corners
      var bob = isStatic ? 0 : Math.sin(t * 1.6) * u * 0.7;
      drawMetallicBalloon(x + w * 0.13, y + h * 0.09 + bob, u * 7.8, u * 9.8, -0.22, "black");
      drawMetallicBalloon(x + w * 0.24, y + h * 0.06 - bob * 0.7, u * 6.4, u * 8.1, -0.08, "gold");
      drawMetallicBalloon(x + w * 0.08, y + h * 0.19 + bob * 0.5, u * 5.6, u * 7.0, -0.32, "rose");
      drawMetallicBalloon(x + w * 0.87, y + h * 0.09 - bob, u * 7.8, u * 9.8, 0.22, "black");
      drawMetallicBalloon(x + w * 0.76, y + h * 0.06 + bob * 0.7, u * 6.4, u * 8.1, 0.08, "gold");
      drawMetallicBalloon(x + w * 0.92, y + h * 0.19 - bob * 0.5, u * 5.6, u * 7.0, 0.32, "rose");

      // Hanging golden stars
      var hangXs = [0.34, 0.66, 0.19, 0.81];
      var hangLens = [u * 7.5, u * 7.5, u * 13.5, u * 13.5];
      for (var hi = 0; hi < hangXs.length; hi++) {
        var hx = x + w * hangXs[hi], hy = y + hangLens[hi];
        ctx.strokeStyle = "rgba(245, 210, 122, 0.55)";
        ctx.lineWidth = Math.max(1, u * 0.16);
        ctx.beginPath(); ctx.moveTo(hx, y + u * 2.2); ctx.lineTo(hx, hy); ctx.stroke();
        drawStarGlint(hx, hy, u * 1.9, "#f5d27a", 0.92);
      }

    } else if (style === "diamond-jubilee") {
      // Midnight & warm golden bokeh orbs
      var bokeh = [
        [0.14, 0.16, 8, "rgba(245,210,122,0.16)"], [0.85, 0.14, 10, "rgba(216,171,60,0.14)"],
        [0.20, 0.82, 11, "rgba(245,210,122,0.12)"], [0.82, 0.78, 9, "rgba(180,220,255,0.14)"],
        [0.50, 0.22, 14, "rgba(200,232,255,0.11)"], [0.10, 0.50, 7, "rgba(245,210,122,0.12)"],
        [0.90, 0.46, 7.5, "rgba(210,235,255,0.13)"]
      ];
      for (var bi = 0; bi < bokeh.length; bi++) {
        var bk = bokeh[bi];
        var bkx = x + w * bk[0], bky = y + h * bk[1], bkr = u * bk[2];
        var bkg = ctx.createRadialGradient(bkx, bky, 0, bkx, bky, bkr);
        bkg.addColorStop(0, bk[3]); bkg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = bkg; ctx.beginPath(); ctx.arc(bkx, bky, bkr, 0, Math.PI * 2); ctx.fill();
      }
      // Sparkling Diamond-Encrusted Circular Milestone Wreath / Crest
      var wrCy = hasPhoto ? y + h * 0.385 : y + h * 0.28;
      var wrR = Math.min(w * 0.335, h * 0.228);
      ctx.save();
      ctx.translate(cx, wrCy);
      // Outer silver-platinum & gold halo rings
      ctx.beginPath(); ctx.arc(0, 0, wrR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(235, 246, 255, 0.75)";
      ctx.lineWidth = Math.max(1.5, u * 0.42); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, wrR + u * 1.4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(245, 210, 122, 0.65)";
      ctx.lineWidth = Math.max(1, u * 0.22); ctx.stroke();
      // 28 faceted crystal diamonds around the wreath
      var dCount = 28;
      for (var dj = 0; dj < dCount; dj++) {
        var da = (dj / dCount) * Math.PI * 2 + (isStatic ? 0 : t * 0.08);
        var dxp = Math.cos(da) * (wrR + u * 0.7);
        var dyp = Math.sin(da) * (wrR + u * 0.7);
        var dr = u * (dj % 2 === 0 ? 1.35 : 0.9);
        ctx.save();
        ctx.translate(dxp, dyp);
        ctx.rotate(da + Math.PI / 4);
        var dg2 = ctx.createLinearGradient(-dr, -dr, dr, dr);
        dg2.addColorStop(0, "#ffffff"); dg2.addColorStop(0.45, "#d8f0ff"); dg2.addColorStop(1, "#8ab4d8");
        ctx.fillStyle = dg2;
        ctx.beginPath();
        ctx.moveTo(0, -dr); ctx.lineTo(dr * 0.85, 0); ctx.lineTo(0, dr); ctx.lineTo(-dr * 0.85, 0);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      // Shimmering starlight glints around the diamond wreath
      for (var si = 0; si < 8; si++) {
        var sa = (si / 8) * Math.PI * 2 + 0.3;
        var tw = isStatic ? 0.9 : (0.55 + 0.45 * Math.sin(t * 3.5 + si * 1.4));
        drawStarGlint(cx + Math.cos(sa) * (wrR + u * 2.2), wrCy + Math.sin(sa) * (wrR + u * 2.2), u * (1.8 + (si % 2) * 0.9), si % 2 === 0 ? "#e6f5ff" : "#f5d27a", tw);
      }
    }

    // 3. Universal Double Gold Hairline Luxury Outer Border
    var bm = u * 2.5;
    ctx.save();
    ctx.strokeStyle = gFoil;
    ctx.lineWidth = Math.max(1.5, u * 0.48);
    ctx.strokeRect(x + bm, y + bm, w - 2 * bm, h - 2 * bm);
    ctx.strokeStyle = "rgba(245, 210, 122, 0.48)";
    ctx.lineWidth = Math.max(1, u * 0.16);
    ctx.strokeRect(x + bm + u * 1.2, y + bm + u * 1.2, w - 2 * (bm + u * 1.2), h - 2 * (bm + u * 1.2));
    ctx.restore();

    // Floating subtle golden dust sparks
    for (var sp = 0; sp < 18; sp++) {
      var spx = x + ((sp * 73.1 + 19) % 92 + 4) * w / 100;
      var spy = y + ((sp * 47.7 + 11 + (isStatic ? 0 : -t * 3.2)) % 92 + 92) % 92 * h / 100;
      var spa = isStatic ? 0.55 : (0.28 + 0.48 * Math.sin(t * 2.6 + sp));
      drawStarGlint(spx, spy, u * (0.75 + (sp % 3) * 0.35), style === "diamond-jubilee" && sp % 2 === 0 ? "#e8f6ff" : "#f5d27a", spa);
    }

    // 4. Typography Blocks (honors user fonts, colors, scale, and 3D gold/diamond lettering)
    var tx = state.text || {};
    var fScale = Math.max(0.78, Math.min(1.3, tx.scale || 1));
    var fSerif = tx.font === "sans" ? FONT_SANS : FONT_SERIF;
    var fSans  = tx.font === "serif" ? FONT_SERIF : FONT_SANS;

    var blocks = [];
    if (occ.subtitle) {
      blocks.push({ role: "subtitle", text: "✦  " + occ.subtitle + "  ✦", size: (wide ? 2.45 : 2.75) * u * fScale, weight: "700", color: "#f5d27a", font: fSans, gap: 0.9 * u });
    }
    blocks.push({ role: "title", text: occ.title, size: (wide ? 5.2 : 5.9) * u * fScale, weight: "700", color: tx.title || "#f5d27a", font: fSerif, heroTitle: true, gap: 1.3 * u });
    if (state.to.trim()) {
      blocks.push({ role: "names", text: state.to, size: (isInvite ? 5.5 : 4.95) * u * fScale, weight: "700", color: tx.names || "#fff3cc", font: fSerif, gap: 1.2 * u });
    }
    if (isInvite && (state.when.trim() || state.place.trim())) {
      var wl = state.when.trim() && state.place.trim() ? state.when + "  ·  " + state.place : state.when + state.place;
      blocks.push({ role: "when", text: wl, size: 3.05 * u * fScale, weight: "600", color: "#f5d27a", font: fSans, pill: true, gap: 1.2 * u });
    }
    var msg = currentMessage().trim();
    if (msg) {
      blocks.push({ role: "message", text: msg, size: (wide ? 3.05 : 3.35) * u * fScale, weight: "500", color: tx.message || "#f2eadc", font: fSans, gap: 1.2 * u });
    }
    if (state.from.trim()) {
      blocks.push({ role: "from", text: state.from, size: (wide ? 3.0 : 3.25) * u * fScale, weight: "600", color: "#f5d27a", font: fSerif, gap: 0 });
    }
    applyDesignerType(blocks);

    function measureLux(list, maxW) {
      var total = 0;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        ctx.font = b.weight + " " + b.size + "px " + b.font;
        var lines = wrapText(ctx, b.text, maxW);
        total += lines.length * b.size * 1.34 + b.gap + (b.pill ? u * 1.6 : 0);
      }
      return total;
    }
    function shrinkLux(list, maxH, maxW) {
      var tries = 0;
      while (measureLux(list, maxW) > maxH && tries < 10) {
        for (var i = 0; i < list.length; i++) { list[i].size *= 0.91; list[i].gap *= 0.91; }
        tries++;
      }
    }
    function drawLuxPhoto(pcx, pcy, pr) {
      ctx.save();
      // Ambient luxury halo behind portrait
      var pg = ctx.createRadialGradient(pcx, pcy, pr * 0.72, pcx, pcy, pr * 1.32);
      pg.addColorStop(0, style === "diamond-jubilee" ? "rgba(210, 238, 255, 0.36)" : "rgba(245, 210, 122, 0.34)");
      pg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(pcx, pcy, pr * 1.32, 0, Math.PI * 2); ctx.fill();
      // Dark velvet interior disc (looks seamless with bg-removed portraits)
      ctx.fillStyle = "#0e0b12";
      ctx.beginPath(); ctx.arc(pcx, pcy, pr, 0, Math.PI * 2); ctx.fill();
      // Portrait image
      drawCoverCircle(ctx, photoImg, pcx, pcy, pr);
      // Double bevelled gold / diamond metallic ring
      ctx.beginPath(); ctx.arc(pcx, pcy, pr + u * 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = style === "diamond-jubilee" ? "#eef8ff" : gFoil;
      ctx.lineWidth = Math.max(2, u * 0.95);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(pcx, pcy, pr + u * 1.55, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(245, 210, 122, 0.65)";
      ctx.lineWidth = Math.max(1, u * 0.25);
      ctx.stroke();
      ctx.restore();
    }
    function drawLuxBlocks(list, tcx, startY, maxW, baseSec) {
      var cy = startY;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        ctx.font = b.weight + " " + b.size + "px " + b.font;
        var lines = wrapText(ctx, b.text, maxW);
        var bStart = baseSec + i * 0.22;
        if (b.pill) {
          var pw = Math.min(maxW, ctx.measureText(lines[0] || "").width + u * 6.0);
          var ph = lines.length * b.size * 1.34 + u * 1.3;
          ctx.save();
          ctx.beginPath(); ctx.roundRect(tcx - pw / 2, cy - u * 0.35, pw, ph, ph * 0.5);
          ctx.fillStyle = "rgba(18, 14, 10, 0.85)"; ctx.fill();
          ctx.strokeStyle = "rgba(245, 210, 122, 0.72)"; ctx.lineWidth = Math.max(1, u * 0.24); ctx.stroke();
          ctx.restore();
          cy += u * 0.32;
        }
        for (var j = 0; j < lines.length; j++) {
          var l3Here = active3DForRole(b.role);
          if (l3Here) {
            draw3DLineEntry(ctx, lines[j], tcx, cy, b.size, l3Here, u, tSec, bStart + j * 0.14, isStatic);
          } else {
            ctx.save();
            ctx.font = b.weight + " " + b.size + "px " + b.font;
            ctx.textAlign = "center"; ctx.textBaseline = "top";
            ctx.shadowColor = "rgba(0,0,0,0.85)"; ctx.shadowBlur = u * 1.2; ctx.shadowOffsetY = u * 0.25;
            ctx.fillStyle = b.color;
            ctx.fillText(lines[j], tcx, cy);
            ctx.restore();
          }
          cy += b.size * 1.34;
        }
        cy += b.gap + (b.pill ? u * 0.65 : 0);
        if ((b.heroTitle || b.role === "names") && i < list.length - 1) {
          drawOrnamentDivider(ctx, tcx, cy - b.gap * 0.5, u * 0.9, "#f5d27a", "#c8952e");
        }
      }
      return cy;
    }

    var headCount = occ.subtitle ? 2 : 1;
    var headBlocks = blocks.slice(0, headCount);
    var bodyBlocks = blocks.slice(headCount);

    if (wide) {
      var left = x + w * 0.08, right = x + w * 0.92, textLeft = left;
      if (hasPhoto) {
        var prW = Math.min(w * 0.20, h * 0.36);
        var pcxW = left + prW + w * 0.03;
        drawLuxPhoto(pcxW, y + h * 0.50, prW);
        textLeft = pcxW + prW + w * 0.05;
      }
      var twW = right - textLeft;
      shrinkLux(blocks, h * 0.72, twW * 0.90);
      var thW = measureLux(blocks, twW * 0.90);
      drawLuxBlocks(blocks, textLeft + twW / 2, y + (h - thW) / 2, twW * 0.90, 0.4);
    } else {
      var maxW = w * 0.80;
      var topPad = style === "wedding-foil" ? h * 0.095 : (style === "gold-balloons" ? h * 0.115 : h * 0.075);
      var headY = hasPhoto ? (y + topPad) : (y + h * 0.22);
      shrinkLux(headBlocks, h * 0.16, maxW);
      var afterHeadY = drawLuxBlocks(headBlocks, cx, headY, maxW, 0.35);

      var bodyStartY = afterHeadY + (hasPhoto ? u * 2.0 : u * 5.0);
      if (hasPhoto) {
        var prP = Math.min(w * 0.265, h * 0.185);
        var pcyP = Math.max(afterHeadY + prP + u * 1.8, y + h * 0.385);
        drawLuxPhoto(cx, pcyP, prP);
        bodyStartY = pcyP + prP + u * 3.6;
      }
      var availH = Math.max(h * 0.24, y + h * 0.90 - bodyStartY);
      shrinkLux(bodyBlocks, availH, maxW);
      drawLuxBlocks(bodyBlocks, cx, bodyStartY, maxW, 0.85);
    }

    // Subtle luxury watermark if free tier
    if (hasWatermark()) {
      ctx.save();
      ctx.font = "600 " + (u * 2.05) + "px " + FONT_SANS;
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.fillStyle = "rgba(245, 210, 122, 0.48)";
      ctx.fillText("Wishora · wishora.jmrapps.com", cx, y + h - u * 4.2);
      ctx.restore();
    }

    ctx.restore();
  }


  /* =========================================================================
   * BESPOKE SIGNATURE TEMPLATE ENGINE
   * Gives every single one of the 26 templates its own unmistakable color world,
   * procedural background art, photo frame architecture (6 distinct layouts),
   * and typography styling — in both Template Gallery and Studio / HD Export.
   * ========================================================================= */
  var TEMPLATE_PROFILES = {
    "royal-crimson":               { layout: "mughal-arch",      bg: "crimson-silk",       light: false, accent: "#fae19c", accent2: "#c28e32", ink: "#fff6e3", sub: "#f7d47c", plaqueBg: "rgba(62, 8, 18, 0.78)" },
    "ivory-gold":                  { layout: "ivory-suite",      bg: "ivory-parchment",    light: true,  accent: "#b57b24", accent2: "#825210", ink: "#3a1e0e", sub: "#8c5716", plaqueBg: "rgba(255, 250, 238, 0.85)" },
    "emerald-palace":              { layout: "mandala-halo",     bg: "emerald-palace",     light: false, accent: "#f6df98", accent2: "#be8f34", ink: "#f2fff8", sub: "#d8eb9e", plaqueBg: "rgba(6, 40, 29, 0.76)" },
    "midnight-saffron":            { layout: "diamond-gem",      bg: "celestial-cosmos",   light: false, accent: "#ffe394", accent2: "#8eb8ff", ink: "#f8f4e8", sub: "#b8d6ff", plaqueBg: "rgba(10, 18, 48, 0.76)" },
    "rose-velvet":                 { layout: "floral-wreath",    bg: "rose-blush",         light: false, accent: "#ffd6e6", accent2: "#e088a8", ink: "#fff2f7", sub: "#ffc0d8", plaqueBg: "rgba(64, 14, 38, 0.74)" },
    "imperial-violet":             { layout: "editorial-plaque", bg: "imperial-violet",    light: false, accent: "#ffe596", accent2: "#c886ff", ink: "#ffffff", sub: "#e4c4ff", plaqueBg: "rgba(38, 14, 72, 0.82)" },
    "crystal-palace":              { layout: "diamond-gem",      bg: "crystal-ruby",       light: false, accent: "#ffd8ec", accent2: "#e85aa8", ink: "#ffffff", sub: "#ffb8e0", plaqueBg: "rgba(60, 8, 36, 0.76)" },
    "crystal-aurora":              { layout: "mandala-halo",     bg: "crystal-sapphire",   light: false, accent: "#c4f4ff", accent2: "#5cc8ff", ink: "#ffffff", sub: "#9ce6ff", plaqueBg: "rgba(8, 24, 62, 0.76)" },
    "crystal-jade":                { layout: "mughal-arch",      bg: "crystal-jade",       light: false, accent: "#ffe99e", accent2: "#54e2b4", ink: "#f4fffb", sub: "#9ef8d8", plaqueBg: "rgba(6, 46, 36, 0.76)" },
    "crystal-sakura":              { layout: "floral-wreath",    bg: "crystal-sakura",     light: true,  accent: "#b24c8a", accent2: "#7d2c60", ink: "#421238", sub: "#8c346d", plaqueBg: "rgba(255, 244, 250, 0.84)" },
    "3d-royal-palace-wedding":     { layout: "mughal-arch",      bg: "crimson-silk",       light: false, accent: "#ffe39a", accent2: "#c8912f", ink: "#fff6e3", sub: "#fad77e", plaqueBg: "rgba(66, 8, 20, 0.80)" },
    "3d-rosegold-reception":       { layout: "floral-wreath",    bg: "rose-champagne",     light: true,  accent: "#b86452", accent2: "#8c4234", ink: "#4a1624", sub: "#9c483c", plaqueBg: "rgba(255, 245, 240, 0.86)" },
    "3d-diamond-starlight":        { layout: "diamond-gem",      bg: "diamond-starlight",  light: false, accent: "#dff2ff", accent2: "#8ab8eb", ink: "#ffffff", sub: "#c4e2ff", plaqueBg: "rgba(10, 22, 58, 0.78)" },
    "3d-ring-ceremony":            { layout: "floral-wreath",    bg: "rose-blush",         light: false, accent: "#ffdcd0", accent2: "#dc907e", ink: "#fff4f0", sub: "#ffc6ba", plaqueBg: "rgba(68, 18, 38, 0.76)" },
    "3d-neon-party-birthday":      { layout: "diamond-gem",      bg: "neon-party",         light: false, accent: "#7ff4ff", accent2: "#ff5fe0", ink: "#ffffff", sub: "#9df7ff", plaqueBg: "rgba(22, 6, 56, 0.80)" },
    "3d-royal-crown-birthday":     { layout: "editorial-plaque", bg: "royal-crown",        light: false, accent: "#ffe39a", accent2: "#cc9633", ink: "#fff8e6", sub: "#ffd980", plaqueBg: "rgba(16, 24, 62, 0.82)" },
    "3d-diamond-jubilee-anniv":    { layout: "diamond-gem",      bg: "diamond-jubilee",    light: false, accent: "#e8f4ff", accent2: "#a8c4e6", ink: "#ffffff", sub: "#cfe6ff", plaqueBg: "rgba(14, 24, 48, 0.78)" },
    "3d-temple-brass-housewarming":{ layout: "mughal-arch",      bg: "temple-brass",       light: false, accent: "#ffd682", accent2: "#d0801e", ink: "#fff5df", sub: "#ffc262", plaqueBg: "rgba(58, 24, 6, 0.80)" },
    "3d-dreamy-gold-babyshower":   { layout: "editorial-plaque", bg: "dreamy-pastel-baby", light: true,  accent: "#a87024", accent2: "#7d4b96", ink: "#3a1d54", sub: "#8a5220", plaqueBg: "rgba(255, 250, 246, 0.86)" },
    "3d-grand-pongal-harvest":     { layout: "mandala-halo",     bg: "pongal-harvest",     light: false, accent: "#ffe078", accent2: "#d68a1c", ink: "#fff8e0", sub: "#cde878", plaqueBg: "rgba(64, 34, 4, 0.78)" },
    "3d-royal-diwali-lights":      { layout: "mandala-halo",     bg: "diwali-lights",      light: false, accent: "#ffe08a", accent2: "#d6982e", ink: "#fff4dc", sub: "#ffc062", plaqueBg: "rgba(48, 8, 44, 0.78)" },
    "3d-sparkling-newyear-2027":   { layout: "editorial-plaque", bg: "newyear-fireworks",  light: false, accent: "#ffe69c", accent2: "#9bc6ff", ink: "#ffffff", sub: "#ffe08a", plaqueBg: "rgba(10, 20, 56, 0.80)" }
  };

  function getTemplateProfile(tpl) {
    if (!tpl) return TEMPLATE_PROFILES["royal-crimson"];
    return TEMPLATE_PROFILES[tpl.id] || {
      layout: tpl.arch === "celestial" ? "diamond-gem" : (tpl.arch === "temple" ? "mughal-arch" : "editorial-plaque"),
      bg: "crimson-silk",
      light: false,
      accent: tpl.gold1 || "#fae19c",
      accent2: tpl.gold2 || "#c28e32",
      ink: tpl.ink || "#fff6e3",
      sub: tpl.gold1 || "#fae19c",
      plaqueBg: "rgba(24, 12, 22, 0.78)"
    };
  }

  function drawPaintedRose(ctx, cx, cy, r, c1, c2, cCenter) {
    ctx.save();
    ctx.translate(cx, cy);
    // Outer petals
    for (var i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i / 6) * Math.PI * 2 + 0.2);
      var g = ctx.createRadialGradient(0, -r * 0.45, r * 0.06, 0, -r * 0.45, r * 0.65);
      g.addColorStop(0, c1);
      g.addColorStop(1, c2);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.48, r * 0.42, r * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Inner swirled petals
    for (var j = 0; j < 5; j++) {
      ctx.save();
      ctx.rotate((j / 5) * Math.PI * 2 + 0.55);
      ctx.fillStyle = c1;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.22, r * 0.26, r * 0.30, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = cCenter || "#ffe5a8";
    ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawSigStar(ctx, sx, sy, r, col, alpha) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.45);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.35, col);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fffef8";
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.3); ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r * 1.3, 0);
    ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r * 1.3);
    ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r * 1.3, 0);
    ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r * 1.3);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawSignatureBackground(ctx, x, y, w, h, u, t, tpl, prof, isStatic) {
    var cx = x + w * 0.5;
    var bg = prof.bg;

    if (bg === "ivory-parchment") {
      // Warm luxury ivory/cream parchment with champagne radial silk sheen
      var iv = ctx.createLinearGradient(x, y, x + w * 0.35, y + h);
      iv.addColorStop(0, "#fffdf7");
      iv.addColorStop(0.45, "#fbf1dc");
      iv.addColorStop(1, "#edd8b0");
      ctx.fillStyle = iv;
      ctx.fillRect(x, y, w, h);
      // Soft pearl center glow
      var pg = ctx.createRadialGradient(cx, y + h * 0.34, u * 3, cx, y + h * 0.36, w * 0.65);
      pg.addColorStop(0, "rgba(255, 255, 252, 0.85)");
      pg.addColorStop(1, "rgba(235, 210, 162, 0)");
      ctx.fillStyle = pg;
      ctx.fillRect(x, y, w, h);
      // Delicate diagonal gold silk watermark diamond lattice
      ctx.save();
      ctx.strokeStyle = "rgba(186, 134, 48, 0.11)";
      ctx.lineWidth = Math.max(0.7, u * 0.12);
      var step = u * 9.5;
      for (var d = -h; d < w + h; d += step) {
        ctx.beginPath(); ctx.moveTo(x + d, y); ctx.lineTo(x + d + h * 0.55, y + h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + d + h * 0.55, y); ctx.lineTo(x + d, y + h); ctx.stroke();
      }
      ctx.restore();
      // Botanical gold corner scrolls
      var foil = foilGradient(ctx, x, y, x + w, y + h, tpl);
      drawCornerFiligree(ctx, x + u * 4.2, y + u * 4.2, 1, 1, u * 11, foil, u, true);
      drawCornerFiligree(ctx, x + w - u * 4.2, y + u * 4.2, -1, 1, u * 11, foil, u, true);
      drawCornerFiligree(ctx, x + u * 4.2, y + h - u * 4.2, 1, -1, u * 11, foil, u, true);
      drawCornerFiligree(ctx, x + w - u * 4.2, y + h - u * 4.2, -1, -1, u * 11, foil, u, true);
      return;
    }

    if (bg === "dreamy-pastel-baby") {
      // Soft dreamy pastel lavender-cream & warm peach nursery sky
      var db = ctx.createLinearGradient(x, y, x, y + h);
      db.addColorStop(0, "#f3e8ff");
      db.addColorStop(0.45, "#fdf2f5");
      db.addColorStop(1, "#f7e0cb");
      ctx.fillStyle = db;
      ctx.fillRect(x, y, w, h);
      // Warm champagne sun-halo behind portrait
      var halo = ctx.createRadialGradient(cx, y + h * 0.34, u * 2, cx, y + h * 0.34, w * 0.55);
      halo.addColorStop(0, "rgba(255, 232, 175, 0.72)");
      halo.addColorStop(0.6, "rgba(255, 215, 230, 0.25)");
      halo.addColorStop(1, "rgba(255, 240, 230, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(x, y, w, h);
      // Fluffy pastel clouds along upper & lower edges
      ctx.save();
      var clouds = [
        [0.14, 0.14, 14], [0.28, 0.11, 11], [0.82, 0.13, 15], [0.68, 0.10, 10],
        [0.12, 0.92, 16], [0.32, 0.95, 13], [0.72, 0.94, 14], [0.90, 0.91, 16]
      ];
      for (var ci = 0; ci < clouds.length; ci++) {
        var cl = clouds[ci];
        var cg = ctx.createRadialGradient(x + w * cl[0], y + h * cl[1], 0, x + w * cl[0], y + h * cl[1], u * cl[2]);
        cg.addColorStop(0, "rgba(255, 255, 255, 0.92)");
        cg.addColorStop(0.7, "rgba(255, 245, 238, 0.45)");
        cg.addColorStop(1, "rgba(255, 245, 238, 0)");
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(x + w * cl[0], y + h * cl[1], u * cl[2], 0, Math.PI * 2); ctx.fill();
      }
      // Hanging golden stars on fine threads + crescent moon
      var threads = [[0.14, 0.18], [0.25, 0.13], [0.77, 0.14], [0.88, 0.20]];
      ctx.strokeStyle = "rgba(180, 126, 40, 0.45)";
      ctx.lineWidth = Math.max(0.8, u * 0.18);
      for (var ti = 0; ti < threads.length; ti++) {
        var txp = x + w * threads[ti][0], typ = y + h * threads[ti][1];
        ctx.beginPath(); ctx.moveTo(txp, y); ctx.lineTo(txp, typ); ctx.stroke();
        drawSigStar(ctx, txp, typ, u * 2.2, "#e0a238", 0.92);
      }
      // Soft gold crescent moon top-right
      ctx.fillStyle = "#e0a63a";
      ctx.beginPath(); ctx.arc(x + w * 0.85, y + h * 0.09, u * 4.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f4e9ff";
      ctx.beginPath(); ctx.arc(x + w * 0.875, y + h * 0.082, u * 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      return;
    }

    if (bg === "crystal-sakura" || bg === "rose-champagne") {
      // Soft pastel blush-pearl light luxury background
      var isSak = bg === "crystal-sakura";
      var sb = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
      sb.addColorStop(0, isSak ? "#fff2f9" : "#fff5f0");
      sb.addColorStop(0.5, isSak ? "#f7e0f2" : "#fae3da");
      sb.addColorStop(1, isSak ? "#e6c7ea" : "#efc6ba");
      ctx.fillStyle = sb;
      ctx.fillRect(x, y, w, h);
      // Soft luminous center pearl halo
      var sh = ctx.createRadialGradient(cx, y + h * 0.34, u * 2, cx, y + h * 0.36, w * 0.6);
      sh.addColorStop(0, "rgba(255, 255, 255, 0.88)");
      sh.addColorStop(1, "rgba(255, 230, 240, 0)");
      ctx.fillStyle = sh;
      ctx.fillRect(x, y, w, h);
      // Painted corner blossoms
      var rCol1 = isSak ? "#ffc4e6" : "#ffd4c8";
      var rCol2 = isSak ? "#c45698" : "#c86c5c";
      drawPaintedRose(ctx, x + u * 8, y + u * 8, u * 6.8, rCol1, rCol2, "#ffe59c");
      drawPaintedRose(ctx, x + w - u * 8, y + u * 8, u * 6.8, rCol1, rCol2, "#ffe59c");
      drawPaintedRose(ctx, x + u * 8, y + h - u * 8, u * 6.2, rCol1, rCol2, "#ffe59c");
      drawPaintedRose(ctx, x + w - u * 8, y + h - u * 8, u * 6.2, rCol1, rCol2, "#ffe59c");
      // Drifting soft petals
      ctx.save();
      for (var pp = 0; pp < 14; pp++) {
        var px = x + ((pp * 67 + 13) % 90 + 5) * w / 100;
        var py = y + ((pp * 43 + 9 + (isStatic ? 0 : t * 4)) % 92 + 4) * h / 100;
        ctx.save(); ctx.translate(px, py); ctx.rotate(pp * 0.8);
        ctx.fillStyle = rCol2; ctx.globalAlpha = 0.22;
        ctx.beginPath(); ctx.ellipse(0, 0, u * 1.5, u * 0.85, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      return;
    }

    if (bg === "crimson-silk") {
      // Deep royal crimson/maroon velvet with draped silk curtains & chandelier glow
      var cs = ctx.createRadialGradient(cx, y + h * 0.28, u * 3, cx, y + h * 0.5, Math.max(w, h) * 0.85);
      cs.addColorStop(0, "#8a162c");
      cs.addColorStop(0.5, "#560a18");
      cs.addColorStop(1, "#1e0308");
      ctx.fillStyle = cs;
      ctx.fillRect(x, y, w, h);
      // Warm golden chandelier glow from top center
      var ch = ctx.createRadialGradient(cx, y + h * 0.08, 0, cx, y + h * 0.14, w * 0.58);
      ch.addColorStop(0, "rgba(255, 224, 140, 0.42)");
      ch.addColorStop(0.5, "rgba(220, 150, 50, 0.14)");
      ch.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = ch;
      ctx.fillRect(x, y, w, h * 0.5);
      // Draped crimson silk curtain folds on left & right edges
      ctx.save();
      for (var side = -1; side <= 1; side += 2) {
        for (var f = 0; f < 4; f++) {
          var sx = side < 0 ? x : x + w;
          var cw = w * (0.24 - f * 0.045);
          ctx.beginPath();
          ctx.moveTo(sx, y);
          ctx.quadraticCurveTo(sx - side * cw * 1.15, y + h * 0.28, sx - side * cw * 0.55, y + h * 0.52);
          ctx.quadraticCurveTo(sx - side * cw * 0.95, y + h * 0.78, sx - side * cw * 0.25, y + h);
          ctx.lineTo(sx, y + h);
          ctx.closePath();
          ctx.fillStyle = f % 2 === 0 ? "rgba(130, 18, 40, 0.42)" : "rgba(32, 3, 10, 0.46)";
          ctx.fill();
        }
        // Golden silk brocade trim along inner curtain edge
        ctx.strokeStyle = "rgba(248, 212, 128, 0.55)";
        ctx.lineWidth = Math.max(1, u * 0.35);
        ctx.beginPath();
        var sx2 = side < 0 ? x : x + w;
        ctx.moveTo(sx2 - side * w * 0.22, y);
        ctx.quadraticCurveTo(sx2 - side * w * 0.16, y + h * 0.34, sx2 - side * w * 0.07, y + h * 0.54);
        ctx.stroke();
      }
      // Subtle damask diamond brocade pattern in center
      ctx.strokeStyle = "rgba(250, 218, 138, 0.09)";
      ctx.lineWidth = Math.max(0.7, u * 0.14);
      var ds = u * 11;
      for (var gy = y; gy < y + h; gy += ds) {
        for (var gx = x; gx < x + w; gx += ds) {
          ctx.beginPath();
          ctx.moveTo(gx, gy - ds * 0.35); ctx.lineTo(gx + ds * 0.35, gy);
          ctx.lineTo(gx, gy + ds * 0.35); ctx.lineTo(gx - ds * 0.35, gy);
          ctx.closePath(); ctx.stroke();
        }
      }
      ctx.restore();
      return;
    }

    if (bg === "emerald-palace") {
      // Rich Mughal emerald velvet + golden jaali lattice + warm lanterns
      var ep = ctx.createRadialGradient(cx, y + h * 0.32, u * 3, cx, y + h * 0.5, Math.max(w, h) * 0.85);
      ep.addColorStop(0, "#156e50");
      ep.addColorStop(0.52, "#0a3f2d");
      ep.addColorStop(1, "#031710");
      ctx.fillStyle = ep;
      ctx.fillRect(x, y, w, h);
      // Golden jaali geometric lattice
      ctx.save();
      ctx.strokeStyle = "rgba(245, 220, 145, 0.13)";
      ctx.lineWidth = Math.max(0.7, u * 0.16);
      var js = u * 10;
      for (var jy = y; jy < y + h + js; jy += js) {
        for (var jx = x; jx < x + w + js; jx += js) {
          ctx.beginPath(); ctx.arc(jx, jy, js * 0.42, 0, Math.PI * 2); ctx.stroke();
        }
      }
      // Hanging golden palace lanterns left & right
      var lPos = [[0.14, 0.16], [0.86, 0.16]];
      for (var li = 0; li < lPos.length; li++) {
        var lx = x + w * lPos[li][0], ly = y + h * lPos[li][1];
        ctx.strokeStyle = "rgba(245, 220, 145, 0.65)"; ctx.lineWidth = u * 0.25;
        ctx.beginPath(); ctx.moveTo(lx, y); ctx.lineTo(lx, ly - u * 2.5); ctx.stroke();
        var lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, u * 7.5);
        lg.addColorStop(0, "rgba(255, 234, 150, 0.72)");
        lg.addColorStop(0.45, "rgba(235, 175, 65, 0.22)");
        lg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(lx, ly, u * 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffe596";
        ctx.beginPath(); ctx.ellipse(lx, ly, u * 1.8, u * 2.7, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (bg === "celestial-cosmos" || bg === "diamond-starlight" || bg === "diamond-jubilee" || bg === "newyear-fireworks") {
      // Deep midnight cosmos / starlight / fireworks
      var cc = ctx.createRadialGradient(cx, y + h * 0.30, u * 2, cx, y + h * 0.5, Math.max(w, h) * 0.88);
      if (bg === "diamond-jubilee") {
        cc.addColorStop(0, "#24345c"); cc.addColorStop(0.5, "#101930"); cc.addColorStop(1, "#04060d");
      } else if (bg === "newyear-fireworks") {
        cc.addColorStop(0, "#182c6e"); cc.addColorStop(0.5, "#0a1438"); cc.addColorStop(1, "#030510");
      } else {
        cc.addColorStop(0, "#192d6e"); cc.addColorStop(0.52, "#0a1336"); cc.addColorStop(1, "#030614");
      }
      ctx.fillStyle = cc;
      ctx.fillRect(x, y, w, h);
      // Purple-indigo nebula clouds
      ctx.save();
      var neb = ctx.createRadialGradient(x + w * 0.25, y + h * 0.24, 0, x + w * 0.25, y + h * 0.24, w * 0.55);
      neb.addColorStop(0, bg === "diamond-jubilee" ? "rgba(180, 215, 255, 0.20)" : "rgba(128, 72, 220, 0.26)");
      neb.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = neb; ctx.fillRect(x, y, w, h);
      // Twinkling constellations
      var pts = [[0.14, 0.14], [0.24, 0.19], [0.19, 0.28], [0.80, 0.16], [0.88, 0.24], [0.76, 0.30]];
      ctx.strokeStyle = "rgba(190, 220, 255, 0.28)"; ctx.lineWidth = Math.max(0.6, u * 0.14);
      ctx.beginPath(); ctx.moveTo(x + w * pts[0][0], y + h * pts[0][1]); ctx.lineTo(x + w * pts[1][0], y + h * pts[1][1]); ctx.lineTo(x + w * pts[2][0], y + h * pts[2][1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + w * pts[3][0], y + h * pts[3][1]); ctx.lineTo(x + w * pts[4][0], y + h * pts[4][1]); ctx.lineTo(x + w * pts[5][0], y + h * pts[5][1]); ctx.stroke();
      for (var si = 0; si < 26; si++) {
        var sx = x + ((si * 61.7 + 9) % 92 + 4) * w / 100;
        var sy = y + ((si * 37.3 + 7) % 88 + 4) * h / 100;
        var sa = isStatic ? 0.72 : (0.35 + 0.65 * Math.sin(t * 2.5 + si));
        drawSigStar(ctx, sx, sy, u * (0.65 + (si % 3) * 0.4), si % 2 === 0 ? prof.accent : "#ffffff", sa);
      }
      // Glowing crescent moon for celestial-cosmos (tucked cleanly in upper-right sky)
      if (bg === "celestial-cosmos") {
        var mx = x + w * 0.87, my = y + h * 0.072;
        var mg = ctx.createRadialGradient(mx, my, 0, mx, my, u * 7.5);
        mg.addColorStop(0, "rgba(255, 228, 145, 0.42)"); mg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, u * 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffe596"; ctx.beginPath(); ctx.arc(mx, my, u * 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0e1a48"; ctx.beginPath(); ctx.arc(mx + u * 1.5, my - u * 0.7, u * 3.0, 0, Math.PI * 2); ctx.fill();
      }
      // Fireworks bursts for newyear-fireworks
      if (bg === "newyear-fireworks") {
        var bursts = [[0.18, 0.16, "#ffe08a"], [0.84, 0.18, "#9be0ff"], [0.16, 0.76, "#ffbe88"]];
        for (var bi = 0; bi < bursts.length; bi++) {
          var bx = x + w * bursts[bi][0], by = y + h * bursts[bi][1];
          ctx.strokeStyle = bursts[bi][2]; ctx.lineWidth = u * 0.25; ctx.globalAlpha = 0.68;
          for (var ray = 0; ray < 14; ray++) {
            var ra = (ray / 14) * Math.PI * 2;
            ctx.beginPath(); ctx.moveTo(bx + Math.cos(ra) * u * 1.5, by + Math.sin(ra) * u * 1.5);
            ctx.lineTo(bx + Math.cos(ra) * u * 7.2, by + Math.sin(ra) * u * 7.2); ctx.stroke();
          }
        }
      }
      ctx.restore();
      return;
    }

    if (bg === "rose-blush") {
      // Romantic blush-rose & deep berry-plum velvet with painted roses
      var rb = ctx.createRadialGradient(cx, y + h * 0.34, u * 2, cx, y + h * 0.5, Math.max(w, h) * 0.85);
      rb.addColorStop(0, "#9e305f");
      rb.addColorStop(0.48, "#5d1536");
      rb.addColorStop(1, "#210613");
      ctx.fillStyle = rb;
      ctx.fillRect(x, y, w, h);
      // Soft pastel rose mist behind portrait
      var rm = ctx.createRadialGradient(cx, y + h * 0.34, u * 2, cx, y + h * 0.34, w * 0.48);
      rm.addColorStop(0, "rgba(255, 200, 224, 0.38)");
      rm.addColorStop(1, "rgba(255, 160, 200, 0)");
      ctx.fillStyle = rm; ctx.fillRect(x, y, w, h);
      // Lush corner painted roses
      drawPaintedRose(ctx, x + u * 8.5, y + u * 8.5, u * 7.5, "#ffc6dc", "#b83268", "#ffe4a8");
      drawPaintedRose(ctx, x + w - u * 8.5, y + u * 8.5, u * 7.5, "#ffc6dc", "#b83268", "#ffe4a8");
      drawPaintedRose(ctx, x + u * 8.5, y + h - u * 8.5, u * 6.8, "#ffc6dc", "#b83268", "#ffe4a8");
      drawPaintedRose(ctx, x + w - u * 8.5, y + h - u * 8.5, u * 6.8, "#ffc6dc", "#b83268", "#ffe4a8");
      // Floating rose petals
      ctx.save();
      for (var rp = 0; rp < 16; rp++) {
        var rpx = x + ((rp * 59 + 17) % 90 + 5) * w / 100;
        var rpy = y + ((rp * 41 + 11 + (isStatic ? 0 : t * 4.5)) % 92 + 4) * h / 100;
        ctx.save(); ctx.translate(rpx, rpy); ctx.rotate(rp * 0.9);
        ctx.fillStyle = rp % 2 === 0 ? "#ffb4d0" : "#ffd6e6"; ctx.globalAlpha = 0.42;
        ctx.beginPath(); ctx.ellipse(0, 0, u * 1.6, u * 0.9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      return;
    }

    if (bg === "imperial-violet" || bg === "royal-crown") {
      // Rich royal amethyst violet palace / royal crown navy with golden pillars & sunburst
      var isV = bg === "imperial-violet";
      var ivg = ctx.createRadialGradient(cx, y + h * 0.32, u * 3, cx, y + h * 0.5, Math.max(w, h) * 0.85);
      ivg.addColorStop(0, isV ? "#5d24a8" : "#283682");
      ivg.addColorStop(0.5, isV ? "#31105e" : "#151d4d");
      ivg.addColorStop(1, isV ? "#120426" : "#06081a");
      ctx.fillStyle = ivg;
      ctx.fillRect(x, y, w, h);
      // Radiant golden sunburst rays behind portrait
      ctx.save();
      ctx.translate(cx, y + h * 0.34);
      ctx.globalAlpha = 0.14;
      for (var sr = 0; sr < 18; sr++) {
        ctx.rotate(Math.PI / 9);
        ctx.fillStyle = "#ffe494";
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-u * 1.8, -h * 0.55); ctx.lineTo(u * 1.8, -h * 0.55); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      // Symmetrical golden Mughal palace pillars along left & right
      ctx.save();
      var pw = u * 4.4;
      var pGrad = ctx.createLinearGradient(x, y, x + pw, y);
      pGrad.addColorStop(0, "rgba(255, 226, 142, 0.35)");
      pGrad.addColorStop(0.5, "rgba(255, 240, 188, 0.14)");
      pGrad.addColorStop(1, "rgba(210, 150, 48, 0.32)");
      ctx.fillStyle = pGrad;
      ctx.fillRect(x + u * 3.5, y + u * 7, pw, h - u * 14);
      ctx.fillRect(x + w - u * 3.5 - pw, y + u * 7, pw, h - u * 14);
      ctx.strokeStyle = "rgba(255, 226, 142, 0.48)"; ctx.lineWidth = Math.max(0.8, u * 0.22);
      ctx.strokeRect(x + u * 3.5, y + u * 7, pw, h - u * 14);
      ctx.strokeRect(x + w - u * 3.5 - pw, y + u * 7, pw, h - u * 14);
      // Warm violet-gold bokeh orbs
      for (var bk = 0; bk < 12; bk++) {
        var bkx = x + ((bk * 71 + 15) % 86 + 7) * w / 100;
        var bky = y + ((bk * 53 + 12) % 84 + 8) * h / 100;
        var br = u * (2.5 + (bk % 3) * 1.6);
        var bgO = ctx.createRadialGradient(bkx, bky, 0, bkx, bky, br);
        bgO.addColorStop(0, bk % 2 === 0 ? "rgba(255, 228, 148, 0.24)" : "rgba(206, 148, 255, 0.24)");
        bgO.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = bgO; ctx.beginPath(); ctx.arc(bkx, bky, br, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (bg === "crystal-ruby" || bg === "crystal-sapphire" || bg === "crystal-jade" || bg === "neon-party") {
      // Prismatic crystal / neon laser worlds
      var cMap = {
        "crystal-ruby":     ["#8a124e", "#400828", "#14020f", "#ff8ad0", "#ffe4a0"],
        "crystal-sapphire": ["#12429c", "#082058", "#03081c", "#74e8ff", "#d4f8ff"],
        "crystal-jade":     ["#0f7458", "#063b2d", "#021610", "#68f2c2", "#ffe89e"],
        "neon-party":       ["#3c108c", "#1a0646", "#070216", "#5ef4ff", "#ff4fd8"]
      }[bg];
      var cg = ctx.createRadialGradient(cx, y + h * 0.34, u * 3, cx, y + h * 0.5, Math.max(w, h) * 0.88);
      cg.addColorStop(0, cMap[0]); cg.addColorStop(0.5, cMap[1]); cg.addColorStop(1, cMap[2]);
      ctx.fillStyle = cg;
      ctx.fillRect(x, y, w, h);
      // Diagonal prism light beams / neon lasers
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var lb = 0; lb < 5; lb++) {
        var lx0 = x + w * (0.1 + lb * 0.2);
        var beam = ctx.createLinearGradient(lx0, y, lx0 + w * 0.25, y + h);
        beam.addColorStop(0, "rgba(0,0,0,0)");
        beam.addColorStop(0.45, lb % 2 === 0 ? cMap[3] : cMap[4]);
        beam.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = bg === "neon-party" ? 0.22 : 0.14;
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(lx0 - u * 4, y); ctx.lineTo(lx0 + u * 5, y);
        ctx.lineTo(lx0 + w * 0.32, y + h); ctx.lineTo(lx0 + w * 0.20, y + h);
        ctx.closePath(); ctx.fill();
      }
      // Faceted crystal shards around borders
      var shards = [[0.10, 0.15, 7], [0.90, 0.18, 8], [0.12, 0.82, 7.5], [0.88, 0.84, 7]];
      for (var sh = 0; sh < shards.length; sh++) {
        var sxp = x + w * shards[sh][0], syp = y + h * shards[sh][1], sr = u * shards[sh][2];
        ctx.save(); ctx.translate(sxp, syp); ctx.rotate(sh * 0.7 + 0.3);
        ctx.globalAlpha = 0.36; ctx.fillStyle = sh % 2 === 0 ? cMap[3] : cMap[4];
        ctx.beginPath(); ctx.moveTo(0, -sr); ctx.lineTo(sr * 0.55, 0); ctx.lineTo(0, sr); ctx.lineTo(-sr * 0.55, 0); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 0.7; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = Math.max(0.8, u * 0.18); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      return;
    }

    // Warm festive / temple brass / pongal harvest / diwali lights
    var fMap = {
      "temple-brass":   ["#823a0c", "#471c04", "#1b0902", "#ffd678"],
      "pongal-harvest": ["#965008", "#522804", "#210e02", "#ffe680"],
      "diwali-lights":  ["#6e1460", "#3a0836", "#140318", "#ffcf66"]
    }[bg] || [tpl.card1, tpl.card2, tpl.bg2, tpl.gold1];
    var fg = ctx.createRadialGradient(cx, y + h * 0.32, u * 3, cx, y + h * 0.5, Math.max(w, h) * 0.86);
    fg.addColorStop(0, fMap[0]); fg.addColorStop(0.52, fMap[1]); fg.addColorStop(1, fMap[2]);
    ctx.fillStyle = fg;
    ctx.fillRect(x, y, w, h);
    // Warm rising sunbeams / temple diya aura
    ctx.save();
    ctx.translate(cx, y + h * 0.34);
    ctx.globalAlpha = 0.16;
    for (var fr = 0; fr < 24; fr++) {
      ctx.rotate(Math.PI / 12);
      ctx.fillStyle = fMap[3];
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-u * 1.4, -h * 0.52); ctx.lineTo(u * 1.4, -h * 0.52); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // Bottom warm diya/lamp glow
    var dg = ctx.createRadialGradient(cx, y + h * 0.94, u * 2, cx, y + h * 0.94, w * 0.65);
    dg.addColorStop(0, "rgba(255, 200, 90, 0.38)"); dg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = dg; ctx.fillRect(x, y + h * 0.65, w, h * 0.35);
  }

  function drawSignaturePhotoFrame(ctx, img, cx, cy, rx, ry, layout, tpl, prof, foil, u, t, isStatic) {
    ctx.save();
    var r = Math.min(rx, ry);

    if (layout === "mandala-halo") {
      // Radiant multi-ring vector mandala glowing behind circular portrait
      draw3DMandala(ctx, cx, cy, r * 1.48, isStatic ? 1.8 : t, prof.accent, prof.accent2, prof.light ? 0.36 : 0.48);
      drawCoverInShape(ctx, img, "circle", cx, cy, r, r);
      // Beaded scalloped gold halo ring
      ctx.beginPath(); ctx.arc(cx, cy, r + u * 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = foil; ctx.lineWidth = Math.max(2, u * 1.0); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r + u * 1.8, 0, Math.PI * 2);
      ctx.strokeStyle = prof.accent; ctx.lineWidth = Math.max(1, u * 0.25); ctx.stroke();
      for (var b = 0; b < 20; b++) {
        var ba = (b / 20) * Math.PI * 2;
        ctx.fillStyle = prof.accent;
        ctx.beginPath(); ctx.arc(cx + Math.cos(ba) * (r + u * 2.3), cy + Math.sin(ba) * (r + u * 2.3), u * 0.52, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (layout === "floral-wreath") {
      // Soft floral halo + circular portrait + painted rose wreath
      var fg = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r * 1.42);
      fg.addColorStop(0, prof.light ? "rgba(210, 120, 150, 0.24)" : "rgba(255, 195, 220, 0.35)");
      fg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(cx, cy, r * 1.42, 0, Math.PI * 2); ctx.fill();
      drawCoverInShape(ctx, img, "circle", cx, cy, r, r);
      // Intertwined thin rose-gold double rings
      ctx.strokeStyle = foil; ctx.lineWidth = Math.max(1.8, u * 0.72);
      ctx.beginPath(); ctx.arc(cx, cy, r + u * 0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = prof.accent; ctx.lineWidth = Math.max(1, u * 0.26);
      ctx.beginPath(); ctx.ellipse(cx, cy, r + u * 1.8, r + u * 1.1, 0.25, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, r + u * 1.1, r + u * 1.8, -0.25, 0, Math.PI * 2); ctx.stroke();
      // Painted blossoms around wreath perimeter
      var rc1 = prof.light ? "#ffd6e6" : "#ffc2da";
      var rc2 = prof.light ? "#c4568e" : "#c83c72";
      for (var wIdx = 0; wIdx < 8; wIdx++) {
        var wa = (wIdx / 8) * Math.PI * 2 + 0.35;
        var wr = r + u * 1.5;
        // Small gold leaf beside each rose
        ctx.save(); ctx.translate(cx + Math.cos(wa + 0.22) * wr, cy + Math.sin(wa + 0.22) * wr);
        ctx.rotate(wa + 0.8); ctx.fillStyle = prof.accent; ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.ellipse(0, 0, u * 1.5, u * 0.65, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawPaintedRose(ctx, cx + Math.cos(wa) * wr, cy + Math.sin(wa) * wr, u * (wIdx % 2 === 0 ? 2.7 : 2.1), rc1, rc2, "#ffe8a6");
      }
      ctx.restore();
      return;
    }

    if (layout === "diamond-gem") {
      // Beveled octagonal diamond-cut frame with geometric rays & corner studs
      var dg = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 1.42);
      dg.addColorStop(0, "rgba(180, 224, 255, 0.32)"); dg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(cx, cy, r * 1.42, 0, Math.PI * 2); ctx.fill();
      drawCoverInShape(ctx, img, "octagon", cx, cy, rx, ry);
      traceHeroFramePath(ctx, "octagon", cx, cy, rx, ry);
      ctx.strokeStyle = foil; ctx.lineWidth = Math.max(2, u * 1.0); ctx.stroke();
      traceHeroFramePath(ctx, "octagon", cx, cy, rx + u * 1.6, ry + u * 1.6);
      ctx.strokeStyle = prof.accent; ctx.lineWidth = Math.max(1, u * 0.28); ctx.stroke();
      // Diamond star glints on 4 diagonal bevels
      drawSigStar(ctx, cx - rx * 0.82, cy - ry * 0.82, u * 1.8, prof.accent, 0.92);
      drawSigStar(ctx, cx + rx * 0.82, cy - ry * 0.82, u * 1.8, prof.accent, 0.92);
      drawSigStar(ctx, cx - rx * 0.82, cy + ry * 0.82, u * 1.6, prof.accent, 0.85);
      drawSigStar(ctx, cx + rx * 0.82, cy + ry * 0.82, u * 1.6, prof.accent, 0.85);
      ctx.restore();
      return;
    }

    if (layout === "editorial-plaque") {
      // Tall rounded-corner double-gold editorial portrait frame
      ctx.shadowColor = prof.light ? "rgba(80, 48, 20, 0.20)" : "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = u * 3.0; ctx.shadowOffsetY = u * 1.0;
      traceHeroFramePath(ctx, "plaque", cx, cy, rx, ry);
      ctx.fillStyle = prof.light ? "#fffaf2" : "#12081c"; ctx.fill();
      ctx.shadowColor = "transparent";
      drawCoverInShape(ctx, img, "plaque", cx, cy, rx, ry);
      traceHeroFramePath(ctx, "plaque", cx, cy, rx, ry);
      ctx.strokeStyle = foil; ctx.lineWidth = Math.max(2, u * 0.95); ctx.stroke();
      traceHeroFramePath(ctx, "plaque", cx, cy, rx + u * 1.5, ry + u * 1.5);
      ctx.strokeStyle = prof.accent; ctx.lineWidth = Math.max(1, u * 0.24); ctx.stroke();
      // Royal crest jewel at top center
      drawSigStar(ctx, cx, cy - ry - u * 1.5, u * 2.0, prof.accent, 0.95);
      ctx.restore();
      return;
    }

    if (layout === "ivory-suite") {
      // Classic minimalist oval portrait with pearl halo & fine champagne gold ring
      ctx.shadowColor = "rgba(110, 74, 24, 0.22)";
      ctx.shadowBlur = u * 2.8; ctx.shadowOffsetY = u * 0.9;
      traceHeroFramePath(ctx, "oval", cx, cy, rx, ry);
      ctx.fillStyle = "#fffdf8"; ctx.fill();
      ctx.shadowColor = "transparent";
      drawCoverInShape(ctx, img, "oval", cx, cy, rx, ry);
      traceHeroFramePath(ctx, "oval", cx, cy, rx, ry);
      ctx.strokeStyle = foil; ctx.lineWidth = Math.max(1.8, u * 0.78); ctx.stroke();
      traceHeroFramePath(ctx, "oval", cx, cy, rx + u * 1.4, ry + u * 1.4);
      ctx.strokeStyle = "rgba(181, 123, 36, 0.58)"; ctx.lineWidth = Math.max(0.9, u * 0.22); ctx.stroke();
      ctx.restore();
      return;
    }

    // Default: "mughal-arch" — Pointed Royal Mughal Arch with finial spire
    var ag = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r * 1.45);
    ag.addColorStop(0, "rgba(255, 218, 128, 0.36)"); ag.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2); ctx.fill();
    drawCoverInShape(ctx, img, "arch", cx, cy, rx, ry);
    traceHeroFramePath(ctx, "arch", cx, cy, rx, ry);
    ctx.strokeStyle = foil; ctx.lineWidth = Math.max(2, u * 1.05); ctx.stroke();
    traceHeroFramePath(ctx, "arch", cx, cy, rx + u * 1.7, ry + u * 1.7);
    ctx.strokeStyle = prof.accent; ctx.lineWidth = Math.max(1, u * 0.28); ctx.stroke();
    // Finial jewel at arch apex
    drawSigStar(ctx, cx, cy - ry - u * 1.9, u * 2.1, prof.accent, 0.96);
    ctx.restore();
  }

  function drawSignatureTemplateCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic, tpl, styleMode) {
    var occ = currentOcc();
    var isInvite = state.section === "invite";
    var hasPhoto = !!photoImg;
    var u = (wide ? Math.min(w, h * 1.45) : w) / 100;
    var t = isStatic ? 2.6 : tSec;
    var prof = getTemplateProfile(tpl);
    var layout = prof.layout;
    var cx = x + w * 0.5;
    var foil = foilGradient(ctx, x, y, x + w, y + h, tpl);

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";

    // 1. Bespoke Template Procedural Background
    drawSignatureBackground(ctx, x, y, w, h, u, t, tpl, prof, isStatic);

    // 2. Subtle Style Mode Atmospheric Enhancement (never overwrites template palette/identity!)
    if (styleMode === "cinematic-scenic") {
      var sImg = getCachedSceneImg();
      if (sImg) {
        ctx.save();
        ctx.globalAlpha = prof.light ? 0.10 : 0.20;
        ctx.globalCompositeOperation = prof.light ? "multiply" : "screen";
        drawCoverRect(ctx, sImg, x, y, w, h, 1.05, 0, 0);
        ctx.restore();
      }
    } else if (styleMode === "dream-world" && !prof.light) {
      // Subtle aurora ribbon tinted to this template's own accent colors
      drawDreamAurora(ctx, x, y, w, h, u, t, prof.accent2, prof.accent, 0.34);
    } else if (styleMode === "neon-pulse") {
      ctx.save();
      ctx.strokeStyle = prof.accent;
      ctx.shadowColor = prof.accent;
      ctx.shadowBlur = u * 3.2;
      ctx.lineWidth = Math.max(1.5, u * 0.45);
      ctx.strokeRect(x + u * 2.4, y + u * 2.4, w - u * 4.8, h - u * 4.8);
      ctx.restore();
    } else if (styleMode === "crystal-asian") {
      // Subtle faceted corner prism glints
      drawSigStar(ctx, x + w * 0.12, y + h * 0.22, u * 2.2, prof.accent, 0.72);
      drawSigStar(ctx, x + w * 0.88, y + h * 0.24, u * 2.2, prof.accent, 0.72);
      drawSigStar(ctx, x + w * 0.14, y + h * 0.78, u * 1.9, prof.accent2, 0.65);
      drawSigStar(ctx, x + w * 0.86, y + h * 0.76, u * 1.9, prof.accent2, 0.65);
    }

    // 3. Outer Architectural Card Border (tailored to layout)
    var bm = u * 2.4;
    ctx.save();
    ctx.strokeStyle = foil;
    ctx.lineWidth = Math.max(1.5, u * (styleMode === "premium-foil" ? 0.85 : 0.48));
    if (layout === "ivory-suite") {
      ctx.strokeRect(x + bm, y + bm, w - 2 * bm, h - 2 * bm);
      ctx.strokeStyle = "rgba(181, 123, 36, 0.48)";
      ctx.lineWidth = Math.max(0.8, u * 0.16);
      ctx.strokeRect(x + bm + u * 1.3, y + bm + u * 1.3, w - 2 * (bm + u * 1.3), h - 2 * (bm + u * 1.3));
    } else if (layout === "diamond-gem") {
      var cut = u * 4.2;
      ctx.beginPath();
      ctx.moveTo(x + bm + cut, y + bm); ctx.lineTo(x + w - bm - cut, y + bm);
      ctx.lineTo(x + w - bm, y + bm + cut); ctx.lineTo(x + w - bm, y + h - bm - cut);
      ctx.lineTo(x + w - bm - cut, y + h - bm); ctx.lineTo(x + bm + cut, y + h - bm);
      ctx.lineTo(x + bm, y + h - bm - cut); ctx.lineTo(x + bm, y + bm + cut);
      ctx.closePath(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.roundRect(x + bm, y + bm, w - 2 * bm, h - 2 * bm, u * 2.2); ctx.stroke();
      ctx.strokeStyle = prof.accent; ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(0.8, u * 0.16);
      ctx.beginPath(); ctx.roundRect(x + bm + u * 1.2, y + bm + u * 1.2, w - 2 * (bm + u * 1.2), h - 2 * (bm + u * 1.2), u * 1.6); ctx.stroke();
    }
    ctx.restore();

    // 4. Typography Blocks
    var tx = state.text || {};
    var fScale = Math.max(0.78, Math.min(1.3, tx.scale || 1));
    var fSerif = tx.font === "sans" ? FONT_SANS : FONT_SERIF;
    var fSans  = tx.font === "serif" ? FONT_SERIF : FONT_SANS;

    var titleCol = tx.title || (prof.light ? prof.ink : prof.accent);
    var nameCol  = tx.names || prof.ink;
    var msgCol   = tx.message || (prof.light ? prof.ink : prof.ink);
    var subCol   = prof.sub;

    var blocks = [];
    if (occ.subtitle) {
      blocks.push({ role: "subtitle", text: "✦  " + occ.subtitle + "  ✦", size: (wide ? 2.45 : 2.75) * u * fScale, weight: "700", color: subCol, font: fSans, gap: 0.85 * u });
    }
    blocks.push({ role: "title", text: occ.title, size: (wide ? 5.1 : 5.75) * u * fScale, weight: "700", color: titleCol, font: fSerif, heroTitle: true, gap: 1.2 * u });
    if (state.to.trim()) {
      blocks.push({ role: "names", text: state.to, size: (isInvite ? 5.35 : 4.85) * u * fScale, weight: "700", color: nameCol, font: fSerif, gap: 1.1 * u });
    }
    if (isInvite && (state.when.trim() || state.place.trim())) {
      var wl = state.when.trim() && state.place.trim() ? state.when + "  ·  " + state.place : state.when + state.place;
      blocks.push({ role: "when", text: wl, size: 2.95 * u * fScale, weight: "600", color: prof.light ? prof.ink : prof.accent, font: fSans, pill: true, gap: 1.1 * u });
    }
    var msg = currentMessage().trim();
    if (msg) {
      blocks.push({ role: "message", text: msg, size: (wide ? 2.95 : 3.25) * u * fScale, weight: "500", color: msgCol, font: fSans, gap: 1.1 * u });
    }
    if (state.from.trim()) {
      blocks.push({ role: "from", text: state.from, size: (wide ? 2.9 : 3.15) * u * fScale, weight: "600", color: subCol, font: fSerif, gap: 0 });
    }
    applyDesignerType(blocks);

    function measureSig(list, maxW) {
      var total = 0;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        ctx.font = (b.italic ? "italic " : "") + b.weight + " " + b.size + "px " + b.font;
        var lines = wrapText(ctx, b.text, maxW);
        total += lines.length * b.size * 1.32 + b.gap + (b.pill ? u * 1.5 : 0);
      }
      return total;
    }
    function shrinkSig(list, maxH, maxW) {
      var tries = 0;
      while (measureSig(list, maxW) > maxH && tries < 10) {
        for (var i = 0; i < list.length; i++) { list[i].size *= 0.91; list[i].gap *= 0.91; }
        tries++;
      }
    }
    function drawSigBlocks(list, tcx, startY, maxW, baseSec) {
      var cy = startY;
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        var fStr = (b.italic ? "italic " : "") + b.weight + " " + b.size + "px " + b.font;
        ctx.font = fStr;
        var lines = wrapText(ctx, b.text, maxW);
        var bStart = baseSec + i * 0.2;
        if (b.pill) {
          var pw = Math.min(maxW, ctx.measureText(lines[0] || "").width + u * 5.6);
          var ph = lines.length * b.size * 1.32 + u * 1.2;
          ctx.save();
          ctx.beginPath(); ctx.roundRect(tcx - pw / 2, cy - u * 0.3, pw, ph, ph * 0.5);
          ctx.fillStyle = prof.light ? "rgba(181, 123, 36, 0.12)" : "rgba(0, 0, 0, 0.34)";
          ctx.fill();
          ctx.strokeStyle = prof.accent; ctx.globalAlpha = 0.72;
          ctx.lineWidth = Math.max(0.9, u * 0.22); ctx.stroke();
          ctx.restore();
          cy += u * 0.28;
        }
        for (var j = 0; j < lines.length; j++) {
          var l3Here = active3DForRole(b.role);
          // Avoid white diamond-3d on light cards where contrast would drop
          if (l3Here && !(prof.light && l3Here === "diamond-3d")) {
            draw3DLineEntry(ctx, lines[j], tcx, cy, b.size, l3Here, u, tSec, bStart + j * 0.14, isStatic);
          } else {
            ctx.save();
            ctx.font = fStr;
            ctx.textAlign = "center"; ctx.textBaseline = "top";
            if (prof.light) {
              ctx.shadowColor = "rgba(255, 252, 244, 0.75)";
              ctx.shadowBlur = u * 0.6;
              ctx.shadowOffsetY = u * 0.12;
            } else {
              ctx.shadowColor = "rgba(0, 0, 0, 0.78)";
              ctx.shadowBlur = u * 1.2;
              ctx.shadowOffsetY = u * 0.28;
            }
            ctx.fillStyle = b.color;
            ctx.fillText(lines[j], tcx, cy);
            ctx.restore();
          }
          cy += b.size * 1.32;
        }
        cy += b.gap + (b.pill ? u * 0.55 : 0);
        if ((b.heroTitle || b.role === "names") && i < list.length - 1) {
          drawOrnamentDivider(ctx, tcx, cy - b.gap * 0.48, u * 0.85, prof.accent, prof.accent2);
        }
      }
      return cy;
    }

    var headCount = occ.subtitle ? 2 : 1;
    var headBlocks = blocks.slice(0, headCount);
    var bodyBlocks = blocks.slice(headCount);

    if (wide) {
      var left = x + w * 0.08, right = x + w * 0.92, textLeft = left;
      if (hasPhoto) {
        var prW = Math.min(w * 0.20, h * 0.35);
        var pcxW = left + prW + w * 0.03;
        drawSignaturePhotoFrame(ctx, photoImg, pcxW, y + h * 0.50, prW * 0.94, prW * 1.06, layout, tpl, prof, foil, u, t, isStatic);
        textLeft = pcxW + prW + w * 0.05;
      }
      var twW = right - textLeft;
      shrinkSig(blocks, h * 0.72, twW * 0.90);
      var thW = measureSig(blocks, twW * 0.90);
      drawSigBlocks(blocks, textLeft + twW / 2, y + (h - thW) / 2, twW * 0.90, 0.35);
    } else {
      var maxTextW = w * 0.82;
      var topPad = tpl.is3d ? h * 0.075 : h * 0.062;
      shrinkSig(headBlocks, h * 0.145, maxTextW);
      var headEndY = drawSigBlocks(headBlocks, cx, y + topPad, maxTextW, 0.2);

      var bodyTop = y + h * 0.575;
      if (hasPhoto) {
        var rx = Math.min(w * 0.268, h * 0.158);
        var ry = (layout === "mughal-arch" || layout === "editorial-plaque" || layout === "ivory-suite") ? rx * 1.12 : rx;
        var minPhotoCy = headEndY + ry + h * 0.022;
        var photoCy = Math.max(y + h * 0.365, Math.min(y + h * 0.405, minPhotoCy));
        drawSignaturePhotoFrame(ctx, photoImg, cx, photoCy, rx, ry, layout, tpl, prof, foil, u, t, isStatic);
        bodyTop = photoCy + ry + h * 0.038;
      } else {
        bodyTop = Math.max(y + h * 0.30, headEndY + h * 0.03);
      }

      var availH = (y + h * 0.935) - bodyTop;
      shrinkSig(bodyBlocks, availH * 0.88, maxTextW * 0.94);
      var bodyH = measureSig(bodyBlocks, maxTextW * 0.94);

      // Layout-specific lower text stage (distinct per architecture — NEVER one generic navy box!)
      if (layout === "editorial-plaque") {
        var pqW = w * 0.86;
        var pqH = Math.min(availH, bodyH + u * 6.5);
        var pqY = bodyTop + Math.max(0, (availH - pqH) * 0.42);
        ctx.save();
        ctx.beginPath(); ctx.roundRect(cx - pqW / 2, pqY, pqW, pqH, u * 2.2);
        ctx.fillStyle = prof.plaqueBg; ctx.fill();
        ctx.strokeStyle = foil; ctx.lineWidth = Math.max(1.2, u * 0.42); ctx.stroke();
        ctx.strokeStyle = prof.accent; ctx.globalAlpha = 0.42; ctx.lineWidth = Math.max(0.8, u * 0.16);
        ctx.beginPath(); ctx.roundRect(cx - pqW / 2 + u * 1.1, pqY + u * 1.1, pqW - u * 2.2, pqH - u * 2.2, u * 1.6); ctx.stroke();
        ctx.restore();
        drawSigBlocks(bodyBlocks, cx, pqY + (pqH - bodyH) * 0.52, maxTextW * 0.88, 0.55);
      } else if (layout === "mughal-arch") {
        // Full-width regal ribbon band (gold top & bottom borders, open sides)
        var rbH = Math.min(availH, bodyH + u * 6.0);
        var rbY = bodyTop + Math.max(0, (availH - rbH) * 0.40);
        ctx.save();
        ctx.fillStyle = prof.plaqueBg;
        ctx.fillRect(x + bm + u * 1.4, rbY, w - 2 * (bm + u * 1.4), rbH);
        ctx.strokeStyle = foil; ctx.lineWidth = Math.max(1.3, u * 0.42);
        ctx.beginPath(); ctx.moveTo(x + bm + u * 1.4, rbY); ctx.lineTo(x + w - bm - u * 1.4, rbY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + bm + u * 1.4, rbY + rbH); ctx.lineTo(x + w - bm - u * 1.4, rbY + rbH); ctx.stroke();
        ctx.restore();
        drawSigBlocks(bodyBlocks, cx, rbY + (rbH - bodyH) * 0.52, maxTextW * 0.90, 0.55);
      } else {
        // Open floating luxury typography (ivory-suite, floral-wreath, diamond-gem, mandala-halo)
        // Soft natural gradient veil behind text on dark cards only — no box!
        if (!prof.light) {
          var veil = ctx.createRadialGradient(cx, bodyTop + availH * 0.45, u * 3, cx, bodyTop + availH * 0.45, w * 0.58);
          veil.addColorStop(0, "rgba(0, 0, 0, 0.36)");
          veil.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = veil;
          ctx.fillRect(x, bodyTop - u * 2, w, availH + u * 4);
        }
        drawSigBlocks(bodyBlocks, cx, bodyTop + Math.max(0, (availH - bodyH) * 0.36), maxTextW * 0.92, 0.55);
      }
    }

    // Subtle watermark on unpaid Pro templates
    if (hasWatermark()) {
      ctx.save();
      ctx.font = "600 " + (2.0 * u) + "px " + FONT_SANS;
      ctx.fillStyle = prof.light ? "rgba(90, 54, 16, 0.35)" : "rgba(255, 240, 200, 0.35)";
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.fillText("Wishora · JMR Apps", cx, y + h - u * 3.2);
      ctx.restore();
    }

    ctx.restore();
  }

  /* ================= 1-TAP 3D MAGIC BIRTHDAY RENDERER ================= */
  var magicBgCache = {};
  var magicBgPromises = {};
  function ensureMagicBgLoaded(tpl) {
    if (!tpl || !tpl.bgImg) return Promise.resolve(null);
    var src = tpl.bgImg;
    if (magicBgCache[src]) return Promise.resolve(magicBgCache[src]);
    if (magicBgPromises[src]) return magicBgPromises[src];
    magicBgPromises[src] = loadImage(src).then(function (img) {
      magicBgCache[src] = img;
      return img;
    }).catch(function () { return null; });
    return magicBgPromises[src];
  }

  /* ===== Per-Template Studio Lighting & Color Harmonization Engine ===== */
  var SCENE_LIGHT_PROFILES = {
    // --- 6 True 3D Sculpted Studio Models ---
    "true3d-bday-diorama": {
      filter: "brightness(0.94) contrast(1.07) saturate(0.91) sepia(0.06)",
      ambientTint: { color: "#ffd088", alpha: 0.16, mode: "soft-light" },
      rimLight: [{ dir: "bottom-left", color: "rgba(255, 198, 102, 0.52)" }],
      groundShadow: { color: "rgba(10, 9, 12, 0.62)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 206, 125, 0.10)", bloomX: 0.48, bloomY: 0.54, vignetteColor: "rgba(6, 6, 9, 0.34)", gradeTint: "rgba(255, 218, 155, 0.04)", grainOpacity: 0.028 }
    },
    "true3d-bday-chrome-tilt": {
      filter: "brightness(0.93) contrast(1.13) saturate(1.04) hue-rotate(-6deg)",
      ambientTint: { color: "#60b8ff", alpha: 0.20, mode: "soft-light" },
      ambientTint2: { color: "#9060ff", alpha: 0.09, mode: "color" },
      rimLight: [
        { dir: "left", color: "rgba(80, 236, 255, 0.52)" },
        { dir: "right", color: "rgba(255, 102, 222, 0.46)" }
      ],
      surfaceIntegration: "tilted-glass",
      cinemaGrade: { bloomColor: "rgba(120, 210, 255, 0.11)", bloomX: 0.50, bloomY: 0.42, vignetteColor: "rgba(4, 5, 24, 0.36)", gradeTint: "rgba(125, 165, 255, 0.045)", grainOpacity: 0.026 }
    },
    "true3d-wedding-gold-frame": {
      filter: "brightness(0.94) contrast(1.07) saturate(0.95) sepia(0.10)",
      ambientTint: { color: "#e8ba62", alpha: 0.17, mode: "soft-light" },
      rimLight: [{ dir: "top-right", color: "rgba(255, 228, 158, 0.42)" }],
      surfaceIntegration: "gold-frame",
      cinemaGrade: { bloomColor: "rgba(246, 206, 128, 0.10)", bloomX: 0.46, bloomY: 0.32, vignetteColor: "rgba(3, 12, 8, 0.36)", gradeTint: "rgba(230, 196, 128, 0.04)", grainOpacity: 0.028 }
    },
    "true3d-anniv-popup-book": {
      filter: "brightness(0.96) contrast(1.04) saturate(0.88) sepia(0.15)",
      ambientTint: { color: "#f6d49a", alpha: 0.20, mode: "soft-light" },
      rimLight: [{ dir: "top-right", color: "rgba(255, 214, 140, 0.38)" }],
      surfaceIntegration: "popup-book",
      cinemaGrade: { bloomColor: "rgba(255, 204, 124, 0.11)", bloomX: 0.72, bloomY: 0.36, vignetteColor: "rgba(18, 5, 8, 0.36)", gradeTint: "rgba(250, 212, 155, 0.045)", grainOpacity: 0.030 }
    },
    "true3d-diwali-archway": {
      filter: "brightness(0.95) contrast(1.07) saturate(0.98) sepia(0.08)",
      ambientTint: { color: "#ffb858", alpha: 0.18, mode: "soft-light" },
      rimLight: [
        { dir: "bottom", color: "rgba(255, 178, 66, 0.64)" },
        { dir: "top", color: "rgba(255, 220, 130, 0.40)" }
      ],
      groundShadow: { color: "rgba(6, 10, 34, 0.64)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 182, 74, 0.12)", bloomX: 0.50, bloomY: 0.78, vignetteColor: "rgba(4, 6, 22, 0.38)", gradeTint: "rgba(255, 198, 108, 0.045)", grainOpacity: 0.028 }
    },
    "true3d-pongal-stage": {
      filter: "brightness(0.97) contrast(1.06) saturate(1.00) sepia(0.10)",
      ambientTint: { color: "#ffc65c", alpha: 0.18, mode: "soft-light" },
      rimLight: [{ dir: "top-right", color: "rgba(255, 224, 136, 0.58)" }],
      surfaceIntegration: "medallion",
      cinemaGrade: { bloomColor: "rgba(255, 206, 104, 0.12)", bloomX: 0.64, bloomY: 0.28, vignetteColor: "rgba(26, 8, 2, 0.34)", gradeTint: "rgba(255, 204, 112, 0.045)", grainOpacity: 0.028 }
    },
    // --- 12 Real 3D Artwork Templates ---
    "magic-bday-sculptural": {
      filter: "brightness(0.95) contrast(1.06) saturate(0.94) sepia(0.06)",
      ambientTint: { color: "#ffd28a", alpha: 0.16, mode: "soft-light" },
      rimLight: [{ dir: "bottom-left", color: "rgba(255, 202, 110, 0.48)" }],
      groundShadow: { color: "rgba(12, 10, 14, 0.58)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 208, 128, 0.10)", bloomX: 0.50, bloomY: 0.48, vignetteColor: "rgba(8, 7, 11, 0.34)", gradeTint: "rgba(255, 216, 150, 0.04)", grainOpacity: 0.028 }
    },
    "magic-bday-holographic": {
      filter: "brightness(0.96) contrast(1.08) saturate(1.04) hue-rotate(-5deg)",
      ambientTint: { color: "#7cc8ff", alpha: 0.20, mode: "soft-light" },
      ambientTint2: { color: "#b672ff", alpha: 0.09, mode: "color" },
      rimLight: [
        { dir: "left", color: "rgba(92, 238, 255, 0.60)" },
        { dir: "right", color: "rgba(255, 112, 224, 0.56)" }
      ],
      groundShadow: { color: "rgba(8, 6, 30, 0.58)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(125, 205, 255, 0.11)", bloomX: 0.50, bloomY: 0.44, vignetteColor: "rgba(5, 4, 24, 0.36)", gradeTint: "rgba(130, 165, 255, 0.045)", grainOpacity: 0.026 }
    },
    "art-bday-goldcake": {
      filter: "brightness(0.95) contrast(1.06) saturate(0.96) sepia(0.08)",
      ambientTint: { color: "#ffca6e", alpha: 0.18, mode: "soft-light" },
      rimLight: [{ dir: "bottom", color: "rgba(255, 198, 92, 0.55)" }],
      groundShadow: { color: "rgba(16, 10, 6, 0.56)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 204, 105, 0.11)", bloomX: 0.50, bloomY: 0.72, vignetteColor: "rgba(10, 6, 3, 0.34)", gradeTint: "rgba(255, 210, 130, 0.04)", grainOpacity: 0.028 }
    },
    "art-wedding-blackgold": {
      filter: "brightness(0.94) contrast(1.07) saturate(0.93) sepia(0.09)",
      ambientTint: { color: "#e8ba62", alpha: 0.17, mode: "soft-light" },
      rimLight: [{ dir: "top-right", color: "rgba(255, 224, 146, 0.48)" }],
      groundShadow: { color: "rgba(6, 5, 4, 0.62)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(246, 205, 122, 0.10)", bloomX: 0.50, bloomY: 0.40, vignetteColor: "rgba(5, 4, 4, 0.36)", gradeTint: "rgba(240, 202, 130, 0.04)", grainOpacity: 0.028 }
    },
    "art-wedding-palace": {
      filter: "brightness(1.01) contrast(1.03) saturate(0.94) sepia(0.08)",
      ambientTint: { color: "#ffe9c6", alpha: 0.15, mode: "soft-light" },
      rimLight: [{ dir: "top-right", color: "rgba(255, 238, 198, 0.42)" }],
      groundShadow: { color: "rgba(130, 92, 56, 0.24)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 240, 206, 0.10)", bloomX: 0.50, bloomY: 0.30, vignetteColor: "rgba(92, 56, 24, 0.18)", gradeTint: "rgba(255, 236, 200, 0.035)", grainOpacity: 0.024 }
    },
    "art-anniv-diamond": {
      filter: "brightness(0.96) contrast(1.08) saturate(0.92)",
      ambientTint: { color: "#c4e4ff", alpha: 0.17, mode: "soft-light" },
      rimLight: [{ dir: "top", color: "rgba(210, 238, 255, 0.56)" }],
      groundShadow: { color: "rgba(8, 12, 24, 0.58)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(205, 234, 255, 0.11)", bloomX: 0.50, bloomY: 0.38, vignetteColor: "rgba(5, 8, 20, 0.35)", gradeTint: "rgba(195, 224, 255, 0.04)", grainOpacity: 0.026 }
    },
    "art-anniv-roses": {
      filter: "brightness(0.94) contrast(1.06) saturate(0.96) sepia(0.08)",
      ambientTint: { color: "#ff9eb0", alpha: 0.17, mode: "soft-light" },
      rimLight: [{ dir: "bottom-left", color: "rgba(255, 168, 184, 0.48)" }],
      groundShadow: { color: "rgba(28, 4, 12, 0.60)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 160, 178, 0.10)", bloomX: 0.50, bloomY: 0.55, vignetteColor: "rgba(24, 4, 10, 0.36)", gradeTint: "rgba(255, 175, 185, 0.04)", grainOpacity: 0.028 }
    },
    "art-diwali-mandala": {
      filter: "brightness(0.95) contrast(1.07) saturate(0.98) sepia(0.09)",
      ambientTint: { color: "#ffb44c", alpha: 0.19, mode: "soft-light" },
      rimLight: [{ dir: "bottom", color: "rgba(255, 180, 66, 0.62)" }],
      groundShadow: { color: "rgba(14, 8, 4, 0.62)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 185, 76, 0.12)", bloomX: 0.50, bloomY: 0.72, vignetteColor: "rgba(12, 6, 3, 0.36)", gradeTint: "rgba(255, 198, 108, 0.045)", grainOpacity: 0.028 }
    },
    "art-pongal-harvest": {
      filter: "brightness(1.00) contrast(1.04) saturate(0.98) sepia(0.09)",
      ambientTint: { color: "#ffd884", alpha: 0.16, mode: "soft-light" },
      rimLight: [{ dir: "top-right", color: "rgba(255, 224, 132, 0.52)" }],
      groundShadow: { color: "rgba(110, 62, 18, 0.24)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 222, 134, 0.11)", bloomX: 0.62, bloomY: 0.28, vignetteColor: "rgba(86, 44, 12, 0.20)", gradeTint: "rgba(255, 218, 138, 0.04)", grainOpacity: 0.025 }
    },
    "art-naming-dreamy": {
      filter: "brightness(1.01) contrast(1.02) saturate(0.95)",
      ambientTint: { color: "#e6d2ff", alpha: 0.15, mode: "soft-light" },
      rimLight: [{ dir: "top", color: "rgba(255, 232, 248, 0.44)" }],
      groundShadow: { color: "rgba(118, 92, 146, 0.20)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 234, 248, 0.10)", bloomX: 0.50, bloomY: 0.32, vignetteColor: "rgba(90, 66, 124, 0.16)", gradeTint: "rgba(240, 220, 255, 0.035)", grainOpacity: 0.024 }
    },
    "art-housewarming-lamp": {
      filter: "brightness(0.95) contrast(1.06) saturate(0.97) sepia(0.09)",
      ambientTint: { color: "#ffc268", alpha: 0.18, mode: "soft-light" },
      rimLight: [{ dir: "bottom-left", color: "rgba(255, 192, 84, 0.58)" }],
      groundShadow: { color: "rgba(18, 10, 4, 0.58)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 198, 92, 0.12)", bloomX: 0.46, bloomY: 0.72, vignetteColor: "rgba(14, 7, 3, 0.35)", gradeTint: "rgba(255, 206, 118, 0.045)", grainOpacity: 0.028 }
    },
    "art-newyear-2027": {
      filter: "brightness(0.95) contrast(1.08) saturate(0.97) sepia(0.05)",
      ambientTint: { color: "#ffd278", alpha: 0.17, mode: "soft-light" },
      rimLight: [{ dir: "top-right", color: "rgba(255, 222, 138, 0.56)" }],
      groundShadow: { color: "rgba(6, 8, 22, 0.62)" },
      surfaceIntegration: "feathered",
      cinemaGrade: { bloomColor: "rgba(255, 218, 130, 0.11)", bloomX: 0.56, bloomY: 0.34, vignetteColor: "rgba(4, 6, 18, 0.36)", gradeTint: "rgba(255, 218, 145, 0.04)", grainOpacity: 0.028 }
    }
  };

  function getSceneLightProfile(tpl) {
    if (tpl && tpl.id && SCENE_LIGHT_PROFILES[tpl.id]) return SCENE_LIGHT_PROFILES[tpl.id];
    if (tpl && tpl.magicStyle === "holographic") return SCENE_LIGHT_PROFILES["magic-bday-holographic"];
    if (tpl && tpl.artLight) return SCENE_LIGHT_PROFILES["art-wedding-palace"];
    return SCENE_LIGHT_PROFILES["magic-bday-sculptural"];
  }

  var _cachedMicroGrainCanvas = null;
  function getCachedMicroGrainCanvas() {
    if (_cachedMicroGrainCanvas) return _cachedMicroGrainCanvas;
    var c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    var gctx = c.getContext("2d");
    var imgData = gctx.createImageData(256, 256);
    var d = imgData.data;
    // Deterministic fast LCG photographic film grain (mid-gray centered)
    var s = 133791;
    for (var i = 0; i < d.length; i += 4) {
      s = (s * 1664525 + 1013904223) >>> 0;
      var v = 96 + ((s >>> 24) & 63); // 96..159 centered around 128
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 255;
    }
    gctx.putImageData(imgData, 0, 0);
    _cachedMicroGrainCanvas = c;
    return c;
  }

  function applySceneHarmonizedPortrait(octx, ow, oh, img, profile, opts) {
    opts = opts || {};
    profile = profile || getSceneLightProfile(opts.tpl);
    var iw = img.naturalWidth || img.width || 1;
    var ih = img.naturalHeight || img.height || 1;
    var zoom = (opts.ignoreCrop ? 1 : ((state.crop && state.crop.zoom) ? state.crop.zoom : 1));
    var panX = (opts.ignoreCrop ? 0 : ((state.crop && state.crop.x) ? state.crop.x : 0));
    var panY = (opts.ignoreCrop ? 0 : ((state.crop && state.crop.y) ? state.crop.y : 0));
    var headBias = typeof opts.headBias === "number" ? opts.headBias : 0.22;
    var scale = Math.max(ow / iw, oh / ih) * zoom;
    var dw = iw * scale, dh = ih * scale;
    var dx = (ow - dw) / 2 + panX * ow;
    var dy = (oh - dh) * headBias + panY * oh;

    // 1. Draw portrait with scene-matched exposure, contrast & warmth filter
    octx.save();
    if (profile.filter) {
      try { octx.filter = profile.filter; } catch (_) {}
    }
    octx.drawImage(img, dx, dy, dw, dh);
    octx.filter = "none";
    octx.restore();

    // 2. Ambient color harmony using soft-light/overlay so deep blacks & facial contrast stay razor-crisp (zero milky veil)
    if (profile.ambientTint) {
      octx.save();
      octx.globalCompositeOperation = profile.ambientTint.mode || "soft-light";
      octx.globalAlpha = Math.min(0.28, (profile.ambientTint.alpha || 0.16) * 1.15);
      octx.fillStyle = profile.ambientTint.color;
      octx.fillRect(0, 0, ow, oh);
      octx.restore();
      octx.save();
      octx.globalCompositeOperation = "color";
      octx.globalAlpha = (profile.ambientTint.alpha || 0.16) * 0.42;
      octx.fillStyle = profile.ambientTint.color;
      octx.fillRect(0, 0, ow, oh);
      octx.restore();
    }
    if (profile.ambientTint2) {
      octx.save();
      octx.globalCompositeOperation = profile.ambientTint2.mode || "color";
      octx.globalAlpha = profile.ambientTint2.alpha || 0.10;
      octx.fillStyle = profile.ambientTint2.color;
      octx.fillRect(0, 0, ow, oh);
      octx.restore();
    }

    // 3. Directional edge rim-light wrapping portrait silhouette from scene's actual light source
    if (profile.rimLight && profile.rimLight.length) {
      for (var ri = 0; ri < profile.rimLight.length; ri++) {
        var rm = profile.rimLight[ri];
        var rg = null;
        if (rm.dir === "left") {
          rg = octx.createLinearGradient(0, oh * 0.5, ow * 0.42, oh * 0.5);
        } else if (rm.dir === "right") {
          rg = octx.createLinearGradient(ow, oh * 0.5, ow * 0.58, oh * 0.5);
        } else if (rm.dir === "bottom") {
          rg = octx.createLinearGradient(ow * 0.5, oh, ow * 0.5, oh * 0.52);
        } else if (rm.dir === "top") {
          rg = octx.createLinearGradient(ow * 0.5, 0, ow * 0.5, oh * 0.42);
        } else if (rm.dir === "bottom-left") {
          rg = octx.createLinearGradient(0, oh, ow * 0.54, oh * 0.44);
        } else if (rm.dir === "top-right") {
          rg = octx.createLinearGradient(ow, 0, ow * 0.44, oh * 0.56);
        } else {
          rg = octx.createLinearGradient(0, 0, ow * 0.5, oh * 0.5);
        }
        rg.addColorStop(0, rm.color);
        rg.addColorStop(0.55, rm.color.replace(/[\d.]+\)$/, "0.14)"));
        rg.addColorStop(1, "rgba(0,0,0,0)");
        octx.save();
        octx.globalCompositeOperation = "screen";
        octx.fillStyle = rg;
        octx.fillRect(0, 0, ow, oh);
        octx.restore();
      }
    }

    // 4. Physical Surface Integration (Frame drop shadow + glass sheen / Book spine crease / Glass polaroid / Medallion dome)
    var surf = opts.surfaceIntegration || profile.surfaceIntegration;
    if (surf === "gold-frame") {
      // Recessed dark inner-frame drop shadow along top & left molding edges
      octx.save();
      var topSh = octx.createLinearGradient(0, 0, 0, oh * 0.22);
      topSh.addColorStop(0, "rgba(4, 10, 6, 0.64)");
      topSh.addColorStop(0.5, "rgba(4, 10, 6, 0.18)");
      topSh.addColorStop(1, "rgba(0, 0, 0, 0)");
      octx.fillStyle = topSh;
      octx.fillRect(0, 0, ow, oh * 0.22);

      var leftSh = octx.createLinearGradient(0, 0, ow * 0.22, 0);
      leftSh.addColorStop(0, "rgba(4, 10, 6, 0.58)");
      leftSh.addColorStop(0.5, "rgba(4, 10, 6, 0.16)");
      leftSh.addColorStop(1, "rgba(0, 0, 0, 0)");
      octx.fillStyle = leftSh;
      octx.fillRect(0, 0, ow * 0.22, oh);

      // Subtle diagonal glossy glass reflection streak seated behind the frame glass
      var glG = octx.createLinearGradient(0, 0, ow, oh);
      glG.addColorStop(0, "rgba(255, 250, 232, 0)");
      glG.addColorStop(0.26, "rgba(255, 250, 232, 0.02)");
      glG.addColorStop(0.36, "rgba(255, 252, 238, 0.19)");
      glG.addColorStop(0.43, "rgba(255, 250, 232, 0.03)");
      glG.addColorStop(0.68, "rgba(255, 252, 238, 0.09)");
      glG.addColorStop(0.75, "rgba(255, 250, 232, 0)");
      glG.addColorStop(1, "rgba(255, 250, 232, 0)");
      octx.globalCompositeOperation = "screen";
      octx.fillStyle = glG;
      octx.fillRect(0, 0, ow, oh);
      octx.restore();
    } else if (surf === "popup-book") {
      // Warm ivory card-stock paper warmth + realistic book-spine crease shadow along right gutter edge!
      octx.save();
      octx.globalCompositeOperation = "multiply";
      octx.fillStyle = "rgba(246, 236, 218, 0.18)";
      octx.fillRect(0, 0, ow, oh);
      octx.restore();

      octx.save();
      var gutter = octx.createLinearGradient(ow * 0.72, 0, ow, 0);
      gutter.addColorStop(0, "rgba(38, 16, 12, 0)");
      gutter.addColorStop(0.55, "rgba(38, 16, 12, 0.14)");
      gutter.addColorStop(0.84, "rgba(30, 10, 8, 0.36)");
      gutter.addColorStop(1, "rgba(22, 6, 6, 0.62)");
      octx.fillStyle = gutter;
      octx.fillRect(ow * 0.70, 0, ow * 0.30, oh);
      octx.restore();
    } else if (surf === "tilted-glass") {
      // Diagonal iridescent crystal glass reflection sheen across frosted polaroid window
      octx.save();
      octx.globalCompositeOperation = "screen";
      var tg = octx.createLinearGradient(0, 0, ow, oh);
      tg.addColorStop(0, "rgba(185, 244, 255, 0.12)");
      tg.addColorStop(0.24, "rgba(255, 255, 255, 0.02)");
      tg.addColorStop(0.46, "rgba(255, 255, 255, 0.13)");
      tg.addColorStop(0.54, "rgba(255, 165, 238, 0.06)");
      tg.addColorStop(0.70, "rgba(255, 255, 255, 0)");
      tg.addColorStop(1, "rgba(255, 150, 235, 0.10)");
      octx.fillStyle = tg;
      octx.fillRect(0, 0, ow, oh);
      octx.restore();
    } else if (surf === "medallion") {
      // Curved dome specular highlight + warm recessed inner bezel
      octx.save();
      octx.globalCompositeOperation = "screen";
      var dome = octx.createLinearGradient(ow * 0.1, 0, ow * 0.85, oh * 0.75);
      dome.addColorStop(0, "rgba(255, 246, 210, 0.20)");
      dome.addColorStop(0.32, "rgba(255, 246, 210, 0.04)");
      dome.addColorStop(0.55, "rgba(255, 246, 210, 0)");
      dome.addColorStop(1, "rgba(255, 220, 140, 0)");
      octx.fillStyle = dome;
      octx.fillRect(0, 0, ow, oh);
      octx.restore();
    }

    // 5. Optional generous multi-pass feathered edges + ambient shoulder shadow grounding
    if (opts.feathered) {
      if (profile.groundShadow && profile.groundShadow.color) {
        octx.save();
        octx.globalCompositeOperation = "source-atop";
        var shG = octx.createLinearGradient(0, oh * 0.56, 0, oh);
        shG.addColorStop(0, "rgba(0,0,0,0)");
        shG.addColorStop(0.58, profile.groundShadow.color.replace(/[\d.]+\)$/, "0.26)"));
        shG.addColorStop(1, profile.groundShadow.color);
        octx.fillStyle = shG;
        octx.fillRect(0, oh * 0.56, ow, oh * 0.44);
        octx.restore();
      }
      // Pass 1: True elliptical radial feathered alpha mask
      octx.save();
      octx.globalCompositeOperation = "destination-in";
      octx.translate(ow * 0.5, oh * 0.44);
      octx.scale(ow * 0.50, oh * 0.50);
      var radG = octx.createRadialGradient(0, 0, 0, 0, 0, 1);
      radG.addColorStop(0, "rgba(0,0,0,1)");
      radG.addColorStop(0.48, "rgba(0,0,0,1)");
      radG.addColorStop(0.72, "rgba(0,0,0,0.68)");
      radG.addColorStop(0.88, "rgba(0,0,0,0.16)");
      radG.addColorStop(0.96, "rgba(0,0,0,0)");
      radG.addColorStop(1, "rgba(0,0,0,0)");
      octx.fillStyle = radG;
      octx.fillRect(-1.2, -1.2, 2.4, 2.4);
      octx.restore();

      // Pass 2: Extra smooth bottom linear fade so shoulders ALWAYS melt invisibly into scene
      octx.save();
      octx.globalCompositeOperation = "destination-in";
      var bgFade = octx.createLinearGradient(0, 0, 0, oh);
      bgFade.addColorStop(0, "rgba(0,0,0,1)");
      bgFade.addColorStop(0.54, "rgba(0,0,0,1)");
      bgFade.addColorStop(0.74, "rgba(0,0,0,0.50)");
      bgFade.addColorStop(0.89, "rgba(0,0,0,0.11)");
      bgFade.addColorStop(0.97, "rgba(0,0,0,0)");
      bgFade.addColorStop(1, "rgba(0,0,0,0)");
      octx.fillStyle = bgFade;
      octx.fillRect(0, 0, ow, oh);
      octx.restore();
    }
    studio3dFx(octx, img, 0, 0, ow, oh, { cutout: !!opts.feathered, animate: !opts.studioStatic });
  }

  function applyUnifiedCinemaGrade(ctx, x, y, w, h, tpl) {
    var profile = getSceneLightProfile(tpl);
    var cg = profile && profile.cinemaGrade;
    if (!cg) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    // 1. Subtle scene-matched atmospheric light bloom across background + photo + text together
    if (cg.bloomColor) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      var bx = x + w * (typeof cg.bloomX === "number" ? cg.bloomX : 0.5);
      var by = y + h * (typeof cg.bloomY === "number" ? cg.bloomY : 0.45);
      var br = Math.max(w, h) * 0.62;
      var bg = ctx.createRadialGradient(bx, by, br * 0.04, bx, by, br);
      bg.addColorStop(0, cg.bloomColor);
      bg.addColorStop(0.55, cg.bloomColor.replace(/[\d.]+\)$/, "0.035)"));
      bg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
    }

    // 2. Unified edge vignette so entire card shares ONE black level & highlight mood
    if (cg.vignetteColor) {
      ctx.save();
      var vig = ctx.createRadialGradient(x + w * 0.5, y + h * 0.46, Math.min(w, h) * 0.28, x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.78);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(0.68, "rgba(0,0,0,0)");
      vig.addColorStop(1, cg.vignetteColor);
      ctx.fillStyle = vig;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
    }

    // 3. Subtle cohesive color-grade tint welding all layers into one unified photograph
    if (cg.gradeTint) {
      ctx.save();
      ctx.globalCompositeOperation = "soft-light";
      ctx.fillStyle = cg.gradeTint;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
    }

    // 4. Cached offscreen photographic micro-grain (60fps instant) across full canvas
    var grainOp = typeof cg.grainOpacity === "number" ? cg.grainOpacity : 0.028;
    if (grainOp > 0) {
      var grainCanvas = getCachedMicroGrainCanvas();
      var pat = ctx.createPattern(grainCanvas, "repeat");
      if (pat) {
        ctx.save();
        ctx.globalCompositeOperation = "overlay";
        ctx.globalAlpha = grainOp;
        ctx.fillStyle = pat;
        ctx.fillRect(x, y, w, h);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function drawFeatheredPortrait(ctx, img, cx, cy, pw, ph, glowColor, isWide, tpl) {
    if (!img) return;
    var ow = Math.max(64, Math.round(pw));
    var oh = Math.max(64, Math.round(ph));
    var off = document.createElement("canvas");
    off.width = ow; off.height = oh;
    var octx = off.getContext("2d");

    // Subtle studio rim glow behind portrait on main canvas
    if (glowColor) {
      ctx.save();
      var gg = ctx.createRadialGradient(cx, cy - ph * 0.04, ph * 0.04, cx, cy, Math.max(pw, ph) * 0.56);
      gg.addColorStop(0, glowColor);
      gg.addColorStop(0.55, glowColor.replace(/[\d.]+\)$/, "0.14)"));
      gg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gg;
      ctx.fillRect(cx - pw * 0.7, cy - ph * 0.7, pw * 1.4, ph * 1.4);
      ctx.restore();
    }

    var profile = getSceneLightProfile(tpl || currentTpl());
    applySceneHarmonizedPortrait(octx, ow, oh, img, profile, {
      headBias: 0.24,
      feathered: true,
      surfaceIntegration: "feathered",
      tpl: tpl || currentTpl()
    });

    ctx.save();
    ctx.drawImage(off, cx - pw / 2, cy - ph / 2, pw, ph);
    ctx.restore();
  }

  function drawHolographicChrome3DText(ctx, text, cx, topY, size, o) {
    o = o || {};
    text = String(text || "").trim();
    if (!text) return;
    ctx.save();
    if (o.font) ctx.font = o.font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var midY = topY + size * 0.54;
    ctx.translate(cx, midY);
    var tw = ctx.measureText(text).width;

    // 1. Deep neon-indigo cast drop shadow
    ctx.save();
    ctx.shadowColor = "rgba(8, 2, 34, 0.88)";
    ctx.shadowBlur = size * 0.28;
    ctx.shadowOffsetX = size * 0.08;
    ctx.shadowOffsetY = size * 0.22;
    ctx.fillStyle = "#1c0944";
    ctx.fillText(text, size * 0.04, size * 0.14);
    ctx.restore();

    // 2. Outer magenta-cyan holographic halo
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.shadowColor = "rgba(255, 110, 224, 0.85)";
    ctx.shadowBlur = size * 0.36;
    ctx.strokeStyle = "rgba(130, 232, 255, 0.6)";
    ctx.lineWidth = Math.max(1.2, size * 0.035);
    ctx.lineJoin = "round";
    ctx.strokeText(text, 0, 0);
    ctx.restore();

    // 3. Multi-step 3D iridescent chrome bevel extrusion
    var steps = size > 80 ? 14 : 10;
    var depth = size * 0.19;
    ctx.lineJoin = "round";
    for (var i = steps; i >= 1; i--) {
      var k = i / steps;
      var dx = depth * 0.45 * k, dy = depth * k;
      var extG = ctx.createLinearGradient(-tw / 2, -size * 0.5, tw / 2, size * 0.5);
      extG.addColorStop(0, k > 0.65 ? "#2f0f66" : "#6c24a8");
      extG.addColorStop(0.45, k > 0.65 ? "#5a147c" : "#d13bb8");
      extG.addColorStop(0.8, k > 0.65 ? "#1b457c" : "#40b6f0");
      extG.addColorStop(1, k > 0.65 ? "#281158" : "#9c5ee8");
      ctx.fillStyle = extG;
      ctx.fillText(text, dx, dy);
      ctx.strokeStyle = extG;
      ctx.lineWidth = Math.max(0.8, size * 0.015);
      ctx.strokeText(text, dx, dy);
    }

    // 4. Crisp silver-white outer bevel rim
    ctx.strokeStyle = "#310d66";
    ctx.lineWidth = Math.max(1.6, size * 0.065);
    ctx.strokeText(text, size * 0.01, size * 0.02);
    ctx.strokeStyle = "#fff4ff";
    ctx.lineWidth = Math.max(1.2, size * 0.032);
    ctx.strokeText(text, 0, 0);

    // 5. Iridescent holographic chrome-pink / silver / ice-cyan face gradient
    var faceG = ctx.createLinearGradient(0, -size * 0.52, 0, size * 0.52);
    faceG.addColorStop(0, "#ffffff");
    faceG.addColorStop(0.18, "#ffd4f8");
    faceG.addColorStop(0.38, "#ff8ce4");
    faceG.addColorStop(0.55, "#e7f6ff");
    faceG.addColorStop(0.74, "#86e8ff");
    faceG.addColorStop(0.9, "#d896ff");
    faceG.addColorStop(1, "#fff0ff");
    ctx.fillStyle = faceG;
    ctx.fillText(text, 0, 0);

    // 6. Angled metallic specular sheen band
    var sheen = ctx.createLinearGradient(-tw * 0.45, -size * 0.5, tw * 0.45, size * 0.5);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(0.36, "rgba(255,255,255,0)");
    sheen.addColorStop(0.49, "rgba(255,255,255,0.52)");
    sheen.addColorStop(0.56, "rgba(255,255,255,0.12)");
    sheen.addColorStop(0.7, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillText(text, 0, 0);

    // 7. Crisp top crystal specular glints
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var glintPts = [[-tw * 0.34, -size * 0.22], [tw * 0.04, -size * 0.26], [tw * 0.32, -size * 0.14]];
    glintPts.forEach(function (pt, idx) {
      var r = size * (idx === 1 ? 0.15 : 0.11);
      var gx = pt[0], gy = pt[1];
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.beginPath();
      ctx.moveTo(gx, gy - r); ctx.lineTo(gx + r * 0.18, gy - r * 0.18);
      ctx.lineTo(gx + r, gy); ctx.lineTo(gx + r * 0.18, gy + r * 0.18);
      ctx.lineTo(gx, gy + r); ctx.lineTo(gx - r * 0.18, gy + r * 0.18);
      ctx.lineTo(gx - r, gy); ctx.lineTo(gx - r * 0.18, gy - r * 0.18);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
    ctx.restore();
  }

  function drawMagic3DBirthdayCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic, tpl) {
    var u = Math.min(w, h) / 100;
    var occ = currentOcc();
    var isHolo = tpl.magicStyle === "holographic";
    var isLight = !!tpl.artLight;
    var bgImg = tpl.bgImg ? magicBgCache[tpl.bgImg] : null;
    if (!bgImg && tpl.bgImg) ensureMagicBgLoaded(tpl);

    ctx.save();
    // 1. Full-bleed 3D studio rendered backdrop
    if (bgImg) {
      drawCoverRect(ctx, bgImg, x, y, w, h, 1, 0, 0);
    } else {
      var fb = ctx.createLinearGradient(x, y, x, y + h);
      fb.addColorStop(0, tpl.bg1 || "#15141a");
      fb.addColorStop(1, tpl.bg2 || "#08080c");
      ctx.fillStyle = fb;
      ctx.fillRect(x, y, w, h);
    }

    // Subtle cinematic edge vignette (very gentle on bright ivory/pastel cards)
    var vig = ctx.createRadialGradient(x + w * 0.5, y + h * 0.45, u * 18, x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.78);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, isLight ? "rgba(90, 50, 20, 0.14)" : (isHolo ? "rgba(6, 4, 26, 0.34)" : "rgba(0, 0, 0, 0.30)"));
    ctx.fillStyle = vig;
    ctx.fillRect(x, y, w, h);

    var toName = (state.to || "").trim();
    var fromName = (state.from || "").trim();
    var whenTxt = (state.when || "").trim();
    var placeTxt = (state.place || "").trim();
    var msgText = (currentMessage() || "").trim();
    var tplWords = (tpl.words && (tpl.words[state.lang] || tpl.words.en)) || null;
    var rawTitle = ((tplWords && tplWords.title) || occ.title || "Happy Birthday").trim();
    var latin = isLatinText(rawTitle);

    // Split multi-word titles cleanly into 2 sculpted lines
    var line1 = "", line2 = rawTitle;
    if (latin && /^happy\s+birthday!?$/i.test(rawTitle)) {
      line1 = "Happy";
      line2 = isHolo ? "Birthday!" : "BIRTHDAY";
    } else if (rawTitle.indexOf(" ") > 0 && rawTitle.length > 11) {
      var wordsArr = rawTitle.split(/\s+/);
      if (wordsArr.length === 2) {
        line1 = wordsArr[0];
        line2 = wordsArr[1];
      } else {
        var mid = Math.ceil(wordsArr.length / 2);
        line1 = wordsArr.slice(0, mid).join(" ");
        line2 = wordsArr.slice(mid).join(" ");
      }
    }

    var textCx = wide ? x + w * 0.34 : x + w * 0.50;
    var maxTextW = wide ? w * 0.56 : w * 0.84;

    // 2. Seamlessly composite the user's background-removed portrait (NO harsh circle border!)
    if (photoImg) {
      if (tpl.photoZone) {
        var pz = tpl.photoZone;
        var pCx = wide ? x + w * 0.76 : x + w * pz.cx;
        var pCy = wide ? y + h * 0.48 : y + h * pz.cy;
        var pW = wide ? w * 0.42 : w * pz.w;
        var pH = wide ? h * 0.74 : h * pz.h;
        drawFeatheredPortrait(ctx, photoImg, pCx, pCy, pW, pH, pz.glow || "rgba(255, 206, 112, 0.34)", wide, tpl);
      } else if (isHolo) {
        var hpCx = wide ? x + w * 0.76 : x + w * 0.50;
        var hpCy = wide ? y + h * 0.48 : y + h * 0.245;
        var hpW = wide ? w * 0.42 : w * 0.58;
        var hpH = wide ? h * 0.74 : h * 0.37;
        drawFeatheredPortrait(ctx, photoImg, hpCx, hpCy, hpW, hpH, "rgba(125, 232, 255, 0.38)", wide, tpl);
      } else {
        var spCx = wide ? x + w * 0.77 : x + w * 0.67;
        var spCy = wide ? y + h * 0.46 : y + h * 0.255;
        var spW = wide ? w * 0.44 : w * 0.60;
        var spH = wide ? h * 0.78 : h * 0.42;
        drawFeatheredPortrait(ctx, photoImg, spCx, spCy, spW, spH, "rgba(255, 206, 112, 0.34)", wide, tpl);
      }
    }

    // 3. Raised 3D Studio Typography
    var sc = (state.text && state.text.scale) ? state.text.scale : 1;
    var baseRatio = tpl.titleY || (isHolo ? (photoImg ? 0.43 : 0.32) : 0.435);
    if (!photoImg && tpl.titleY) baseRatio = Math.max(0.28, tpl.titleY - 0.10);
    var titleBaseY = wide ? y + h * 0.24 : y + h * baseRatio;
    var curY = titleBaseY;

    // Soft readability halo behind center typography
    ctx.save();
    var tbG = ctx.createRadialGradient(textCx, curY + u * 12, u * 4, textCx, curY + u * 14, w * 0.46);
    if (isLight) {
      tbG.addColorStop(0, "rgba(255, 250, 240, 0.62)");
      tbG.addColorStop(1, "rgba(255, 250, 240, 0)");
    } else {
      tbG.addColorStop(0, isHolo ? "rgba(12, 8, 44, 0.42)" : "rgba(10, 9, 13, 0.54)");
      tbG.addColorStop(1, "rgba(0,0,0,0)");
    }
    ctx.fillStyle = tbG;
    ctx.fillRect(x, curY + u * 14 - w * 0.48, w, w * 0.96);
    ctx.restore();

    var activeL3d = (state.letter3d && state.letter3d !== "none") ? state.letter3d : (tpl.l3d || "gold-3d");

    if (isHolo) {
      if (line1) {
        var f1 = Math.round(u * (latin ? 11.5 : 8.2) * sc);
        var font1 = (latin ? 'italic 700 ' : '800 ') + f1 + 'px ' + (latin ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        drawHolographicChrome3DText(ctx, line1, textCx, curY, f1, { font: font1 });
        curY += f1 * 1.05;
      }
      var f2 = Math.round(u * (latin ? 13.8 : 9.4) * sc);
      ctx.font = (latin ? 'italic 800 ' : '900 ') + f2 + 'px ' + (latin ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
      while (ctx.measureText(line2).width > maxTextW && f2 > u * 5.0) {
        f2 = Math.round(f2 * 0.92);
        ctx.font = (latin ? 'italic 800 ' : '900 ') + f2 + 'px ' + (latin ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
      }
      drawHolographicChrome3DText(ctx, line2, textCx, curY, f2, { font: ctx.font });
      curY += f2 * 1.24;

      if (toName) {
        var fn = Math.round(u * (isLatinText(toName) ? 7.8 : 6.8) * sc);
        ctx.font = '800 ' + fn + 'px ' + (isLatinText(toName) ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        while (ctx.measureText(toName).width > maxTextW && fn > u * 4.2) {
          fn = Math.round(fn * 0.92);
          ctx.font = '800 ' + fn + 'px ' + (isLatinText(toName) ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        }
        drawHolographicChrome3DText(ctx, toName, textCx, curY, fn, { font: ctx.font });
        curY += fn * 1.32;
      }
    } else if (isLight) {
      // High-contrast Royal Embossed Bronze/Maroon-Gold 3D Typography for bright ivory/pastel/sunrise artworks
      var drawLight3D = function (txt, cx, cy, sz, fontStr) {
        ctx.save();
        ctx.font = fontStr;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        // Soft warm depth extrusion
        for (var di = 4; di >= 1; di--) {
          ctx.fillStyle = "rgba(74, 28, 12, " + (0.28 + (4 - di) * 0.12) + ")";
          ctx.fillText(txt, cx + di * 0.65, cy + di * 1.15);
        }
        // Rich royal bronze-gold gradient face
        var lg = ctx.createLinearGradient(cx, cy, cx, cy + sz);
        lg.addColorStop(0, tpl.gold2 || "#b96e40");
        lg.addColorStop(0.45, tpl.gold1 || "#7d3616");
        lg.addColorStop(1, tpl.gold3 || "#4a1704");
        ctx.shadowColor = "rgba(255, 250, 240, 0.85)";
        ctx.shadowBlur = u * 1.4;
        ctx.fillStyle = lg;
        ctx.fillText(txt, cx, cy);
        ctx.restore();
      };
      if (line1) {
        var l1 = Math.round(u * (latin ? 9.8 : 7.4) * sc);
        var lf1 = (latin ? 'italic 700 ' : '800 ') + l1 + 'px ' + (latin ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        ctx.font = lf1;
        while (ctx.measureText(line1).width > maxTextW && l1 > u * 4.5) {
          l1 = Math.round(l1 * 0.92);
          lf1 = (latin ? 'italic 700 ' : '800 ') + l1 + 'px ' + (latin ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
          ctx.font = lf1;
        }
        drawLight3D(line1, textCx, curY, l1, lf1);
        curY += l1 * 1.06;
      }
      var l2 = Math.round(u * (latin ? 11.4 : 8.4) * sc);
      var lf2 = '900 ' + l2 + 'px ' + (latin ? '"Cinzel Decorative", "Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
      ctx.font = lf2;
      while (ctx.measureText(line2).width > maxTextW && l2 > u * 4.8) {
        l2 = Math.round(l2 * 0.92);
        lf2 = '900 ' + l2 + 'px ' + (latin ? '"Cinzel Decorative", "Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        ctx.font = lf2;
      }
      drawLight3D(line2, textCx, curY, l2, lf2);
      curY += l2 * 1.24;

      if (toName) {
        var ln = Math.round(u * (isLatinText(toName) ? 7.4 : 6.4) * sc);
        var lfn = '800 ' + ln + 'px ' + (isLatinText(toName) ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        ctx.font = lfn;
        while (ctx.measureText(toName).width > maxTextW && ln > u * 4.0) {
          ln = Math.round(ln * 0.92);
          lfn = '800 ' + ln + 'px ' + (isLatinText(toName) ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
          ctx.font = lfn;
        }
        drawLight3D(toName, textCx, curY, ln, lfn);
        curY += ln * 1.28;
      }
    } else {
      // Luminous 3D Gold / Diamond / Rose-Gold / Brass Typography on dark luxury studio backdrops
      if (line1) {
        var s1 = Math.round(u * (latin ? 10.6 : 7.8) * sc);
        var sfont1 = (latin ? 'italic 700 ' : '800 ') + s1 + 'px ' + (latin ? '"Great Vibes", "Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        ctx.font = sfont1;
        while (ctx.measureText(line1).width > maxTextW && s1 > u * 4.5) {
          s1 = Math.round(s1 * 0.92);
          sfont1 = (latin ? 'italic 700 ' : '800 ') + s1 + 'px ' + (latin ? '"Great Vibes", "Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
          ctx.font = sfont1;
        }
        draw3DText(ctx, line1, textCx, curY, s1, activeL3d, { font: sfont1, u: u, t: tSec, static: isStatic });
        curY += s1 * (latin ? 0.92 : 1.08);
      }
      var s2 = Math.round(u * (latin ? 12.6 : 8.8) * sc);
      ctx.font = '900 ' + s2 + 'px ' + (latin ? '"Cinzel Decorative", "Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
      while (ctx.measureText(line2).width > maxTextW && s2 > u * 4.8) {
        s2 = Math.round(s2 * 0.92);
        ctx.font = '900 ' + s2 + 'px ' + (latin ? '"Cinzel Decorative", "Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
      }
      draw3DText(ctx, line2, textCx, curY, s2, activeL3d, { font: ctx.font, u: u, t: tSec, static: isStatic });
      curY += s2 * 1.24;

      if (toName) {
        var sn = Math.round(u * (isLatinText(toName) ? 7.6 : 6.6) * sc);
        ctx.font = '800 ' + sn + 'px ' + (isLatinText(toName) ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        while (ctx.measureText(toName).width > maxTextW && sn > u * 4.0) {
          sn = Math.round(sn * 0.92);
          ctx.font = '800 ' + sn + 'px ' + (isLatinText(toName) ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif');
        }
        draw3DText(ctx, toName, textCx, curY, sn, activeL3d, { font: ctx.font, u: u, t: tSec, static: isStatic });
        curY += sn * 1.28;
      }
    }

    // Optional date/place line for invites
    if (state.section === "invite" && (whenTxt || placeTxt)) {
      ctx.save();
      var wf = Math.round(u * 3.1 * sc);
      ctx.font = '700 ' + wf + 'px "Noto Sans Tamil", "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.shadowColor = isLight ? "rgba(255,250,240,0.9)" : "rgba(0,0,0,0.9)";
      ctx.shadowBlur = u * 1.6;
      ctx.fillStyle = isLight ? "#5e2a16" : "#f8dc96";
      var meta = [whenTxt, placeTxt].filter(Boolean).join(" · ");
      ctx.fillText(meta, textCx, curY);
      curY += wf * 1.5;
      ctx.restore();
    }

    // 4. Concise heartfelt message & sender name
    if (msgText) {
      ctx.save();
      var mf = Math.round(u * (isLatinText(msgText) ? 3.45 : 3.25) * sc);
      ctx.font = '600 ' + mf + 'px "Noto Sans Tamil", "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      var words = msgText.split(/\s+/);
      var lines = [], curLine = "";
      for (var wi = 0; wi < words.length; wi++) {
        var test = curLine ? curLine + " " + words[wi] : words[wi];
        if (ctx.measureText(test).width > maxTextW * 0.90 && curLine) {
          lines.push(curLine);
          curLine = words[wi];
        } else curLine = test;
      }
      if (curLine) lines.push(curLine);
      if (lines.length > 3) lines = lines.slice(0, 3);
      var bottomPad = (tpl.id === "art-bday-goldcake" || tpl.id === "art-pongal-harvest" || tpl.id === "art-housewarming-lamp") ? u * 22 : (fromName ? u * 9 : u * 5);
      var msgY = Math.min(curY + u * 0.8, y + h - (lines.length * mf * 1.42) - bottomPad);
      ctx.shadowColor = isLight ? "rgba(255, 250, 240, 0.95)" : "rgba(0, 0, 0, 0.92)";
      ctx.shadowBlur = u * 2.0;
      ctx.fillStyle = isLight ? (tpl.text || "#3a1b14") : (isHolo ? "#f6e8ff" : "#fff5de");
      for (var li = 0; li < lines.length; li++) {
        ctx.fillText(lines[li], textCx, msgY + li * mf * 1.40);
      }
      curY = msgY + lines.length * mf * 1.40 + u * 1.5;
      ctx.restore();
    }

    if (fromName) {
      ctx.save();
      var ff = Math.round(u * 3.35 * sc);
      ctx.font = '700 ' + ff + 'px "Noto Sans Tamil", "Playfair Display", Georgia, serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.shadowColor = isLight ? "rgba(255, 250, 240, 0.95)" : "rgba(0, 0, 0, 0.95)";
      ctx.shadowBlur = u * 1.8;
      ctx.fillStyle = isLight ? (tpl.sub || "#61250c") : (isHolo ? "#9ef0ff" : "#f8d47a");
      var fromTxt = withLovePrefix() + " " + fromName;
      ctx.fillText(fromTxt, textCx, Math.min(curY, y + h - u * 6.5));
      ctx.restore();
    }

    // 5. Floating luxury sparkles / studio dust
    ctx.save();
    ctx.globalCompositeOperation = isLight ? "source-over" : "lighter";
    var spCount = isStatic ? 14 : 20;
    for (var si = 0; si < spCount; si++) {
      var seed = si * 73.13;
      var sx = x + ((Math.sin(seed) * 0.5 + 0.5) * w);
      var sy = y + ((Math.cos(seed * 1.7) * 0.5 + 0.5) * h);
      if (!isStatic) sy = y + ((sy - y + tSec * (8 + (si % 5) * 3)) % h);
      // Never draw sparkle/gold dots on top of the portrait zone
      if (photoImg && sy < y + h * 0.48) continue;
      var pulse = isStatic ? 0.65 : (0.35 + 0.65 * Math.abs(Math.sin(tSec * 2.4 + si)));
      var sr = u * (0.35 + (si % 3) * 0.22);
      ctx.fillStyle = isLight
        ? "rgba(218, 165, 72, " + (0.35 * pulse) + ")"
        : (isHolo
          ? (si % 2 ? "rgba(155, 240, 255, " + (0.65 * pulse) + ")" : "rgba(255, 165, 238, " + (0.65 * pulse) + ")")
          : "rgba(255, 232, 160, " + (0.58 * pulse) + ")");
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    // 6. Unified Full-Card Cinematic Finishing Pass (welds background + photo + text into one photograph)
    applyUnifiedCinemaGrade(ctx, x, y, w, h, tpl);
    ctx.restore();
  }

  /* ===== Dedicated True 3D Sculpted Studio Models Renderer (6 Distinct Architectures, ZERO Hard Cuts, ZERO Face Dots, ZERO Clutter) ===== */
  function drawTrue3DCoverImage(ctx, img, rx, ry, rw, rh, headBias, tpl, surfaceIntegration) {
    if (!img) return;
    if (tpl) {
      var ow = Math.max(64, Math.round(rw));
      var oh = Math.max(64, Math.round(rh));
      var off = document.createElement("canvas");
      off.width = ow; off.height = oh;
      var octx = off.getContext("2d");
      var profile = getSceneLightProfile(tpl);
      applySceneHarmonizedPortrait(octx, ow, oh, img, profile, {
        headBias: typeof headBias === "number" ? headBias : 0.22,
        feathered: false,
        surfaceIntegration: surfaceIntegration || profile.surfaceIntegration,
        tpl: tpl
      });
      ctx.drawImage(off, rx, ry, rw, rh);
      return;
    }
    var iw = img.naturalWidth || img.width || 1;
    var ih = img.naturalHeight || img.height || 1;
    var zoom = (state.crop && state.crop.zoom) ? state.crop.zoom : 1;
    var panX = (state.crop && state.crop.x) ? state.crop.x : 0;
    var panY = (state.crop && state.crop.y) ? state.crop.y : 0;
    var sc = Math.max(rw / iw, rh / ih) * zoom;
    var dw = iw * sc, dh = ih * sc;
    var dx = rx + (rw - dw) / 2 + panX * rw;
    var dy = ry + (rh - dh) * (typeof headBias === "number" ? headBias : 0.22) + panY * rh;
    ctx.drawImage(img, dx, dy, dw, dh);
    studio3dFx(ctx, img, rx, ry, rw, rh);
  }

  function drawTrue3DGoldName(ctx, text, cx, cy, size, opts) {
    opts = opts || {};
    text = String(text || "").trim();
    if (!text) return;
    ctx.save();
    var latin = isLatinText(text);
    var fam = latin ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif';
    var fSize = Math.round(size);
    ctx.font = (opts.italic ? "italic " : "") + "800 " + fSize + "px " + fam;
    if (opts.maxW) {
      while (ctx.measureText(text).width > opts.maxW && fSize > 14) {
        fSize = Math.round(fSize * 0.92);
        ctx.font = (opts.italic ? "italic " : "") + "800 " + fSize + "px " + fam;
      }
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (opts.angle) {
      ctx.translate(cx, cy);
      ctx.rotate(opts.angle);
      cx = 0; cy = 0;
    }
    var tw = ctx.measureText(text).width;
    var surface = opts.surface || (opts.lightPaper ? "ivory-letterpress" : "metallic");

    // Ambient glow behind metallic Name for Diwali diya & Pongal golden-hour surfaces
    if (surface === "diya-glow" || surface === "gold-hour") {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      var haloW = Math.max(tw * 0.72, fSize * 2.8);
      var haloG = ctx.createRadialGradient(cx, cy, fSize * 0.1, cx, cy, haloW);
      haloG.addColorStop(0, surface === "diya-glow" ? "rgba(255, 178, 62, 0.34)" : "rgba(255, 204, 96, 0.30)");
      haloG.addColorStop(0.55, "rgba(255, 172, 54, 0.10)");
      haloG.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = haloG;
      ctx.fillRect(cx - haloW, cy - fSize * 1.4, haloW * 2, fSize * 2.8);
      ctx.restore();
    }

    if (opts.lightPaper || surface === "ivory-letterpress") {
      // Warm gold-foil deboss / letterpress micro-shadow matching luxury ivory paper stock & page angle
      ctx.save();
      ctx.fillStyle = "rgba(255, 250, 236, 0.78)";
      ctx.fillText(text, cx + Math.max(1, fSize * 0.028), cy + Math.max(1.2, fSize * 0.036));
      ctx.restore();

      ctx.save();
      ctx.fillStyle = "rgba(62, 32, 6, 0.42)";
      ctx.fillText(text, cx - Math.max(0.6, fSize * 0.016), cy - Math.max(0.8, fSize * 0.02));
      ctx.restore();

      ctx.shadowColor = "rgba(74, 40, 8, 0.30)";
      ctx.shadowBlur = Math.max(2, fSize * 0.12);
      ctx.shadowOffsetX = 0.8;
      ctx.shadowOffsetY = Math.max(1.5, fSize * 0.05);
      var lg = ctx.createLinearGradient(cx - tw * 0.35, cy - fSize * 0.5, cx + tw * 0.35, cy + fSize * 0.5);
      lg.addColorStop(0, "#c88d2c");
      lg.addColorStop(0.32, "#8b5412");
      lg.addColorStop(0.62, "#b87c22");
      lg.addColorStop(0.85, "#6e3e08");
      lg.addColorStop(1, "#9c6418");
      ctx.fillStyle = lg;
      ctx.fillText(text, cx, cy);
    } else {
      // Subtle soft reflected gold mirror-sheen directly beneath Name on matte obsidian plinth (Diorama)
      if (surface === "obsidian-plinth") {
        ctx.save();
        ctx.translate(cx, cy + fSize * 0.88);
        ctx.scale(1, -0.52);
        var refG = ctx.createLinearGradient(0, -fSize * 0.5, 0, fSize * 0.5);
        refG.addColorStop(0, "rgba(255, 224, 138, 0.28)");
        refG.addColorStop(0.45, "rgba(232, 180, 74, 0.10)");
        refG.addColorStop(1, "rgba(232, 180, 74, 0)");
        ctx.fillStyle = refG;
        ctx.fillText(text, 0, 0);
        ctx.restore();
      }

      // Deep 3D extruded metallic gold on dark studio surface
      ctx.save();
      ctx.shadowColor = surface === "emerald-velvet" ? "rgba(1, 10, 6, 0.92)" : "rgba(0, 0, 0, 0.88)";
      ctx.shadowBlur = fSize * (surface === "emerald-velvet" ? 0.42 : 0.35);
      ctx.shadowOffsetY = fSize * (surface === "emerald-velvet" ? 0.17 : 0.14);
      ctx.fillStyle = "#3a2104";
      ctx.fillText(text, cx, cy + fSize * 0.06);
      ctx.restore();
      for (var d = 5; d >= 1; d--) {
        ctx.fillStyle = d > 2 ? "#5e3608" : "#8f5912";
        ctx.fillText(text, cx + d * 0.5, cy + d * 1.1);
      }
      var gg = ctx.createLinearGradient(cx, cy - fSize * 0.55, cx, cy + fSize * 0.55);
      gg.addColorStop(0, "#fff8d6");
      gg.addColorStop(0.28, "#f7d478");
      gg.addColorStop(0.55, "#e0a538");
      gg.addColorStop(0.82, "#fff0b5");
      gg.addColorStop(1, "#b87a1c");
      ctx.fillStyle = gg;
      ctx.fillText(text, cx, cy);

      // Subtle diagonal embossed foil specular sheen on emerald velvet & gold-hour
      if (surface === "emerald-velvet" || surface === "gold-hour" || surface === "diya-glow") {
        ctx.save();
        var spG = ctx.createLinearGradient(cx - tw * 0.5, cy - fSize * 0.5, cx + tw * 0.5, cy + fSize * 0.5);
        spG.addColorStop(0, "rgba(255,255,255,0)");
        spG.addColorStop(0.38, "rgba(255,255,255,0)");
        spG.addColorStop(0.50, "rgba(255,252,230,0.42)");
        spG.addColorStop(0.62, "rgba(255,255,255,0)");
        spG.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = spG;
        ctx.fillText(text, cx, cy);
        ctx.restore();
      }

      ctx.strokeStyle = "rgba(255, 248, 214, 0.45)";
      ctx.lineWidth = Math.max(0.7, fSize * 0.02);
      ctx.strokeText(text, cx, cy);
    }
    ctx.restore();
  }

  function drawTrue3DStudioCard(ctx, x, y, w, h, tSec, photoImg, wide, isStatic, tpl) {
    var u = Math.min(w, h) / 100;
    var layout = tpl.modelLayout || "diorama-corner";
    var bgKey = tpl.bgImg;
    var bgImg = bgKey ? magicBgCache[bgKey] : null;
    if (bgKey && !bgImg) ensureMagicBgLoaded(tpl);

    ctx.save();
    // 1. Full-bleed True 3D Sculpted Studio Master Background (with baked-in 3D lettering!)
    if (bgImg && bgImg.complete && (bgImg.naturalWidth || bgImg.width)) {
      var biw = bgImg.naturalWidth || bgImg.width;
      var bih = bgImg.naturalHeight || bgImg.height;
      var bsc = Math.max(w / biw, h / bih);
      var bdw = biw * bsc, bdh = bih * bsc;
      ctx.drawImage(bgImg, x + (w - bdw) / 2, y + (h - bdh) / 2, bdw, bdh);
    } else {
      var fb = ctx.createLinearGradient(x, y, x, y + h);
      fb.addColorStop(0, tpl.bg1 || "#18171c");
      fb.addColorStop(1, tpl.bg2 || "#08080b");
      ctx.fillStyle = fb;
      ctx.fillRect(x, y, w, h);
    }

    var toName = (state.to || "").trim();
    // Only show short wish if user explicitly typed a non-empty custom message (NO generic paragraph clutter!)
    var kMsg = msgKey();
    var customWish = Object.prototype.hasOwnProperty.call(state.messages, kMsg) ? String(state.messages[kMsg] || "").trim() : "";
    var sc = (state.text && state.text.scale) ? state.text.scale : 1;

    // 2. Model-Specific Photo Architecture + Scene Lighting Harmony + Surface-Matched Name Placement
    if (layout === "diorama-corner") {
      // MODEL 1: Upper-Right Seamless Harmonized Portrait on charcoal backdrop + warm amber bottom-left rim
      if (photoImg) {
        var pCx = wide ? x + w * 0.78 : x + w * 0.73;
        var pCy = wide ? y + h * 0.42 : y + h * 0.225;
        var pW = wide ? w * 0.36 : w * 0.50;
        var pH = wide ? h * 0.68 : h * 0.39;
        drawFeatheredPortrait(ctx, photoImg, pCx, pCy, pW, pH, "rgba(255, 214, 130, 0.16)", wide, tpl);
      }
      // Refined metallic 3D gold Name with soft obsidian-plinth mirror reflection beneath it
      if (toName) {
        drawTrue3DGoldName(ctx, toName, x + w * 0.50, y + h * (customWish ? 0.912 : 0.930), u * 6.8 * sc, { maxW: w * 0.82, surface: "obsidian-plinth" });
      }
      if (customWish) {
        ctx.save();
        ctx.font = '600 ' + Math.round(u * 2.9 * sc) + 'px "Playfair Display", Georgia, serif';
        ctx.fillStyle = "rgba(255, 240, 200, 0.88)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(customWish.slice(0, 68), x + w * 0.50, y + h * 0.965, w * 0.86);
        ctx.restore();
      }
    } else if (layout === "chrome-tilted-glass") {
      // MODEL 2: Sleek Tilted Frosted-Glass Polaroid (-7 deg) with cool neon cyan-violet portrait lighting + Tilted Holographic Chrome 3D Name!
      var angle = -7 * Math.PI / 180;
      var cardCx = wide ? x + w * 0.26 : x + w * 0.42;
      var cardCy = wide ? y + h * 0.46 : y + h * 0.215;
      var frameW = wide ? w * 0.34 : w * 0.45;
      var frameH = wide ? h * 0.68 : h * 0.295;
      var pad = Math.round(u * 1.9);
      var capH = toName ? Math.round(frameH * 0.22) : pad;
      var rad = Math.round(u * 2.6);

      ctx.save();
      ctx.translate(cardCx, cardCy);
      ctx.rotate(angle);

      // Soft iridescent cyan-magenta outer bloom behind crystal card
      ctx.save();
      ctx.shadowColor = "rgba(110, 225, 255, 0.55)";
      ctx.shadowBlur = u * 5.2;
      ctx.shadowOffsetY = u * 1.6;
      ctx.fillStyle = "rgba(16, 22, 58, 0.72)";
      ctx.beginPath();
      ctx.roundRect(-frameW / 2, -frameH / 2, frameW, frameH, rad);
      ctx.fill();
      ctx.restore();

      // Frosted translucent glass card body
      var glassG = ctx.createLinearGradient(-frameW / 2, -frameH / 2, frameW / 2, frameH / 2);
      glassG.addColorStop(0, "rgba(195, 238, 255, 0.26)");
      glassG.addColorStop(0.5, "rgba(25, 32, 82, 0.62)");
      glassG.addColorStop(1, "rgba(255, 145, 230, 0.24)");
      ctx.fillStyle = glassG;
      ctx.beginPath();
      ctx.roundRect(-frameW / 2, -frameH / 2, frameW, frameH, rad);
      ctx.fill();

      // Inner photo window with cool cyan-violet studio harmony, dual neon rim-light & glass sheen
      var ix = -frameW / 2 + pad;
      var iy = -frameH / 2 + pad;
      var iwBox = frameW - pad * 2;
      var ihBox = frameH - pad - capH;
      if (photoImg) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(ix, iy, iwBox, ihBox, Math.max(4, rad * 0.55));
        ctx.clip();
        drawTrue3DCoverImage(ctx, photoImg, ix, iy, iwBox, ihBox, 0.20, tpl, "tilted-glass");
        ctx.restore();
      }

      // Iridescent holographic chrome border rim
      var rimG = ctx.createLinearGradient(-frameW / 2, -frameH / 2, frameW / 2, frameH / 2);
      rimG.addColorStop(0, "rgba(140, 240, 255, 0.92)");
      rimG.addColorStop(0.45, "rgba(255, 255, 255, 0.95)");
      rimG.addColorStop(0.75, "rgba(255, 130, 232, 0.92)");
      rimG.addColorStop(1, "rgba(130, 225, 255, 0.88)");
      ctx.strokeStyle = rimG;
      ctx.lineWidth = Math.max(1.8, u * 0.42);
      ctx.beginPath();
      ctx.roundRect(-frameW / 2, -frameH / 2, frameW, frameH, rad);
      ctx.stroke();

      // Dynamic Name in matching TILTED HOLOGRAPHIC CHROME 3D LETTERING + cyan/pink specular edge highlight
      if (toName) {
        var nf = Math.round(u * (isLatinText(toName) ? 5.6 : 4.8) * sc);
        var nFam = isLatinText(toName) ? '"Playfair Display", Georgia, serif' : '"Noto Serif Tamil", "Noto Sans Tamil", serif';
        ctx.font = (isLatinText(toName) ? "italic 800 " : "800 ") + nf + "px " + nFam;
        while (ctx.measureText(toName).width > frameW * 0.86 && nf > 14) {
          nf = Math.round(nf * 0.92);
          ctx.font = (isLatinText(toName) ? "italic 800 " : "800 ") + nf + "px " + nFam;
        }
        var nameTopY = frameH / 2 - capH * 0.52 - nf * 0.52;
        // Subtle neon cyan/pink chromatic rim halo behind chrome text on glass caption
        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.shadowColor = "rgba(96, 238, 255, 0.65)";
        ctx.shadowBlur = nf * 0.28;
        ctx.fillStyle = "rgba(120, 236, 255, 0.35)";
        ctx.fillText(toName, -1.5, nameTopY);
        ctx.shadowColor = "rgba(255, 118, 228, 0.60)";
        ctx.fillStyle = "rgba(255, 130, 232, 0.32)";
        ctx.fillText(toName, 1.8, nameTopY + 1);
        ctx.restore();
        drawHolographicChrome3DText(ctx, toName, 0, nameTopY, nf, { font: ctx.font });
      }
      ctx.restore();

      if (customWish) {
        ctx.save();
        ctx.font = '600 ' + Math.round(u * 2.9 * sc) + 'px "Playfair Display", Georgia, serif';
        ctx.fillStyle = "rgba(225, 244, 255, 0.9)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(customWish.slice(0, 68), x + w * 0.50, y + h * 0.93, w * 0.86);
        ctx.restore();
      }
    } else if (layout === "wedding-gold-frame") {
      // MODEL 3: Couple Photo Harmonized & Physically Seated Behind Glass Inside Tilted 3D Baroque Gold Frame!
      if (photoImg) {
        var qTL = [x + w * 0.242, y + h * 0.134];
        var qTR = [x + w * 0.543, y + h * 0.106];
        var qBR = [x + w * 0.621, y + h * 0.338];
        var qBL = [x + w * 0.320, y + h * 0.367];
        var fCx = (qTL[0] + qTR[0] + qBR[0] + qBL[0]) / 4;
        var fCy = (qTL[1] + qTR[1] + qBR[1] + qBL[1]) / 4;
        var fW = Math.hypot(qTR[0] - qTL[0], qTR[1] - qTL[1]);
        var fH = Math.hypot(qBL[0] - qTL[0], qBL[1] - qTL[1]);
        var fAng = Math.atan2(qTR[1] - qTL[1], qTR[0] - qTL[0]);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(qTL[0], qTL[1]);
        ctx.lineTo(qTR[0], qTR[1]);
        ctx.lineTo(qBR[0], qBR[1]);
        ctx.lineTo(qBL[0], qBL[1]);
        ctx.closePath();
        ctx.clip();

        ctx.save();
        ctx.translate(fCx, fCy);
        ctx.rotate(fAng);
        drawTrue3DCoverImage(ctx, photoImg, -fW * 0.54, -fH * 0.54, fW * 1.08, fH * 1.08, 0.22, tpl, "gold-frame");
        ctx.restore();

        // Warm antique inner vignette/recessed shadow inside the baroque gold frame
        var inSh = ctx.createRadialGradient(fCx, fCy, Math.min(fW, fH) * 0.30, fCx, fCy, Math.max(fW, fH) * 0.62);
        inSh.addColorStop(0, "rgba(0,0,0,0)");
        inSh.addColorStop(0.75, "rgba(8, 12, 8, 0.14)");
        inSh.addColorStop(1, "rgba(4, 10, 6, 0.54)");
        ctx.fillStyle = inSh;
        ctx.fillRect(x + w * 0.20, y + h * 0.08, w * 0.46, h * 0.32);
        ctx.restore();
      }
      // Couple Name with embossed gold foil sheen + velvet ambient drop shadow
      if (toName) {
        drawTrue3DGoldName(ctx, toName, x + w * 0.52, y + h * 0.775, u * 7.0 * sc, { maxW: w * 0.84, italic: isLatinText(toName), surface: "emerald-velvet" });
      }
      var dateLine = [state.when, state.place].filter(Boolean).join("  ·  ").trim() || customWish;
      if (dateLine) {
        ctx.save();
        ctx.font = '600 ' + Math.round(u * 3.1 * sc) + 'px "Playfair Display", Georgia, serif';
        ctx.fillStyle = "rgba(246, 224, 166, 0.90)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(dateLine.slice(0, 64), x + w * 0.52, y + h * 0.845, w * 0.84);
        ctx.restore();
      }
    } else if (layout === "anniv-book-left") {
      // MODEL 4: Couple Photo Printed on Luxury Ivory Card Stock Inside Left Open Page + Book-Spine Crease Shadow!
      if (photoImg) {
        var aTL = [x + w * 0.174, y + h * 0.372];
        var aTR = [x + w * 0.414, y + h * 0.398];
        var aBR = [x + w * 0.455, y + h * 0.656];
        var aBL = [x + w * 0.210, y + h * 0.644];
        var bCx = (aTL[0] + aTR[0] + aBR[0] + aBL[0]) / 4;
        var bCy = (aTL[1] + aTR[1] + aBR[1] + aBL[1]) / 4;
        var bW = Math.hypot(aTR[0] - aTL[0], aTR[1] - aTL[1]);
        var bH = Math.hypot(aBL[0] - aTL[0], aBL[1] - aTL[1]);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(aTL[0], aTL[1]);
        ctx.lineTo(aTR[0], aTR[1]);
        ctx.lineTo(aBR[0], aBR[1]);
        ctx.lineTo(aBL[0], aBL[1]);
        ctx.closePath();
        ctx.clip();

        // Affine plane transform matching the open left card page angle
        ctx.save();
        var ux = (aTR[0] - aTL[0]) / bW, uy = (aTR[1] - aTL[1]) / bW;
        var vx = (aBL[0] - aTL[0]) / bH, vy = (aBL[1] - aTL[1]) / bH;
        ctx.transform(ux, uy, vx, vy, aTL[0], aTL[1]);
        drawTrue3DCoverImage(ctx, photoImg, -bW * 0.04, -bH * 0.04, bW * 1.08, bH * 1.08, 0.20, tpl, "popup-book");
        ctx.restore();

        // Warm recessed paper shadow around inner window edges
        var bSh = ctx.createRadialGradient(bCx, bCy, Math.min(bW, bH) * 0.28, bCx, bCy, Math.max(bW, bH) * 0.65);
        bSh.addColorStop(0, "rgba(0,0,0,0)");
        bSh.addColorStop(0.75, "rgba(35, 10, 14, 0.14)");
        bSh.addColorStop(1, "rgba(30, 8, 12, 0.46)");
        ctx.fillStyle = bSh;
        ctx.fillRect(x + w * 0.14, y + h * 0.34, w * 0.36, h * 0.36);
        ctx.restore();
      }
      // Warm gold-foil deboss / letterpress couple Name on right ivory page matching page angle
      if (toName) {
        drawTrue3DGoldName(ctx, toName, x + w * 0.715, y + h * 0.675, u * 5.2 * sc, {
          maxW: w * 0.38,
          angle: -3.5 * Math.PI / 180,
          lightPaper: true,
          surface: "ivory-letterpress",
          italic: isLatinText(toName)
        });
      }
      if (customWish) {
        ctx.save();
        ctx.font = '600 ' + Math.round(u * 2.8 * sc) + 'px "Playfair Display", Georgia, serif';
        ctx.fillStyle = "rgba(255, 238, 200, 0.90)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(customWish.slice(0, 68), x + w * 0.50, y + h * 0.89, w * 0.86);
        ctx.restore();
      }
    } else if (layout === "diwali-magazine-cutout") {
      // MODEL 5: Centered Magazine Cutout Portrait in Royal Indigo Archway + Warm Diya Uplight Rim!
      if (photoImg) {
        var dCx = wide ? x + w * 0.74 : x + w * 0.50;
        var dCy = wide ? y + h * 0.45 : y + h * 0.38;
        var dW = wide ? w * 0.40 : w * 0.60;
        var dH = wide ? h * 0.74 : h * 0.45;
        drawFeatheredPortrait(ctx, photoImg, dCx, dCy, dW, dH, "rgba(255, 198, 92, 0.30)", wide, tpl);
      }
      // Crisp metallic 3D gold Name with warm diya ambient glow
      if (toName) {
        drawTrue3DGoldName(ctx, toName, x + w * 0.50, y + h * 0.955, u * 5.6 * sc, { maxW: w * 0.84, surface: "diya-glow" });
      }
      if (customWish) {
        ctx.save();
        ctx.font = '600 ' + Math.round(u * 2.6 * sc) + 'px "Playfair Display", Georgia, serif';
        ctx.fillStyle = "rgba(255, 236, 185, 0.90)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(customWish.slice(0, 64), x + w * 0.50, y + h * 0.59, w * 0.80);
        ctx.restore();
      }
    } else if (layout === "pongal-medallion-left") {
      // MODEL 6: Upper-Left Circular 3D Gold-Beveled Medallion Cameo + Golden Sunrise Rim!
      var mCx = wide ? x + w * 0.25 : x + w * 0.34;
      var mCy = wide ? y + h * 0.44 : y + h * 0.345;
      var mR = wide ? Math.min(w, h) * 0.26 : w * 0.195;

      // Warm sunlit outer halo
      ctx.save();
      var mg = ctx.createRadialGradient(mCx, mCy, mR * 0.7, mCx, mCy, mR * 1.45);
      mg.addColorStop(0, "rgba(255, 210, 105, 0.38)");
      mg.addColorStop(1, "rgba(255, 180, 60, 0)");
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mCx, mCy, mR * 1.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Cast 3D drop shadow behind gold medallion
      ctx.save();
      ctx.shadowColor = "rgba(22, 6, 2, 0.68)";
      ctx.shadowBlur = u * 4.0;
      ctx.shadowOffsetY = u * 1.6;
      ctx.fillStyle = "#5c2e06";
      ctx.beginPath();
      ctx.arc(mCx, mCy, mR + u * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Circular clipped harmonized portrait
      if (photoImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(mCx, mCy, mR, 0, Math.PI * 2);
        ctx.clip();
        drawTrue3DCoverImage(ctx, photoImg, mCx - mR, mCy - mR, mR * 2, mR * 2, 0.20, tpl, "medallion");
        // Subtle inner bezel shadow
        var mi = ctx.createRadialGradient(mCx, mCy, mR * 0.72, mCx, mCy, mR);
        mi.addColorStop(0, "rgba(0,0,0,0)");
        mi.addColorStop(1, "rgba(42, 16, 4, 0.42)");
        ctx.fillStyle = mi;
        ctx.fillRect(mCx - mR, mCy - mR, mR * 2, mR * 2);
        ctx.restore();
      }

      // Multi-layer 3D beveled antique-gold medallion ring
      ctx.save();
      var ringG = ctx.createLinearGradient(mCx - mR, mCy - mR, mCx + mR, mCy + mR);
      ringG.addColorStop(0, "#fff5c8");
      ringG.addColorStop(0.28, "#e8b03e");
      ringG.addColorStop(0.55, "#8f4e08");
      ringG.addColorStop(0.80, "#f7d478");
      ringG.addColorStop(1, "#6b3404");
      ctx.strokeStyle = ringG;
      ctx.lineWidth = Math.max(4, u * 1.55);
      ctx.beginPath();
      ctx.arc(mCx, mCy, mR + u * 0.65, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 248, 212, 0.78)";
      ctx.lineWidth = Math.max(1.2, u * 0.28);
      ctx.beginPath();
      ctx.arc(mCx, mCy, mR - u * 0.15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Rich metallic 3D gold family Name with golden-hour ambient glow
      if (toName) {
        drawTrue3DGoldName(ctx, toName, x + w * 0.50, y + h * (customWish ? 0.87 : 0.905), u * 6.4 * sc, { maxW: w * 0.84, surface: "gold-hour" });
      }
      if (customWish) {
        ctx.save();
        ctx.font = '600 ' + Math.round(u * 2.8 * sc) + 'px "Playfair Display", Georgia, serif';
        ctx.fillStyle = "rgba(255, 238, 198, 0.90)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(customWish.slice(0, 68), x + w * 0.50, y + h * 0.945, w * 0.86);
        ctx.restore();
      }
    }

    // 3. Unified Full-Card Cinematic Finishing Pass (welds background + harmonized portrait + surface-matched Name into ONE photograph!)
    applyUnifiedCinemaGrade(ctx, x, y, w, h, tpl);
    ctx.restore();
  }

  function renderFrame(ctx, W, H, tSec, photoImg, wide, forceRevealed) {
    if (window.WishoraPhotoStudio3D) {
      try {
        window.WishoraPhotoStudio3D.setTemplate(currentTpl());
        window.WishoraPhotoStudio3D.setTime(tSec, !!forceRevealed);
      } catch (_) {}
    }
    var trackBox = !!(ctx && ctx.canvas && ctx.canvas.id === "stage-canvas");
    if (trackBox) { stagePhotoBox = null; photoBoxTracking = true; }
    try {
      renderFrameCoreAndDecor(ctx, W, H, tSec, photoImg, wide, forceRevealed);
    } finally {
      if (trackBox) photoBoxTracking = false;
    }
  }
  function renderFrameCoreAndDecor(ctx, W, H, tSec, photoImg, wide, forceRevealed) {
    renderFrameCore(ctx, W, H, tSec, photoImg, wide, forceRevealed);
    var dtpl = currentTpl();
    if (dtpl && dtpl.is3d && !dtpl.isLuxury && !dtpl.isMagic) draw3DTemplateDecor(ctx, W, H, tSec, dtpl, !!forceRevealed);
  }
  function festiveDisplayName() {
    var nm = (state.to || "").trim();
    if (!nm) return "";
    try {
      var d = currentDefaults(state.section);
      if (d && String(d.to || "").trim() === nm) return "";
    } catch (_) {}
    if (/^(dear family & friends|அனைவருக்கும்)$/i.test(nm)) return "";
    return nm;
  }
  function renderFrameCore(ctx, W, H, tSec, photoImg, wide, forceRevealed) {
    var t = currentTpl();
    if (t && t.isVisitingCard && window.WishoraVisitingCard) {
      var vcThumb = !!(ctx && ctx.canvas && ctx.canvas.width <= 300 && ctx.canvas.id !== "stage-canvas");
      window.WishoraVisitingCard.draw(ctx, W, H, photoImg, vcThumb);
      return;
    }
    if (t && t.isFestiveSpecial && window.WishoraFestiveSpecial) {
      window.WishoraFestiveSpecial.draw(ctx, W, H, tSec, photoImg, wide, t, {
        name: festiveDisplayName(),
        message: Object.prototype.hasOwnProperty.call(state.messages, msgKey()) ? String(state.messages[msgKey()] || "").trim() : "",
        lang: state.lang || "en",
        when: state.when || "",
        place: state.place || "",
        photo: (photoImg && photoImg === cachedPhotoImg && state.crop)
          ? { zoom: state.crop.zoom || 1, x: state.crop.x || 0, y: state.crop.y || 0 }
          : { zoom: 1, x: 0, y: 0 }
      });
      return;
    }
    if (t && t.isTrue3DModel) {
      drawTrue3DStudioCard(ctx, 0, 0, W, H, tSec, photoImg, wide, !!forceRevealed, t);
      return;
    }
    if (t && t.isMagic) {
      drawMagic3DBirthdayCard(ctx, 0, 0, W, H, tSec, photoImg, wide, !!forceRevealed, t);
      return;
    }
    if (t && t.isLuxury) {
      drawLuxuryBlackGoldCard(ctx, 0, 0, W, H, tSec, photoImg, wide, !!forceRevealed, t);
      return;
    }
    var fx = state.letterFx || "mega";
    var isNeon = (fx === "mega" || fx === "neon-zoom");

    var csId = state.cardStyle || (t.crystal ? "crystal-asian" : "cinematic-scenic");

    // 0) Signature Template Engine for Dream World, Crystal, Neon, Scenic, Foil & Legacy styles
    //    Each template renders its own bespoke color world, procedural background & frame architecture,
    //    enhanced by the selected Card Style (never overwritten by a single generic blue orb/scene!).
    if (csId === "dream-world" || csId === "crystal-asian" || csId === "neon-pulse" || csId === "cinematic-scenic" || csId === "premium-foil" || csId === "wishora-v2" || csId === "luxury-3d-v1" || csId === "classic-simple") {
      var sigProf = getTemplateProfile(t);
      ctx.fillStyle = sigProf.light ? "#fbf1dc" : (t.bg2 || "#0a0612");
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      if (!forceRevealed && csId !== "classic-simple") {
        // Gentle edge-safe overscan so camera sweep never shows an edge gap
        ctx.translate(W / 2, H / 2);
        ctx.scale(1.04, 1.04);
        ctx.translate(-W / 2, -H / 2);
        applyCameraSweep(ctx, W, H, tSec, forceRevealed);
      }
      drawSignatureTemplateCard(ctx, 0, 0, W, H, tSec, photoImg, wide, !!forceRevealed, t, csId);
      if (!forceRevealed && csId !== "classic-simple") {
        var sigEng = getActiveEngine();
        if (csId === "wishora-v2" && sigEng && sigEng.drawOverlay) sigEng.drawOverlay(ctx, W, H, tSec, t, state);
        if (csId === "dream-world" || csId === "crystal-asian" || csId === "cinematic-scenic") {
          draw3DPetals(ctx, W, H, tSec, t);
        }
        if (fx === "mega" || fx === "fireworks") {
          drawFireworks(ctx, W, H, tSec + 0.85, fx === "fireworks" ? 4 : 2);
        }
      }
      ctx.restore();
      return;
    }

    // 1) Full-Screen Neon Effect Animation Mode
    if (csId === "neon-pulse") {
      ctx.save();
      if (!forceRevealed && (state.cameraFx || "both-zoom") !== "steady") {
        var ns = 1.04 + 0.03 * Math.sin(tSec * 0.9);
        ctx.translate(W / 2, H / 2); ctx.scale(ns, ns); ctx.translate(-W / 2, -H / 2);
      }
      drawNeonCard(ctx, 0, 0, W, H, tSec, photoImg, wide, !!forceRevealed);
      var nEng = getActiveEngine();
      if (nEng && nEng.drawOverlay) nEng.drawOverlay(ctx, W, H, tSec, t, state);
      if (fx === "mega" || fx === "fireworks") drawFireworks(ctx, W, H, tSec + 0.8, 3);
      ctx.restore();
      return;
    }

    // 2) Preserved Earlier Generations (classic-simple, luxury-3d-v1, wishora-v2, premium-foil)
    if (csId === "classic-simple" || csId === "luxury-3d-v1" || csId === "wishora-v2" || csId === "premium-foil") {
      var lbg = ctx.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.85);
      lbg.addColorStop(0, t.bg1); lbg.addColorStop(1, t.bg2);
      ctx.fillStyle = lbg; ctx.fillRect(0, 0, W, H);
      ctx.save();
      if (csId !== "classic-simple") applyCameraSweep(ctx, W, H, tSec, forceRevealed);
      var lEng = getActiveEngine();
      if (csId === "wishora-v2" && lEng && lEng.drawBackdrop) lEng.drawBackdrop(ctx, W, H, tSec, t, state);
      var lcw = W * 0.92, lch = H * 0.92;
      drawLegacyGenerationCard(ctx, (W - lcw) / 2, (H - lch) / 2, lcw, lch, tSec, photoImg, wide, !!forceRevealed, csId);
      if (csId !== "classic-simple") {
        draw3DPetals(ctx, W, H, tSec, t);
        if (csId === "wishora-v2" && lEng && lEng.drawOverlay) lEng.drawOverlay(ctx, W, H, tSec, t, state);
      }
      ctx.restore();
      return;
    }

    // 3) Full-Screen Asian Animated Crystal Mode
    if (csId === "crystal-asian") {
      ctx.save();
      if (!forceRevealed) {
        // Gentle edge-safe overscan camera sweep so edges never show dark margins
        var cam = state.cameraFx || "both-zoom";
        if (cam !== "steady") {
          var cs = 1.05 + 0.04 * Math.sin(tSec * 0.85);
          var cpy = Math.sin(tSec * 0.65) * H * 0.022;
          ctx.translate(W / 2, H / 2 + cpy);
          ctx.scale(cs, cs);
          ctx.translate(-W / 2, -H / 2);
        }
      }
      if (forceRevealed || state.reveal === "float") {
        drawCrystalCard(ctx, 0, 0, W, H, tSec, photoImg, wide, !!forceRevealed);
      } else if (state.reveal === "envelope") {
        drawCrystalEnvelopeReveal(ctx, W, H, tSec, photoImg, wide);
      } else {
        drawCrystalCurtainReveal(ctx, W, H, tSec, photoImg, wide);
      }
      var cEng = getActiveEngine();
      if (cEng && cEng.drawBackdrop) cEng.drawBackdrop(ctx, W, H, tSec, t, state);
      drawGlowingLights(ctx, W, H, tSec, isNeon);
      draw3DPetals(ctx, W, H, tSec, t);
      if (fx === "mega" || fx === "flowers" || fx === "updown-spin") {
        drawFlyingFlowers(ctx, W, H, tSec, fx === "flowers" ? 16 : 10);
      }
      if (fx === "mega" || fx === "fireworks") {
        drawFireworks(ctx, W, H, tSec + 0.9, fx === "fireworks" ? 5 : 3);
      }
      if (cEng && cEng.drawOverlay) cEng.drawOverlay(ctx, W, H, tSec, t, state);
      ctx.restore();
      return;
    }
    var sceneImg = getCachedSceneImg();

    // 1. Deep Atmospheric Outer Backdrop (subtle darkened scenic echo behind the floating 3D card)
    var bg = ctx.createRadialGradient(
      W * (0.5 + Math.sin(tSec * 0.35) * 0.1),
      H * (0.25 + Math.cos(tSec * 0.3) * 0.06),
      0,
      W * 0.5, H * 0.5, Math.max(W, H) * 0.85
    );
    bg.addColorStop(0, t.bg1);
    bg.addColorStop(1, t.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    if (sceneImg) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      drawCoverRect(ctx, sceneImg, 0, 0, W, H, 1.12, 0, 0);
      ctx.restore();
    }

    // 2. Camera Sweep (bottom->top, top->bottom, zoom in & out)
    ctx.save();
    applyCameraSweep(ctx, W, H, tSec, forceRevealed);

    // 3. Active Cinematic Design Engine Backdrop + Soft Glowing Lights
    var activeEng = getActiveEngine();
    if (activeEng && activeEng.drawBackdrop) {
      activeEng.drawBackdrop(ctx, W, H, tSec, t, state);
    }
    drawGlowingLights(ctx, W, H, tSec, isNeon);

    // 4. Reveal or Revealed 3D Card (fills ~93% of frame for edge-to-edge luxury presence)
    if (forceRevealed || state.reveal === "float") {
      var cw = W * 0.93, ch = H * 0.935;
      ctx.save();
      if (!forceRevealed) {
        var sway = Math.sin(tSec * 0.95) * 0.014;
        ctx.translate(W / 2, H / 2);
        ctx.transform(1 - Math.abs(sway), sway * 0.32, -sway * 0.18, 1, 0, Math.sin(tSec * 1.2) * H * 0.004);
        ctx.translate(-W / 2, -H / 2);
      }
      drawInvitationCard(ctx, (W - cw) / 2, (H - ch) / 2, cw, ch, tSec, photoImg, wide, !!forceRevealed);
      ctx.restore();
    } else if (state.reveal === "envelope") {
      draw3DEnvelopeReveal(ctx, W, H, tSec, photoImg, wide);
    } else {
      draw3DCurtainReveal(ctx, W, H, tSec, photoImg, wide);
    }

    // 5. Foreground 3D Silk Petals, Champagne-Gold Fireworks & Engine Overlay
    draw3DPetals(ctx, W, H, tSec, t);
    if (fx === "mega" || fx === "flowers" || fx === "updown-spin") {
      drawFlyingFlowers(ctx, W, H, tSec, fx === "flowers" ? 16 : 10);
    }
    if (fx === "mega" || fx === "fireworks") {
      drawFireworks(ctx, W, H, tSec + 0.9, fx === "fireworks" ? 5 : 3);
    }
    if (activeEng && activeEng.drawOverlay) {
      activeEng.drawOverlay(ctx, W, H, tSec, t, state);
    }

    ctx.restore();
  }

  /* ---------- Original Generated Music (Web Audio API) ---------- */
  function scheduleMusic(audioCtx, dest, trackId, durationSec) {
    if (trackId === "none") return;
    var now = audioCtx.currentTime + 0.05;
    var master = audioCtx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.28, now + 0.6);
    master.gain.setValueAtTime(0.28, now + Math.max(1, durationSec - 1.0));
    master.gain.linearRampToValueAtTime(0.001, now + durationSec);
    master.connect(dest);

    // Warm Tanpura / Pad Drone (Sa & Pa)
    var droneFreqs = trackId === "celebration" ? [261.63, 392.0] : trackId === "festive" ? [293.66, 440.0] : [261.63, 392.0, 523.25];
    droneFreqs.forEach(function (f, idx) {
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f * 0.5, now);
      g.gain.setValueAtTime(idx === 0 ? 0.16 : 0.07, now);
      osc.connect(g); g.connect(master);
      osc.start(now); osc.stop(now + durationSec + 0.1);
    });

    // Original Pentatonic / Mohanam-inspired Melody
    var scales = {
      wedding: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25], // Mohanam (C D E G A C)
      festive: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25],        // D Mohanam
      celebration: [261.63, 329.63, 392.0, 493.88, 523.25, 659.25, 783.99]     // Bright Major 7
    };
    var pattern = trackId === "wedding"
      ? [0, 2, 3, 5, 4, 3, 2, 0, 3, 4, 5, 7, 5, 4, 3, 2]
      : trackId === "festive"
      ? [0, 2, 3, 4, 5, 3, 4, 5, 6, 5, 4, 3, 2, 0, 3, 5]
      : [0, 1, 2, 4, 5, 4, 2, 1, 2, 4, 5, 6, 5, 4, 2, 4];
    var sc = scales[trackId] || scales.wedding;
    var stepDur = trackId === "wedding" ? 0.48 : 0.42;

    for (var t = 0, step = 0; t < durationSec - 0.3; t += stepDur, step++) {
      var freq = sc[pattern[step % pattern.length]];
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      var flt = audioCtx.createBiquadFilter();
      osc.type = trackId === "celebration" ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + t);
      flt.type = "lowpass"; flt.frequency.setValueAtTime(2200, now + t);
      g.gain.setValueAtTime(0.0001, now + t);
      g.gain.linearRampToValueAtTime(0.24, now + t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + stepDur * 1.35);
      osc.connect(flt); flt.connect(g); g.connect(master);
      osc.start(now + t); osc.stop(now + t + stepDur * 1.4);

      // Soft temple chime accent every 4th beat
      if (step % 4 === 0) {
        var bell = audioCtx.createOscillator();
        var bg = audioCtx.createGain();
        bell.type = "sine";
        bell.frequency.setValueAtTime(freq * 2, now + t);
        bg.gain.setValueAtTime(0.0001, now + t);
        bg.gain.linearRampToValueAtTime(0.09, now + t + 0.015);
        bg.gain.exponentialRampToValueAtTime(0.0008, now + t + 1.2);
        bell.connect(bg); bg.connect(master);
        bell.start(now + t); bell.stop(now + t + 1.25);
      }
    }
  }

  function stopLiveAudio() {
    if (liveAudioTimer) { clearTimeout(liveAudioTimer); liveAudioTimer = null; }
    if (liveAudioCtx) {
      try { liveAudioCtx.close(); } catch (_) {}
      liveAudioCtx = null;
    }
  }

  function playLiveWithAudio() {
    stopLiveAudio();
    stageStart = performance.now();
    if (state.track === "none") return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      liveAudioCtx = new AC();
      if (liveAudioCtx.state === "suspended") liveAudioCtx.resume();
      scheduleMusic(liveAudioCtx, liveAudioCtx.destination, state.track, 9.0);
      liveAudioTimer = setTimeout(stopLiveAudio, 9200);
    } catch (_) {}
  }

  /* ---------- Live Animation Loop ---------- */
  function startLoop() {
    var canvas = $("stage-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    function tick(now) {
      var curT = currentTpl();
      if (curT && curT.isFantasy3D) {
        requestAnimationFrame(tick);
        return;
      }
      var r = currentRatio();
      var targetW = r.wide ? 640 : 480;
      var targetH = Math.round(targetW * (r.hd[1] / r.hd[0]));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      var tSec = ((now - stageStart) / 1000) % ((curT && curT.isFestiveSpecial) ? 30 : 9.5);
      renderFrame(ctx, targetW, targetH, tSec, cachedPhotoImg, r.wide, false);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- HD / 4K PNG Download ---------- */
  var lastPngBlob = null, lastPngName = "", lastVidBlob = null, lastVidName = "", lastKind = "";
  var lastPngUrl = null;
  function downloadPng() {
    var dims = currentDims();
    var note = $("download-note");
    var curT = currentTpl();
    if (curT && curT.isFantasy3D && window.WishoraFantasy3D) {
      note.textContent = fill("pngBusy", { d: "HD 3D" });
      window.WishoraFantasy3D.capturePngBlob().then(function (blob) {
        if (lastPngUrl) URL.revokeObjectURL(lastPngUrl);
        var url = URL.createObjectURL(blob);
        lastPngUrl = url;
        var name = "wishora-" + curT.id + "-3d-hd.png";
        var a = document.createElement("a");
        a.href = url; a.download = name; a.rel = "noopener";
        document.body.appendChild(a); a.click(); a.remove();
        note.textContent = tr("pngReady") + ": " + name + " (" + Math.round(blob.size / 1024) + " KB).";
        window.__wishoraLastPng = { name: name, w: 960, h: 1706, bytes: blob.size };
        lastPngBlob = blob; lastPngName = name; lastKind = "png";
      }).catch(function () {
        note.textContent = tr("pngFail");
      });
      return;
    }
    note.textContent = fill("pngBusy", { d: dims.w + "×" + dims.h });
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.all([ready, ensurePhotoLoaded(), ensureMagicBgLoaded(currentTpl())]).then(function (res) {
      var photoImg = res[1];
      var canvas = document.createElement("canvas");
      canvas.width = dims.w; canvas.height = dims.h;
      var ctx = canvas.getContext("2d");
      renderFrame(ctx, dims.w, dims.h, 3.8, photoImg, dims.wide, true);
      if (window.WishoraDrawWatermark) window.WishoraDrawWatermark(ctx, dims.w, dims.h);
      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (b) { b ? resolve(b) : reject(new Error("toBlob failed")); }, "image/png");
      });
    }).then(function (blob) {
      if (lastPngUrl) URL.revokeObjectURL(lastPngUrl);
      var url = URL.createObjectURL(blob);
      lastPngUrl = url;
      var name = "wishora-" + currentOcc().id + "-" + state.quality + "-" + dims.w + "x" + dims.h + ".png";
      var a = document.createElement("a");
      a.href = url; a.download = name; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove();
      var img = $("download-img");
      img.src = url; img.hidden = false;
      var link = $("download-link");
      link.href = url; link.download = name; link.hidden = false;
      link.textContent = tr("pngAgain") + ": " + name;
      note.textContent = tr("pngReady") + ": " + name + " (" + dims.w + "×" + dims.h + ", " + Math.round(blob.size / 1024) + " KB).";
      window.__wishoraLastPng = { name: name, w: dims.w, h: dims.h, bytes: blob.size };
      lastPngBlob = blob; lastPngName = name; lastKind = "png";
    }).catch(function () {
      note.textContent = tr("pngFail");
    });
  }


  /* ---------- Export duration (10 / 15 / 30 s) + busy state ---------- */
  var DURATIONS = [10, 15, 30];
  function exportDuration() { return DURATIONS.indexOf(state.duration) >= 0 ? state.duration : 10; }
  var gifBusy = false;
  function setExportBusy(on) {
    ["download-png-btn", "download-video-btn", "download-gif-btn"].forEach(function (id) {
      var b = $(id); if (b) b.disabled = !!on;
    });
  }

  /* ---------- Animated GIF export (no audio, phone-friendly size) ---------- */
  var lastGifUrl = null, lastGifBlob = null, lastGifName = "";
  var gifEncPromise = null;
  function loadGifEncoder() {
    if (window.gifenc) return Promise.resolve(window.gifenc);
    if (gifEncPromise) return gifEncPromise;
    gifEncPromise = new Promise(function (resolve, reject) {
      var sc = document.createElement("script");
      sc.src = "assets/gifenc.js";
      sc.onload = function () { window.gifenc ? resolve(window.gifenc) : reject(new Error("gifenc missing")); };
      sc.onerror = function () { gifEncPromise = null; reject(new Error("gifenc load failed")); };
      document.head.appendChild(sc);
    });
    return gifEncPromise;
  }
  function gifDims() {
    var r = currentRatio();
    // HQ GIF: 540px wide portrait / square (540x960 for 9:16), 960px wide landscape. Crisp on phones, still WhatsApp-friendly.
    var hw = r.hd[1] / r.hd[0];
    if (hw >= 1) { var wp = 540, hp = Math.round(wp * hw); return { w: wp, h: hp - (hp % 2), wide: r.wide }; }
    var wl = 960, hl = Math.round(wl * hw);
    return { w: wl, h: hl - (hl % 2), wide: r.wide };
  }
  /* Floyd-Steinberg dithering against a fixed palette: smooth gradients (glow, bokeh, night sky) without banding. */
  function gifDitherToPalette(src, w, h, palette) {
    var n = w * h;
    var out = new Uint8Array(n);
    var cache = {};
    var cur = new Float32Array((w + 2) * 3), nxt = new Float32Array((w + 2) * 3);
    function nearest(r, g, b) {
      var key = ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
      var c = cache[key];
      if (c !== undefined) return c;
      var best = 0, bd = Infinity;
      for (var k = 0; k < palette.length; k++) {
        var p = palette[k];
        var dr = r - p[0], dg = g - p[1], db = b - p[2];
        var d = dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11;
        if (d < bd) { bd = d; best = k; }
      }
      cache[key] = best;
      return best;
    }
    for (var y = 0; y < h; y++) {
      nxt.fill(0);
      for (var x = 0; x < w; x++) {
        var i = (y * w + x) * 4, ci = (x + 1) * 3;
        var r = Math.max(0, Math.min(255, src[i] + cur[ci]));
        var g = Math.max(0, Math.min(255, src[i + 1] + cur[ci + 1]));
        var b = Math.max(0, Math.min(255, src[i + 2] + cur[ci + 2]));
        var idx = nearest(Math.round(r), Math.round(g), Math.round(b));
        out[y * w + x] = idx;
        var p = palette[idx];
        var er = (r - p[0]) * 0.8, eg = (g - p[1]) * 0.8, eb = (b - p[2]) * 0.8;
        cur[ci + 3] += er * 7 / 16; cur[ci + 4] += eg * 7 / 16; cur[ci + 5] += eb * 7 / 16;
        nxt[ci - 3] += er * 3 / 16; nxt[ci - 2] += eg * 3 / 16; nxt[ci - 1] += eb * 3 / 16;
        nxt[ci] += er * 5 / 16; nxt[ci + 1] += eg * 5 / 16; nxt[ci + 2] += eb * 5 / 16;
        nxt[ci + 3] += er * 1 / 16; nxt[ci + 4] += eg * 1 / 16; nxt[ci + 5] += eb * 1 / 16;
      }
      var tmp = cur; cur = nxt; nxt = tmp;
    }
    return out;
  }
  function triggerDownload(url, name) {
    var a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }
  function downloadGif() {
    if (recording || gifBusy) return;
    gifBusy = true;
    setExportBusy(true);
    var note = $("download-note");
    var dims = gifDims();
    var festiveGif = !!(currentTpl() && currentTpl().isFestiveSpecial);
    // HQ: smooth seamless ~2.9 s loop at ~14.3 fps (42 frames, 7 cs delay): cinematic on WhatsApp, quick to encode on phones.
    var fps = 100 / 7;
    var frames = 42;
    var durSec = frames / fps;
    var delayCs = 7; // GIF delay is in 1/100 s
    note.textContent = tr("gifBusy") + " · 0%";
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    var festiveReady = (festiveGif && window.WishoraFestiveSpecial && window.WishoraFestiveSpecial.ready)
      ? window.WishoraFestiveSpecial.ready(currentTpl()).catch(function () { return null; })
      : Promise.resolve(null);
    Promise.all([ready, ensurePhotoLoaded(), loadGifEncoder(), festiveReady]).then(function (res) {
      var photoImg = res[1], G = res[2];
      var canvas = document.createElement("canvas");
      canvas.width = dims.w; canvas.height = dims.h;
      var ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.imageSmoothingEnabled = true;
      if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
      // One shared palette (sampled from frames across the clip) keeps colours stable and the file small.
      var samples = [];
      var sampleCount = Math.min(8, frames);
      for (var si = 0; si < sampleCount; si++) {
        var ts = (frames > 1 ? (si / (sampleCount - 1)) : 0) * (durSec - 1 / fps);
        renderFrame(ctx, dims.w, dims.h, ts, photoImg, dims.wide, false);
        if (window.WishoraDrawWatermark) window.WishoraDrawWatermark(ctx, dims.w, dims.h);
        samples.push(ctx.getImageData(0, 0, dims.w, dims.h).data);
      }
      var merged = new Uint8Array(samples.length * dims.w * dims.h * 4);
      samples.forEach(function (d, i) { merged.set(d, i * d.length); });
      // HQ: full 256-colour palette for every template: 255 colours + 1 transparent slot for inter-frame deltas.
      var palette = G.quantize(merged, 255, { format: "rgb565" });
      palette = palette.slice(0, 255);
      var TRANSP = palette.length;
      palette.push([0, 0, 0]);
      var prevIdx = null, prevPix = null;
      samples = null; merged = null;
      var gif = G.GIFEncoder();
      var i = 0;
      return new Promise(function (resolve, reject) {
        function step() {
          try {
            var budget = performance.now() + 40;
            while (i < frames && performance.now() < budget) {
              var t = i / fps;
              renderFrame(ctx, dims.w, dims.h, t, photoImg, dims.wide, false);
              if (window.WishoraDrawWatermark) window.WishoraDrawWatermark(ctx, dims.w, dims.h);
              var data = ctx.getImageData(0, 0, dims.w, dims.h).data;
              // Floyd-Steinberg dithering: smooth gold gradients, glows and skin tones without banding.
              var index = gifDitherToPalette(data, dims.w, dims.h, palette.slice(0, TRANSP));
              if (i === 0) {
                gif.writeFrame(index, dims.w, dims.h, { palette: palette, delay: delayCs * 10, repeat: 0 });
                prevIdx = new Uint8Array(index);
                prevPix = new Uint8ClampedArray(data);
              } else {
                // Pixels that barely changed keep the previous frame (transparent): smaller files, no dither flicker on static areas.
                var out = new Uint8Array(index.length);
                var npx = index.length;
                for (var q = 0; q < npx; q++) {
                  var o = q * 4;
                  var dd = Math.abs(data[o] - prevPix[o]) + Math.abs(data[o + 1] - prevPix[o + 1]) + Math.abs(data[o + 2] - prevPix[o + 2]);
                  if (dd <= 12) {
                    out[q] = TRANSP;
                  } else {
                    out[q] = index[q];
                    prevIdx[q] = index[q];
                    prevPix[o] = data[o]; prevPix[o + 1] = data[o + 1]; prevPix[o + 2] = data[o + 2];
                  }
                }
                gif.writeFrame(out, dims.w, dims.h, { delay: delayCs * 10, transparent: true, transparentIndex: TRANSP, dispose: 1 });
              }
              i++;
            }
            note.textContent = tr("gifBusy") + " · " + Math.round((i / frames) * 100) + "%";
            if (i < frames) { setTimeout(step, 0); return; }
            gif.finish();
            resolve(new Blob([gif.bytes()], { type: "image/gif" }));
          } catch (e) { reject(e); }
        }
        step();
      });
    }).then(function (blob) {
      if (lastGifUrl) URL.revokeObjectURL(lastGifUrl);
      var url = URL.createObjectURL(blob);
      lastGifUrl = url;
      var name = "wishora-gif-" + (festiveGif ? currentTpl().id.replace(/-special/, "") : currentOcc().id) + "-loop-" + dims.w + "x" + dims.h + ".gif";
      triggerDownload(url, name);
      var img = $("download-gif-img");
      if (img) { img.src = url; img.hidden = false; }
      var link = $("download-gif-link");
      if (link) { link.href = url; link.download = name; link.hidden = false; link.textContent = tr("gifAgain") + ": " + name; }
      var kb = blob.size / 1024;
      note.textContent = tr("gifReady") + ": " + name + " (" + dims.w + "×" + dims.h + ", " + (kb > 1024 ? (kb / 1024).toFixed(1) + " MB" : Math.round(kb) + " KB") + ")";
      window.__wishoraLastGif = { name: name, w: dims.w, h: dims.h, bytes: blob.size, seconds: durSec, fps: fps, frames: frames };
      lastGifBlob = blob; lastGifName = name; lastKind = "gif";
    }).catch(function () {
      note.textContent = tr("gifFail");
    }).then(function () {
      gifBusy = false;
      setExportBusy(false);
    });
  }


  /* ---------- HQ offline video encoder (WebCodecs H.264 + Opus -> MP4), fixed 30 fps ----------
     MediaRecorder records in real time, so slow phones drop frames (choppy video). This path renders
     every frame exactly, encodes it with a presentation timestamp, and muxes a standard MP4 locally.
     100% on-device. Returns null when unsupported so callers fall back to MediaRecorder. */
  function hqOfflineSupported() {
    try {
      return typeof window.VideoEncoder === "function" && typeof window.VideoFrame === "function" &&
        typeof window.AudioEncoder === "function" && typeof window.AudioData === "function" &&
        typeof window.OfflineAudioContext === "function";
    } catch (_) { return false; }
  }
  function hqBox(type) {
    var parts = Array.prototype.slice.call(arguments, 1);
    var len = 8;
    parts.forEach(function (p) { len += p.length; });
    var out = new Uint8Array(len);
    out[0] = (len >>> 24) & 255; out[1] = (len >>> 16) & 255; out[2] = (len >>> 8) & 255; out[3] = len & 255;
    for (var i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    var o = 8;
    parts.forEach(function (p) { out.set(p, o); o += p.length; });
    return out;
  }
  function hqBytes() {
    var a = Array.prototype.slice.call(arguments);
    return new Uint8Array(a);
  }
  function hqU32(n) { return hqBytes((n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255); }
  function hqU16(n) { return hqBytes((n >>> 8) & 255, n & 255); }
  function hqCat(list) {
    var len = 0;
    list.forEach(function (p) { len += p.length; });
    var out = new Uint8Array(len), o = 0;
    list.forEach(function (p) { out.set(p, o); o += p.length; });
    return out;
  }
  function hqStr(s) { var a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  var HQ_MATRIX = hqCat([hqU32(0x00010000), hqU32(0), hqU32(0), hqU32(0), hqU32(0x00010000), hqU32(0), hqU32(0), hqU32(0), hqU32(0x40000000)]);
  function hqMuxMp4(v, a, width, height) {
    // v: { chunks: [{data, key}], desc: Uint8Array avcC, fps }, a: null | { chunks: [{data}], desc: OpusHead, sampleRate, channels }
    var VTS = 90000, vDelta = Math.round(VTS / v.fps);
    var ftyp = hqBox("ftyp", hqStr("isom"), hqU32(0x200), hqStr("isom"), hqStr("iso2"), hqStr("avc1"), hqStr("mp41"));
    var vDur = v.chunks.length * vDelta;
    var ATS = a ? a.sampleRate : 48000;
    var aSamplesPerPacket = a ? Math.round(ATS * 0.02) : 960;
    var aDur = a ? a.chunks.length * aSamplesPerPacket : 0;
    var movieDurMs = Math.round(vDur / VTS * 1000);
    var mvhd = hqBox("mvhd", hqBytes(0, 0, 0, 0), hqU32(0), hqU32(0), hqU32(1000), hqU32(movieDurMs),
      hqU32(0x00010000), hqU16(0x0100), hqU16(0), hqU32(0), hqU32(0), HQ_MATRIX, hqU32(0), hqU32(0), hqU32(0), hqU32(0), hqU32(0), hqU32(0), hqU32(a ? 3 : 2));
    function tkhd(id, dur, w, h, vol) {
      return hqBox("tkhd", hqBytes(0, 0, 0, 7), hqU32(0), hqU32(0), hqU32(id), hqU32(0), hqU32(dur), hqU32(0), hqU32(0),
        hqU16(0), hqU16(0), hqU16(vol), hqU16(0), HQ_MATRIX, hqU32(w * 65536), hqU32(h * 65536));
    }
    function mdia(handler, name, mdhdTs, mdhdDur, minf) {
      var mdhd = hqBox("mdhd", hqBytes(0, 0, 0, 0), hqU32(0), hqU32(0), hqU32(mdhdTs), hqU32(mdhdDur), hqU16(0x55c4), hqU16(0));
      var hdlr = hqBox("hdlr", hqBytes(0, 0, 0, 0), hqU32(0), hqStr(handler), hqU32(0), hqU32(0), hqU32(0), hqStr(name), hqBytes(0));
      return hqBox("mdia", mdhd, hdlr, minf);
    }
    var dinf = hqBox("dinf", hqBox("dref", hqBytes(0, 0, 0, 0), hqU32(1), hqBox("url ", hqBytes(0, 0, 0, 1))));
    function stbl(stsd, chunks, delta, syncKeys) {
      var stts = hqBox("stts", hqBytes(0, 0, 0, 0), hqU32(1), hqU32(chunks.length), hqU32(delta));
      var stsc = hqBox("stsc", hqBytes(0, 0, 0, 0), hqU32(1), hqU32(1), hqU32(1), hqU32(1));
      var szParts = [hqBytes(0, 0, 0, 0), hqU32(0), hqU32(chunks.length)];
      chunks.forEach(function (c) { szParts.push(hqU32(c.data.length)); });
      var stsz = hqBox.apply(null, ["stsz"].concat(szParts));
      var keys = [];
      if (syncKeys) chunks.forEach(function (c, i) { if (c.key) keys.push(i + 1); });
      var stss = null;
      if (syncKeys) {
        var kp = [hqBytes(0, 0, 0, 0), hqU32(keys.length)];
        keys.forEach(function (k) { kp.push(hqU32(k)); });
        stss = hqBox.apply(null, ["stss"].concat(kp));
      }
      return { stts: stts, stsc: stsc, stsz: stsz, stss: stss, stsd: stsd };
    }
    var avc1 = hqBox("avc1", hqBytes(0, 0, 0, 0, 0, 0), hqU16(1), hqU16(0), hqU16(0), hqU32(0), hqU32(0), hqU32(0),
      hqU16(width), hqU16(height), hqU32(0x00480000), hqU32(0x00480000), hqU32(0), hqU16(1), hqBytes(0), new Uint8Array(31), hqU16(0x0018), hqU16(0xffff),
      hqBox("avcC", v.desc));
    var vstsd = hqBox("stsd", hqBytes(0, 0, 0, 0), hqU32(1), avc1);
    var vs = stbl(vstsd, v.chunks, vDelta, true);
    var vstbl = hqBox("stbl", vs.stsd, vs.stts, vs.stss, vs.stsc, vs.stsz, hqBox("stco", hqBytes(0, 0, 0, 0), hqU32(1), hqU32(0)));
    var vminf = hqBox("minf", hqBox("vmhd", hqBytes(0, 0, 0, 1), hqU16(0), hqU16(0), hqU16(0), hqU16(0)), dinf, vstbl);
    var vtrak = hqBox("trak", tkhd(1, movieDurMs, width, height, 0), mdia("vide", "VideoHandler", VTS, vDur, vminf));
    var atrak = null, as = null;
    if (a) {
      var oh = a.desc; // OpusHead
      var channels = oh ? oh[9] : a.channels;
      var preSkip = oh ? (oh[10] | (oh[11] << 8)) : 312;
      var inRate = oh ? (oh[12] | (oh[13] << 8) | (oh[14] << 16) | (oh[15] << 24)) >>> 0 : 48000;
      var gain = oh ? ((oh[16] | (oh[17] << 8)) << 16 >> 16) : 0;
      var dops = hqBox("dOps", hqBytes(0, channels), hqU16(preSkip), hqU32(inRate), hqU16(gain & 0xffff), hqBytes(0));
      var opus = hqBox("Opus", hqBytes(0, 0, 0, 0, 0, 0), hqU16(1), hqU32(0), hqU32(0), hqU16(channels), hqU16(16), hqU16(0), hqU16(0), hqU32(ATS * 65536), dops);
      var astsd = hqBox("stsd", hqBytes(0, 0, 0, 0), hqU32(1), opus);
      as = stbl(astsd, a.chunks, aSamplesPerPacket, false);
      var astbl = hqBox("stbl", as.stsd, as.stts, as.stsc, as.stsz, hqBox("stco", hqBytes(0, 0, 0, 0), hqU32(1), hqU32(0)));
      var aminf = hqBox("minf", hqBox("smhd", hqBytes(0, 0, 0, 0), hqU16(0), hqU16(0)), dinf, astbl);
      var movieADur = Math.round(aDur / ATS * 1000);
      atrak = hqBox("trak", tkhd(2, movieADur, 0, 0, 0x0100), mdia("soun", "SoundHandler", ATS, aDur, aminf));
    }
    var moov = atrak ? hqBox("moov", mvhd, vtrak, atrak) : hqBox("moov", mvhd, vtrak);
    var mdatLen = 8;
    v.chunks.forEach(function (c) { mdatLen += c.data.length; });
    if (a) a.chunks.forEach(function (c) { mdatLen += c.data.length; });
    // patch chunk offsets (single chunk each -> one offset per sample)
    var mdatStart = ftyp.length + moov.length;
    function patchOffsets(stblBox, chunks, startOffset) {
      // find stco inside stbl and write offsets
      var p = 8;
      while (p + 8 <= stblBox.length) {
        var size = (stblBox[p] << 24 | stblBox[p + 1] << 16 | stblBox[p + 2] << 8 | stblBox[p + 3]) >>> 0;
        var type = String.fromCharCode(stblBox[p + 4], stblBox[p + 5], stblBox[p + 6], stblBox[p + 7]);
        if (type === "stco") {
          var n = chunks.length;
          var cnt = p + 12;
          stblBox[cnt] = (n >>> 24) & 255; stblBox[cnt + 1] = (n >>> 16) & 255; stblBox[cnt + 2] = (n >>> 8) & 255; stblBox[cnt + 3] = n & 255;
          var off = startOffset;
          for (var i = 0; i < n; i++) {
            var q = cnt + 4 + i * 4;
            stblBox[q] = (off >>> 24) & 255; stblBox[q + 1] = (off >>> 16) & 255; stblBox[q + 2] = (off >>> 8) & 255; stblBox[q + 3] = off & 255;
            off += chunks[i].data.length;
          }
          return off;
        }
        p += size;
      }
      return startOffset;
    }
    // locate stbl boxes: rebuild stco with correct sizes first (placeholder had 1 entry)
    function rebuildStbl(vsx, chunks, stsdBox, withSync) {
      var co = [hqBytes(0, 0, 0, 0), hqU32(chunks.length)];
      chunks.forEach(function () { co.push(hqU32(0)); });
      var stco = hqBox.apply(null, ["stco"].concat(co));
      return withSync ? hqBox("stbl", stsdBox, vsx.stts, vsx.stss, vsx.stsc, vsx.stsz, stco) : hqBox("stbl", stsdBox, vsx.stts, vsx.stsc, vsx.stsz, stco);
    }
    var vstbl2 = rebuildStbl(vs, v.chunks, vstsd, true);
    var vminf2 = hqBox("minf", hqBox("vmhd", hqBytes(0, 0, 0, 1), hqU16(0), hqU16(0), hqU16(0), hqU16(0)), dinf, vstbl2);
    var vtrak2 = hqBox("trak", tkhd(1, movieDurMs, width, height, 0), mdia("vide", "VideoHandler", VTS, vDur, vminf2));
    var atrak2 = null, astbl2 = null;
    if (a) {
      astbl2 = rebuildStbl(as, a.chunks, astsd, false);
      var aminf2 = hqBox("minf", hqBox("smhd", hqBytes(0, 0, 0, 0), hqU16(0), hqU16(0)), dinf, astbl2);
      atrak2 = hqBox("trak", tkhd(2, Math.round(aDur / ATS * 1000), 0, 0, 0x0100), mdia("soun", "SoundHandler", ATS, aDur, aminf2));
    }
    var moov2 = atrak2 ? hqBox("moov", mvhd, vtrak2, atrak2) : hqBox("moov", mvhd, vtrak2);
    mdatStart = ftyp.length + moov2.length;
    var dataStart = mdatStart + 8;
    // find stbl inside moov2 and patch
    function findAndPatch(container, chunks, start) {
      // walk recursively for stbl
      function walk(buf, s, e) {
        var p = s;
        while (p + 8 <= e) {
          var size = (buf[p] << 24 | buf[p + 1] << 16 | buf[p + 2] << 8 | buf[p + 3]) >>> 0;
          var type = String.fromCharCode(buf[p + 4], buf[p + 5], buf[p + 6], buf[p + 7]);
          if (type === "stbl") return { start: p, end: p + size };
          if (type === "moov" || type === "trak" || type === "mdia" || type === "minf") {
            var r = walk(buf, p + 8, p + size);
            if (r) return r;
          }
          if (!size) break;
          p += size;
        }
        return null;
      }
      return walk;
    }
    // Simpler: patch by scanning for 'stco' occurrences in order.
    var stcoPositions = [];
    for (var sp = 0; sp + 4 <= moov2.length; sp++) {
      if (moov2[sp] === 0x73 && moov2[sp + 1] === 0x74 && moov2[sp + 2] === 0x63 && moov2[sp + 3] === 0x6f) stcoPositions.push(sp - 4);
    }
    var cursor = dataStart;
    function writeOffsets(pos, chunks) {
      var cnt = pos + 12;
      var off = cursor;
      for (var i = 0; i < chunks.length; i++) {
        var q = cnt + 4 + i * 4;
        moov2[q] = (off >>> 24) & 255; moov2[q + 1] = (off >>> 16) & 255; moov2[q + 2] = (off >>> 8) & 255; moov2[q + 3] = off & 255;
        off += chunks[i].data.length;
      }
      cursor = off;
    }
    writeOffsets(stcoPositions[0], v.chunks);
    if (a && stcoPositions[1] !== undefined) writeOffsets(stcoPositions[1], a.chunks);
    var mdat = new Uint8Array(mdatLen);
    mdat[0] = (mdatLen >>> 24) & 255; mdat[1] = (mdatLen >>> 16) & 255; mdat[2] = (mdatLen >>> 8) & 255; mdat[3] = mdatLen & 255;
    mdat[4] = 0x6d; mdat[5] = 0x64; mdat[6] = 0x61; mdat[7] = 0x74;
    var mo = 8;
    v.chunks.forEach(function (c) { mdat.set(c.data, mo); mo += c.data.length; });
    if (a) a.chunks.forEach(function (c) { mdat.set(c.data, mo); mo += c.data.length; });
    return new Blob([ftyp, moov2, mdat], { type: "video/mp4" });
  }

  function hqEncodeAudioBuffer(audioBuffer, bitrate) {
    return new Promise(function (resolve, reject) {
      if (!audioBuffer || typeof AudioEncoder !== "function") return resolve(null);
      var chunks = [], desc = null, failed = false;
      var enc;
      try {
        enc = new AudioEncoder({
          output: function (chunk, meta) {
            if (meta && meta.decoderConfig && meta.decoderConfig.description && !desc) desc = new Uint8Array(meta.decoderConfig.description.slice ? meta.decoderConfig.description.slice(0) : meta.decoderConfig.description);
            var d = new Uint8Array(chunk.byteLength);
            chunk.copyTo(d);
            chunks.push({ data: d });
          },
          error: function (e) { failed = true; reject(e); }
        });
        enc.configure({ codec: "opus", sampleRate: audioBuffer.sampleRate, numberOfChannels: 2, bitrate: bitrate || 192000 });
      } catch (e) { return resolve(null); }
      try {
        var n = audioBuffer.length;
        var L = audioBuffer.getChannelData(0);
        var R = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : L;
        var step = audioBuffer.sampleRate; // 1 s blocks
        for (var s = 0; s < n; s += step) {
          var len = Math.min(step, n - s);
          var inter = new Float32Array(len * 2);
          for (var i = 0; i < len; i++) { inter[i * 2] = L[s + i]; inter[i * 2 + 1] = R[s + i]; }
          var ad = new AudioData({ format: "f32", sampleRate: audioBuffer.sampleRate, numberOfFrames: len, numberOfChannels: 2, timestamp: Math.round(s / audioBuffer.sampleRate * 1e6), data: inter });
          enc.encode(ad);
          ad.close();
        }
        enc.flush().then(function () {
          if (failed) return;
          resolve({ chunks: chunks, desc: desc, sampleRate: audioBuffer.sampleRate, channels: 2 });
        }, function () { resolve(null); });
      } catch (e) { resolve(null); }
    });
  }

  /**
   * opts: { canvas, width, height, fps, frames, bitrate, draw(i, tSec), audioBuffer (optional), onProgress }
   * Resolves Blob (video/mp4) or null if offline encoding is unavailable / failed.
   */
  function hqEncodeCanvasVideo(opts) {
    if (!hqOfflineSupported()) return Promise.resolve(null);
    return new Promise(function (resolve) {
      var codecList = ["avc1.640028", "avc1.4d0028", "avc1.420028"];
      var chunks = [], desc = null, encErr = null;
      var enc;
      try {
        enc = new VideoEncoder({
          output: function (chunk, meta) {
            if (meta && meta.decoderConfig && meta.decoderConfig.description && !desc) {
              var dd = meta.decoderConfig.description;
              desc = new Uint8Array(dd.slice ? dd.slice(0) : dd);
            }
            var d = new Uint8Array(chunk.byteLength);
            chunk.copyTo(d);
            chunks.push({ data: d, key: chunk.type === "key", ts: chunk.timestamp });
          },
          error: function (e) { encErr = e; }
        });
      } catch (e) { return resolve(null); }
      var ci = 0;
      function tryConfigure() {
        if (ci >= codecList.length) return Promise.resolve(false);
        var cfg = { codec: codecList[ci++], width: opts.width, height: opts.height, bitrate: opts.bitrate, framerate: opts.fps, avc: { format: "avc" } };
        return VideoEncoder.isConfigSupported(cfg).then(function (s) {
          if (!s || !s.supported) return tryConfigure();
          enc.configure(cfg);
          return true;
        }, function () { return tryConfigure(); });
      }
      tryConfigure().then(function (ok) {
        if (!ok) return resolve(null);
        var i = 0;
        function step() {
          try {
            var budget = performance.now() + 60;
            while (i < opts.frames && performance.now() < budget && enc.encodeQueueSize < 6 && !encErr) {
              var t = i / opts.fps;
              opts.draw(i, t);
              var vf = new VideoFrame(opts.canvas, { timestamp: Math.round(i * 1e6 / opts.fps), duration: Math.round(1e6 / opts.fps) });
              enc.encode(vf, { keyFrame: i % (opts.fps * 2) === 0 });
              vf.close();
              i++;
            }
            if (typeof opts.onProgress === "function") opts.onProgress(i / opts.frames);
            if (encErr) return resolve(null);
            if (i < opts.frames) return setTimeout(step, 0);
            enc.flush().then(function () {
              if (encErr || !desc || !chunks.length) return resolve(null);
              // Ensure decode order; chunks arrive in decode order already.
              var audioP = opts.audioBuffer ? hqEncodeAudioBuffer(opts.audioBuffer, 192000).catch(function () { return null; }) : Promise.resolve(null);
              audioP.then(function (aud) {
                try {
                  resolve(hqMuxMp4({ chunks: chunks, desc: desc, fps: opts.fps }, aud && aud.chunks.length ? aud : null, opts.width, opts.height));
                } catch (e) { resolve(null); }
              });
            }, function () { resolve(null); });
          } catch (e) { resolve(null); }
        }
        step();
      }, function () { resolve(null); });
    });
  }

  function hqRenderMusicOffline(trackId, durationSec) {
    if (!trackId || trackId === "none" || typeof OfflineAudioContext !== "function") return Promise.resolve(null);
    try {
      var sr = 48000;
      var oc = new OfflineAudioContext(2, Math.ceil(sr * durationSec), sr);
      scheduleMusic(oc, oc.destination, trackId, durationSec);
      return oc.startRendering().then(function (buf) { return buf; }, function () { return null; });
    } catch (_) { return Promise.resolve(null); }
  }

  /* ---------- HD / 4K 3D Video with Audio Download ---------- */
  var lastVidUrl = null;
  var recording = false;
  function downloadVideo() {
    if (recording || gifBusy) return;
    if (typeof MediaRecorder === "undefined") {
      $("download-note").textContent = tr("vidNoSupport");
      return;
    }
    recording = true;
    var btn = $("download-video-btn");
    setExportBusy(true);
    var dims = currentDims();
    var durSec = exportDuration();
    var note = $("download-note");
    note.textContent = tr("vidBusy") + " " + durSec + " " + tr("sec") + " · " + dims.w + "×" + dims.h + " · 0%";

    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.all([ready, ensurePhotoLoaded()]).then(function (res) {
      var photoImg = res[1];
      var canvas = document.createElement("canvas");
      canvas.width = dims.w; canvas.height = dims.h;
      canvas.style.cssText = "position:fixed;left:-99999px;top:-99999px;width:2px;height:2px;opacity:0.01;pointer-events:none;";
      document.body.appendChild(canvas);
      var ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
      renderFrame(ctx, dims.w, dims.h, 0, photoImg, dims.wide, false);
      if (window.WishoraDrawWatermark) window.WishoraDrawWatermark(ctx, dims.w, dims.h);

      var fps = state.quality === "4k" ? (durSec >= 30 ? 24 : 30) : 30;
      // HQ: prefer offline WebCodecs encoding (exact constant fps, every frame rendered) when supported.
      if (hqOfflineSupported() && state.videoFormat !== "webm" && !(window.WishoraVoice && window.WishoraVoice.has && window.WishoraVoice.has())) {
        var hqBitrate = state.quality === "4k" ? (durSec >= 30 ? 16000000 : 20000000) : (durSec >= 30 ? 8000000 : 12000000);
        return hqRenderMusicOffline(state.track, durSec + 0.1).then(function (abuf) {
          return hqEncodeCanvasVideo({
            canvas: canvas, width: dims.w, height: dims.h, fps: fps, frames: Math.round(durSec * fps), bitrate: hqBitrate,
            audioBuffer: abuf,
            draw: function (i, t) {
              renderFrame(ctx, dims.w, dims.h, Math.min(t, durSec), photoImg, dims.wide, false);
              if (window.WishoraDrawWatermark) window.WishoraDrawWatermark(ctx, dims.w, dims.h);
            },
            onProgress: function (fr) {
              note.textContent = tr("vidBusy") + " " + durSec + " " + tr("sec") + " · " + dims.w + "×" + dims.h + " · " + Math.round(fr * 100) + "%";
            }
          });
        }).then(function (hqBlob) {
          if (!hqBlob) return false;
          if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
          recording = false;
          setExportBusy(false);
          if (lastVidUrl) URL.revokeObjectURL(lastVidUrl);
          var url = URL.createObjectURL(hqBlob);
          lastVidUrl = url;
          var name = "wishora-3d-" + currentOcc().id + "-" + durSec + "s-" + state.quality + "-" + dims.w + "x" + dims.h + ".mp4";
          var a = document.createElement("a");
          a.href = url; a.download = name; a.rel = "noopener";
          document.body.appendChild(a); a.click(); a.remove();
          var vid = $("download-video");
          if (vid) { vid.src = url; vid.hidden = false; }
          var vlink = $("download-video-link");
          if (vlink) { vlink.href = url; vlink.download = name; vlink.hidden = false; vlink.textContent = "⬇ " + fill("vidAgain", { f: "MP4" }) + ": " + name; }
          note.textContent = tr("vidReady") + " · " + durSec + " " + tr("sec") + " (MP4): " + name + " (" + dims.w + "×" + dims.h + ", " + Math.round(hqBlob.size / 1024) + " KB). " + tr("vidReadyHint");
          window.__wishoraLastVideo = { name: name, w: dims.w, h: dims.h, bytes: hqBlob.size, mime: "video/mp4", seconds: durSec, offline: true };
          lastVidBlob = hqBlob; lastVidName = name; lastKind = "video";
          return true;
        }, function () { return false; }).then(function (done) {
          if (done) return;
          startRealtimeRecording();
        });
      }
      startRealtimeRecording();
      return;
      function startRealtimeRecording() {
      var stream = canvas.captureStream(0);
      var vTrack = stream.getVideoTracks()[0];
      var audioCtx = null;

      if (state.track !== "none") {
        try {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (AC) {
            audioCtx = new AC();
            if (audioCtx.state === "suspended") audioCtx.resume();
            var dest = audioCtx.createMediaStreamDestination();
            scheduleMusic(audioCtx, dest, state.track, durSec + 0.3);
            dest.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
          }
        } catch (_) {}
      }

      var mp4Mimes = [
        "video/mp4;codecs=avc1.640028,mp4a.40.2",
        "video/mp4;codecs=avc1.4d0028,mp4a.40.2",
        "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
        "video/mp4;codecs=avc1.4d0028,opus",
        "video/mp4;codecs=avc1.42E01E,opus",
        "video/mp4;codecs=avc1,opus",
        "video/mp4;codecs=avc1",
        "video/mp4"
      ];
      var webmMimes = [
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=h264,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm"
      ];
      function firstSupported(list) {
        if (typeof MediaRecorder.isTypeSupported !== "function") return "";
        for (var k = 0; k < list.length; k++) { try { if (MediaRecorder.isTypeSupported(list[k])) return list[k]; } catch (_) {} }
        return "";
      }
      var mp4Ok = firstSupported(mp4Mimes);
      var webmOk = firstSupported(webmMimes);
      var want = state.videoFormat === "auto" ? (mp4Ok ? "mp4" : "webm") : state.videoFormat;
      var mime = want === "mp4" ? (mp4Ok || webmOk) : (webmOk || mp4Ok);
      if (!mime && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported("video/mp4")) mime = "video/mp4";
      var recOpts = {
        // HQ: high bitrate so sparkles, fireworks and 3D motion stay clean (no macroblocking / blur).
        videoBitsPerSecond: state.quality === "4k" ? (durSec >= 30 ? 16000000 : 20000000) : (durSec >= 30 ? 8000000 : 12000000),
        audioBitsPerSecond: 192000
      };
      if (mime) recOpts.mimeType = mime;

      var recorder = new MediaRecorder(stream, recOpts);
      var chunks = [];
      recorder.ondataavailable = function (e) { if (e.data && e.data.size > 0) chunks.push(e.data); };

      function cleanup() {
        if (audioCtx) { try { audioCtx.close(); } catch (_) {} audioCtx = null; }
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        recording = false;
        setExportBusy(false);
      }

      recorder.onstop = function () {
        cleanup();
        var blobType = (recorder.mimeType || mime || "video/webm");
        var ext = blobType.indexOf("mp4") >= 0 ? "mp4" : "webm";
        var blob = new Blob(chunks, { type: blobType });
        if (lastVidUrl) URL.revokeObjectURL(lastVidUrl);
        var url = URL.createObjectURL(blob);
        lastVidUrl = url;
        var name = "wishora-3d-" + currentOcc().id + "-" + durSec + "s-" + state.quality + "-" + dims.w + "x" + dims.h + "." + ext;
        var a = document.createElement("a");
        a.href = url; a.download = name; a.rel = "noopener";
        document.body.appendChild(a); a.click(); a.remove();

        var vid = $("download-video");
        vid.src = url; vid.hidden = false;
        var vlink = $("download-video-link");
        vlink.href = url; vlink.download = name; vlink.hidden = false;
        vlink.textContent = "⬇ " + fill("vidAgain", { f: ext === "mp4" ? "MP4" : "WebM" }) + ": " + name;
        var fmtLabel = ext === "mp4" ? "MP4" : "WebM";
        note.textContent = tr("vidReady") + " · " + durSec + " " + tr("sec") + " (" + fmtLabel + "): " + name + " (" + dims.w + "×" + dims.h + ", " + Math.round(blob.size / 1024) + " KB). " + tr("vidReadyHint");
        window.__wishoraLastVideo = { name: name, w: dims.w, h: dims.h, bytes: blob.size, mime: blobType, seconds: durSec };
        lastVidBlob = blob; lastVidName = name; lastKind = "video";
      };

      recorder.start(250);
      var t0 = performance.now();
      var frameMs = Math.round(1000 / fps);
      var timer = setInterval(function () {
        var elapsed = (performance.now() - t0) / 1000;
        var tClamped = Math.min(elapsed, durSec);
        var pct = Math.min(100, Math.round((tClamped / durSec) * 100));
        note.textContent = tr("vidBusy") + " " + durSec + " " + tr("sec") + " · " + dims.w + "×" + dims.h + " · " + pct + "%";
        renderFrame(ctx, dims.w, dims.h, tClamped, photoImg, dims.wide, false);
        if (window.WishoraDrawWatermark) window.WishoraDrawWatermark(ctx, dims.w, dims.h);
        if (vTrack && typeof vTrack.requestFrame === "function") vTrack.requestFrame();
        if (elapsed >= durSec) {
          clearInterval(timer);
          setTimeout(function () { if (recorder.state !== "inactive") recorder.stop(); }, 150);
        }
      }, frameMs);
      }
    }).catch(function () {
      note.textContent = tr("vidFail");
      recording = false;
      setExportBusy(false);
    });
  }

  /* ---------- Real AI Message Generator (Cloudflare Workers AI) ---------- */
  function renderAiChoices(messages, activeIdx) {
    var box = $("ai-results");
    if (!box) return;
    box.innerHTML = "";
    if (!messages || !messages.length) return;
    messages.forEach(function (m, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ai-choice";
      b.setAttribute("aria-pressed", idx === activeIdx ? "true" : "false");
      var sm = document.createElement("small");
      sm.textContent = tr("aiChoiceLabel") + " " + (idx + 1);
      b.appendChild(sm);
      b.appendChild(document.createTextNode(m));
      b.addEventListener("click", function () {
        state.messages[msgKey()] = m;
        $("message").value = m;
        renderAiChoices(messages, idx);
        stageStart = performance.now();
      });
      box.appendChild(b);
    });
  }

  function generateAiMessage() {
    var btn = $("ai-btn");
    var status = $("ai-status");
    btn.disabled = true;
    status.textContent = tr("aiWriterLoading");
    var payload = {
      action: "greeting",
      lang: state.aiLang || state.lang,
      section: state.section,
      occasion: currentOcc().label,
      occasionId: currentOcc().id,
      to: state.to,
      from: state.from,
      when: state.when,
      place: state.place,
      tone: state.aiTone,
      hint: ($("ai-hint") ? $("ai-hint").value : ""),
      count: 3
    };
    fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (data) {
      var list = (data && Array.isArray(data.messages) && data.messages.length)
        ? data.messages
        : (data && data.message ? [data.message] : []);
      if (list.length) {
        state.messages[msgKey()] = list[0];
        $("message").value = list[0];
        renderAiChoices(list, 0);
        status.textContent = tr("aiWriterDone");
        stageStart = performance.now();
        window.__wishoraLastAi = data;
      } else {
        throw new Error("Empty AI response");
      }
    }).catch(function () {
      status.textContent = tr("aiWriterErr");
    }).finally(function () {
      btn.disabled = false;
    });
  }

  function safeCssColor(v, fb) { return (typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v.trim())) ? v.trim() : fb; }
  function renderAiDesignCard(sug) {
    var card = $("ai-design-card");
    if (!card) return;
    if (!sug) { card.hidden = true; card.innerHTML = ""; return; }
    card.hidden = false;
    var tplObj = TEMPLATES.filter(function (x) { return x.id === sug.template; })[0] || TEMPLATES[0];
    var revObj = REVEALS.filter(function (x) { return x.id === sug.reveal; })[0] || REVEALS[0];
    var fxObj = LETTER_FX.filter(function (x) { return x.id === sug.letterFx; })[0] || LETTER_FX[0];
    var camObj = CAMERA_FX.filter(function (x) { return x.id === sug.cameraFx; })[0] || CAMERA_FX[0];
    var trkObj = TRACKS.filter(function (x) { return x.id === sug.track; })[0] || TRACKS[0];
    var cols = sug.colors || {};
    card.innerHTML =
      (sug.reason ? '<div class="ai-design-reason">✨ ' + sug.reason.replace(/</g, "&lt;") + "</div>" : "") +
      '<div class="ai-design-pills">' +
        '<span class="ai-design-pill">' + tr("aiDesignTpl") + ": " + trLbl("templates", tplObj.id, tplObj.name) + "</span>" +
        '<span class="ai-design-pill">' + tr("aiDesignReveal") + ": " + trLbl("reveals", revObj.id, revObj.label) + "</span>" +
        '<span class="ai-design-pill">' + tr("aiDesignFx") + ": " + trLbl("letterFx", fxObj.id, fxObj.label) + "</span>" +
        '<span class="ai-design-pill">' + tr("aiDesignCam") + ": " + trLbl("cameraFx", camObj.id, camObj.label) + "</span>" +
        '<span class="ai-design-pill">' + tr("aiDesignMusic") + ": " + trLbl("tracks", trkObj.id, trkObj.label) + "</span>" +
        '<span class="ai-design-pill">' + tr("aiDesignColors") +
          '<i class="ai-color-dot" style="background:' + safeCssColor(cols.title, "#fae19c") + '"></i>' +
          '<i class="ai-color-dot" style="background:' + safeCssColor(cols.names, "#ffffff") + '"></i>' +
          '<i class="ai-color-dot" style="background:' + safeCssColor(cols.message, "#fff1c9") + '"></i>' +
        "</span>" +
      "</div>";
  }

  function generateAiDesign() {
    var btn = $("ai-design-btn");
    var status = $("ai-design-status");
    if (!btn || !status) return;
    btn.disabled = true;
    status.textContent = tr("aiDesignLoading");
    var payload = {
      action: "design",
      lang: state.lang,
      section: state.section,
      occasion: currentOcc().label,
      occasionId: currentOcc().id,
      to: state.to,
      hint: ($("ai-design-hint") ? $("ai-design-hint").value : ""),
      templates: TEMPLATES.map(function (x) { return x.id; }),
      reveals: REVEALS.map(function (x) { return x.id; }),
      letterFx: LETTER_FX.map(function (x) { return x.id; }),
      cameraFx: CAMERA_FX.map(function (x) { return x.id; }),
      tracks: TRACKS.map(function (x) { return x.id; }),
      colors: TEXT_COLORS.filter(function (x) { return !!x.id; }).map(function (x) { return x.id; })
    };
    fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (data) {
      var sug = data && data.suggestion;
      if (!sug || !sug.template) throw new Error("Invalid design suggestion");
      state.prevDesign = {
        template: state.template,
        reveal: state.reveal,
        letterFx: state.letterFx,
        cameraFx: state.cameraFx,
        track: state.track,
        text: JSON.parse(JSON.stringify(state.text))
      };
      state.template = sug.template;
      state.reveal = sug.reveal || state.reveal;
      state.letterFx = sug.letterFx || state.letterFx;
      state.cameraFx = sug.cameraFx || state.cameraFx;
      state.track = sug.track || state.track;
      if (sug.colors) {
        state.text.title = sug.colors.title || "";
        state.text.names = sug.colors.names || "";
        state.text.message = sug.colors.message || "";
      }
      stageStart = performance.now();
      renderAiDesignCard(sug);
      if ($("ai-design-undo")) $("ai-design-undo").hidden = false;
      status.textContent = tr("aiDesignDone");
      window.__wishoraLastDesign = data;
      update();
    }).catch(function () {
      status.textContent = tr("aiDesignErr");
    }).finally(function () {
      btn.disabled = false;
    });
  }

  function undoAiDesign() {
    if (!state.prevDesign) return;
    var p = state.prevDesign;
    state.template = p.template;
    state.reveal = p.reveal;
    state.letterFx = p.letterFx;
    state.cameraFx = p.cameraFx;
    state.track = p.track;
    state.text = p.text;
    state.prevDesign = null;
    if ($("ai-design-undo")) $("ai-design-undo").hidden = true;
    renderAiDesignCard(null);
    stageStart = performance.now();
    update();
  }

  /* ---------- Auto background removal on upload ---------- */
  function syncBgToggle() {
    var box = $("bg-remove-box");
    if (!box) return;
    var has = state.upload !== null && state.uploadOriginal !== null;
    var auto = $("bg-seg-auto"), orig = $("bg-seg-orig");
    var showCutout = has && state.bgRemoved;
    if (auto) { auto.classList.toggle("active", has ? showCutout || (state.bgPref === "auto" && state.bgAutoState === "working") : true); auto.setAttribute("aria-pressed", auto.classList.contains("active") ? "true" : "false"); }
    if (orig) { orig.classList.toggle("active", has && !(showCutout || (state.bgPref === "auto" && state.bgAutoState === "working"))); orig.setAttribute("aria-pressed", orig.classList.contains("active") ? "true" : "false"); }
    var st = $("bg-auto-status");
    if (st) {
      var txt = "", cls = "";
      if (has && state.bgAutoState === "working") { txt = tr("bgAutoWorking"); cls = "working"; }
      else if (has && state.bgRemoved) { txt = tr("bgAutoDone"); cls = "done"; }
      else if (has && state.bgAutoState === "failed" && state.bgPref === "auto") { txt = tr("bgAutoKept"); cls = "kept"; }
      st.textContent = txt;
      st.hidden = !txt;
      st.className = "bg-auto-status" + (cls ? " " + cls : "");
    }
    var extra = box.querySelector(".bg-auto-extra"), slider = box.querySelector(".bg-mini-slider");
    if (extra) extra.hidden = !has;
    if (slider) slider.hidden = !has || !state.bgRemoved;
    var halo = box.querySelector(".bg-mini-switch");
    if (halo) halo.hidden = !state.bgRemoved;
  }

  function autoRemoveBg(mode) {
    if (!state.uploadOriginal) return;
    var src = state.uploadOriginal;
    var job = ++state.bgJob;
    if (!window.WishoraBgRemover) { state.bgAutoState = "failed"; update(); return; }
    state.bgAutoState = "working";
    update();
    var timeout = new Promise(function (_, rej) { setTimeout(function () { rej(new Error("timeout")); }, 60000); });
    Promise.race([window.WishoraBgRemover.removeBackground(src, { mode: mode || "ai", sensitivity: state.bgSensitivity }), timeout]).then(function (res) {
      if (job !== state.bgJob || state.uploadOriginal !== src) return;
      if (!res || !res.dataUrl) throw new Error("no result");
      state.uploadCutout = res.dataUrl;
      state.bgMethod = res.method || mode || "ai";
      state.bgAutoState = "done";
      window.__wishoraLastBg = res;
      if (state.bgPref === "auto") { state.upload = res.dataUrl; state.bgRemoved = true; }
      ensurePhotoLoaded().then(function () { update(); });
    }).catch(function () {
      if (job !== state.bgJob || state.uploadOriginal !== src) return;
      /* Graceful fallback: keep the original photo, no alert */
      state.bgAutoState = "failed";
      state.uploadCutout = null;
      state.upload = state.uploadOriginal;
      state.bgRemoved = false;
      ensurePhotoLoaded().then(function () { update(); });
    });
  }

  function runBgRemove(mode) {
    if (!state.uploadOriginal || !window.WishoraBgRemover) return;
    var status = $("bg-status");
    var aiBtn = $("bg-remove-ai-btn");
    var colBtn = $("bg-remove-color-btn");
    if (aiBtn) aiBtn.disabled = true;
    if (colBtn) colBtn.disabled = true;
    if (status) status.textContent = mode === "color" ? tr("bgWorkingColor") : tr("bgWorkingAi");
    window.WishoraBgRemover.removeBackground(state.uploadOriginal, {
      mode: mode,
      sensitivity: state.bgSensitivity
    }).then(function (res) {
      state.upload = res.dataUrl;
      state.bgRemoved = true;
      state.bgMethod = res.method || mode;
      window.__wishoraLastBg = res;
      if (status) {
        if (res.method === "ai-mediapipe") status.textContent = tr("bgDoneAi");
        else if (res.fallback) status.textContent = tr("bgDoneFallback");
        else status.textContent = tr("bgDoneColor");
      }
      if ($("bg-restore-btn")) $("bg-restore-btn").hidden = false;
      ensurePhotoLoaded().then(function () { update(); });
    }).catch(function () {
      if (status) status.textContent = tr("bgErr");
    }).finally(function () {
      if (aiBtn) aiBtn.disabled = false;
      if (colBtn) colBtn.disabled = false;
    });
  }

  function restoreOriginalPhoto() {
    if (!state.uploadOriginal) return;
    state.upload = state.uploadOriginal;
    state.bgRemoved = false;
    state.bgMethod = "";
    if ($("bg-restore-btn")) $("bg-restore-btn").hidden = true;
    if ($("bg-status")) $("bg-status").textContent = tr("bgRestored");
    ensurePhotoLoaded().then(function () { update(); });
  }

  function setLanguage(lang) {
    var prevLang = state.lang;
    var prevDef = window.WishoraI18n ? window.WishoraI18n.defaultsFor(prevLang, state.section, state.occ && state.occ[state.section]) : DEFAULTS[state.section];
    state.lang = lang;
    state.aiLang = lang;
    try { localStorage.setItem("wishora_lang", lang); } catch (_) {}
    var nextDef = currentDefaults(state.section);
    if (!state.to || state.to === prevDef.to) state.to = nextDef.to;
    if (!state.from || state.from === prevDef.from) state.from = nextDef.from;
    if (!state.when || state.when === prevDef.when) state.when = nextDef.when;
    if (!state.place || state.place === prevDef.place) state.place = nextDef.place;
    if (window.WishoraI18n) window.WishoraI18n.applyDom(lang);
    galleryBuilt = false;
    buildGallery();
    stageStart = performance.now();
    update();
  }

  /* ---------- UI Controls ---------- */
  function chipButton(label, active, onClick) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = label;
    b.setAttribute("aria-pressed", active ? "true" : "false");
    b.addEventListener("click", onClick);
    return b;
  }

  function buildControls() {
    var secBox = $("sections");
    secBox.innerHTML = "";
    SECTIONS.forEach(function (s) {
      var si = window.WishoraI18n ? window.WishoraI18n.sectionInfo(state.lang, s.id, s) : s;
      secBox.appendChild(chipButton(si.label, state.section === s.id, function () { pickSection(s.id); }));
    });
    var hint = SECTIONS.filter(function (s) { return s.id === state.section; })[0];
    var hintInfo = hint && window.WishoraI18n ? window.WishoraI18n.sectionInfo(state.lang, hint.id, hint) : hint;
    $("section-hint").textContent = hintInfo ? hintInfo.hint : "";

    var list = OCCASIONS[state.section];
    var sel = $("occasion");
    sel.innerHTML = "";
    list.forEach(function (o) {
      var oi = window.WishoraI18n ? window.WishoraI18n.occasionInfo(state.lang, o) : o;
      var op = document.createElement("option");
      op.value = o.id; op.textContent = oi.label;
      sel.appendChild(op);
    });
    sel.value = currentOcc().id;
    $("occasion-wrap").hidden = list.length < 2;

    var isInvite = state.section === "invite";
    $("to-label").textContent = isInvite ? tr("lblToInvite") : tr("lblToWish");
    if (typeof syncSimpleCalmLabels === "function") syncSimpleCalmLabels();
    $("from-label").textContent = isInvite ? tr("lblFromInvite") : tr("lblFromWish");
    $("to").value = state.to;
    $("from").value = state.from;
    $("invite-extra").hidden = !isInvite;
    $("when").value = state.when;
    $("place").value = state.place;
    $("message").value = currentMessage();

    var aiLangs = $("ai-langs");
    if (aiLangs) {
      aiLangs.innerHTML = "";
      [
        { id: "ta", label: "தமிழ்" },
        { id: "en", label: "English" },
        { id: "hi", label: "हिन्दी" },
        { id: "te", label: "తెలుగు" },
        { id: "ml", label: "മലയാളം" },
        { id: "kn", label: "ಕನ್ನಡ" }
      ].forEach(function (lg) {
        aiLangs.appendChild(chipButton(lg.label, state.aiLang === lg.id, function () { state.aiLang = lg.id; update(); }));
      });
    }

    var aiTones = $("ai-tones");
    if (aiTones) {
      aiTones.innerHTML = "";
      AI_TONES.forEach(function (tn) {
        aiTones.appendChild(chipButton(trLbl("aiTones", tn.id, tn.label), state.aiTone === tn.id, function () { state.aiTone = tn.id; update(); }));
      });
    }

    var engBox = $("engines");
    if (engBox) {
      engBox.innerHTML = "";
      ENGINES.forEach(function (en) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "engine-card" + (state.engine === en.id ? " active" : "");
        card.setAttribute("aria-pressed", state.engine === en.id ? "true" : "false");
        card.setAttribute("data-engine-id", en.id);
        var loaded = !!(window.WishoraEngines && window.WishoraEngines[en.id]);
        card.innerHTML = '<div class="engine-card-head"><span class="engine-icon">' + en.icon + '</span><span class="engine-pill">' + en.pill + (loaded ? " ✓" : "") + '</span></div>'
          + '<div class="engine-title">' + trLbl("engines", en.id, en.name) + '</div>'
          + '<div class="engine-desc">' + trLbl("engines", en.id + "-desc", en.desc) + '</div>';
        card.addEventListener("click", function () {
          state.engine = en.id;
          stageStart = performance.now();
          ensureEngineLoaded(en.id).then(function () { update(); });
          update();
        });
        engBox.appendChild(card);
      });
    }

    var ph = $("photos");
    ph.innerHTML = "";
    ph.className = "photo-grid photo-samples";
    PHOTOS.forEach(function (p) {
      if (p.id === "none") return; /* "No Photo" is now the outlined button beside the upload CTA */
      var tile = document.createElement("button");
      tile.type = "button";
      var active = state.upload === null && state.photo === p.id;
      tile.className = "photo-tile photo-chip" + (active ? " active" : "");
      tile.setAttribute("aria-pressed", active ? "true" : "false");
      var fullLbl = trLbl("photos", p.id, p.label);
      tile.setAttribute("aria-label", fullLbl);
      tile.title = fullLbl;
      tile.innerHTML = '<img src="' + samplePhotoSrc(p.id) + '" alt="" loading="lazy"><span>' + tr("photoShort_" + p.id) + '</span>';
      tile.addEventListener("click", function () {
        state.hidePhoto = false; state.photo = p.id; state.upload = null; state.uploadOriginal = null; state.bgRemoved = false; state.bgMethod = ""; state.uploadCutout = null; state.bgAutoState = ""; state.bgJob++;
        ensurePhotoLoaded(); update();
      });
      ph.appendChild(tile);
    });
    if ($("photo-note")) $("photo-note").textContent = state.upload !== null
      ? tr("photoNoteUpload")
      : (state.photo === "none" ? tr("photoNoteNone") : tr("photoNoteSample"));
    if ($("bg-remove-box")) $("bg-remove-box").hidden = false;
    syncBgToggle();
    var hasUp = state.upload !== null;
    if ($("photo-upload-text")) $("photo-upload-text").textContent = $("simple-controls-marker") || document.querySelector(".simple-controls") ? (hasUp ? "🔄 " + tr("btnChangePhoto") : tr("simpleAddPhoto")) : (hasUp ? tr("btnChangePhoto") : tr("btnUploadYourPhoto"));
    var nb = $("photo-none-btn");
    if (nb) {
      var noneActive = !hasUp && state.photo === "none";
      $("photo-none-text").textContent = hasUp ? tr("btnRemovePhoto") : tr("btnNoPhoto");
      nb.classList.toggle("active", noneActive);
      nb.setAttribute("aria-pressed", noneActive ? "true" : "false");
    }
    if ($("bg-restore-btn")) $("bg-restore-btn").hidden = !state.bgRemoved;

    var tb = $("templates");
    var csBox = $("card-styles");
    if (!csBox && tb && tb.parentNode) {
      var csLbl = document.createElement("div");
      csLbl.className = "lbl";
      csLbl.id = "card-style-lbl";
      csLbl.textContent = tr("cardStyleLbl");
      csBox = document.createElement("div");
      csBox.id = "card-styles";
      csBox.className = "chips";
      csBox.style.marginBottom = "12px";
      tb.parentNode.insertBefore(csLbl, tb);
      tb.parentNode.insertBefore(csBox, tb);
    }
    if ($("card-style-lbl")) $("card-style-lbl").textContent = tr("cardStyleLbl");
    if (csBox) {
      csBox.innerHTML = "";
      CARD_STYLES.forEach(function (cs) {
        csBox.appendChild(chipButton(tr(cs.key), state.cardStyle === cs.id, function () {
          state.cardStyle = cs.id;
          stageStart = performance.now();
          update();
        }));
      });
    }
    tb.innerHTML = "";
    templatesForOccasion(currentOcc().id).forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "tpl" + (t.is3d ? " tpl-3d" : "") + (t.isLuxury ? " tpl-luxury" : "") + (t.isMagic ? " tpl-magic" : "");
      b.setAttribute("aria-pressed", t.id === state.template ? "true" : "false");
      var locked = t.paid && !state.premium;
      b.innerHTML = '<div class="sw" style="background: radial-gradient(circle at 50% 25%, ' + t.card1 + ", " + t.card2 + "); color: " + t.gold1 + '">' + currentOcc().motif + '</div><div class="nm">' + trLbl("templates", t.id, t.name) + '</div><div class="pr">' + (t.paid ? tr("paidTag") : tr("freeTag")) + "</div>";
      b.addEventListener("click", function () {
        state.template = t.id;
        if (t.crystal) state.cardStyle = "crystal-asian";
        stageStart = performance.now();
        ensureMagicBgLoaded(t);
        enterMagic1TapPhotoFlow(t);
      });
      tb.appendChild(b);
    });

    var rv = $("reveals");
    rv.innerHTML = "";
    REVEALS.forEach(function (r) {
      rv.appendChild(chipButton(trLbl("reveals", r.id, r.label), state.reveal === r.id, function () { state.reveal = r.id; stageStart = performance.now(); update(); }));
    });

    var lfx = $("letter-fx");
    if (lfx) {
      lfx.innerHTML = "";
      LETTER_FX.forEach(function (f) {
        lfx.appendChild(chipButton(trLbl("letterFx", f.id, f.label), state.letterFx === f.id, function () { state.letterFx = f.id; stageStart = performance.now(); update(); }));
      });
    }

    var cfx = $("camera-fx");
    if (cfx) {
      cfx.innerHTML = "";
      CAMERA_FX.forEach(function (c) {
        cfx.appendChild(chipButton(trLbl("cameraFx", c.id, c.label), state.cameraFx === c.id, function () { state.cameraFx = c.id; stageStart = performance.now(); update(); }));
      });
    }

    var trBox = $("tracks");
    trBox.innerHTML = "";
    TRACKS.forEach(function (tk) {
      trBox.appendChild(chipButton(trLbl("tracks", tk.id, tk.label), state.track === tk.id, function () { state.track = tk.id; update(); }));
    });

    var rz = $("ratios");
    rz.innerHTML = "";
    RATIOS.forEach(function (z) {
      rz.appendChild(chipButton(trLbl("ratios", z.id, z.label), state.ratio === z.id, function () { state.ratio = z.id; update(); }));
    });

    var qz = $("qualities");
    qz.innerHTML = "";
    QUALITIES.forEach(function (q) {
      qz.appendChild(chipButton(q.label, state.quality === q.id, function () { state.quality = q.id; update(); }));
    });

    $("premium").checked = state.premium;
  }

  function pickSection(s) {
    state.section = s;
    var df = currentDefaults(s); state.to = df.to; state.from = df.from; state.when = df.when; state.place = df.place;
    if (s === "invite") { state.track = "wedding"; if (state.upload === null) state.photo = "couple"; }
    else if (s === "festival") { state.track = "festive"; if (state.upload === null) state.photo = "pot"; }
    else { state.track = "celebration"; if (state.upload === null) state.photo = s === "birthday" ? "child" : "couple"; }
    stageStart = performance.now();
    ensurePhotoLoaded();
    update();
  }

  function chooseOccasion(sec, occId, photo) {
    state.section = sec;
    state.occ[sec] = occId;
    var df = currentDefaults(sec, occId); state.to = df.to; state.from = df.from; state.when = df.when; state.place = df.place;
    if (photo && state.upload === null) state.photo = photo;
    state.track = sec === "invite" ? "wedding" : sec === "festival" ? "festive" : "celebration";
    stageStart = performance.now();
    ensurePhotoLoaded();
    update();
    if (!document.body.getAttribute("data-occasion")) showGalleryOccasion(sec, occId);
  }

  var activeFantasySceneId = "";
  function getFantasyUserData() {
    var t = currentTpl();
    var w = t && t.words && (t.words[state.lang] || t.words.en);
    var title = (w && w.title) || "Happy Birthday";
    var name = (state.to || "").trim() || (currentDefaults(state.section, currentOcc().id).to || "Dear Friend");
    var wish = (currentMessage() || "").trim();
    var photoSrc = state.upload !== null ? state.upload : (state.photo !== "none" ? samplePhotoSrc(state.photo) : "");
    return {
      title: title,
      name: name,
      wish: wish,
      photoImg: cachedPhotoImg || null,
      photoSrc: photoSrc,
      hasUploadedPhoto: state.upload !== null
    };
  }
  function syncFantasy3DStage(forceReload) {
    var t = currentTpl();
    var vp = $("fantasy3d-viewport");
    var sc = $("stage-canvas");
    var card = $("stage-card");
    var expBtn = $("simple-export-3d-video");
    var actRow = document.querySelector(".simple-actions-row");
    var f3d = window.WishoraFantasy3D;
    if (!vp || !sc || !f3d) return;

    if (window.WishoraPhotoStudio3D && t) { try { window.WishoraPhotoStudio3D.setTemplate(t); } catch (_) {} }
    if (t && t.isFantasy3D) {
      sc.hidden = true;
      vp.hidden = false;
      if (card) card.classList.add("is-fantasy3d");
      if (expBtn) expBtn.hidden = false;
      if (actRow) actRow.classList.add("has-3d-video");
      var uData = getFantasyUserData();
      if (forceReload || activeFantasySceneId !== t.id) {
        activeFantasySceneId = t.id;
        f3d.loadScene(t.id, vp, uData);
      } else {
        f3d.setData(uData);
      }
      var mb = $("f3d-music-btn");
      if (mb) mb.textContent = f3d.isMusicOn() ? tr("f3dMusicBtn") : tr("f3dMusicMuted");
    } else {
      if (activeFantasySceneId) {
        f3d.pause();
        activeFantasySceneId = "";
      }
      vp.hidden = true;
      sc.hidden = false;
      if (card) card.classList.remove("is-fantasy3d");
      if (expBtn) expBtn.hidden = true;
      if (actRow) actRow.classList.remove("has-3d-video");
    }
  }


  /* ---------- Photo drag / pan + pinch-to-zoom directly on the live card preview ---------- */
  var stagePhotoBox = null;
  var photoBoxTracking = false;
  (function installPhotoBoxTracker() {
    try {
      var proto = CanvasRenderingContext2D.prototype;
      if (proto.__wishoraPhotoTrack) return;
      proto.__wishoraPhotoTrack = true;
      var orig = proto.drawImage;
      proto.drawImage = function () {
        // HQ exports: resample images / offscreen canvases with high-quality smoothing everywhere.
        try {
          if (this.imageSmoothingEnabled !== false) {
            this.imageSmoothingEnabled = true;
            if ("imageSmoothingQuality" in this && this.imageSmoothingQuality !== "high") this.imageSmoothingQuality = "high";
          }
        } catch (_) {}
        var ret = orig.apply(this, arguments);
        try {
          var src = arguments[0];
          var isPhoto = !!src && (src === cachedPhotoImg || src._wishoraPhotoSource === true);
          if (isPhoto) {
            var cv = this.canvas;
            var a = arguments, dx, dy, dw, dh;
            if (a.length >= 9) { dx = a[5]; dy = a[6]; dw = a[7]; dh = a[8]; }
            else if (a.length >= 5) { dx = a[1]; dy = a[2]; dw = a[3]; dh = a[4]; }
            else { dx = a[1]; dy = a[2]; dw = src.width; dh = src.height; }
            if (cv && cv.id === "stage-canvas") {
              if (photoBoxTracking) {
                var m = this.getTransform();
                var pts = [[dx, dy], [dx + dw, dy], [dx, dy + dh], [dx + dw, dy + dh]].map(function (p) {
                  return { x: m.a * p[0] + m.c * p[1] + m.e, y: m.b * p[0] + m.d * p[1] + m.f };
                });
                var xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
                var bx = { x1: Math.min.apply(null, xs), y1: Math.min.apply(null, ys), x2: Math.max.apply(null, xs), y2: Math.max.apply(null, ys) };
                if (!stagePhotoBox) stagePhotoBox = bx;
                else stagePhotoBox = { x1: Math.min(stagePhotoBox.x1, bx.x1), y1: Math.min(stagePhotoBox.y1, bx.y1), x2: Math.max(stagePhotoBox.x2, bx.x2), y2: Math.max(stagePhotoBox.y2, bx.y2) };
              }
            } else if (cv && typeof HTMLCanvasElement !== "undefined" && cv instanceof HTMLCanvasElement) {
              // Offscreen portrait canvas (feathered / harmonized photo) that is later drawn onto the stage.
              if (src === cachedPhotoImg) cv._wishoraPhotoSource = true;
            }
          }
        } catch (_) {}
        return ret;
      };
    } catch (_) {}
  })();

  function photoAdjustActive() {
    var t = currentTpl();
    if (t && t.isFantasy3D) return false;
    return !state.hidePhoto && state.photo !== "none" && (state.upload !== null || !!state.photo);
  }

  function resetPhotoAdjust() {
    state.crop = { zoom: 1, x: 0, y: 0 };
    syncPhotoZoomUi();
    update();
  }

  function initPhotoDragOnCard() {
    var canvas = $("stage-canvas");
    if (!canvas || canvas.__wishoraDragInit) return;
    canvas.__wishoraDragInit = true;
    var pointers = {};
    var gesture = null; // { mode: "drag"|"pinch", ... }

    function toCanvas(e) {
      var r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (canvas.width / (r.width || 1)), y: (e.clientY - r.top) * (canvas.height / (r.height || 1)) };
    }
    function insidePhoto(p) {
      var b = stagePhotoBox;
      if (!b) return false;
      var w = b.x2 - b.x1, h = b.y2 - b.y1;
      if (w < 4 || h < 4) return false;
      var mx = Math.max(10, w * 0.08), my = Math.max(10, h * 0.08);
      return p.x >= b.x1 - mx && p.x <= b.x2 + mx && p.y >= b.y1 - my && p.y <= b.y2 + my;
    }
    function frameSize() {
      var b = stagePhotoBox;
      if (!b) return { w: canvas.width * 0.4, h: canvas.width * 0.4 };
      return { w: Math.max(20, b.x2 - b.x1), h: Math.max(20, b.y2 - b.y1) };
    }
    function ids() { return Object.keys(pointers); }
    function dist() {
      var k = ids(); var a = pointers[k[0]], b = pointers[k[1]];
      return Math.hypot(a.x - b.x, a.y - b.y) || 1;
    }
    function ensureCrop() { if (!state.crop) state.crop = { zoom: 1, x: 0, y: 0 }; }
    function clampPan(v) { return Math.max(-0.9, Math.min(0.9, v)); }
    function beginGesture() {
      ensureCrop();
      var k = ids();
      if (k.length >= 2) {
        gesture = { mode: "pinch", d0: dist(), z0: state.crop.zoom || 1 };
      } else if (k.length === 1) {
        var p = pointers[k[0]];
        gesture = { mode: "drag", sx: p.x, sy: p.y, cx: state.crop.x || 0, cy: state.crop.y || 0, moved: false };
      }
      canvas.style.touchAction = "none";
      canvas.classList.add("photo-dragging");
    }
    function endAll() {
      gesture = null;
      canvas.style.touchAction = "";
      canvas.classList.remove("photo-dragging");
    }

    canvas.addEventListener("pointerdown", function (e) {
      if (!photoAdjustActive()) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      var p = toCanvas(e);
      var active = ids().length > 0;
      if (!active && !insidePhoto(p)) return; // outside the photo frame: normal page behaviour
      pointers[e.pointerId] = p;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      beginGesture();
      if (e.cancelable) e.preventDefault();
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!gesture || !(e.pointerId in pointers)) {
        if (!gesture && e.pointerType === "mouse") {
          canvas.classList.toggle("photo-drag-ready", photoAdjustActive() && insidePhoto(toCanvas(e)));
        }
        return;
      }
      pointers[e.pointerId] = toCanvas(e);
      ensureCrop();
      var k = ids();
      if (gesture.mode === "pinch" && k.length >= 2) {
        state.crop.zoom = Math.max(0.5, Math.min(3, gesture.z0 * dist() / gesture.d0));
      } else if (gesture.mode === "drag" && k.length === 1) {
        var p = pointers[k[0]], fs = frameSize();
        var ddx = p.x - gesture.sx, ddy = p.y - gesture.sy;
        if (!gesture.moved && Math.hypot(ddx, ddy) < 3) return;
        gesture.moved = true;
        // At ~100% zoom a cover-fitted photo has no spare room to pan: add a little headroom so the drag is visible.
        var z = state.crop.zoom || 1;
        if (z >= 0.98 && z < 1.2) state.crop.zoom = 1.2;
        state.crop.x = clampPan(gesture.cx + ddx / fs.w);
        state.crop.y = clampPan(gesture.cy + ddy / fs.h);
      }
      syncPhotoZoomUi();
      if (e.cancelable) e.preventDefault();
    });
    function up(e) {
      if (!(e.pointerId in pointers)) return;
      delete pointers[e.pointerId];
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      if (ids().length === 0) endAll();
      else beginGesture();
    }
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("lostpointercapture", function (e) { if (e.pointerId in pointers && ids().length === 1) { delete pointers[e.pointerId]; endAll(); } });
    canvas.addEventListener("wheel", function (e) {
      if (!photoAdjustActive() || !insidePhoto(toCanvas(e))) return;
      e.preventDefault();
      ensureCrop();
      setPhotoZoom((state.crop.zoom || 1) * (e.deltaY < 0 ? 1.06 : 0.94));
    }, { passive: false });

    var rb = $("photo-zoom-reset");
    if (rb) rb.addEventListener("click", resetPhotoAdjust);
  }

  /* ---------- Quick Wish Chips (1-tap ready-made short wishes) ---------- */
  var QUICK_WISHES = {
    christmas: { en: ["Wishing you joy, peace & love!", "May your Christmas sparkle with warmth!", "Merry Christmas & Happy Holidays!"], ta: ["இனிய கிறிஸ்துமஸ் நல்வாழ்த்துக்கள்!", "அன்பும் அமைதியும் நிறைந்த கிறிஸ்துமஸ்!", "மகிழ்ச்சி பொங்கும் கிறிஸ்துமஸ் வாழ்த்துக்கள்!"] },
    newyear: { en: ["Cheers to a magical 2027!", "May 2027 bring joy & success!", "Happy New Year 2027!"], ta: ["இனிய புத்தாண்டு 2027 நல்வாழ்த்துக்கள்!", "புத்தாண்டு மகிழ்ச்சியும் வெற்றியும் தரட்டும்!", "2027 உங்கள் வாழ்வில் ஒளி வீசட்டும்!"] },
    bday: { en: ["May your day be as magical as you!", "Wishing you happiness always!", "Happy Birthday! Many more happy years!"], ta: ["இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்!", "உங்கள் வாழ்வில் மகிழ்ச்சி என்றும் நிலைக்கட்டும்!", "பல்லாண்டு வாழ்க வளமுடன்!"] },
    wedding: { en: ["Congratulations on your wedding!", "Wishing you a lifetime of love & happiness!", "Two hearts, one beautiful journey!"], ta: ["திருமண நாள் நல்வாழ்த்துக்கள்!", "மணமக்கள் வாழ்க வளமுடன்!", "அன்பும் இன்பமும் என்றும் பெருகட்டும்!"] },
    anniv: { en: ["Happy Anniversary to a wonderful couple!", "Years of love, more to come!", "Celebrating your beautiful journey together!"], ta: ["இனிய திருமண நாள் நல்வாழ்த்துக்கள்!", "உங்கள் அன்பு என்றும் நிலைக்கட்டும்!", "இல்லறம் இனிதே தொடரட்டும்!"] },
    pongal: { en: ["Happy Pongal! Joy & prosperity to your home!", "May your harvest be sweet & plentiful!", "Pongalo Pongal!"], ta: ["இனிய பொங்கல் நல்வாழ்த்துக்கள்!", "பொங்கலோ பொங்கல்! வளம் பெருகட்டும்!", "தை பிறந்தால் வழி பிறக்கும்!"] },
    diwali: { en: ["Happy Diwali! Light & joy to you!", "May your life shine bright like diyas!", "Wishing you a sparkling Deepavali!"], ta: ["இனிய தீபாவளி நல்வாழ்த்துக்கள்!", "தீபங்கள் போல் உங்கள் வாழ்வு ஒளிரட்டும்!", "ஒளியும் மகிழ்ச்சியும் நிறைந்த தீபாவளி!"] },
    eid: { en: ["Eid Mubarak! Peace & happiness!", "May this Eid bring joy to your home!"], ta: ["ரம்ஜான் நல்வாழ்த்துக்கள்!", "ஈத் முபாரக்!"] },
    tamilnewyear: { en: ["Happy Tamil New Year!", "May the new year bring health & prosperity!"], ta: ["இனிய தமிழ்ப் புத்தாண்டு நல்வாழ்த்துக்கள்!", "நலம், வளம், மகிழ்ச்சி பெருகட்டும்!"] },
    onam: { en: ["Happy Onam! Joy & abundance!", "Wishing you a colourful Onam!"], ta: ["ஓணம் நல்வாழ்த்துக்கள்!", "மகிழ்ச்சியான ஓணம் அமையட்டும்!"] },
    housewarming: { en: ["Congratulations on your new home!", "May your new home be filled with happiness!"], ta: ["வீடு புகுவிழா நல்வாழ்த்துக்கள்!", "புதிய இல்லம் மகிழ்ச்சியால் நிறையட்டும்!"] },
    naming: { en: ["Blessings to the little one!", "Welcome to the world, little star!"], ta: ["குழந்தைக்கு நல்வாழ்த்துக்கள்!", "குழந்தையின் வாழ்வு ஒளிமயமாகட்டும்!"] },
    babyshower: { en: ["Blessings to the mother-to-be & baby!", "Wishing a joyous Valaikappu celebration!"], ta: ["தாயும் சேயும் நலமுடன் வாழ்க!", "இனிய வளைகாப்பு நல்வாழ்த்துக்கள்!"] },
    earpiercing: { en: ["Warm blessings to your little star!", "Wishing a joyful Ear Piercing ceremony!"], ta: ["குழந்தைக்கு இனிய காதணி விழா வாழ்த்துக்கள்!", "மங்களமும் மகிழ்ச்சியும் பெருகட்டும்!"] },
    _default: { en: ["Best wishes to you & your family!", "Wishing you joy, health & happiness!", "Warm wishes on this special day!"], ta: ["உங்களுக்கும் குடும்பத்தினருக்கும் நல்வாழ்த்துக்கள்!", "மகிழ்ச்சியும் ஆரோக்கியமும் பெருகட்டும்!", "இனிய நாள் வாழ்த்துக்கள்!"] }
  };
  function quickWishList() {
    var occ = "";
    try { occ = currentOcc().id || ""; } catch (_) {}
    if (occ === "bdayparty") occ = "bday";
    if (occ === "engagement") occ = "wedding";
    var set = QUICK_WISHES[occ] || QUICK_WISHES._default;
    var lang = state.lang || "en";
    if (lang === "ta") return set.ta.concat(set.en.slice(0, 1));
    return set.en.concat(set.ta.slice(0, 1));
  }
  var quickWishSig = "";
  function renderQuickWishChips() {
    var box = $("quick-wish-chips");
    if (!box) return;
    var list = quickWishList();
    var cur = "";
    try { cur = Object.prototype.hasOwnProperty.call(state.messages, msgKey()) ? String(state.messages[msgKey()] || "") : ""; } catch (_) {}
    var sig = (state.lang || "") + "|" + list.join("|");
    if (sig !== quickWishSig) {
      quickWishSig = sig;
      box.innerHTML = "";
      list.forEach(function (txt) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "quick-wish-chip";
        b.textContent = txt;
        b.addEventListener("click", function () {
          state.messages[msgKey()] = txt;
          var m = $("message");
          if (m) m.value = txt;
          if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(false);
          renderQuickWishChips();
        });
        box.appendChild(b);
      });
    }
    Array.prototype.forEach.call(box.children, function (c) { c.classList.toggle("active", c.textContent === cur); });
  }

  /* ---------- Prominent "Share Interactive 3D Link" (WhatsApp) ---------- */
  function appendCropSuffix(url) {
    var sfx = cropQuerySuffix();
    if (!sfx) return url;
    return url + (url.indexOf("?") >= 0 ? sfx : "?" + sfx.slice(1));
  }
  function cropQuerySuffix() {
    var c = state.crop;
    if (!c) return "";
    var z = c.zoom || 1, x = c.x || 0, y = c.y || 0;
    if (Math.abs(z - 1) < 0.005 && !x && !y) return "";
    return "&pz=" + Math.round(z * 100) + "&px=" + Math.round(x * 1000) + "&py=" + Math.round(y * 1000);
  }
  function applyCropFromQuery(qp) {
    if (!qp) return;
    var z = parseFloat(qp.get("pz")), x = parseFloat(qp.get("px")), y = parseFloat(qp.get("py"));
    if (isNaN(z) && isNaN(x) && isNaN(y)) return;
    state.crop = {
      zoom: isNaN(z) ? 1 : Math.max(0.5, Math.min(3, z / 100)),
      x: isNaN(x) ? 0 : Math.max(-0.9, Math.min(0.9, x / 1000)),
      y: isNaN(y) ? 0 : Math.max(-0.9, Math.min(0.9, y / 1000))
    };
  }
  function shareInteractive3DLink() {
    var btn = $("simple-share-wa");
    if (btn && btn.disabled) return;
    var label = document.querySelector(".simple-two-actions") ? tr("simpleShareWaShort") : tr("simpleShareWa");
    if (btn) { btn.disabled = true; btn.textContent = "⏳ …"; }
    var occ = currentOcc();
    var titleTxt = (occ && occ.title) || "Wishora 3D Greeting";
    createShortShareLink({ reveal: "tilt" }).then(function (shareUrl) {
      shareUrl = appendCropSuffix(shareUrl);
      window.__wishoraLastInteractiveShareUrl = shareUrl;
      var shareText = shareUrl;
      var note = $("whatsapp-share-note");
      if (navigator.clipboard && navigator.clipboard.writeText) { try { navigator.clipboard.writeText(shareUrl).catch(function () {}); } catch (_) {} }
      window.__wishoraLastShare = { mode: "interactive-3d-link", url: shareUrl };
      if (note) { note.hidden = false; note.textContent = "🔗 " + shareUrl; }
      var a = document.createElement("a");
      a.href = "https://wa.me/?text=" + encodeURIComponent(shareText);
      a.target = "_blank"; a.rel = "noopener noreferrer";
      document.body.appendChild(a); a.click(); a.remove();
    }).catch(function () {}).finally(function () {
      if (btn) { btn.disabled = false; btn.textContent = label; }
    });
  }

  /* ---------- Photo Size / Zoom slider under "Change Photo" (shares state.crop with the crop dialog) ---------- */
  function escapeHtmlLite(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function syncPhotoZoomUi() {
    var npb = $("no-photo-toggle");
    if (npb) {
      var off = !!state.hidePhoto || (state.upload === null && state.photo === "none");
      npb.classList.toggle("active", off);
      npb.setAttribute("aria-pressed", off ? "true" : "false");
      if (npb.closest(".simple-controls")) {
        npb.innerHTML = off ? "📷 " + escapeHtmlLite(tr("simpleAddPhotoShort")) : "🚫 " + escapeHtmlLite(tr("btnNoPhoto"));
      } else {
        npb.innerHTML = off ? "📷 Add Photo <small>(show photo again)</small>" : "🚫 No Photo <small>(card / GIF without photo)</small>";
      }
    }
    var row = $("photo-zoom-row");
    if (!row) return;
    var active = !state.hidePhoto && state.photo !== "none" && (state.upload !== null || !!state.photo);
    /* Simple editor: keep the screen calm — Photo Size only once the user has actually uploaded a photo */
    if (row.closest(".simple-controls")) active = active && state.upload !== null;
    row.hidden = !active;
    var dh = $("photo-drag-hint");
    if (dh) {
      var tt = currentTpl();
      dh.hidden = !active || !!(tt && tt.isFantasy3D);
      var hints = { en: "👆 Drag photo on card to adjust · Pinch or slide to zoom", ta: "👆 கார்டில் போட்டோவை விரலால் நகர்த்தலாம் · Pinch அல்லது slider-ஆல் zoom", hi: "👆 कार्ड पर फोटो खींचकर सेट करें · Pinch या slider से zoom", te: "👆 కార్డుపై ఫోటోను లాగి సర్దండి · Pinch లేదా slider తో zoom", ml: "👆 കാർഡിൽ ഫോട്ടോ വലിച്ച് ക്രമീകരിക്കാം · Pinch അല്ലെങ്കിൽ slider ഉപയോഗിച്ച് zoom", kn: "👆 ಕಾರ್ಡ್‌ನಲ್ಲಿ ಫೋಟೋ ಎಳೆದು ಸರಿಹೊಂದಿಸಿ · Pinch ಅಥವಾ slider ನಿಂದ zoom" };
      dh.textContent = hints[state.lang] || hints.en;
    }
    if (!state.crop) state.crop = { zoom: 1, x: 0, y: 0 };
    var z = state.crop.zoom || 1;
    var sl = $("photo-zoom-slider");
    if (sl && document.activeElement !== sl) sl.value = String(Math.round(z * 100));
    if ($("photo-zoom-val")) $("photo-zoom-val").textContent = Math.round(z * 100) + "%";
  }
  function setPhotoZoom(z) {
    if (!state.crop) state.crop = { zoom: 1, x: 0, y: 0 };
    state.crop.zoom = Math.max(0.5, Math.min(3, z));
    syncPhotoZoomUi();
    update();
  }
  function initPhotoZoomSlider() {
    var sl = $("photo-zoom-slider");
    if (!sl) return;
    sl.addEventListener("input", function (e) { setPhotoZoom(Number(e.target.value) / 100); });
    if ($("photo-zoom-minus")) $("photo-zoom-minus").addEventListener("click", function () { setPhotoZoom(((state.crop && state.crop.zoom) || 1) - 0.1); });
    if ($("photo-zoom-plus")) $("photo-zoom-plus").addEventListener("click", function () { setPhotoZoom(((state.crop && state.crop.zoom) || 1) + 0.1); });
  }

  function update() {
    syncPhotoZoomUi();
    renderQuickWishChips();
    buildControls();
    var t = currentTpl(), dims = currentDims();
    $("preview-caption").textContent = fill("previewCaption", { t: trLbl("templates", t.id, t.name), d: dims.w + "×" + dims.h, w: hasWatermark() ? tr("wmYes") : tr("wmNo") });
    buildTextEditor();
    buildDownloadChoices();
    highlightGallery();
    var cb = $("crop-photo-btn");
    if (cb) cb.hidden = state.upload === null;
    var st = $("plan-status");
    if (st) st.textContent = t.paid ? (state.premium ? tr("planPaidClean") : tr("planPaidSample")) : tr("planFreeStatus");
    if (typeof syncMagicUi === "function") syncMagicUi();
    if (typeof syncSmartInvitePanelOpenState === "function") syncSmartInvitePanelOpenState();
    if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(false);
    if (window.WishoraVisitingCard) { try { window.WishoraVisitingCard.syncEditor(); } catch (_) {} }
  }

  function init3DTilt() {
    var stage = $("stage-3d"), card = $("stage-card");
    if (!stage || !card) return;
    function setTilt(cx, cy) {
      var rect = stage.getBoundingClientRect();
      var nx = ((cx - rect.left) / rect.width - 0.5) * 2;
      var ny = ((cy - rect.top) / rect.height - 0.5) * 2;
      tiltY = Math.max(-12, Math.min(12, nx * 10));
      tiltX = Math.max(-10, Math.min(10, -ny * 8));
      card.style.transform = "rotateX(" + tiltX.toFixed(1) + "deg) rotateY(" + tiltY.toFixed(1) + "deg)";
    }
    stage.addEventListener("pointermove", function (e) { setTilt(e.clientX, e.clientY); });
    stage.addEventListener("pointerleave", function () { card.style.transform = "rotateX(0deg) rotateY(0deg)"; });
  }


  /* ================= Phase 1: Gallery, Text Editor, Photo Crop, Downloads, Mobile Preview ================= */

  function snapshotState() { return JSON.parse(JSON.stringify(state)); }
  function restoreState(s) { state = s; }

  /* ---------- Template Gallery (grouped by occasion, real rendered previews) ---------- */
  var galleryBuilt = false;
  var galleryQueue = Promise.resolve();
  var galleryImgCache = {};
  function renderGalleryThumb(canvas, group, tplId) {
    galleryQueue = galleryQueue.then(function () {
      var key = group.photo;
      if (galleryImgCache[key]) return galleryImgCache[key];
      return loadImage(samplePhotoSrc(key)).then(function (img) {
        galleryImgCache[key] = img;
        return img;
      });
    }).then(function (img) {
      var tObj = TEMPLATES.filter(function (x) { return x.id === tplId; })[0];
      var isCryst = !!(tObj && tObj.crystal);
      return Promise.all([
        ensureSceneLoaded(sceneKeyFor(group.occ, group.section), isCryst),
        ensureMagicBgLoaded(tObj)
      ]).then(function () { return img; });
    }).then(function (img) {
      var saved = snapshotState();
      var savedKey = cachedPhotoKey, savedImg = cachedPhotoImg;
      try {
        state.section = group.section;
        state.occ[group.section] = group.occ;
        var gdf = currentDefaults(group.section, group.occ); state.to = gdf.to; state.from = gdf.from;
        state.when = gdf.when; state.place = gdf.place;
        state.messages = {};
        state.upload = null;
        state.hidePhoto = false;
        state.photo = group.photo;
        state.template = tplId;
        state.text = { font: "default", scale: 1, title: "", names: "", message: "" };
        var tChk = TEMPLATES.filter(function (x) { return x.id === tplId; })[0];
        if (tChk && tChk.isFantasy3D && tChk.bgImg && magicBgCache[tChk.bgImg]) {
          var tctx = canvas.getContext("2d");
          var bImg = magicBgCache[tChk.bgImg];
          var sc = Math.max(canvas.width / bImg.naturalWidth, canvas.height / bImg.naturalHeight);
          var dw = bImg.naturalWidth * sc, dh = bImg.naturalHeight * sc;
          tctx.clearRect(0, 0, canvas.width, canvas.height);
          tctx.drawImage(bImg, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
        } else {
          renderFrame(canvas.getContext("2d"), canvas.width, canvas.height, 4.2, img, false, true);
        }
      } finally {
        restoreState(saved);
        cachedPhotoKey = savedKey; cachedPhotoImg = savedImg;
      }
    }).catch(function () {});
    return galleryQueue;
  }

  /* Gallery shows ONE occasion at a time. Home: one compact row of short tabs. Occasion pages: only that occasion, no tabs. */
  var galleryActiveKey = "";
  var galleryGroups = [];
  var GALLERY_MENU_KEY = {
    pongal: "occPongal", newyear: "occNewyear", diwali: "occDiwali", tamilnewyear: "occTamilNewyear",
    christmas: "occChristmas", eid: "occEid", onam: "occOnam", holi: "occHoli", republic: "occRepublic",
    wedding: "occWedding", housewarming: "occHousewarming", engagement: "occEngagement",
    bdayparty: "occBdayparty", naming: "occNaming", babyshower: "occBabyshower", earpiercing: "occEarpiercing", bday: "occBday", anniv: "occAnniv"
  };
  function galleryShortLabel(g) {
    var key = GALLERY_MENU_KEY[g.occ];
    var v = key && window.WishoraI18n ? window.WishoraI18n.t(state.lang, key) : "";
    if (v) return v;
    var gOccObj = (OCCASIONS[g.section] || []).filter(function (x) { return x.id === g.occ; })[0] || { id: g.occ, label: g.label };
    var label = window.WishoraI18n ? window.WishoraI18n.occasionInfo(state.lang, gOccObj).label : g.label;
    return String(label).replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, "").trim();
  }
  function galleryPhotoFor(section, occ) {
    return section === "invite" ? (occ === "bdayparty" ? "child" : (occ === "wedding" || occ === "engagement" ? "couple" : "family"))
      : section === "birthday" ? "child" : section === "anniversary" ? "couple" : (occ === "pongal" ? "pot" : "family");
  }
  function galleryKey(section, occ) { return section + ":" + occ; }
  function findGalleryGroup(section, occ) {
    for (var i = 0; i < galleryGroups.length; i++) {
      if (galleryGroups[i].g.section === section && galleryGroups[i].g.occ === occ) return galleryGroups[i];
    }
    return null;
  }
  function showGalleryOccasion(section, occ) {
    if (!galleryBuilt || !galleryGroups.length) return;
    var isOccasionPage = !!document.body.getAttribute("data-occasion");
    var target = findGalleryGroup(section, occ);
    if (!target) {
      if (isOccasionPage) return;
      if (!OCCASIONS[section] || !OCCASIONS[section].some(function (o) { return o.id === occ; })) return;
      target = addGalleryGroup($("template-gallery"), $("gallery-tabs"), { section: section, occ: occ, photo: galleryPhotoFor(section, occ), label: occ });
    }
    galleryActiveKey = galleryKey(target.g.section, target.g.occ);
    galleryGroups.forEach(function (x) {
      var on = x === target;
      x.grp.hidden = !on;
      if (x.tab) x.tab.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (target.tab) {
      var tb = $("gallery-tabs");
      if (tb && tb.scrollWidth > tb.clientWidth) tb.scrollLeft = Math.max(0, target.tab.offsetLeft - (tb.clientWidth - target.tab.offsetWidth) / 2);
    }
    highlightGallery();
  }
  function addGalleryGroup(root, tabs, g) {
    var isOccasionPage = !!document.body.getAttribute("data-occasion");
    var entry = { g: g, grp: null, tab: null };
    if (tabs && !isOccasionPage) {
      var tb = chipButton(galleryShortLabel(g), false, function () {
        showGalleryOccasion(g.section, g.occ);
      });
      tb.setAttribute("data-gallery-tab", galleryKey(g.section, g.occ));
      tabs.appendChild(tb);
      entry.tab = tb;
    }
    var grp = document.createElement("div");
    grp.className = "gallery-group";
    grp.id = "gallery-" + g.section + "-" + g.occ;
    grp.hidden = true;
    var row = document.createElement("div");
    row.className = "gallery-row";
    templatesForOccasion(g.occ).forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "gallery-card" + (t.is3d ? " gallery-3d" : "") + (t.isLuxury ? " gallery-luxury" : "") + (t.isMagic ? " gallery-magic" : "");
      b.setAttribute("data-gallery-template", t.id);
      b.setAttribute("data-gallery-occ", g.occ);
      var c = document.createElement("canvas");
      c.width = 216; c.height = 384;
      c.setAttribute("aria-hidden", "true");
      b.appendChild(c);
      var nm = document.createElement("span");
      nm.className = "g-name";
      nm.textContent = trLbl("templates", t.id, t.name);
      b.appendChild(nm);
      var pr = document.createElement("span");
      pr.className = "g-price";
      pr.textContent = t.paid ? tr("paidTag") : tr("freeTag");
      b.appendChild(pr);
      b.addEventListener("click", function () {
        chooseOccasion(g.section, g.occ, g.photo);
        state.template = t.id;
        stageStart = performance.now();
        ensureMagicBgLoaded(t);
        enterMagic1TapPhotoFlow(t);
      });
      row.appendChild(b);
      var draw = function () { renderGalleryThumb(c, g, t.id); };
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { io.disconnect(); draw(); } });
        }, { rootMargin: "300px" });
        io.observe(b);
      } else draw();
    });
    grp.appendChild(row);
    root.appendChild(grp);
    entry.grp = grp;
    galleryGroups.push(entry);
    return entry;
  }
  var SIMPLE_CATS = [
    { id: "all", key: "catAll", def: "✨ All 3D" },
    { id: "fantasy3d", key: "catFantasy3d", def: "🌌 Fantasy 3D", sec: "birthday", occ: "bday", photo: "child" },
    { id: "birthday", key: "catBirthday", def: "🎂 Birthday", sec: "birthday", occ: "bday", photo: "child" },
    { id: "wedding", key: "catWedding", def: "💍 Wedding", sec: "invite", occ: "wedding", photo: "couple" },
    { id: "anniversary", key: "catAnniversary", def: "💎 Anniversary", sec: "anniversary", occ: "anniv", photo: "couple" },
    { id: "diwali", key: "catDiwali", def: "🪔 Diwali", sec: "festival", occ: "diwali", photo: "family" },
    { id: "pongal", key: "catPongal", def: "🌾 Pongal", sec: "festival", occ: "pongal", photo: "family" },
    { id: "engagement", key: "catEngagement", def: "💍 Engagement", sec: "invite", occ: "engagement", photo: "couple" },
    { id: "housewarming", key: "catHousewarming", def: "🏡 Housewarming", sec: "invite", occ: "housewarming", photo: "family" },
    { id: "babyshower", key: "catBabyshower", def: "💐 Baby Shower", sec: "invite", occ: "babyshower", photo: "couple" },
    { id: "earpiercing", key: "catEarpiercing", def: "✨ Ear Piercing", sec: "invite", occ: "earpiercing", photo: "child" },
    { id: "naming", key: "catNaming", def: "🌙 Naming", sec: "invite", occ: "naming", photo: "child" },
    { id: "newyear", key: "catNewyear", def: "🎆 New Year", sec: "festival", occ: "newyear", photo: "family" },
    { id: "christmas", key: "catChristmas", def: "🎄 Christmas", sec: "festival", occ: "christmas", photo: "family" },
    { id: "visiting-card", key: "catVisitingCard", def: "💼 Visiting Card" }
  ];
  var activeSimpleCat = "all";

  function makeGalleryCardEl(t, g) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "gallery-card" + (t.is3d ? " gallery-3d" : "") + (t.isLuxury ? " gallery-luxury" : "") + (t.isMagic ? " gallery-magic" : "") + (t.isArt3D ? " gallery-art3d" : "");
    b.setAttribute("data-gallery-template", t.id);
    b.setAttribute("data-gallery-occ", g.occ);
    var c = document.createElement("canvas");
    c.width = 270; c.height = t.isVisitingCard ? 338 : 480;
    c.setAttribute("aria-hidden", "true");
    b.appendChild(c);
    if (t.isFestiveSpecial) {
      var fsb = document.createElement("span");
      fsb.className = "gallery-festive-badge" + (t.festiveStyle && t.festiveStyle.indexOf("ny") === 0 ? " is-ny" : "");
      fsb.textContent = t.specialBadge || "✨ NEW";
      b.appendChild(fsb);
      b.classList.add("gallery-festive");
    } else if (t.isFantasy3D) {
      var fw = document.createElement("span");
      fw.className = "gallery-world3d-badge";
      fw.textContent = "🌐 3D WORLD";
      b.appendChild(fw);
    } else if (t.isTrue3DModel) {
      var tb3 = document.createElement("span");
      tb3.className = "gallery-true3d-badge";
      tb3.textContent = "✨ TRUE 3D";
      b.appendChild(tb3);
    } else if (t.isVisitingCard) {
      var vb = document.createElement("span");
      vb.className = "gallery-lux-badge";
      vb.textContent = "💼 CARD";
      b.appendChild(vb);
    } else if (t.isArt3D || t.isMagic) {
      var mb = document.createElement("span");
      mb.className = "gallery-magic-badge";
      mb.textContent = tr("magic1TapBadge");
      b.appendChild(mb);
    } else if (t.isLuxury) {
      var lb = document.createElement("span");
      lb.className = "gallery-lux-badge";
      lb.textContent = "✦ LUXURY";
      b.appendChild(lb);
    } else if (t.is3d) {
      var b3 = document.createElement("span");
      b3.className = "gallery-3d-badge";
      b3.textContent = "3D";
      b.appendChild(b3);
    }
    var sp = document.createElement("span");
    sp.className = "gallery-card-name";
    sp.textContent = trLbl("templates", t.id, t.name);
    b.appendChild(sp);
    b.addEventListener("click", function () {
      chooseOccasion(g.section, g.occ, g.photo);
      state.template = t.id;
      stageStart = performance.now();
      ensureMagicBgLoaded(t).then(function () { update(); });
      enterMagic1TapPhotoFlow(t);
    });
    var draw = function () { renderGalleryThumb(c, g, t.id); };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { io.disconnect(); draw(); } });
      }, { rootMargin: "350px" });
      io.observe(b);
    } else draw();
    return b;
  }

  function showSimpleCategory(catId) {
    activeSimpleCat = catId || "all";
    var root = $("template-gallery");
    var tabs = $("gallery-tabs");
    if (!root) return;
    if (tabs) {
      Array.prototype.forEach.call(tabs.querySelectorAll("[data-simple-cat]"), function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-simple-cat") === activeSimpleCat ? "true" : "false");
      });
    }
    root.innerHTML = "";
    var artList = TEMPLATES.filter(function (t) { return t.isArt3D || t.isMagic; }).sort(function (a, b) {
      var ra = a.isFestiveSpecial ? -1 : (a.isFantasy3D ? 0 : (a.isTrue3DModel ? 1 : 2));
      var rb = b.isFestiveSpecial ? -1 : (b.isFantasy3D ? 0 : (b.isTrue3DModel ? 1 : 2));
      return ra - rb;
    });
    var filteredArt = activeSimpleCat === "all"
      ? artList
      : artList.filter(function (t) { return t.cat === activeSimpleCat || (t.extraCats && t.extraCats.indexOf(activeSimpleCat) !== -1); });

    var grid = document.createElement("div");
    grid.className = "gallery-row gallery-grid-2col";
    filteredArt.forEach(function (t) {
      var g = { section: t.defSec || "birthday", occ: t.defOcc || "bday", photo: t.defPhoto || "child", label: t.name };
      grid.appendChild(makeGalleryCardEl(t, g));
    });
    root.appendChild(grid);

    // Preserve ALL 26 classic / older 3D templates inside a clean expandable "More Classic Templates" drawer
    var catObj = SIMPLE_CATS.filter(function (c) { return c.id === activeSimpleCat; })[0];
    var classicTpls = activeSimpleCat === "all"
      ? TEMPLATES.filter(function (t) { return !t.isArt3D && !t.isMagic && !t.isVisitingCard; })
      : (catObj && catObj.occ ? templatesForOccasion(catObj.occ).filter(function (t) { return !t.isArt3D && !t.isMagic && !t.isVisitingCard; }) : []);

    if (classicTpls.length) {
      var det = document.createElement("details");
      det.className = "classic-more-drawer";
      var sum = document.createElement("summary");
      sum.textContent = tr("moreClassicTemplates") + " (" + classicTpls.length + ")";
      det.appendChild(sum);
      var cGrid = document.createElement("div");
      cGrid.className = "gallery-row gallery-grid-2col classic-grid";
      var rendered = false;
      det.addEventListener("toggle", function () {
        if (!det.open || rendered) return;
        rendered = true;
        classicTpls.forEach(function (t) {
          var sec = (catObj && catObj.sec) || (t.forOcc && t.forOcc[0] === "wedding" ? "invite" : (t.forOcc && t.forOcc[0] === "anniv" ? "anniversary" : (t.forOcc && t.forOcc[0] === "bday" ? "birthday" : "festival")));
          var occ = (catObj && catObj.occ) || (t.forOcc && t.forOcc[0]) || "wedding";
          var g = { section: sec, occ: occ, photo: galleryPhotoFor(sec, occ), label: t.name };
          cGrid.appendChild(makeGalleryCardEl(t, g));
        });
      });
      det.appendChild(cGrid);
      root.appendChild(det);
    }
    highlightGallery();
    document.body.classList.toggle("vcard-gallery-mode", activeSimpleCat === "visiting-card");
  }

  function buildGallery() {
    var root = $("template-gallery");
    if (!root || galleryBuilt) return;
    galleryBuilt = true;
    var tabs = $("gallery-tabs");
    var isOccasionPage = !!document.body.getAttribute("data-occasion");
    galleryGroups = [];
    root.innerHTML = "";
    if (tabs) { tabs.innerHTML = ""; tabs.hidden = isOccasionPage; }
    if (isOccasionPage) {
      var ps = document.body.getAttribute("data-section"), po = document.body.getAttribute("data-occasion");
      var base = GALLERY_GROUPS.filter(function (g) { return g.section === ps && g.occ === po; })[0]
        || { section: ps, occ: po, photo: document.body.getAttribute("data-photo") || galleryPhotoFor(ps, po), label: po };
      addGalleryGroup(root, tabs, base);
      showGalleryOccasion(ps, po);
      return;
    }
    SIMPLE_CATS.forEach(function (c) {
      var lbl = (window.WishoraI18n && window.WishoraI18n.t(state.lang, c.key)) || c.def;
      if (c.id === "visiting-card" && window.WishoraVisitingCard) lbl = window.WishoraVisitingCard.categoryLabel();
      var tb = chipButton(lbl, c.id === activeSimpleCat, function () {
        showSimpleCategory(c.id);
      });
      tb.setAttribute("data-simple-cat", c.id);
      if (tabs) tabs.appendChild(tb);
    });
    showSimpleCategory(activeSimpleCat || "all");
  }

  function highlightGallery() {
    Array.prototype.forEach.call(document.querySelectorAll(".gallery-card"), function (b) {
      var on = b.getAttribute("data-gallery-template") === state.template && b.getAttribute("data-gallery-occ") === currentOcc().id;
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* ---------- Text Editor: font, size, colours ---------- */
  function colorRow(container, key) {
    container.innerHTML = "";
    TEXT_COLORS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "swatch" + (c.id ? "" : " auto");
      b.title = trLbl("colors", c.id || "default", c.label);
      b.setAttribute("aria-label", trLbl("colors", c.id || "default", c.label));
      if (c.id) b.style.background = c.id; else b.textContent = "A";
      b.setAttribute("aria-pressed", (state.text[key] || "") === c.id ? "true" : "false");
      b.addEventListener("click", function () { state.text[key] = c.id; update(); });
      container.appendChild(b);
    });
    var custom = document.createElement("input");
    custom.type = "color";
    custom.className = "swatch-custom";
    custom.setAttribute("aria-label", tr("customColor"));
    custom.value = state.text[key] || "#fae19c";
    custom.addEventListener("input", function (e) { state.text[key] = e.target.value; highlightSwatches(container, key); });
    container.appendChild(custom);
  }
  function highlightSwatches(container, key) {
    Array.prototype.forEach.call(container.querySelectorAll(".swatch"), function (b, i) {
      b.setAttribute("aria-pressed", (state.text[key] || "") === TEXT_COLORS[i].id ? "true" : "false");
    });
  }

  function buildLetter3DPicker() {
    var box = $("letter3d-styles");
    if (!box) return;
    box.innerHTML = "";
    var lbl = $("letter3d-lbl");
    if (lbl) lbl.textContent = tr("letter3dLbl");
    var cur = state.letter3d || "auto";
    var autoId = currentTpl().l3d;
    LETTER3D_LIST.forEach(function (o) {
      var txt = state.lang === "ta" ? o.ta : trLbl("letter3d", o.id, o.ta);
      if (o.id === "auto" && autoId) txt += " · " + (state.lang === "ta" ? (LETTER3D_LIST.filter(function (q) { return q.id === autoId; })[0] || {}).ta : trLbl("letter3d", autoId, autoId)).replace(/^\S+\s/, "");
      var b = chipButton(txt, cur === o.id, function () { state.letter3d = o.id; update(); });
      b.className += " l3d-chip l3d-" + o.id;
      b.setAttribute("data-letter3d", o.id);
      box.appendChild(b);
    });
  }

  function buildTextEditor() {
    buildLetter3DPicker();
    var fonts = $("text-fonts");
    if (fonts) {
      fonts.innerHTML = "";
      TEXT_FONTS.forEach(function (f) {
        fonts.appendChild(chipButton(trLbl("fonts", f.id, f.label), state.text.font === f.id, function () {
          state.text.font = f.id;
          if (f.css && document.fonts && document.fonts.load) {
            document.fonts.load('700 32px ' + f.css.split(",")[0]).then(function () { update(); }).catch(function () {});
          }
          update();
        }));
      });
    }
    var size = $("text-size");
    if (size) {
      size.value = String(Math.round((state.text.scale || 1) * 100));
      if ($("text-size-val")) $("text-size-val").textContent = Math.round((state.text.scale || 1) * 100) + "%";
    }
    [["text-color-title", "title"], ["text-color-names", "names"], ["text-color-message", "message"]].forEach(function (p) {
      var el = $(p[0]);
      if (el) colorRow(el, p[1]);
    });
  }

  /* ---------- Photo Crop & Reposition ---------- */
  var cropImg = null;
  var cropDraft = { zoom: 1, x: 0, y: 0 };
  var CROP_D = 280;

  function cropClamp() {
    if (!cropImg) return;
    var iw = cropImg.naturalWidth || cropImg.width, ih = cropImg.naturalHeight || cropImg.height;
    var s = Math.max(CROP_D / iw, CROP_D / ih) * cropDraft.zoom;
    var maxX = Math.max(0, (iw * s - CROP_D) / 2) / CROP_D;
    var maxY = Math.max(0, (ih * s - CROP_D) / 2) / CROP_D;
    cropDraft.x = Math.max(-maxX, Math.min(maxX, cropDraft.x));
    cropDraft.y = Math.max(-maxY, Math.min(maxY, cropDraft.y));
  }

  function drawCropPreview() {
    var c = $("crop-canvas");
    if (!c || !cropImg) return;
    cropClamp();
    var ctx = c.getContext("2d");
    var D = CROP_D;
    ctx.clearRect(0, 0, D, D);
    ctx.fillStyle = "#120c18"; ctx.fillRect(0, 0, D, D);
    var iw = cropImg.naturalWidth || cropImg.width, ih = cropImg.naturalHeight || cropImg.height;
    var s = Math.max(D / iw, D / ih) * cropDraft.zoom, dw = iw * s, dh = ih * s;
    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.drawImage(cropImg, D / 2 - dw / 2 + cropDraft.x * D, D / 2 - dh / 2 + cropDraft.y * D, dw, dh);
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.arc(D / 2, D / 2, D / 2 - 3, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(cropImg, D / 2 - dw / 2 + cropDraft.x * D, D / 2 - dh / 2 + cropDraft.y * D, dw, dh);
    ctx.restore();
    ctx.strokeStyle = "#fae3a2"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(D / 2, D / 2, D / 2 - 3, 0, Math.PI * 2); ctx.stroke();
  }

  function openCrop() {
    if (state.upload === null) return;
    var modal = $("crop-modal");
    if (!modal) return;
    loadImage(state.upload).then(function (img) {
      cropImg = img;
      cropDraft = { zoom: state.crop.zoom || 1, x: state.crop.x || 0, y: state.crop.y || 0 };
      if ($("crop-zoom")) $("crop-zoom").value = String(Math.round(cropDraft.zoom * 100));
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      drawCropPreview();
    });
  }
  function closeCrop() {
    var modal = $("crop-modal");
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }

  function initCrop() {
    var modal = $("crop-modal");
    if (!modal) return;
    var c = $("crop-canvas");
    var drag = null;
    c.addEventListener("pointerdown", function (e) {
      drag = { x: e.clientX, y: e.clientY, cx: cropDraft.x, cy: cropDraft.y };
      try { c.setPointerCapture(e.pointerId); } catch (_) {}
    });
    c.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var rect = c.getBoundingClientRect();
      var k = CROP_D / rect.width;
      cropDraft.x = drag.cx + (e.clientX - drag.x) * k / CROP_D;
      cropDraft.y = drag.cy + (e.clientY - drag.y) * k / CROP_D;
      drawCropPreview();
    });
    function end() { drag = null; }
    c.addEventListener("pointerup", end);
    c.addEventListener("pointercancel", end);
    c.addEventListener("wheel", function (e) {
      e.preventDefault();
      cropDraft.zoom = Math.max(1, Math.min(3, cropDraft.zoom * (e.deltaY < 0 ? 1.08 : 0.93)));
      if ($("crop-zoom")) $("crop-zoom").value = String(Math.round(cropDraft.zoom * 100));
      drawCropPreview();
    }, { passive: false });
    $("crop-zoom").addEventListener("input", function (e) { cropDraft.zoom = Number(e.target.value) / 100; drawCropPreview(); });
    $("crop-apply").addEventListener("click", function () {
      cropClamp();
      state.crop = { zoom: cropDraft.zoom, x: cropDraft.x, y: cropDraft.y };
      closeCrop();
      update();
    });
    $("crop-reset").addEventListener("click", function () {
      cropDraft = { zoom: 1, x: 0, y: 0 };
      $("crop-zoom").value = "100";
      drawCropPreview();
    });
    $("crop-cancel").addEventListener("click", closeCrop);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeCrop(); });
    if ($("crop-photo-btn")) $("crop-photo-btn").addEventListener("click", openCrop);
  }

  /* ---------- Download choices ---------- */
  function mp4Supported() {
    if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") return false;
    var list = ["video/mp4;codecs=avc1.4d0028,opus", "video/mp4;codecs=avc1.42E01E,opus", "video/mp4;codecs=avc1,opus", "video/mp4;codecs=avc1"];
    for (var i = 0; i < list.length; i++) { try { if (MediaRecorder.isTypeSupported(list[i])) return true; } catch (_) {} }
    return false;
  }

  function buildDownloadChoices() {
    var dims = currentDims();
    var q = state.quality === "4k" ? "4K" : "HD";
    var vf = $("video-formats");
    var mp4ok = mp4Supported();
    if (vf) {
      vf.innerHTML = "";
      var opts = [
        { id: "auto", label: mp4ok ? tr("dlAutoMp4") : tr("dlAutoWebm") },
        { id: "mp4", label: mp4ok ? tr("dlMp4Ok") : tr("dlMp4No"), disabled: !mp4ok },
        { id: "webm", label: "WebM" }
      ];
      opts.forEach(function (o) {
        var b = chipButton(o.label, state.videoFormat === o.id, function () { if (!o.disabled) { state.videoFormat = o.id; update(); } });
        if (o.disabled) b.disabled = true;
        vf.appendChild(b);
      });
    }
    var pb = $("download-png-btn");
    if (pb) pb.textContent = tr("dlPngBtn") + " · " + q + " " + dims.w + "×" + dims.h;
    var vb = $("download-video-btn");
    if (vb) {
      var fmt = state.videoFormat === "webm" ? "WebM" : (mp4ok && state.videoFormat !== "webm" ? "MP4" : "WebM");
      vb.textContent = tr("dlVidBtn") + " · " + exportDuration() + " " + tr("sec") + " · " + fmt + " · " + q + " " + dims.w + "×" + dims.h;
    }
    var dz = $("durations");
    if (dz) {
      dz.innerHTML = "";
      DURATIONS.forEach(function (d) {
        var b = chipButton(d + " " + tr("sec"), exportDuration() === d, function () { state.duration = d; update(); });
        b.setAttribute("data-duration", String(d));
        dz.appendChild(b);
      });
    }
    var gb = $("download-gif-btn");
    if (gb) { var gd = gifDims(); gb.textContent = tr("gifBtn") + " · " + exportDuration() + " " + tr("sec") + " · " + gd.w + "×" + gd.h; }
    var sum = $("download-summary");
    if (sum) sum.textContent = fill("dlSummary", { q: q, d: dims.w + "×" + dims.h, m: state.track === "none" ? tr("dlNoMusic") : tr("dlOwnMusic") });
    var ppMain = $("preview-panel"); if (ppMain) ppMain.classList.toggle("crystal-mode", state.cardStyle === "dream-world" || state.cardStyle === "crystal-asian" || state.cardStyle === "neon-pulse");
  }

  /* ---------- Mobile live preview: stays visible while editing ---------- */
  function initMobilePreview() {
    var panel = $("preview-panel");
    var mini = $("mini-preview");
    if (!panel || !mini) return;
    var mc = $("mini-canvas");
    var mq = window.matchMedia("(max-width: 860px)");
    function check() {
      if (!mq.matches) { mini.hidden = true; return; }
      var r = panel.getBoundingClientRect();
      mini.hidden = r.bottom > 90;
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    mini.addEventListener("click", function () {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    function copy() {
      if (!mini.hidden && mc) {
        var src = $("stage-canvas");
        if (mc.width !== 90 || mc.height !== Math.round(90 * src.height / src.width)) {
          mc.width = 90; mc.height = Math.round(90 * src.height / src.width);
        }
        mc.getContext("2d").drawImage(src, 0, 0, mc.width, mc.height);
      }
      requestAnimationFrame(copy);
    }
    requestAnimationFrame(copy);
    check();
  }

  function initPhase1() {
    buildGallery();
    initCrop();
    initPhotoZoomSlider();
    initPhotoDragOnCard();
    initMobilePreview();
    var size = $("text-size");
    if (size) size.addEventListener("input", function (e) {
      state.text.scale = Number(e.target.value) / 100;
      if ($("text-size-val")) $("text-size-val").textContent = e.target.value + "%";
    });
    if ($("text-reset")) $("text-reset").addEventListener("click", function () {
      state.text = { font: "default", scale: 1, title: "", names: "", message: "" };
      update();
    });
  }


  /* ---------- Wishora 2.0 Full Cinematic Movie-Intro Preview Theater ---------- */
  var cinemaOpen = false;
  var cinemaStart = 0;
  var cinemaRaf = 0;
  var cinemaAudioOn = false;
  var CINEMA_INTRO_SEC = 2.0;
  var CINEMA_TOTAL_SEC = 7.6;

  function openCinemaPreview() {
    var modal = $("cinema-modal");
    if (!modal) return;
    cinemaOpen = true;
    cinemaStart = performance.now();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var cta = $("cinema-personalize");
    if (cta) cta.classList.remove("ready");
    var engName = (ENGINES.filter(function (e) { return e.id === state.engine; })[0] || ENGINES[0]).name;
    var badge = $("cinema-badge");
    if (badge) badge.textContent = "WISHORA 2.0 · " + engName.toUpperCase();
    ensureEngineLoaded(state.engine);
    var pp = $("preview-panel"); if (pp) pp.classList.toggle("crystal-mode", state.cardStyle === "dream-world" || state.cardStyle === "crystal-asian" || state.cardStyle === "neon-pulse");
    ensurePhotoLoaded();
    if (cinemaRaf) cancelAnimationFrame(cinemaRaf);
    cinemaTick();
  }

  function closeCinemaPreview(goToPersonalize) {
    var modal = $("cinema-modal");
    cinemaOpen = false;
    if (cinemaRaf) { cancelAnimationFrame(cinemaRaf); cinemaRaf = 0; }
    if (cinemaAudioOn) { stopLiveAudio(); cinemaAudioOn = false; updateCinemaSoundBtn(); }
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
    if (goToPersonalize) {
      var target = $("step-photo") || $("maker");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        target.classList.add("highlight-pulse");
        setTimeout(function () { target.classList.remove("highlight-pulse"); }, 1800);
      }
      showStudioStep("step-photo", false);
    }
  }

  function updateCinemaSoundBtn() {
    var btn = $("cinema-sound");
    if (!btn) return;
    btn.textContent = cinemaAudioOn ? tr("cinemaSoundOff") : tr("cinemaSound");
  }

  function cinemaTick() {
    if (!cinemaOpen) return;
    var c = $("cinema-canvas");
    if (c) {
      var ctx = c.getContext("2d");
      var elapsed = (performance.now() - cinemaStart) / 1000;
      var tSec = elapsed % (CINEMA_TOTAL_SEC + 1.2);
      var bar = $("cinema-progress-bar");
      if (bar) bar.style.width = Math.min(100, (tSec / CINEMA_TOTAL_SEC) * 100).toFixed(1) + "%";
      if (tSec >= 3.2) {
        var cta = $("cinema-personalize");
        if (cta) cta.classList.add("ready");
      }

      // 0..2.0s: Movie-style opening sting, crossfading into full 3D invitation reveal
      var cardTime = Math.max(0, tSec - 1.5);
      renderFrame(ctx, c.width, c.height, cardTime, cachedPhotoImg, false, false);
      var eng = getActiveEngine();
      if (tSec < 2.35 && eng && eng.drawIntro) {
        eng.drawIntro(ctx, c.width, c.height, tSec, currentTpl(), state, TAGLINE);
      } else if (tSec < 1.8) {
        // Fallback opening sting while engine script is loading
        ctx.save();
        ctx.fillStyle = "rgba(6, 4, 12, " + Math.max(0, 1 - tSec / 1.8) + ")";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.textAlign = "center";
        ctx.fillStyle = currentTpl().gold1;
        ctx.font = "700 34px Georgia, serif";
        ctx.fillText("WISHORA", c.width / 2, c.height * 0.48);
        ctx.font = "600 13px system-ui, sans-serif";
        ctx.fillStyle = "#fff5dc";
        ctx.fillText(TAGLINE, c.width / 2, c.height * 0.54);
        ctx.restore();
      }
    }
    cinemaRaf = requestAnimationFrame(cinemaTick);
  }

  /* ---------- Studio shows one step at a time ---------- */
  var STEP_IDS = ["step-event", "step-style", "step-template", "step-photo", "step-name", "step-lang", "step-music"];
  var currentStepIdx = 0;

  function showStudioStep(stepId, scroll) {
    var idx = STEP_IDS.indexOf(stepId);
    if (idx === -1) return;
    currentStepIdx = idx;
    STEP_IDS.forEach(function (id, i) {
      var el = $(id);
      if (el) el.classList.toggle("is-current", i === idx);
    });
    highlightFlowStep(stepId);
    var prev = $("step-prev"), next = $("step-next"), count = $("step-count");
    if (prev) prev.disabled = idx === 0;
    if (next) next.disabled = idx === STEP_IDS.length - 1;
    if (count) count.textContent = (idx + 1) + " / " + STEP_IDS.length;
    if (scroll) {
      var anchor = $("flow-steps") || $("maker");
      if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function highlightFlowStep(stepId) {
    Array.prototype.forEach.call(document.querySelectorAll(".flow-step"), function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-step-target") === stepId);
    });
  }

  function initWishora20() {
    ensureEngineLoaded(state.engine);

    if ($("watch-cinema-btn")) {
      $("watch-cinema-btn").addEventListener("click", function () { openCinemaPreview(); });
    }
    if ($("cinema-personalize")) {
      $("cinema-personalize").addEventListener("click", function () { closeCinemaPreview(true); });
    }
    if ($("cinema-skip")) {
      $("cinema-skip").addEventListener("click", function () { closeCinemaPreview(true); });
    }
    if ($("cinema-replay")) {
      $("cinema-replay").addEventListener("click", function () {
        cinemaStart = performance.now();
        if (cinemaAudioOn) playLiveWithAudio();
      });
    }
    if ($("cinema-sound")) {
      $("cinema-sound").addEventListener("click", function () {
        if (cinemaAudioOn) {
          stopLiveAudio();
          cinemaAudioOn = false;
        } else {
          cinemaAudioOn = true;
          playLiveWithAudio();
        }
        updateCinemaSoundBtn();
      });
    }
    if ($("cinema-modal")) {
      $("cinema-modal").addEventListener("click", function (e) {
        if (e.target === $("cinema-modal")) closeCinemaPreview(true);
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll(".flow-step"), function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-step-target");
        showStudioStep(targetId, false);
      });
    });
  }

  /* ===== Hollywood Cinematic Hero Particles & Scroll Reveal ===== */
  function initHeroParticles() {
    var cv = $("hero-particles");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var visible = true, raf = 0;
    var pts = [];
    function resize() {
      var r = cv.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.floor(r.width * dpr));
      cv.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      var n = r.width < 520 ? 28 : 46;
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * r.width,
          y: Math.random() * r.height,
          r: 1.0 + Math.random() * 2.6,
          vy: -(0.14 + Math.random() * 0.36),
          vx: (Math.random() - 0.5) * 0.18,
          a: 0.25 + Math.random() * 0.65,
          ph: Math.random() * Math.PI * 2,
          star: i % 5 === 0
        });
      }
    }
    resize();
    window.addEventListener("resize", resize);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0] && entries[0].isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      }).observe(cv);
    }
    function tick(now) {
      if (!visible) { raf = 0; return; }
      var w = cv.clientWidth || 360, h = cv.clientHeight || 320;
      ctx.clearRect(0, 0, w, h);
      var ts = now * 0.001;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        var tw = p.a * (0.55 + 0.45 * Math.sin(ts * 2.4 + p.ph));
        ctx.save();
        ctx.globalAlpha = tw;
        if (p.star) {
          ctx.translate(p.x, p.y);
          ctx.fillStyle = "#fff6cf";
          var sr = p.r * 2.3;
          ctx.beginPath();
          ctx.moveTo(0, -sr); ctx.quadraticCurveTo(sr * 0.18, -sr * 0.18, sr, 0);
          ctx.quadraticCurveTo(sr * 0.18, sr * 0.18, 0, sr);
          ctx.quadraticCurveTo(-sr * 0.18, sr * 0.18, -sr, 0);
          ctx.quadraticCurveTo(-sr * 0.18, -sr * 0.18, 0, -sr);
          ctx.fill();
        } else {
          var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
          g.addColorStop(0, "rgba(255, 245, 200, 0.95)");
          g.addColorStop(0.5, "rgba(216, 171, 60, 0.45)");
          g.addColorStop(1, "rgba(216, 171, 60, 0)");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
  }

  function initScrollReveal() {
    var els = document.querySelectorAll(".reveal-section");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ===== Golden Envelope 3D Opening Experience ===== */
  var envRaf = 0, envParticles = [], envAmbient = [];
  function renderCardToEnvelope() {
    var imgEl = $("env-card-img");
    if (!imgEl) return;
    var oc = document.createElement("canvas");
    oc.width = 540; oc.height = 960;
    var octx = oc.getContext("2d");
    renderFrame(octx, 540, 960, 2.6, cachedPhotoImg, false, true);
    try { imgEl.src = oc.toDataURL("image/png"); } catch (_) {}
  }
  function spawnEnvelopeBurst(cx, cy) {
    for (var i = 0; i < 68; i++) {
      var ang = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.15;
      var spd = 2.6 + Math.random() * 7.8;
      envParticles.push({
        x: cx + (Math.random() - 0.5) * 64,
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        g: 0.09 + Math.random() * 0.06,
        r: 2.0 + Math.random() * 4.2,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.22,
        life: 1.0,
        decay: 0.010 + Math.random() * 0.012,
        star: i % 3 === 0,
        col: i % 4 === 0 ? "#fff9db" : (i % 4 === 1 ? "#f5d27a" : (i % 4 === 2 ? "#d8ab3c" : "#e5c7ff"))
      });
    }
  }
  function startEnvelopeParticles() {
    var cv = $("env-particles-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    function sizeCv() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      cv.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    sizeCv();
    envAmbient = [];
    for (var i = 0; i < 34; i++) {
      envAmbient.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2.2,
        vy: -(0.18 + Math.random() * 0.35),
        ph: Math.random() * Math.PI * 2
      });
    }
    if (envRaf) cancelAnimationFrame(envRaf);
    function loop(now) {
      var modal = $("envelope-modal");
      if (!modal || modal.hidden) { envRaf = 0; return; }
      var w = window.innerWidth, h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      var ts = now * 0.001;
      // Floating golden dust
      for (var i = 0; i < envAmbient.length; i++) {
        var a = envAmbient[i];
        a.y += a.vy;
        if (a.y < -8) { a.y = h + 8; a.x = Math.random() * w; }
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.45 * Math.sin(ts * 2.5 + a.ph);
        ctx.fillStyle = "#f5d27a";
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      // Golden star & glitter burst
      for (var j = envParticles.length - 1; j >= 0; j--) {
        var p = envParticles[j];
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.rot += p.vr; p.life -= p.decay;
        if (p.life <= 0) { envParticles.splice(j, 1); continue; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.col;
        if (p.star) {
          var sr = p.r * 1.9;
          ctx.beginPath();
          ctx.moveTo(0, -sr); ctx.quadraticCurveTo(sr * 0.2, -sr * 0.2, sr, 0);
          ctx.quadraticCurveTo(sr * 0.2, sr * 0.2, 0, sr);
          ctx.quadraticCurveTo(-sr * 0.2, sr * 0.2, -sr, 0);
          ctx.quadraticCurveTo(-sr * 0.2, -sr * 0.2, 0, -sr);
          ctx.fill();
        } else {
          ctx.fillRect(-p.r * 0.65, -p.r * 0.4, p.r * 1.3, p.r * 0.8);
        }
        ctx.restore();
      }
      envRaf = requestAnimationFrame(loop);
    }
    envRaf = requestAnimationFrame(loop);
  }
  function openEnvelopeReveal(autoPlay) {
    var modal = $("envelope-modal");
    if (!modal) return;
    // Close cinema modal if open
    var cm = $("cinema-modal");
    if (cm && !cm.hidden) closeCinemaPreview();
    renderCardToEnvelope();
    modal.classList.remove("is-open");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var hint = $("env-hint");
    if (hint) hint.textContent = tr("envTapHint");
    var openBtn = $("env-open-btn");
    if (openBtn) openBtn.hidden = false;
    var replayBtn = $("env-replay-btn");
    if (replayBtn) replayBtn.hidden = true;
    envParticles = [];
    startEnvelopeParticles();
    if (autoPlay) setTimeout(triggerEnvelopeOpen, 550);
  }
  function triggerEnvelopeOpen() {
    var modal = $("envelope-modal");
    if (!modal || modal.hidden || modal.classList.contains("is-open")) return;
    modal.classList.add("is-open");
    var stage = $("env-stage");
    var rect = stage ? stage.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    spawnEnvelopeBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.52);
    setTimeout(function () {
      if (!modal.hidden && modal.classList.contains("is-open")) {
        spawnEnvelopeBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.42);
      }
    }, 320);
    var hint = $("env-hint");
    if (hint) hint.textContent = tr("envCardReady");
    var openBtn = $("env-open-btn");
    if (openBtn) openBtn.hidden = true;
    var replayBtn = $("env-replay-btn");
    if (replayBtn) replayBtn.hidden = false;
  }
  function replayEnvelopeReveal() {
    var modal = $("envelope-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    var hint = $("env-hint");
    if (hint) hint.textContent = tr("envTapHint");
    var openBtn = $("env-open-btn");
    if (openBtn) openBtn.hidden = false;
    var replayBtn = $("env-replay-btn");
    if (replayBtn) replayBtn.hidden = true;
    setTimeout(triggerEnvelopeOpen, 520);
  }
  function closeEnvelopeReveal() {
    var modal = $("envelope-modal");
    if (!modal) return;
    modal.hidden = true;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (envRaf) { cancelAnimationFrame(envRaf); envRaf = 0; }
  }
  function initEnvelopeModal() {
    var launch = $("open-envelope-btn");
    if (launch) launch.addEventListener("click", function () { openEnvelopeReveal(false); });
    var cLaunch = $("cinema-envelope-btn");
    if (cLaunch) cLaunch.addEventListener("click", function () { openEnvelopeReveal(false); });
    var stage = $("env-stage");
    if (stage) stage.addEventListener("click", triggerEnvelopeOpen);
    var openBtn = $("env-open-btn");
    if (openBtn) openBtn.addEventListener("click", triggerEnvelopeOpen);
    var replayBtn = $("env-replay-btn");
    if (replayBtn) replayBtn.addEventListener("click", replayEnvelopeReveal);
    var closeBtn = $("env-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeEnvelopeReveal);
    var closeX = $("env-close-x");
    if (closeX) closeX.addEventListener("click", closeEnvelopeReveal);
    var modal = $("envelope-modal");
    if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) closeEnvelopeReveal(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var m = $("envelope-modal");
        if (m && !m.hidden) closeEnvelopeReveal();
      }
    });
    // Support shared link trigger (?reveal=envelope or #envelope)
    try {
      var qs = new URLSearchParams(window.location.search);
      if (qs.get("reveal") === "envelope" || window.location.hash === "#envelope") {
        setTimeout(function () { openEnvelopeReveal(false); }, 650);
      }
    } catch (_) {}
  }

  /* ================= 1-TAP INSTANT PHOTO FLOW & 3D MOBILE TILT / FLIP ================= */
  function ensureMagicDom() {
    // 1. 1-Tap Photo Banner inside #step-photo
    var stepPhoto = $("step-photo");
    if (stepPhoto && !$("magic-photo-banner")) {
      var banner = document.createElement("div");
      banner.id = "magic-photo-banner";
      banner.className = "magic-photo-banner";
      banner.hidden = true;
      banner.innerHTML = '<div class="magic-photo-banner-title" data-i18n="magicPhotoBannerTitle">' + tr("magicPhotoBannerTitle") + '</div>'
        + '<div class="magic-photo-banner-desc" data-i18n="magicPhotoBannerDesc">' + tr("magicPhotoBannerDesc") + '</div>';
      var lbl = stepPhoto.querySelector(".lbl");
      if (lbl && lbl.parentNode === stepPhoto && lbl.nextSibling) stepPhoto.insertBefore(banner, lbl.nextSibling);
      else stepPhoto.insertBefore(banner, stepPhoto.firstChild);
    }

    // 2. Direct 1-tap quick action bar right under stage-bar in #preview-panel
    var stageBar = document.querySelector(".stage-bar");
    if (stageBar && !$("open-tilt-btn")) {
      var tiltBtn = document.createElement("button");
      tiltBtn.type = "button";
      tiltBtn.className = "btn tilt-launch-btn";
      tiltBtn.id = "open-tilt-btn";
      tiltBtn.setAttribute("data-i18n", "btn3dTiltFlip");
      tiltBtn.textContent = tr("btn3dTiltFlip");
      tiltBtn.addEventListener("click", function () { open3DTiltModal(); });
      var envBtn = $("open-envelope-btn");
      if (envBtn && envBtn.nextSibling) stageBar.insertBefore(tiltBtn, envBtn.nextSibling);
      else stageBar.appendChild(tiltBtn);
    }
    if (stageBar && !$("magic-quick-bar")) {
      var qbar = document.createElement("div");
      qbar.id = "magic-quick-bar";
      qbar.className = "magic-quick-bar";
      qbar.hidden = true;
      qbar.innerHTML = '<button type="button" class="btn primary" id="magic-quick-dl-btn" data-i18n="magicQuickDlBtn">' + tr("magicQuickDlBtn") + '</button>'
        + '<button type="button" class="btn tilt-launch-btn" id="magic-quick-tilt-btn" data-i18n="magicQuickTiltBtn">' + tr("magicQuickTiltBtn") + '</button>';
      stageBar.parentNode.insertBefore(qbar, stageBar.nextSibling);
      $("magic-quick-dl-btn").addEventListener("click", function () { downloadPng(); });
      $("magic-quick-tilt-btn").addEventListener("click", function () { open3DTiltModal(); });
    }

    // 3. Cinema modal 3D Tilt button
    var cinemaSub = document.querySelector(".cinema-sub-actions");
    if (cinemaSub && !$("cinema-tilt-btn")) {
      var ctb = document.createElement("button");
      ctb.type = "button";
      ctb.className = "btn tilt-launch-btn";
      ctb.id = "cinema-tilt-btn";
      ctb.setAttribute("data-i18n", "cinemaTiltBtn");
      ctb.textContent = tr("cinemaTiltBtn");
      ctb.addEventListener("click", function () {
        if ($("cinema-modal")) $("cinema-modal").hidden = true;
        open3DTiltModal();
      });
      cinemaSub.appendChild(ctb);
    }

    // 4. Full-screen 3D Mobile Tilt Parallax & Front/Back 3D Flip Modal
    if (!$("tilt-modal")) {
      var m = document.createElement("div");
      m.className = "tilt-modal";
      m.id = "tilt-modal";
      m.hidden = true;
      m.innerHTML = '<div class="tilt-shell" role="dialog" aria-modal="true" aria-labelledby="tilt-badge">'
        + '<div class="tilt-top">'
        +   '<span class="tilt-badge" id="tilt-badge" data-i18n="tiltModalBadge">' + tr("tiltModalBadge") + '</span>'
        +   '<div class="tilt-top-right">'
        +     '<button type="button" class="tilt-music-btn" id="tilt-music-btn" aria-pressed="false" hidden>🔊 <span data-i18n="envMusicOn">' + tr("envMusicOn") + '</span></button>'
        +     '<button type="button" class="tilt-close-x" id="tilt-close-x" aria-label="Close">✕</button>'
        +   '</div>'
        + '</div>'
        + '<div class="tilt-wax-envelope" id="tilt-wax-envelope" hidden>'
        +   '<div class="wax-env-backdrop" aria-hidden="true"></div>'
        +   '<div class="wax-env-card" id="wax-env-card">'
        +     '<div class="wax-env-flap" id="wax-env-flap" aria-hidden="true"></div>'
        +     '<div class="wax-env-body">'
        +       '<div class="wax-env-eyebrow" data-i18n="envInvited">' + tr("envInvited") + '</div>'
        +       '<div class="wax-env-names" id="wax-env-names"></div>'
        +       '<div class="wax-env-meta" id="wax-env-meta"></div>'
        +       '<button type="button" class="wax-seal-btn" id="tilt-wax-seal-btn" aria-label="Tap to open invitation">'
        +         '<span class="wax-seal-coin" aria-hidden="true">✦</span>'
        +         '<span class="wax-seal-label" data-i18n="envTapOpen">' + tr("envTapOpen") + '</span>'
        +       '</button>'
        +     '</div>'
        +   '</div>'
        + '</div>'
        + '<div class="tilt-petal-shower" id="tilt-petal-shower" aria-hidden="true"></div>'
        + '<div class="tilt-mode-tabs" role="group" aria-label="3D Depth Mode">'
        +   '<button type="button" class="tilt-mode-btn" id="tilt-mode-text" data-tilt-mode="text-front" aria-pressed="true" data-i18n="tiltModeTextFront">' + tr("tiltModeTextFront") + '</button>'
        +   '<button type="button" class="tilt-mode-btn" id="tilt-mode-photo" data-tilt-mode="photo-front" aria-pressed="false" data-i18n="tiltModePhotoFront">' + tr("tiltModePhotoFront") + '</button>'
        +   '<button type="button" class="tilt-mode-btn" id="tilt-mode-flip" data-tilt-mode="flip-card" aria-pressed="false" data-i18n="tiltModeFlipCard">' + tr("tiltModeFlipCard") + '</button>'
        + '</div>'
        + '<div class="tilt-inv-countdown" id="tilt-inv-countdown" hidden></div>'
        + '<div class="tilt-stage mode-text-front" id="tilt-stage">'
        +   '<div class="tilt-card-3d" id="tilt-card-3d">'
        +     '<div class="tilt-layer tilt-layer-bg"><img id="tilt-bg-img" alt=""></div>'
        +     '<div class="tilt-layer tilt-layer-photo"><img id="tilt-photo-img" alt=""></div>'
        +     '<div class="tilt-layer tilt-layer-text">'
        +       '<div class="tilt-title-main" id="tilt-title-main">Happy Birthday</div>'
        +       '<div class="tilt-name-sub" id="tilt-name-sub"></div>'
        +       '<div class="tilt-msg-mini" id="tilt-msg-mini"></div>'
        +     '</div>'
        +     '<div class="tilt-layer tilt-layer-glare" id="tilt-glare"></div>'
        +   '</div>'
        +   '<div class="tilt-flip-wrap" id="tilt-flip-wrap">'
        +     '<div class="tilt-flip-inner" id="tilt-flip-inner">'
        +       '<div class="tilt-face tilt-face-front">'
        +         '<img class="tilt-face-bg" id="tilt-flip-front-bg" alt="">'
        +         '<div class="tilt-face-content">'
        +           '<div class="tilt-title-main" id="tilt-flip-title">Happy Birthday</div>'
        +           '<div class="tilt-name-sub" id="tilt-flip-name"></div>'
        +           '<div class="tilt-front-cue" id="tilt-front-cue" data-i18n="tiltFrontCue">' + tr("tiltFrontCue") + '</div>'
        +         '</div>'
        +       '</div>'
        +       '<div class="tilt-face tilt-face-back" id="tilt-face-back">'
        +         '<div class="tilt-back-default" id="tilt-back-default">'
        +           '<div class="tilt-back-photo-wrap"><img id="tilt-back-photo" alt=""></div>'
        +           '<div class="tilt-name-sub" id="tilt-back-name"></div>'
        +           '<div class="tilt-back-wish" id="tilt-back-wish"></div>'
        +           '<div class="tilt-back-from" id="tilt-back-from"></div>'
        +         '</div>'
        +         '<div class="tilt-back-schedule" id="tilt-back-schedule" hidden>'
        +           '<div class="inv-back-top">'
        +             '<div class="inv-back-ornament" aria-hidden="true">✦ ❖ ✦</div>'
        +             '<div class="inv-back-heading" id="inv-back-heading">EVENT SCHEDULE</div>'
        +             '<div class="inv-back-name" id="inv-back-name"></div>'
        +             '<div class="inv-back-divider" aria-hidden="true"></div>'
        +           '</div>'
        +           '<div class="inv-back-rows">'
        +             '<div class="inv-back-row" id="inv-back-row-dt" hidden><span class="inv-back-row-lbl" id="inv-back-dt-lbl"></span><span class="inv-back-row-val" id="inv-back-dt-val"></span></div>'
        +             '<div class="inv-back-row" id="inv-back-row-rec" hidden><span class="inv-back-row-lbl" id="inv-back-rec-lbl"></span><span class="inv-back-row-val" id="inv-back-rec-val"></span></div>'
        +             '<div class="inv-back-row" id="inv-back-row-venue" hidden><span class="inv-back-row-lbl" id="inv-back-venue-lbl"></span><span class="inv-back-row-val" id="inv-back-venue-val"></span></div>'
        +             '<div class="inv-back-row" id="inv-back-row-host" hidden><span class="inv-back-row-lbl" id="inv-back-host-lbl"></span><span class="inv-back-row-val" id="inv-back-host-val"></span></div>'
        +             '<div class="inv-back-row" id="inv-back-row-wish" hidden><span class="inv-back-row-lbl" id="inv-back-wish-lbl"></span><span class="inv-back-row-val" id="inv-back-wish-val"></span></div>'
        +           '</div>'
        +           '<div class="inv-back-footer" id="inv-back-footer">✦ POWERED BY WISHORA ✦</div>'
        +         '</div>'
        +       '</div>'
        +       '<div class="tilt-flip-glare" id="tilt-flip-glare" aria-hidden="true"></div>'
        +     '</div>'
        +   '</div>'
        + '</div>'
        + '<div class="tilt-drag-hint" id="tilt-drag-hint">' + tr("tiltDrag360Hint") + '</div>'
        + '<button type="button" class="tilt-inv-flip-pill" id="tilt-inv-flip-pill" hidden></button>'
        + '<div class="tilt-inv-rsvp-pop" id="tilt-inv-rsvp-pop" hidden></div>'
        + '<div class="tilt-inv-actions" id="tilt-inv-actions" hidden>'
        +   '<a class="tilt-inv-btn is-map" id="tilt-inv-map-btn" href="#" target="_blank" rel="noopener noreferrer" hidden></a>'
        +   '<button type="button" class="tilt-inv-btn" id="tilt-inv-cal-btn" hidden></button>'
        +   '<button type="button" class="tilt-inv-btn is-rsvp" id="tilt-inv-rsvp-btn" hidden></button>'
        +   '<a class="tilt-inv-btn" id="tilt-inv-call-btn" href="#" hidden></a>'
        + '</div>'
        + '<div class="tilt-hint" id="tilt-hint" data-i18n="tiltHint">' + tr("tiltHint") + '</div>'
        + '<div class="tilt-actions">'
        +   '<div class="tilt-actions-primary">'
        +     '<button type="button" class="btn primary tilt-dl-video-btn" id="tilt-dl-video-btn" data-i18n="tiltDownloadVideoBtn">' + tr("tiltDownloadVideoBtn") + '</button>'
        +     '<button type="button" class="btn tilt-dl-gif-btn" id="tilt-dl-gif-btn" data-i18n="tiltDownloadGifBtn">' + tr("tiltDownloadGifBtn") + '</button>'
        +     '<button type="button" class="btn tilt-wa-btn" id="tilt-wa-btn" data-i18n="tiltShareWaBtn">' + tr("tiltShareWaBtn") + '</button>'
        +   '</div>'
        +   '<button type="button" class="btn primary" id="tilt-flip-btn" data-i18n="tiltFlipBtn" hidden>' + tr("tiltFlipBtn") + '</button>'
        +   '<button type="button" class="btn" id="tilt-gyro-btn" data-i18n="tiltEnableGyro">' + tr("tiltEnableGyro") + '</button>'
        +   '<button type="button" class="btn" id="tilt-share-btn" data-i18n="tiltShareBtn">' + tr("tiltShareBtn") + '</button>'
        +   '<button type="button" class="btn btn-pro-mini wishora-pro-trigger" id="tilt-pro-btn" data-i18n="proBtn">' + tr("proBtn") + '</button>' + '<button type="button" class="btn" id="tilt-close-btn" data-i18n="envCloseBtn">' + tr("envCloseBtn") + '</button>'
        + '</div>'
        + '</div>';
      document.body.appendChild(m);
    }
  }

  function syncMagicUi() {
    ensureMagicDom();
    var t = currentTpl();
    var isM = !!(t && t.isMagic) && !document.querySelector(".simple-controls");
    var banner = $("magic-photo-banner");
    if (banner) {
      banner.hidden = !isM;
      var bt = banner.querySelector(".magic-photo-banner-title");
      var bd = banner.querySelector(".magic-photo-banner-desc");
      if (bt) bt.textContent = tr("magicPhotoBannerTitle");
      if (bd) bd.textContent = tr("magicPhotoBannerDesc");
    }
    var qbar = $("magic-quick-bar");
    if (qbar) {
      qbar.hidden = !isM;
      if ($("magic-quick-dl-btn")) $("magic-quick-dl-btn").textContent = tr("magicQuickDlBtn");
      if ($("magic-quick-tilt-btn")) $("magic-quick-tilt-btn").textContent = tr("magicQuickTiltBtn");
    }
    if ($("open-tilt-btn")) $("open-tilt-btn").textContent = tr("btn3dTiltFlip");
    if ($("cinema-tilt-btn")) $("cinema-tilt-btn").textContent = tr("cinemaTiltBtn");
  }

  function enterMagic1TapPhotoFlow(tpl) {
    // Auto background removal ON by default for 1-Tap 3D templates
    state.bgPref = "auto";
    if (tpl && tpl.hasBaked3DTitle) {
      state.messages[msgKey()] = "";
      var msgEl = $("message");
      if (msgEl) {
        msgEl.value = "";
        msgEl.placeholder = "Optional short message...";
      }
    }
    if (typeof syncBgUi === "function") syncBgUi();
    update();
    showStudioStep("step-photo", true);
    var maker = $("maker");
    if (maker) maker.scrollIntoView({ behavior: "smooth", block: "start" });
  }


  /* ---------- Smart Invitation Pack Helpers (Map · Countdown · Calendar · RSVP · 3D Back) ---------- */
  var smartInviteUserToggled = false;
  var invCountdownTimer = 0;

  function getInv() {
    if (!state.inv || typeof state.inv !== "object") {
      state.inv = { date: "", time: "", reception: "", venue: "", mapsUrl: "", host: "", phone: "" };
    }
    return state.inv;
  }

  function hasSmartInvite(inv) {
    inv = inv || getInv();
    return !!(
      (inv.date && inv.date.trim()) ||
      (inv.time && inv.time.trim()) ||
      (inv.reception && inv.reception.trim()) ||
      (inv.venue && inv.venue.trim()) ||
      (inv.mapsUrl && inv.mapsUrl.trim()) ||
      (inv.host && inv.host.trim()) ||
      (inv.phone && inv.phone.trim())
    );
  }

  function sanitizeHttpUrl(raw) {
    var s = String(raw || "").trim();
    if (!s) return "";
    try {
      var u = new URL(s);
      if (u.protocol === "http:" || u.protocol === "https:") return u.href;
    } catch (_) {}
    return "";
  }

  function sanitizePhone(raw) {
    var s = String(raw || "").trim();
    if (!s) return null;
    var hasPlus = s.charAt(0) === "+";
    var digits = s.replace(/[^0-9]/g, "");
    if (digits.length < 7 || digits.length > 16) return null;
    return { wa: digits, tel: (hasPlus ? "+" : "") + digits };
  }

  function buildMapsHref(inv) {
    inv = inv || getInv();
    var direct = sanitizeHttpUrl(inv.mapsUrl);
    if (direct) return direct;
    var v = String(inv.venue || "").trim();
    if (v) return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v);
    return "";
  }

  function parseEventLocalDate(dateStr, timeStr) {
    var ds = String(dateStr || "").trim();
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ds);
    if (!m) return null;
    var y = Number(m[1]), mo = Number(m[2]) - 1, d = Number(m[3]);
    var hh = 9, mm = 0;
    var tm = /^(\d{1,2}):(\d{2})$/.exec(String(timeStr || "").trim());
    if (tm) {
      hh = Math.max(0, Math.min(23, Number(tm[1])));
      mm = Math.max(0, Math.min(59, Number(tm[2])));
    }
    var dt = new Date(y, mo, d, hh, mm, 0, 0);
    return isNaN(dt.getTime()) ? null : dt;
  }

  function formatInvDateTime(dateStr, timeStr) {
    var dt = parseEventLocalDate(dateStr, timeStr);
    if (!dt) return String(timeStr || "").trim();
    var locMap = { en: "en-IN", ta: "ta-IN", hi: "hi-IN", te: "te-IN", ml: "ml-IN", kn: "kn-IN" };
    var loc = locMap[state.lang] || "en-IN";
    var datePart = "";
    try {
      datePart = new Intl.DateTimeFormat(loc, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(dt);
    } catch (_) {
      datePart = dateStr;
    }
    if (timeStr && /^\d{1,2}:\d{2}$/.test(timeStr.trim())) {
      var timePart = "";
      try {
        timePart = new Intl.DateTimeFormat(loc, { hour: "numeric", minute: "2-digit", hour12: true }).format(dt);
      } catch (_) {
        timePart = timeStr.trim();
      }
      return datePart + " · " + timePart;
    }
    return datePart;
  }

  function icsEscape(s) {
    return String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }

  function toIcsLocalStamp(dt) {
    function p2(n) { return (n < 10 ? "0" : "") + n; }
    return "" + dt.getFullYear() + p2(dt.getMonth() + 1) + p2(dt.getDate()) + "T" + p2(dt.getHours()) + p2(dt.getMinutes()) + "00";
  }

  function downloadSmartInviteIcs() {
    var inv = getInv();
    var start = parseEventLocalDate(inv.date, inv.time);
    if (!start) return;
    var end = new Date(start.getTime() + 3 * 3600 * 1000);
    var occ = currentOcc();
    var title = ((occ && occ.title) || "Event Invitation") + (state.to && state.to.trim() ? " – " + state.to.trim() : "");
    var mapsHref = buildMapsHref(inv);
    var descParts = [];
    if (inv.reception && inv.reception.trim()) descParts.push(inv.reception.trim());
    if (inv.host && inv.host.trim()) descParts.push("Invited by: " + inv.host.trim());
    if (currentMessage() && currentMessage().trim()) descParts.push(currentMessage().trim());
    if (mapsHref) descParts.push("Google Maps: " + mapsHref);
    var ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wishora by JMR Apps//Smart Invitation//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:wishora-" + Date.now() + "@wishora.jmrapps.com",
      "DTSTAMP:" + toIcsLocalStamp(new Date()),
      "DTSTART:" + toIcsLocalStamp(start),
      "DTEND:" + toIcsLocalStamp(end),
      "SUMMARY:" + icsEscape(title),
      inv.venue && inv.venue.trim() ? "LOCATION:" + icsEscape(inv.venue.trim()) : "",
      descParts.length ? "DESCRIPTION:" + icsEscape(descParts.join("\n")) : "",
      "END:VEVENT",
      "END:VCALENDAR"
    ].filter(Boolean).join("\r\n");
    var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "wishora-save-the-date.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (_) {} }, 5000);
  }

  function isInvitationContext() {
    var sec = state.section || "";
    var occ = (state.occ && state.occ[sec]) || "";
    var tplId = String(state.template || "").toLowerCase();
    if (sec === "invite" || sec === "birthday" || sec === "anniversary") return true;
    if (/wedding|engagement|housewarming|naming|babyshower|valaikappu|earpiercing|cradle|bday|birthday|anniv|reception/.test(occ + " " + tplId)) return true;
    return false;
  }

  function syncSmartInvitePanelOpenState() {
    var panel = $("smart-invite-panel");
    if (!panel || smartInviteUserToggled) return;
    /* Simple editor: always start collapsed so users are never hit with 7 fields at once */
    if (panel.closest(".simple-controls") && document.querySelector(".simple-two-actions")) { panel.open = false; return; }
    panel.open = isInvitationContext() || hasSmartInvite(getInv());
  }

  function syncSmartInviteInputsFromState() {
    var inv = getInv();
    if ($("inv-date")) $("inv-date").value = inv.date || "";
    if ($("inv-time")) $("inv-time").value = inv.time || "";
    if ($("inv-reception")) $("inv-reception").value = inv.reception || "";
    if ($("inv-venue")) $("inv-venue").value = inv.venue || "";
    if ($("inv-maps")) $("inv-maps").value = inv.mapsUrl || "";
    if ($("inv-host")) $("inv-host").value = inv.host || "";
    if ($("inv-phone")) $("inv-phone").value = inv.phone || "";
  }

  function applyInvFromQuery(qp) {
    if (!qp) return;
    var inv = getInv();
    var map = { ed: "date", et: "time", er: "reception", ev: "venue", em: "mapsUrl", ep: "host", eh: "phone" };
    Object.keys(map).forEach(function (k) {
      var val = qp.get(k);
      if (val && typeof val === "string") {
        inv[map[k]] = k === "em" ? sanitizeHttpUrl(val) : val.slice(0, 200);
      }
    });
    if (inv.date || inv.time) state.when = formatInvDateTime(inv.date, inv.time);
    if (inv.venue) state.place = inv.venue;
    if (inv.host) state.from = inv.host;
    syncSmartInviteInputsFromState();
  }

  function ensureSmartInvitePanel() {
    if ($("smart-invite-panel")) return;
    var anchor = document.querySelector(".simple-inputs-block");
    if (!anchor || !anchor.parentNode) return;
    var d = document.createElement("details");
    d.className = "smart-invite-panel";
    d.id = "smart-invite-panel";
    d.innerHTML = '<summary class="smart-invite-summary">'
      + '<span class="smart-invite-summary-title" data-i18n="smartInviteTitle">' + tr("smartInviteTitle") + '</span>'
      + '<span class="smart-invite-summary-sub" data-i18n="smartInviteSub">' + tr("smartInviteSub") + '</span>'
      + '</summary>'
      + '<div class="smart-invite-body">'
      + '<div class="smart-invite-grid-2">'
      +   '<div class="field"><label for="inv-date" data-i18n="invDateLbl">' + tr("invDateLbl") + '</label><input type="date" id="inv-date"></div>'
      +   '<div class="field"><label for="inv-time" data-i18n="invTimeLbl">' + tr("invTimeLbl") + '</label><input type="time" id="inv-time"></div>'
      + '</div>'
      + '<div class="field"><label for="inv-reception" data-i18n="invReceptionLbl">' + tr("invReceptionLbl") + '</label><input type="text" id="inv-reception" maxlength="100"></div>'
      + '<div class="field"><label for="inv-venue" data-i18n="invVenueLbl">' + tr("invVenueLbl") + '</label><input type="text" id="inv-venue" maxlength="160"></div>'
      + '<div class="field"><label for="inv-maps" data-i18n="invMapsLbl">' + tr("invMapsLbl") + '</label><input type="url" id="inv-maps" maxlength="300"><div class="smart-invite-hint" data-i18n="invMapsHint">' + tr("invMapsHint") + '</div></div>'
      + '<div class="smart-invite-grid-2">'
      +   '<div class="field"><label for="inv-host" data-i18n="invHostLbl">' + tr("invHostLbl") + '</label><input type="text" id="inv-host" maxlength="100"></div>'
      +   '<div class="field"><label for="inv-phone" data-i18n="invPhoneLbl">' + tr("invPhoneLbl") + '</label><input type="tel" id="inv-phone" maxlength="24"></div>'
      + '</div>'
      + '</div>';
    anchor.parentNode.insertBefore(d, anchor.nextSibling);
  }

  function wireSmartInviteInputs() {
    ensureSmartInvitePanel();
    var panel = $("smart-invite-panel");
    if (panel) {
      var sum = panel.querySelector("summary");
      if (sum) sum.addEventListener("click", function () { smartInviteUserToggled = true; });
    }
    var bindings = [
      ["inv-date", "date"],
      ["inv-time", "time"],
      ["inv-reception", "reception"],
      ["inv-venue", "venue"],
      ["inv-maps", "mapsUrl"],
      ["inv-host", "host"],
      ["inv-phone", "phone"]
    ];
    bindings.forEach(function (pair) {
      var el = $(pair[0]);
      if (!el || el.__invWired) return;
      el.__invWired = true;
      el.addEventListener("input", function (e) {
        var inv = getInv();
        inv[pair[1]] = String(e.target.value || "").trim();
        if (pair[1] === "date" || pair[1] === "time") {
          state.when = formatInvDateTime(inv.date, inv.time);
          if ($("when")) $("when").value = state.when;
        } else if (pair[1] === "venue") {
          state.place = inv.venue;
          if ($("place")) $("place").value = state.place;
        } else if (pair[1] === "host") {
          state.from = inv.host;
          if ($("from")) $("from").value = state.from;
        }
        if (tiltState.open) populateSmartInviteTiltUi();
      });
    });
  }

  function updateInvCountdownPill() {
    var pill = $("tilt-inv-countdown");
    if (!pill) return;
    var inv = getInv();
    var target = parseEventLocalDate(inv.date, inv.time);
    if (!hasSmartInvite(inv) || !target) {
      pill.hidden = true;
      return;
    }
    var now = new Date();
    var diff = target.getTime() - now.getTime();
    var sameDay = now.getFullYear() === target.getFullYear() && now.getMonth() === target.getMonth() && now.getDate() === target.getDate();
    if (diff <= 0) {
      if (sameDay) {
        pill.textContent = tr("invCountdownToday");
        pill.hidden = false;
      } else {
        pill.hidden = true;
      }
      return;
    }
    var totalSec = Math.floor(diff / 1000);
    var d = Math.floor(totalSec / 86400);
    var h = Math.floor((totalSec % 86400) / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    function p2(n) { return (n < 10 ? "0" : "") + n; }
    var parts = [];
    if (d > 0) parts.push(d + tr("invUnitD"));
    parts.push(p2(h) + tr("invUnitH"));
    parts.push(p2(m) + tr("invUnitM"));
    parts.push(p2(s) + tr("invUnitS"));
    pill.textContent = "⏳ " + parts.join(" · ") + " " + tr("invCountdownToGo");
    pill.hidden = false;
  }

  function stopInvCountdownTimer() {
    if (invCountdownTimer) { clearInterval(invCountdownTimer); invCountdownTimer = 0; }
  }

  function populateSmartInviteTiltUi() {
    var inv = getInv();
    var active = hasSmartInvite(inv);
    var modal = $("tilt-modal");
    if (modal) modal.classList.toggle("has-smart-invite", active);

    var backFace = $("tilt-face-back");
    var backDef = $("tilt-back-default");
    var backSch = $("tilt-back-schedule");
    var flipPill = $("tilt-inv-flip-pill");
    var actBar = $("tilt-inv-actions");
    var rsvpPop = $("tilt-inv-rsvp-pop");

    if (!active) {
      if (backFace) backFace.classList.remove("has-smart-schedule");
      if (backDef) backDef.hidden = false;
      if (backSch) backSch.hidden = true;
      if (flipPill) flipPill.hidden = true;
      if (actBar) actBar.hidden = true;
      if (rsvpPop) rsvpPop.hidden = true;
      if ($("tilt-inv-countdown")) $("tilt-inv-countdown").hidden = true;
      stopInvCountdownTimer();
      syncTiltParallaxBack();
      return;
    }

    if (backFace) backFace.classList.add("has-smart-schedule");
    if (backDef) backDef.hidden = true;
    if (backSch) backSch.hidden = false;

    var occ = currentOcc();
    var titleTxt = (occ && occ.title) || tr("invBackHeading");
    var nameTxt = (state.to || "").trim();
    var msgTxt = (currentMessage() || "").trim();
    var dtTxt = formatInvDateTime(inv.date, inv.time);

    if ($("inv-back-heading")) $("inv-back-heading").textContent = titleTxt.toUpperCase();
    if ($("inv-back-name")) $("inv-back-name").textContent = nameTxt || titleTxt;
    if ($("inv-back-footer")) $("inv-back-footer").textContent = "✦ " + tr("invBackFooter") + " ✦";

    function setBackRow(rowId, lblId, valId, lblTxt, valTxt) {
      var row = $(rowId);
      if (!row) return;
      var v = String(valTxt || "").trim();
      row.hidden = !v;
      if (v) {
        if ($(lblId)) $(lblId).textContent = lblTxt;
        if ($(valId)) $(valId).textContent = v;
      }
    }
    setBackRow("inv-back-row-dt", "inv-back-dt-lbl", "inv-back-dt-val", "📅 " + tr("invBackDateLbl"), dtTxt);
    setBackRow("inv-back-row-rec", "inv-back-rec-lbl", "inv-back-rec-val", "✨ " + tr("invBackReceptionLbl"), inv.reception);
    setBackRow("inv-back-row-venue", "inv-back-venue-lbl", "inv-back-venue-val", "📍 " + tr("invBackVenueLbl"), inv.venue);
    setBackRow("inv-back-row-host", "inv-back-host-lbl", "inv-back-host-val", "🙏 " + tr("invBackHostLbl"), inv.host);
    setBackRow("inv-back-row-wish", "inv-back-wish-lbl", "inv-back-wish-val", "💌 " + tr("invBackNoteLbl"), msgTxt);

    if (flipPill) {
      flipPill.hidden = false;
      flipPill.textContent = tiltState.flipped ? tr("invFlipFront") : tr("invFlipSchedule");
    }

    var mapHref = buildMapsHref(inv);
    var phoneObj = sanitizePhone(inv.phone);
    var hasDate = !!parseEventLocalDate(inv.date, inv.time);

    var mapBtn = $("tilt-inv-map-btn");
    var calBtn = $("tilt-inv-cal-btn");
    var rsvpBtn = $("tilt-inv-rsvp-btn");
    var callBtn = $("tilt-inv-call-btn");

    if (mapBtn) {
      mapBtn.hidden = !mapHref;
      if (mapHref) { mapBtn.href = mapHref; mapBtn.textContent = tr("invBtnMap"); }
    }
    if (calBtn) {
      calBtn.hidden = !hasDate;
      calBtn.textContent = tr("invBtnSaveDate");
    }
    if (rsvpBtn) {
      rsvpBtn.hidden = !phoneObj;
      rsvpBtn.textContent = tr("invBtnRsvp");
    }
    if (callBtn) {
      callBtn.hidden = !phoneObj;
      if (phoneObj) { callBtn.href = "tel:" + phoneObj.tel; callBtn.textContent = tr("invBtnCall"); }
    }
    if (actBar) actBar.hidden = !(mapHref || hasDate || phoneObj);

    if (rsvpPop) {
      rsvpPop.hidden = true;
      rsvpPop.textContent = "";
      if (phoneObj) {
        var lbl = document.createElement("span");
        lbl.className = "tilt-inv-rsvp-lbl";
        lbl.textContent = tr("invRsvpPrompt");
        rsvpPop.appendChild(lbl);
        var eventLabel = (nameTxt ? nameTxt + " – " : "") + titleTxt + (inv.venue ? " @ " + inv.venue : "");
        ["1", "2", "3", "4+"].forEach(function (cnt) {
          var a = document.createElement("a");
          a.className = "tilt-inv-rsvp-chip";
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          var msg = tr("invRsvpMsg").replace("{event}", eventLabel).replace("{guests}", cnt + (cnt === "1" ? " guest" : " guests"));
          a.href = "https://wa.me/" + phoneObj.wa + "?text=" + encodeURIComponent(msg);
          a.textContent = cnt;
          rsvpPop.appendChild(a);
        });
      }
    }

    updateInvCountdownPill();
    stopInvCountdownTimer();
    if (hasDate) {
      invCountdownTimer = setInterval(updateInvCountdownPill, 1000);
    }
    syncTiltParallaxBack();
  }

  /* ---------- Interactive 3D Mobile Tilt Parallax & Flip Controller ---------- */
  var tiltState = {
    open: false,
    mode: "text-front",
    flipped: false,
    rx: 0, ry: 0,
    targetRx: 0, targetRy: 0,
    gyroOn: false,
    dragging: false,
    dragStartX: 0,
    rafId: 0,
    /* Free 360° hand-drag rotation */
    phase: "idle",          // idle | drag | coast | settle | anim
    faceRy: 0,              // settled face angle (multiple of 180)
    velY: 0, velX: 0,       // deg per 60fps frame
    lastMoveT: 0,
    lastFrameT: 0,
    dragStartY: 0,
    dragBaseRx: 0,
    moved: 0,
    downT: 0,
    pointerId: null,
    animFrom: 0, animTo: 0, animStart: 0, animDur: 720,
    gyroRy: 0, gyroRx: 0,
    settleTarget: 0
  };

  var TILT_DEG_PER_PX = 180 / 200;   // ~200px thumb swipe = 180° (Front -> Back)
  var TILT_RX_PER_PX = 0.22;

  function tiltIsBackAngle(a) {
    var m = ((a % 360) + 360) % 360;
    return m > 90 && m < 270;
  }

  function syncTiltFlipUi() {
    var back = tiltIsBackAngle(tiltState.faceRy);
    tiltState.flipped = back;
    var stage = $("tilt-stage");
    if (stage) stage.classList.toggle("is-flipped", back);
    var pill = $("tilt-inv-flip-pill");
    if (pill && !pill.hidden) pill.textContent = back ? tr("invFlipFront") : tr("invFlipSchedule");
  }

  function applyTiltCardTransform() {
    var t = "rotateX(" + tiltState.rx.toFixed(2) + "deg) rotateY(" + tiltState.ry.toFixed(2) + "deg)";
    var card = $("tilt-card-3d");
    if (card) card.classList.toggle("spin-back-facing", tiltIsBackAngle(tiltState.ry));
    var inner = $("tilt-flip-inner");
    if (card) card.style.transform = t;
    if (inner) inner.style.transform = t;
  }

  function resetTiltSpin() {
    tiltState.rx = 0; tiltState.ry = 0;
    tiltState.targetRx = 0; tiltState.targetRy = 0;
    tiltState.faceRy = 0;
    tiltState.phase = "idle";
    tiltState.velY = 0; tiltState.velX = 0;
    tiltState.dragging = false;
    tiltState.gyroRy = 0; tiltState.gyroRx = 0;
    tiltState.lastFrameT = 0;
    syncTiltFlipUi();
    applyTiltCardTransform();
  }

  /* Smoothly turn the card by +180° (Front -> Back or Back -> Front). */
  function flipTiltCard180() {
    var base = tiltState.faceRy;
    if (tiltState.phase === "anim") base = tiltState.animTo;
    else if (tiltState.phase === "settle") base = tiltState.settleTarget;
    else if (tiltState.phase === "coast" || tiltState.phase === "drag") base = Math.round(tiltState.ry / 180) * 180;
    tiltState.animFrom = tiltState.ry;
    tiltState.animTo = base + 180;
    tiltState.animStart = performance.now();
    tiltState.faceRy = tiltState.animTo;
    tiltState.phase = "anim";
    tiltState.velY = 0; tiltState.velX = 0;
    syncTiltFlipUi();
  }

  function syncTiltParallaxBack() {
    var src = $("tilt-face-back");
    var card = $("tilt-card-3d");
    if (!src || !card) return;
    var clone = $("tilt-parallax-back");
    if (!clone) {
      clone = src.cloneNode(true);
      clone.id = "tilt-parallax-back";
      Array.prototype.forEach.call(clone.querySelectorAll("[id]"), function (el) { el.removeAttribute("id"); });
      card.appendChild(clone);
    } else {
      var fresh = src.cloneNode(true);
      clone.innerHTML = fresh.innerHTML;
      Array.prototype.forEach.call(clone.querySelectorAll("[id]"), function (el) { el.removeAttribute("id"); });
    }
    clone.className = src.className + " tilt-parallax-back";
  }

  function setTiltMode(mode) {
    if (mode !== "text-front" && mode !== "photo-front" && mode !== "flip-card") mode = "text-front";
    tiltState.mode = mode;
    tiltState.flipped = false;
    var stage = $("tilt-stage");
    if (stage) {
      stage.classList.remove("mode-text-front", "mode-photo-front", "mode-flip-card", "is-flipped");
      stage.classList.add("mode-" + mode);
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-tilt-mode]"), function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-tilt-mode") === mode ? "true" : "false");
    });
    if ($("tilt-flip-btn")) $("tilt-flip-btn").hidden = (mode !== "flip-card");
    if ($("tilt-hint")) $("tilt-hint").textContent = mode === "flip-card" ? tr("tiltFlipHint") : tr("tiltHint");
  }

  function renderTiltBackdropDataUrl(tpl) {
    if (tpl && tpl.bgImg) return tpl.bgImg;
    // For non-magic templates, render a crisp backdrop snapshot without photo/text
    var c = document.createElement("canvas");
    c.width = 450; c.height = 800;
    var ctx = c.getContext("2d");
    var g = ctx.createRadialGradient(225, 220, 20, 225, 400, 620);
    g.addColorStop(0, (tpl && tpl.card1) || "#2a164a");
    g.addColorStop(1, (tpl && tpl.bg2) || "#0a0714");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 450, 800);
    return c.toDataURL("image/jpeg", 0.85);
  }

  var tiltFrameToken = 0;
  function applyTiltPhotoFraming(pImg, photoUrl, tpl) {
    var token = ++tiltFrameToken;
    var layer = pImg.parentNode;
    pImg.classList.remove("tilt-framed-medallion", "tilt-framed-cutout");
    if (layer && layer.classList) layer.classList.remove("tilt-cutout-layer");
    window.__wishoraTiltApi.load(photoUrl).then(function (img) {
      if (token !== tiltFrameToken || !img || tiltPhotoHidden()) return;
      try {
        if (tpl && tpl.isFestiveSpecial) {
          pImg.src = window.__wishoraTiltApi.medallion(img).toDataURL("image/png");
          pImg.classList.add("tilt-framed-medallion");
          pImg.style.filter = "drop-shadow(0 10px 18px rgba(0,0,0,0.55))";
        } else {
          var tp = window.__wishoraTiltApi.portrait(img);
          if (!tp.cutout && state.upload && photoUrl === state.upload && window.WishoraPhotoStudio3D) {
            window.WishoraPhotoStudio3D.processDomImage(pImg, tpl);
          }
          if (tp.cutout) {
            pImg.src = tp.canvas.toDataURL("image/png");
            pImg.classList.add("tilt-framed-cutout");
            if (layer && layer.classList) layer.classList.add("tilt-cutout-layer");
          }
        }
      } catch (_) {}
    });
  }

  function tiltPhotoHidden() {
    return !!state.hidePhoto || (state.upload === null && state.photo === "none");
  }

  function populateTiltModal() {
    ensureMagicDom();
    var tpl = currentTpl();
    var occ = currentOcc();
    var modal = $("tilt-modal");
    if (!modal) return;
    setTimeout(function () { if (window.WishoraVisitingCard) { try { window.WishoraVisitingCard.syncTilt(); } catch (_) {} } }, 0);
    modal.classList.toggle("is-holo", !!(tpl && tpl.magicStyle === "holographic"));

    var bgUrl = renderTiltBackdropDataUrl(tpl);
    if ($("tilt-bg-img")) $("tilt-bg-img").src = bgUrl;
    if ($("tilt-flip-front-bg")) $("tilt-flip-front-bg").src = bgUrl;

    var photoUrl = tiltPhotoHidden() ? "" : (state.upload || (state.photo !== "none" ? samplePhotoSrc(state.photo) : ""));
    var tiltProfile = getSceneLightProfile(tpl);
    var tiltFilter = (tiltProfile && tiltProfile.filter) || "";
    var tiltRimGlow = (tiltProfile && tiltProfile.rimLight && tiltProfile.rimLight[0]) ? tiltProfile.rimLight[0].color : "rgba(255, 206, 112, 0.35)";
    var pImg = $("tilt-photo-img");
    if (pImg) {
      if (photoUrl) {
        pImg.src = photoUrl;
        pImg.hidden = false;
        pImg.style.filter = (tiltFilter ? tiltFilter + " " : "") + "drop-shadow(0 0 18px " + tiltRimGlow + ")";
        applyTiltPhotoFraming(pImg, photoUrl, tpl);
      } else {
        pImg.classList.remove("tilt-framed-medallion", "tilt-framed-cutout");
        var pl0 = pImg.parentNode; if (pl0 && pl0.classList) pl0.classList.remove("tilt-cutout-layer");
        pImg.removeAttribute("src");
        pImg.hidden = true;
        pImg.style.filter = "";
      }
    }
    var bpImg = $("tilt-back-photo");
    if (bpImg) {
      bpImg.src = photoUrl || bgUrl;
      bpImg.style.filter = tiltFilter;
      if (photoUrl && state.upload && photoUrl === state.upload && window.WishoraPhotoStudio3D) {
        (function (el, src) {
          var im = new Image();
          im.onload = function () {
            if (el.getAttribute("src") !== src && el.getAttribute("data-studio3d-orig") !== src) return;
            try {
              im._wishoraCustomerPhoto = true;
              var S = window.WishoraPhotoStudio3D;
              if (S.getMode() === "original") return;
              S.setTemplate(currentTpl());
              var w = im.naturalWidth, h = im.naturalHeight, side = Math.min(w, h);
              var c = document.createElement("canvas");
              c.width = 600; c.height = 750;
              var cx = c.getContext("2d");
              var k = Math.max(600 / w, 750 / h);
              cx.drawImage(im, (600 - w * k) / 2, (750 - h * k) / 2, w * k, h * k);
              S.overlay(cx, im, 0, 0, 600, 750, {});
              el.src = c.toDataURL("image/jpeg", 0.9);
              el.setAttribute("data-studio3d-orig", src);
            } catch (_) {}
          };
          im.src = src;
        })(bpImg, photoUrl);
      }
    }

    var titleTxt = (occ && occ.title) || "Happy Birthday";
    var nameTxt = (state.to || "").trim();
    var msgTxt = (currentMessage() || "").trim();
    var fromTxt = (state.from || "").trim();

    if ($("tilt-title-main")) $("tilt-title-main").textContent = titleTxt;
    if ($("tilt-name-sub")) $("tilt-name-sub").textContent = nameTxt;
    if ($("tilt-msg-mini")) $("tilt-msg-mini").textContent = msgTxt;

    if ($("tilt-flip-title")) $("tilt-flip-title").textContent = titleTxt;
    if ($("tilt-flip-name")) $("tilt-flip-name").textContent = nameTxt;
    if ($("tilt-back-name")) $("tilt-back-name").textContent = nameTxt || titleTxt;
    if ($("tilt-back-wish")) $("tilt-back-wish").textContent = msgTxt;
    if ($("tilt-back-from")) $("tilt-back-from").textContent = fromTxt ? (/^(with love|அன்புடன்|सप्रेम|ప్రేమతో|സ്നേഹത്തോടെ|ಪ್ರೀತಿಯಿಂದ)/i.test(fromTxt) ? fromTxt : (tr("tiltBackLabel") + " · " + fromTxt)) : tr("tiltBackLabel");

    // Refresh localized labels
    if ($("tilt-badge")) $("tilt-badge").textContent = tr("tiltModalBadge");
    if ($("tilt-mode-text")) $("tilt-mode-text").textContent = tr("tiltModeTextFront");
    if ($("tilt-mode-photo")) $("tilt-mode-photo").textContent = tr("tiltModePhotoFront");
    if ($("tilt-mode-flip")) $("tilt-mode-flip").textContent = tr("tiltModeFlipCard");
    if ($("tilt-flip-btn")) $("tilt-flip-btn").textContent = tr("tiltFlipBtn");
    if ($("tilt-front-cue")) $("tilt-front-cue").textContent = tr("tiltFrontCue");
    if ($("tilt-dl-video-btn") && !$("tilt-dl-video-btn").disabled) $("tilt-dl-video-btn").textContent = tr("tiltDownloadVideoBtn");
    if ($("tilt-dl-gif-btn") && !$("tilt-dl-gif-btn").disabled) $("tilt-dl-gif-btn").textContent = tr("tiltDownloadGifBtn");
    if ($("tilt-wa-btn") && !$("tilt-wa-btn").disabled) $("tilt-wa-btn").textContent = tr("tiltShareWaBtn");
    if ($("tilt-share-btn")) $("tilt-share-btn").textContent = tr("tiltShareBtn");
    if ($("tilt-close-btn")) $("tilt-close-btn").textContent = tr("envCloseBtn");
    if ($("tilt-gyro-btn")) $("tilt-gyro-btn").textContent = tiltState.gyroOn ? tr("tiltGyroActive") : tr("tiltEnableGyro");
    if ($("tilt-drag-hint")) $("tilt-drag-hint").textContent = tr("tiltDrag360Hint");
    populateSmartInviteTiltUi();
    syncTiltParallaxBack();
  }

  function tickTilt3D(now) {
    if (!tiltState.open) { tiltState.rafId = 0; return; }
    now = now || performance.now();
    var dtMs = tiltState.lastFrameT ? (now - tiltState.lastFrameT) : 16.67;
    tiltState.lastFrameT = now;
    var f = Math.max(0.25, Math.min(3, dtMs / 16.67)); // frames elapsed (60fps units)
    var glare = $("tilt-glare");
    var phase = tiltState.phase;

    if (phase === "entrance") {
      stepSpinRiseEntrance(now);
    } else if (phase === "drag") {
      // Locked to the finger: transform already applied in pointermove.
    } else if (phase === "coast") {
      tiltState.ry += tiltState.velY * f;
      tiltState.rx += tiltState.velX * f;
      var damp = Math.pow(0.92, f);
      tiltState.velY *= damp;
      tiltState.velX *= damp;
      tiltState.rx = Math.max(-35, Math.min(35, tiltState.rx));
      if (Math.abs(tiltState.velY) < 0.45) {
        tiltState.settleTarget = Math.round(tiltState.ry / 180) * 180;
        tiltState.phase = "settle";
      }
    } else if (phase === "settle") {
      var k = 1 - Math.pow(1 - 0.12, f);
      tiltState.ry += (tiltState.settleTarget - tiltState.ry) * k;
      tiltState.rx += (0 - tiltState.rx) * k;
      if (Math.abs(tiltState.settleTarget - tiltState.ry) < 0.15 && Math.abs(tiltState.rx) < 0.15) {
        tiltState.ry = tiltState.settleTarget;
        tiltState.rx = 0;
        tiltState.faceRy = tiltState.settleTarget;
        tiltState.phase = "idle";
        syncTiltFlipUi();
      }
    } else if (phase === "anim") {
      var t = Math.min(1, (now - tiltState.animStart) / tiltState.animDur);
      // silky ease with a tiny spring overshoot
      var c1 = 1.12, c3 = c1 + 1;
      var e = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      tiltState.ry = tiltState.animFrom + (tiltState.animTo - tiltState.animFrom) * e;
      tiltState.rx += (0 - tiltState.rx) * (1 - Math.pow(1 - 0.12, f));
      if (t >= 1) {
        tiltState.ry = tiltState.animTo;
        tiltState.rx = 0;
        tiltState.faceRy = tiltState.animTo;
        tiltState.phase = "idle";
        syncTiltFlipUi();
      }
    } else {
      // Idle: gentle sway / gyro oscillates AROUND the currently visible face.
      var s = now * 0.0014;
      if (tiltState.gyroOn) {
        tiltState.targetRy = tiltState.faceRy + tiltState.gyroRy;
        tiltState.targetRx = tiltState.gyroRx;
      } else {
        tiltState.targetRy = tiltState.faceRy + Math.sin(s) * 11;
        tiltState.targetRx = Math.cos(s * 0.8) * 7;
      }
      var kl = 1 - Math.pow(1 - 0.14, f);
      tiltState.rx += (tiltState.targetRx - tiltState.rx) * kl;
      tiltState.ry += (tiltState.targetRy - tiltState.ry) * kl;
    }
    applyTiltCardTransform();
    var gx = 50 + 42 * Math.sin(tiltState.ry * Math.PI / 180) + tiltState.ry * 0.0;
    var gy = 35 - tiltState.rx * 2.2;
    var glareTargets = [glare, $("tilt-flip-glare")];
    for (var gi = 0; gi < glareTargets.length; gi++) {
      if (!glareTargets[gi]) continue;
      glareTargets[gi].style.setProperty("--gx", gx.toFixed(1) + "%");
      glareTargets[gi].style.setProperty("--gy", gy.toFixed(1) + "%");
    }
    tiltState.rafId = requestAnimationFrame(tickTilt3D);
  }

  function handleDeviceOrientation(ev) {
    if (!tiltState.open || !tiltState.gyroOn) return;
    if (ev.gamma == null && ev.beta == null) return;
    var g = Math.max(-35, Math.min(35, ev.gamma || 0));
    var b = Math.max(-35, Math.min(35, (ev.beta || 45) - 45));
    tiltState.gyroRy = (g / 35) * 20;
    tiltState.gyroRx = -(b / 35) * 16;
  }

  function enablePhoneTiltGyro() {
    var btn = $("tilt-gyro-btn");
    function startListening() {
      tiltState.gyroOn = true;
      window.addEventListener("deviceorientation", handleDeviceOrientation, true);
      if (btn) btn.textContent = tr("tiltGyroActive");
    }
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      DeviceOrientationEvent.requestPermission().then(function (res) {
        if (res === "granted") startListening();
      }).catch(function () {});
    } else if (typeof DeviceOrientationEvent !== "undefined") {
      startListening();
    }
  }


  /* ---------- Recipient grand entrance: 360° Spin + Rise (?s=<id>&reveal=tilt) ---------- */
  var spinRise = { pending: false, active: false, start: 0, dur: 2400, reduced: false, played: false };

  function spinRiseReducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (_) { return false; }
  }
  function spinRiseEnvelopeBlocking() {
    var env = $("tilt-wax-envelope");
    return !!(env && !env.hidden);
  }
  function clearSpinRiseStage() {
    var stage = $("tilt-stage");
    if (stage) {
      stage.style.transform = "";
      stage.style.opacity = "";
      stage.style.willChange = "";
      stage.classList.remove("spin-rise-active");
    }
    var fx = $("spin-rise-fx");
    if (fx && fx.parentNode) fx.parentNode.removeChild(fx);
  }
  function spawnSpinRiseSparkles() {
    var modal = $("tilt-modal");
    var stage = $("tilt-stage");
    if (!modal || $("spin-rise-fx")) return;
    var fx = document.createElement("div");
    fx.id = "spin-rise-fx";
    fx.className = "spin-rise-fx";
    fx.setAttribute("aria-hidden", "true");
    if (stage) {
      var mr = modal.getBoundingClientRect();
      var sr = stage.getBoundingClientRect();
      // Stage may be mid-transform; use layout centre of the modal instead.
      fx.style.left = "50%";
      fx.style.top = "46%";
    }
    var html = '<span class="spin-rise-glow"></span><span class="spin-rise-ring"></span>';
    for (var i = 0; i < 26; i++) {
      var ang = (i / 26) * Math.PI * 2 + (i % 2) * 0.12;
      var dist = 90 + (i % 5) * 26;
      html += '<span class="spin-rise-spark' + (i % 3 === 0 ? " is-star" : "") + '" style="--dx:' +
        (Math.cos(ang) * dist).toFixed(1) + 'px;--dy:' + (Math.sin(ang) * dist * 1.25).toFixed(1) +
        'px;--sd:' + (0.9 + (i % 4) * 0.14).toFixed(2) + 's;--sdelay:' + (0.55 + (i % 7) * 0.07).toFixed(2) + 's"></span>';
    }
    fx.innerHTML = html;
    modal.appendChild(fx);
    setTimeout(function () { if (fx && fx.parentNode) fx.parentNode.removeChild(fx); }, 3200);
  }

  /* Arm the entrance for the fullscreen recipient viewer. Card stays hidden until it starts. */
  function scheduleSpinRiseEntrance() {
    if (!document.body.classList.contains("wishora-share-viewer")) return;
    if (spinRise.played || spinRise.active) return;
    spinRise.pending = true;
    var stage = $("tilt-stage");
    if (stage) stage.style.opacity = "0";
    if (spinRiseEnvelopeBlocking()) return; // waits for the Royal Wax-Seal envelope to open
    beginSpinRiseEntrance();
  }

  function beginSpinRiseEntrance() {
    if (!spinRise.pending || spinRise.active) return;
    if (spinRiseEnvelopeBlocking()) return;
    spinRise.pending = false;
    spinRise.active = true;
    spinRise.played = true;
    spinRise.reduced = spinRiseReducedMotion();
    spinRise.dur = spinRise.reduced ? 650 : 2400;
    spinRise.start = performance.now();
    tiltState.dragging = false;
    tiltState.phase = "entrance";
    tiltState.rx = 0;
    tiltState.ry = 0;
    tiltState.faceRy = 0;
    tiltState.velY = 0; tiltState.velX = 0;
    var stage = $("tilt-stage");
    if (stage) {
      stage.style.opacity = "0";
      stage.style.willChange = "transform, opacity";
      stage.classList.add("spin-rise-active");
    }
    if (!spinRise.reduced) spawnSpinRiseSparkles();
    if (tiltState.open && !tiltState.rafId) tiltState.rafId = requestAnimationFrame(tickTilt3D);
  }

  function finishSpinRiseEntrance() {
    spinRise.active = false;
    spinRise.pending = false;
    clearSpinRiseStage();
    tiltState.rx = 0;
    tiltState.ry = 0;
    tiltState.faceRy = 0;
    tiltState.velY = 0; tiltState.velX = 0;
    tiltState.phase = "idle";
    syncTiltFlipUi();
    applyTiltCardTransform();
    var modal = $("tilt-modal");
    if (modal) modal.classList.add("spin-rise-settled");
  }

  function cancelSpinRiseEntrance() {
    if (!spinRise.active && !spinRise.pending) return;
    spinRise.active = false;
    spinRise.pending = false;
    clearSpinRiseStage();
  }

  function stepSpinRiseEntrance(now) {
    var p = Math.min(1, Math.max(0, (now - spinRise.start) / spinRise.dur));
    var stage = $("tilt-stage");
    if (spinRise.reduced) {
      if (stage) { stage.style.opacity = p.toFixed(3); stage.style.transform = ""; }
      tiltState.ry = 0; tiltState.rx = 0;
    } else {
      // Rise + scale: ease-out cubic; spin: ease-in-out so it starts and ends softly.
      var eRise = 1 - Math.pow(1 - p, 3);
      var eSpin = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      var vh = window.innerHeight || 800;
      var y = (1 - eRise) * Math.min(vh * 0.78, 680);
      var sc = 0.38 + 0.62 * eRise;
      if (stage) {
        stage.style.opacity = Math.min(1, p / 0.18).toFixed(3);
        stage.style.transform = "translate3d(0," + y.toFixed(2) + "px,0) scale(" + sc.toFixed(4) + ")";
      }
      tiltState.ry = 360 * eSpin;
      // Slight cinematic X-tilt that peaks mid-spin and returns exactly to 0.
      tiltState.rx = Math.sin(p * Math.PI) * 12;
    }
    if (p >= 1) finishSpinRiseEntrance();
  }

  function open3DTiltModal(initialMode) {
    ensureMagicDom();
    populateTiltModal();
    setTiltMode(initialMode || tiltState.mode || "text-front");
    resetTiltSpin();
    syncTiltParallaxBack();
    showRoyalWaxEnvelopeIfInvited();
    scheduleSpinRiseEntrance();
    var modal = $("tilt-modal");
    if (modal) modal.hidden = false;
    tiltState.open = true;
    document.body.style.overflow = "hidden";
    if (!tiltState.rafId) tiltState.rafId = requestAnimationFrame(tickTilt3D);
  }

  /* ---------- Built-in Web Audio API Traditional Indian Festive / Wedding Melody ---------- */
  var wishoraMusic = (function () {
    var ctx = null;
    var master = null;
    var playing = false;
    var loopTimer = 0;
    var droneNodes = [];
    // Raga Mohanam / Bhupali pentatonic (C4, D4, E4, G4, A4, C5, D5, E5, G5)
    var MELODY = [
      [523.25, 0.0,  0.95, 0.28], // C5
      [587.33, 1.0,  0.70, 0.25], // D5
      [659.25, 1.75, 1.10, 0.30], // E5
      [783.99, 2.95, 1.25, 0.26], // G5
      [659.25, 4.30, 0.75, 0.24], // E5
      [587.33, 5.10, 0.75, 0.24], // D5
      [523.25, 5.95, 1.15, 0.28], // C5
      [440.00, 7.20, 0.85, 0.24], // A4
      [392.00, 8.15, 1.05, 0.26], // G4
      [440.00, 9.30, 0.75, 0.24], // A4
      [523.25, 10.15, 1.45, 0.28] // C5 resolve
    ];
    var CHIMES = [
      [1046.50, 0.05, 0.07],
      [1318.51, 2.95, 0.06],
      [1046.50, 5.95, 0.06],
      [1567.98, 10.15, 0.05]
    ];
    var LOOP_SEC = 12.0;

    function ensureCtx() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);
      }
      if (ctx.state === "suspended") {
        try { ctx.resume(); } catch (_) {}
      }
      return ctx;
    }

    function startDrone() {
      if (!ctx || !master || droneNodes.length) return;
      [130.81, 196.00].forEach(function (freq, idx) {
        var osc = ctx.createOscillator();
        var filt = ctx.createBiquadFilter();
        var g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        filt.type = "lowpass";
        filt.frequency.value = 420;
        g.gain.value = idx === 0 ? 0.14 : 0.08;
        osc.connect(filt);
        filt.connect(g);
        g.connect(master);
        osc.start();
        droneNodes.push(osc);
      });
    }

    function stopDrone() {
      droneNodes.forEach(function (o) { try { o.stop(); o.disconnect(); } catch (_) {} });
      droneNodes = [];
    }

    function schedulePhrase() {
      if (!playing || !ctx || !master) return;
      var t0 = ctx.currentTime + 0.06;
      MELODY.forEach(function (n) {
        var freq = n[0], off = n[1], dur = n[2], amp = n[3];
        var osc1 = ctx.createOscillator();
        var osc2 = ctx.createOscillator();
        var filt = ctx.createBiquadFilter();
        var g = ctx.createGain();
        osc1.type = "sine";
        osc2.type = "triangle";
        osc1.frequency.setValueAtTime(freq, t0 + off);
        osc2.frequency.setValueAtTime(freq * 2, t0 + off);
        filt.type = "lowpass";
        filt.frequency.setValueAtTime(1450, t0 + off);
        var g2 = ctx.createGain();
        g2.gain.value = 0.16;
        g.gain.setValueAtTime(0.0001, t0 + off);
        g.gain.linearRampToValueAtTime(amp, t0 + off + 0.14);
        g.gain.exponentialRampToValueAtTime(Math.max(0.001, amp * 0.55), t0 + off + dur * 0.72);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + off + dur + 0.12);
        osc1.connect(filt);
        osc2.connect(g2);
        g2.connect(filt);
        filt.connect(g);
        g.connect(master);
        osc1.start(t0 + off);
        osc2.start(t0 + off);
        osc1.stop(t0 + off + dur + 0.18);
        osc2.stop(t0 + off + dur + 0.18);
      });
      CHIMES.forEach(function (ch) {
        var freq = ch[0], off = ch[1], amp = ch[2];
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t0 + off);
        g.gain.setValueAtTime(0.0001, t0 + off);
        g.gain.linearRampToValueAtTime(amp, t0 + off + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + off + 1.6);
        osc.connect(g);
        g.connect(master);
        osc.start(t0 + off);
        osc.stop(t0 + off + 1.7);
      });
    }

    function syncBtn() {
      var btn = $("tilt-music-btn");
      if (!btn) return;
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      btn.classList.toggle("is-playing", playing);
      btn.innerHTML = (playing ? "🔊 " : "🔇 ") + '<span>' + tr(playing ? "envMusicOn" : "envMusicOff") + '</span>';
    }

    return {
      start: function () {
        var c = ensureCtx();
        if (!c) return false;
        playing = true;
        startDrone();
        try {
          master.gain.cancelScheduledValues(c.currentTime);
          master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), c.currentTime);
          master.gain.linearRampToValueAtTime(0.14, c.currentTime + 0.8);
        } catch (_) {}
        if (loopTimer) clearInterval(loopTimer);
        schedulePhrase();
        loopTimer = setInterval(schedulePhrase, LOOP_SEC * 1000);
        syncBtn();
        return true;
      },
      stop: function () {
        playing = false;
        if (loopTimer) { clearInterval(loopTimer); loopTimer = 0; }
        if (ctx && master) {
          try {
            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
          } catch (_) {}
        }
        setTimeout(function () { if (!playing) stopDrone(); }, 280);
        syncBtn();
      },
      toggle: function () {
        if (playing) this.stop(); else this.start();
      },
      isPlaying: function () { return playing; }
    };
  })();

  function triggerEnvelopePetalShower() {
    var box = $("tilt-petal-shower");
    if (!box) return;
    box.innerHTML = "";
    var colors = ["#ffd97d", "#ff8fab", "#fff5db", "#ffb703", "#e63946", "#ffe599"];
    for (var i = 0; i < 28; i++) {
      var p = document.createElement("span");
      p.className = "tilt-petal-piece" + (i % 4 === 0 ? " is-sparkle" : "");
      p.style.left = (4 + Math.random() * 92).toFixed(1) + "%";
      p.style.setProperty("--pd", (1.6 + Math.random() * 1.4).toFixed(2) + "s");
      p.style.setProperty("--pdelay", (Math.random() * 0.45).toFixed(2) + "s");
      p.style.setProperty("--px", ((Math.random() - 0.5) * 90).toFixed(0) + "px");
      p.style.setProperty("--pr", ((Math.random() - 0.5) * 540).toFixed(0) + "deg");
      p.style.background = colors[i % colors.length];
      box.appendChild(p);
    }
    setTimeout(function () { if (box) box.innerHTML = ""; }, 3600);
  }

  function showRoyalWaxEnvelopeIfInvited() {
    var env = $("tilt-wax-envelope");
    var musicBtn = $("tilt-music-btn");
    if (!env) return;
    var isShare = document.body.classList.contains("wishora-share-viewer");
    var inv = typeof getInv === "function" ? getInv() : {};
    var hasInv = typeof hasSmartInvite === "function" && hasSmartInvite(inv);
    if (!isShare || !hasInv) {
      env.hidden = true;
      env.classList.remove("is-opening");
      if (musicBtn) musicBtn.hidden = true;
      return;
    }
    var namesEl = $("wax-env-names");
    var metaEl = $("wax-env-meta");
    var primaryName = (state.name || "").trim() || (inv.host || "").trim() || currentOcc().title || "Special Invitation";
    if (namesEl) namesEl.textContent = primaryName;
    var metaParts = [];
    if (inv.date) {
      try {
        var dObj = new Date(inv.date + "T00:00:00");
        if (!isNaN(dObj.getTime())) metaParts.push(dObj.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }));
        else metaParts.push(inv.date);
      } catch (_) { metaParts.push(inv.date); }
    }
    if (inv.venue) metaParts.push(inv.venue);
    if (metaEl) metaEl.textContent = metaParts.join(" · ");
    env.classList.remove("is-opening");
    env.hidden = false;
    if (musicBtn) musicBtn.hidden = false;
  }

  function openRoyalWaxEnvelope() {
    var env = $("tilt-wax-envelope");
    var musicBtn = $("tilt-music-btn");
    if (!env || env.hidden || env.classList.contains("is-opening")) return;
    env.classList.add("is-opening");
    if (musicBtn) musicBtn.hidden = false;
    wishoraMusic.start();
    triggerEnvelopePetalShower();
    setTimeout(function () {
      env.hidden = true;
      env.classList.remove("is-opening");
      beginSpinRiseEntrance();
    }, 950);
  }

  function enableTiltShareViewer() {
    document.body.classList.add("wishora-share-viewer");
    ensureMagicDom();
    var modal = $("tilt-modal");
    if (modal) modal.classList.add("share-viewer-mode");
    if (modal && !$("tilt-viewer-cta")) {
      var cta = document.createElement("button");
      cta.type = "button";
      cta.id = "tilt-viewer-cta";
      cta.className = "tilt-viewer-cta";
      cta.textContent = "\u2728 Create yours FREE \u2192";
      cta.addEventListener("click", function () {
        document.documentElement.classList.remove("wishora-recipient-boot");
        document.body.classList.remove("wishora-share-viewer");
        modal.classList.remove("share-viewer-mode");
        close3DTiltModal();
        try {
          var u = new URL(location.href);
          ["s", "reveal", "view", "mode", "np", "viewer", "ed", "et", "er", "ev", "em", "ep", "eh", "to", "msg", "from"].forEach(function (k) { u.searchParams.delete(k); });
          history.replaceState(null, "", u.pathname + (u.search || "") + (u.hash || ""));
        } catch (_) {}
        var vc = document.querySelector(".wishora-viral-cta");
        if (vc) vc.hidden = true;
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      var shell = modal.querySelector(".tilt-shell") || modal;
      shell.appendChild(cta);
    }
    showRoyalWaxEnvelopeIfInvited();
  }

  function close3DTiltModal() {
    var modal = $("tilt-modal");
    if (modal) modal.hidden = true;
    if (document.body.classList.contains("wishora-share-viewer")) {
      document.body.classList.remove("wishora-share-viewer");
      if (modal) modal.classList.remove("share-viewer-mode");
    }
    tiltState.open = false;
    cancelSpinRiseEntrance();
    document.body.style.overflow = "";
    if (tiltState.rafId) { cancelAnimationFrame(tiltState.rafId); tiltState.rafId = 0; }
    stopInvCountdownTimer();
    wishoraMusic.stop();
    var envEl = $("tilt-wax-envelope");
    if (envEl) { envEl.hidden = true; envEl.classList.remove("is-opening"); }
    var mBtn = $("tilt-music-btn");
    if (mBtn) mBtn.hidden = true;
  }

  function init3DTiltModal() {
    ensureMagicDom();
    if ($("tilt-close-x")) $("tilt-close-x").addEventListener("click", close3DTiltModal);
    if ($("tilt-music-btn")) $("tilt-music-btn").addEventListener("click", function () { wishoraMusic.toggle(); });
    if ($("tilt-wax-seal-btn")) $("tilt-wax-seal-btn").addEventListener("click", openRoyalWaxEnvelope);
    if ($("wax-env-card")) $("wax-env-card").addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("#tilt-wax-seal-btn")) return;
      openRoyalWaxEnvelope();
    });
    if ($("tilt-close-btn")) $("tilt-close-btn").addEventListener("click", close3DTiltModal);
    if ($("tilt-modal")) $("tilt-modal").addEventListener("click", function (e) {
      if (e.target === $("tilt-modal")) close3DTiltModal();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-tilt-mode]"), function (btn) {
      btn.addEventListener("click", function () { setTiltMode(btn.getAttribute("data-tilt-mode")); });
    });
    if ($("tilt-flip-btn")) $("tilt-flip-btn").addEventListener("click", function () {
      flipTiltCard180();
    });
    if ($("tilt-inv-flip-pill")) $("tilt-inv-flip-pill").addEventListener("click", function () {
      var stg = $("tilt-stage");
      if (!stg) return;
      if (tiltState.mode !== "flip-card") {
        setTiltMode("flip-card");
        requestAnimationFrame(function () { flipTiltCard180(); });
      } else {
        flipTiltCard180();
      }
    });
    if ($("tilt-inv-cal-btn")) $("tilt-inv-cal-btn").addEventListener("click", function () {
      downloadSmartInviteIcs();
    });
    if ($("tilt-inv-rsvp-btn")) $("tilt-inv-rsvp-btn").addEventListener("click", function () {
      var pop = $("tilt-inv-rsvp-pop");
      if (pop) pop.hidden = !pop.hidden;
    });
  function loadTiltImg(src) {
    return new Promise(function (resolve) {
      if (!src) return resolve(null);
      var im = new Image();
      if (src.indexOf("data:") !== 0 && src.indexOf("blob:") !== 0) im.crossOrigin = "anonymous";
      im.onload = function () { resolve(im); };
      im.onerror = function () { resolve(null); };
      im.src = src;
    });
  }

  function tiltPhotoHidden() {
    return !!state.hidePhoto || (state.upload === null && state.photo === "none");
  }

  function tiltCutoutBox(img) {
    try {
      if (img._wishoraTiltBoxChecked) return img._wishoraTiltBox || null;
      img._wishoraTiltBoxChecked = true;
      img._wishoraTiltBox = null;
      var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
      if (!iw || !ih) return null;
      var sc = Math.min(1, 256 / Math.max(iw, ih));
      var w = Math.max(1, Math.round(iw * sc)), h = Math.max(1, Math.round(ih * sc));
      var c = document.createElement("canvas"); c.width = w; c.height = h;
      var cx = c.getContext("2d", { willReadFrequently: true });
      cx.drawImage(img, 0, 0, w, h);
      var d = cx.getImageData(0, 0, w, h).data;
      var minX = w, minY = h, maxX = -1, maxY = -1, clear = 0;
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var a = d[(y * w + x) * 4 + 3];
        if (a <= 16) { clear++; continue; }
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
      if (maxX < 0 || clear / (w * h) < 0.02) return null;
      var k = 1 / sc;
      img._wishoraTiltBox = {
        sx: minX * k, sy: minY * k, sw: (maxX - minX + 1) * k, sh: (maxY - minY + 1) * k,
        cutLeft: minX <= 1, cutRight: maxX >= w - 2, cutBottom: maxY >= h - 2, cutTop: minY <= 1
      };
      return img._wishoraTiltBox;
    } catch (_) { return null; }
  }

  /* Golden circular medallion for the 4 festive specials in 3D Tilt (matches the main card look). */
  function buildTiltMedallion(img, hq) {
    hq = hq || 1;
    var S = Math.round(600 * hq), c = document.createElement("canvas");
    c.width = S; c.height = S;
    var ctx = c.getContext("2d");
    var cx = S / 2, cy = S / 2, R = S * 0.455, ring = S * 0.034;
    var zoom = (state.crop && state.crop.zoom) ? state.crop.zoom : 1;
    var panX = (state.crop && state.crop.x) ? state.crop.x : 0;
    var panY = (state.crop && state.crop.y) ? state.crop.y : 0;
    // soft drop shadow
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.62)"; ctx.shadowBlur = S * 0.05; ctx.shadowOffsetY = S * 0.018;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = "#2a1706"; ctx.fill();
    ctx.restore();
    var Ri = R - ring;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, Ri, 0, Math.PI * 2); ctx.clip();
    // warm festive glow behind the portrait
    var g = ctx.createRadialGradient(cx, cy * 0.82, Ri * 0.08, cx, cy, Ri * 1.05);
    g.addColorStop(0, "#8a5a1e"); g.addColorStop(0.55, "#4a2c0c"); g.addColorStop(1, "#1e1005");
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    var box = tiltCutoutBox(img);
    var sx = 0, sy = 0, sw = img.naturalWidth || img.width, sh = img.naturalHeight || img.height;
    if (box) { sx = box.sx; sy = box.sy; sw = box.sw; sh = box.sh; }
    var D = Ri * 2;
    var fit;
    if (box) {
      // cut-out: fill the circle with the subject (cover), biased to the top so faces stay in frame
      fit = Math.max(D / sw, D / sh) * 1.0 * zoom;
    } else {
      fit = Math.max(D / sw, D / sh) * zoom;
    }
    var dw = sw * fit, dh = sh * fit;
    var dx = cx - dw / 2 + panX * D;
    var dy = (dh > D) ? (cy - Ri - (dh - D) * (box ? 0.08 : 0.2)) : (cy - dh / 2);
    if (box && dh <= D) dy = cy - Ri + (D - dh) * 0.35; // portrait sits slightly low so shoulders reach the rim
    dy += panY * D;
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    studio3dFx(ctx, img, cx - Ri, cy - Ri, Ri * 2, Ri * 2, { cutout: !!box, animate: false });
    // inner rim shading
    var ig = ctx.createRadialGradient(cx, cy, Ri * 0.78, cx, cy, Ri);
    ig.addColorStop(0, "rgba(0,0,0,0)"); ig.addColorStop(1, "rgba(20,8,0,0.42)");
    ctx.fillStyle = ig; ctx.fillRect(0, 0, S, S);
    ctx.restore();
    // brushed gold ring
    var rg = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    rg.addColorStop(0, "#fff4c2"); rg.addColorStop(0.22, "#e2b04a"); rg.addColorStop(0.45, "#fff0b0");
    rg.addColorStop(0.62, "#b9822a"); rg.addColorStop(0.82, "#f6d77a"); rg.addColorStop(1, "#8f5e16");
    ctx.beginPath(); ctx.arc(cx, cy, R - ring / 2, 0, Math.PI * 2);
    ctx.lineWidth = ring; ctx.strokeStyle = rg; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, Ri, 0, Math.PI * 2);
    ctx.lineWidth = S * 0.006; ctx.strokeStyle = "rgba(70,40,6,0.75)"; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R - S * 0.004, 0, Math.PI * 2);
    ctx.lineWidth = S * 0.005; ctx.strokeStyle = "rgba(255,240,190,0.55)"; ctx.stroke();
    return c;
  }

  function buildTiltPortrait(img, hq) {
    hq = hq || 1;
    var box = tiltCutoutBox(img);
    if (!box) return { canvas: buildFeatheredPortraitCanvas(img, Math.round(470 * hq), Math.round(540 * hq), currentTpl()), cutout: false };
    var zoom = (state.crop && state.crop.zoom) ? state.crop.zoom : 1;
    var panX = (state.crop && state.crop.x) ? state.crop.x : 0;
    var outW = Math.round(560 * hq), maxH = Math.round(860 * hq);
    var scale = (outW / box.sw) * zoom;
    var c = document.createElement("canvas");
    var dh = box.sh * scale;
    c.width = outW; c.height = Math.max(2, Math.round(Math.min(dh, maxH)));
    var ctx = c.getContext("2d");
    var dx = (outW - box.sw * scale) / 2 + panX * outW;
    ctx.drawImage(img, box.sx, box.sy, box.sw, box.sh, dx, 0, box.sw * scale, box.sh * scale);
    function featherX(xEdge, xIn) {
      var g = ctx.createLinearGradient(xEdge, 0, xIn, 0);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = g; ctx.fillRect(Math.min(xEdge, xIn), 0, Math.abs(xIn - xEdge), c.height);
    }
    ctx.save();
    ctx.globalCompositeOperation = "destination-in";
    if (box.cutLeft || zoom > 1.02) featherX(0, outW * 0.07);
    if (box.cutRight || zoom > 1.02) featherX(outW, outW * 0.93);
    var gb = ctx.createLinearGradient(0, c.height * 0.84, 0, c.height);
    gb.addColorStop(0, "rgba(0,0,0,1)"); gb.addColorStop(0.6, "rgba(0,0,0,0.62)"); gb.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gb; ctx.fillRect(0, 0, outW, c.height);
    if (box.cutTop) {
      var gt = ctx.createLinearGradient(0, 0, 0, c.height * 0.06);
      gt.addColorStop(0, "rgba(0,0,0,0)"); gt.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = gt; ctx.fillRect(0, 0, outW, c.height);
    }
    ctx.restore();
    studio3dFx(ctx, img, 0, 0, c.width, c.height, { cutout: true, animate: false });
    return { canvas: c, cutout: true };
  }

  function buildFeatheredPortraitCanvas(img, boxW, boxH, tpl) {
    var c = document.createElement("canvas");
    c.width = boxW; c.height = boxH;
    var ctx = c.getContext("2d");
    var profile = getSceneLightProfile(tpl || currentTpl());
    applySceneHarmonizedPortrait(ctx, boxW, boxH, img, profile, {
      headBias: 0.18,
      ignoreCrop: true,
      feathered: true,
      studioStatic: true,
      surfaceIntegration: "feathered",
      tpl: tpl || currentTpl()
    });
    return c;
  }

  function getTiltShareUrl() {
    var u = new URL(location.href);
    u.searchParams.set("view", "3dtilt");
    u.searchParams.set("tpl", state.template);
    u.searchParams.set("mode", tiltState.mode);
    return u.toString();
  }

  function createTiltCanvasRenderer() {
    var tpl = currentTpl();
      var occ = currentOcc();
      var mode = tiltState.mode || "text-front";
      var isHolo = !!(tpl && tpl.magicStyle === "holographic");
      var bgSrc = ($("tilt-bg-img") && $("tilt-bg-img").src) || renderTiltBackdropDataUrl(tpl);
      var photoSrc = tiltPhotoHidden() ? "" : (state.upload || (state.photo !== "none" ? samplePhotoSrc(state.photo) : ""));
      var titleTxt = (occ && occ.title) || "Happy Birthday";
      var nameTxt = (state.to || "").trim();
      var msgTxt = (currentMessage() || "").trim();
      var fromTxt = (state.from || "").trim();
      var fromLine = fromTxt
        ? (/^(with love|அன்புடன்|सप्रेम|ప్రేమతో|സ്നേഹത്തോടെ|ಪ್ರೀತಿಯಿಂದ)/i.test(fromTxt) ? fromTxt : (tr("tiltBackLabel") + " · " + fromTxt))
        : tr("tiltBackLabel");

    return new Promise(function (resolve, reject) {
      Promise.all([loadTiltImg(bgSrc), loadTiltImg(photoSrc)]).then(function (imgs) {
        var bgImg = imgs[0];
        var photoImg = imgs[1];
        if (photoImg && state.upload && photoSrc === state.upload) photoImg._wishoraCustomerPhoto = true;
        if (window.WishoraPhotoStudio3D) { try { window.WishoraPhotoStudio3D.setTemplate(tpl); } catch (_) {} }
        var W = 720, H = 1280;
        // HQ: render the 3D Tilt scene at 1.5x (1080x1920 Full HD) so the card face stays razor-sharp while spinning.
        var HQ = 1.5;
        var canvas = document.createElement("canvas");
        canvas.width = Math.round(W * HQ); canvas.height = Math.round(H * HQ);
        // Canvas ready for both Video and GIF export
        var ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = true;
        if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
        var tiltIsFestive = !!(tpl && tpl.isFestiveSpecial);
        var tiltPortrait = photoImg ? (tiltIsFestive ? { canvas: buildTiltMedallion(photoImg, HQ), cutout: false, medallion: true } : buildTiltPortrait(photoImg, HQ)) : null;
        var featheredPhoto = tiltPortrait ? tiltPortrait.canvas : null;
        if (featheredPhoto && photoImg && photoImg._wishoraCustomerPhoto) {
          featheredPhoto._wishoraStudioPortrait = photoImg;
          featheredPhoto._wishoraStudioCutout = !!tiltPortrait.cutout;
        }
        var tiltPortraitIsCutout = !!(tiltPortrait && tiltPortrait.cutout);
        var tiltPortraitIsMedallion = !!(tiltPortrait && tiltPortrait.medallion);

        function roundRectPath(c2, x, y, w, h, r) {
          c2.beginPath();
          c2.moveTo(x + r, y);
          c2.arcTo(x + w, y, x + w, y + h, r);
          c2.arcTo(x + w, y + h, x, y + h, r);
          c2.arcTo(x, y + h, x, y, r);
          c2.arcTo(x, y, x + w, y, r);
          c2.closePath();
        }

        function drawCover(c2, img, x, y, w, h) {
          if (!img) return;
          var iw = img.naturalWidth || img.width || 1;
          var ih = img.naturalHeight || img.height || 1;
          var sc = Math.max(w / iw, h / ih);
          var dw = iw * sc, dh = ih * sc;
          c2.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
          studio3dFx(c2, img, x, y, w, h);
        }

        function drawWrapped(c2, text, cx, y, maxW, lineH, maxLines) {
          if (!text) return y;
          var words = text.split(/\s+/);
          var line = "", lines = [];
          for (var wi = 0; wi < words.length; wi++) {
            var test = line ? (line + " " + words[wi]) : words[wi];
            if (c2.measureText(test).width > maxW && line) {
              lines.push(line);
              line = words[wi];
              if (lines.length >= maxLines - 1) break;
            } else {
              line = test;
            }
          }
          if (line && lines.length < maxLines) lines.push(line);
          for (var li = 0; li < lines.length; li++) {
            c2.fillText(lines[li], cx, y + li * lineH);
          }
          return y + lines.length * lineH;
        }

        function drawMetallicTextBlock(c2, offX, offY, baseY) {
          c2.save();
          c2.textAlign = "center";
          c2.textBaseline = "middle";
          var tx = W / 2 + offX;
          var ty = baseY + offY;

          // Subtle dark readability veil behind text
          var vg = c2.createRadialGradient(tx, ty + 30, 30, tx, ty + 30, 310);
          vg.addColorStop(0, "rgba(10, 6, 22, 0.56)");
          vg.addColorStop(1, "rgba(10, 6, 22, 0)");
          c2.fillStyle = vg;
          c2.fillRect(40, ty - 95, W - 80, 290);

          // 3D metallic / holographic title
          c2.font = "900 62px 'Playfair Display', Georgia, serif";
          c2.shadowColor = isHolo ? "rgba(255, 86, 212, 0.72)" : "rgba(0, 0, 0, 0.85)";
          c2.shadowBlur = 18;
          c2.shadowOffsetY = 8;
          // Extrusion pass
          c2.fillStyle = isHolo ? "#481874" : "#5b3305";
          c2.fillText(titleTxt, tx, ty + 5, W - 2 * 34 - 96);
          // Metallic gradient pass
          var tg = c2.createLinearGradient(tx, ty - 38, tx, ty + 38);
          if (isHolo) {
            tg.addColorStop(0, "#ffffff");
            tg.addColorStop(0.32, "#ffb6f0");
            tg.addColorStop(0.66, "#9cf2ff");
            tg.addColorStop(1, "#e59cff");
          } else {
            tg.addColorStop(0, "#fff8d6");
            tg.addColorStop(0.35, "#ffd977");
            tg.addColorStop(0.68, "#f0a932");
            tg.addColorStop(1, "#ffe9a3");
          }
          c2.fillStyle = tg;
          c2.shadowOffsetY = 3;
          c2.fillText(titleTxt, tx, ty, W - 2 * 34 - 96);

          if (nameTxt) {
            c2.font = "800 44px 'Outfit', system-ui, sans-serif";
            c2.shadowColor = "rgba(0, 0, 0, 0.85)";
            c2.shadowBlur = 14;
            c2.shadowOffsetY = 4;
            c2.fillStyle = "#fff8e8";
            c2.fillText(nameTxt, tx, ty + 74, W - 130);
          }
          if (msgTxt) {
            c2.font = "600 24px 'Outfit', system-ui, sans-serif";
            c2.fillStyle = "rgba(255, 245, 225, 0.92)";
            c2.shadowBlur = 10;
            drawWrapped(c2, msgTxt, tx, ty + 132, W - 150, 32, 2);
          }
          c2.restore();
        }

        function drawGlossSheen(c2, cx, cy, w, h, sweep) {
          c2.save();
          var gx = cx + sweep * w * 0.65;
          var gy = cy - sweep * h * 0.22;
          var sg = c2.createLinearGradient(gx - 260, gy - 260, gx + 260, gy + 260);
          sg.addColorStop(0, "rgba(255,255,255,0)");
          sg.addColorStop(0.42, "rgba(255,255,255,0.03)");
          sg.addColorStop(0.5, "rgba(255,252,235,0.28)");
          sg.addColorStop(0.58, "rgba(255,255,255,0.03)");
          sg.addColorStop(1, "rgba(255,255,255,0)");
          c2.fillStyle = sg;
          c2.fillRect(cx - w / 2, cy - h / 2, w, h);
          c2.restore();
        }

        function drawFrame(p) {
          if (window.WishoraPhotoStudio3D) { try { window.WishoraPhotoStudio3D.setTilt(p); } catch (_) {} }
          ctx.setTransform(HQ, 0, 0, HQ, 0, 0);
          if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
          // Deep studio backdrop
          var amb = ctx.createRadialGradient(W * 0.5, H * 0.35, 40, W * 0.5, H * 0.5, H * 0.78);
          amb.addColorStop(0, "#241345");
          amb.addColorStop(1, "#090513");
          ctx.fillStyle = amb;
          ctx.fillRect(0, 0, W, H);

          var padX = 34, padY = 44;
          var cardW = W - padX * 2, cardH = H - padY * 2;
          var cx = W / 2, cy = H / 2;

          if (mode === "flip-card") {
            // 0.0 -> 0.16 front hover, 0.16 -> 0.40 flip 0->180, 0.40 -> 0.68 back showcase, 0.68 -> 0.92 flip 180->360, 0.92 -> 1.0 front settle
            var deg = 0;
            if (p < 0.16) {
              deg = Math.sin((p / 0.16) * Math.PI) * 10;
            } else if (p < 0.40) {
              var k1 = (p - 0.16) / 0.24;
              var e1 = 0.5 - 0.5 * Math.cos(k1 * Math.PI);
              deg = e1 * 180;
            } else if (p < 0.68) {
              deg = 180 + Math.sin(((p - 0.40) / 0.28) * Math.PI * 2) * 8;
            } else if (p < 0.92) {
              var k2 = (p - 0.68) / 0.24;
              var e2 = 0.5 - 0.5 * Math.cos(k2 * Math.PI);
              deg = 180 + e2 * 180;
            } else {
              deg = 360;
            }
            var rad = (deg * Math.PI) / 180;
            var cosA = Math.cos(rad);
            var sinA = Math.sin(rad);
            var showBack = cosA < 0;
            var scaleX = Math.max(0.03, Math.abs(cosA));
            var scaleY = 1 - Math.abs(sinA) * 0.055;

            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(scaleX, scaleY);
            ctx.translate(-cx, -cy);

            roundRectPath(ctx, padX, padY, cardW, cardH, 42);
            ctx.save();
            ctx.clip();

            if (!showBack) {
              if (bgImg) drawCover(ctx, bgImg, padX, padY, cardW, cardH);
              else { ctx.fillStyle = "#1d1035"; ctx.fillRect(padX, padY, cardW, cardH); }
              drawMetallicTextBlock(ctx, 0, 0, H * 0.66);
              // Subtle bottom cue
              ctx.font = "700 20px 'Outfit', system-ui, sans-serif";
              ctx.textAlign = "center";
              ctx.fillStyle = "rgba(255, 232, 165, 0.85)";
              ctx.fillText("WISHORA · 3D FLIP CARD", cx, padY + cardH - 46);
            } else {
              var backBg = ctx.createLinearGradient(padX, padY, padX + cardW, padY + cardH);
              backBg.addColorStop(0, "#2b124d");
              backBg.addColorStop(0.5, "#190c33");
              backBg.addColorStop(1, "#0d061c");
              ctx.fillStyle = backBg;
              ctx.fillRect(padX, padY, cardW, cardH);

              // Circular gold-framed portrait on back
              var pr = 175, pcy = padY + 340;
              if (photoImg && tiltPortraitIsMedallion && featheredPhoto) {
                ctx.drawImage(featheredPhoto, cx - pr - 12, pcy - pr - 12, pr * 2 + 24, pr * 2 + 24);
                if (window.WishoraPhotoStudio3D) { try { window.WishoraPhotoStudio3D.sheenOn(ctx, featheredPhoto, cx - pr - 12, pcy - pr - 12, pr * 2 + 24, pr * 2 + 24); } catch (_) {} }
              } else if (photoImg) {
                ctx.save();
                ctx.beginPath();
                ctx.arc(cx, pcy, pr, 0, Math.PI * 2);
                ctx.clip();
                drawCover(ctx, photoImg, cx - pr, pcy - pr, pr * 2, pr * 2);
                ctx.restore();
                ctx.beginPath();
                ctx.arc(cx, pcy, pr + 5, 0, Math.PI * 2);
                ctx.lineWidth = 10;
                ctx.strokeStyle = "#ffd977";
                ctx.stroke();
              }

              // Back text
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.font = "900 50px 'Playfair Display', Georgia, serif";
              ctx.fillStyle = "#ffe59e";
              ctx.fillText(nameTxt || titleTxt, cx, pcy + pr + 92, cardW - 90);

              if (msgTxt) {
                ctx.font = "600 28px 'Outfit', system-ui, sans-serif";
                ctx.fillStyle = "#f5ebff";
                drawWrapped(ctx, msgTxt, cx, pcy + pr + 168, cardW - 110, 40, 4);
              }
              ctx.font = "700 24px 'Outfit', system-ui, sans-serif";
              ctx.fillStyle = "#ffd166";
              ctx.fillText(fromLine, cx, padY + cardH - 86, cardW - 100);
            }

            // Perspective lighting shadow near 90° edge-on
            var edgeDark = Math.pow(Math.abs(sinA), 1.6) * 0.45;
            if (edgeDark > 0.01) {
              ctx.fillStyle = "rgba(0,0,0," + edgeDark.toFixed(3) + ")";
              ctx.fillRect(padX, padY, cardW, cardH);
            }
            drawGlossSheen(ctx, cx, cy, cardW, cardH, Math.sin(p * Math.PI * 4));
            ctx.restore();

            // Golden luxury frame border
            roundRectPath(ctx, padX, padY, cardW, cardH, 42);
            ctx.lineWidth = 4;
            ctx.strokeStyle = "rgba(255, 218, 128, 0.72)";
            ctx.stroke();
            ctx.restore();
            return;
          }

          // Parallax 3D Tilt modes: text-front & photo-front
          var px = Math.sin(p * Math.PI * 2);       // smooth left-right cycle
          var py = Math.sin(p * Math.PI * 4) * 0.58; // figure-8 vertical depth

          ctx.save();
          // Subtle 3D perspective card tilt transform
          ctx.translate(cx, cy);
          ctx.transform(1 - Math.abs(px) * 0.025, py * 0.018, px * 0.018, 1 - Math.abs(py) * 0.02, 0, 0);
          ctx.translate(-cx, -cy);

          roundRectPath(ctx, padX, padY, cardW, cardH, 42);
          ctx.save();
          ctx.clip();

          // Layer 1: Background artwork (deepest, moves opposite to tilt)
          if (bgImg) {
            drawCover(ctx, bgImg, padX - 38 - px * 22, padY - 38 - py * 16, cardW + 76, cardH + 76);
          } else {
            ctx.fillStyle = "#1a0f33";
            ctx.fillRect(padX, padY, cardW, cardH);
          }

          function drawPhotoLayer(shiftX, shiftY) {
            if (!featheredPhoto) return;
            var pw = featheredPhoto.width;
            var ph = featheredPhoto.height;
            if (tiltPortraitIsMedallion) {
              // compact gold medallion on the tree body, below the star / title area and above the bottom title
              var dia = cardW * 0.47;
              var mcy = padY + cardH * 0.43;
              ctx.drawImage(featheredPhoto, cx - dia / 2 + shiftX, mcy - dia / 2 + shiftY, dia, dia);
              if (window.WishoraPhotoStudio3D) { try { window.WishoraPhotoStudio3D.sheenOn(ctx, featheredPhoto, cx - dia / 2 + shiftX, mcy - dia / 2 + shiftY, dia, dia); } catch (_) {} }
              return;
            }
            if (tiltPortraitIsCutout) {
              var bottomY = H * 0.665;
              var topLimit = padY + 56;
              var k = Math.min(1, (bottomY - topLimit) / ph, (cardW * 0.92) / pw);
              var dw2 = pw * k, dh2 = ph * k;
              ctx.drawImage(featheredPhoto, cx - dw2 / 2 + shiftX, bottomY - dh2 + shiftY, dw2, dh2);
              if (window.WishoraPhotoStudio3D) { try { window.WishoraPhotoStudio3D.sheenOn(ctx, featheredPhoto, cx - dw2 / 2 + shiftX, bottomY - dh2 + shiftY, dw2, dh2); } catch (_) {} }
              return;
            }
            ctx.drawImage(featheredPhoto, cx - pw / 2 + shiftX, padY + 135 + shiftY);
            if (window.WishoraPhotoStudio3D) { try { window.WishoraPhotoStudio3D.sheenOn(ctx, featheredPhoto, cx - pw / 2 + shiftX, padY + 135 + shiftY, pw, ph); } catch (_) {} }
          }

          if (mode === "photo-front") {
            // Text mid-depth, Photo pops forward!
            drawMetallicTextBlock(ctx, px * 14, py * 10, H * 0.71);
            drawPhotoLayer(px * 40, py * 26);
          } else {
            // Photo mid-depth, Text pops forward!
            drawPhotoLayer(px * 16, py * 12);
            drawMetallicTextBlock(ctx, px * 38, py * 24, H * 0.71);
          }

          // Glossy diagonal specular sheen sweeping smoothly across card
          drawGlossSheen(ctx, cx, cy, cardW, cardH, px * 0.85 + py * 0.3);

          // Subtle floating gold dust sparkles
          ctx.fillStyle = "rgba(255, 240, 185, 0.75)";
          for (var si = 0; si < 14; si++) {
            var sx = padX + 50 + ((si * 137) % (cardW - 100)) + px * (10 + (si % 4) * 7);
            var sy = padY + 60 + ((si * 211 + p * 90) % (cardH - 120)) + py * 10;
            var sr = 1.8 + (si % 3) * 1.1;
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
          }

          // Unified scene cinema grade + subtle micro-grain for Tilt Video cohesion
          applyUnifiedCinemaGrade(ctx, padX, padY, cardW, cardH, tpl);

          ctx.restore();

          // Luxury golden card rim
          roundRectPath(ctx, padX, padY, cardW, cardH, 42);
          ctx.lineWidth = 4;
          ctx.strokeStyle = isHolo ? "rgba(180, 235, 255, 0.75)" : "rgba(255, 218, 128, 0.72)";
          ctx.stroke();
          ctx.restore();
          if (window.WishoraDrawWatermark) window.WishoraDrawWatermark(ctx, W, H);
        }

        // Choose best supported MIME (prefer mp4 if browser supports it, else webm)
        var mimes = [
          "video/mp4;codecs=avc1",
          "video/mp4",
          "video/webm;codecs=vp9",
          "video/webm;codecs=vp8",
          "video/webm"
        ];
        var mime = "";
        for (var mi = 0; mi < mimes.length; mi++) {
          if (MediaRecorder.isTypeSupported(mimes[mi])) { mime = mimes[mi]; break; }
        }

        resolve({ canvas: canvas, ctx: ctx, drawFrame: drawFrame, W: W, H: H });
      }).catch(reject);
    });
  }

  window.__wishoraRenderTiltVideo = function (cb) { return render3DTiltVideoBlob(cb); };
  function render3DTiltVideoBlob(onProgress) {
    return new Promise(function (resolve, reject) {
      if (typeof MediaRecorder === "undefined") {
        return reject(new Error("Video recording not supported in this browser"));
      }
      createTiltCanvasRenderer().then(function (r) {
        var canvas = r.canvas;
        var drawFrame = r.drawFrame;
        // HQ: offline WebCodecs encoding gives exact 30 fps 1080x1920 even on slow phones (falls back to MediaRecorder).
        if (hqOfflineSupported() && !(window.WishoraVoice && window.WishoraVoice.has && window.WishoraVoice.has())) {
          var hqFps = 30, hqDur = 5;
          return hqEncodeCanvasVideo({
            canvas: canvas, width: canvas.width, height: canvas.height, fps: hqFps, frames: hqFps * hqDur, bitrate: 12000000,
            draw: function (i, t) { drawFrame(Math.min(1, t / hqDur)); },
            onProgress: function (fr) {
              if (typeof onProgress === "function") onProgress(Math.max(1, Math.ceil(hqDur * (1 - fr))));
            }
          }).then(function (hqBlob) {
            if (hqBlob) { resolve({ blob: hqBlob, ext: "mp4", mime: "video/mp4" }); return; }
            startTiltRealtime();
          }, function () { startTiltRealtime(); });
        }
        startTiltRealtime();
        function startTiltRealtime() {
        if (typeof canvas.captureStream !== "function") {
          return reject(new Error("Canvas video capture not supported"));
        }
        var mimeCandidates = [
          "video/mp4;codecs=avc1.640028,mp4a.40.2",
          "video/mp4;codecs=avc1.4d0028,mp4a.40.2",
          "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
          "video/mp4;codecs=avc1.42E01E",
          "video/mp4",
          "video/webm;codecs=vp9,opus",
          "video/webm;codecs=h264,opus",
          "video/webm;codecs=vp9",
          "video/webm;codecs=vp8",
          "video/webm"
        ];
        var mime = "";
        for (var mi = 0; mi < mimeCandidates.length; mi++) {
          try {
            if (MediaRecorder.isTypeSupported(mimeCandidates[mi])) { mime = mimeCandidates[mi]; break; }
          } catch (_) {}
        }
        drawFrame(0);
        var stream = canvas.captureStream(30);
        var voiceMix = (window.WishoraVoice && window.WishoraVoice.has && window.WishoraVoice.has())
          ? window.WishoraVoice.mixInto(stream).catch(function () { return stream; })
          : Promise.resolve(stream);
        voiceMix.then(function (mixedStream) {
        stream = mixedStream || stream;
        var rec;
        try {
          rec = mime ? new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 12000000, audioBitsPerSecond: 192000 }) : new MediaRecorder(stream, { videoBitsPerSecond: 12000000, audioBitsPerSecond: 192000 });
        } catch (err) {
          return reject(err);
        }
        var chunks = [];
        rec.ondataavailable = function (ev) { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
        rec.onerror = function (ev) { reject(ev.error || new Error("Recorder error")); };
        rec.onstop = function () {
          var ext = (mime && mime.indexOf("mp4") !== -1) ? "mp4" : "webm";
          var blob = new Blob(chunks, { type: mime || "video/webm" });
          resolve({ blob: blob, ext: ext, mime: mime || "video/webm" });
        };
        var voiceSec = (window.WishoraVoice && window.WishoraVoice.has && window.WishoraVoice.has() && window.WishoraVoice.duration) ? window.WishoraVoice.duration() : 0;
        var durationMs = voiceSec > 5 ? Math.min(15, voiceSec + 0.4) * 1000 : 5000;
        var startTs = performance.now();
        var lastSec = -1;
        rec.start(200);
        function step(now) {
          var elapsed = (now || performance.now()) - startTs;
          var p = durationMs > 5000 ? ((elapsed % 5000) / 5000) : Math.min(1, elapsed / durationMs);
          if (elapsed >= durationMs) p = 1;
          drawFrame(p);
          var remSec = Math.max(1, Math.ceil((durationMs - elapsed) / 1000));
          if (remSec !== lastSec) {
            lastSec = remSec;
            if (typeof onProgress === "function") onProgress(remSec);
          }
          if (elapsed < durationMs) {
            requestAnimationFrame(step);
          } else {
            if (rec.state !== "inactive") rec.stop();
          }
        }
        requestAnimationFrame(step);
        }).catch(reject);
        }
      }).catch(reject);
    });
  }

  function render3DTiltGifBlob(onProgress) {
    return Promise.all([loadGifEncoder(), createTiltCanvasRenderer()]).then(function (res) {
      var G = res[0];
      var r = res[1];
      var gw = 540, gh = 960;
      var gc = document.createElement("canvas");
      gc.width = gw; gc.height = gh;
      var gctx = gc.getContext("2d", { willReadFrequently: true });
      gctx.imageSmoothingEnabled = true;
      if ("imageSmoothingQuality" in gctx) gctx.imageSmoothingQuality = "high";
      var frames = 36;
      var delayMs = 70; // ~14 fps, ~2.5s smooth infinite loop

      var sampleIndices = [0, 5, 10, 15, 20, 25, 30, 35];
      var merged = new Uint8Array(sampleIndices.length * gw * gh * 4);
      for (var si = 0; si < sampleIndices.length; si++) {
        r.drawFrame(sampleIndices[si] / frames);
        gctx.drawImage(r.canvas, 0, 0, gw, gh);
        merged.set(gctx.getImageData(0, 0, gw, gh).data, si * gw * gh * 4);
      }
      // HQ: 255 colours + 1 transparent slot for inter-frame deltas (smaller files, no dither flicker).
      var palette = G.quantize(merged, 255, { format: "rgb565" }).slice(0, 255);
      var TRANSP = palette.length;
      palette.push([0, 0, 0]);
      var prevIdx = null, prevPix = null;
      merged = null;

      var gif = G.GIFEncoder();
      var i = 0;
      return new Promise(function (resolve, reject) {
        function step() {
          try {
            var budget = performance.now() + 45;
            while (i < frames && performance.now() < budget) {
              r.drawFrame(i / frames);
              gctx.drawImage(r.canvas, 0, 0, gw, gh);
              var data = gctx.getImageData(0, 0, gw, gh).data;
              var index = gifDitherToPalette(data, gw, gh, palette.slice(0, TRANSP));
              if (i === 0) {
                gif.writeFrame(index, gw, gh, { palette: palette, delay: delayMs, repeat: 0 });
                prevIdx = new Uint8Array(index);
                prevPix = new Uint8ClampedArray(data);
              } else {
                var out = new Uint8Array(index.length);
                for (var q = 0; q < index.length; q++) {
                  var o = q * 4;
                  var dd = Math.abs(data[o] - prevPix[o]) + Math.abs(data[o + 1] - prevPix[o + 1]) + Math.abs(data[o + 2] - prevPix[o + 2]);
                  if (dd <= 12) { out[q] = TRANSP; }
                  else { out[q] = index[q]; prevIdx[q] = index[q]; prevPix[o] = data[o]; prevPix[o + 1] = data[o + 1]; prevPix[o + 2] = data[o + 2]; }
                }
                gif.writeFrame(out, gw, gh, { delay: delayMs, transparent: true, transparentIndex: TRANSP, dispose: 1 });
              }
              i++;
            }
            if (typeof onProgress === "function") onProgress(Math.round((i / frames) * 100));
            if (i < frames) { setTimeout(step, 0); return; }
            gif.finish();
            resolve(new Blob([gif.bytes()], { type: "image/gif" }));
          } catch (err) {
            reject(err);
          }
        }
        step();
      });
    });
  }

    if ($("tilt-dl-video-btn")) $("tilt-dl-video-btn").addEventListener("click", function () {
      var btn = $("tilt-dl-video-btn");
      if (btn.disabled) return;
      btn.disabled = true;
      btn.textContent = tr("tiltRecording") + " 5s";
      render3DTiltVideoBlob(function (remSec) {
        btn.textContent = tr("tiltRecording") + " " + remSec + "s";
      }).then(function (res) {
        var url = URL.createObjectURL(res.blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "wishora-3d-tilt." + res.ext;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          try { document.body.removeChild(a); } catch (_) {}
          try { URL.revokeObjectURL(url); } catch (_) {}
        }, 1200);
        if ($("tilt-hint")) $("tilt-hint").textContent = tr("tiltVideoReady");
      }).catch(function () {
        if ($("tilt-hint")) $("tilt-hint").textContent = "Video export unsupported on this browser — use Copy 3D Link!";
      }).finally(function () {
        btn.disabled = false;
        btn.textContent = tr("tiltDownloadVideoBtn");
      });
    });

    if ($("tilt-dl-gif-btn")) $("tilt-dl-gif-btn").addEventListener("click", function () {
      var btn = $("tilt-dl-gif-btn");
      if (btn.disabled) return;
      btn.disabled = true;
      btn.textContent = tr("tiltGifBusy") + " 0%";
      render3DTiltGifBlob(function (pct) {
        btn.textContent = tr("tiltGifBusy") + " " + pct + "%";
      }).then(function (blob) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "wishora-3d-tilt.gif";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          try { document.body.removeChild(a); } catch (_) {}
          try { URL.revokeObjectURL(url); } catch (_) {}
        }, 1200);
        if ($("tilt-hint")) $("tilt-hint").textContent = tr("tiltGifReady");
      }).catch(function () {
        if ($("tilt-hint")) $("tilt-hint").textContent = "GIF export failed on this browser — try 3D Tilt Video!";
      }).finally(function () {
        btn.disabled = false;
        btn.textContent = tr("tiltDownloadGifBtn");
      });
    });

    if ($("tilt-wa-btn")) $("tilt-wa-btn").addEventListener("click", function () {
      var btn = $("tilt-wa-btn");
      if (btn.disabled) return;
      var occ = currentOcc();
      var titleTxt = (occ && occ.title) || "Wishora 3D Greeting";
      var canFileShare = !!(navigator.share && navigator.canShare && typeof File !== "undefined");

      btn.disabled = true;
      btn.textContent = tr("tiltCreatingLink");
      createShortShareLink({ reveal: "tilt" }).then(function (shareUrl) {
        window.__wishoraLastTiltShareUrl = shareUrl;
        var shareText = shareUrl;
        if (!canFileShare) {
          window.open("https://wa.me/?text=" + encodeURIComponent(shareText), "_blank", "noopener,noreferrer");
          return;
        }
        btn.textContent = tr("tiltRecording") + " 5s";
        return render3DTiltVideoBlob(function (remSec) {
          btn.textContent = tr("tiltRecording") + " " + remSec + "s";
        }).then(function (res) {
          var file = new File([res.blob], "wishora-3d-tilt." + res.ext, { type: res.mime });
          if (navigator.canShare({ files: [file] })) {
            return navigator.share({ files: [file], title: titleTxt, text: shareText });
          }
          window.open("https://wa.me/?text=" + encodeURIComponent(shareText), "_blank", "noopener,noreferrer");
        }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          window.open("https://wa.me/?text=" + encodeURIComponent(shareText), "_blank", "noopener,noreferrer");
        });
      }).catch(function () {
        var fallback = getTiltShareUrl();
        window.open("https://wa.me/?text=" + encodeURIComponent(fallback), "_blank", "noopener,noreferrer");
      }).finally(function () {
        btn.disabled = false;
        btn.textContent = tr("tiltShareWaBtn");
      });
    });

    if ($("tilt-gyro-btn")) $("tilt-gyro-btn").addEventListener("click", enablePhoneTiltGyro);
    if ($("tilt-share-btn")) $("tilt-share-btn").addEventListener("click", function () {
      var btn = $("tilt-share-btn");
      if (btn.disabled) return;
      btn.disabled = true;
      btn.textContent = tr("tiltCreatingLink");
      createShortShareLink({ reveal: "tilt" }).then(function (str) {
        window.__wishoraLastTiltShareUrl = str;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          return navigator.clipboard.writeText(str).then(function () {
            if ($("tilt-hint")) $("tilt-hint").textContent = tr("tiltCopied");
          }).catch(function () {
            if ($("tilt-hint")) $("tilt-hint").textContent = str;
          });
        } else {
          if ($("tilt-hint")) $("tilt-hint").textContent = str;
        }
      }).finally(function () {
        btn.disabled = false;
        btn.textContent = tr("tiltShareBtn");
      });
    });

    var stage = $("tilt-stage");
    if (stage) {
      stage.addEventListener("dragstart", function (e) { e.preventDefault(); });
      stage.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (tiltState.phase === "entrance" || spinRise.pending) return;
        tiltState.dragging = true;
        tiltState.phase = "drag";
        tiltState.pointerId = e.pointerId;
        tiltState.dragStartX = e.clientX;
        tiltState.dragStartY = e.clientY;
        tiltState.dragBaseRx = tiltState.rx;
        tiltState.moved = 0;
        tiltState.downT = performance.now();
        tiltState.lastPX = null; tiltState.lastPY = null;
        tiltState.lastMoveT = tiltState.downT;
        tiltState.velY = 0; tiltState.velX = 0;
        stage.classList.add("is-grabbing");
        try { stage.setPointerCapture(e.pointerId); } catch (_) {}
        if (e.cancelable) e.preventDefault();
      });
      stage.addEventListener("pointermove", function (e) {
        if (!tiltState.dragging || tiltState.phase !== "drag") return;
        if (tiltState.pointerId != null && e.pointerId !== tiltState.pointerId) return;
        var now = performance.now();
        var prevX = tiltState.lastPX == null ? tiltState.dragStartX : tiltState.lastPX;
        var prevY = tiltState.lastPY == null ? tiltState.dragStartY : tiltState.lastPY;
        // Use incremental delta from previous move for velocity, absolute from start for position.
        if (tiltState.lastPX == null) { prevX = tiltState.dragStartX; prevY = tiltState.dragStartY; }
        var dxStep = e.clientX - prevX;
        var dyStep = e.clientY - prevY;
        tiltState.lastPX = e.clientX;
        tiltState.lastPY = e.clientY;
        var dRy = dxStep * TILT_DEG_PER_PX;
        tiltState.ry += dRy;
        var rxNext = tiltState.rx - dyStep * TILT_RX_PER_PX;
        rxNext = Math.max(-35, Math.min(35, rxNext));
        var dRx = rxNext - tiltState.rx;
        tiltState.rx = rxNext;
        var dtMs = Math.max(1, now - tiltState.lastMoveT);
        var instY = dRy / dtMs * 16.67;
        var instX = dRx / dtMs * 16.67;
        tiltState.velY = tiltState.velY * 0.3 + instY * 0.7;
        tiltState.velX = tiltState.velX * 0.3 + instX * 0.7;
        tiltState.lastMoveT = now;
        tiltState.moved = Math.max(tiltState.moved, Math.hypot(e.clientX - tiltState.dragStartX, e.clientY - tiltState.dragStartY));
        applyTiltCardTransform();
        if (e.cancelable) e.preventDefault();
      });
      function endTiltDrag(e, cancelled) {
        if (!tiltState.dragging) return;
        if (e && tiltState.pointerId != null && e.pointerId !== tiltState.pointerId) return;
        tiltState.dragging = false;
        tiltState.pointerId = null;
        tiltState.lastPX = null; tiltState.lastPY = null;
        stage.classList.remove("is-grabbing");
        var now = performance.now();
        var isTap = !cancelled && tiltState.moved < 10 && (now - tiltState.downT) < 450;
        if (isTap) {
          tiltState.velY = 0; tiltState.velX = 0;
          flipTiltCard180();
          return;
        }
        if (now - tiltState.lastMoveT > 90) { tiltState.velY = 0; tiltState.velX = 0; }
        tiltState.velY = Math.max(-40, Math.min(40, tiltState.velY));
        tiltState.velX = Math.max(-12, Math.min(12, tiltState.velX));
        if (Math.abs(tiltState.velY) < 0.45) {
          tiltState.settleTarget = Math.round(tiltState.ry / 180) * 180;
          tiltState.phase = "settle";
        } else {
          tiltState.phase = "coast";
        }
      }
      stage.addEventListener("pointerup", function (e) { endTiltDrag(e, false); });
      stage.addEventListener("pointercancel", function (e) { endTiltDrag(e, true); });
      stage.addEventListener("lostpointercapture", function (e) { endTiltDrag(e, false); });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && tiltState.open) close3DTiltModal();
    });
    window.__wishoraTiltApi = { load: loadTiltImg, hidden: tiltPhotoHidden, medallion: buildTiltMedallion, portrait: buildTiltPortrait };
  }

  // Expose tilt portrait helpers (declared inside init3DTiltModal) to populateTiltModal for live framing.

  var SHARE_API_BASE = "https://wishora-share.muthurajjeyabal.workers.dev";
  var shareLinkCache = {};

  function compressPhotoForShare(dataUrl) {
    if (!dataUrl || typeof dataUrl !== "string" || dataUrl.indexOf("data:image/") !== 0) {
      return Promise.resolve(null);
    }
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        try {
          var iw = img.naturalWidth || img.width || 1;
          var ih = img.naturalHeight || img.height || 1;
          var maxSide = 512;
          var sc = Math.min(1, maxSide / Math.max(iw, ih));
          var w = Math.max(1, Math.round(iw * sc));
          var h = Math.max(1, Math.round(ih * sc));
          var c = document.createElement("canvas");
          c.width = w; c.height = h;
          var ctx = c.getContext("2d");
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);

          var out = "";
          try { out = c.toDataURL("image/webp", 0.82); } catch (_) { out = ""; }
          if (out && out.indexOf("data:image/webp") === 0 && out.length <= 320000) {
            return resolve(out);
          }
          if (out && out.indexOf("data:image/webp") === 0) {
            try { out = c.toDataURL("image/webp", 0.66); } catch (_) {}
            if (out.length <= 320000) return resolve(out);
          }
          var sc2 = Math.min(1, 384 / Math.max(iw, ih));
          c.width = Math.max(1, Math.round(iw * sc2));
          c.height = Math.max(1, Math.round(ih * sc2));
          ctx = c.getContext("2d");
          ctx.clearRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0, c.width, c.height);
          try { out = c.toDataURL("image/webp", 0.72); } catch (_) { out = ""; }
          if (out && out.indexOf("data:image/webp") === 0 && out.length <= 320000) {
            return resolve(out);
          }
          try { out = c.toDataURL("image/jpeg", 0.78); } catch (_) { out = ""; }
          resolve(out && out.length <= 320000 ? out : null);
        } catch (_) {
          resolve(null);
        }
      };
      img.onerror = function () { resolve(null); };
      img.src = dataUrl;
    });
  }

  function createShortShareLink(opts) {
    opts = opts || {};
    var reveal = opts.reveal || "";
    var occStr = state.section + ":" + (state.occ[state.section] || "");
    var up = state.upload || "";
    var cacheKey = [
      state.template, occStr, state.to || "", currentMessage() || "",
      state.when || "", state.place || "", state.from || "", state.lang || "",
      state.style || "", state.font3d || "", tiltState.mode || "", reveal, state.hidePhoto ? "np" : "",
      JSON.stringify(getInv()),
      (window.WishoraVisitingCard && currentTpl().isVisitingCard) ? JSON.stringify(window.WishoraVisitingCard.shareData()) : "",
      up.length, up.slice(0, 48), up.slice(-32)
    ].join("|");

    if (shareLinkCache[cacheKey]) {
      return Promise.resolve(shareLinkCache[cacheKey]);
    }

    var fallbackUrl = (function () {
      var u = new URL("https://wishora.jmrapps.com/");
      u.searchParams.set("tpl", state.template);
      if (reveal === "tilt") {
        u.searchParams.set("reveal", "tilt");
        u.searchParams.set("mode", tiltState.mode || "text-front");
      } else if (reveal) {
        u.searchParams.set("reveal", reveal);
      }
      var invFb = getInv();
      if (hasSmartInvite(invFb)) {
        if (invFb.date) u.searchParams.set("ed", invFb.date);
        if (invFb.time) u.searchParams.set("et", invFb.time);
        if (invFb.reception) u.searchParams.set("er", invFb.reception);
        if (invFb.venue) u.searchParams.set("ev", invFb.venue);
        if (invFb.mapsUrl && sanitizeHttpUrl(invFb.mapsUrl)) u.searchParams.set("em", sanitizeHttpUrl(invFb.mapsUrl));
        if (invFb.host) u.searchParams.set("ep", invFb.host);
        if (invFb.phone) u.searchParams.set("eh", invFb.phone);
        if (state.to) u.searchParams.set("to", state.to);
        if (currentMessage()) u.searchParams.set("msg", currentMessage());
        if (reveal === "tilt") u.searchParams.set("viewer", "1");
      }
      return u.toString();
    })();

    return compressPhotoForShare(state.upload).then(function (photoDataUrl) {
      var curT = currentTpl();
      var payload = {
        template: state.template || "",
        occasion: occStr,
        name: state.to || "",
        message: currentMessage() || "",
        date: state.when || "",
        venue: state.place || "",
        from: state.from || "",
        lang: state.lang || "en",
        style: state.style || "",
        font3d: state.font3d || "",
        tiltMode: tiltState.mode || "text-front",
        reveal: reveal,
        fantasyId: (curT && curT.isFantasy3D) ? state.template : "",
        photoDataUrl: photoDataUrl,
        noPhoto: !!(state.hidePhoto || (state.upload === null && state.photo === "none")),
        inv: hasSmartInvite(getInv()) ? Object.assign({}, getInv(), { mapsUrl: sanitizeHttpUrl(getInv().mapsUrl) }) : null,
        vcard: (curT && curT.isVisitingCard && window.WishoraVisitingCard) ? window.WishoraVisitingCard.shareData() : null
      };
      if (curT && curT.isVisitingCard) payload.ogTitle = String(state.to || "").trim() || "Visiting Card";
      return makeOgThumbnail().then(function (og) {
        if (og) payload.ogImg = og;
        var occNow = currentOcc();
        var nm = String(state.to || "").trim();
        payload.ogTitle = ((occNow && occNow.title) || (nm ? nm : "") || "Wishora 3D Card");
        payload.ogDesc = "Tap to open 3D Card ✨";
      }, function () {}).then(function () {
      return fetch(SHARE_API_BASE + "/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (resp) {
        if (!resp.ok) throw new Error("share_http_" + resp.status);
        return resp.json();
      }).then(function (data) {
        if (!data || !data.id) throw new Error("share_bad_response");
        // Rich preview link: WhatsApp/Facebook read the card thumbnail + title from the Worker page,
        // which instantly redirects people to https://wishora.jmrapps.com/?s=<id>&reveal=tilt
        var finalUrl = SHARE_API_BASE + "/c/" + encodeURIComponent(data.id) + (payload.noPhoto ? "?np=1" : "");
        shareLinkCache[cacheKey] = finalUrl;
        return finalUrl;
      });
      });
    }).catch(function () {
      return fallbackUrl;
    });
  }

  // 300x300 JPEG thumbnail of the current card for the compact WhatsApp small-photo link preview (<= 80 KB).
  function makeOgThumbnail() {
    var api = window.WishoraExport;
    if (!api || !api.makePng) return Promise.resolve(null);
    return api.makePng().then(function (item) {
      return new Promise(function (resolve) {
        var url = URL.createObjectURL(item.blob);
        var img = new Image();
        img.onload = function () {
          try {
            var S = 300;
            var c = document.createElement("canvas");
            c.width = S; c.height = S;
            var ctx = c.getContext("2d");
            var iw = img.naturalWidth || 1, ih = img.naturalHeight || 1;
            try {
              ctx.filter = "blur(18px) brightness(0.55)";
              var cs = Math.max(S / iw, S / ih) * 1.1;
              ctx.drawImage(img, (S - iw * cs) / 2, (S - ih * cs) / 2, iw * cs, ih * cs);
              ctx.filter = "none";
            } catch (_) {
              ctx.fillStyle = "#1a0f2a"; ctx.fillRect(0, 0, S, S);
            }
            var pad = 7;
            var fs = Math.min((S - pad * 2) / iw, (S - pad * 2) / ih);
            var dw = iw * fs, dh = ih * fs;
            ctx.drawImage(img, (S - dw) / 2, (S - dh) / 2, dw, dh);
            // Compact 300x300 square JPEG (<= 80 KB) so WhatsApp shows its small-thumbnail preview.
            var out = "";
            var qs = [0.82, 0.74, 0.66, 0.58, 0.5, 0.42];
            for (var qi = 0; qi < qs.length; qi++) {
              out = c.toDataURL("image/jpeg", qs[qi]);
              if (out.length <= 80 * 1024 * 4 / 3 + 32) break;
            }
            resolve(out.indexOf("data:image/jpeg;base64,") === 0 && out.length <= 80 * 1024 * 4 / 3 + 32 ? out : null);
          } catch (_) { resolve(null); }
          try { URL.revokeObjectURL(url); } catch (_) {}
        };
        img.onerror = function () { resolve(null); try { URL.revokeObjectURL(url); } catch (_) {} };
        img.src = url;
      });
    }).catch(function () { return null; });
  }

  function scrollToSharedWish() {
    var target = $("preview-panel") || $("stage-canvas");
    if (!target) return;
    var go = function () {
      try {
        var hdr = document.querySelector("header.site");
        var off = (hdr ? hdr.getBoundingClientRect().height : 0) + 10;
        var top = target.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - off;
        window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: "smooth" });
      } catch (_) {
        try { target.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (__) { target.scrollIntoView(); }
      }
    };
    // Repeat shortly after so late layout shifts (fonts, 3D stage, images) don't leave the wish off-screen.
    setTimeout(go, 120);
    setTimeout(go, 900);
    setTimeout(function () {
      var r = target.getBoundingClientRect();
      if (r.bottom < 80 || r.top > window.innerHeight - 80) go();
    }, 2200);
  }

  function loadSharedGreetingFromUrl(shareId, qp) {
    if (!shareId || !/^[A-Za-z0-9_-]{6,32}$/.test(shareId)) return Promise.resolve(false);
    return fetch(SHARE_API_BASE + "/api/share/" + encodeURIComponent(shareId))
      .then(function (resp) {
        if (!resp.ok) throw new Error("share_load_" + resp.status);
        return resp.json();
      })
      .then(function (data) {
        if (!data || typeof data !== "object") return false;
        if (data.lang && window.WISHORA_I18N && window.WISHORA_I18N[data.lang]) {
          state.lang = data.lang;
          document.documentElement.lang = data.lang;
        }
        if (data.occasion && data.occasion.indexOf(":") > 0) {
          var parts = data.occasion.split(":");
          if (OCCASIONS[parts[0]] && OCCASIONS[parts[0]].some(function (o) { return o.id === parts[1]; })) {
            state.section = parts[0];
            state.occ[parts[0]] = parts[1];
          }
        }
        if (data.template && TEMPLATES.some(function (x) { return x.id === data.template; })) {
          state.template = data.template;
        }
        if (data.vcard && typeof data.vcard === "object" && window.WishoraVisitingCard) {
          try { window.WishoraVisitingCard.setData(data.vcard); } catch (_) {}
        }
        if (typeof data.name === "string") state.to = data.name;
        if (typeof data.from === "string") state.from = data.from;
        if (typeof data.date === "string") state.when = data.date;
        if (typeof data.venue === "string") state.place = data.venue;
        if (data.inv && typeof data.inv === "object") {
          var invIn = getInv();
          ["date", "time", "reception", "venue", "mapsUrl", "host", "phone"].forEach(function (k) {
            if (typeof data.inv[k] === "string") invIn[k] = k === "mapsUrl" ? sanitizeHttpUrl(data.inv[k]) : data.inv[k];
          });
          syncSmartInviteInputsFromState();
        }
        applyInvFromQuery(qp);
        if (typeof data.message === "string") state.messages[msgKey()] = data.message;
        if (data.style) state.style = data.style;
        if (data.font3d) state.font3d = data.font3d;
        if (data.noPhoto === true || (qp && qp.get("np") === "1")) {
          state.hidePhoto = true;
          state.upload = null;
          cachedPhotoKey = "";
          cachedPhotoImg = null;
        } else if (data.photoDataUrl && typeof data.photoDataUrl === "string" && data.photoDataUrl.indexOf("data:image/") === 0) {
          state.hidePhoto = false;
          state.upload = data.photoDataUrl;
          cachedPhotoKey = "";
          cachedPhotoImg = null;
        }
        applyCropFromQuery(qp);
        if ($("to")) $("to").value = state.to || "";
        if ($("from")) $("from").value = state.from || "";
        if ($("when")) $("when").value = state.when || "";
        if ($("place")) $("place").value = state.place || "";
        if ($("message")) $("message").value = currentMessage() || "";
        if ($("simple-name-input")) $("simple-name-input").value = state.to || "";
        if ($("simple-msg-input")) $("simple-msg-input").value = currentMessage() || "";

        return Promise.all([ensurePhotoLoaded(), ensureMagicBgLoaded(currentTpl())]).then(function () {
          update();
          if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(false);
          if (window.WishoraViralCta && typeof window.WishoraViralCta.show === "function") window.WishoraViralCta.show();
          var rev = (qp && qp.get("reveal")) || data.reveal || "";
          // Shared WhatsApp link (?s=<id>): bring the restored wish into view so friends see it instantly.
          // The fullscreen recipient 3D viewer covers the page, so never scroll underneath it.
          if (!(rev === "tilt" || (qp && qp.get("view") === "3dtilt"))) scrollToSharedWish();
          if (rev === "tilt" || (qp && qp.get("view") === "3dtilt")) {
            var m = (qp && qp.get("mode")) || data.tiltMode || "text-front";
            if (qp && qp.get("s")) enableTiltShareViewer();
            setTimeout(function () { open3DTiltModal(m); }, 120);
          } else if (rev === "envelope") {
            setTimeout(function () { openEnvelopeReveal(false); }, 180);
          }
          return true;
        });
      })
      .catch(function () { return false; });
  }


  function init() {
    if (!$("maker")) return;
    var body = document.body;
    var ps = body.getAttribute("data-section");
    var po = body.getAttribute("data-occasion");
    var pp = body.getAttribute("data-photo");
    var pickPhoto = "";
    try {
      var pickRaw = (new URLSearchParams(window.location.search)).get("occ") || "";
      if (/^(vcard|visiting-card|visitingcard|business)$/i.test(pickRaw.trim())) window.__wishoraVcardDeepLink = true;
      var pickParts = pickRaw.split(":");
      if (pickParts.length === 2 && OCCASIONS[pickParts[0]] && OCCASIONS[pickParts[0]].some(function (o) { return o.id === pickParts[1]; })) {
        ps = pickParts[0]; po = pickParts[1];
        pp = ps === "invite" ? (po === "bdayparty" ? "child" : (po === "wedding" || po === "engagement" ? "couple" : "family")) : ps === "birthday" ? "child" : ps === "anniversary" ? "couple" : (po === "pongal" ? "pot" : "family");
        pickPhoto = pp;
      }
    } catch (_) {}
    if (ps && OCCASIONS[ps]) {
      state.section = ps;
      state.to = DEFAULTS[ps].to; state.from = DEFAULTS[ps].from; state.when = DEFAULTS[ps].when; state.place = DEFAULTS[ps].place;
      if (po) state.occ[ps] = po;
      if (pp) state.photo = pp;
      state.track = ps === "invite" ? "wedding" : ps === "festival" ? "festive" : "celebration";
    }
    $("occasion").addEventListener("change", function (e) { var prevO = state.occ[state.section]; var prevD = currentDefaults(state.section, prevO); state.occ[state.section] = e.target.value; var nextD = currentDefaults(state.section, state.occ[state.section]); if (!state.to || state.to === prevD.to) { state.to = nextD.to; state.from = nextD.from; state.when = nextD.when; state.place = nextD.place; } stageStart = performance.now(); update(); if (!document.body.getAttribute("data-occasion")) showGalleryOccasion(state.section, state.occ[state.section]); });
    $("to").addEventListener("input", function (e) { state.to = e.target.value; if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(false); });
    wireSmartInviteInputs();
    $("from").addEventListener("input", function (e) { state.from = e.target.value; });
    $("when").addEventListener("input", function (e) { state.when = e.target.value; });
    $("place").addEventListener("input", function (e) { state.place = e.target.value; });
    $("message").addEventListener("input", function (e) { state.messages[msgKey()] = e.target.value; if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(false); });
    $("reset-message").addEventListener("click", function () { delete state.messages[msgKey()]; update(); });
    if ($("no-photo-toggle")) $("no-photo-toggle").addEventListener("click", function () {
      var turningOn = !state.hidePhoto;
      if (turningOn) {
        state.hidePhoto = true;
        state.photoBeforeHide = { upload: state.upload, uploadOriginal: state.uploadOriginal, photo: state.photo, bgRemoved: state.bgRemoved, cutout: state.uploadCutout };
      } else {
        state.hidePhoto = false;
        var pb = state.photoBeforeHide;
        if (pb) {
          state.upload = pb.upload; state.uploadOriginal = pb.uploadOriginal; state.bgRemoved = pb.bgRemoved; state.uploadCutout = pb.cutout;
          if (pb.photo && pb.photo !== "none") state.photo = pb.photo;
        }
        if (state.upload === null && (!state.photo || state.photo === "none")) state.photo = "family";
      }
      cachedPhotoKey = "";
      ensurePhotoLoaded().then(function () { update(); if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(false); });
      update();
    });
    if ($("photo-none-btn")) $("photo-none-btn").addEventListener("click", function () {
      /* Same behaviour as the former "No Photo" tile */
      state.photo = "none"; state.upload = null; state.uploadOriginal = null; state.bgRemoved = false; state.bgMethod = ""; state.uploadCutout = null; state.bgAutoState = ""; state.bgJob++;
      ensurePhotoLoaded(); update();
    });
    if ($("photo-upload-cta")) $("photo-upload-cta").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); $("photo-file").click(); }
    });
    $("photo-file").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      if (f.type.indexOf("image/") !== 0) { $("photo-note").textContent = tr("photoNotImage"); return; }
      var reader = new FileReader();
      reader.onload = function () { if (typeof reader.result === "string") { state.hidePhoto = false; state.uploadOriginal = reader.result; state.upload = reader.result; state.bgRemoved = false; state.bgMethod = ""; state.uploadCutout = null; state.bgAutoState = ""; state.bgPref = "auto"; state.bgJob++; state.crop = { zoom: 1, x: 0, y: 0 }; if ($("bg-status")) $("bg-status").textContent = tr("bgIdle"); ensurePhotoLoaded().then(function () { update(); openCrop(); autoRemoveBg(); }); } };
      e.target.value = "";
      reader.onerror = function () { $("photo-note").textContent = tr("photoOpenErr"); };
      reader.readAsDataURL(f);
    });
    $("premium").addEventListener("change", function (e) { state.premium = e.target.checked; update(); });
    $("play-3d-btn").addEventListener("click", playLiveWithAudio);
    $("stop-audio-btn").addEventListener("click", stopLiveAudio);
    $("download-png-btn").addEventListener("click", downloadPng);
    $("download-video-btn").addEventListener("click", downloadVideo);
    if ($("download-gif-btn")) $("download-gif-btn").addEventListener("click", downloadGif);
    if ($("ai-btn")) $("ai-btn").addEventListener("click", generateAiMessage);
    if ($("ai-design-btn")) $("ai-design-btn").addEventListener("click", generateAiDesign);
    if ($("ai-design-undo")) $("ai-design-undo").addEventListener("click", undoAiDesign);
    if ($("bg-remove-ai-btn")) $("bg-remove-ai-btn").addEventListener("click", function () { runBgRemove("ai"); });
    if ($("bg-remove-color-btn")) $("bg-remove-color-btn").addEventListener("click", function () {
      if (!state.uploadOriginal) return;
      state.bgPref = "auto";
      state.uploadCutout = null;
      autoRemoveBg("color");
    });
    if ($("bg-seg-auto")) $("bg-seg-auto").addEventListener("click", function () {
      if (state.uploadOriginal === null) return;
      state.bgPref = "auto";
      if (state.uploadCutout) {
        state.upload = state.uploadCutout; state.bgRemoved = true;
        ensurePhotoLoaded().then(function () { update(); });
      } else if (state.bgAutoState !== "working") {
        autoRemoveBg();
      } else { update(); }
    });
    if ($("bg-seg-orig")) $("bg-seg-orig").addEventListener("click", function () {
      if (state.uploadOriginal === null) return;
      state.bgPref = "original";
      state.upload = state.uploadOriginal; state.bgRemoved = false;
      ensurePhotoLoaded().then(function () { update(); });
    });
    if ($("bg-restore-btn")) $("bg-restore-btn").addEventListener("click", restoreOriginalPhoto);
    if ($("bg-sens")) $("bg-sens").addEventListener("input", function (e) {
      state.bgSensitivity = Number(e.target.value) || 50;
      if ($("bg-sens-val")) $("bg-sens-val").textContent = state.bgSensitivity + "%";
    });
    if ($("bg-halo")) $("bg-halo").addEventListener("change", function (e) { state.bgHalo = e.target.checked; });

    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang-btn"));
      });
    });

    /* ?lang= URL override, then saved wishora_lang, then English by default */
    var initialLang = window.WishoraI18n && window.WishoraI18n.initialLang ? window.WishoraI18n.initialLang() : "en";
    state.lang = initialLang;
    state.aiLang = initialLang;
    if (initialLang !== "ta") {
      var idf = currentDefaults(state.section);
      state.to = idf.to; state.from = idf.from; state.when = idf.when; state.place = idf.place;
    }
    if (window.WishoraI18n) window.WishoraI18n.applyDom(initialLang);
    else document.documentElement.classList.remove("i18n-pending");

    Array.prototype.forEach.call(document.querySelectorAll("[data-choose-section]"), function (btn) {
      btn.addEventListener("click", function () {
        chooseOccasion(btn.getAttribute("data-choose-section"), btn.getAttribute("data-choose-occasion"), btn.getAttribute("data-choose-photo"));
        var m = $("maker");
        if (m) m.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    window.WishoraStudio = {
      pick: function (sec, occId, photo) {
        if (!OCCASIONS[sec]) return;
        chooseOccasion(sec, occId, photo);
        showStudioStep("step-template", false);
      },
      pickStyle: function (styleId) {
        if (!CARD_STYLES.some(function (c) { return c.id === styleId; })) return;
        state.cardStyle = styleId;
        if (styleId === "crystal-asian" && !currentTpl().crystal) state.template = "crystal-palace";
        stageStart = performance.now();
        update();
      },
      showStep: showStudioStep
    };
    try {
      var stParam = new URLSearchParams(location.search).get("style");
      if (stParam && CARD_STYLES.some(function (c) { return c.id === stParam; })) {
        state.cardStyle = stParam;
        if (stParam === "crystal-asian" && !currentTpl().crystal) state.template = "crystal-palace";
      }
    } catch (_) {}

    if ($("step-prev")) $("step-prev").addEventListener("click", function () {
      if (currentStepIdx > 0) showStudioStep(STEP_IDS[currentStepIdx - 1], true);
    });
    if ($("step-next")) $("step-next").addEventListener("click", function () {
      if (currentStepIdx < STEP_IDS.length - 1) showStudioStep(STEP_IDS[currentStepIdx + 1], true);
    });
    showStudioStep(pickPhoto ? "step-template" : "step-event", false);
    if (pickPhoto) {
      var mk = $("maker");
      if (mk) setTimeout(function () { mk.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
    }

    initPhase1();
    initWishora20();
    init3DTilt();
    initHeroParticles();
    initScrollReveal();
    initEnvelopeModal();
    init3DTiltModal();
    if (window.WishoraStudio) {
      window.WishoraStudio.open3DTilt = open3DTiltModal;
      window.WishoraStudio.setTiltMode = setTiltMode;
      window.WishoraStudio.selectMagic = function (tplId) {
        var found = TEMPLATES.filter(function (x) { return x.id === tplId; })[0];
        if (!found) return;
        chooseOccasion("birthday", "bday", "child");
        state.template = found.id;
        ensureMagicBgLoaded(found).then(function () { update(); });
        enterMagic1TapPhotoFlow(found);
      };
    }
    initSimpleCalmEditor();
    if (window.WishoraPhotoStudio3D) {
      window.WishoraPhotoStudio3D.onChange(function () {
        try { cachedPhotoKey = cachedPhotoKey; } catch (_) {}
        try { if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(true); } catch (_) {}
        try { var tm = $("tilt-modal"); if (tm && !tm.hidden && typeof populateTiltModal === "function") populateTiltModal(); } catch (_) {}
        try { update(); } catch (_) {}
      });
    }
    // Wire Simple 1-Screen Creator primary buttons (Download HD, WhatsApp Share, Change Template)
    if ($("simple-download-hd")) {
      $("simple-download-hd").addEventListener("click", function () { downloadPng(); });
    }
    if ($("simple-download-gif")) {
      $("simple-download-gif").addEventListener("click", function () {
        downloadGif();
        var nt = $("download-note");
        if (nt && nt.scrollIntoView) setTimeout(function () { try { nt.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {} }, 300);
      });
    }
    // Privacy: when the Share sheet (wishora-share-plus.js) is present, it owns this button.
    // Only fall back to creating a 3D link if that sheet script did not load.
    if ($("simple-share-wa")) {
      $("simple-share-wa").addEventListener("click", function () {
        if (window.WishoraSharePlus || $("simple-share-sheet")) return;
        shareInteractive3DLink();
      });
    }
    if ($("simple-change-tpl")) {
      $("simple-change-tpl").addEventListener("click", function () {
        var g = $("gallery");
        if (g) g.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if ($("f3d-replay-btn")) {
      $("f3d-replay-btn").addEventListener("click", function () {
        if (window.WishoraFantasy3D) window.WishoraFantasy3D.replay();
      });
    }
    if ($("f3d-music-btn")) {
      $("f3d-music-btn").addEventListener("click", function () {
        if (!window.WishoraFantasy3D) return;
        var on = window.WishoraFantasy3D.toggleMusic();
        $("f3d-music-btn").textContent = on ? tr("f3dMusicBtn") : tr("f3dMusicMuted");
      });
    }
    if ($("simple-export-3d-video")) {
      $("simple-export-3d-video").addEventListener("click", function () {
        var btn = $("simple-export-3d-video");
        var note = $("download-note");
        var curT = currentTpl();
        if (!window.WishoraFantasy3D || !curT || !curT.isFantasy3D) return;
        var vidSec = (curT && curT.videoDuration) ? curT.videoDuration : 6;
        btn.disabled = true;
        setSimpleBtnLabel(btn, tr("f3dRecording") + " 0s / " + vidSec + "s");
        if (note) note.textContent = tr("f3dRecording");
        window.WishoraFantasy3D.exportVideo(vidSec, function (el, tot) {
          setSimpleBtnLabel(btn, tr("f3dRecording") + " " + Math.ceil(el) + "s / " + tot + "s");
        }).then(function (res) {
          var name = "wishora-" + curT.id + "-3d." + res.ext;
          var url = URL.createObjectURL(res.blob);
          var a = document.createElement("a");
          a.href = url; a.download = name; a.rel = "noopener";
          document.body.appendChild(a); a.click(); a.remove();
          lastVidBlob = res.blob; lastVidName = name; lastKind = "video";
          window.__wishoraLast3dVideo = { name: name, bytes: res.blob.size, mime: res.mime };
          if (note) note.textContent = tr("f3dVideoReady") + " (" + Math.round(res.blob.size / 1024) + " KB)";
          btn.disabled = false;
          setSimpleBtnLabel(btn, tr("simpleExport3dVideo"));
          if ($("f3d-music-btn") && window.WishoraFantasy3D) {
            $("f3d-music-btn").textContent = window.WishoraFantasy3D.isMusicOn() ? tr("f3dMusicBtn") : tr("f3dMusicMuted");
          }
        }).catch(function (err) {
          if (note) note.textContent = tr("f3dVideoFail") + (err && err.message ? " (" + err.message + ")" : "");
          btn.disabled = false;
          setSimpleBtnLabel(btn, tr("simpleExport3dVideo"));
          if ($("f3d-music-btn") && window.WishoraFantasy3D) {
            $("f3d-music-btn").textContent = window.WishoraFantasy3D.isMusicOn() ? tr("f3dMusicBtn") : tr("f3dMusicMuted");
          }
        });
      });
    }
    // Default homepage to a real 3D studio artwork template if no URL param overrides it
    if (!document.body.getAttribute("data-occasion") && !pickPhoto) {
      var curT = currentTpl();
      if (!curT || !curT.isArt3D) {
        chooseOccasion("birthday", "bday", "child");
        state.template = "true3d-bday-diorama";
        state.messages[msgKey()] = "";
        if ($("message")) { $("message").value = ""; $("message").placeholder = "Optional short message..."; }
        state.bgPref = "auto";
      }
    }
    ensurePhotoLoaded();
    ensureMagicBgLoaded(currentTpl());
    update();
    startLoop();
    try {
      var qp = new URLSearchParams(location.search);
      var shareIdParam = qp.get("s");
      if (shareIdParam) {
        loadSharedGreetingFromUrl(shareIdParam, qp);
      } else {
        var tplParam = qp.get("tpl");
        if (window.__wishoraVcardDeepLink && !(tplParam && TEMPLATES.some(function (x) { return x.id === tplParam; }))) tplParam = "vcard-obsidian-gold";
        if (tplParam && /^vcard/i.test(qp.get("occ") || "") && !TEMPLATES.some(function (x) { return x.id === tplParam; })) tplParam = "vcard-obsidian-gold";
        if (tplParam && TEMPLATES.some(function (x) { return x.id === tplParam; })) {
          var tpObj = TEMPLATES.filter(function (x) { return x.id === tplParam; })[0];
          if (tplParam.indexOf("christmas") >= 0) chooseOccasion("festival", "christmas", "family");
          else if (tplParam.indexOf("newyear") >= 0) chooseOccasion("festival", "newyear", "family");
          else if (tplParam.indexOf("pongal") >= 0) chooseOccasion("festival", "pongal", "family");
          else if (tplParam.indexOf("diwali") >= 0) chooseOccasion("festival", "diwali", "family");
          else if (tplParam.indexOf("wedding") >= 0) chooseOccasion("invite", "wedding", "couple");
          else if (tplParam.indexOf("anniv") >= 0) chooseOccasion("anniversary", "anniv", "couple");
          else if (tpObj.forOcc && tpObj.forOcc.indexOf("bday") >= 0) chooseOccasion("birthday", "bday", "child");
          state.template = tplParam;
          if (tpObj.isVisitingCard) {
            activeSimpleCat = "visiting-card";
            try { showSimpleCategory("visiting-card"); } catch (_) {}
            if (window.WishoraVisitingCard && window.WishoraVisitingCard.landOnGallery) window.WishoraVisitingCard.landOnGallery();
          }
          ensureMagicBgLoaded(tpObj).then(function () {
            update();
            if (typeof syncFantasy3DStage === "function") syncFantasy3DStage(false);
          });
        }
        if (qp.get("to")) { state.to = qp.get("to").slice(0, 120); if ($("to")) $("to").value = state.to; }
        if (qp.get("msg")) { state.messages[msgKey()] = qp.get("msg").slice(0, 260); if ($("message")) $("message").value = state.messages[msgKey()]; }
        if (qp.get("from")) { state.from = qp.get("from").slice(0, 120); if ($("from")) $("from").value = state.from; }
        applyInvFromQuery(qp);
        if (qp.get("np") === "1") { state.hidePhoto = true; state.upload = null; cachedPhotoKey = ""; cachedPhotoImg = null; }
        if (qp.get("view") === "3dtilt" || qp.get("reveal") === "tilt" || location.hash === "#3dtilt") {
          var modeParam = qp.get("mode") || "text-front";
          if (qp.get("viewer") === "1" || qp.get("s")) enableTiltShareViewer();
          setTimeout(function () { open3DTiltModal(modeParam); }, 350);
        }
      }
    } catch (_) {}
  }

  /* Exposed for WhatsApp share (assets/share.js): the rendered greeting file. */
  window.WishoraExport = {
    createShareLink: createShortShareLink,
    // Privacy: returns an already-created 3D share link for the current card, or "" (never uploads).
    peekShareLink: function (opts) {
      try {
        opts = opts || {};
        var reveal = opts.reveal || "";
        var occStr = state.section + ":" + (state.occ[state.section] || "");
        var up = state.upload || "";
        var cacheKey = [
          state.template, occStr, state.to || "", currentMessage() || "",
          state.when || "", state.place || "", state.from || "", state.lang || "",
          state.style || "", state.font3d || "", tiltState.mode || "", reveal, state.hidePhoto ? "np" : "",
          JSON.stringify(getInv()),
          (window.WishoraVisitingCard && currentTpl().isVisitingCard) ? JSON.stringify(window.WishoraVisitingCard.shareData()) : "",
          up.length, up.slice(0, 48), up.slice(-32)
        ].join("|");
        return shareLinkCache[cacheKey] || "";
      } catch (_) { return ""; }
    },
    // Privacy: builds a link that carries the card design + invitation text in the URL itself.
    // Nothing (no photo, no voice) is sent to any server.
    localShareUrl: function (opts) {
      try {
        opts = opts || {};
        var reveal = opts.reveal || "";
        var u = new URL("https://wishora.jmrapps.com/");
        u.searchParams.set("tpl", state.template);
        if (reveal === "tilt") {
          u.searchParams.set("reveal", "tilt");
          u.searchParams.set("mode", tiltState.mode || "text-front");
        } else if (reveal) {
          u.searchParams.set("reveal", reveal);
        }
        var invFb = getInv();
        if (hasSmartInvite(invFb)) {
          if (invFb.date) u.searchParams.set("ed", invFb.date);
          if (invFb.time) u.searchParams.set("et", invFb.time);
          if (invFb.reception) u.searchParams.set("er", invFb.reception);
          if (invFb.venue) u.searchParams.set("ev", invFb.venue);
          if (invFb.mapsUrl && sanitizeHttpUrl(invFb.mapsUrl)) u.searchParams.set("em", sanitizeHttpUrl(invFb.mapsUrl));
          if (invFb.host) u.searchParams.set("ep", invFb.host);
          if (invFb.phone) u.searchParams.set("eh", invFb.phone);
          if (state.to) u.searchParams.set("to", state.to);
          if (currentMessage()) u.searchParams.set("msg", currentMessage());
          if (reveal === "tilt") u.searchParams.set("viewer", "1");
        }
        if (state.hidePhoto || (state.upload === null && state.photo === "none")) u.searchParams.set("np", "1");
        if (state.lang && state.lang !== "en") u.searchParams.set("lang", state.lang);
        return u.toString();
      } catch (_) { return "https://wishora.jmrapps.com/"; }
    },
    isFantasy: function () { var c = currentTpl(); return !!(c && c.isFantasy3D && window.WishoraFantasy3D); },
    makeFantasyVideo: function (onProg) {
      var c = currentTpl();
      var sec = (c && c.videoDuration) ? c.videoDuration : 6;
      return window.WishoraFantasy3D.exportVideo(sec, function (el) { if (onProg) onProg(Math.ceil(el) + "s"); });
    },
    latest: function () {
      if (lastKind === "video" && lastVidBlob) return { blob: lastVidBlob, name: lastVidName, kind: "video" };
      if (lastKind === "gif" && lastGifBlob) return { blob: lastGifBlob, name: lastGifName, kind: "gif" };
      if (lastPngBlob) return { blob: lastPngBlob, name: lastPngName, kind: "png" };
      if (lastVidBlob) return { blob: lastVidBlob, name: lastVidName, kind: "video" };
      if (lastGifBlob) return { blob: lastGifBlob, name: lastGifName, kind: "gif" };
      return null;
    },
    makePng: function () {
      var curT = currentTpl();
      if (curT && curT.isFantasy3D && window.WishoraFantasy3D) {
        return window.WishoraFantasy3D.capturePngBlob().then(function (blob) {
          var name = "wishora-" + curT.id + "-3d-hd.png";
          lastPngBlob = blob; lastPngName = name; lastKind = "png";
          return { blob: blob, name: name, kind: "png" };
        });
      }
      var dims = currentDims();
      var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      return Promise.all([ready, ensurePhotoLoaded(), ensureMagicBgLoaded(currentTpl())]).then(function (res) {
        var canvas = document.createElement("canvas");
        canvas.width = dims.w; canvas.height = dims.h;
        var ctx = canvas.getContext("2d");
        renderFrame(ctx, dims.w, dims.h, 3.8, res[1], dims.wide, true);
        if (window.WishoraDrawWatermark) window.WishoraDrawWatermark(ctx, dims.w, dims.h);
        return new Promise(function (resolve, reject) {
          canvas.toBlob(function (b) {
            if (!b) { reject(new Error("toBlob failed")); return; }
            resolve({ blob: b, name: "wishora-" + currentOcc().id + "-" + state.quality + "-" + dims.w + "x" + dims.h + ".png", kind: "png" });
          }, "image/png");
        });
      });
    }
  };


  function setSimpleBtnLabel(btn, text) {
    if (!btn) return;
    var b = btn.querySelector(".simple-dl-txt b");
    if (b) b.textContent = text; else btn.textContent = text;
  }

  /* ---------- Calm 3-step simple editor: 3D Preview pill, Download sheet, Copy 3D Link ---------- */
  function initSimpleCalmEditor() {
    if (!document.querySelector(".simple-two-actions")) return;
    var pill = $("simple-3d-preview-pill");
    if (pill) pill.addEventListener("click", function (e) { e.stopPropagation(); open3DTiltModal(); });

    // Keep Envelope / Cinema / 3D Tilt & Flip reachable, but out of the calm main view: move into More Options.
    var bar = document.querySelector(".simple-preview-pills");
    var moreBody = document.querySelector("#more-options-drawer .more-options-body");
    if (bar && moreBody && !$("simple-preview-extras")) {
      var extras = document.createElement("div");
      extras.className = "adv-group simple-preview-extras";
      extras.id = "simple-preview-extras";
      var lbl = document.createElement("div");
      lbl.className = "lbl";
      lbl.id = "simple-preview-extras-lbl";
      lbl.textContent = tr("simplePreviewExtras");
      extras.appendChild(lbl);
      extras.appendChild(bar);
      moreBody.insertBefore(extras, moreBody.firstChild);
    }

    // Move generated download results (preview image + "download again" links) into the sheet so they stay reachable.
    var results = $("simple-dl-results");
    if (results) {
      ["download-link", "download-img", "download-gif-link", "download-gif-img", "download-video-link", "download-video"].forEach(function (id) {
        var el = $(id);
        if (el) results.appendChild(el);
      });
    }

    var sheet = $("simple-dl-sheet");
    /* Move to <body>: transformed ancestors (reveal animations) would otherwise trap position:fixed */
    if (sheet && sheet.parentNode !== document.body) document.body.appendChild(sheet);
    var opener = $("simple-download-open");
    function openSheet() {
      if (!sheet) return;
      sheet.hidden = false;
      document.body.classList.add("simple-dl-open");
      requestAnimationFrame(function () { sheet.classList.add("is-open"); });
      var c = $("simple-dl-close");
      if (c) setTimeout(function () { try { c.focus({ preventScroll: true }); } catch (_) {} }, 60);
    }
    function closeSheet() {
      if (!sheet) return;
      sheet.classList.remove("is-open");
      document.body.classList.remove("simple-dl-open");
      setTimeout(function () { if (!sheet.classList.contains("is-open")) sheet.hidden = true; }, 220);
      if (opener) try { opener.focus({ preventScroll: true }); } catch (_) {}
    }
    if (opener) opener.addEventListener("click", openSheet);
    if ($("simple-dl-close")) $("simple-dl-close").addEventListener("click", closeSheet);
    if ($("simple-dl-backdrop")) $("simple-dl-backdrop").addEventListener("click", closeSheet);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sheet && !sheet.hidden) closeSheet(); });
    if ($("simple-pro-unlock")) $("simple-pro-unlock").addEventListener("click", function () { closeSheet(); });

    // Save 3D Tilt Video -> existing 3D Tilt viewer recording (tilt-dl-video-btn)
    if ($("simple-download-tilt-video")) $("simple-download-tilt-video").addEventListener("click", function () {
      closeSheet();
      open3DTiltModal();
      setTimeout(function () {
        var vb = $("tilt-dl-video-btn");
        if (vb && !vb.disabled) vb.click();
      }, 450);
    });

    // Copy 3D Link
    var copyBtn = $("simple-copy-3d-link");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      if (copyBtn.disabled) return;
      copyBtn.disabled = true;
      var done = function (url) {
        var finish = function () {
          copyBtn.textContent = "✓ " + tr("simpleCopied");
          copyBtn.classList.add("is-copied");
          setTimeout(function () { copyBtn.textContent = tr("simpleCopy3dLink"); copyBtn.classList.remove("is-copied"); copyBtn.disabled = false; }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(finish, function () { fallbackCopy(url); finish(); });
        } else { fallbackCopy(url); finish(); }
      };
      var last = window.__wishoraLastInteractiveShareUrl;
      createShortShareLink({ reveal: "tilt" }).then(function (u) {
        u = appendCropSuffix(u);
        window.__wishoraLastInteractiveShareUrl = u;
        done(u);
      }).catch(function () { if (last) done(last); else copyBtn.disabled = false; });
    });
    function fallbackCopy(text) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      } catch (_) {}
    }

    // Clean name label in the simple editor
    syncSimpleCalmLabels();
  }
  function syncSimpleCalmLabels() {
    if (!document.querySelector(".simple-two-actions")) return;
    if ($("to-label")) $("to-label").textContent = tr("simpleNameCleanLbl");
    var xl = $("simple-preview-extras-lbl");
    if (xl) xl.textContent = tr("simplePreviewExtras");
    var pb = $("simple-3d-preview-pill");
    if (pb) pb.textContent = tr("simple3dPreview");
  }

  if (window.WishoraVisitingCard) {
    window.WishoraVisitingCard.attach({
      template: function () { return state.template; },
      lang: function () { return state.lang || "en"; },
      name: function () { return state.to || ""; },
      setName: function (v) { state.to = String(v || ""); if ($("to")) $("to").value = state.to; },
      isDefaultName: function (v) {
        var s = String(v || "").trim();
        if (!s) return true;
        var langs = ["en", "ta", "hi", "te", "ml", "kn"];
        var secs = ["festival", "invite", "birthday", "anniversary"];
        for (var i = 0; i < secs.length; i++) {
          if (DEFAULTS[secs[i]] && String(DEFAULTS[secs[i]].to || "").trim() === s) return true;
          for (var j = 0; j < langs.length; j++) {
            try {
              var d = window.WishoraI18n && window.WishoraI18n.defaultsFor(langs[j], secs[i], state.occ[secs[i]]);
              if (d && String(d.to || "").trim() === s) return true;
              var d2 = window.WishoraI18n && window.WishoraI18n.defaultsFor(langs[j], secs[i]);
              if (d2 && String(d2.to || "").trim() === s) return true;
            } catch (_) {}
          }
        }
        return /^(dear family & friends|dear friend|அனைவருக்கும்)$/i.test(s);
      },
      hasUpload: function () { return state.upload !== null && !state.hidePhoto; },
      photoImg: function () { return cachedPhotoImg; },
      ratioDims: function () { var r = currentRatio(); return state.quality === "4k" ? r.k4.slice() : r.hd.slice(); },
      peekShareLink: function () { try { return window.WishoraExport.peekShareLink({ reveal: "tilt" }) || ""; } catch (_) { return ""; } },
      restoreNameLabel: function () { try { syncSimpleCalmLabels(); } catch (_) {} },
      refreshPhotoLabel: function () { try { update(); } catch (_) {} }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
