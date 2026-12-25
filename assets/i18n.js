/* Wishora Phase 2 Multi-language Dictionary (Tamil, English, Hindi) – by JMR Apps */
(function () {
  "use strict";

  var UI = {
    ta: {
      navStudio: "3D ஸ்டுடியோ",
      navGallery: "டெம்ப்ளேட் கேலரி",
      navOccasions: "நிகழ்வுகள்",
      navPlans: "இலவசம் / கட்டணம்",
      heroEyebrow: "JMR Apps · உலாவியில் இயங்கும் 3D & AI அழைப்பிதழ் ஸ்டுடியோ",
      heroTitle: "பார்ப்பவர்களை பிரமிக்க வைக்கும் 3D வாழ்த்துகளும் திருமண அழைப்பிதழ்களும்",
      heroLead: "ஆப் எதுவும் நிறுவத் தேவையில்லை. தமிழ், English, हिन्दी, తెలుగు, മലയാളം, ಕನ್ನಡ ஆகிய ஆறு மொழிகளில் AI செய்தி, AI வடிவமைப்பு பரிந்துரை, புகைப்பட பின்னணி நீக்கம், 3D அனிமேஷன் மற்றும் இசையுடன் HD/4K படம் & வீடியோவாகப் பதிவிறக்குங்கள்.",
      badge1: "✦ 3D சுழலும் எழுத்துகள் · நியான் · வெடி · பூ",
      badge2: "♪ இசையுடன் 3D வீடியோ பதிவிறக்கம்",
      badge3: "✨ AI செய்தி & AI வடிவமைப்பு (6 மொழிகள்)",
      badge4: "✂ புகைப்பட பின்னணி நீக்கம் · HD & 4K",
      galleryTitle: "டெம்ப்ளேட் கேலரி",
      galleryLead: "நிகழ்வு வாரியாக 3D டெம்ப்ளேட்களைப் பாருங்கள். பிடித்த டெம்ப்ளேட்டைத் தொட்டால் அது 3D ஸ்டுடியோவில் திறக்கும்.",
      studioTitle: "Wishora 3D ஸ்டுடியோ",
      studioLead: "நிகழ்வு, மொழி, பெயர், புகைப்படம் மற்றும் 3D டெம்ப்ளேட்டைத் தேர்ந்தெடுங்கள். AI செய்தி, AI வடிவமைப்பு, பின்னணி நீக்கம் அனைத்தும் உலாவியிலேயே வேலை செய்யும்.",
      lblSection: "1. பிரிவு",
      lblOccasion: "2. நிகழ்வு",
      lblToInvite: "3. மணமக்கள் / விழா நாயகர் பெயர்",
      lblToWish: "3. யாருக்கு (பெயர்)",
      phTo: "பெயர்",
      lblFromInvite: "அழைப்பவர்",
      lblFromWish: "அனுப்புபவர் பெயர்",
      phFrom: "உங்கள் பெயர் / குடும்பம்",
      lblWhen: "நாள் மற்றும் நேரம்",
      phWhen: "எ.கா. ஞாயிறு, காலை 9:00",
      lblPlace: "இடம்",
      phPlace: "எ.கா. மதுரை",
      aiWriterTitle: "✨ AI வாழ்த்து / அழைப்பு எழுத்தாளர்",
      aiWriterLang: "செய்தி மொழி",
      aiWriterPh: "விருப்பக் குறிப்பு (எ.கா. கோவில் திருமணம், அம்மா பிறந்தநாள்)",
      aiWriterBtn: "✨ AI 3 செய்திகள் எழுது",
      aiWriterIdle: "ஒவ்வொரு நிகழ்விற்கும் 3 தனிப்பட்ட செய்திகளை Cloudflare Workers AI உடனே உருவாக்கும்.",
      aiWriterLoading: "AI 3 செய்திகளை உருவாக்குகிறது...",
      aiWriterDone: "3 AI செய்திகள் உருவாக்கப்பட்டன. பிடித்ததைத் தொட்டு அட்டையில் பயன்படுத்துங்கள்.",
      aiWriterErr: "இப்போது AI சேவையைத் தொடர்புகொள்ள முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.",
      aiDesignTitle: "🎨 AI வடிவமைப்பு பரிந்துரை (Template · நிறம் · 3D எபெக்ட்)",
      aiDesignPh: "விருப்ப பாணி (எ.கா. அரச தங்கம், மலர் மழை, பட்டாசு கொண்டாட்டம்)",
      aiDesignBtn: "✨ AI வடிவமைப்பு பரிந்துரை",
      aiDesignUndo: "↩ முந்தைய வடிவமைப்பு",
      aiDesignIdle: "தேர்ந்தெடுத்த நிகழ்வுக்குப் பொருத்தமான டெம்ப்ளேட், நிறங்கள், 3D அனிமேஷன் மற்றும் இசையை AI பரிந்துரைக்கும்.",
      aiDesignLoading: "AI உங்கள் நிகழ்வுக்குச் சிறந்த 3D வடிவமைப்பைத் தேர்ந்தெடுக்கிறது...",
      aiDesignDone: "AI வடிவமைப்பு அட்டையில் பயன்படுத்தப்பட்டது!",
      aiDesignErr: "AI வடிவமைப்பு பரிந்துரையை இப்போது பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      lblMessage: "4. செய்தி",
      btnResetMsg: "இயல்புச் செய்திக்குத் திரும்பு",
      editorTitle: "✍ உரை திருத்தி · எழுத்துரு, அளவு, நிறம்",
      editorHint: "மேலே உள்ள பெயர், செய்தி, நாள், இடம் ஆகியவற்றை மாற்றினால் முன்னோட்டத்தில் உடனே தெரியும்.",
      editorFont: "எழுத்துரு",
      editorSize: "எழுத்து அளவு",
      editorTitleColor: "தலைப்பு நிறம்",
      editorNamesColor: "பெயர்கள் நிறம்",
      editorMsgColor: "செய்தி நிறம்",
      editorReset: "எழுத்து தோற்றத்தை இயல்புக்கு மாற்று",
      lblPhoto: "5. புகைப்படம் & பின்னணி நீக்கம்",
      btnUploadPhoto: "உங்கள் புகைப்படத்தைத் தேர்ந்தெடுக்கவும்",
      btnCropPhoto: "✂ வெட்டு / நகர்த்து",
      bgBoxTitle: "🪄 புகைப்பட பின்னணி நீக்கம் (உலாவியில் மட்டும்)",
      bgBtnAi: "✨ AI பின்னணி நீக்கு (நபர்)",
      bgBtnColor: "🎯 நிறம்/பொருள் பின்னணி நீக்கு",
      bgBtnRestore: "↩ அசல் புகைப்படம்",
      bgSensLbl: "விளிம்பு நுட்பம்",
      bgHaloLbl: "தங்க ஒளி வளையம் (கட்-அவுட் பின்புலம்)",
      bgIdle: "புகைப்படம் எந்த சேவையகத்திற்கும் அனுப்பப்படாது. உங்கள் உலாவியிலேயே பின்னணி நீக்கப்படும்.",
      bgWorkingAi: "உலாவியில் AI மாடல் ஏற்றப்பட்டு பின்னணி நீக்கப்படுகிறது...",
      bgWorkingColor: "உலாவியில் விளிம்பு & நிற முறையில் பின்னணி நீக்கப்படுகிறது...",
      bgDoneAi: "✓ பின்னணி நீக்கப்பட்டது (MediaPipe AI Portrait Segmentation · உலாவியில் மட்டும்).",
      bgDoneColor: "✓ பின்னணி நீக்கப்பட்டது (உலாவி விளிம்பு & நிறப் பிரிப்பு · AI அல்ல, சாதனத்திலேயே இயங்கியது).",
      bgDoneFallback: "✓ பின்னணி நீக்கப்பட்டது (AI மாடல் கிடைக்காததால், உலாவி விளிம்பு & நிறப் பிரிப்பு பயன்படுத்தப்பட்டது).",
      bgRestored: "அசல் புகைப்படம் மீட்டெடுக்கப்பட்டது.",
      bgErr: "பின்னணி நீக்க முடியவில்லை. வேறொரு புகைப்படத்தை முயற்சிக்கவும்.",
      lblTemplates: "6. பிரீமியம் 3D டெம்ப்ளேட்",
      lblReveals: "7. 3D திறப்பு அனிமேஷன்",
      lblLetterFx: "8. எழுத்து 3D அனிமேஷன் & எபெக்ட் (நியான் · வெடி · பூ)",
      lblCameraFx: "9. காட்சி வியூ அசைவு (கீழ்→மேல் · மேல்→கீழ் · ஜூம்)",
      lblTracks: "10. பின்னணி இசை (சொந்தமாக உருவாக்கிய இசை)",
      previewTitle: "நேரடி முன்னோட்டம்",
      btnPlay3d: "▶ 3D வீடியோ & இசை இயக்கு",
      btnStopAudio: "■ இசை நிறுத்து",
      dlHead: "⬇ பதிவிறக்கம்",
      dlRatio: "1. அளவு விகிதம்",
      dlQuality: "2. தரம் – HD (1080p) அல்லது 4K (2160p)",
      dlFormat: "3. வீடியோ கோப்பு வகை",
      dlPngBtn: "⬇ படம் பதிவிறக்கு (PNG)",
      dlVideoBtn: "🎬 3D வீடியோ + இசை பதிவிறக்கு",
      plansTitle: "இலவசம் மற்றும் கட்டண மேம்படுத்தல்",
      plansSwitch: "கட்டண 3D மேம்படுத்தல் முன்னோட்டத்தை இயக்கு (பணம் எதுவும் வசூலிக்கப்படாது)",
      cropTitle: "புகைப்படத்தை வெட்டு / நகர்த்து",
      cropHint: "படத்தை விரலால் இழுத்து நகர்த்துங்கள். ஜூம் மூலம் பெரிதாக்கலாம். வட்டத்திற்குள் தெரிவதே அட்டையில் வரும்.",
      cropZoom: "ஜூம்",
      cropApply: "✓ பயன்படுத்து",
      cropReset: "மீட்டமை",
      cropCancel: "ரத்து",
      miniPreview: "நேரடி\nமுன்னோட்டம்",
      freeTag: "இலவசம்",
      paidTag: "கட்டணம் · மாதிரி",
      photoNoteUpload: "உங்கள் புகைப்படம் உங்கள் உலாவியில் மட்டுமே உள்ளது. எங்கும் பதிவேற்றப்படவில்லை.",
      photoNoteSample: "மாதிரிப் புகைப்படம் தேர்ந்தெடுக்கப்பட்டது. உங்கள் சொந்தப் புகைப்படத்தையும் சேர்க்கலாம்.",
      photoNoteNone: "புகைப்படம் இல்லாமல் 3D தங்க முத்திரையுடன் அட்டை உருவாக்கப்படும்.",
      photoErrType: "படக் கோப்பை மட்டும் தேர்ந்தெடுக்கவும்.",
      photoErrRead: "புகைப்படத்தைத் திறக்க முடியவில்லை. மாதிரி புகைப்படத்தைத் தேர்வு செய்யலாம்.",
      aiChoiceLabel: "விருப்பம்",
      aiDesignTpl: "டெம்ப்ளேட்",
      aiDesignReveal: "திறப்பு",
      aiDesignFx: "எழுத்து",
      aiDesignCam: "காட்சி",
      aiDesignMusic: "இசை",
      aiDesignColors: "நிறங்கள்",
      footerNote: "Wishora · JMR Apps உருவாக்கியது · தமிழ், English, हिन्दी 3D & AI வாழ்த்து இணையதளம்"
    },
    en: {
      navStudio: "3D Studio",
      navGallery: "Template Gallery",
      navOccasions: "Occasions",
      navPlans: "Free / Pro",
      heroEyebrow: "JMR Apps · Browser 3D & AI Invitation Studio",
      heroTitle: "Stunning 3D Festival Greetings & Wedding Invitations in Your Browser",
      heroLead: "No app install needed. Create luxury 3D invitations and greetings in Tamil, English, Hindi, Telugu, Malayalam, and Kannada with AI greeting writer, AI design suggestions, on-device photo background removal, 3D animations, original music, and HD/4K downloads.",
      badge1: "✦ 3D Kinetic Letters · Neon · Fireworks · Petals",
      badge2: "♪ 3D Video Export with Original Music",
      badge3: "✨ AI Writer & AI Design (6 Languages)",
      badge4: "✂ Photo Background Remover · HD & 4K",
      galleryTitle: "Template Gallery",
      galleryLead: "Browse 3D templates by occasion. Tap any template to open it directly in the 3D Studio.",
      studioTitle: "Wishora 3D Studio",
      studioLead: "Choose an occasion, language, photo, and 3D template. AI greetings, AI design suggestions, and background removal work right in your browser.",
      lblSection: "1. Category",
      lblOccasion: "2. Occasion",
      lblToInvite: "3. Couple / Celebrant Name",
      lblToWish: "3. Recipient Name",
      phTo: "Name",
      lblFromInvite: "Hosted By",
      lblFromWish: "From (Your Name / Family)",
      phFrom: "Your Name / Family",
      lblWhen: "Date & Time",
      phWhen: "e.g. Sunday, 9:00 AM",
      lblPlace: "Venue / City",
      phPlace: "e.g. Madurai",
      aiWriterTitle: "✨ AI Greeting & Invitation Writer",
      aiWriterLang: "Greeting Language",
      aiWriterPh: "Optional note (e.g. temple wedding, mom's 50th birthday)",
      aiWriterBtn: "✨ Write 3 AI Greetings",
      aiWriterIdle: "Cloudflare Workers AI generates 3 personalized variations for any occasion.",
      aiWriterLoading: "Generating 3 AI greetings...",
      aiWriterDone: "3 AI greetings ready! Tap any option to apply it to your 3D card.",
      aiWriterErr: "Could not reach AI service right now. Please try again shortly.",
      aiDesignTitle: "🎨 AI Design Suggestions (Template · Colors · 3D FX)",
      aiDesignPh: "Style hint (e.g. royal gold temple, floral pastel, neon fireworks)",
      aiDesignBtn: "✨ Suggest AI Design",
      aiDesignUndo: "↩ Undo Design",
      aiDesignIdle: "AI picks the best 3D template, harmonious colors, letter effects, camera motion, and music for your occasion.",
      aiDesignLoading: "AI Art Director is choosing your 3D template, colors & effects...",
      aiDesignDone: "AI design applied to your live 3D card!",
      aiDesignErr: "Could not fetch AI design suggestion right now. Please try again.",
      lblMessage: "4. Message",
      btnResetMsg: "Reset to default message",
      editorTitle: "✍ Text Editor · Font, Size, Colors",
      editorHint: "Changes to names, message, date, and venue appear live on the 3D preview.",
      editorFont: "Font",
      editorSize: "Text Size",
      editorTitleColor: "Title Color",
      editorNamesColor: "Names Color",
      editorMsgColor: "Message Color",
      editorReset: "Reset text styling",
      lblPhoto: "5. Photo & Background Remover",
      btnUploadPhoto: "Upload Your Photo",
      btnCropPhoto: "✂ Crop / Move",
      bgBoxTitle: "🪄 Photo Background Remover (100% On-Device)",
      bgBtnAi: "✨ AI Remove BG (Portrait)",
      bgBtnColor: "🎯 Color/Object Remove BG",
      bgBtnRestore: "↩ Restore Original",
      bgSensLbl: "Edge Sensitivity",
      bgHaloLbl: "Soft golden aura behind cutout",
      bgIdle: "Your photo never leaves your browser. Remove backgrounds right on your device.",
      bgWorkingAi: "Loading on-device AI portrait model & removing background...",
      bgWorkingColor: "Removing background on-device using edge & color segmentation...",
      bgDoneAi: "✓ Background removed via on-device AI Portrait Segmentation (MediaPipe).",
      bgDoneColor: "✓ Background removed via on-device Edge & Color Segmentation (non-AI, local browser).",
      bgDoneFallback: "✓ Background removed via on-device Edge & Color Segmentation (AI model unavailable).",
      bgRestored: "Original photo restored.",
      bgErr: "Could not remove background. Please try another photo.",
      lblTemplates: "6. Premium 3D Template",
      lblReveals: "7. 3D Reveal Animation",
      lblLetterFx: "8. 3D Letter Animation & FX (Neon · Fireworks · Petals)",
      lblCameraFx: "9. Camera View Motion (Bottom→Top · Top→Bottom · Zoom)",
      lblTracks: "10. Background Music (Original Audio)",
      previewTitle: "Live 3D Preview",
      btnPlay3d: "▶ Play 3D Video & Music",
      btnStopAudio: "■ Stop Music",
      dlHead: "⬇ Download",
      dlRatio: "1. Aspect Ratio",
      dlQuality: "2. Quality – HD (1080p) or 4K (2160p)",
      dlFormat: "3. Video Format",
      dlPngBtn: "⬇ Download Image (PNG)",
      dlVideoBtn: "🎬 Download 3D Video + Music",
      plansTitle: "Free & Pro Preview",
      plansSwitch: "Preview Pro 3D Templates (no payment is charged)",
      cropTitle: "Crop / Move Photo",
      cropHint: "Drag to position your photo and adjust zoom. The circle shows what appears on the card.",
      cropZoom: "Zoom",
      cropApply: "✓ Apply",
      cropReset: "Reset",
      cropCancel: "Cancel",
      miniPreview: "Live\nPreview",
      freeTag: "Free",
      paidTag: "Pro · Preview",
      photoNoteUpload: "Your photo stays in your browser only and is never uploaded to any server.",
      photoNoteSample: "Sample portrait selected. Upload your own photo anytime.",
      photoNoteNone: "Card will render with a 3D gold crest without a photo.",
      photoErrType: "Please select an image file.",
      photoErrRead: "Could not open that photo. You can pick a sample photo instead.",
      aiChoiceLabel: "Option",
      aiDesignTpl: "Template",
      aiDesignReveal: "Reveal",
      aiDesignFx: "Letters",
      aiDesignCam: "Camera",
      aiDesignMusic: "Music",
      aiDesignColors: "Colors",
      footerNote: "Wishora · Created by JMR Apps · Tamil, English & Hindi 3D & AI Greeting Studio"
    },
    hi: {
      navStudio: "3D स्टूडियो",
      navGallery: "टेम्पलेट गैलरी",
      navOccasions: "अवसर",
      navPlans: "फ़्री / प्रो",
      heroEyebrow: "JMR Apps · ब्राउज़र में 3D और AI निमंत्रण स्टूडियो",
      heroTitle: "शानदार 3D त्योहार शुभकामनाएँ और शादी के निमंत्रण कार्ड",
      heroLead: "कोई ऐप इंस्टॉल करने की ज़रूरत नहीं। तमिल, अंग्रेज़ी, हिन्दी, तेलुगु, मलयालम और कन्नड़ में AI संदेश, AI डिज़ाइन सुझाव, फोटो बैकग्राउंड रिमूवर, 3D एनीमेशन और संगीत के साथ HD/4K इमेज और वीडियो डाउनलोड करें।",
      badge1: "✦ 3D घूमते अक्षर · नियॉन · आतिशबाज़ी · फूल",
      badge2: "♪ संगीत के साथ 3D वीडियो डाउनलोड",
      badge3: "✨ AI संदेश और AI डिज़ाइन (6 भाषाएँ)",
      badge4: "✂ फोटो बैकग्राउंड रिमूवर · HD & 4K",
      galleryTitle: "टेम्पलेट गैलरी",
      galleryLead: "अवसर के अनुसार 3D टेम्पलेट देखें। किसी भी टेम्पलेट पर टैप करें और 3D स्टूडियो में खोलें।",
      studioTitle: "Wishora 3D स्टूडियो",
      studioLead: "अवसर, भाषा, फोटो और 3D टेम्पलेट चुनें। AI संदेश, AI डिज़ाइन और बैकग्राउंड रिमूवर सीधे आपके ब्राउज़र में चलते हैं।",
      lblSection: "1. श्रेणी",
      lblOccasion: "2. अवसर",
      lblToInvite: "3. वर-वधू / समारोह नायक का नाम",
      lblToWish: "3. प्राप्तकर्ता का नाम",
      phTo: "नाम",
      lblFromInvite: "निवेदक",
      lblFromWish: "प्रेषक (आपका नाम / परिवार)",
      phFrom: "आपका नाम / परिवार",
      lblWhen: "दिनांक और समय",
      phWhen: "उदा. रविवार, सुबह 9:00 बजे",
      lblPlace: "स्थान",
      phPlace: "उदा. जयपुर / चेन्नई",
      aiWriterTitle: "✨ AI शुभकामना / निमंत्रण लेखक",
      aiWriterLang: "संदेश की भाषा",
      aiWriterPh: "वैकल्पिक संकेत (उदा. मंदिर विवाह, माँ का जन्मदिन)",
      aiWriterBtn: "✨ 3 AI संदेश लिखें",
      aiWriterIdle: "Cloudflare Workers AI हर अवसर के लिए 3 अलग-अलग सुंदर संदेश तुरंत लिखता है।",
      aiWriterLoading: "AI 3 संदेश तैयार कर रहा है...",
      aiWriterDone: "3 AI संदेश तैयार हैं! कार्ड पर लगाने के लिए किसी एक पर टैप करें।",
      aiWriterErr: "अभी AI सेवा उपलब्ध नहीं है। कृपया थोड़ी देर बाद फिर प्रयास करें।",
      aiDesignTitle: "🎨 AI डिज़ाइन सुझाव (टेम्पलेट · रंग · 3D इफ़ेक्ट)",
      aiDesignPh: "पसंदीदा शैली (उदा. शाही सोना, फूलों की वर्षा, आतिशबाज़ी)",
      aiDesignBtn: "✨ AI डिज़ाइन सुझाव पाएँ",
      aiDesignUndo: "↩ पिछला डिज़ाइन",
      aiDesignIdle: "AI आपके अवसर के लिए सबसे अच्छा 3D टेम्पलेट, रंग, अक्षर इफ़ेक्ट, कैमरा और संगीत सुझाता है।",
      aiDesignLoading: "AI आपके अवसर के लिए बेहतरीन 3D डिज़ाइन चुन रहा है...",
      aiDesignDone: "AI डिज़ाइन आपके लाइव 3D कार्ड पर लागू हो गया!",
      aiDesignErr: "अभी AI डिज़ाइन सुझाव नहीं मिल सका। कृपया फिर प्रयास करें।",
      lblMessage: "4. संदेश",
      btnResetMsg: "डिफ़ॉल्ट संदेश पर लौटें",
      editorTitle: "✍ टेक्स्ट एडिटर · फ़ॉन्ट, आकार, रंग",
      editorHint: "नाम, संदेश, दिनांक या स्थान बदलते ही लाइव प्रीव्यू में तुरंत दिखता है।",
      editorFont: "फ़ॉन्ट",
      editorSize: "अक्षर का आकार",
      editorTitleColor: "शीर्षक का रंग",
      editorNamesColor: "नाम का रंग",
      editorMsgColor: "संदेश का रंग",
      editorReset: "टेक्स्ट शैली रीसेट करें",
      lblPhoto: "5. फोटो और बैकग्राउंड रिमूवर",
      btnUploadPhoto: "अपनी फोटो चुनें",
      btnCropPhoto: "✂ क्रॉप / एडजस्ट",
      bgBoxTitle: "🪄 फोटो बैकग्राउंड रिमूवर (सीधे आपके ब्राउज़र में)",
      bgBtnAi: "✨ AI बैकग्राउंड हटाएँ (पोर्ट्रेट)",
      bgBtnColor: "🎯 रंग/वस्तु बैकग्राउंड हटाएँ",
      bgBtnRestore: "↩ असली फोटो वापस लाएँ",
      bgSensLbl: "किनारे की संवेदनशीलता",
      bgHaloLbl: "कट-आउट के पीछे सुनहरी चमक",
      bgIdle: "आपकी फोटो किसी सर्वर पर नहीं जाती। बैकग्राउंड सीधे आपके डिवाइस में हटता है।",
      bgWorkingAi: "ब्राउज़र में AI पोर्ट्रेट मॉडल लोड होकर बैकग्राउंड हट रहा है...",
      bgWorkingColor: "ब्राउज़र में एज और कलर तकनीक से बैकग्राउंड हट रहा है...",
      bgDoneAi: "✓ बैकग्राउंड हटा दिया गया (MediaPipe ऑन-डिवाइस AI पोर्ट्रेट सेगमेंटेशन)।",
      bgDoneColor: "✓ बैकग्राउंड हटा दिया गया (ऑन-डिवाइस एज और कलर सेगमेंटेशन · बिना क्लाउड अपलोड)।",
      bgDoneFallback: "✓ बैकग्राउंड हटा दिया गया (AI मॉडल उपलब्ध न होने पर ऑन-डिवाइस एज और कलर विधि उपयोग की गई)।",
      bgRestored: "असली फोटो वापस लगा दी गई है।",
      bgErr: "बैकग्राउंड नहीं हट सका। कृपया दूसरी फोटो आज़माएँ।",
      lblTemplates: "6. प्रीमियम 3D टेम्पलेट",
      lblReveals: "7. 3D ओपनिंग एनीमेशन",
      lblLetterFx: "8. 3D अक्षर एनीमेशन (नियॉन · आतिशबाज़ी · फूल)",
      lblCameraFx: "9. कैमरा मूवमेंट (नीचे→ऊपर · ऊपर→नीचे · ज़ूम)",
      lblTracks: "10. बैकग्राउंड संगीत (ओरिजिनल म्यूज़िक)",
      previewTitle: "लाइव 3D प्रीव्यू",
      btnPlay3d: "▶ 3D वीडियो और संगीत चलाएँ",
      btnStopAudio: "■ संगीत रोकें",
      dlHead: "⬇ डाउनलोड",
      dlRatio: "1. साइज अनुपात",
      dlQuality: "2. क्वालिटी – HD (1080p) या 4K (2160p)",
      dlFormat: "3. वीडियो फ़ॉर्मेट",
      dlPngBtn: "⬇ इमेज डाउनलोड (PNG)",
      dlVideoBtn: "🎬 3D वीडियो + संगीत डाउनलोड",
      plansTitle: "फ़्री और प्रो प्रीव्यू",
      plansSwitch: "प्रो 3D टेम्पलेट प्रीव्यू चालू करें (कोई शुल्क नहीं लगेगा)",
      cropTitle: "फोटो क्रॉप / एडजस्ट करें",
      cropHint: "फोटो को खींचकर सेट करें और ज़ूम बदलें। गोले के अंदर का हिस्सा कार्ड पर दिखेगा।",
      cropZoom: "ज़ूम",
      cropApply: "✓ लागू करें",
      cropReset: "रीसेट",
      cropCancel: "रद्द करें",
      miniPreview: "लाइव\nप्रीव्यू",
      freeTag: "फ़्री",
      paidTag: "प्रो · प्रीव्यू",
      photoNoteUpload: "आपकी फोटो केवल आपके ब्राउज़र में रहती है, कहीं अपलोड नहीं होती।",
      photoNoteSample: "सैंपल फोटो चुना गया है। आप अपनी फोटो भी अपलोड कर सकते हैं।",
      photoNoteNone: "बिना फोटो के 3D सुनहरे प्रतीक के साथ कार्ड बनेगा।",
      photoErrType: "कृपया केवल इमेज फ़ाइल चुनें।",
      photoErrRead: "फोटो नहीं खुल सकी। कृपया दूसरी फोटो चुनें।",
      aiChoiceLabel: "विकल्प",
      aiDesignTpl: "टेम्पलेट",
      aiDesignReveal: "ओपनिंग",
      aiDesignFx: "अक्षर",
      aiDesignCam: "कैमरा",
      aiDesignMusic: "संगीत",
      aiDesignColors: "रंग",
      footerNote: "Wishora · JMR Apps द्वारा निर्मित · तमिल, अंग्रेज़ी और हिन्दी 3D व AI शुभकामना स्टूडियो"
    }
  };

  var SECTIONS_I18N = {
    ta: {
      festival: { label: "பண்டிகை வாழ்த்துக்கள்", hint: "பொங்கல், தீபாவளி, புத்தாண்டு போன்ற பண்டிகைகளுக்கு" },
      invite: { label: "அழைப்பிதழ்கள்", hint: "திருமணம், பிறந்தநாள் விழா, வீடு புகுவிழா" },
      birthday: { label: "பிறந்தநாள் வாழ்த்துக்கள்", hint: "குடும்பம், நண்பர்களின் பிறந்தநாளுக்கு" },
      anniversary: { label: "திருமண நாள் வாழ்த்துக்கள்", hint: "தம்பதியரின் திருமண நாளுக்கு" }
    },
    en: {
      festival: { label: "Festival Wishes", hint: "Pongal, Diwali, New Year, Eid, Christmas & more" },
      invite: { label: "Invitations", hint: "Wedding, Engagement, Housewarming, Naming & Parties" },
      birthday: { label: "Birthday Wishes", hint: "Warm 3D wishes for family and friends" },
      anniversary: { label: "Anniversary Wishes", hint: "Celebrate a couple's wedding anniversary" }
    },
    hi: {
      festival: { label: "त्योहार शुभकामनाएँ", hint: "पोंगल, दिवाली, नया साल, ईद, होली और अन्य त्योहार" },
      invite: { label: "निमंत्रण कार्ड", hint: "शादी, सगाई, गृह प्रवेश, नामकरण और जन्मदिन पार्टी" },
      birthday: { label: "जन्मदिन शुभकामनाएँ", hint: "परिवार और दोस्तों के जन्मदिन के लिए" },
      anniversary: { label: "सालगिरह शुभकामनाएँ", hint: "दंपति की शादी की सालगिरह के लिए" }
    }
  };

  var OCCASIONS_I18N = {
    en: {
      pongal: { label: "Pongal", title: "Happy Pongal Wishes", subtitle: "Harvest Festival", message: "May the warmth of Pongal overflow your home with prosperity, peace, and endless joy." },
      newyear: { label: "New Year", title: "Happy New Year", subtitle: "A Fresh Beginning", message: "Wishing you a bright New Year filled with good health, new milestones, and abundant happiness." },
      diwali: { label: "Diwali", title: "Happy Diwali Wishes", subtitle: "Festival of Lights", message: "May the glow of Diwali lamps illuminate your home with peace, prosperity, and joy." },
      christmas: { label: "Christmas", title: "Merry Christmas", subtitle: "Season of Love", message: "Wishing you a peaceful Christmas filled with warmth, laughter, and cherished family moments." },
      eid: { label: "Eid Mubarak", title: "Eid Mubarak", subtitle: "Blessed Celebration", message: "May this blessed Eid bring peace, harmony, and abundant blessings to you and your loved ones." },
      tamilnewyear: { label: "Tamil New Year", title: "Happy Tamil New Year", subtitle: "Chithirai Thirunaal", message: "May this Tamil New Year usher in good health, harmony, and lasting prosperity for your family." },
      onam: { label: "Onam", title: "Happy Onam Wishes", subtitle: "Thiruvonam", message: "Wishing you a vibrant Onam filled with festive cheer, abundance, and togetherness." },
      holi: { label: "Holi", title: "Happy Holi Wishes", subtitle: "Festival of Colors", message: "May the joyful colors of Holi brighten every moment of your life with happiness and love." },
      republic: { label: "Republic Day", title: "Happy Republic Day", subtitle: "January 26", message: "Celebrating the pride, unity, and spirit of our nation. Wishing you a proud Republic Day." },
      wedding: { label: "Wedding Invitation", title: "Wedding Invitation", subtitle: "Auspicious Union", message: "With joyous hearts, we warmly invite you and your family to bless the couple on their wedding day." },
      engagement: { label: "Engagement Invitation", title: "Engagement Invitation", subtitle: "Ring Ceremony", message: "We joyfully invite you and your family to join us and bless the couple on their engagement." },
      housewarming: { label: "Housewarming", title: "Housewarming Invitation", subtitle: "New Home Ceremony", message: "We warmly invite you and your family to bless our new home with your gracious presence." },
      bdayparty: { label: "Birthday Party", title: "Birthday Invitation", subtitle: "Joyful Celebration", message: "Come celebrate with cake, music, and smiles! We warmly invite you to join our birthday party." },
      naming: { label: "Naming Ceremony", title: "Naming Ceremony", subtitle: "Blessed Celebration", message: "With great joy, we invite you and your family to bless our little one at the naming ceremony." },
      bday: { label: "Birthday", title: "Happy Birthday Wishes", subtitle: "Many Happy Returns", message: "Wishing you a wonderful birthday filled with love, good health, and every success ahead." },
      anniv: { label: "Anniversary", title: "Happy Anniversary", subtitle: "Journey of Love", message: "Wishing you both a lifetime of love, laughter, and cherished memories together." }
    },
    hi: {
      pongal: { label: "पोंगल (Pongal)", title: "पोंगल की हार्दिक शुभकामनाएँ", subtitle: "फसल उत्सव", message: "पोंगल का यह पावन पर्व आपके घर में सुख, समृद्धि और अनंत खुशियाँ लेकर आए।" },
      newyear: { label: "नव वर्ष (New Year)", title: "नव वर्ष की हार्दिक शुभकामनाएँ", subtitle: "नई शुरुआत", message: "नया साल आपके जीवन में उत्तम स्वास्थ्य, सफलता और ढेर सारी खुशियाँ लेकर आए।" },
      diwali: { label: "दिवाली (Diwali)", title: "दीपावली की हार्दिक शुभकामनाएँ", subtitle: "प्रकाश पर्व", message: "दीपों की जगमगाहट की तरह आपका जीवन सदा सुख, शांति और समृद्धि से रोशन रहे।" },
      christmas: { label: "क्रिसमस (Christmas)", title: "क्रिसमस की हार्दिक शुभकामनाएँ", subtitle: "प्रेम का पर्व", message: "प्रेम, शांति और अपनों की मुस्कान से भरा मंगलमय क्रिसमस आपके जीवन में खुशियाँ लाए।" },
      eid: { label: "ईद मुबारक (Eid)", title: "ईद मुबारक", subtitle: "पावन पर्व", message: "ईद का यह पावन अवसर आपके और आपके परिवार के लिए अमन, बरकत और खुशियाँ लाए।" },
      tamilnewyear: { label: "तमिल नव वर्ष", title: "तमिल नव वर्ष की शुभकामनाएँ", subtitle: "चिथिरै तिरुनाल", message: "यह पावन नव वर्ष आपके परिवार के लिए उत्तम स्वास्थ्य, सुख और समृद्धि लेकर आए।" },
      onam: { label: "ओणम (Onam)", title: "ओणम की हार्दिक शुभकामनाएँ", subtitle: "तिरुवोणम", message: "ओणम का यह रंगीन पर्व आपके घर को समृद्धि, उल्लास और खुशहाली से भर दे।" },
      holi: { label: "होली (Holi)", title: "होली की हार्दिक शुभकामनाएँ", subtitle: "रंगों का त्योहार", message: "होली के सुंदर रंगों की तरह आपका हर दिन खुशियों और प्रेम से रंगीन हो जाए।" },
      republic: { label: "गणतंत्र दिवस", title: "गणतंत्र दिवस की शुभकामनाएँ", subtitle: "26 जनवरी", message: "एकता, गौरव और देशभक्ति से भरे गणतंत्र दिवस की आप सभी को हार्दिक शुभकामनाएँ।" },
      wedding: { label: "विवाह निमंत्रण (Wedding)", title: "शुभ विवाह निमंत्रण", subtitle: "शुभ मुहूर्त", message: "हमारे परिवार के इस पावन विवाह समारोह में सपरिवार पधारकर वर-वधू को आशीर्वाद देने की कृपा करें।" },
      engagement: { label: "सगाई निमंत्रण (Engagement)", title: "शुभ सगाई निमंत्रण", subtitle: "सगाई समारोह", message: "हमारे इस मंगलमय सगाई समारोह में सपरिवार पधारकर अपनी शुभकामनाएँ प्रदान करें।" },
      housewarming: { label: "गृह प्रवेश (Housewarming)", title: "गृह प्रवेश निमंत्रण", subtitle: "नवीन गृह आगमन", message: "हमारे नए घर के गृह प्रवेश समारोह में सपरिवार पधारकर हमें आशीर्वाद दें।" },
      bdayparty: { label: "जन्मदिन समारोह", title: "जन्मदिन निमंत्रण", subtitle: "खुशियों का उत्सव", message: "हमारे बच्चे के जन्मदिन समारोह में सपरिवार पधारकर खुशियों को दोगुना करें।" },
      naming: { label: "नामकरण समारोह", title: "नामकरण निमंत्रण", subtitle: "मंगल उत्सव", message: "हमारे नन्हे शिशु के नामकरण समारोह में पधारकर अपना स्नेह और आशीर्वाद दें।" },
      bday: { label: "जन्मदिन (Birthday)", title: "जन्मदिन की हार्दिक शुभकामनाएँ", subtitle: "शुभ जन्मदिन", message: "आपके जीवन में सदैव खुशियाँ, उत्तम स्वास्थ्य और नई ऊँचाइयाँ बनी रहें।" },
      anniv: { label: "शादी की सालगिरह", title: "सालगिरह की हार्दिक शुभकामनाएँ", subtitle: "प्रेम का सफ़र", message: "आप दोनों का प्रेम, विश्वास और साथ यूँ ही सदा खिलता रहे। हार्दिक शुभकामनाएँ।" }
    }
  };

  var DEFAULTS_I18N = {
    ta: {
      festival: { to: "அனைவருக்கும்", from: "உங்கள் குடும்பத்தினர்", when: "", place: "" },
      invite: { to: "பிரியா & கார்த்திக்", from: "இப்படிக்கு: இருவீட்டுக் குடும்பத்தினர்", when: "ஞாயிறு, காலை 9:00", place: "மதுரை" },
      birthday: { to: "அன்பு", from: "அப்பா & அம்மா", when: "", place: "" },
      anniversary: { to: "ராஜா & லட்சுமி", from: "உங்கள் குடும்பம்", when: "", place: "" }
    },
    en: {
      festival: { to: "Dear Family & Friends", from: "With love, Our Family", when: "", place: "" },
      invite: { to: "Priya & Karthik", from: "With blessings from both families", when: "Sunday, 9:00 AM", place: "Madurai" },
      birthday: { to: "Dear Anbu", from: "With love, Mom & Dad", when: "", place: "" },
      anniversary: { to: "Raja & Lakshmi", from: "With love, Your Family", when: "", place: "" }
    },
    hi: {
      festival: { to: "प्रिय परिवार एवं मित्रगण", from: "सप्रेम, हमारा परिवार", when: "", place: "" },
      invite: { to: "प्रिया एवं कार्तिक", from: "दर्शनाभिलाषी: समस्त परिवार", when: "रविवार, सुबह 9:00 बजे", place: "मदुरै" },
      birthday: { to: "प्रिय अन्बु", from: "स्नेह सहित, माता-पिता", when: "", place: "" },
      anniversary: { to: "राजा एवं लक्ष्मी", from: "सप्रेम, आपका परिवार", when: "", place: "" }
    }
  };

  var LABELS_I18N = {
    en: {
      templates: {
        "royal-crimson": "Royal Silk 3D",
        "ivory-gold": "Ivory Gold",
        "emerald-palace": "Emerald Palace",
        "midnight-saffron": "Celestial Night 3D",
        "rose-velvet": "Rose Petals 3D",
        "imperial-violet": "Imperial Violet 3D",
        "crystal-palace": "💎 Crystal Palace",
        "crystal-aurora": "💎 Crystal Aurora",
        "crystal-jade": "💎 Crystal Jade",
        "crystal-sakura": "💎 Crystal Moon"
      },
      reveals: {
        envelope: "3D Gold Envelope",
        curtain: "3D Velvet Curtain",
        float: "3D Floating Card"
      },
      letterFx: {
        mega: "✨ All 3D Effects (Mega)",
        "updown-spin": "↕ Up-Down 3D Spin",
        "neon-zoom": "⚡ Neon + Zoom In/Out",
        fireworks: "🎆 Fireworks + Light Swirl",
        flowers: "🌸 Flying Petals + 3D Spin"
      },
      cameraFx: {
        "both-zoom": "↕ Bottom→Top + Top→Down + Zoom",
        "bottom-up": "↑ Bottom to Top Sweep",
        "top-down": "↓ Top to Bottom Sweep",
        "zoom-in-out": "🔍 Zoom In & Out",
        steady: "◻ Steady View"
      },
      tracks: {
        wedding: "Wedding Mangala",
        festive: "Festive Nadham",
        celebration: "Celebration Beat",
        none: "No Music"
      },
      aiTones: {
        "அரச மற்றும் கௌரவமான": "Royal & Formal",
        "அன்பான மற்றும் நெருக்கமான": "Warm & Loving",
        "கவிதை மற்றும் இனிமையான": "Poetic & Sweet",
        "எளிமையான மற்றும் தெளிவான": "Simple & Clear"
      },
      photos: {
        none: "No Photo",
        couple: "Sample: Couple",
        family: "Sample: Family",
        child: "Sample: Child",
        pot: "Sample: Pongal Pot"
      },
      ratios: {
        status: "Reels / Status 9:16",
        post: "Instagram 4:5",
        square: "Square 1:1",
        landscape: "YouTube / TV 16:9"
      },
      fonts: {
        default: "Template Default",
        serif: "Noto Serif",
        sans: "Noto Sans",
        catamaran: "Catamaran",
        hind: "Hind Madurai"
      },
      colors: {
        "": "Default",
        "#fae19c": "Gold",
        "#ffffff": "White",
        "#fff1c9": "Cream",
        "#ff8fb3": "Rose",
        "#8ff0d0": "Emerald",
        "#7fd4ff": "Sky Blue",
        "#3a2210": "Dark Brown"
      }
    },
    hi: {
      templates: {
        "royal-crimson": "शाही रेशम 3D",
        "ivory-gold": "स्वर्ण मल्लिका",
        "emerald-palace": "मरकत महल",
        "midnight-saffron": "नक्षत्र मंडप 3D",
        "rose-velvet": "पुष्प वर्षा 3D",
        "imperial-violet": "शाही बैंगनी 3D",
        "crystal-palace": "💎 क्रिस्टल महल",
        "crystal-aurora": "💎 क्रिस्टल अरोरा",
        "crystal-jade": "💎 क्रिस्टल पन्ना",
        "crystal-sakura": "💎 क्रिस्टल चाँद"
      },
      reveals: {
        envelope: "3D सुनहरा लिफ़ाफ़ा",
        curtain: "3D मखमली पर्दा",
        float: "3D सीधा कार्ड"
      },
      letterFx: {
        mega: "✨ सभी 3D इफ़ेक्ट (मेगा)",
        "updown-spin": "↕ ऊपर-नीचे 3D घुमाव",
        "neon-zoom": "⚡ नियॉन + ज़ूम इन/आउट",
        fireworks: "🎆 आतिशबाज़ी + चमक",
        flowers: "🌸 उड़ते फूल + 3D घुमाव"
      },
      cameraFx: {
        "both-zoom": "↕ नीचे→ऊपर + ऊपर→नीचे + ज़ूम",
        "bottom-up": "↑ नीचे से ऊपर दृश्य",
        "top-down": "↓ ऊपर से नीचे दृश्य",
        "zoom-in-out": "🔍 ज़ूम इन और आउट",
        steady: "◻ स्थिर दृश्य"
      },
      tracks: {
        wedding: "विवाह मंगल संगीत",
        festive: "त्योहार धुन",
        celebration: "उत्सव संगीत",
        none: "संगीत नहीं"
      },
      aiTones: {
        "அரச மற்றும் கௌரவமான": "शाही और सम्मानजनक",
        "அன்பான மற்றும் நெருக்கமான": "स्नेहपूर्ण",
        "கவிதை மற்றும் இனிமையான": "काव्यात्मक",
        "எளிமையான மற்றும் தெளிவான": "सरल और स्पष्ट"
      },
      photos: {
        none: "फोटो नहीं",
        couple: "सैंपल: वर-वधू",
        family: "सैंपल: परिवार",
        child: "सैंपल: बच्चा",
        pot: "सैंपल: पोंगल कलश"
      },
      ratios: {
        status: "रील्स / स्टेटस 9:16",
        post: "इंस्टाग्राम 4:5",
        square: "वर्ग 1:1",
        landscape: "यूट्यूब / टीवी 16:9"
      },
      fonts: {
        default: "टेम्पलेट डिफ़ॉल्ट",
        serif: "नोटो सेरिफ़",
        sans: "नोटो सैंस",
        catamaran: "कैटामारन",
        hind: "हिंद मदुरै"
      },
      colors: {
        "": "डिफ़ॉल्ट रंग",
        "#fae19c": "सुनहरा",
        "#ffffff": "सफ़ेद",
        "#fff1c9": "क्रीम",
        "#ff8fb3": "गुलाबी",
        "#8ff0d0": "हरा",
        "#7fd4ff": "आसमानी",
        "#3a2210": "गहरा भूरा"
      }
    }
  };

  
  /* South Indian Languages: Telugu (te), Malayalam (ml), Kannada (kn) */
  UI.te = {
    navStudio: "3D స్టూడియో",
    navGallery: "టెంప్లేట్ గ్యాలరీ",
    navOccasions: "వేడుకలు",
    navPlans: "ఉచితం / ప్రో",
    heroEyebrow: "JMR Apps · బ్రౌజర్ 3D & AI ఆహ్వాన స్టూడియో",
    heroTitle: "అద్భుతమైన 3D పండుగ శుభాకాంక్షలు & వివాహ ఆహ్వాన పత్రికలు",
    heroLead: "యాప్ ఇన్‌స్టాల్ అవసరం లేదు. తెలుగు, తమిళం, ఇంగ్లీష్, హిందీ, మలయాళం, కన్నడ భాషలలో AI సందేశం, AI డిజైన్ సూచన, ఫోటో బ్యాక్‌గ్రౌండ్ రిమూవర్, 3D యానిమేషన్ & సంగీతంతో HD/4K డౌన్‌లోడ్ చేయండి.",
    badge1: "✦ 3D అక్షర యానిమేషన్ · నియాన్ · బాణసంచా · పూలు",
    badge2: "♪ సంగీతంతో 3D వీడియో డౌన్‌లోడ్",
    badge3: "✨ AI రచయిత & AI డిజైన్ (6 భాషలు)",
    badge4: "✂ ఫోటో బ్యాక్‌గ్రౌండ్ రిమూవర్ · HD & 4K",
    galleryTitle: "టెంప్లేట్ గ్యాలరీ",
    galleryLead: "వేడుక వారీగా 3D టెంప్లేట్లను చూడండి. నచ్చిన టెంప్లేట్‌పై ట్యాప్ చేస్తే 3D స్టూడియోలో తెరుచుకుంటుంది.",
    studioTitle: "Wishora 3D స్టూడియో",
    studioLead: "వేడుక, భాష, ఫోటో మరియు 3D టెంప్లేట్ ఎంచుకోండి. AI సందేశాలు, AI డిజైన్ & బ్యాక్‌గ్రౌండ్ రిమూవర్ నేరుగా బ్రౌజర్‌లో పనిచేస్తాయి.",
    lblSection: "1. విభాగం",
    lblOccasion: "2. వేడుక",
    lblToInvite: "3. వధూవరులు / వేడుక పేరు",
    lblToWish: "3. ఎవరికి (పేరు)",
    phTo: "పేరు",
    lblFromInvite: "ఆహ్వానించేవారు",
    lblFromWish: "పంపేవారు (మీ పేరు / కుటుంబం)",
    phFrom: "మీ పేరు / కుటుంబం",
    lblWhen: "తేదీ మరియు సమయం",
    phWhen: "ఉదా. ఆదివారం, ఉదయం 9:00",
    lblPlace: "స్థలం",
    phPlace: "ఉదా. హైదరాబాద్ / విజయవాడ",
    aiWriterTitle: "✨ AI శుభాకాంక్షలు / ఆహ్వాన రచయిత",
    aiWriterLang: "సందేశ భాష",
    aiWriterPh: "ఐచ్ఛిక సూచన (ఉదా. ఆలయ వివాహం, అమ్మ పుట్టినరోజు)",
    aiWriterBtn: "✨ 3 AI సందేశాలు రాయండి",
    aiWriterIdle: "Cloudflare Workers AI ప్రతి వేడుకకు 3 అందమైన సందేశాలను వెంటనే రాస్తుంది.",
    aiWriterLoading: "AI 3 సందేశాలను రూపొందిస్తోంది...",
    aiWriterDone: "3 AI సందేశాలు సిద్ధంగా ఉన్నాయి! నచ్చిన దానిపై ట్యాప్ చేయండి.",
    aiWriterErr: "ఇప్పుడు AI సేవ అందుబాటులో లేదు. కాసేపటి తర్వాత మళ్లీ ప్రయత్నించండి.",
    aiDesignTitle: "🎨 AI డిజైన్ సూచన (టెంప్లేట్ · రంగులు · 3D ఎఫెక్ట్)",
    aiDesignPh: "శైలి సూచన (ఉదా. రాజ బంగారు, పూల వర్షం, బాణసంచా)",
    aiDesignBtn: "✨ AI డిజైన్ సూచించు",
    aiDesignUndo: "↩ మునుపటి డిజైన్",
    aiDesignIdle: "మీ వేడుకకు తగిన 3D టెంప్లేట్, రంగులు, అక్షర ఎఫెక్ట్, కెమెరా & సంగీతాన్ని AI సూచిస్తుంది.",
    aiDesignLoading: "AI మీ వేడుకకు ఉత్తమ 3D డిజైన్‌ను ఎంచుకుంటోంది...",
    aiDesignDone: "AI డిజైన్ మీ లైవ్ 3D కార్డ్‌కు వర్తించబడింది!",
    aiDesignErr: "ఇప్పుడు AI డిజైన్ సూచన పొందలేకపోయాము. మళ్లీ ప్రయత్నించండి.",
    lblMessage: "4. సందేశం",
    btnResetMsg: "డిఫాల్ట్ సందేశానికి మార్చు",
    editorTitle: "✍ టెక్స్ట్ ఎడిటర్ · ఫాంట్, పరిమాణం, రంగులు",
    editorHint: "పేరు, సందేశం, తేదీ మార్చిన వెంటనే లైవ్ ప్రివ్యూలో కనిపిస్తుంది.",
    editorFont: "ఫాంట్",
    editorSize: "అక్షర పరిమాణం",
    editorTitleColor: "శీర్షిక రంగు",
    editorNamesColor: "పేర్ల రంగు",
    editorMsgColor: "సందేశ రంగు",
    editorReset: "టెక్స్ట్ శైలి రీసెట్",
    lblPhoto: "5. ఫోటో & బ్యాక్‌గ్రౌండ్ రిమూవర్",
    btnUploadPhoto: "మీ ఫోటోను ఎంచుకోండి",
    btnCropPhoto: "✂ క్రాప్ / సర్దుబాటు",
    bgBoxTitle: "🪄 ఫోటో బ్యాక్‌గ్రౌండ్ రిమూవర్ (మీ బ్రౌజర్‌లోనే)",
    bgBtnAi: "✨ AI బ్యాక్‌గ్రౌండ్ తొలగించు (పోర్ట్రెయిట్)",
    bgBtnColor: "🎯 రంగు/వస్తువు బ్యాక్‌గ్రౌండ్ తొలగించు",
    bgBtnRestore: "↩ అసలు ఫోటో",
    bgSensLbl: "అంచు సున్నితత్వం",
    bgHaloLbl: "కట్-అవుట్ వెనుక బంగారు కాంతి",
    bgIdle: "మీ ఫోటో ఏ సర్వర్‌కు అప్‌లోడ్ కాదు. మీ డివైస్‌లోనే బ్యాక్‌గ్రౌండ్ తొలగించబడుతుంది.",
    bgWorkingAi: "బ్రౌజర్‌లో AI మోడల్ లోడ్ చేసి బ్యాక్‌గ్రౌండ్ తొలగిస్తోంది...",
    bgWorkingColor: "బ్రౌజర్‌లో అంచు & రంగు పద్ధతిలో బ్యాక్‌గ్రౌండ్ తొలగిస్తోంది...",
    bgDoneAi: "✓ బ్యాక్‌గ్రౌండ్ తొలగించబడింది (MediaPipe ఆన్-డివైస్ AI పోర్ట్రెయిట్ సెగ్మెంటేషన్).",
    bgDoneColor: "✓ బ్యాక్‌గ్రౌండ్ తొలగించబడింది (ఆన్-డివైస్ అంచు & రంగు విభజన · సర్వర్ అప్‌లోడ్ లేదు).",
    bgDoneFallback: "✓ బ్యాక్‌గ్రౌండ్ తొలగించబడింది (AI మోడల్ అందుబాటులో లేకపోవడంతో ఆన్-డివైస్ రంగు విభజన ఉపయోగించబడింది).",
    bgRestored: "అసలు ఫోటో పునరుద్ధరించబడింది.",
    bgErr: "బ్యాక్‌గ్రౌండ్ తొలగించలేకపోయాము. మరో ఫోటో ప్రయత్నించండి.",
    lblTemplates: "6. ప్రీమియం 3D టెంప్లేట్",
    lblReveals: "7. 3D ఓపెనింగ్ యానిమేషన్",
    lblLetterFx: "8. 3D అక్షర యానిమేషన్ (నియాన్ · బాణసంచా · పూలు)",
    lblCameraFx: "9. కెమెరా కదలిక (కింద→పైన · పైన→కింద · జూమ్)",
    lblTracks: "10. బ్యాక్‌గ్రౌండ్ సంగీతం",
    previewTitle: "లైవ్ 3D ప్రివ్యూ",
    btnPlay3d: "▶ 3D వీడియో & సంగీతం ప్లే",
    btnStopAudio: "■ సంగీతం ఆపు",
    dlHead: "⬇ డౌన్‌లోడ్",
    dlRatio: "1. సైజు నిష్పత్తి",
    dlQuality: "2. క్వాలిటీ – HD (1080p) లేదా 4K (2160p)",
    dlFormat: "3. వీడియో ఫార్మాట్",
    dlPngBtn: "⬇ ఇమేజ్ డౌన్‌లోడ్ (PNG)",
    dlVideoBtn: "🎬 3D వీడియో + సంగీతం డౌన్‌లోడ్",
    plansTitle: "ఉచితం & ప్రో ప్రివ్యూ",
    plansSwitch: "ప్రో 3D టెంప్లేట్ ప్రివ్యూ ఆన్ చేయండి (ఎలాంటి ఛార్జీ లేదు)",
    cropTitle: "ఫోటో క్రాప్ / సర్దుబాటు",
    cropHint: "ఫోటోను లాగి సర్దండి, జూమ్ మార్చండి. వృత్తంలో కనిపించేదే కార్డ్‌పై వస్తుంది.",
    cropZoom: "జూమ్",
    cropApply: "✓ వర్తింపజేయి",
    cropReset: "రీసెట్",
    cropCancel: "రద్దు",
    miniPreview: "లైవ్\nప్రివ్యూ",
    freeTag: "ఉచితం",
    paidTag: "ప్రో · ప్రివ్యూ",
    photoNoteUpload: "మీ ఫోటో మీ బ్రౌజర్‌లో మాత్రమే ఉంటుంది, ఎక్కడా అప్‌లోడ్ కాదు.",
    photoNoteSample: "నమూనా ఫోటో ఎంచుకోబడింది. మీ స్వంత ఫోటోను అప్‌లోడ్ చేయవచ్చు.",
    photoNoteNone: "ఫోటో లేకుండా 3D బంగారు చిహ్నంతో కార్డ్ రూపొందించబడుతుంది.",
    photoErrType: "దయచేసి ఇమేజ్ ఫైల్ మాత్రమే ఎంచుకోండి.",
    photoErrRead: "ఫోటో తెరవలేకపోయాము. మరో ఫోటో ఎంచుకోండి.",
    aiChoiceLabel: "ఎంపిక",
    aiDesignTpl: "టెంప్లేట్",
    aiDesignReveal: "ఓపెనింగ్",
    aiDesignFx: "అక్షరాలు",
    aiDesignCam: "కెమెరా",
    aiDesignMusic: "సంగీతం",
    aiDesignColors: "రంగులు",
    footerNote: "Wishora · JMR Apps · తెలుగు, తమిళం, ఇంగ్లీష్, హిందీ, మలయాళం, కన్నడ 3D & AI శుభాకాంక్షల స్టూడియో"
  };

  UI.ml = {
    navStudio: "3D സ്റ്റുഡിയോ",
    navGallery: "ടെംപ്ലേറ്റ് ഗാലറി",
    navOccasions: "ആഘോഷങ്ങൾ",
    navPlans: "സൗജന്യം / പ്രോ",
    heroEyebrow: "JMR Apps · ബ്രൗസർ 3D & AI ക്ഷണക്കത്ത് സ്റ്റുഡിയോ",
    heroTitle: "മനോഹരമായ 3D ഉത്സവ ആശംസകളും വിവാഹ ക്ഷണക്കത്തുകളും",
    heroLead: "ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യേണ്ടതില്ല. മലയാളം, തമിഴ്, ഇംഗ്ലീഷ്, ഹിന്ദി, തെലുങ്ക്, കന്നഡ ഭാഷകളിൽ AI സന്ദേശം, AI ഡിസൈൻ നിർദ്ദേശം, ബാക്ക്ഗ്രൗണ്ട് റിമൂവർ, 3D ആനിമേഷൻ & സംഗീതത്തോടെ HD/4K ഡൗൺലോഡ് ചെയ്യൂ.",
    badge1: "✦ 3D അക്ഷര ആനിമേഷൻ · നിയോൺ · വെടിക്കെട്ട് · പൂക്കൾ",
    badge2: "♪ സംഗീതത്തോടെ 3D വീഡിയോ ഡൗൺലോഡ്",
    badge3: "✨ AI എഴുത്തുകാരൻ & AI ഡിസൈൻ (6 ഭാഷകൾ)",
    badge4: "✂ ബാക്ക്ഗ്രൗണ്ട് റിമൂവർ · HD & 4K",
    galleryTitle: "ടെംപ്ലേറ്റ് ഗാലറി",
    galleryLead: "ആഘോഷങ്ങൾ അനുസരിച്ച് 3D ടെംപ്ലേറ്റുകൾ കാണുക. ഇഷ്ടമുള്ളതിൽ തൊട്ടാൽ 3D സ്റ്റുഡിയോയിൽ തുറക്കും.",
    studioTitle: "Wishora 3D സ്റ്റുഡിയോ",
    studioLead: "ആഘോഷം, ഭാഷ, ഫോട്ടോ, 3D ടെംപ്ലേറ്റ് എന്നിവ തിരഞ്ഞെടുക്കുക. AI സന്ദേശങ്ങളും ബാക്ക്ഗ്രൗണ്ട് റിമൂവറും ബ്രൗസറിൽ തന്നെ പ്രവർത്തിക്കും.",
    lblSection: "1. വിഭാഗം",
    lblOccasion: "2. ആഘോഷം",
    lblToInvite: "3. വധൂവരന്മാർ / ചടങ്ങിന്റെ പേര്",
    lblToWish: "3. ആർക്ക് (പേര്)",
    phTo: "പേര്",
    lblFromInvite: "ക്ഷണിക്കുന്നത്",
    lblFromWish: "അയയ്ക്കുന്നത് (നിങ്ങളുടെ പേര് / കുടുംബം)",
    phFrom: "നിങ്ങളുടെ പേര് / കുടുംബം",
    lblWhen: "തീയതിയും സമയവും",
    phWhen: "ഉദാ. ഞായർ, രാവിലെ 9:00",
    lblPlace: "സ്ഥലം",
    phPlace: "ഉദാ. കൊച്ചി / തിരുവനന്തപുരം",
    aiWriterTitle: "✨ AI ആശംസ / ക്ഷണക്കത്ത് എഴുത്തുകാരൻ",
    aiWriterLang: "സന്ദേശ ഭാഷ",
    aiWriterPh: "ഓപ്ഷണൽ കുറിപ്പ് (ഉദാ. ക്ഷേത്ര വിവാഹം, അമ്മയുടെ പിറന്നാൾ)",
    aiWriterBtn: "✨ 3 AI സന്ദേശങ്ങൾ എഴുതുക",
    aiWriterIdle: "Cloudflare Workers AI ഓരോ ആഘോഷത്തിനും 3 മനോഹര സന്ദേശങ്ങൾ ഉടൻ തയ്യാറാക്കും.",
    aiWriterLoading: "AI 3 സന്ദേശങ്ങൾ തയ്യാറാക്കുന്നു...",
    aiWriterDone: "3 AI സന്ദേശങ്ങൾ തയ്യാർ! ഇഷ്ടമുള്ളതിൽ തൊട്ട് കാർഡിൽ ചേർക്കാം.",
    aiWriterErr: "ഇപ്പോൾ AI സേവനം ലഭ്യമല്ല. അൽപസമയം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.",
    aiDesignTitle: "🎨 AI ഡിസൈൻ നിർദ്ദേശം (ടെംപ്ലേറ്റ് · നിറം · 3D എഫക്ട്)",
    aiDesignPh: "ശൈലി കുറിപ്പ് (ഉദാ. രാജകീയ സ്വർണം, പൂമഴ, വെടിക്കെട്ട്)",
    aiDesignBtn: "✨ AI ഡിസൈൻ നിർദ്ദേശിക്കുക",
    aiDesignUndo: "↩ പഴയ ഡിസൈൻ",
    aiDesignIdle: "ആഘോഷത്തിന് അനുയോജ്യമായ 3D ടെംപ്ലേറ്റ്, നിറങ്ങൾ, അക്ഷര എഫക്ട്, സംഗീതം എന്നിവ AI നിർദ്ദേശിക്കും.",
    aiDesignLoading: "AI നിങ്ങളുടെ ആഘോഷത്തിന് മികച്ച 3D ഡിസൈൻ തിരഞ്ഞെടുക്കുന്നു...",
    aiDesignDone: "AI ഡിസൈൻ ലൈവ് 3D കാർഡിൽ പ്രയോഗിച്ചു!",
    aiDesignErr: "AI ഡിസൈൻ നിർദ്ദേശം ലഭിച്ചില്ല. വീണ്ടും ശ്രമിക്കുക.",
    lblMessage: "4. സന്ദേശം",
    btnResetMsg: "പഴയ സന്ദേശത്തിലേക്ക് മടങ്ങുക",
    editorTitle: "✍ ടെക്സ്റ്റ് എഡിറ്റർ · ഫോണ്ട്, വലുപ്പം, നിറം",
    editorHint: "പേര്, സന്ദേശം, തീയതി മാറ്റുമ്പോൾ ലൈവ് പ്രിവ്യൂവിൽ ഉടൻ കാണാം.",
    editorFont: "ഫോണ്ട്",
    editorSize: "അക്ഷര വലുപ്പം",
    editorTitleColor: "തലക്കെട്ട് നിറം",
    editorNamesColor: "പേരുകളുടെ നിറം",
    editorMsgColor: "സന്ദേശ നിറം",
    editorReset: "ടെക്സ്റ്റ് ശൈലി റീസെറ്റ്",
    lblPhoto: "5. ഫോട്ടോ & ബാക്ക്ഗ്രൗണ്ട് റിമൂവർ",
    btnUploadPhoto: "നിങ്ങളുടെ ഫോട്ടോ തിരഞ്ഞെടുക്കുക",
    btnCropPhoto: "✂ ക്രോപ്പ് / നീക്കുക",
    bgBoxTitle: "🪄 ഫോട്ടോ ബാക്ക്ഗ്രൗണ്ട് റിമൂവർ (ബ്രൗസറിൽ തന്നെ)",
    bgBtnAi: "✨ AI ബാക്ക്ഗ്രൗണ്ട് നീക്കുക (പോർട്രെയിറ്റ്)",
    bgBtnColor: "🎯 നിറം/വസ്തു ബാക്ക്ഗ്രൗണ്ട് നീക്കുക",
    bgBtnRestore: "↩ യഥാർത്ഥ ഫോട്ടോ",
    bgSensLbl: "അരിക് കൃത്യത",
    bgHaloLbl: "കട്ട്-ഔട്ടിന് പിന്നിൽ സ്വർണ പ്രഭ",
    bgIdle: "നിങ്ങളുടെ ഫോട്ടോ ഒരു സെർവറിലേക്കും അപ്‌ലോഡ് ചെയ്യില്ല. ബ്രൗസറിൽ തന്നെ ബാക്ക്ഗ്രൗണ്ട് നീക്കും.",
    bgWorkingAi: "ബ്രൗസറിൽ AI മോഡൽ ലോഡ് ചെയ്ത് ബാക്ക്ഗ്രൗണ്ട് നീക്കുന്നു...",
    bgWorkingColor: "ബ്രൗസറിൽ എഡ്ജ് & കളർ രീതിയിൽ ബാക്ക്ഗ്രൗണ്ട് നീക്കുന്നു...",
    bgDoneAi: "✓ ബാക്ക്ഗ്രൗണ്ട് നീക്കി (MediaPipe ഓൺ-ഡിവൈസ് AI പോർട്രെയിറ്റ് സെഗ്മെന്റേഷൻ).",
    bgDoneColor: "✓ ബാക്ക്ഗ്രൗണ്ട് നീക്കി (ഓൺ-ഡിവൈസ് എഡ്ജ് & കളർ വിഭജനം · ക്ലൗഡ് അപ്‌ലോഡ് ഇല്ല).",
    bgDoneFallback: "✓ ബാക്ക്ഗ്രൗണ്ട് നീക്കി (AI മോഡൽ ലഭ്യമല്ലാത്തതിനാൽ ഓൺ-ഡിവൈസ് കളർ രീതി ഉപയോഗിച്ചു).",
    bgRestored: "യഥാർത്ഥ ഫോട്ടോ തിരികെ കൊണ്ടുവന്നു.",
    bgErr: "ബാക്ക്ഗ്രൗണ്ട് നീക്കാൻ കഴിഞ്ഞില്ല. മറ്റൊരു ഫോട്ടോ ശ്രമിക്കുക.",
    lblTemplates: "6. പ്രീമിയം 3D ടെംപ്ലേറ്റ്",
    lblReveals: "7. 3D ഓപ്പണിംഗ് ആനിമേഷൻ",
    lblLetterFx: "8. 3D അക്ഷര ആനിമേഷൻ (നിയോൺ · വെടിക്കെട്ട് · പൂക്കൾ)",
    lblCameraFx: "9. ക്യാമറ ചലനം (താഴെ→മുകളിൽ · മുകളിൽ→താഴെ · സൂം)",
    lblTracks: "10. പശ്ചാത്തല സംഗീതം",
    previewTitle: "ലൈവ് 3D പ്രിവ്യൂ",
    btnPlay3d: "▶ 3D വീഡിയോ & സംഗീതം പ്ലേ",
    btnStopAudio: "■ സംഗീതം നിർത്തുക",
    dlHead: "⬇ ഡൗൺലോഡ്",
    dlRatio: "1. വലുപ്പ അനുപാതം",
    dlQuality: "2. ക്വാളിറ്റി – HD (1080p) അല്ലെങ്കിൽ 4K (2160p)",
    dlFormat: "3. വീഡിയോ ഫോർമാറ്റ്",
    dlPngBtn: "⬇ ഇമേജ് ഡൗൺലോഡ് (PNG)",
    dlVideoBtn: "🎬 3D വീഡിയോ + സംഗീതം ഡൗൺലോഡ്",
    plansTitle: "സൗജന്യം & പ്രോ പ്രിവ്യൂ",
    plansSwitch: "പ്രോ 3D ടെംപ്ലേറ്റ് പ്രിവ്യൂ ഓൺ ചെയ്യുക (പണം ഈടാക്കില്ല)",
    cropTitle: "ഫോട്ടോ ക്രോപ്പ് / നീക്കുക",
    cropHint: "ഫോട്ടോ വിരൽ കൊണ്ട് നീക്കി സൂം ക്രമീകരിക്കുക. വൃത്തത്തിനുള്ളിലുള്ള ഭാഗം കാർഡിൽ വരും.",
    cropZoom: "സൂം",
    cropApply: "✓ പ്രയോഗിക്കുക",
    cropReset: "റീസെറ്റ്",
    cropCancel: "റദ്ദാക്കുക",
    miniPreview: "ലൈവ്\nപ്രിവ്യൂ",
    freeTag: "സൗജന്യം",
    paidTag: "പ്രോ · പ്രിവ്യൂ",
    photoNoteUpload: "നിങ്ങളുടെ ഫോട്ടോ ബ്രൗസറിൽ മാത്രമാണ്; ഒരിടത്തും അപ്‌ലോഡ് ചെയ്യില്ല.",
    photoNoteSample: "സാംപിൾ ഫോട്ടോ തിരഞ്ഞെടുത്തു. സ്വന്തം ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യാം.",
    photoNoteNone: "ഫോട്ടോ ഇല്ലാതെ 3D സ്വർണ മുദ്രയോടെ കാർഡ് തയ്യാറാക്കും.",
    photoErrType: "ദയവായി ഒരു ഇമേജ് ഫയൽ മാത്രം തിരഞ്ഞെടുക്കുക.",
    photoErrRead: "ഫോട്ടോ തുറക്കാൻ കഴിഞ്ഞില്ല. മറ്റൊരു ഫോട്ടോ തിരഞ്ഞെടുക്കുക.",
    aiChoiceLabel: "ഓപ്ഷൻ",
    aiDesignTpl: "ടെംപ്ലേറ്റ്",
    aiDesignReveal: "ഓപ്പണിംഗ്",
    aiDesignFx: "അക്ഷരങ്ങൾ",
    aiDesignCam: "ക്യാമറ",
    aiDesignMusic: "സംഗീതം",
    aiDesignColors: "നിറങ്ങൾ",
    footerNote: "Wishora · JMR Apps · മലയാളം, തമിഴ്, ഇംഗ്ലീഷ്, ഹിന്ദി, തെലുങ്ക്, കന്നഡ 3D & AI ആശംസ സ്റ്റുഡിയോ"
  };

  UI.kn = {
    navStudio: "3D ಸ್ಟುಡಿಯೋ",
    navGallery: "ಟೆಂಪ್ಲೇಟ್ ಗ್ಯಾಲರಿ",
    navOccasions: "ಸಂದರ್ಭಗಳು",
    navPlans: "ಉಚಿತ / ಪ್ರೋ",
    heroEyebrow: "JMR Apps · ಬ್ರೌಸರ್ 3D & AI ಆಮಂತ್ರಣ ಸ್ಟುಡಿಯೋ",
    heroTitle: "ಆಕರ್ಷಕ 3D ಹಬ್ಬದ ಶುಭಾಶಯಗಳು ಮತ್ತು ವಿವಾಹ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆಗಳು",
    heroLead: "ಯಾವುದೇ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಅಗತ್ಯವಿಲ್ಲ. ಕನ್ನಡ, ತಮಿಳು, ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ತೆಲುಗು, ಮಲಯಾಳಂ ಭಾಷೆಗಳಲ್ಲಿ AI ಸಂದೇಶ, AI ವಿನ್ಯಾಸ ಸಲಹೆ, ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ರಿಮೂವರ್, 3D ಆನಿಮೇಷನ್ & ಸಂಗೀತದೊಂದಿಗೆ HD/4K ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
    badge1: "✦ 3D ಅಕ್ಷರ ಆನಿಮೇಷನ್ · ನಿಯಾನ್ · ಪಟಾಕಿ · ಹೂವು",
    badge2: "♪ ಸಂಗೀತದೊಂದಿಗೆ 3D ವೀಡಿಯೊ ಡೌನ್‌ಲೋಡ್",
    badge3: "✨ AI ಬರಹಗಾರ & AI ವಿನ್ಯಾಸ (6 ಭಾಷೆಗಳು)",
    badge4: "✂ ಫೋಟೋ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ರಿಮೂವರ್ · HD & 4K",
    galleryTitle: "ಟೆಂಪ್ಲೇಟ್ ಗ್ಯಾಲರಿ",
    galleryLead: "ಸಂದರ್ಭದ ಪ್ರಕಾರ 3D ಟೆಂಪ್ಲೇಟ್‌ಗಳನ್ನು ನೋಡಿ. ಇಷ್ಟವಾದ ಟೆಂಪ್ಲೇಟ್ ಒತ್ತಿದರೆ 3D ಸ್ಟುಡಿಯೋದಲ್ಲಿ ತೆರೆಯುತ್ತದೆ.",
    studioTitle: "Wishora 3D ಸ್ಟುಡಿಯೋ",
    studioLead: "ಸಂದರ್ಭ, ಭಾಷೆ, ಫೋಟೋ ಮತ್ತು 3D ಟೆಂಪ್ಲೇಟ್ ಆರಿಸಿ. AI ಸಂದೇಶಗಳು, AI ವಿನ್ಯಾಸ & ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ರಿಮೂವರ್ ನೇರವಾಗಿ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
    lblSection: "1. ವಿಭಾಗ",
    lblOccasion: "2. ಸಂದರ್ಭ",
    lblToInvite: "3. ವಧೂವರರು / ಸಮಾರಂಭದ ಹೆಸರು",
    lblToWish: "3. ಯಾರಿಗೆ (ಹೆಸರು)",
    phTo: "ಹೆಸರು",
    lblFromInvite: "ಆಮಂತ್ರಿಸುವವರು",
    lblFromWish: "ಕಳುಹಿಸುವವರು (ನಿಮ್ಮ ಹೆಸರು / ಕುಟುಂಬ)",
    phFrom: "ನಿಮ್ಮ ಹೆಸರು / ಕುಟುಂಬ",
    lblWhen: "ದಿನಾಂಕ ಮತ್ತು ಸಮಯ",
    phWhen: "ಉದಾ. ಭಾನುವಾರ, ಬೆಳಿಗ್ಗೆ 9:00",
    lblPlace: "ಸ್ಥಳ",
    phPlace: "ಉದಾ. ಬೆಂಗಳೂರು / ಮೈಸೂರು",
    aiWriterTitle: "✨ AI ಶುಭಾಶಯ / ಆಮಂತ್ರಣ ಬರಹಗಾರ",
    aiWriterLang: "ಸಂದೇಶ ಭಾಷೆ",
    aiWriterPh: "ಐಚ್ಛಿಕ ಸೂಚನೆ (ಉದಾ. ದೇವಸ್ಥಾನದ ಮದುವೆ, ಅಮ್ಮನ ಹುಟ್ಟುಹಬ್ಬ)",
    aiWriterBtn: "✨ 3 AI ಸಂದೇಶಗಳನ್ನು ಬರೆಯಿರಿ",
    aiWriterIdle: "Cloudflare Workers AI ಪ್ರತಿ ಸಂದರ್ಭಕ್ಕೂ 3 ಸುಂದರ ಸಂದೇಶಗಳನ್ನು ತಕ್ಷಣ ರಚಿಸುತ್ತದೆ.",
    aiWriterLoading: "AI 3 ಸಂದೇಶಗಳನ್ನು ರಚಿಸುತ್ತಿದೆ...",
    aiWriterDone: "3 AI ಸಂದೇಶಗಳು ಸಿದ್ಧವಾಗಿವೆ! ಇಷ್ಟವಾದದ್ದನ್ನು ಒತ್ತಿ ಕಾರ್ಡ್‌ಗೆ ಹಾಕಿ.",
    aiWriterErr: "ಈಗ AI ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    aiDesignTitle: "🎨 AI ವಿನ್ಯಾಸ ಸಲಹೆ (ಟೆಂಪ್ಲೇಟ್ · ಬಣ್ಣಗಳು · 3D ಎಫೆಕ್ಟ್)",
    aiDesignPh: "ಶೈಲಿ ಸೂಚನೆ (ಉದಾ. ರಾಜ ಚಿನ್ನ, ಹೂಮಳೆ, ಪಟಾಕಿ)",
    aiDesignBtn: "✨ AI ವಿನ್ಯಾಸ ಸೂಚಿಸಿ",
    aiDesignUndo: "↩ ಹಿಂದಿನ ವಿನ್ಯಾಸ",
    aiDesignIdle: "ನಿಮ್ಮ ಸಂದರ್ಭಕ್ಕೆ ಸೂಕ್ತವಾದ 3D ಟೆಂಪ್ಲೇಟ್, ಬಣ್ಣಗಳು, ಅಕ್ಷರ ಎಫೆಕ್ಟ್, ಕ್ಯಾಮೆರಾ & ಸಂಗೀತವನ್ನು AI ಸೂಚಿಸುತ್ತದೆ.",
    aiDesignLoading: "AI ನಿಮ್ಮ ಸಂದರ್ಭಕ್ಕೆ ಉತ್ತಮ 3D ವಿನ್ಯಾಸವನ್ನು ಆರಿಸುತ್ತಿದೆ...",
    aiDesignDone: "AI ವಿನ್ಯಾಸವು ಲೈವ್ 3D ಕಾರ್ಡ್‌ಗೆ ಅನ್ವಯವಾಗಿದೆ!",
    aiDesignErr: "AI ವಿನ್ಯಾಸ ಸಲಹೆ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    lblMessage: "4. ಸಂದೇಶ",
    btnResetMsg: "ಮೂಲ ಸಂದೇಶಕ್ಕೆ ಮರಳಿ",
    editorTitle: "✍ ಟೆಕ್ಸ್ಟ್ ಎಡಿಟರ್ · ಫಾಂಟ್, ಗಾತ್ರ, ಬಣ್ಣಗಳು",
    editorHint: "ಹೆಸರು, ಸಂದೇಶ, ದಿನಾಂಕ ಬದಲಿಸಿದ ತಕ್ಷಣ ಲೈವ್ ಪ್ರಿವ್ಯೂನಲ್ಲಿ ಕಾಣುತ್ತದೆ.",
    editorFont: "ಫಾಂಟ್",
    editorSize: "ಅಕ್ಷರ ಗಾತ್ರ",
    editorTitleColor: "ಶೀರ್ಷಿಕೆ ಬಣ್ಣ",
    editorNamesColor: "ಹೆಸರುಗಳ ಬಣ್ಣ",
    editorMsgColor: "ಸಂದೇಶದ ಬಣ್ಣ",
    editorReset: "ಟೆಕ್ಸ್ಟ್ ಶೈಲಿ ರೀಸೆಟ್",
    lblPhoto: "5. ಫೋಟೋ & ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ರಿಮೂವರ್",
    btnUploadPhoto: "ನಿಮ್ಮ ಫೋಟೋ ಆರಿಸಿ",
    btnCropPhoto: "✂ ಕ್ರಾಪ್ / ಸರಿಹೊಂದಿಸಿ",
    bgBoxTitle: "🪄 ಫೋಟೋ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ರಿಮೂವರ್ (ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ)",
    bgBtnAi: "✨ AI ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಿರಿ (ಪೋರ್ಟ್ರೇಟ್)",
    bgBtnColor: "🎯 ಬಣ್ಣ/ವಸ್ತು ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಿರಿ",
    bgBtnRestore: "↩ ಮೂಲ ಫೋಟೋ",
    bgSensLbl: "ಅಂಚಿನ ಸೂಕ್ಷ್ಮತೆ",
    bgHaloLbl: "ಕಟ್-ಔಟ್ ಹಿಂದೆ ಚಿನ್ನದ ಕಾಂತಿ",
    bgIdle: "ನಿಮ್ಮ ಫೋಟೋ ಯಾವುದೇ ಸರ್ವರ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗುವುದಿಲ್ಲ. ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಲಾಗುತ್ತದೆ.",
    bgWorkingAi: "ಬ್ರೌಸರ್‌ನಲ್ಲಿ AI ಮಾದರಿ ಲೋಡ್ ಮಾಡಿ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಲಾಗುತ್ತಿದೆ...",
    bgWorkingColor: "ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಅಂಚು & ಬಣ್ಣದ ವಿಧಾನದಲ್ಲಿ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಲಾಗುತ್ತಿದೆ...",
    bgDoneAi: "✓ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಲಾಗಿದೆ (MediaPipe ಆನ್-ಡಿವೈಸ್ AI ಪೋರ್ಟ್ರೇಟ್ ಸೆಗ್ಮೆಂಟೇಶನ್).",
    bgDoneColor: "✓ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಲಾಗಿದೆ (ಆನ್-ಡಿವೈಸ್ ಅಂಚು & ಬಣ್ಣ ವಿಭಜನೆ · ಸರ್ವರ್ ಅಪ್‌ಲೋಡ್ ಇಲ್ಲ).",
    bgDoneFallback: "✓ ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಲಾಗಿದೆ (AI ಮಾದರಿ ಲಭ್ಯವಿಲ್ಲದ ಕಾರಣ ಆನ್-ಡಿವೈಸ್ ಬಣ್ಣ ವಿಧಾನ ಬಳಸಲಾಗಿದೆ).",
    bgRestored: "ಮೂಲ ಫೋಟೋ ಮರಳಿ ತರಲಾಗಿದೆ.",
    bgErr: "ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ತೆಗೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬೇರೆ ಫೋಟೋ ಪ್ರಯತ್ನಿಸಿ.",
    lblTemplates: "6. ಪ್ರೀಮಿಯಂ 3D ಟೆಂಪ್ಲೇಟ್",
    lblReveals: "7. 3D ಓಪನಿಂಗ್ ಆನಿಮೇಷನ್",
    lblLetterFx: "8. 3D ಅಕ್ಷರ ಆನಿಮೇಷನ್ (ನಿಯಾನ್ · ಪಟಾಕಿ · ಹೂವು)",
    lblCameraFx: "9. ಕ್ಯಾಮೆರಾ ಚಲನೆ (ಕೆಳಗೆ→ಮೇಲೆ · ಮೇಲೆ→ಕೆಳಗೆ · ಜೂಮ್)",
    lblTracks: "10. ಹಿನ್ನೆಲೆ ಸಂಗೀತ",
    previewTitle: "ಲೈವ್ 3D ಪ್ರಿವ್ಯೂ",
    btnPlay3d: "▶ 3D ವೀಡಿಯೊ & ಸಂಗೀತ ಪ್ಲೇ",
    btnStopAudio: "■ ಸಂಗೀತ ನಿಲ್ಲಿಸಿ",
    dlHead: "⬇ ಡೌನ್‌ಲೋಡ್",
    dlRatio: "1. ಗಾತ್ರದ ಅನುಪಾತ",
    dlQuality: "2. ಗುಣಮಟ್ಟ – HD (1080p) ಅಥವಾ 4K (2160p)",
    dlFormat: "3. ವೀಡಿಯೊ ಫಾರ್ಮ್ಯಾಟ್",
    dlPngBtn: "⬇ ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ (PNG)",
    dlVideoBtn: "🎬 3D ವೀಡಿಯೊ + ಸಂಗೀತ ಡೌನ್‌ಲೋಡ್",
    plansTitle: "ಉಚಿತ & ಪ್ರೋ ಪ್ರಿವ್ಯೂ",
    plansSwitch: "ಪ್ರೋ 3D ಟೆಂಪ್ಲೇಟ್ ಪ್ರಿವ್ಯೂ ಆನ್ ಮಾಡಿ (ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ)",
    cropTitle: "ಫೋಟೋ ಕ್ರಾಪ್ / ಸರಿಹೊಂದಿಸಿ",
    cropHint: "ಫೋಟೋವನ್ನು ಎಳೆದು ಜೂಮ್ ಹೊಂದಿಸಿ. ವೃತ್ತದ ಒಳಗಿನ ಭಾಗ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಕಾಣುತ್ತದೆ.",
    cropZoom: "ಜೂಮ್",
    cropApply: "✓ ಅನ್ವಯಿಸಿ",
    cropReset: "ರೀಸೆಟ್",
    cropCancel: "ರದ್ದು",
    miniPreview: "ಲೈವ್\nಪ್ರಿವ್ಯೂ",
    freeTag: "ಉಚಿತ",
    paidTag: "ಪ್ರೋ · ಪ್ರಿವ್ಯೂ",
    photoNoteUpload: "ನಿಮ್ಮ ಫೋಟೋ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ; ಎಲ್ಲಿಯೂ ಅಪ್‌ಲೋಡ್ ಆಗುವುದಿಲ್ಲ.",
    photoNoteSample: "ಮಾದರಿ ಫೋಟೋ ಆಯ್ಕೆಯಾಗಿದೆ. ನಿಮ್ಮ ಸ್ವಂತ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು.",
    photoNoteNone: "ಫೋಟೋ ಇಲ್ಲದೆ 3D ಚಿನ್ನದ ಲಾಂಛನದೊಂದಿಗೆ ಕಾರ್ಡ್ ರಚಿಸಲಾಗುತ್ತದೆ.",
    photoErrType: "ದಯವಿಟ್ಟು ಇಮೇಜ್ ಫೈಲ್ ಮಾತ್ರ ಆರಿಸಿ.",
    photoErrRead: "ಫೋಟೋ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬೇರೆ ಫೋಟೋ ಆರಿಸಿ.",
    aiChoiceLabel: "ಆಯ್ಕೆ",
    aiDesignTpl: "ಟೆಂಪ್ಲೇಟ್",
    aiDesignReveal: "ಓಪನಿಂಗ್",
    aiDesignFx: "ಅಕ್ಷರಗಳು",
    aiDesignCam: "ಕ್ಯಾಮೆರಾ",
    aiDesignMusic: "ಸಂಗೀತ",
    aiDesignColors: "ಬಣ್ಣಗಳು",
    footerNote: "Wishora · JMR Apps · ಕನ್ನಡ, ತಮಿಳು, ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ತೆಲುಗು, ಮಲಯಾಳಂ 3D & AI ಶುಭಾಶಯ ಸ್ಟುಡಿಯೋ"
  };

  SECTIONS_I18N.te = {
    festival: { label: "పండుగ శుభాకాంక్షలు", hint: "సంక్రాంతి, దీపావళి, నూతన సంవత్సరం, రంజాన్ & మరిన్ని" },
    invite: { label: "ఆహ్వాన పత్రికలు", hint: "వివాహం, నిశ్చితార్థం, గృహప్రవేశం, నామకరణం" },
    birthday: { label: "పుట్టినరోజు శుభాకాంక్షలు", hint: "కుటుంబం మరియు స్నేహితుల పుట్టినరోజుకు" },
    anniversary: { label: "వివాహ వార్షికోత్సవం", hint: "దంపతుల వివాహ వార్షికోత్సవానికి" }
  };
  SECTIONS_I18N.ml = {
    festival: { label: "ഉത്സവ ആശംസകൾ", hint: "ഓണം, വിഷു, പൊങ്കൽ, ദീപാവലി, പുതുവത്സരം & കൂടുതൽ" },
    invite: { label: "ക്ഷണക്കത്തുകൾ", hint: "വിവാഹം, നിശ്ചയം, ഗൃഹപ്രവേശം, പേരിടൽ ചടങ്ങ്" },
    birthday: { label: "പിറന്നാൾ ആശംസകൾ", hint: "കുടുംബത്തിനും സുഹൃത്തുക്കൾക്കും പിറന്നാൾ ആശംസകൾ" },
    anniversary: { label: "വിവാഹ വാർഷികം", hint: "ദമ്പതികളുടെ വിവാഹ വാർഷികത്തിന്" }
  };
  SECTIONS_I18N.kn = {
    festival: { label: "ಹಬ್ಬದ ಶುಭಾಶಯಗಳು", hint: "ಸಂಕ್ರಾಂತಿ, ದೀಪಾವಳಿ, ಯುಗಾದಿ, ಹೊಸ ವರ್ಷ & ಇನ್ನಷ್ಟು" },
    invite: { label: "ಆಮಂತ್ರಣ ಪತ್ರಿಕೆಗಳು", hint: "ವಿವಾಹ, ನಿಶ್ಚಿತಾರ್ಥ, ಗೃಹಪ್ರವೇಶ, ನಾಮಕರಣ" },
    birthday: { label: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು", hint: "ಕುಟುಂಬ ಮತ್ತು ಸ್ನೇಹಿತರ ಹುಟ್ಟುಹಬ್ಬಕ್ಕೆ" },
    anniversary: { label: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವ", hint: "ದಂಪತಿಗಳ ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವಕ್ಕೆ" }
  };

  OCCASIONS_I18N.te = {
    pongal: { label: "సంక్రాంతి / పొంగల్", title: "సంక్రాంతి శుభాకాంక్షలు", subtitle: "భోగి · సంక్రాంతి · కనుమ", message: "ఈ సంక్రాంతి మీ ఇంట సుఖసంతోషాలు, ఆయురారోగ్యాలు మరియు సిరిసంపదలను నింపాలని కోరుకుంటున్నాము." },
    newyear: { label: "నూతన సంవత్సరం", title: "నూతన సంవత్సర శుభాకాంక్షలు", subtitle: "కొత్త ఆరంభం", message: "ఈ కొత్త సంవత్సరం మీ జీవితంలో ఆనందం, ఆరోగ్యం మరియు గొప్ప విజయాలను తీసుకురావాలని కోరుకుంటున్నాము." },
    diwali: { label: "దీపావళి", title: "దీపావళి శుభాకాంక్షలు", subtitle: "వెలుగుల పండుగ", message: "దీపాల కాంతుల వలె మీ జీవితం ఎల్లప్పుడూ సుఖసంతోషాలతో వెలుగొందాలని కోరుకుంటున్నాము." },
    christmas: { label: "క్రిస్మస్", title: "క్రిస్మస్ శుభాకాంక్షలు", subtitle: "ప్రేమ పండుగ", message: "ప్రేమ, శాంతి మరియు ఆనందంతో నిండిన క్రిస్మస్ శుభాకాంక్షలు." },
    eid: { label: "రంజాన్ (ఈద్)", title: "ఈద్ ముబారక్", subtitle: "పవిత్ర పండుగ", message: "ఈ పవిత్ర రంజాన్ మీ కుటుంబానికి శాంతి, ఆనందం మరియు సమృద్ధిని ప్రసాదించాలని కోరుకుంటున్నాము." },
    tamilnewyear: { label: "తమిళ నూతన సంవత్సరం", title: "తమిళ నూతన సంవత్సర శుభాకాంక్షలు", subtitle: "శుభ ఆరంభం", message: "ఈ నూతన సంవత్సరం మీకు ఆరోగ్యం, ఆనందం మరియు ఐశ్వర్యాన్ని తీసుకురావాలని ఆకాంక్షిస్తున్నాము." },
    onam: { label: "ఓణం", title: "ఓణం శుభాకాంక్షలు", subtitle: "తిరువోణం", message: "ఆనందం మరియు సమృద్ధితో నిండిన ఓణం శుభాకాంక్షలు." },
    holi: { label: "హోలీ", title: "హోలీ శుభాకాంక్షలు", subtitle: "రంగుల పండుగ", message: "హోలీ రంగుల వలె మీ జీవితం ఎల్లప్పుడూ సంతోషాలతో నిండిపోవాలని కోరుకుంటున్నాము." },
    republic: { label: "గణతంత్ర దినోత్సవం", title: "గణతంత్ర దినోత్సవ శుభాకాంక్షలు", subtitle: "జనవరి 26", message: "దేశభక్తి, ఐక్యత మరియు గౌరవంతో గణతంత్ర దినోత్సవ శుభాకాంక్షలు." },
    wedding: { label: "వివాహ ఆహ్వానం", title: "శుభ వివాహ ఆహ్వానం", subtitle: "శుభ ముహూర్తం", message: "మా ఇంట జరుగుతున్న వివాహ మహోత్సవానికి మీరు సకుటుంబంగా విచ్చేసి వధూవరులను ఆశీర్వదించాలని కోరుతున్నాము." },
    engagement: { label: "నిశ్చితార్థం", title: "నిశ్చితార్థ ఆహ్వానం", subtitle: "శుభ నిశ్చితార్థం", message: "మా నిశ్చితార్థ వేడుకకు మీరు సకుటుంబంగా విచ్చేసి ఆశీర్వదించాలని హృదయపూర్వకంగా ఆహ్వానిస్తున్నాము." },
    housewarming: { label: "గృహప్రవేశం", title: "గృహప్రవేశ ఆహ్వానం", subtitle: "నూతన గృహం", message: "మా నూతన గృహప్రవేశ వేడుకకు మీరు సకుటుంబంగా విచ్చేసి మమ్మల్ని ఆశీర్వదించాలని ఆహ్వానిస్తున్నాము." },
    bdayparty: { label: "పుట్టినరోజు వేడుక", title: "పుట్టినరోజు ఆహ్వానం", subtitle: "ఆనంద వేడుక", message: "మా చిన్నారి పుట్టినరోజు వేడుకకు మీరు సకుటుంబంగా విచ్చేసి ఆనందాన్ని పంచుకోవాలని ఆహ్వానిస్తున్నాము." },
    naming: { label: "నామకరణం", title: "నామకరణ ఆహ్వానం", subtitle: "శుభ వేడుక", message: "మా చిన్నారి నామకరణ మహోత్సవానికి విచ్చేసి ఆశీర్వదించాలని ప్రేమతో ఆహ్వానిస్తున్నాము." },
    bday: { label: "పుట్టినరోజు", title: "జన్మదిన శుభాకాంక్షలు", subtitle: "నిండు నూరేళ్ళు", message: "మీ జీవితంలో ఆనందం, ఆరోగ్యం మరియు విజయం ఎల్లప్పుడూ తోడుండాలని హృదయపూర్వక పుట్టినరోజు శుభాకాంక్షలు." },
    anniv: { label: "వివాహ వార్షికోత్సవం", title: "వివాహ వార్షికోత్సవ శుభాకాంక్షలు", subtitle: "ప్రేమ ప్రయాణం", message: "మీ ప్రేమ, అనుబంధం మరియు సంతోషం కలకాలం నిలిచి ఉండాలని హృదయపూర్వక శుభాకాంక్షలు." }
  };

  OCCASIONS_I18N.ml = {
    pongal: { label: "പൊങ്കൽ", title: "ഹൃദയം നിറഞ്ഞ പൊങ്കൽ ആശംസകൾ", subtitle: "തൈപ്പൊങ്കൽ", message: "പൊങ്കൽ ഉത്സവം നിങ്ങളുടെ വീട്ടിൽ സന്തോഷവും സമൃദ്ധിയും ഐശ്വര്യവും നിറയ്ക്കട്ടെ." },
    newyear: { label: "പുതുവത്സരം", title: "പുതുവത്സര ആശംസകൾ", subtitle: "പുതിയ തുടക്കം", message: "ഈ പുതുവർഷം നിങ്ങളുടെ ജീവിതത്തിൽ ആരോഗ്യവും സന്തോഷവും വിജയവും കൊണ്ടുവരട്ടെ." },
    diwali: { label: "ദീപാവലി", title: "ദീപാവലി ആശംസകൾ", subtitle: "ദീപങ്ങളുടെ ഉത്സവം", message: "ദീപങ്ങളുടെ പ്രകാശം പോലെ നിങ്ങളുടെ ജീവിതം എന്നും തിളങ്ങട്ടെ." },
    christmas: { label: "ക്രിസ്മസ്", title: "ക്രിസ്മസ് ആശംസകൾ", subtitle: "സ്നേഹത്തിന്റെ തിരുനാൾ", message: "സ്നേഹവും സമാധാനവും സന്തോഷവും നിറഞ്ഞ ക്രിസ്മസ് ആശംസകൾ." },
    eid: { label: "ഈദ് മുബാറക്", title: "ഈദ് മുബാറക്", subtitle: "പുണ്യദിനം", message: "സമാധാനവും സന്തോഷവും അനുഗ്രഹങ്ങളും നിറഞ്ഞ ഈദ് ആശംസകൾ." },
    tamilnewyear: { label: "തമിഴ് പുതുവത്സരം", title: "തമിഴ് പുതുവത്സര ആശംസകൾ", subtitle: "ചിത്തിര തിരുനാൾ", message: "ഈ പുതുവർഷം നിങ്ങളുടെ കുടുംബത്തിന് നന്മയും ഐശ്വര്യവും സമ്മാനിക്കട്ടെ." },
    onam: { label: "ഓണം", title: "ഹൃദയം നിറഞ്ഞ ഓണാശംസകൾ", subtitle: "തിരുവോണം", message: "സന്തോഷവും സമൃദ്ധിയും ഒത്തൊരുമയും നിറഞ്ഞ മനോഹരമായ ഓണാശംസകൾ." },
    holi: { label: "ഹോളി", title: "ഹോളി ആശംസകൾ", subtitle: "നിറങ്ങളുടെ ഉത്സവം", message: "ഹോളിയുടെ നിറങ്ങൾ പോലെ നിങ്ങളുടെ ജീവിതം എന്നും സന്തോഷഭരിതമാകട്ടെ." },
    republic: { label: "റിപ്പബ്ലിക് ദിനം", title: "റിപ്പബ്ലിക് ദിനാശംസകൾ", subtitle: "ജനുവരി 26", message: "ഐക്യവും അഭിമാനവും നിറഞ്ഞ റിപ്പബ്ലിക് ദിനാശംസകൾ." },
    wedding: { label: "വിവാഹ ക്ഷണക്കത്ത്", title: "വിവാഹ ക്ഷണക്കത്ത്", subtitle: "ശുഭ മുഹൂർത്തം", message: "ഞങ്ങളുടെ കുടുംബത്തിലെ വിവാഹ ചടങ്ങിലേക്ക് കുടുംബസമേതം എത്തി വധൂവരന്മാരെ അനുഗ്രഹിക്കാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
    engagement: { label: "വിവാഹ നിശ്ചയം", title: "നിശ്ചയ ക്ഷണക്കത്ത്", subtitle: "ശുഭ നിശ്ചയം", message: "ഞങ്ങളുടെ വിവാഹ നിശ്ചയ ചടങ്ങിൽ കുടുംബസമേതം പങ്കെടുക്കാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
    housewarming: { label: "ഗൃഹപ്രവേശം", title: "ഗൃഹപ്രവേശ ക്ഷണക്കത്ത്", subtitle: "പുതിയ ഭവനം", message: "ഞങ്ങളുടെ പുതിയ ഭവനത്തിന്റെ ഗൃഹപ്രവേശ ചടങ്ങിലേക്ക് കുടുംബസമേതം എത്തി അനുഗ്രഹിക്കാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
    bdayparty: { label: "പിറന്നാൾ ആഘോഷം", title: "പിറന്നാൾ ക്ഷണക്കത്ത്", subtitle: "സന്തോഷ ചടങ്ങ്", message: "ഞങ്ങളുടെ കുഞ്ഞിന്റെ പിറന്നാൾ ആഘോഷത്തിലേക്ക് കുടുംബസമേതം ക്ഷണിക്കുന്നു." },
    naming: { label: "പേരിടൽ ചടങ്ങ്", title: "പേരിടൽ ക്ഷണക്കത്ത്", subtitle: "മംഗള ചടങ്ങ്", message: "ഞങ്ങളുടെ കുഞ്ഞിന്റെ പേരിടൽ ചടങ്ങിൽ എത്തി അനുഗ്രഹിക്കാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു." },
    bday: { label: "പിറന്നാൾ", title: "ജന്മദിനാശംസകൾ", subtitle: "ആയുരാരോഗ്യ സൗഖ്യം", message: "നിങ്ങളുടെ ജീവിതത്തിൽ എന്നും സന്തോഷവും ആരോഗ്യവും വിജയവും നിറയട്ടെ. ഹൃദയം നിറഞ്ഞ പിറന്നാൾ ആശംസകൾ." },
    anniv: { label: "വിവാഹ വാർഷികം", title: "വിവാഹ വാർഷിക ആശംസകൾ", subtitle: "സ്നേഹയാത്ര", message: "നിങ്ങളുടെ സ്നേഹവും സന്തോഷവും ഒരുമയും എന്നും നിലനിൽക്കട്ടെ. ഹൃദയം നിറഞ്ഞ ആശംസകൾ." }
  };

  OCCASIONS_I18N.kn = {
    pongal: { label: "ಸಂಕ್ರಾಂತಿ / ಪೊಂಗಲ್", title: "ಮಕರ ಸಂಕ್ರಾಂತಿ ಶುಭಾಶಯಗಳು", subtitle: "ಸುಗ್ಗಿ ಹಬ್ಬ", message: "ಎಳ್ಳು ಬೆಲ್ಲ ತಿಂದು ಒಳ್ಳೆಯ ಮಾತಾಡಿ. ಈ ಸಂಕ್ರಾಂತಿ ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿ ತರಲಿ." },
    newyear: { label: "ಹೊಸ ವರ್ಷ", title: "ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯಗಳು", subtitle: "ಹೊಸ ಆರಂಭ", message: "ಈ ಹೊಸ ವರ್ಷವು ನಿಮ್ಮ ಬಾಳಿನಲ್ಲಿ ಆರೋಗ್ಯ, ಸಂತೋಷ ಮತ್ತು ಅಪಾರ ಯಶಸ್ಸನ್ನು ತರಲಿ." },
    diwali: { label: "ದೀಪಾವಳಿ", title: "ದೀಪಾವಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "ಬೆಳಕಿನ ಹಬ್ಬ", message: "ದೀಪದ ಬೆಳಕಿನಂತೆ ನಿಮ್ಮ ಬಾಳು ಸದಾ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿಯಿಂದ ಬೆಳಗಲಿ." },
    christmas: { label: "ಕ್ರಿಸ್ಮಸ್", title: "ಕ್ರಿಸ್ಮಸ್ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "ಪ್ರೀತಿಯ ಹಬ್ಬ", message: "ಪ್ರೀತಿ, ಶಾಂತಿ ಮತ್ತು ಸಂತೋಷದಿಂದ ತುಂಬಿದ ಕ್ರಿಸ್ಮಸ್ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು." },
    eid: { label: "ಈದ್ ಮುಬಾರಕ್", title: "ಈದ್ ಮುಬಾರಕ್", subtitle: "ಪವಿತ್ರ ಹಬ್ಬ", message: "ಈ ಪವಿತ್ರ ಈದ್ ಹಬ್ಬವು ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಶಾಂತಿ, ಸಂತೋಷ ಮತ್ತು ಸಮೃದ್ಧಿಯನ್ನು ತರಲಿ." },
    tamilnewyear: { label: "ತಮಿಳು ಹೊಸ ವರ್ಷ", title: "ತಮಿಳು ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯಗಳು", subtitle: "ಶುಭ ಆರಂಭ", message: "ಈ ಹೊಸ ವರ್ಷವು ನಿಮಗೆ ಉತ್ತಮ ಆರೋಗ್ಯ, ಸುಖ ಮತ್ತು ಸಮೃದ್ಧಿಯನ್ನು ನೀಡಲಿ." },
    onam: { label: "ಓಣಂ", title: "ಓಣಂ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "ತಿರುವೋಣಂ", message: "ಸಂತೋಷ ಮತ್ತು ಸಮೃದ್ಧಿಯಿಂದ ತುಂಬಿದ ಓಣಂ ಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು." },
    holi: { label: "ಹೋಳಿ", title: "ಹೋಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು", subtitle: "ಬಣ್ಣಗಳ ಹಬ್ಬ", message: "ಹೋಳಿಯ ಬಣ್ಣಗಳಂತೆ ನಿಮ್ಮ ಜೀವನವು ಸದಾ ಸಂತೋಷ ಮತ್ತು ಪ್ರೀತಿಯಿಂದ ತುಂಬಿರಲಿ." },
    republic: { label: "ಗಣರಾಜ್ಯೋತ್ಸವ", title: "ಗಣರಾಜ್ಯೋತ್ಸವದ ಶುಭಾಶಯಗಳು", subtitle: "ಜನವರಿ 26", message: "ಏಕತೆ ಮತ್ತು ದೇಶಾಭಿಮಾನದಿಂದ ಕೂಡಿದ ಗಣರಾಜ್ಯೋತ್ಸವದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು." },
    wedding: { label: "ವಿವಾಹ ಆಮಂತ್ರಣ", title: "ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ", subtitle: "ಶುಭ ಮುಹೂರ್ತ", message: "ನಮ್ಮ ಮನೆಯಲ್ಲಿ ನಡೆಯುವ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ತಾವು ಕುಟುಂಬ ಸಮೇತರಾಗಿ ಆಗಮಿಸಿ ವಧೂವರರನ್ನು ಆಶೀರ್ವದಿಸಬೇಕೆಂದು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತೇವೆ." },
    engagement: { label: "ನಿಶ್ಚಿತಾರ್ಥ", title: "ನಿಶ್ಚಿತಾರ್ಥ ಆಮಂತ್ರಣ", subtitle: "ಶುಭ ನಿಶ್ಚಿತಾರ್ಥ", message: "ನಮ್ಮ ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ ತಾವು ಕುಟುಂಬ ಸಮೇತರಾಗಿ ಆಗಮಿಸಿ ಆಶೀರ್ವದಿಸಬೇಕೆಂದು ವಿನಂತಿಸುತ್ತೇವೆ." },
    housewarming: { label: "ಗೃಹಪ್ರವೇಶ", title: "ಗೃಹಪ್ರವೇಶ ಆಮಂತ್ರಣ", subtitle: "ನೂತನ ಗೃಹ", message: "ನಮ್ಮ ನೂತನ ಗೃಹಪ್ರವೇಶ ಸಮಾರಂಭಕ್ಕೆ ತಾವು ಕುಟುಂಬ ಸಮೇತರಾಗಿ ಆಗಮಿಸಿ ಆಶೀರ್ವದಿಸಬೇಕೆಂದು ಆಹ್ವಾನಿಸುತ್ತೇವೆ." },
    bdayparty: { label: "ಹುಟ್ಟುಹಬ್ಬದ ಸಮಾರಂಭ", title: "ಹುಟ್ಟುಹಬ್ಬದ ಆಮಂತ್ರಣ", subtitle: "ಸಂತೋಷದ ಸಂಭ್ರಮ", message: "ನಮ್ಮ ಮಗುವಿನ ಹುಟ್ಟುಹಬ್ಬದ ಸಮಾರಂಭಕ್ಕೆ ತಾವು ಕುಟುಂಬ ಸಮೇತರಾಗಿ ಆಗಮಿಸಬೇಕೆಂದು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತೇವೆ." },
    naming: { label: "ನಾಮಕರಣ", title: "ನಾಮಕರಣ ಆಮಂತ್ರಣ", subtitle: "ಮಂಗಳ ಸಮಾರಂಭ", message: "ನಮ್ಮ ಮಗುವಿನ ನಾಮಕರಣ ಸಮಾರಂಭಕ್ಕೆ ಆಗಮಿಸಿ ಆಶೀರ್ವದಿಸಬೇಕೆಂದು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತೇವೆ." },
    bday: { label: "ಹುಟ್ಟುಹಬ್ಬ", title: "ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು", subtitle: "ಶುಭ ಜನ್ಮದಿನ", message: "ನಿಮ್ಮ ಬಾಳಿನಲ್ಲಿ ಸದಾ ಸಂತೋಷ, ಆರೋಗ್ಯ ಮತ್ತು ಯಶಸ್ಸು ಇರಲಿ ಎಂದು ಹಾರ್ದಿಕ ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು." },
    anniv: { label: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವ", title: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು", subtitle: "ಪ್ರೀತಿಯ ಪಯಣ", message: "ನಿಮ್ಮ ಪ್ರೀತಿ, ಒಗ್ಗಟ್ಟು ಮತ್ತು ಸಂತೋಷವು ಸದಾ ಹೀಗೆಯೇ ಇರಲಿ ಎಂದು ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು." }
  };

  DEFAULTS_I18N.te = {
    festival: { to: "అందరికీ", from: "మీ కుటుంబ సభ్యులు", when: "", place: "" },
    invite: { to: "ప్రియా & కార్తీక్", from: "ఆహ్వానించువారు: ఇరు కుటుంబ సభ్యులు", when: "ఆదివారం, ఉదయం 9:00", place: "హైదరాబాద్" },
    birthday: { to: "ప్రియమైన అన్బు", from: "ప్రేమతో, అమ్మ & నాన్న", when: "", place: "" },
    anniversary: { to: "రాజా & లక్ష్మి", from: "ప్రేమతో, మీ కుటుంబం", when: "", place: "" }
  };
  DEFAULTS_I18N.ml = {
    festival: { to: "എല്ലാവർക്കും", from: "സ്നേഹത്തോടെ, ഞങ്ങളുടെ കുടുംബം", when: "", place: "" },
    invite: { to: "പ്രിയ & കാർത്തിക്", from: "സ്നേഹപൂർവ്വം, ഇരു കുടുംബങ്ങളും", when: "ഞായർ, രാവിലെ 9:00", place: "കൊച്ചി" },
    birthday: { to: "പ്രിയ അൻബു", from: "സ്നേഹത്തോടെ, അച്ഛനും അമ്മയും", when: "", place: "" },
    anniversary: { to: "രാജ & ലക്ഷ്മി", from: "സ്നേഹത്തോടെ, നിങ്ങളുടെ കുടുംബം", when: "", place: "" }
  };
  DEFAULTS_I18N.kn = {
    festival: { to: "ಎಲ್ಲರಿಗೂ", from: "ಪ್ರೀತಿಯಿಂದ, ನಮ್ಮ ಕುಟುಂಬ", when: "", place: "" },
    invite: { to: "ಪ್ರಿಯಾ & ಕಾರ್ತಿಕ್", from: "ಆಮಂತ್ರಿಸುವವರು: ಎರಡೂ ಕುಟುಂಬದವರು", when: "ಭಾನುವಾರ, ಬೆಳಿಗ್ಗೆ 9:00", place: "ಬೆಂಗಳೂರು" },
    birthday: { to: "ಪ್ರೀತಿಯ ಅನ್ಬು", from: "ಪ್ರೀತಿಯಿಂದ, ಅಮ್ಮ & ಅಪ್ಪ", when: "", place: "" },
    anniversary: { to: "ರಾಜಾ & ಲಕ್ಷ್ಮಿ", from: "ಪ್ರೀತಿಯಿಂದ, ನಿಮ್ಮ ಕುಟುಂಬ", when: "", place: "" }
  };

  LABELS_I18N.te = {
    templates: { "royal-crimson": "రాజ పట్టు 3D", "ivory-gold": "బంగారు మల్లె", "emerald-palace": "మరకత ప్యాలెస్", "midnight-saffron": "నక్షత్ర మండపం 3D", "rose-velvet": "పూల వర్షం 3D", "imperial-violet": "రాజ కాంతి 3D", "crystal-palace": "💎 క్రిస్టల్ ప్యాలెస్", "crystal-aurora": "💎 క్రిస్టల్ అరోరా", "crystal-jade": "💎 క్రిస్టల్ మరకతం", "crystal-sakura": "💎 క్రిస్టల్ చంద్ర" },
    reveals: { envelope: "3D బంగారు కవర్", curtain: "3D వెల్వెట్ కర్టెన్", float: "3D నేరుగా కార్డ్" },
    letterFx: { mega: "✨ అన్ని 3D ఎఫెక్ట్ (మెగా)", "updown-spin": "↕ పైకి-కిందకు 3D తిరుగుడు", "neon-zoom": "⚡ నియాన్ + జూమ్", fireworks: "🎆 బాణసంచా + కాంతి", flowers: "🌸 ఎగిరే పూలు + 3D" },
    cameraFx: { "both-zoom": "↕ కింద→పైన + పైన→కింద + జూమ్", "bottom-up": "↑ కింద నుండి పైకి", "top-down": "↓ పైన నుండి కిందకు", "zoom-in-out": "🔍 జూమ్ ఇన్ & అవుట్", steady: "◻ స్థిర వ్యూ" },
    tracks: { wedding: "వివాహ మంగళ సంగీతం", festive: "పండుగ నాదం", celebration: "వేడుక సంగీతం", none: "సంగీతం వద్దు" },
    aiTones: { "அரச மற்றும் கௌரவமான": "రాజ & గౌరవప్రదమైన", "அன்பான மற்றும் நெருக்கமான": "ప్రేమపూర్వకమైన", "கவிதை மற்றும் இனிமையான": "కవితాత్మకమైన", "எளிமையான மற்றும் தெளிவான": "సరళమైన" },
    photos: { none: "ఫోటో వద్దు", couple: "నమూనా: జంట", family: "నమూనా: కుటుంబం", child: "నమూనా: చిన్నారి", pot: "నమూనా: పొంగల్ కుండ" },
    ratios: { status: "రీల్స్ / స్టేటస్ 9:16", post: "ఇన్‌స్టాగ్రామ్ 4:5", square: "చతురస్రం 1:1", landscape: "యూట్యూబ్ / టీవీ 16:9" },
    fonts: { default: "టెంప్లేట్ డిఫాల్ట్", serif: "నోటో సెరిఫ్", sans: "నోటో సాన్స్", catamaran: "కటమరాన్", hind: "హింద్ మదురై" },
    colors: { "": "డిఫాల్ట్", "#fae19c": "బంగారం", "#ffffff": "తెలుపు", "#fff1c9": "క్రీమ్", "#ff8fb3": "గులాబీ", "#8ff0d0": "పచ్చ", "#7fd4ff": "నీలం", "#3a2210": "ముదురు గోధుమ" }
  };
  LABELS_I18N.ml = {
    templates: { "royal-crimson": "രാജകീയ പട്ട് 3D", "ivory-gold": "സ്വർണ മുല്ല", "emerald-palace": "മരതക കൊട്ടാരം", "midnight-saffron": "നക്ഷത്ര മണ്ഡപം 3D", "rose-velvet": "പൂമഴ 3D", "imperial-violet": "രാജകീയ വയലറ്റ് 3D" },
    reveals: { envelope: "3D സ്വർണ കവർ", curtain: "3D വെൽവെറ്റ് തിരശ്ശീല", float: "3D നേരിട്ടുള്ള കാർഡ്" },
    letterFx: { mega: "✨ എല്ലാ 3D എഫക്ടുകളും (മെഗാ)", "updown-spin": "↕ മുകളിൽ-താഴെ 3D കറക്കം", "neon-zoom": "⚡ നിയോൺ + സൂം", fireworks: "🎆 വെടിക്കെട്ട് + പ്രകാശം", flowers: "🌸 പറക്കുന്ന പൂക്കൾ + 3D" },
    cameraFx: { "both-zoom": "↕ താഴെ→മുകളിൽ + മുകളിൽ→താഴെ + സൂം", "bottom-up": "↑ താഴെ നിന്ന് മുകളിലേക്ക്", "top-down": "↓ മുകളിൽ നിന്ന് താഴേക്ക്", "zoom-in-out": "🔍 സൂം ഇൻ & ഔട്ട്", steady: "◻ സ്ഥിര കാഴ്ച" },
    tracks: { wedding: "വിവാഹ മംഗള സംഗീതം", festive: "ഉത്സവ നാദം", celebration: "ആഘോഷ സംഗീതം", none: "സംഗീതം വേണ്ട" },
    aiTones: { "அரச மற்றும் கௌரவமான": "രാജകീയ & മാന്യമായ", "அன்பான மற்றும் நெருக்கமான": "സ്നേഹപൂർവ്വം", "கவிதை மற்றும் இனிமையான": "കാവ്യാത്മകം", "எளிமையான மற்றும் தெளிவான": "ലളിതം" },
    photos: { none: "ഫോട്ടോ വേണ്ട", couple: "സാംപിൾ: ദമ്പതികൾ", family: "സാംപിൾ: കുടുംബം", child: "സാംപിൾ: കുഞ്ഞ്", pot: "സാംപിൾ: പൊങ്കൽ കലം" },
    ratios: { status: "റീൽസ് / സ്റ്റാറ്റസ് 9:16", post: "ഇൻസ്റ്റാഗ്രാം 4:5", square: "ചതുരം 1:1", landscape: "യൂട്യൂബ് / ടിവി 16:9" },
    fonts: { default: "ടെംപ്ലേറ്റ് ഡിഫോൾട്ട്", serif: "നോട്ടോ സെരിഫ്", sans: "നോട്ടോ സാൻസ്", catamaran: "കറ്റാമറാൻ", hind: "ഹിന്ദ് മധുരൈ" },
    colors: { "": "ഡിഫോൾട്ട്", "#fae19c": "സ്വർണം", "#ffffff": "വെള്ള", "#fff1c9": "ക്രീം", "#ff8fb3": "റോസ്", "#8ff0d0": "മരതകം", "#7fd4ff": "നീല", "#3a2210": "കടും തവിട്ട്" }
  };
  LABELS_I18N.kn = {
    templates: { "royal-crimson": "ರಾಜ ರೇಷ್ಮೆ 3D", "ivory-gold": "ಚಿನ್ನದ ಮಲ್ಲಿಗೆ", "emerald-palace": "ಪಚ್ಚೆ ಅರಮನೆ", "midnight-saffron": "ನಕ್ಷತ್ರ ಮಂಟಪ 3D", "rose-velvet": "ಹೂಮಳೆ 3D", "imperial-violet": "ರಾಜ ನೇರಳೆ 3D" },
    reveals: { envelope: "3D ಚಿನ್ನದ ಲಕೋಟೆ", curtain: "3D ವೆಲ್ವೆಟ್ ಪರದೆ", float: "3D ನೇರ ಕಾರ್ಡ್" },
    letterFx: { mega: "✨ ಎಲ್ಲಾ 3D ಎಫೆಕ್ಟ್ (ಮೆಗಾ)", "updown-spin": "↕ ಮೇಲೆ-ಕೆಳಗೆ 3D ತಿರುಗುವಿಕೆ", "neon-zoom": "⚡ ನಿಯಾನ್ + ಜೂಮ್", fireworks: "🎆 ಪಟಾಕಿ + ಬೆಳಕು", flowers: "🌸 ಹಾರುವ ಹೂವು + 3D" },
    cameraFx: { "both-zoom": "↕ ಕೆಳಗೆ→ಮೇಲೆ + ಮೇಲೆ→ಕೆಳಗೆ + ಜೂಮ್", "bottom-up": "↑ ಕೆಳಗಿಂದ ಮೇಲೆ", "top-down": "↓ ಮೇಲಿಂದ ಕೆಳಗೆ", "zoom-in-out": "🔍 ಜೂಮ್ ಇನ್ & ಔಟ್", steady: "◻ ಸ್ಥಿರ ನೋಟ" },
    tracks: { wedding: "ವಿವಾಹ ಮಂಗಳ ಸಂಗೀತ", festive: "ಹಬ್ಬದ ನಾದ", celebration: "ಸಂಭ್ರಮದ ಸಂಗೀತ", none: "ಸಂಗೀತ ಬೇಡ" },
    aiTones: { "அரச மற்றும் கௌரவமான": "ರಾಜ & ಗೌರವಯುತ", "அன்பான மற்றும் நெருக்கமான": "ಪ್ರೀತಿಯ", "கவிதை மற்றும் இனிமையான": "ಕಾವ್ಯಾತ್ಮಕ", "எளிமையான மற்றும் தெளிவான": "ಸರಳ" },
    photos: { none: "ಫೋಟೋ ಬೇಡ", couple: "ಮಾದರಿ: ಜೋಡಿ", family: "ಮಾದರಿ: ಕುಟುಂಬ", child: "ಮಾದರಿ: ಮಗು", pot: "ಮಾದರಿ: ಪೊಂಗಲ್ ಮಡಕೆ" },
    ratios: { status: "ರೀಲ್ಸ್ / ಸ್ಟೇಟಸ್ 9:16", post: "ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ 4:5", square: "ಚೌಕ 1:1", landscape: "ಯೂಟ್ಯೂಬ್ / ಟಿವಿ 16:9" },
    fonts: { default: "ಟೆಂಪ್ಲೇಟ್ ಡೀಫಾಲ್ಟ್", serif: "ನೋಟೋ ಸೆರಿಫ್", sans: "ನೋಟೋ ಸಾನ್ಸ್", catamaran: "ಕ್ಯಾಟಮರಾನ್", hind: "ಹಿಂದ್ ಮಧುರೈ" },
    colors: { "": "ಡೀಫಾಲ್ಟ್", "#fae19c": "ಚಿನ್ನ", "#ffffff": "ಬಿಳಿ", "#fff1c9": "ಕ್ರೀಮ್", "#ff8fb3": "ಗುಲಾಬಿ", "#8ff0d0": "ಪಚ್ಚೆ", "#7fd4ff": "ನೀಲಿ", "#3a2210": "ಕಡು ಕಂದು" }
  };


  /* ===== Wishora 2.0 Cinematic UI Additions (6 languages) ===== */
  var V2_UI = {
    ta: {
      heroTagline: "Every Moment. Every Emotion. Every Celebration.",
      studioTitle: "Wishora 2.0 சினிமா 3D ஸ்டுடியோ",
      studioLead: "1. நிகழ்வு → 2. சினிமா பாணி → 3. டெம்ப்ளேட் (முழு திரைப்பட முன்னோட்டம்) → 4. புகைப்படம் → 5. பெயர் & செய்தி → 6. மொழி → 7. இசை.",
      step1: "1. நிகழ்வு",
      step2: "2. பாணி",
      step3: "3. டெம்ப்ளேட்",
      step4: "4. புகைப்படம்",
      step5: "5. பெயர்",
      step6: "6. மொழி",
      step7: "7. இசை",
      lblStep1: "1. நிகழ்வைத் தேர்ந்தெடுக்கவும்",
      lblStep2: "2. சினிமா வடிவமைப்பு பாணி (4 தனி 3D இன்ஜின்கள்)",
      styleHint: "ஒவ்வொரு பாணியும் தனித்தனியாக ஏற்றப்படும்; அதனால் உங்கள் போன் வேகமாக இயங்கும்.",
      lblStep3: "3. பிரீமியம் 3D டெம்ப்ளேட் (தொட்டால் சினிமா முன்னோட்டம் இயங்கும்)",
      lblStep4: "4. புகைப்படம் & பின்னணி நீக்கம்",
      lblStep5: "5. பெயர், விவரம் & AI செய்தி",
      lblStep6: "6. மொழி (6 மொழிகள்)",
      langFlowHint: "எந்த மொழியைத் தேர்ந்தெடுத்தாலும் அட்டை, AI செய்தி மற்றும் பொத்தான்கள் உடனே மாறும்.",
      lblStep7: "7. இசை & 3D அனிமேஷன் எபெக்ட்",
      btnWatchCinema: "🎬 சினிமா முன்னோட்டம்",
      cinemaBadge: "WISHORA 2.0 · சினிமா முன்னோட்டம்",
      cinemaPersonalize: "✨ புகைப்படம், பெயர், மொழி & இசையை மாற்று →",
      cinemaReplay: "↻ மீண்டும் இயக்கு",
      cinemaSound: "♪ இசையுடன் இயக்கு",
      cinemaSoundOff: "■ இசை நிறுத்து",
      cinemaSkip: "தனிப்பயனாக்கச் செல் ✕",
      cinemaHint: "முதலில் திரைப்படம் போன்ற 3D முன்னோட்டத்தைப் பாருங்கள். பிறகு உங்கள் புகைப்படம், பெயர், மொழி மற்றும் இசையைச் சேர்க்கலாம்."
    },
    en: {
      heroTagline: "Every Moment. Every Emotion. Every Celebration.",
      studioTitle: "Wishora 2.0 Cinematic 3D Studio",
      studioLead: "1. Event → 2. Style → 3. Template (Full Movie Intro) → 4. Photo → 5. Name & Message → 6. Language → 7. Music.",
      step1: "1. Event",
      step2: "2. Style",
      step3: "3. Template",
      step4: "4. Photo",
      step5: "5. Name",
      step6: "6. Language",
      step7: "7. Music",
      lblStep1: "1. Choose Event",
      lblStep2: "2. Choose Cinematic Style (4 Lazy-Loaded Engines)",
      styleHint: "Each design engine loads separately on demand so your phone stays fast.",
      lblStep3: "3. Choose Template (Tap to Watch Full Movie Intro First)",
      lblStep4: "4. Photo & Background Remover",
      lblStep5: "5. Name, Details & AI Greeting Writer",
      lblStep6: "6. Choose Language (6 Languages)",
      langFlowHint: "Switch language anytime — headings, defaults, and AI greetings adapt instantly.",
      lblStep7: "7. Music & 3D Kinetic Effects",
      btnWatchCinema: "🎬 Watch Movie Intro",
      cinemaBadge: "WISHORA 2.0 · CINEMA PREVIEW",
      cinemaPersonalize: "✨ Personalize Photo, Name, Language & Music →",
      cinemaReplay: "↻ Replay Intro",
      cinemaSound: "♪ Play with Music",
      cinemaSoundOff: "■ Mute Music",
      cinemaSkip: "Skip to Personalize ✕",
      cinemaHint: "Enjoy the full movie-style opening first, then personalize photo, name, language, and music."
    },
    hi: {
      heroTagline: "Every Moment. Every Emotion. Every Celebration.",
      studioTitle: "Wishora 2.0 सिनेमा 3D स्टूडियो",
      studioLead: "1. अवसर → 2. शैली → 3. टेम्पलेट (मूवी इंट्रो) → 4. फ़ोटो → 5. नाम → 6. भाषा → 7. संगीत।",
      step1: "1. अवसर", step2: "2. शैली", step3: "3. टेम्पलेट", step4: "4. फ़ोटो", step5: "5. नाम", step6: "6. भाषा", step7: "7. संगीत",
      lblStep1: "1. अवसर चुनें",
      lblStep2: "2. सिनेमा डिज़ाइन शैली (4 अलग 3D इंजन)",
      styleHint: "हर इंजन अलग से लोड होता है ताकि आपका फ़ोन तेज़ रहे।",
      lblStep3: "3. प्रीमियम 3D टेम्पलेट (टच करते ही मूवी प्रीव्यू चलेगा)",
      lblStep4: "4. फ़ोटो और बैकग्राउंड रिमूवर",
      lblStep5: "5. नाम, विवरण और AI संदेश",
      lblStep6: "6. भाषा चुनें (6 भाषाएँ)",
      langFlowHint: "अपनी पसंदीदा भाषा चुनें — कार्ड और AI संदेश तुरंत बदल जाएँगे।",
      lblStep7: "7. संगीत और 3D एनीमेशन इफेक्ट",
      btnWatchCinema: "🎬 मूवी इंट्रो देखें",
      cinemaBadge: "WISHORA 2.0 · सिनेमा प्रीव्यू",
      cinemaPersonalize: "✨ फ़ोटो, नाम, भाषा और संगीत बदलें →",
      cinemaReplay: "↻ फिर से चलाएँ",
      cinemaSound: "♪ संगीत के साथ चलाएँ",
      cinemaSoundOff: "■ संगीत बंद करें",
      cinemaSkip: "पर्सनलाइज़ करें ✕",
      cinemaHint: "पहले फिल्म जैसा 3D प्रीव्यू देखें, फिर अपना फ़ोटो, नाम, भाषा और संगीत जोड़ें।"
    },
    te: {
      heroTagline: "Every Moment. Every Emotion. Every Celebration.",
      studioTitle: "Wishora 2.0 సినిమా 3D స్టూడియో",
      studioLead: "1. వేడుక → 2. శైలి → 3. టెంప్లేట్ (మూవీ ఇంట్రో) → 4. ఫోటో → 5. పేరు → 6. భాష → 7. సంగీతం.",
      step1: "1. వేడుక", step2: "2. శైలి", step3: "3. టెంప్లేట్", step4: "4. ఫోటో", step5: "5. పేరు", step6: "6. భాష", step7: "7. సంగీతం",
      lblStep1: "1. వేడుకను ఎంచుకోండి",
      lblStep2: "2. సినిమా డిజైన్ శైలి (4 వేర్వేరు 3D ఇంజిన్లు)",
      styleHint: "ప్రతి ఇంజిన్ వేరుగా లోడ్ అవుతుంది, ఫోన్ వేగంగా పనిచేస్తుంది.",
      lblStep3: "3. ప్రీమియం 3D టెంప్లేట్ (నొక్కితే మూవీ ఇంట్రో ప్లే అవుతుంది)",
      lblStep4: "4. ఫోటో & బ్యాక్‌గ్రౌండ్ రిమూవర్",
      lblStep5: "5. పేరు, వివరాలు & AI సందేశం",
      lblStep6: "6. భాషను ఎంచుకోండి (6 భాషలు)",
      langFlowHint: "మీ భాషను ఎంచుకోండి — కార్డు మరియు AI సందేశం వెంటనే మారతాయి.",
      lblStep7: "7. సంగీతం & 3D యానిమేషన్ ఎఫెక్ట్స్",
      btnWatchCinema: "🎬 మూవీ ఇంట్రో చూడండి",
      cinemaBadge: "WISHORA 2.0 · సినిమా ప్రివ్యూ",
      cinemaPersonalize: "✨ ఫోటో, పేరు, భాష & సంగీతం మార్చండి →",
      cinemaReplay: "↻ మళ్లీ ప్లే చేయండి",
      cinemaSound: "♪ సంగీతంతో ప్లే",
      cinemaSoundOff: "■ సంగీతం ఆపండి",
      cinemaSkip: "పర్సనలైజ్ చేయండి ✕",
      cinemaHint: "ముందుగా సినిమా స్టైల్ 3D ప్రివ్యూ చూడండి, తర్వాత ఫోటో, పేరు, భాష మరియు సంగీతాన్ని మార్చుకోండి."
    },
    ml: {
      heroTagline: "Every Moment. Every Emotion. Every Celebration.",
      studioTitle: "Wishora 2.0 സിനിമ 3D സ്റ്റുഡിയോ",
      studioLead: "1. ആഘോഷം → 2. ശൈലി → 3. ടെംപ്ലേറ്റ് (മൂവി ഇൻട്രോ) → 4. ഫോട്ടോ → 5. പേര് → 6. ഭാഷ → 7. സംഗീതം.",
      step1: "1. ആഘോഷം", step2: "2. ശൈലി", step3: "3. ടെംപ്ലേറ്റ്", step4: "4. ഫോട്ടോ", step5: "5. പേര്", step6: "6. ഭാഷ", step7: "7. സംഗീതം",
      lblStep1: "1. ആഘോഷം തിരഞ്ഞെടുക്കുക",
      lblStep2: "2. സിനിമാ ഡിസൈൻ ശൈലി (4 പ്രത്യേക 3D എഞ്ചിനുകൾ)",
      styleHint: "ഓരോ എഞ്ചിനും ആവശ്യമുള്ളപ്പോൾ മാത്രം ലോഡ് ആകും; ഫോൺ വേഗത്തിൽ പ്രവർത്തിക്കും.",
      lblStep3: "3. പ്രീമിയം 3D ടെംപ്ലേറ്റ് (തൊട്ടാൽ മൂവി ഇൻട്രോ പ്ലേ ആകും)",
      lblStep4: "4. ഫോട്ടോ & ബാക്ക്ഗ്രൗണ്ട് റിമൂവർ",
      lblStep5: "5. പേര്, വിവരങ്ങൾ & AI സന്ദേശം",
      lblStep6: "6. ഭാഷ തിരഞ്ഞെടുക്കുക (6 ഭാഷകൾ)",
      langFlowHint: "ഭാഷ തിരഞ്ഞെടുക്കൂ — കാർഡും AI സന്ദേശവും ഉടൻ മാറും.",
      lblStep7: "7. സംഗീതവും 3D ആനിമേഷൻ എഫക്റ്റുകളും",
      btnWatchCinema: "🎬 മൂവി ഇൻട്രോ കാണുക",
      cinemaBadge: "WISHORA 2.0 · സിനിമ പ്രിവ്യൂ",
      cinemaPersonalize: "✨ ഫോട്ടോ, പേര്, ഭാഷ & സംഗീതം മാറ്റുക →",
      cinemaReplay: "↻ വീണ്ടും പ്ലേ ചെയ്യുക",
      cinemaSound: "♪ സംഗീതത്തോടെ പ്ലേ",
      cinemaSoundOff: "■ സംഗീതം നിർത്തുക",
      cinemaSkip: "പേഴ്സണലൈസ് ചെയ്യുക ✕",
      cinemaHint: "ആദ്യം സിനിമാ സ്റ്റൈൽ 3D പ്രിവ്യൂ കാണുക, തുടർന്ന് ഫോട്ടോ, പേര്, ഭാഷ, സംഗീതം എന്നിവ മാറ്റാം."
    },
    kn: {
      heroTagline: "Every Moment. Every Emotion. Every Celebration.",
      studioTitle: "Wishora 2.0 ಸಿನಿಮಾ 3D ಸ್ಟುಡಿಯೋ",
      studioLead: "1. ಕಾರ್ಯಕ್ರಮ → 2. ಶೈಲಿ → 3. ಟೆಂಪ್ಲೇಟ್ (ಮೂವಿ ಇಂಟ್ರೋ) → 4. ಫೋಟೋ → 5. ಹೆಸರು → 6. ಭಾಷೆ → 7. ಸಂಗೀತ.",
      step1: "1. ಕಾರ್ಯಕ್ರಮ", step2: "2. ಶೈಲಿ", step3: "3. ಟೆಂಪ್ಲೇಟ್", step4: "4. ಫೋಟೋ", step5: "5. ಹೆಸರು", step6: "6. ಭಾಷೆ", step7: "7. ಸಂಗೀತ",
      lblStep1: "1. ಕಾರ್ಯಕ್ರಮ ಆಯ್ಕೆಮಾಡಿ",
      lblStep2: "2. ಸಿನಿಮಾ ಡಿಸೈನ್ ಶೈಲಿ (4 ಪ್ರತ್ಯೇಕ 3D ಎಂಜಿನ್‌ಗಳು)",
      styleHint: "ಪ್ರತಿ ಎಂಜಿನ್ ಪ್ರತ್ಯೇಕವಾಗಿ ಲೋಡ್ ಆಗುತ್ತದೆ, ಇದರಿಂದ ಫೋನ್ ವೇಗವಾಗಿರುತ್ತದೆ.",
      lblStep3: "3. ಪ್ರೀಮಿಯಂ 3D ಟೆಂಪ್ಲೇಟ್ (ಒತ್ತಿದರೆ ಮೂವಿ ಇಂಟ್ರೋ ಪ್ಲೇ ಆಗುತ್ತದೆ)",
      lblStep4: "4. ಫೋಟೋ & ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ರಿಮೂವರ್",
      lblStep5: "5. ಹೆಸರು, ವಿವರಗಳು & AI ಸಂದೇಶ",
      lblStep6: "6. ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ (6 ಭಾಷೆಗಳು)",
      langFlowHint: "ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ — ಕಾರ್ಡ್ ಮತ್ತು AI ಸಂದೇಶ ತಕ್ಷಣ ಬದಲಾಗುತ್ತದೆ.",
      lblStep7: "7. ಸಂಗೀತ & 3D ಅನಿಮೇಷನ್ ಎಫೆಕ್ಟ್ಸ್",
      btnWatchCinema: "🎬 ಮೂವಿ ಇಂಟ್ರೋ ನೋಡಿ",
      cinemaBadge: "WISHORA 2.0 · ಸಿನಿಮಾ ಪ್ರಿವ್ಯೂ",
      cinemaPersonalize: "✨ ಫೋಟೋ, ಹೆಸರು, ಭಾಷೆ & ಸಂಗೀತ ಬದಲಿಸಿ →",
      cinemaReplay: "↻ ಮತ್ತೆ ಪ್ಲೇ ಮಾಡಿ",
      cinemaSound: "♪ ಸಂಗೀತದೊಂದಿಗೆ ಪ್ಲೇ",
      cinemaSoundOff: "■ ಸಂಗೀತ ನಿಲ್ಲಿಸಿ",
      cinemaSkip: "ಪರ್ಸನಲೈಸ್ ಮಾಡಿ ✕",
      cinemaHint: "ಮೊದಲು ಸಿನಿಮಾ ಶೈಲಿಯ 3D ಪ್ರಿವ್ಯೂ ನೋಡಿ, ನಂತರ ನಿಮ್ಮ ಫೋಟೋ, ಹೆಸರು, ಭಾಷೆ ಮತ್ತು ಸಂಗೀತ ಸೇರಿಸಿ."
    }
  };
  var V2_ENGINES = {
    en: {
      "luxury-3d": "Ultra Luxury 3D",
      "hollywood": "Hollywood Cinematic",
      "magical": "Magical Animation",
      "pro-motion": "Professional Motion"
    },
    hi: {
      "luxury-3d": "अल्ट्रा लक्ज़री 3D",
      "hollywood": "हॉलीवुड सिनेमैटिक",
      "magical": "जादुई एनीमेशन",
      "pro-motion": "प्रोफेशनल मोशन"
    },
    te: {
      "luxury-3d": "అల్ట్రా లగ్జరీ 3D",
      "hollywood": "హాలీవుడ్ సినిమాటిక్",
      "magical": "మ్యాజికల్ యానిమేషన్",
      "pro-motion": "ప్రొఫెషనల్ మోషన్"
    },
    ml: {
      "luxury-3d": "അൾട്രാ ലക്ഷ്വറി 3D",
      "hollywood": "ഹോളിവുഡ് സിനിമാറ്റിക്",
      "magical": "മാജിക്കൽ ആനിമേഷൻ",
      "pro-motion": "പ്രൊഫഷണൽ മോഷൻ"
    },
    kn: {
      "luxury-3d": "ಅಲ್ಟ್ರಾ ಲಕ್ಸರಿ 3D",
      "hollywood": "ಹಾಲಿವುಡ್ ಸಿನಿಮ್ಯಾಟಿಕ್",
      "magical": "ಮ್ಯಾಜಿಕಲ್ ಅನಿಮೇಷನ್",
      "pro-motion": "ಪ್ರೊಫೆಷನಲ್ ಮೋಷನ್"
    }
  };
  Object.keys(V2_UI).forEach(function (lg) {
    if (!UI[lg]) UI[lg] = {};
    Object.keys(V2_UI[lg]).forEach(function (k) { UI[lg][k] = V2_UI[lg][k]; });
  });
  var GROWTH_UI = {
    ta: {
      proBtn: "👑 வாட்டர்மார்க் நீக்கு · ₹29",
      proActiveBtn: "👑 Wishora Pro ஆக்டிவ்",
      proModalBadge: "👑 WISHORA PRO PASS",
      proModalTitle: "வாட்டர்மார்க் நீக்கம் & 4K Pro அன்லாக்",
      proModalPrice: "₹29",
      proModalSub: "/ 30-நாள் பாஸ் · UPI / GPay / PhonePe / Cards",
      proFeat1: "✨ HD கார்டுகள், 3D Tilt வீடியோ & GIF-ல் வாட்டர்மார்க் இல்லை",
      proFeat2: "🎬 4K Ultra-HD & Fantasy 3D ஸ்டுடியோ எக்ஸ்போர்ட்",
      proFeat3: "💎 புதிய பண்டிகை & திருமண 3D காட்சிகளுக்கு முன்னுரிமை",
      proFeat4: "⚡ உடனடி ஆக்டிவேஷன் · ஆட்டோ-டெபிட் கிடையாது",
      proPayBtn: "👑 Pro Pass அன்லாக் செய் · ₹29",
      proCloseBtn: "இலவசமாகத் தொடர்",
      proNotConfigured: "ஸ்டோர் கீ இணைக்கப்பட்டதும் UPI / Razorpay பேமெண்ட் செயல்படும் — இப்போது அனைத்து 3D டெம்ப்ளேட்களும் HD டவுன்லோட்களும் 100% இலவசம்!",
      proBusy: "பாதுகாப்பான UPI / Razorpay பேமெண்ட் திறக்கிறது...",
      proVerifying: "பேமெண்ட் சரிபார்க்கப்படுகிறது...",
      proSuccess: "👑 Wishora Pro அன்லாக் ஆகிவிட்டது! இனி வாட்டர்மார்க் இல்லை.",
      proError: "இப்போது பேமெண்ட் தொடங்க முடியவில்லை. இலவச டவுன்லோட் 100% செயல்படுகிறது!",
      viralCtaText: "✨ இந்த 3D வாழ்த்து பிடித்ததா? உங்கள் போட்டோவுடன் இலவசமாக உருவாக்குங்கள் →"
    },
    en: {
      proBtn: "👑 Remove Watermark · ₹29",
      proActiveBtn: "👑 Wishora Pro Active",
      proModalBadge: "👑 WISHORA PRO PASS",
      proModalTitle: "Remove Watermark & Unlock 4K Pro",
      proModalPrice: "₹29",
      proModalSub: "/ 30-Day Pass · UPI / GPay / PhonePe / Cards",
      proFeat1: "✨ Zero Watermark on all HD Cards, 3D Tilt Videos & GIFs",
      proFeat2: "🎬 4K Ultra-HD & Fantasy 3D Studio Exports",
      proFeat3: "💎 Priority Access to New Festival & Wedding 3D Scenes",
      proFeat4: "⚡ Instant Activation · No Subscription Auto-Debit",
      proPayBtn: "👑 Unlock Pro Pass · ₹29",
      proCloseBtn: "Continue Free",
      proNotConfigured: "UPI / Razorpay checkout activates as soon as the store key is connected — all 3D templates & HD downloads are 100% FREE right now!",
      proBusy: "Opening secure UPI / Razorpay checkout...",
      proVerifying: "Verifying payment...",
      proSuccess: "👑 Wishora Pro Unlocked! All exports are now watermark-free.",
      proError: "Could not start checkout right now. Free downloads remain 100% available!",
      viralCtaText: "✨ Love this 3D Wish? Create yours FREE with your photo →"
    },
    hi: {
      proBtn: "👑 वॉटरमार्क हटाएं · ₹29",
      proActiveBtn: "👑 Wishora Pro सक्रिय",
      proModalBadge: "👑 WISHORA PRO PASS",
      proModalTitle: "वॉटरमार्क हटाएं और 4K Pro अनलॉक करें",
      proModalPrice: "₹29",
      proModalSub: "/ 30-दिन का पास · UPI / GPay / PhonePe / Cards",
      proFeat1: "✨ सभी HD कार्ड, 3D Tilt वीडियो और GIF पर कोई वॉटरमार्क नहीं",
      proFeat2: "🎬 4K Ultra-HD और Fantasy 3D स्टूडियो एक्सपोर्ट",
      proFeat3: "💎 नए त्योहार और शादी 3D सीन्स तक प्राथमिकता पहुंच",
      proFeat4: "⚡ तुरंत सक्रियण · कोई ऑटो-डेबिट नहीं",
      proPayBtn: "👑 Pro Pass अनलॉक करें · ₹29",
      proCloseBtn: "मुफ़्त जारी रखें",
      proNotConfigured: "स्टोर की जुड़ते ही UPI / Razorpay चेकआउट सक्रिय हो जाएगा — अभी सभी 3D टेम्पलेट और HD डाउनलोड 100% मुफ़्त हैं!",
      proBusy: "सुरक्षित UPI / Razorpay चेकआउट खुल रहा है...",
      proVerifying: "भुगतान सत्यापित हो रहा है...",
      proSuccess: "👑 Wishora Pro अनलॉक हो गया! अब कोई वॉटरमार्क नहीं।",
      proError: "अभी चेकआउट शुरू नहीं हो सका। मुफ़्त डाउनलोड 100% उपलब्ध हैं!",
      viralCtaText: "✨ यह 3D विश पसंद आई? अपनी फोटो से मुफ़्त में बनाएं →"
    },
    te: {
      proBtn: "👑 వాటర్‌మార్క్ తొలగించు · ₹29",
      proActiveBtn: "👑 Wishora Pro యాక్టివ్",
      proModalBadge: "👑 WISHORA PRO PASS",
      proModalTitle: "వాటర్‌మార్క్ తొలగించి 4K Pro అన్‌లాక్ చేయండి",
      proModalPrice: "₹29",
      proModalSub: "/ 30-రోజుల పాస్ · UPI / GPay / PhonePe / Cards",
      proFeat1: "✨ అన్ని HD కార్డ్‌లు, 3D Tilt వీడియోలు & GIFలలో వాటర్‌మార్క్ లేదు",
      proFeat2: "🎬 4K Ultra-HD & Fantasy 3D స్టూడియో ఎక్స్‌పోర్ట్‌లు",
      proFeat3: "💎 కొత్త పండుగ & పెళ్లి 3D సీన్‌లకు ప్రాధాన్యత",
      proFeat4: "⚡ తక్షణ యాక్టివేషన్ · ఆటో-డెబిట్ లేదు",
      proPayBtn: "👑 Pro Pass అన్‌లాక్ చేయండి · ₹29",
      proCloseBtn: "ఉచితంగా కొనసాగండి",
      proNotConfigured: "స్టోర్ కీ కనెక్ట్ అయిన వెంటనే UPI / Razorpay చెక్అవుట్ ప్రారంభమవుతుంది — ప్రస్తుతం అన్ని 3D టెంప్లేట్‌లు & HD డౌన్‌లోడ్‌లు 100% ఉచితం!",
      proBusy: "సురక్షిత UPI / Razorpay చెక్అవుట్ తెరుస్తోంది...",
      proVerifying: "చెల్లింపు ధృవీకరిస్తోంది...",
      proSuccess: "👑 Wishora Pro అన్‌లాక్ అయింది! ఇక వాటర్‌మార్క్ లేదు.",
      proError: "ఇప్పుడు చెక్అవుట్ ప్రారంభించలేకపోయాము. ఉచిత డౌన్‌లోడ్‌లు 100% అందుబాటులో ఉన్నాయి!",
      viralCtaText: "✨ ఈ 3D విష్ నచ్చిందా? మీ ఫోటోతో ఉచితంగా తయారు చేయండి →"
    },
    ml: {
      proBtn: "👑 വാട്ടർമാർക്ക് നീക്കുക · ₹29",
      proActiveBtn: "👑 Wishora Pro സജീവം",
      proModalBadge: "👑 WISHORA PRO PASS",
      proModalTitle: "വാട്ടർമാർക്ക് നീക്കി 4K Pro അൺലോക്ക് ചെയ്യുക",
      proModalPrice: "₹29",
      proModalSub: "/ 30-ദിവസ പാസ് · UPI / GPay / PhonePe / Cards",
      proFeat1: "✨ എല്ലാ HD കാർഡുകളിലും 3D Tilt വീഡിയോകളിലും GIF-ലും വാട്ടർമാർക്കില്ല",
      proFeat2: "🎬 4K Ultra-HD & Fantasy 3D സ്റ്റുഡിയോ എക്സ്പോർട്ടുകൾ",
      proFeat3: "💎 പുതിയ ഉത്സവ & വിവാഹ 3D സീനുകളിലേക്ക് മുൻഗണന",
      proFeat4: "⚡ ഉടൻ ആക്ടിവേഷൻ · ഓട്ടോ-ഡെబిറ്റ് ഇല്ല",
      proPayBtn: "👑 Pro Pass അൺലോക്ക് ചെയ്യുക · ₹29",
      proCloseBtn: "സൗജന്യമായി തുടരുക",
      proNotConfigured: "സ്റ്റോർ കീ കണക്ട് ചെയ്താലുടൻ UPI / Razorpay ചെക്കൗട്ട് സജീവമാകും — ഇപ്പോൾ എല്ലാ 3D ടെംപ്ലേറ്റുകളും HD ഡൗൺലോഡുകളും 100% സൗജന്യമാണ്!",
      proBusy: "സുരക്ഷിത UPI / Razorpay ചെക്കൗട്ട് തുറക്കുന്നു...",
      proVerifying: "പേയ്‌മെന്റ് പരിശോധിക്കുന്നു...",
      proSuccess: "👑 Wishora Pro അൺലോക്ക് ആയി! ഇനി വാട്ടർമാർക്കില്ല.",
      proError: "ഇപ്പോൾ ചെക്കൗട്ട് തുടങ്ങാനായില്ല. സൗജന്യ ഡൗൺലോഡുകൾ 100% ലഭ്യമാണ്!",
      viralCtaText: "✨ ഈ 3D ആശംസ ഇഷ്ടമായോ? നിങ്ങളുടെ ഫോട്ടോ ഉപയോഗിച്ച് സൗജന്യമായി നിർമ്മിക്കൂ →"
    },
    kn: {
      proBtn: "👑 ವಾಟರ್‌ಮಾರ್ಕ್ ತೆಗೆಯಿರಿ · ₹29",
      proActiveBtn: "👑 Wishora Pro ಸಕ್ರಿಯ",
      proModalBadge: "👑 WISHORA PRO PASS",
      proModalTitle: "ವಾಟರ್‌ಮಾರ್ಕ್ ತೆಗೆದು 4K Pro ಅನ್‌ಲಾಕ್ ಮಾಡಿ",
      proModalPrice: "₹29",
      proModalSub: "/ 30-ದಿನದ ಪಾಸ್ · UPI / GPay / PhonePe / Cards",
      proFeat1: "✨ ಎಲ್ಲಾ HD ಕಾರ್ಡ್‌ಗಳು, 3D Tilt ವೀಡಿಯೊಗಳು & GIFಗಳಲ್ಲಿ ವಾಟರ್‌ಮಾರ್ಕ್ ಇಲ್ಲ",
      proFeat2: "🎬 4K Ultra-HD & Fantasy 3D ಸ್ಟುಡಿಯೋ ಎಕ್ಸ್‌ಪೋರ್ಟ್‌ಗಳು",
      proFeat3: "💎 ಹೊಸ ಹಬ್ಬ & ಮದುವೆ 3D ದೃಶ್ಯಗಳಿಗೆ ಆದ್ಯತೆ",
      proFeat4: "⚡ ತಕ್ಷಣದ ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆ · ಆಟೋ-ಡೆಬಿಟ್ ಇಲ್ಲ",
      proPayBtn: "👑 Pro Pass ಅನ್‌ಲಾಕ್ ಮಾಡಿ · ₹29",
      proCloseBtn: "ಉಚಿತವಾಗಿ ಮುಂದುವರಿಸಿ",
      proNotConfigured: "ಸ್ಟೋರ್ ಕೀ ಸಂಪರ್ಕಗೊಂಡ ತಕ್ಷಣ UPI / Razorpay ಚೆಕ್‌ಔಟ್ ಸಕ್ರಿಯವಾಗುತ್ತದೆ — ಈಗ ಎಲ್ಲಾ 3D ಟೆಂಪ್ಲೇಟ್‌ಗಳು ಮತ್ತು HD ಡೌನ್‌ಲೋಡ್‌ಗಳು 100% ಉಚಿತ!",
      proBusy: "ಸುರಕ್ಷಿತ UPI / Razorpay ಚೆಕ್‌ಔಟ್ ತೆರೆಯುತ್ತಿದೆ...",
      proVerifying: "ಪಾವತಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
      proSuccess: "👑 Wishora Pro ಅನ್‌ಲಾಕ್ ಆಗಿದೆ! ಇನ್ನು ವಾಟರ್‌ಮಾರ್ಕ್ ಇಲ್ಲ.",
      proError: "ಈಗ ಚೆಕ್‌ಔಟ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಉಚಿತ ಡೌನ್‌ಲೋಡ್‌ಗಳು 100% ಲಭ್ಯವಿವೆ!",
      viralCtaText: "✨ ಈ 3D ಶುಭಾಶಯ ಇಷ್ಟವಾಯಿತೇ? ನಿಮ್ಮ ಫೋಟೋದೊಂದಿಗೆ ಉಚಿತವಾಗಿ ರಚಿಸಿ →"
    }
  };
  Object.keys(GROWTH_UI).forEach(function (lg) {
    if (!UI[lg]) UI[lg] = {};
    Object.keys(GROWTH_UI[lg]).forEach(function (k) { UI[lg][k] = GROWTH_UI[lg][k]; });
  });
  Object.keys(V2_ENGINES).forEach(function (lg) {
    if (!LABELS_I18N[lg]) LABELS_I18N[lg] = {};
    LABELS_I18N[lg].engines = V2_ENGINES[lg];
  });

  var ALL_LANGS = ["ta", "en", "hi", "te", "ml", "kn"];
  function norm(lang) {
    return ALL_LANGS.indexOf(lang) !== -1 ? lang : "ta";
  }

  function t(lang, key) {
    var l = norm(lang);
    return (UI[l] && UI[l][key]) || UI.ta[key] || key;
  }

  function label(lang, group, id, fallback) {
    var l = norm(lang);
    if (l === "ta") return fallback;
    var map = LABELS_I18N[l] && LABELS_I18N[l][group];
    return (map && Object.prototype.hasOwnProperty.call(map, id)) ? map[id] : fallback;
  }

  function sectionInfo(lang, id, fallback) {
    var l = norm(lang);
    return (SECTIONS_I18N[l] && SECTIONS_I18N[l][id]) || fallback;
  }

  function occasionInfo(lang, occ) {
    var l = norm(lang);
    if (l === "ta") return occ;
    var ov = OCCASIONS_I18N[l] && OCCASIONS_I18N[l][occ.id];
    if (!ov) return occ;
    return {
      id: occ.id,
      label: ov.label,
      title: ov.title,
      subtitle: ov.subtitle,
      message: ov.message,
      motif: occ.motif
    };
  }


  var OCC_DEFAULTS_I18N = {
    ta: {
      naming:       { to: "குழந்தை ஆரவ்", from: "அன்புடன்: பெற்றோர் & குடும்பத்தினர்", when: "ஞாயிறு, காலை 9:00", place: "மதுரை" },
      housewarming: { to: "கார்த்திக் & குடும்பத்தினர்", from: "புதிய இல்லத்திற்கு அன்புடன் வரவேற்கிறோம்", when: "ஞாயிறு, காலை 9:00", place: "மதுரை" },
      bdayparty:    { to: "அனன்யா", from: "அன்புடன்: அப்பா & அம்மா", when: "சனி, மாலை 6:00", place: "மதுரை" },
      bday:         { to: "அனன்யா", from: "அப்பா & அம்மா", when: "", place: "" }
    },
    en: {
      naming:       { to: "Baby Aarav", from: "With love, Aarav's Parents & Family", when: "Sunday, 9:00 AM", place: "Madurai" },
      housewarming: { to: "Karthik & Family", from: "Warmly welcoming you to our new home", when: "Sunday, 9:00 AM", place: "Madurai" },
      bdayparty:    { to: "Ananya", from: "Hosted with love by Mom & Dad", when: "Saturday, 6:00 PM", place: "Madurai" },
      bday:         { to: "Ananya", from: "With love, Mom & Dad", when: "", place: "" }
    },
    hi: {
      naming:       { to: "बेबी आरव", from: "स्नेह सहित: माता-पिता एवं परिवार", when: "रविवार, सुबह 9:00 बजे", place: "मदुरै" },
      housewarming: { to: "कार्तिक एवं परिवार", from: "हमारे नए घर में आपका हार्दिक स्वागत है", when: "रविवार, सुबह 9:00 बजे", place: "मदुरै" },
      bdayparty:    { to: "अनन्या", from: "स्नेह सहित: मम्मी-पापा", when: "शनिवार, शाम 6:00 बजे", place: "मदुरै" },
      bday:         { to: "अनन्या", from: "स्नेह सहित, माता-पिता", when: "", place: "" }
    },
    te: {
      naming:       { to: "బేబీ ఆరవ్", from: "ప్రేమతో: తల్లిదండ్రులు & కుటుంబం", when: "ఆదివారం, ఉదయం 9:00", place: "మదురై" },
      housewarming: { to: "కార్తీక్ & కుటుంబం", from: "మా కొత్త ఇంటికి సాదర స్వాగతం", when: "ఆదివారం, ఉదయం 9:00", place: "మదురై" },
      bdayparty:    { to: "అనన్య", from: "ప్రేమతో: అమ్మ & నాన్న", when: "శనివారం, సాయంత్రం 6:00", place: "మదురై" },
      bday:         { to: "అనన్య", from: "ప్రేమతో, అమ్మ & నాన్న", when: "", place: "" }
    },
    ml: {
      naming:       { to: "ബേബി ആരവ്", from: "സ്നേഹപൂർവ്വം: മാതാപിതാക്കൾ & കുടുംബം", when: "ഞായർ, രാവിലെ 9:00", place: "മധുരൈ" },
      housewarming: { to: "കാർത്തിക് & കുടുംബം", from: "ഞങ്ങളുടെ പുതിയ വീട്ടിലേക്ക് സ്നേഹപൂർവ്വം സ്വാഗതം", when: "ഞായർ, രാവിലെ 9:00", place: "മധുരൈ" },
      bdayparty:    { to: "അനന്യ", from: "സ്നേഹത്തോടെ: അമ്മയും അച്ഛനും", when: "ശനി, വൈകിട്ട് 6:00", place: "മധുരൈ" },
      bday:         { to: "അനന്യ", from: "സ്നേഹത്തോടെ, അമ്മയും അച്ഛനും", when: "", place: "" }
    },
    kn: {
      naming:       { to: "ಬೇಬಿ ಆರವ್", from: "ಪ್ರೀತಿಯಿಂದ: ಪೋಷಕರು & ಕುಟುಂಬ", when: "ಭಾನುವಾರ, ಬೆಳಿಗ್ಗೆ 9:00", place: "ಮಧುರೈ" },
      housewarming: { to: "ಕಾರ್ತಿಕ್ & ಕುಟುಂಬ", from: "ನಮ್ಮ ಹೊಸ ಮನೆಗೆ ಹೃತ್ಪೂರ್ವಕ ಸ್ವಾಗತ", when: "ಭಾನುವಾರ, ಬೆಳಿಗ್ಗೆ 9:00", place: "ಮಧುರೈ" },
      bdayparty:    { to: "ಅನನ್ಯ", from: "ಪ್ರೀತಿಯಿಂದ: ಅಮ್ಮ & ಅಪ್ಪ", when: "ಶನಿವಾರ, ಸಂಜೆ 6:00", place: "ಮಧುರೈ" },
      bday:         { to: "ಅನನ್ಯ", from: "ಪ್ರೀತಿಯಿಂದ, ಅಮ್ಮ & ಅಪ್ಪ", when: "", place: "" }
    }
  };

  function defaultsFor(lang, section, occId) {
    var l = norm(lang);
    if (occId && OCC_DEFAULTS_I18N[l] && OCC_DEFAULTS_I18N[l][occId]) return OCC_DEFAULTS_I18N[l][occId];
    if (occId && OCC_DEFAULTS_I18N.en && OCC_DEFAULTS_I18N.en[occId]) return OCC_DEFAULTS_I18N.en[occId];
    return (DEFAULTS_I18N[l] && DEFAULTS_I18N[l][section]) || DEFAULTS_I18N.ta[section];
  }

  function applyDom(lang) {
    var l = norm(lang);
    document.documentElement.lang = l;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute("data-i18n");
      var v = t(l, k);
      if (v) nodes[i].textContent = v;
    }
    var phNodes = document.querySelectorAll("[data-i18n-ph]");
    for (var j = 0; j < phNodes.length; j++) {
      var pk = phNodes[j].getAttribute("data-i18n-ph");
      var pv = t(l, pk);
      if (pv) phNodes[j].setAttribute("placeholder", pv);
    }
    var langBtns = document.querySelectorAll("[data-lang-btn]");
    for (var b = 0; b < langBtns.length; b++) {
      langBtns[b].setAttribute("aria-pressed", langBtns[b].getAttribute("data-lang-btn") === l ? "true" : "false");
    }
  }


  /* ===== Wishora menu + short-copy labels (6 languages) ===== */
  var MENU_UI = {
    ta: {
      menuBtn: "மெனு",
      menuClose: "மூடு",
      menuHome: "முகப்பு",
      menuStudio: "ஸ்டுடியோ",
      menuGallery: "கேலரி",
      menuFestivals: "பண்டிகைகள்",
      menuInvites: "அழைப்பிதழ்",
      menuWishes: "வாழ்த்துகள்",
      menuLang: "மொழி",
      menuFaq: "கேள்விகள்",
      occPongal: "பொங்கல்",
      occNewyear: "புத்தாண்டு",
      occDiwali: "தீபாவளி",
      occTamilNewyear: "தமிழ்ப் புத்தாண்டு",
      occChristmas: "கிறிஸ்துமஸ்",
      occEid: "ரம்ஜான்",
      occOnam: "ஓணம்",
      occHoli: "ஹோலி",
      occRepublic: "குடியரசு தினம்",
      occWedding: "திருமண அழைப்பிதழ்",
      occHousewarming: "வீடு புகுவிழா",
      occEngagement: "நிச்சயதார்த்தம்",
      occBdayparty: "பிறந்தநாள் விழா",
      occNaming: "பெயர் சூட்டு விழா",
      occBday: "பிறந்தநாள்",
      occAnniv: "திருமண நாள்",
      navPlans: "கட்டணம் / இலவசம்",
      plansPremium: "கட்டண முன்னோட்டம் (பணம் இல்லை)",
      planFree: "இலவசம்",
      planPro: "கட்டணம்",
      plansNote: "விலை உதாரணம் மட்டும். பணம் வசூலிக்கப்படாது.",
      faqQ1: "ஆப் நிறுவ வேண்டுமா?",
      faqA1: "இல்லை. உலாவியில் நேரடியாகப் பயன்படுத்தலாம்.",
      faqQ2: "வீடியோ + இசை?",
      faqA2: "ஆம். 3D வீடியோ இசையுடன் பதிவிறக்கலாம்.",
      faqQ3: "HD & 4K?",
      faqA3: "ஆம். இரண்டும் உள்ளது.",
      faqQ4: "புகைப்படம் பதிவேறுமா?",
      faqA4: "இல்லை. உங்கள் உலாவியிலேயே செயலாக்கப்படும்.",
      stepPrev: "← முன்",
      stepNext: "அடுத்து →",
      heroTitle: "3D வாழ்த்துகள் & அழைப்பிதழ்கள்",
      studioTitle: "3D ஸ்டுடியோ",
      lblStep1: "நிகழ்வு",
      lblOccasion: "வகை",
      lblStep2: "பாணி",
      lblStep3: "டெம்ப்ளேட்",
      lblStep4: "புகைப்படம்",
      btnUploadPhoto: "புகைப்படம் சேர்",
      bgBoxTitle: "🪄 பின்னணி நீக்கம்",
      bgHaloLbl: "தங்க ஒளி வளையம்",
      bgIdle: "",
      lblStep5: "பெயர் & செய்தி",
      aiWriterTitle: "✨ AI எழுத்தாளர்",
      aiDesignTitle: "🎨 AI வடிவமைப்பு",
      aiWriterIdle: " ",
      aiDesignIdle: " ",
      btnResetMsg: "மீட்டமை",
      editorTitle: "✍ உரை திருத்தி",
      editorReset: "மீட்டமை",
      lblStep6: "மொழி",
      lblStep7: "இசை & எபெக்ட்",
      lblTracks: "இசை",
      lblReveals: "திறப்பு அனிமேஷன்",
      lblLetterFx: "எழுத்து எபெக்ட்",
      lblCameraFx: "காட்சி அசைவு",
      dlRatio: "1. அளவு",
      dlQuality: "2. தரம் HD / 4K",
      dlFormat: "3. வீடியோ வகை",
      dlImage: "4. படம்",
      dlVideo: "5. வீடியோ",
      cinemaPersonalize: "✨ தனிப்பயனாக்கு →",
      footerNote: "Wishora · JMR Apps"
    },
    en: {
      menuBtn: "Menu",
      menuClose: "Close",
      menuHome: "Home",
      menuStudio: "Studio",
      menuGallery: "Gallery",
      menuFestivals: "Festivals",
      menuInvites: "Invitations",
      menuWishes: "Wishes",
      menuLang: "Language",
      menuFaq: "Questions",
      occPongal: "Pongal",
      occNewyear: "New Year",
      occDiwali: "Diwali",
      occTamilNewyear: "Tamil New Year",
      occChristmas: "Christmas",
      occEid: "Eid",
      occOnam: "Onam",
      occHoli: "Holi",
      occRepublic: "Republic Day",
      occWedding: "Wedding Invitation",
      occHousewarming: "Housewarming",
      occEngagement: "Engagement",
      occBdayparty: "Birthday Party",
      occNaming: "Naming Ceremony",
      occBday: "Birthday",
      occAnniv: "Anniversary",
      navPlans: "Plans: Free / Pro",
      plansPremium: "Premium preview (no payment)",
      planFree: "Free",
      planPro: "Pro",
      plansNote: "Example price only. No payment is taken.",
      faqQ1: "Need to install an app?",
      faqA1: "No. Use it directly in your browser.",
      faqQ2: "Video + music?",
      faqA2: "Yes. Download the 3D video with music.",
      faqQ3: "HD & 4K?",
      faqA3: "Yes. Both are available.",
      faqQ4: "Is my photo uploaded?",
      faqA4: "No. It is processed only in your browser.",
      stepPrev: "← Back",
      stepNext: "Next →",
      heroTitle: "3D Greetings & Invitations",
      studioTitle: "3D Studio",
      lblStep1: "Event",
      lblOccasion: "Occasion",
      lblStep2: "Style",
      lblStep3: "Template",
      lblStep4: "Photo",
      btnUploadPhoto: "Add Photo",
      bgBoxTitle: "🪄 Background Remover",
      bgHaloLbl: "Golden glow",
      bgIdle: " ",
      lblStep5: "Name & Message",
      aiWriterTitle: "✨ AI Writer",
      aiDesignTitle: "🎨 AI Design",
      aiWriterIdle: " ",
      aiDesignIdle: " ",
      btnResetMsg: "Reset",
      editorTitle: "✍ Text Editor",
      editorReset: "Reset",
      lblStep6: "Language",
      lblStep7: "Music & Effects",
      lblTracks: "Music",
      lblReveals: "Reveal Animation",
      lblLetterFx: "Letter Effects",
      lblCameraFx: "Camera Motion",
      dlRatio: "1. Size",
      dlQuality: "2. Quality HD / 4K",
      dlFormat: "3. Video Format",
      dlImage: "4. Image",
      dlVideo: "5. Video",
      cinemaPersonalize: "✨ Personalize →",
      footerNote: "Wishora · JMR Apps"
    },
    hi: {
      menuBtn: "मेनू",
      menuClose: "बंद करें",
      menuHome: "होम",
      menuStudio: "स्टूडियो",
      menuGallery: "गैलरी",
      menuFestivals: "त्योहार",
      menuInvites: "निमंत्रण",
      menuWishes: "शुभकामनाएँ",
      menuLang: "भाषा",
      menuFaq: "सवाल",
      occPongal: "पोंगल",
      occNewyear: "नव वर्ष",
      occDiwali: "दिवाली",
      occTamilNewyear: "तमिल नव वर्ष",
      occChristmas: "क्रिसमस",
      occEid: "ईद",
      occOnam: "ओणम",
      occHoli: "होली",
      occRepublic: "गणतंत्र दिवस",
      occWedding: "विवाह निमंत्रण",
      occHousewarming: "गृह प्रवेश",
      occEngagement: "सगाई",
      occBdayparty: "जन्मदिन समारोह",
      occNaming: "नामकरण",
      occBday: "जन्मदिन",
      occAnniv: "सालगिरह",
      navPlans: "फ़्री / प्रो",
      plansPremium: "प्रीमियम प्रीव्यू (कोई भुगतान नहीं)",
      planFree: "फ़्री",
      planPro: "प्रो",
      plansNote: "कीमत केवल उदाहरण है। कोई भुगतान नहीं लिया जाता।",
      faqQ1: "ऐप इंस्टॉल करना होगा?",
      faqA1: "नहीं। ब्राउज़र में सीधे उपयोग करें।",
      faqQ2: "वीडियो + संगीत?",
      faqA2: "हाँ। संगीत के साथ 3D वीडियो डाउनलोड करें।",
      faqQ3: "HD और 4K?",
      faqA3: "हाँ। दोनों उपलब्ध हैं।",
      faqQ4: "क्या फोटो अपलोड होती है?",
      faqA4: "नहीं। यह केवल आपके ब्राउज़र में प्रोसेस होती है।",
      stepPrev: "← पीछे",
      stepNext: "आगे →",
      heroTitle: "3D शुभकामनाएँ और निमंत्रण",
      studioTitle: "3D स्टूडियो",
      lblStep1: "अवसर",
      lblOccasion: "प्रकार",
      lblStep2: "शैली",
      lblStep3: "टेम्पलेट",
      lblStep4: "फोटो",
      btnUploadPhoto: "फोटो जोड़ें",
      bgBoxTitle: "🪄 बैकग्राउंड हटाएँ",
      bgHaloLbl: "सुनहरी चमक",
      bgIdle: " ",
      lblStep5: "नाम और संदेश",
      aiWriterTitle: "✨ AI लेखक",
      aiDesignTitle: "🎨 AI डिज़ाइन",
      aiWriterIdle: " ",
      aiDesignIdle: " ",
      btnResetMsg: "रीसेट",
      editorTitle: "✍ टेक्स्ट एडिटर",
      editorReset: "रीसेट",
      lblStep6: "भाषा",
      lblStep7: "संगीत और इफ़ेक्ट",
      lblTracks: "संगीत",
      lblReveals: "रिवील एनिमेशन",
      lblLetterFx: "अक्षर इफ़ेक्ट",
      lblCameraFx: "कैमरा मोशन",
      dlRatio: "1. आकार",
      dlQuality: "2. गुणवत्ता HD / 4K",
      dlFormat: "3. वीडियो फ़ॉर्मेट",
      dlImage: "4. इमेज",
      dlVideo: "5. वीडियो",
      cinemaPersonalize: "✨ पर्सनलाइज़ करें →",
      footerNote: "Wishora · JMR Apps"
    },
    te: {
      menuBtn: "మెనూ",
      menuClose: "మూసివేయి",
      menuHome: "హోమ్",
      menuStudio: "స్టూడియో",
      menuGallery: "గ్యాలరీ",
      menuFestivals: "పండుగలు",
      menuInvites: "ఆహ్వానాలు",
      menuWishes: "శుభాకాంక్షలు",
      menuLang: "భాష",
      menuFaq: "ప్రశ్నలు",
      occPongal: "పొంగల్",
      occNewyear: "నూతన సంవత్సరం",
      occDiwali: "దీపావళి",
      occTamilNewyear: "తమిళ నూతన సంవత్సరం",
      occChristmas: "క్రిస్మస్",
      occEid: "రంజాన్",
      occOnam: "ఓణం",
      occHoli: "హోలీ",
      occRepublic: "గణతంత్ర దినోత్సవం",
      occWedding: "వివాహ ఆహ్వానం",
      occHousewarming: "గృహప్రవేశం",
      occEngagement: "నిశ్చితార్థం",
      occBdayparty: "పుట్టినరోజు వేడుక",
      occNaming: "నామకరణం",
      occBday: "పుట్టినరోజు",
      occAnniv: "వివాహ వార్షికోత్సవం",
      navPlans: "ఉచితం / ప్రో",
      plansPremium: "ప్రీమియం ప్రివ్యూ (చెల్లింపు లేదు)",
      planFree: "ఉచితం",
      planPro: "ప్రో",
      plansNote: "ధర ఉదాహరణ మాత్రమే. చెల్లింపు తీసుకోబడదు.",
      faqQ1: "యాప్ ఇన్‌స్టాల్ చేయాలా?",
      faqA1: "లేదు. బ్రౌజర్‌లో నేరుగా వాడవచ్చు.",
      faqQ2: "వీడియో + సంగీతం?",
      faqA2: "అవును. సంగీతంతో 3D వీడియో డౌన్‌లోడ్ చేయవచ్చు.",
      faqQ3: "HD & 4K?",
      faqA3: "అవును. రెండూ ఉన్నాయి.",
      faqQ4: "ఫోటో అప్‌లోడ్ అవుతుందా?",
      faqA4: "లేదు. మీ బ్రౌజర్‌లోనే ప్రాసెస్ అవుతుంది.",
      stepPrev: "← వెనుకకు",
      stepNext: "తదుపరి →",
      heroTitle: "3D శుభాకాంక్షలు & ఆహ్వానాలు",
      studioTitle: "3D స్టూడియో",
      lblStep1: "వేడుక",
      lblOccasion: "రకం",
      lblStep2: "శైలి",
      lblStep3: "టెంప్లేట్",
      lblStep4: "ఫోటో",
      btnUploadPhoto: "ఫోటో జోడించు",
      bgBoxTitle: "🪄 నేపథ్యం తొలగింపు",
      bgHaloLbl: "బంగారు వెలుగు",
      bgIdle: " ",
      lblStep5: "పేరు & సందేశం",
      aiWriterTitle: "✨ AI రచయిత",
      aiDesignTitle: "🎨 AI డిజైన్",
      aiWriterIdle: " ",
      aiDesignIdle: " ",
      btnResetMsg: "రీసెట్",
      editorTitle: "✍ టెక్స్ట్ ఎడిటర్",
      editorReset: "రీసెట్",
      lblStep6: "భాష",
      lblStep7: "సంగీతం & ఎఫెక్ట్‌లు",
      lblTracks: "సంగీతం",
      lblReveals: "రివీల్ యానిమేషన్",
      lblLetterFx: "అక్షర ఎఫెక్ట్‌లు",
      lblCameraFx: "కెమెరా కదలిక",
      dlRatio: "1. పరిమాణం",
      dlQuality: "2. నాణ్యత HD / 4K",
      dlFormat: "3. వీడియో ఫార్మాట్",
      dlImage: "4. చిత్రం",
      dlVideo: "5. వీడియో",
      cinemaPersonalize: "✨ వ్యక్తిగతీకరించు →",
      footerNote: "Wishora · JMR Apps"
    },
    ml: {
      menuBtn: "മെനു",
      menuClose: "അടയ്ക്കുക",
      menuHome: "ഹോം",
      menuStudio: "സ്റ്റുഡിയോ",
      menuGallery: "ഗാലറി",
      menuFestivals: "ഉത്സവങ്ങൾ",
      menuInvites: "ക്ഷണക്കത്തുകൾ",
      menuWishes: "ആശംസകൾ",
      menuLang: "ഭാഷ",
      menuFaq: "ചോദ്യങ്ങൾ",
      occPongal: "പൊങ്കൽ",
      occNewyear: "പുതുവത്സരം",
      occDiwali: "ദീപാവലി",
      occTamilNewyear: "തമിഴ് പുതുവത്സരം",
      occChristmas: "ക്രിസ്മസ്",
      occEid: "ഈദ്",
      occOnam: "ഓണം",
      occHoli: "ഹോളി",
      occRepublic: "റിപ്പബ്ലിക് ദിനം",
      occWedding: "വിവാഹ ക്ഷണക്കത്ത്",
      occHousewarming: "ഗൃഹപ്രവേശം",
      occEngagement: "വിവാഹ നിശ്ചയം",
      occBdayparty: "പിറന്നാൾ ആഘോഷം",
      occNaming: "പേരിടൽ ചടങ്ങ്",
      occBday: "പിറന്നാൾ",
      occAnniv: "വിവാഹ വാർഷികം",
      navPlans: "സൗജന്യം / പ്രോ",
      plansPremium: "പ്രീമിയം പ്രിവ്യൂ (പണമില്ല)",
      planFree: "സൗജന്യം",
      planPro: "പ്രോ",
      plansNote: "വില ഉദാഹരണം മാത്രം. പണം ഈടാക്കില്ല.",
      faqQ1: "ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യണോ?",
      faqA1: "ഇല്ല. ബ്രൗസറിൽ നേരിട്ട് ഉപയോഗിക്കാം.",
      faqQ2: "വീഡിയോ + സംഗീതം?",
      faqA2: "അതെ. സംഗീതത്തോടെ 3D വീഡിയോ ഡൗൺലോഡ് ചെയ്യാം.",
      faqQ3: "HD & 4K?",
      faqA3: "അതെ. രണ്ടും ലഭ്യമാണ്.",
      faqQ4: "ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുമോ?",
      faqA4: "ഇല്ല. നിങ്ങളുടെ ബ്രൗസറിൽ മാത്രം പ്രോസസ്സ് ചെയ്യും.",
      stepPrev: "← പിന്നോട്ട്",
      stepNext: "അടുത്തത് →",
      heroTitle: "3D ആശംസകളും ക്ഷണക്കത്തുകളും",
      studioTitle: "3D സ്റ്റുഡിയോ",
      lblStep1: "ആഘോഷം",
      lblOccasion: "ഇനം",
      lblStep2: "ശൈലി",
      lblStep3: "ടെംപ്ലേറ്റ്",
      lblStep4: "ഫോട്ടോ",
      btnUploadPhoto: "ഫോട്ടോ ചേർക്കുക",
      bgBoxTitle: "🪄 പശ്ചാത്തലം നീക്കം",
      bgHaloLbl: "സ്വർണ്ണ പ്രഭ",
      bgIdle: " ",
      lblStep5: "പേരും സന്ദേശവും",
      aiWriterTitle: "✨ AI എഴുത്തുകാരൻ",
      aiDesignTitle: "🎨 AI ഡിസൈൻ",
      aiWriterIdle: " ",
      aiDesignIdle: " ",
      btnResetMsg: "റീസെറ്റ്",
      editorTitle: "✍ ടെക്സ്റ്റ് എഡിറ്റർ",
      editorReset: "റീസെറ്റ്",
      lblStep6: "ഭാഷ",
      lblStep7: "സംഗീതവും ഇഫക്റ്റുകളും",
      lblTracks: "സംഗീതം",
      lblReveals: "റിവീൽ ആനിമേഷൻ",
      lblLetterFx: "അക്ഷര ഇഫക്റ്റുകൾ",
      lblCameraFx: "ക്യാമറ ചലനം",
      dlRatio: "1. വലുപ്പം",
      dlQuality: "2. ഗുണനിലവാരം HD / 4K",
      dlFormat: "3. വീഡിയോ ഫോർമാറ്റ്",
      dlImage: "4. ചിത്രം",
      dlVideo: "5. വീഡിയോ",
      cinemaPersonalize: "✨ വ്യക്തിഗതമാക്കൂ →",
      footerNote: "Wishora · JMR Apps"
    },
    kn: {
      menuBtn: "ಮೆನು",
      menuClose: "ಮುಚ್ಚಿ",
      menuHome: "ಮುಖಪುಟ",
      menuStudio: "ಸ್ಟುಡಿಯೋ",
      menuGallery: "ಗ್ಯಾಲರಿ",
      menuFestivals: "ಹಬ್ಬಗಳು",
      menuInvites: "ಆಮಂತ್ರಣಗಳು",
      menuWishes: "ಶುಭಾಶಯಗಳು",
      menuLang: "ಭಾಷೆ",
      menuFaq: "ಪ್ರಶ್ನೆಗಳು",
      occPongal: "ಪೊಂಗಲ್",
      occNewyear: "ಹೊಸ ವರ್ಷ",
      occDiwali: "ದೀಪಾವಳಿ",
      occTamilNewyear: "ತಮಿಳು ಹೊಸ ವರ್ಷ",
      occChristmas: "ಕ್ರಿಸ್ಮಸ್",
      occEid: "ಈದ್",
      occOnam: "ಓಣಂ",
      occHoli: "ಹೋಳಿ",
      occRepublic: "ಗಣರಾಜ್ಯೋತ್ಸವ",
      occWedding: "ವಿವಾಹ ಆಮಂತ್ರಣ",
      occHousewarming: "ಗೃಹಪ್ರವೇಶ",
      occEngagement: "ನಿಶ್ಚಿತಾರ್ಥ",
      occBdayparty: "ಹುಟ್ಟುಹಬ್ಬದ ಸಮಾರಂಭ",
      occNaming: "ನಾಮಕರಣ",
      occBday: "ಹುಟ್ಟುಹಬ್ಬ",
      occAnniv: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವ",
      navPlans: "ಉಚಿತ / ಪ್ರೋ",
      plansPremium: "ಪ್ರೀಮಿಯಂ ಪ್ರಿವ್ಯೂ (ಪಾವತಿ ಇಲ್ಲ)",
      planFree: "ಉಚಿತ",
      planPro: "ಪ್ರೋ",
      plansNote: "ಬೆಲೆ ಉದಾಹರಣೆ ಮಾತ್ರ. ಪಾವತಿ ಪಡೆಯಲಾಗುವುದಿಲ್ಲ.",
      faqQ1: "ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಕೇ?",
      faqA1: "ಇಲ್ಲ. ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ಬಳಸಬಹುದು.",
      faqQ2: "ವೀಡಿಯೊ + ಸಂಗೀತ?",
      faqA2: "ಹೌದು. ಸಂಗೀತದೊಂದಿಗೆ 3D ವೀಡಿಯೊ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.",
      faqQ3: "HD & 4K?",
      faqA3: "ಹೌದು. ಎರಡೂ ಲಭ್ಯವಿದೆ.",
      faqQ4: "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತದೆಯೇ?",
      faqA4: "ಇಲ್ಲ. ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಪ್ರಕ್ರಿಯೆಯಾಗುತ್ತದೆ.",
      stepPrev: "← ಹಿಂದೆ",
      stepNext: "ಮುಂದೆ →",
      heroTitle: "3D ಶುಭಾಶಯಗಳು ಮತ್ತು ಆಮಂತ್ರಣಗಳು",
      studioTitle: "3D ಸ್ಟುಡಿಯೋ",
      lblStep1: "ಸಂದರ್ಭ",
      lblOccasion: "ವಿಧ",
      lblStep2: "ಶೈಲಿ",
      lblStep3: "ಟೆಂಪ್ಲೇಟ್",
      lblStep4: "ಫೋಟೋ",
      btnUploadPhoto: "ಫೋಟೋ ಸೇರಿಸಿ",
      bgBoxTitle: "🪄 ಹಿನ್ನೆಲೆ ತೆಗೆಯಿರಿ",
      bgHaloLbl: "ಚಿನ್ನದ ಹೊಳಪು",
      bgIdle: " ",
      lblStep5: "ಹೆಸರು ಮತ್ತು ಸಂದೇಶ",
      aiWriterTitle: "✨ AI ಲೇಖಕ",
      aiDesignTitle: "🎨 AI ವಿನ್ಯಾಸ",
      aiWriterIdle: " ",
      aiDesignIdle: " ",
      btnResetMsg: "ಮರುಹೊಂದಿಸಿ",
      editorTitle: "✍ ಪಠ್ಯ ಸಂಪಾದಕ",
      editorReset: "ಮರುಹೊಂದಿಸಿ",
      lblStep6: "ಭಾಷೆ",
      lblStep7: "ಸಂಗೀತ ಮತ್ತು ಪರಿಣಾಮಗಳು",
      lblTracks: "ಸಂಗೀತ",
      lblReveals: "ರಿವೀಲ್ ಅನಿಮೇಷನ್",
      lblLetterFx: "ಅಕ್ಷರ ಪರಿಣಾಮಗಳು",
      lblCameraFx: "ಕ್ಯಾಮೆರಾ ಚಲನೆ",
      dlRatio: "1. ಗಾತ್ರ",
      dlQuality: "2. ಗುಣಮಟ್ಟ HD / 4K",
      dlFormat: "3. ವೀಡಿಯೊ ಫಾರ್ಮ್ಯಾಟ್",
      dlImage: "4. ಚಿತ್ರ",
      dlVideo: "5. ವೀಡಿಯೊ",
      cinemaPersonalize: "✨ ವೈಯಕ್ತೀಕರಿಸಿ →",
      footerNote: "Wishora · JMR Apps"
    }
  };
  /* ===== WhatsApp share labels (6 languages) ===== */
  var SHARE_UI = {
    ta: { waShare: "WhatsApp-இல் பகிர்", waLink: "🔗 Wishora இணைப்பைப் பகிர்" },
    en: { waShare: "Share on WhatsApp", waLink: "🔗 Share Wishora link" },
    hi: { waShare: "WhatsApp पर भेजें", waLink: "🔗 Wishora लिंक भेजें" },
    te: { waShare: "WhatsAppలో పంచుకోండి", waLink: "🔗 Wishora లింక్ పంచుకోండి" },
    ml: { waShare: "WhatsApp-ൽ പങ്കിടുക", waLink: "🔗 Wishora ലിങ്ക് പങ്കിടുക" },
    kn: { waShare: "WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ", waLink: "🔗 Wishora ಲಿಂಕ್ ಹಂಚಿಕೊಳ್ಳಿ" }
  };
  Object.keys(SHARE_UI).forEach(function (lg) {
    if (!UI[lg]) UI[lg] = {};
    Object.keys(SHARE_UI[lg]).forEach(function (k) { UI[lg][k] = SHARE_UI[lg][k]; });
  });

  /* ===== GIF export + video duration labels (6 languages) ===== */
  var EXPORT_UI = {
    ta: { dlDuration: "வீடியோ நீளம்", dlGif: "GIF (ஒலியில்லா அனிமேஷன்)", gifBtn: "🎞 GIF அனிமேஷன்", sec: "வினாடி",
          gifBusy: "GIF தயாராகிறது…", gifReady: "GIF தயார்", gifAgain: "⬇ GIF மீண்டும் பதிவிறக்கு", gifFail: "GIF உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
          vidBusy: "3D வீடியோ & இசை பதிவாகிறது…", vidReady: "3D வீடியோ + இசை தயார்", exporting: "ஏற்றுமதி நடக்கிறது…" },
    en: { dlDuration: "Video length", dlGif: "GIF (animation, no sound)", gifBtn: "🎞 Animated GIF", sec: "sec",
          gifBusy: "Making GIF…", gifReady: "GIF ready", gifAgain: "⬇ Download GIF again", gifFail: "Could not make the GIF. Please try again.",
          vidBusy: "Recording 3D video & music…", vidReady: "3D video + music ready", exporting: "Export in progress…" },
    hi: { dlDuration: "वीडियो अवधि", dlGif: "GIF (एनिमेशन, बिना आवाज़)", gifBtn: "🎞 GIF एनिमेशन", sec: "सेकंड",
          gifBusy: "GIF बन रहा है…", gifReady: "GIF तैयार", gifAgain: "⬇ GIF फिर से डाउनलोड करें", gifFail: "GIF नहीं बन सका। फिर से कोशिश करें।",
          vidBusy: "3D वीडियो और संगीत रिकॉर्ड हो रहा है…", vidReady: "3D वीडियो + संगीत तैयार", exporting: "एक्सपोर्ट चल रहा है…" },
    te: { dlDuration: "వీడియో నిడివి", dlGif: "GIF (యానిమేషన్, శబ్దం లేదు)", gifBtn: "🎞 GIF యానిమేషన్", sec: "సెకన్లు",
          gifBusy: "GIF తయారవుతోంది…", gifReady: "GIF సిద్ధం", gifAgain: "⬇ GIF మళ్లీ డౌన్‌లోడ్ చేయండి", gifFail: "GIF తయారు చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.",
          vidBusy: "3D వీడియో & సంగీతం రికార్డ్ అవుతోంది…", vidReady: "3D వీడియో + సంగీతం సిద్ధం", exporting: "ఎగుమతి జరుగుతోంది…" },
    ml: { dlDuration: "വീഡിയോ ദൈർഘ്യം", dlGif: "GIF (ആനിമേഷൻ, ശബ്ദമില്ല)", gifBtn: "🎞 GIF ആനിമേഷൻ", sec: "സെക്കൻഡ്",
          gifBusy: "GIF തയ്യാറാക്കുന്നു…", gifReady: "GIF തയ്യാർ", gifAgain: "⬇ GIF വീണ്ടും ഡൗൺലോഡ് ചെയ്യുക", gifFail: "GIF ഉണ്ടാക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
          vidBusy: "3D വീഡിയോയും സംഗീതവും റെക്കോർഡ് ചെയ്യുന്നു…", vidReady: "3D വീഡിയോ + സംഗീതം തയ്യാർ", exporting: "എക്സ്പോർട്ട് നടക്കുന്നു…" },
    kn: { dlDuration: "ವೀಡಿಯೊ ಅವಧಿ", dlGif: "GIF (ಅನಿಮೇಷನ್, ಧ್ವನಿ ಇಲ್ಲ)", gifBtn: "🎞 GIF ಅನಿಮೇಷನ್", sec: "ಸೆಕೆಂಡ್",
          gifBusy: "GIF ಸಿದ್ಧವಾಗುತ್ತಿದೆ…", gifReady: "GIF ಸಿದ್ಧ", gifAgain: "⬇ GIF ಮತ್ತೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ", gifFail: "GIF ಮಾಡಲು ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
          vidBusy: "3D ವೀಡಿಯೊ ಮತ್ತು ಸಂಗೀತ ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ…", vidReady: "3D ವೀಡಿಯೊ + ಸಂಗೀತ ಸಿದ್ಧ", exporting: "ರಫ್ತು ನಡೆಯುತ್ತಿದೆ…" }
  };
  Object.keys(EXPORT_UI).forEach(function (lg) {
    if (!UI[lg]) UI[lg] = {};
    Object.keys(EXPORT_UI[lg]).forEach(function (k) { UI[lg][k] = EXPORT_UI[lg][k]; });
  });

  Object.keys(MENU_UI).forEach(function (lg) {
    if (!UI[lg]) UI[lg] = {};
    Object.keys(MENU_UI[lg]).forEach(function (k) { UI[lg][k] = MENU_UI[lg][k]; });
  });


  /* ===== Default English + header language menu (24 Dec 2026) ===== */
  var EXTRA_UI = {
    en: {
      planFreeDesc: "₹0 · 3 templates · watermark",
      planProDesc: "₹49 · all templates · no watermark",
      cropZoom: "Zoom",
      miniPreviewLabel: "Live<br>preview",
      cardStylesTitle: "Card styles",
      cardStyleLbl: "Card style (Card Design)",
      csDream: "🌌 Dream World",
      csCrystal: "💎 Asian Crystal (Full Screen)",
      csNeon: "⚡ Neon Effect Animation",
      csCinematic: "🎬 Cinematic Scene Card",
      csFoil: "✨ Gold Foil Card",
      csV2: "🌟 Wishora 2.0 Cinema",
      csLuxury: "👑 3D Luxury Card",
      csClassic: "📜 Classic Simple Card",
      pngBusy: "Preparing image ({d})...",
      pngAgain: "Download PNG again",
      pngReady: "Image ready",
      pngFail: "Could not create the image. Please try again.",
      vidNoSupport: "This browser cannot record video. You can download the PNG image instead.",
      vidAgain: "Download {f} video again",
      vidReadyHint: "Watch it in the video below, or tap the download link again.",
      vidFail: "Could not create the video. Please try again in HD.",
      dlAutoMp4: "Auto (MP4)",
      dlAutoWebm: "Auto (WebM)",
      dlMp4Ok: "MP4 · plays easily on mobile",
      dlMp4No: "MP4 (not available in this browser)",
      dlPngBtn: "🖼 Image PNG",
      dlVidBtn: "🎬 Video + music",
      dlNoMusic: "no music",
      dlOwnMusic: "with original music",
      dlSummary: "Selected: {q} · {d} · {m}",
      previewCaption: "Live 3D preview · {t} · {d} · {w}",
      wmYes: "watermark on",
      wmNo: "no watermark",
      planPaidClean: "Premium 3D template, no watermark",
      planPaidSample: "Premium 3D template preview, with watermark",
      planFreeStatus: "Free 3D template, with watermark",
      customColor: "Choose a custom colour",
      photoNotImage: "Please choose an image file.",
      photoOpenErr: "Could not open the photo. You can choose a sample photo instead.",
      withLove: "With love, ",
      langMenu: "Language",
      h1Pongal: "3D Pongal Wishes",
      h1Diwali: "3D Diwali Wishes",
      h1Birthday: "3D Birthday Wishes",
      h1Newyear: "3D New Year Wishes",
      h1Wedding: "3D Wedding Invitation",
      h1Anniv: "3D Wedding Anniversary Wishes",
      h1House: "3D Housewarming Invitation",
      h1NotFound: "Page not found",
      backStudio: "Back to Wishora 3D Studio",
      titleIndex: "Wishora – 3D Greetings & Invitation Videos | JMR Apps",
      titlePongal: "Pongal Wishes 3D Video & Card | Wishora",
      titleDiwali: "Diwali Wishes 3D Video & Card | Wishora",
      titleBirthday: "Birthday Wishes 3D Video & Card | Wishora",
      titleNewyear: "New Year Wishes 3D Video & Card | Wishora",
      titleWedding: "3D Wedding Invitation Video & Card with Music | Wishora",
      titleAnniv: "Wedding Anniversary Wishes 3D Video & Card | Wishora",
      titleHouse: "Housewarming Invitation 3D Video & Card | Wishora",
      titleNotFound: "Page not found | Wishora",
      engDescLuxury: "Gold, diamonds, 3D spinning shapes",
      engDescHollywood: "Movie intro, camera moves, light effects",
      engDescMagical: "Flowers, firefly particles, magical glow",
      engDescPro: "Typography animation, video graphics"
    },
    ta: {
      planFreeDesc: "₹0 · 3 டெம்ப்ளேட் · வாட்டர்மார்க்",
      planProDesc: "₹49 · எல்லா டெம்ப்ளேட் · வாட்டர்மார்க் இல்லை",
      cropZoom: "ஜூம்",
      miniPreviewLabel: "நேரடி<br>முன்னோட்டம்",
      cardStylesTitle: "கார்டு வகைகள்",
      cardStyleLbl: "கார்டு வகை (Card Design)",
      csDream: "🌌 கனவு உலகம்",
      csCrystal: "💎 ஆசிய கிறிஸ்டல் (புல் ஸ்க்ரீன்)",
      csNeon: "⚡ நியான் எபெக்ட் அனிமேஷன்",
      csCinematic: "🎬 சினிமா காட்சி கார்டு",
      csFoil: "✨ தங்க வேலைப்பாடு கார்டு",
      csV2: "🌟 விஷோரா 2.0 சினிமா",
      csLuxury: "👑 3D ஆடம்பர கார்டு",
      csClassic: "📜 எளிய கிளாசிக் கார்டு",
      withLove: "அன்புடன், ",
      langMenu: "மொழி",
      pngBusy: "படம் ({d}) தயாராகிறது...",
      pngAgain: "PNG மீண்டும் பதிவிறக்கு",
      pngReady: "படம் தயார்",
      pngFail: "படத்தை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      vidNoSupport: "இந்த உலாவியில் வீடியோ பதிவு வசதி இல்லை. PNG படத்தைப் பதிவிறக்கலாம்.",
      vidAgain: "{f} வீடியோவை மீண்டும் பதிவிறக்கு",
      vidReadyHint: "கீழே உள்ள வீடியோவில் பார்த்து, மீண்டும் பதிவிறக்கு இணைப்பை அழுத்தலாம்.",
      vidFail: "வீடியோவை உருவாக்க முடியவில்லை. HD அளவில் மீண்டும் முயற்சிக்கவும்.",
      dlAutoMp4: "தானியங்கி (MP4)",
      dlAutoWebm: "தானியங்கி (WebM)",
      dlMp4Ok: "MP4 · மொபைலில் எளிதாக இயங்கும்",
      dlMp4No: "MP4 (இந்த உலாவியில் இல்லை)",
      dlPngBtn: "🖼 படம் PNG",
      dlVidBtn: "🎬 வீடியோ + இசை",
      dlNoMusic: "இசை இல்லை",
      dlOwnMusic: "சொந்த இசையுடன்",
      dlSummary: "தேர்வு: {q} · {d} · {m}",
      previewCaption: "நேரடி 3D முன்னோட்டம் · {t} · {d} · {w}",
      wmYes: "வாட்டர்மார்க் உள்ளது",
      wmNo: "வாட்டர்மார்க் இல்லை",
      planPaidClean: "கட்டண 3D டெம்ப்ளேட், வாட்டர்மார்க் இல்லை",
      planPaidSample: "கட்டண 3D டெம்ப்ளேட்டின் மாதிரி, வாட்டர்மார்க்குடன்",
      planFreeStatus: "இலவச 3D டெம்ப்ளேட், வாட்டர்மார்க்குடன்",
      customColor: "வேறு நிறம் தேர்ந்தெடுக்க",
      photoNotImage: "படக் கோப்பை மட்டும் தேர்ந்தெடுக்கவும்.",
      photoOpenErr: "புகைப்படத்தைத் திறக்க முடியவில்லை. மாதிரி புகைப்படத்தைத் தேர்வு செய்யலாம்."
    },
    hi: {
      planFreeDesc: "₹0 · 3 टेम्पलेट · वॉटरमार्क",
      planProDesc: "₹49 · सभी टेम्पलेट · वॉटरमार्क नहीं",
      cropZoom: "ज़ूम",
      miniPreviewLabel: "लाइव<br>प्रीव्यू",
      cardStylesTitle: "कार्ड शैलियाँ",
      cardStyleLbl: "कार्ड शैली (Card Design)",
      csDream: "🌌 ड्रीम वर्ल्ड",
      csCrystal: "💎 एशियन क्रिस्टल (फुल स्क्रीन)",
      csNeon: "⚡ नियॉन इफ़ेक्ट एनिमेशन",
      csCinematic: "🎬 सिनेमैटिक सीन कार्ड",
      csFoil: "✨ गोल्ड फ़ॉइल कार्ड",
      csV2: "🌟 Wishora 2.0 सिनेमा",
      csLuxury: "👑 3D लक्ज़री कार्ड",
      csClassic: "📜 क्लासिक सिंपल कार्ड",
      pngBusy: "चित्र ({d}) तैयार हो रहा है...",
      pngAgain: "PNG फिर से डाउनलोड करें",
      pngReady: "चित्र तैयार है",
      pngFail: "चित्र नहीं बन सका। कृपया फिर से कोशिश करें।",
      vidNoSupport: "यह ब्राउज़र वीडियो रिकॉर्ड नहीं कर सकता। आप PNG चित्र डाउनलोड कर सकते हैं।",
      vidAgain: "{f} वीडियो फिर से डाउनलोड करें",
      vidReadyHint: "नीचे वीडियो में देखें, या डाउनलोड लिंक फिर से दबाएँ।",
      vidFail: "वीडियो नहीं बन सका। कृपया HD में फिर से कोशिश करें।",
      dlAutoMp4: "स्वचालित (MP4)",
      dlAutoWebm: "स्वचालित (WebM)",
      dlMp4Ok: "MP4 · मोबाइल पर आसानी से चलता है",
      dlMp4No: "MP4 (इस ब्राउज़र में उपलब्ध नहीं)",
      dlPngBtn: "🖼 चित्र PNG",
      dlVidBtn: "🎬 वीडियो + संगीत",
      dlNoMusic: "संगीत नहीं",
      dlOwnMusic: "मूल संगीत के साथ",
      dlSummary: "चयन: {q} · {d} · {m}",
      previewCaption: "लाइव 3D प्रीव्यू · {t} · {d} · {w}",
      wmYes: "वॉटरमार्क है",
      wmNo: "वॉटरमार्क नहीं",
      planPaidClean: "प्रीमियम 3D टेम्पलेट, वॉटरमार्क नहीं",
      planPaidSample: "प्रीमियम 3D टेम्पलेट का नमूना, वॉटरमार्क के साथ",
      planFreeStatus: "मुफ़्त 3D टेम्पलेट, वॉटरमार्क के साथ",
      customColor: "अपना रंग चुनें",
      photoNotImage: "कृपया कोई चित्र फ़ाइल चुनें।",
      photoOpenErr: "फ़ोटो नहीं खुल सकी। आप सैंपल फ़ोटो चुन सकते हैं।",
      withLove: "सप्रेम, ",
      langMenu: "भाषा",
      h1Pongal: "3D पोंगल शुभकामनाएँ",
      h1Diwali: "3D दिवाली शुभकामनाएँ",
      h1Birthday: "3D जन्मदिन शुभकामनाएँ",
      h1Newyear: "3D नव वर्ष शुभकामनाएँ",
      h1Wedding: "3D विवाह निमंत्रण",
      h1Anniv: "3D विवाह वर्षगाँठ शुभकामनाएँ",
      h1House: "3D गृह प्रवेश निमंत्रण",
      h1NotFound: "पृष्ठ नहीं मिला",
      backStudio: "Wishora 3D स्टूडियो पर वापस जाएँ",
      engDescLuxury: "सोना, हीरे, 3D घूमते आकार",
      engDescHollywood: "फ़िल्म इंट्रो, कैमरा मूवमेंट, प्रकाश प्रभाव",
      engDescMagical: "फूल, जुगनू कण, जादुई चमक",
      engDescPro: "टाइपोग्राफ़ी एनिमेशन, वीडियो ग्राफ़िक्स"
    },
    te: {
      planFreeDesc: "₹0 · 3 టెంప్లేట్‌లు · వాటర్‌మార్క్",
      planProDesc: "₹49 · అన్ని టెంప్లేట్‌లు · వాటర్‌మార్క్ లేదు",
      cropZoom: "జూమ్",
      miniPreviewLabel: "లైవ్<br>ప్రివ్యూ",
      cardStylesTitle: "కార్డ్ శైలులు",
      cardStyleLbl: "కార్డ్ శైలి (Card Design)",
      csDream: "🌌 డ్రీమ్ వరల్డ్",
      csCrystal: "💎 ఆసియా క్రిస్టల్ (ఫుల్ స్క్రీన్)",
      csNeon: "⚡ నియాన్ ఎఫెక్ట్ యానిమేషన్",
      csCinematic: "🎬 సినిమాటిక్ సీన్ కార్డ్",
      csFoil: "✨ గోల్డ్ ఫాయిల్ కార్డ్",
      csV2: "🌟 Wishora 2.0 సినిమా",
      csLuxury: "👑 3D లగ్జరీ కార్డ్",
      csClassic: "📜 క్లాసిక్ సింపుల్ కార్డ్",
      pngBusy: "చిత్రం ({d}) సిద్ధమవుతోంది...",
      pngAgain: "PNG మళ్లీ డౌన్‌లోడ్ చేయండి",
      pngReady: "చిత్రం సిద్ధం",
      pngFail: "చిత్రాన్ని రూపొందించలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.",
      vidNoSupport: "ఈ బ్రౌజర్ వీడియో రికార్డ్ చేయలేదు. మీరు PNG చిత్రాన్ని డౌన్‌లోడ్ చేయవచ్చు.",
      vidAgain: "{f} వీడియో మళ్లీ డౌన్‌లోడ్ చేయండి",
      vidReadyHint: "కింది వీడియోలో చూడండి, లేదా డౌన్‌లోడ్ లింక్‌ను మళ్లీ నొక్కండి.",
      vidFail: "వీడియోను రూపొందించలేకపోయాము. దయచేసి HDలో మళ్లీ ప్రయత్నించండి.",
      dlAutoMp4: "ఆటో (MP4)",
      dlAutoWebm: "ఆటో (WebM)",
      dlMp4Ok: "MP4 · మొబైల్‌లో సులభంగా ప్లే అవుతుంది",
      dlMp4No: "MP4 (ఈ బ్రౌజర్‌లో అందుబాటులో లేదు)",
      dlPngBtn: "🖼 చిత్రం PNG",
      dlVidBtn: "🎬 వీడియో + సంగీతం",
      dlNoMusic: "సంగీతం లేదు",
      dlOwnMusic: "సొంత సంగీతంతో",
      dlSummary: "ఎంపిక: {q} · {d} · {m}",
      previewCaption: "లైవ్ 3D ప్రివ్యూ · {t} · {d} · {w}",
      wmYes: "వాటర్‌మార్క్ ఉంది",
      wmNo: "వాటర్‌మార్క్ లేదు",
      planPaidClean: "ప్రీమియం 3D టెంప్లేట్, వాటర్‌మార్క్ లేదు",
      planPaidSample: "ప్రీమియం 3D టెంప్లేట్ నమూనా, వాటర్‌మార్క్‌తో",
      planFreeStatus: "ఉచిత 3D టెంప్లేట్, వాటర్‌మార్క్‌తో",
      customColor: "మీ రంగును ఎంచుకోండి",
      photoNotImage: "దయచేసి చిత్ర ఫైల్‌ను ఎంచుకోండి.",
      photoOpenErr: "ఫోటోను తెరవలేకపోయాము. నమూనా ఫోటోను ఎంచుకోవచ్చు.",
      withLove: "ప్రేమతో, ",
      langMenu: "భాష",
      h1Pongal: "3D పొంగల్ శుభాకాంక్షలు",
      h1Diwali: "3D దీపావళి శుభాకాంక్షలు",
      h1Birthday: "3D పుట్టినరోజు శుభాకాంక్షలు",
      h1Newyear: "3D నూతన సంవత్సర శుభాకాంక్షలు",
      h1Wedding: "3D వివాహ ఆహ్వానం",
      h1Anniv: "3D వివాహ వార్షికోత్సవ శుభాకాంక్షలు",
      h1House: "3D గృహప్రవేశ ఆహ్వానం",
      h1NotFound: "పేజీ కనుగొనబడలేదు",
      backStudio: "Wishora 3D స్టూడియోకు తిరిగి వెళ్లండి",
      engDescLuxury: "బంగారం, వజ్రాలు, 3D తిరిగే ఆకారాలు",
      engDescHollywood: "సినిమా పరిచయం, కెమెరా కదలిక, కాంతి ప్రభావాలు",
      engDescMagical: "పూలు, మిణుగురు కణాలు, మాయా కాంతి",
      engDescPro: "టైపోగ్రఫీ యానిమేషన్, వీడియో గ్రాఫిక్స్"
    },
    ml: {
      planFreeDesc: "₹0 · 3 ടെംപ്ലേറ്റുകൾ · വാട്ടർമാർക്ക്",
      planProDesc: "₹49 · എല്ലാ ടെംപ്ലേറ്റുകളും · വാട്ടർമാർക്ക് ഇല്ല",
      cropZoom: "സൂം",
      miniPreviewLabel: "ലൈവ്<br>പ്രിവ്യൂ",
      cardStylesTitle: "കാർഡ് ശൈലികൾ",
      cardStyleLbl: "കാർഡ് ശൈലി (Card Design)",
      csDream: "🌌 ഡ്രീം വേൾഡ്",
      csCrystal: "💎 ഏഷ്യൻ ക്രിസ്റ്റൽ (ഫുൾ സ്ക്രീൻ)",
      csNeon: "⚡ നിയോൺ ഇഫക്റ്റ് ആനിമേഷൻ",
      csCinematic: "🎬 സിനിമാറ്റിക് സീൻ കാർഡ്",
      csFoil: "✨ ഗോൾഡ് ഫോയിൽ കാർഡ്",
      csV2: "🌟 Wishora 2.0 സിനിമ",
      csLuxury: "👑 3D ലക്ഷ്വറി കാർഡ്",
      csClassic: "📜 ക്ലാസിക് സിമ്പിൾ കാർഡ്",
      pngBusy: "ചിത്രം ({d}) തയ്യാറാക്കുന്നു...",
      pngAgain: "PNG വീണ്ടും ഡൗൺലോഡ് ചെയ്യുക",
      pngReady: "ചിത്രം തയ്യാർ",
      pngFail: "ചിത്രം ഉണ്ടാക്കാനായില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.",
      vidNoSupport: "ഈ ബ്രൗസറിന് വീഡിയോ റെക്കോർഡ് ചെയ്യാനാകില്ല. PNG ചിത്രം ഡൗൺലോഡ് ചെയ്യാം.",
      vidAgain: "{f} വീഡിയോ വീണ്ടും ഡൗൺലോഡ് ചെയ്യുക",
      vidReadyHint: "താഴെയുള്ള വീഡിയോയിൽ കാണുക, അല്ലെങ്കിൽ ഡൗൺലോഡ് ലിങ്ക് വീണ്ടും അമർത്തുക.",
      vidFail: "വീഡിയോ ഉണ്ടാക്കാനായില്ല. ദയവായി HD-യിൽ വീണ്ടും ശ്രമിക്കുക.",
      dlAutoMp4: "ഓട്ടോ (MP4)",
      dlAutoWebm: "ഓട്ടോ (WebM)",
      dlMp4Ok: "MP4 · മൊബൈലിൽ എളുപ്പത്തിൽ പ്ലേ ചെയ്യാം",
      dlMp4No: "MP4 (ഈ ബ്രൗസറിൽ ലഭ്യമല്ല)",
      dlPngBtn: "🖼 ചിത്രം PNG",
      dlVidBtn: "🎬 വീഡിയോ + സംഗീതം",
      dlNoMusic: "സംഗീതമില്ല",
      dlOwnMusic: "സ്വന്തം സംഗീതത്തോടെ",
      dlSummary: "തിരഞ്ഞെടുത്തത്: {q} · {d} · {m}",
      previewCaption: "ലൈവ് 3D പ്രിവ്യൂ · {t} · {d} · {w}",
      wmYes: "വാട്ടർമാർക്ക് ഉണ്ട്",
      wmNo: "വാട്ടർമാർക്ക് ഇല്ല",
      planPaidClean: "പ്രീമിയം 3D ടെംപ്ലേറ്റ്, വാട്ടർമാർക്ക് ഇല്ല",
      planPaidSample: "പ്രീമിയം 3D ടെംപ്ലേറ്റ് സാമ്പിൾ, വാട്ടർമാർക്കോടെ",
      planFreeStatus: "സൗജന്യ 3D ടെംപ്ലേറ്റ്, വാട്ടർമാർക്കോടെ",
      customColor: "മറ്റൊരു നിറം തിരഞ്ഞെടുക്കുക",
      photoNotImage: "ദയവായി ഒരു ചിത്ര ഫയൽ തിരഞ്ഞെടുക്കുക.",
      photoOpenErr: "ഫോട്ടോ തുറക്കാനായില്ല. സാമ്പിൾ ഫോട്ടോ തിരഞ്ഞെടുക്കാം.",
      withLove: "സ്നേഹത്തോടെ, ",
      langMenu: "ഭാഷ",
      h1Pongal: "3D പൊങ്കൽ ആശംസകൾ",
      h1Diwali: "3D ദീപാവലി ആശംസകൾ",
      h1Birthday: "3D പിറന്നാൾ ആശംസകൾ",
      h1Newyear: "3D പുതുവത്സര ആശംസകൾ",
      h1Wedding: "3D വിവാഹ ക്ഷണക്കത്ത്",
      h1Anniv: "3D വിവാഹ വാർഷിക ആശംസകൾ",
      h1House: "3D ഗൃഹപ്രവേശ ക്ഷണക്കത്ത്",
      h1NotFound: "പേജ് കണ്ടെത്തിയില്ല",
      backStudio: "Wishora 3D സ്റ്റുഡിയോയിലേക്ക് മടങ്ങുക",
      engDescLuxury: "സ്വർണം, വജ്രങ്ങൾ, 3D കറങ്ങുന്ന രൂപങ്ങൾ",
      engDescHollywood: "സിനിമാ ഇൻട്രോ, ക്യാമറ ചലനം, പ്രകാശ ഇഫക്റ്റുകൾ",
      engDescMagical: "പൂക്കൾ, മിന്നാമിനുങ്ങ് കണങ്ങൾ, മാന്ത്രിക പ്രഭ",
      engDescPro: "ടൈപ്പോഗ്രഫി ആനിമേഷൻ, വീഡിയോ ഗ്രാഫിക്സ്"
    },
    kn: {
      planFreeDesc: "₹0 · 3 ಟೆಂಪ್ಲೇಟ್‌ಗಳು · ವಾಟರ್‌ಮಾರ್ಕ್",
      planProDesc: "₹49 · ಎಲ್ಲಾ ಟೆಂಪ್ಲೇಟ್‌ಗಳು · ವಾಟರ್‌ಮಾರ್ಕ್ ಇಲ್ಲ",
      cropZoom: "ಝೂಮ್",
      miniPreviewLabel: "ಲೈವ್<br>ಪ್ರಿವ್ಯೂ",
      cardStylesTitle: "ಕಾರ್ಡ್ ಶೈಲಿಗಳು",
      cardStyleLbl: "ಕಾರ್ಡ್ ಶೈಲಿ (Card Design)",
      csDream: "🌌 ಡ್ರೀಮ್ ವರ್ಲ್ಡ್",
      csCrystal: "💎 ಏಷ್ಯನ್ ಕ್ರಿಸ್ಟಲ್ (ಫುಲ್ ಸ್ಕ್ರೀನ್)",
      csNeon: "⚡ ನಿಯಾನ್ ಎಫೆಕ್ಟ್ ಅನಿಮೇಷನ್",
      csCinematic: "🎬 ಸಿನಿಮ್ಯಾಟಿಕ್ ಸೀನ್ ಕಾರ್ಡ್",
      csFoil: "✨ ಗೋಲ್ಡ್ ಫಾಯಿಲ್ ಕಾರ್ಡ್",
      csV2: "🌟 Wishora 2.0 ಸಿನಿಮಾ",
      csLuxury: "👑 3D ಲಕ್ಸುರಿ ಕಾರ್ಡ್",
      csClassic: "📜 ಕ್ಲಾಸಿಕ್ ಸಿಂಪಲ್ ಕಾರ್ಡ್",
      pngBusy: "ಚಿತ್ರ ({d}) ಸಿದ್ಧವಾಗುತ್ತಿದೆ...",
      pngAgain: "PNG ಮತ್ತೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      pngReady: "ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ",
      pngFail: "ಚಿತ್ರವನ್ನು ರಚಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      vidNoSupport: "ಈ ಬ್ರೌಸರ್ ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. PNG ಚಿತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.",
      vidAgain: "{f} ವೀಡಿಯೊ ಮತ್ತೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      vidReadyHint: "ಕೆಳಗಿನ ವೀಡಿಯೊದಲ್ಲಿ ನೋಡಿ, ಅಥವಾ ಡೌನ್‌ಲೋಡ್ ಲಿಂಕ್ ಅನ್ನು ಮತ್ತೆ ಒತ್ತಿ.",
      vidFail: "ವೀಡಿಯೊವನ್ನು ರಚಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು HD ನಲ್ಲಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      dlAutoMp4: "ಸ್ವಯಂ (MP4)",
      dlAutoWebm: "ಸ್ವಯಂ (WebM)",
      dlMp4Ok: "MP4 · ಮೊಬೈಲ್‌ನಲ್ಲಿ ಸುಲಭವಾಗಿ ಪ್ಲೇ ಆಗುತ್ತದೆ",
      dlMp4No: "MP4 (ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ)",
      dlPngBtn: "🖼 ಚಿತ್ರ PNG",
      dlVidBtn: "🎬 ವೀಡಿಯೊ + ಸಂಗೀತ",
      dlNoMusic: "ಸಂಗೀತ ಇಲ್ಲ",
      dlOwnMusic: "ಸ್ವಂತ ಸಂಗೀತದೊಂದಿಗೆ",
      dlSummary: "ಆಯ್ಕೆ: {q} · {d} · {m}",
      previewCaption: "ಲೈವ್ 3D ಪ್ರಿವ್ಯೂ · {t} · {d} · {w}",
      wmYes: "ವಾಟರ್‌ಮಾರ್ಕ್ ಇದೆ",
      wmNo: "ವಾಟರ್‌ಮಾರ್ಕ್ ಇಲ್ಲ",
      planPaidClean: "ಪ್ರೀಮಿಯಂ 3D ಟೆಂಪ್ಲೇಟ್, ವಾಟರ್‌ಮಾರ್ಕ್ ಇಲ್ಲ",
      planPaidSample: "ಪ್ರೀಮಿಯಂ 3D ಟೆಂಪ್ಲೇಟ್ ಮಾದರಿ, ವಾಟರ್‌ಮಾರ್ಕ್‌ನೊಂದಿಗೆ",
      planFreeStatus: "ಉಚಿತ 3D ಟೆಂಪ್ಲೇಟ್, ವಾಟರ್‌ಮಾರ್ಕ್‌ನೊಂದಿಗೆ",
      customColor: "ಬೇರೆ ಬಣ್ಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      photoNotImage: "ದಯವಿಟ್ಟು ಚಿತ್ರ ಫೈಲ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      photoOpenErr: "ಫೋಟೋ ತೆರೆಯಲಾಗಲಿಲ್ಲ. ಮಾದರಿ ಫೋಟೋವನ್ನು ಆಯ್ಕೆಮಾಡಬಹುದು.",
      withLove: "ಪ್ರೀತಿಯಿಂದ, ",
      langMenu: "ಭಾಷೆ",
      h1Pongal: "3D ಪೊಂಗಲ್ ಶುಭಾಶಯಗಳು",
      h1Diwali: "3D ದೀಪಾವಳಿ ಶುಭಾಶಯಗಳು",
      h1Birthday: "3D ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು",
      h1Newyear: "3D ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯಗಳು",
      h1Wedding: "3D ವಿವಾಹ ಆಮಂತ್ರಣ",
      h1Anniv: "3D ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವ ಶುಭಾಶಯಗಳು",
      h1House: "3D ಗೃಹಪ್ರವೇಶ ಆಮಂತ್ರಣ",
      h1NotFound: "ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ",
      backStudio: "Wishora 3D ಸ್ಟುಡಿಯೋಗೆ ಹಿಂತಿರುಗಿ",
      engDescLuxury: "ಚಿನ್ನ, ವಜ್ರಗಳು, 3D ತಿರುಗುವ ಆಕಾರಗಳು",
      engDescHollywood: "ಚಲನಚಿತ್ರ ಪರಿಚಯ, ಕ್ಯಾಮೆರಾ ಚಲನೆ, ಬೆಳಕಿನ ಪರಿಣಾಮಗಳು",
      engDescMagical: "ಹೂವುಗಳು, ಮಿಂಚುಹುಳು ಕಣಗಳು, ಮಾಯಾ ಹೊಳಪು",
      engDescPro: "ಟೈಪೋಗ್ರಫಿ ಅನಿಮೇಷನ್, ವೀಡಿಯೊ ಗ್ರಾಫಿಕ್ಸ್"
    }
  };

    EXTRA_UI.en.stageAria = "3D greeting and invitation preview";
    EXTRA_UI.en.cropAria = "Photo crop preview";
    EXTRA_UI.en.miniAria = "Live preview – tap to view larger";
    EXTRA_UI.ta.stageAria = "3D வாழ்த்து மற்றும் அழைப்பிதழ் முன்னோட்டம்";
    EXTRA_UI.ta.cropAria = "புகைப்பட வெட்டு முன்னோட்டம்";
    EXTRA_UI.ta.miniAria = "நேரடி முன்னோட்டம் – பெரிதாகப் பார்க்கத் தொடவும்";
    EXTRA_UI.hi.stageAria = "3D शुभकामना और निमंत्रण प्रीव्यू";
    EXTRA_UI.hi.cropAria = "फ़ोटो क्रॉप प्रीव्यू";
    EXTRA_UI.hi.miniAria = "लाइव प्रीव्यू – बड़ा देखने के लिए टैप करें";
    EXTRA_UI.te.stageAria = "3D శుభాకాంక్ష మరియు ఆహ్వాన ప్రివ్యూ";
    EXTRA_UI.te.cropAria = "ఫోటో క్రాప్ ప్రివ్యూ";
    EXTRA_UI.te.miniAria = "లైవ్ ప్రివ్యూ – పెద్దగా చూడటానికి నొక్కండి";
    EXTRA_UI.ml.stageAria = "3D ആശംസ, ക്ഷണക്കത്ത് പ്രിവ്യൂ";
    EXTRA_UI.ml.cropAria = "ഫോട്ടോ ക്രോപ്പ് പ്രിവ്യൂ";
    EXTRA_UI.ml.miniAria = "ലൈവ് പ്രിവ്യൂ – വലുതായി കാണാൻ ടാപ്പ് ചെയ്യുക";
    EXTRA_UI.kn.stageAria = "3D ಶುಭಾಶಯ ಮತ್ತು ಆಮಂತ್ರಣ ಪ್ರಿವ್ಯೂ";
    EXTRA_UI.kn.cropAria = "ಫೋಟೋ ಕ್ರಾಪ್ ಪ್ರಿವ್ಯೂ";
    EXTRA_UI.kn.miniAria = "ಲೈವ್ ಪ್ರಿವ್ಯೂ – ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ";
  var PHOTO_UI = {
    en: { btnUploadYourPhoto: "Upload Your Photo", btnChangePhoto: "Change Photo", btnNoPhoto: "No Photo", btnRemovePhoto: "Remove Photo",
      photoUploadHelp: "Choose from gallery or camera", photoSampleTitle: "Or try a sample preview",
      photoShort_couple: "Couple", photoShort_family: "Family", photoShort_child: "Child", photoShort_pot: "Pongal" },
    ta: { btnUploadYourPhoto: "உங்கள் புகைப்படத்தைப் பதிவேற்றுங்கள்", btnChangePhoto: "புகைப்படத்தை மாற்று", btnNoPhoto: "புகைப்படம் வேண்டாம்", btnRemovePhoto: "புகைப்படத்தை நீக்கு",
      photoUploadHelp: "கேலரி அல்லது கேமராவிலிருந்து தேர்ந்தெடுக்கவும்", photoSampleTitle: "அல்லது மாதிரிப் புகைப்படத்தை முயற்சிக்கவும்",
      photoShort_couple: "மணமக்கள்", photoShort_family: "குடும்பம்", photoShort_child: "குழந்தை", photoShort_pot: "பொங்கல்" },
    hi: { btnUploadYourPhoto: "अपनी फ़ोटो अपलोड करें", btnChangePhoto: "फ़ोटो बदलें", btnNoPhoto: "फ़ोटो नहीं", btnRemovePhoto: "फ़ोटो हटाएँ",
      photoUploadHelp: "गैलरी या कैमरे से चुनें", photoSampleTitle: "या सैंपल प्रीव्यू आज़माएँ",
      photoShort_couple: "जोड़ी", photoShort_family: "परिवार", photoShort_child: "बच्चा", photoShort_pot: "पोंगल" },
    te: { btnUploadYourPhoto: "మీ ఫోటోను అప్‌లోడ్ చేయండి", btnChangePhoto: "ఫోటో మార్చండి", btnNoPhoto: "ఫోటో వద్దు", btnRemovePhoto: "ఫోటో తీసివేయండి",
      photoUploadHelp: "గ్యాలరీ లేదా కెమెరా నుండి ఎంచుకోండి", photoSampleTitle: "లేదా నమూనా ప్రివ్యూ ప్రయత్నించండి",
      photoShort_couple: "జంట", photoShort_family: "కుటుంబం", photoShort_child: "చిన్నారి", photoShort_pot: "పొంగల్" },
    ml: { btnUploadYourPhoto: "നിങ്ങളുടെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക", btnChangePhoto: "ഫോട്ടോ മാറ്റുക", btnNoPhoto: "ഫോട്ടോ വേണ്ട", btnRemovePhoto: "ഫോട്ടോ നീക്കം ചെയ്യുക",
      photoUploadHelp: "ഗാലറിയിൽ നിന്നോ ക്യാമറയിൽ നിന്നോ തിരഞ്ഞെടുക്കുക", photoSampleTitle: "അല്ലെങ്കിൽ ഒരു സാംപിൾ പ്രിവ്യൂ പരീക്ഷിക്കുക",
      photoShort_couple: "ദമ്പതികൾ", photoShort_family: "കുടുംബം", photoShort_child: "കുഞ്ഞ്", photoShort_pot: "പൊങ്കൽ" },
    kn: { btnUploadYourPhoto: "ನಿಮ್ಮ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ", btnChangePhoto: "ಫೋಟೋ ಬದಲಿಸಿ", btnNoPhoto: "ಫೋಟೋ ಬೇಡ", btnRemovePhoto: "ಫೋಟೋ ತೆಗೆದುಹಾಕಿ",
      photoUploadHelp: "ಗ್ಯಾಲರಿ ಅಥವಾ ಕ್ಯಾಮೆರಾದಿಂದ ಆಯ್ಕೆಮಾಡಿ", photoSampleTitle: "ಅಥವಾ ಮಾದರಿ ಪ್ರಿವ್ಯೂ ಪ್ರಯತ್ನಿಸಿ",
      photoShort_couple: "ಜೋಡಿ", photoShort_family: "ಕುಟುಂಬ", photoShort_child: "ಮಗು", photoShort_pot: "ಪೊಂಗಲ್" }
  };
  var BG_AUTO_UI = {
    en: { bgSegAuto: "✨ No Background (Auto)", bgSegOriginal: "🖼️ Original Photo", bgColorChip: "🎯 Color/Object BG", bgAutoWorking: "✨ Removing background...", bgAutoDone: "✓ Background removed", bgAutoKept: "Original photo kept" },
    ta: { bgSegAuto: "✨ பின்னணி இல்லை (தானியங்கி)", bgSegOriginal: "🖼️ அசல் புகைப்படம்", bgColorChip: "🎯 நிறம்/பொருள் பின்னணி", bgAutoWorking: "✨ பின்னணி நீக்கப்படுகிறது...", bgAutoDone: "✓ பின்னணி நீக்கப்பட்டது", bgAutoKept: "அசல் புகைப்படம் வைக்கப்பட்டது" },
    hi: { bgSegAuto: "✨ बिना बैकग्राउंड (ऑटो)", bgSegOriginal: "🖼️ असली फ़ोटो", bgColorChip: "🎯 रंग/वस्तु बैकग्राउंड", bgAutoWorking: "✨ बैकग्राउंड हटाया जा रहा है...", bgAutoDone: "✓ बैकग्राउंड हटाया गया", bgAutoKept: "असली फ़ोटो रखी गई" },
    te: { bgSegAuto: "✨ బ్యాక్‌గ్రౌండ్ లేదు (ఆటో)", bgSegOriginal: "🖼️ అసలు ఫోటో", bgColorChip: "🎯 రంగు/వస్తువు బ్యాక్‌గ్రౌండ్", bgAutoWorking: "✨ బ్యాక్‌గ్రౌండ్ తొలగిస్తోంది...", bgAutoDone: "✓ బ్యాక్‌గ్రౌండ్ తొలగించబడింది", bgAutoKept: "అసలు ఫోటో ఉంచబడింది" },
    ml: { bgSegAuto: "✨ പശ്ചാത്തലമില്ല (ഓട്ടോ)", bgSegOriginal: "🖼️ യഥാർത്ഥ ഫോട്ടോ", bgColorChip: "🎯 നിറം/വസ്തു പശ്ചാത്തലം", bgAutoWorking: "✨ പശ്ചാത്തലം നീക്കുന്നു...", bgAutoDone: "✓ പശ്ചാത്തലം നീക്കി", bgAutoKept: "യഥാർത്ഥ ഫോട്ടോ നിലനിർത്തി" },
    kn: { bgSegAuto: "✨ ಹಿನ್ನೆಲೆ ಇಲ್ಲ (ಆಟೋ)", bgSegOriginal: "🖼️ ಮೂಲ ಫೋಟೋ", bgColorChip: "🎯 ಬಣ್ಣ/ವಸ್ತು ಹಿನ್ನೆಲೆ", bgAutoWorking: "✨ ಹಿನ್ನೆಲೆ ತೆಗೆಯಲಾಗುತ್ತಿದೆ...", bgAutoDone: "✓ ಹಿನ್ನೆಲೆ ತೆಗೆಯಲಾಗಿದೆ", bgAutoKept: "ಮೂಲ ಫೋಟೋ ಉಳಿಸಲಾಗಿದೆ" }
  };
  Object.keys(BG_AUTO_UI).forEach(function (lg) {
    if (!UI[lg]) UI[lg] = {};
    Object.keys(BG_AUTO_UI[lg]).forEach(function (k) { UI[lg][k] = BG_AUTO_UI[lg][k]; });
  });

  Object.keys(PHOTO_UI).forEach(function (lg) {
    if (!UI[lg]) UI[lg] = {};
    Object.keys(PHOTO_UI[lg]).forEach(function (k) { UI[lg][k] = PHOTO_UI[lg][k]; });
  });

  Object.keys(EXTRA_UI).forEach(function (lg) {
    if (!UI[lg]) UI[lg] = {};
    Object.keys(EXTRA_UI[lg]).forEach(function (k) { UI[lg][k] = EXTRA_UI[lg][k]; });
  });

  Object.keys(EXTRA_UI).forEach(function (lg) {
    var e = EXTRA_UI[lg];
    if (!e.engDescLuxury || !LABELS_I18N[lg] || !LABELS_I18N[lg].engines) return;
    LABELS_I18N[lg].engines["luxury-3d-desc"] = e.engDescLuxury;
    LABELS_I18N[lg].engines["hollywood-desc"] = e.engDescHollywood;
    LABELS_I18N[lg].engines["magical-desc"] = e.engDescMagical;
    LABELS_I18N[lg].engines["pro-motion-desc"] = e.engDescPro;
  });

  /* Page-specific headings and browser-tab titles (static HTML keeps Tamil for search engines) */
  var PAGE_KEYS = {
    "pongal-vazhthukkal.html": { h1: "h1Pongal", title: "titlePongal" },
    "deepavali-vazhthukkal.html": { h1: "h1Diwali", title: "titleDiwali" },
    "pirandhanaal-vazhthukkal.html": { h1: "h1Birthday", title: "titleBirthday" },
    "puthandu-vazhthukkal.html": { h1: "h1Newyear", title: "titleNewyear" },
    "thirumana-azhaippithazh.html": { h1: "h1Wedding", title: "titleWedding" },
    "thirumana-naal-vazhthukkal.html": { h1: "h1Anniv", title: "titleAnniv" },
    "veedu-puguvizha-azhaippithazh.html": { h1: "h1House", title: "titleHouse" },
    "404.html": { h1: "h1NotFound", title: "titleNotFound" },
    "index.html": { title: "titleIndex" },
    "": { title: "titleIndex" }
  };
  var ORIGINAL = null;
  function pageKey() {
    var p = (location.pathname.split("/").pop() || "").toLowerCase();
    return PAGE_KEYS[p] || null;
  }
  function rememberOriginal() {
    if (ORIGINAL) return;
    ORIGINAL = { title: document.title, h1: null, back: null };
    var pk = pageKey();
    var h1 = document.querySelector("main h1");
    if (pk && pk.h1 && h1 && !h1.hasAttribute("data-i18n")) ORIGINAL.h1 = h1.textContent;
    var back = document.querySelector("main .lead a[href='index.html']");
    if (back) ORIGINAL.back = back.textContent;
  }
  function applyPageCopy(l) {
    rememberOriginal();
    var pk = pageKey();
    if (!pk) return;
    if (pk.title) document.title = l === "ta" ? ORIGINAL.title : (EXTRA_UI[l] && EXTRA_UI[l][pk.title]) || EXTRA_UI.en[pk.title] || ORIGINAL.title;
    var h1 = document.querySelector("main h1");
    if (pk.h1 && h1 && !h1.hasAttribute("data-i18n") && ORIGINAL.h1 !== null) {
      h1.textContent = l === "ta" ? ORIGINAL.h1 : (EXTRA_UI[l] && EXTRA_UI[l][pk.h1]) || EXTRA_UI.en[pk.h1] || ORIGINAL.h1;
    }
    var back = document.querySelector("main .lead a[href='index.html']");
    if (back && ORIGINAL.back !== null) back.textContent = l === "ta" ? ORIGINAL.back : t(l, "backStudio");
  }

  var LANG_CODES = { en: "EN", ta: "தமிழ்", hi: "हिन्दी", te: "తెలుగు", ml: "മലയാളം", kn: "ಕನ್ನಡ" };

  var baseApplyDom = applyDom;
  applyDom = function (lang) {
    var l = norm(lang);
    baseApplyDom(l);
    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var h = 0; h < htmlNodes.length; h++) {
      var hv = t(l, htmlNodes[h].getAttribute("data-i18n-html"));
      if (hv) htmlNodes[h].innerHTML = hv;
    }
    var code = document.getElementById("lang-dd-code");
    if (code) code.textContent = LANG_CODES[l] || l.toUpperCase();
    var ddBtn = document.getElementById("lang-dd-btn");
    if (ddBtn) ddBtn.setAttribute("aria-label", t(l, "langMenu") + " / Language: " + (LANG_CODES[l] || l));
    var opts = document.querySelectorAll(".lang-dd-opt");
    for (var o = 0; o < opts.length; o++) {
      opts[o].setAttribute("aria-selected", opts[o].getAttribute("data-lang-btn") === l ? "true" : "false");
    }
    var grp = document.querySelector("[data-card-styles-group] .menu-group-title");
    if (grp) grp.textContent = t(l, "cardStylesTitle");
    var links = document.querySelectorAll("[data-card-style-label]");
    for (var c = 0; c < links.length; c++) links[c].textContent = t(l, links[c].getAttribute("data-card-style-label"));
    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < ariaNodes.length; a++) {
      var av = t(l, ariaNodes[a].getAttribute("data-i18n-aria"));
      if (av) ariaNodes[a].setAttribute("aria-label", av);
    }
    var mb = document.getElementById("menu-btn");
    var mbTxt = mb && mb.querySelector(".menu-btn-text");
    if (mb && mbTxt) mb.setAttribute("aria-label", mbTxt.textContent);
    applyPageCopy(l);
    document.documentElement.classList.remove("i18n-pending");
  };

  /* Language choice: ?lang= in the URL, then the saved choice, then English */
  function initialLang() {
    var u = "", s = "";
    try { u = (new URLSearchParams(location.search).get("lang") || "").toLowerCase(); } catch (e) {}
    try { s = localStorage.getItem("wishora_lang") || ""; } catch (e) {}
    if (ALL_LANGS.indexOf(u) !== -1) return u;
    if (ALL_LANGS.indexOf(s) !== -1) return s;
    return "en";
  }


  /* ===== 3D lettering styles + new premium 3D templates (6 languages) ===== */
  (function () {
    var L3D_UI = {
      ta: "✨ 3D எழுத்து பாணி", en: "✨ 3D Lettering Style", hi: "✨ 3D अक्षर शैली",
      te: "✨ 3D అక్షర శైలి", ml: "✨ 3D അക്ഷര ശൈലി", kn: "✨ 3D ಅಕ್ಷರ ಶೈಲಿ"
    };
    Object.keys(L3D_UI).forEach(function (lg) { if (UI[lg]) UI[lg].letter3dLbl = L3D_UI[lg]; });
    var L3D_LABELS = {
      en: { "auto": "✨ Auto", "gold-3d": "👑 Royal 3D Gold", "diamond-3d": "💎 3D Diamond Crystal", "rosegold-3d": "🌹 3D Rose Gold", "neon-3d": "⚡ 3D Neon Glass", "brass-3d": "🔥 3D Temple Brass", "flat": "◻ Classic (Flat)" },
      hi: { "auto": "✨ ऑटो", "gold-3d": "👑 रॉयल 3D गोल्ड", "diamond-3d": "💎 3D डायमंड क्रिस्टल", "rosegold-3d": "🌹 3D रोज़ गोल्ड", "neon-3d": "⚡ 3D नियॉन ग्लास", "brass-3d": "🔥 3D मंदिर पीतल", "flat": "◻ क्लासिक (सपाट)" },
      te: { "auto": "✨ ఆటో", "gold-3d": "👑 రాయల్ 3D గోల్డ్", "diamond-3d": "💎 3D డైమండ్ క్రిస్టల్", "rosegold-3d": "🌹 3D రోజ్ గోల్డ్", "neon-3d": "⚡ 3D నియాన్ గ్లాస్", "brass-3d": "🔥 3D ఆలయ ఇత్తడి", "flat": "◻ క్లాసిక్ (ఫ్లాట్)" },
      ml: { "auto": "✨ ഓട്ടോ", "gold-3d": "👑 റോയൽ 3D ഗോൾഡ്", "diamond-3d": "💎 3D ഡയമണ്ട് ക്രിസ്റ്റൽ", "rosegold-3d": "🌹 3D റോസ് ഗോൾഡ്", "neon-3d": "⚡ 3D നിയോൺ ഗ്ലാസ്", "brass-3d": "🔥 3D ക്ഷേത്ര പിച്ചള", "flat": "◻ ക്ലാസിക് (ഫ്ലാറ്റ്)" },
      kn: { "auto": "✨ ಆಟೋ", "gold-3d": "👑 ರಾಯಲ್ 3D ಗೋಲ್ಡ್", "diamond-3d": "💎 3D ಡೈಮಂಡ್ ಕ್ರಿಸ್ಟಲ್", "rosegold-3d": "🌹 3D ರೋಸ್ ಗೋಲ್ಡ್", "neon-3d": "⚡ 3D ನಿಯಾನ್ ಗ್ಲಾಸ್", "brass-3d": "🔥 3D ದೇವಾಲಯ ಹಿತ್ತಾಳೆ", "flat": "◻ ಕ್ಲಾಸಿಕ್ (ಫ್ಲಾಟ್)" }
    };
    var TPL = {
      en: { "3d-royal-palace-wedding": "👑 Royal Palace 3D Gold Wedding", "3d-rosegold-reception": "🌹 Rose-Gold Floral Reception", "3d-diamond-starlight": "💎 Diamond Starlight Nikah / Christian Wedding", "3d-ring-ceremony": "💍 Ring Ceremony 3D Rose Gold", "3d-neon-party-birthday": "⚡ 3D Neon Party Birthday", "3d-royal-crown-birthday": "👑 Royal Crown Kids Birthday", "3d-diamond-jubilee-anniv": "💎 3D Diamond Silver / Golden Jubilee", "3d-temple-brass-housewarming": "🔥 3D Temple Brass Housewarming", "3d-dreamy-gold-babyshower": "🍼 Dreamy 3D Gold Baby Shower / Naming", "3d-grand-pongal-harvest": "🔥 Grand 3D Pongal Harvest", "3d-royal-diwali-lights": "🪔 Royal 3D Diwali Lights", "3d-sparkling-newyear-2027": "🎆 Sparkling 3D New Year 2027" },
      hi: { "3d-royal-palace-wedding": "👑 रॉयल पैलेस 3D गोल्ड विवाह", "3d-rosegold-reception": "🌹 रोज़ गोल्ड पुष्प स्वागत", "3d-diamond-starlight": "💎 डायमंड स्टारलाइट निकाह / विवाह", "3d-ring-ceremony": "💍 सगाई 3D रोज़ गोल्ड", "3d-neon-party-birthday": "⚡ 3D नियॉन पार्टी जन्मदिन", "3d-royal-crown-birthday": "👑 रॉयल क्राउन जन्मदिन", "3d-diamond-jubilee-anniv": "💎 3D डायमंड वर्षगांठ", "3d-temple-brass-housewarming": "🔥 3D मंदिर पीतल गृह प्रवेश", "3d-dreamy-gold-babyshower": "🍼 3D गोल्ड गोद भराई / नामकरण", "3d-grand-pongal-harvest": "🔥 भव्य 3D पोंगल", "3d-royal-diwali-lights": "🪔 रॉयल 3D दीपावली", "3d-sparkling-newyear-2027": "🎆 3D नव वर्ष 2027" },
      te: { "3d-royal-palace-wedding": "👑 రాయల్ ప్యాలెస్ 3D గోల్డ్ వివాహం", "3d-rosegold-reception": "🌹 రోజ్ గోల్డ్ పూల రిసెప్షన్", "3d-diamond-starlight": "💎 డైమండ్ స్టార్‌లైట్ నికాహ్ / వివాహం", "3d-ring-ceremony": "💍 నిశ్చితార్థం 3D రోజ్ గోల్డ్", "3d-neon-party-birthday": "⚡ 3D నియాన్ పార్టీ పుట్టినరోజు", "3d-royal-crown-birthday": "👑 రాయల్ క్రౌన్ పుట్టినరోజు", "3d-diamond-jubilee-anniv": "💎 3D డైమండ్ వార్షికోత్సవం", "3d-temple-brass-housewarming": "🔥 3D ఆలయ ఇత్తడి గృహప్రవేశం", "3d-dreamy-gold-babyshower": "🍼 3D గోల్డ్ సీమంతం / నామకరణం", "3d-grand-pongal-harvest": "🔥 ఘనమైన 3D పొంగల్", "3d-royal-diwali-lights": "🪔 రాయల్ 3D దీపావళి", "3d-sparkling-newyear-2027": "🎆 3D నూతన సంవత్సరం 2027" },
      ml: { "3d-royal-palace-wedding": "👑 റോയൽ പാലസ് 3D ഗോൾഡ് വിവാഹം", "3d-rosegold-reception": "🌹 റോസ് ഗോൾഡ് പുഷ്പ സ്വീകരണം", "3d-diamond-starlight": "💎 ഡയമണ്ട് സ്റ്റാർലൈറ്റ് നിക്കാഹ് / വിവാഹം", "3d-ring-ceremony": "💍 വിവാഹ നിശ്ചയം 3D റോസ് ഗോൾഡ്", "3d-neon-party-birthday": "⚡ 3D നിയോൺ പാർട്ടി ജന്മദിനം", "3d-royal-crown-birthday": "👑 റോയൽ ക്രൗൺ ജന്മദിനം", "3d-diamond-jubilee-anniv": "💎 3D ഡയമണ്ട് വാർഷികം", "3d-temple-brass-housewarming": "🔥 3D ക്ഷേത്ര പിച്ചള ഗൃഹപ്രവേശം", "3d-dreamy-gold-babyshower": "🍼 3D ഗോൾഡ് സീമന്തം / നാമകരണം", "3d-grand-pongal-harvest": "🔥 ഗംഭീര 3D പൊങ്കൽ", "3d-royal-diwali-lights": "🪔 റോയൽ 3D ദീപാവലി", "3d-sparkling-newyear-2027": "🎆 3D പുതുവത്സരം 2027" },
      kn: { "3d-royal-palace-wedding": "👑 ರಾಯಲ್ ಪ್ಯಾಲೇಸ್ 3D ಗೋಲ್ಡ್ ವಿವಾಹ", "3d-rosegold-reception": "🌹 ರೋಸ್ ಗೋಲ್ಡ್ ಹೂವಿನ ಆರತಕ್ಷತೆ", "3d-diamond-starlight": "💎 ಡೈಮಂಡ್ ಸ್ಟಾರ್‌ಲೈಟ್ ನಿಕಾಹ್ / ವಿವಾಹ", "3d-ring-ceremony": "💍 ನಿಶ್ಚಿತಾರ್ಥ 3D ರೋಸ್ ಗೋಲ್ಡ್", "3d-neon-party-birthday": "⚡ 3D ನಿಯಾನ್ ಪಾರ್ಟಿ ಜನ್ಮದಿನ", "3d-royal-crown-birthday": "👑 ರಾಯಲ್ ಕ್ರೌನ್ ಜನ್ಮದಿನ", "3d-diamond-jubilee-anniv": "💎 3D ಡೈಮಂಡ್ ವಾರ್ಷಿಕೋತ್ಸವ", "3d-temple-brass-housewarming": "🔥 3D ದೇವಾಲಯ ಹಿತ್ತಾಳೆ ಗೃಹಪ್ರವೇಶ", "3d-dreamy-gold-babyshower": "🍼 3D ಗೋಲ್ಡ್ ಸೀಮಂತ / ನಾಮಕರಣ", "3d-grand-pongal-harvest": "🔥 ಭವ್ಯ 3D ಪೊಂಗಲ್", "3d-royal-diwali-lights": "🪔 ರಾಯಲ್ 3D ದೀಪಾವಳಿ", "3d-sparkling-newyear-2027": "🎆 3D ಹೊಸ ವರ್ಷ 2027" }
    };
    ["en", "hi", "te", "ml", "kn"].forEach(function (lg) {
      if (!LABELS_I18N[lg]) LABELS_I18N[lg] = {};
      LABELS_I18N[lg].letter3d = L3D_LABELS[lg];
      if (!LABELS_I18N[lg].templates) LABELS_I18N[lg].templates = {};
      Object.keys(TPL[lg]).forEach(function (k) { LABELS_I18N[lg].templates[k] = TPL[lg][k]; });
    });
  })();


  /* ===== Wishora Ultra Premium UI & Black-Gold Luxury Templates (6 languages) ===== */
  (function () {
    var ULTRA_UI = {
      en: {
        heroTagline: "Every Moment Deserves a Magical Celebration",
        heroSubtitle: "Create royal 3D invitations, Black & Gold luxury cards, and Golden Envelope reveals in 6 languages — free HD & 4K downloads.",
        heroCtaCreate: "✨ Create Your Wish",
        heroCtaExplore: "✦ Explore Luxury Templates",
        btnEnvelopeReveal: "✉️ 3D Envelope Reveal",
        cinemaEnvelopeBtn: "✉️ 3D Envelope",
        envBadge: "WISHORA · GOLDEN ENVELOPE 3D",
        envTapHint: "Tap the Golden Wax Seal to open your invitation",
        envOpenBtn: "✉️ Open Golden Envelope",
        envReplayBtn: "↻ Replay",
        envCloseBtn: "✕ Close",
        envCardReady: "Your luxury Wishora greeting has arrived",
        footerTagline: "Every Moment Deserves a Magical Celebration · Wishora by JMR Apps"
      },
      ta: {
        heroTagline: "ஒவ்வொரு தருணமும் ஒரு மாயாஜாலக் கொண்டாட்டத்திற்கு உரியது",
        heroSubtitle: "அரச 3D அழைப்பிதழ்கள், கருப்பு & தங்க ஆடம்பர அட்டைகள் மற்றும் 3D தங்க உறை திறப்பை 6 மொழிகளில் உருவாக்கி HD & 4K-இல் பதிவிறக்குங்கள்.",
        heroCtaCreate: "✨ வாழ்த்து உருவாக்குங்கள்",
        heroCtaExplore: "✦ ஆடம்பர டெம்ப்ளேட்கள்",
        btnEnvelopeReveal: "✉️ 3D தங்க உறை திறப்பு",
        cinemaEnvelopeBtn: "✉️ 3D தங்க உறை",
        envBadge: "WISHORA · 3D தங்க உறை திறப்பு",
        envTapHint: "அழைப்பிதழைத் திறக்க தங்க மெழுகு முத்திரையைத் தொடவும்",
        envOpenBtn: "✉️ தங்க உறையைத் திற",
        envReplayBtn: "↻ மீண்டும் இயக்கு",
        envCloseBtn: "✕ மூடு",
        envCardReady: "உங்கள் ஆடம்பர Wishora வாழ்த்து தயாராக உள்ளது",
        footerTagline: "ஒவ்வொரு தருணமும் ஒரு மாயாஜாலக் கொண்டாட்டத்திற்கு உரியது · Wishora by JMR Apps"
      },
      hi: {
        heroTagline: "हर पल एक जादुई उत्सव का हकदार है",
        heroSubtitle: "6 भाषाओं में शाही 3D निमंत्रण, ब्लैक एंड गोल्ड लक्ज़री कार्ड और गोल्डन लिफाफा अनुभव बनाएं — मुफ़्त HD और 4K डाउनलोड।",
        heroCtaCreate: "✨ अपनी शुभकामना बनाएं",
        heroCtaExplore: "✦ लक्ज़री टेम्पलेट देखें",
        btnEnvelopeReveal: "✉️ 3D गोल्डन लिफाफा खोलें",
        cinemaEnvelopeBtn: "✉️ 3D लिफाफा",
        envBadge: "WISHORA · 3D गोल्डन लिफाफा",
        envTapHint: "निमंत्रण खोलने के लिए गोल्डन वैक्स सील पर टैप करें",
        envOpenBtn: "✉️ गोल्डन लिफाफा खोलें",
        envReplayBtn: "↻ फिर चलाएं",
        envCloseBtn: "✕ बंद करें",
        envCardReady: "आपका लक्ज़री Wishora कार्ड तैयार है",
        footerTagline: "हर पल एक जादुई उत्सव का हकदार है · Wishora by JMR Apps"
      },
      te: {
        heroTagline: "ప్రతి క్షణం ఒక అద్భుత వేడుకకు అర్హమైనది",
        heroSubtitle: "6 భాషలలో రాయల్ 3D ఆహ్వానాలు, బ్లాక్ & గోల్డ్ లగ్జరీ కార్డులు మరియు గోల్డెన్ ఎన్వలప్ అనుభవాన్ని సృష్టించండి — HD & 4K డౌన్‌లోడ్.",
        heroCtaCreate: "✨ మీ శుభాకాంక్ష సృష్టించండి",
        heroCtaExplore: "✦ లగ్జరీ టెంప్లేట్‌లు చూడండి",
        btnEnvelopeReveal: "✉️ 3D గోల్డెన్ ఎన్వలప్ ఓపెన్",
        cinemaEnvelopeBtn: "✉️ 3D ఎన్వలప్",
        envBadge: "WISHORA · 3D గోల్డెన్ ఎన్వలప్",
        envTapHint: "ఆహ్వానాన్ని తెరవడానికి గోల్డెన్ వాక్స్ సీల్‌ను తాకండి",
        envOpenBtn: "✉️ గోల్డెన్ ఎన్వలప్ తెరవండి",
        envReplayBtn: "↻ మళ్ళీ చూడండి",
        envCloseBtn: "✕ మూసివేయి",
        envCardReady: "మీ లగ్జరీ Wishora శుభాకాంక్ష సిద్ధంగా ఉంది",
        footerTagline: "ప్రతి క్షణం ఒక అద్భుత వేడుకకు అర్హమైనది · Wishora by JMR Apps"
      },
      ml: {
        heroTagline: "ഓരോ നിമിഷവും ഒരു മാന്ത്രിക ആഘോഷത്തിന് അർഹമാണ്",
        heroSubtitle: "6 ഭാഷകളിൽ റോയൽ 3D ക്ഷണക്കത്തുകൾ, ബ്ലാക്ക് & ഗോൾഡ് ലക്ഷ്വറി കാർഡുകൾ, ഗോൾഡൻ എൻവലപ്പ് ഓപ്പണിംഗ് എന്നിവ നിർമ്മിക്കൂ.",
        heroCtaCreate: "✨ ആശംസ നിർമ്മിക്കൂ",
        heroCtaExplore: "✦ ലക്ഷ്വറി ടെംപ്ലേറ്റുകൾ",
        btnEnvelopeReveal: "✉️ 3D ഗോൾഡൻ എൻവലപ്പ് തുറക്കുക",
        cinemaEnvelopeBtn: "✉️ 3D എൻവലപ്പ്",
        envBadge: "WISHORA · 3D ഗോൾഡൻ എൻവലപ്പ്",
        envTapHint: "ക്ഷണക്കത്ത് തുറക്കാൻ ഗോൾഡൻ വാക്സ് സീലിൽ തൊടുക",
        envOpenBtn: "✉️ ഗോൾഡൻ എൻവലപ്പ് തുറക്കുക",
        envReplayBtn: "↻ വീണ്ടും കാണുക",
        envCloseBtn: "✕ അടയ്ക്കുക",
        envCardReady: "നിങ്ങളുടെ ലക്ഷ്വറി Wishora കാർഡ് തയ്യാറാണ്",
        footerTagline: "ഓരോ നിമിഷവും ഒരു മാന്ത്രിക ആഘോഷത്തിന് അർഹമാണ് · Wishora by JMR Apps"
      },
      kn: {
        heroTagline: "ಪ್ರತಿ ಕ್ಷಣವೂ ಒಂದು ಮಾಂತ್ರಿಕ ಸಂಭ್ರಮಕ್ಕೆ ಅರ್ಹವಾಗಿದೆ",
        heroSubtitle: "6 ಭಾಷೆಗಳಲ್ಲಿ ರಾಯಲ್ 3D ಆಮಂತ್ರಣಗಳು, ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಲಕ್ಸುರಿ ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ಗೋಲ್ಡನ್ ಎನ್ವಲಪ್ ಅನುಭವವನ್ನು ರಚಿಸಿ.",
        heroCtaCreate: "✨ ನಿಮ್ಮ ಶುಭಾಶಯ ರಚಿಸಿ",
        heroCtaExplore: "✦ ಲಕ್ಸುರಿ ಟೆಂಪ್ಲೇಟ್‌ಗಳು",
        btnEnvelopeReveal: "✉️ 3D ಗೋಲ್ಡನ್ ಎನ್ವಲಪ್ ತೆರೆಯಿರಿ",
        cinemaEnvelopeBtn: "✉️ 3D ಎನ್ವಲಪ್",
        envBadge: "WISHORA · 3D ಗೋಲ್ಡನ್ ಎನ್ವಲಪ್",
        envTapHint: "ಆಮಂತ್ರಣ ತೆರೆಯಲು ಗೋಲ್ಡನ್ ವ್ಯಾಕ್ಸ್ ಸೀಲ್ ಒತ್ತಿರಿ",
        envOpenBtn: "✉️ ಗೋಲ್ಡನ್ ಎನ್ವಲಪ್ ತೆರೆಯಿರಿ",
        envReplayBtn: "↻ ಮತ್ತೆ ನೋಡಿ",
        envCloseBtn: "✕ ಮುಚ್ಚಿ",
        envCardReady: "ನಿಮ್ಮ ಲಕ್ಸುರಿ Wishora ಶುಭಾಶಯ ಸಿದ್ಧವಾಗಿದೆ",
        footerTagline: "ಪ್ರತಿ ಕ್ಷಣವೂ ಒಂದು ಮಾಂತ್ರಿಕ ಸಂಭ್ರಮಕ್ಕೆ ಅರ್ಹವಾಗಿದೆ · Wishora by JMR Apps"
      }
    };
    Object.keys(ULTRA_UI).forEach(function (lg) {
      if (!UI[lg]) UI[lg] = {};
      Object.keys(ULTRA_UI[lg]).forEach(function (k) { UI[lg][k] = ULTRA_UI[lg][k]; });
    });
    var LUX_TPL = {
      en: {
        "lux-blackgold-wedding": "🖤 Black & Gold Royal Foil Wedding",
        "lux-mandala-diwali": "✨ Black & Gold Mandala Diwali",
        "lux-gold-balloons-birthday": "🎈 Black & Gold Balloons Luxury Birthday",
        "lux-diamond-jubilee-anniv": "💎 Diamond Sparkle Jubilee Anniversary"
      },
      hi: {
        "lux-blackgold-wedding": "🖤 ब्लैक एंड गोल्ड रॉयल फॉइल विवाह",
        "lux-mandala-diwali": "✨ ब्लैक एंड गोल्ड मंडला दीपावली",
        "lux-gold-balloons-birthday": "🎈 ब्लैक एंड गोल्ड गुब्बारे लक्ज़री जन्मदिन",
        "lux-diamond-jubilee-anniv": "💎 डायमंड स्पार्कल जुबली वर्षगाँठ"
      },
      te: {
        "lux-blackgold-wedding": "🖤 బ్లాక్ & గోల్డ్ రాయల్ ఫాయిల్ వివాహం",
        "lux-mandala-diwali": "✨ బ్లాక్ & గోల్డ్ మండల దీపావళి",
        "lux-gold-balloons-birthday": "🎈 బ్లాక్ & గోల్డ్ బెలూన్స్ లగ్జరీ పుట్టినరోజు",
        "lux-diamond-jubilee-anniv": "💎 డైమండ్ స్పార్కిల్ జూబ్లీ వార్షికోత్సవం"
      },
      ml: {
        "lux-blackgold-wedding": "🖤 ബ്ലാക്ക് & ഗോൾഡ് റോയൽ ഫോയിൽ വിവാഹം",
        "lux-mandala-diwali": "✨ ബ്ലാക്ക് & ഗോൾഡ് മണ്ഡല ദീപാവലി",
        "lux-gold-balloons-birthday": "🎈 ബ്ലാക്ക് & ഗോൾഡ് ബലൂൺ ലക്ഷ്വറി ജന്മദിനം",
        "lux-diamond-jubilee-anniv": "💎 ഡയമണ്ട് സ്പാർക്കിൾ ജൂബിലി വാർഷികം"
      },
      kn: {
        "lux-blackgold-wedding": "🖤 ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ರಾಯಲ್ ಫಾಯಿಲ್ ವಿವಾಹ",
        "lux-mandala-diwali": "✨ ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಮಂಡಲ ದೀಪಾವಳಿ",
        "lux-gold-balloons-birthday": "🎈 ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಬಲೂನ್ ಲಕ್ಸುರಿ ಜನ್ಮದಿನ",
        "lux-diamond-jubilee-anniv": "💎 ಡೈಮಂಡ್ ಸ್ಪಾರ್ಕಲ್ ಜುಬಿಲಿ ವಾರ್ಷಿಕೋತ್ಸವ"
      }
    };
    ["en", "hi", "te", "ml", "kn"].forEach(function (lg) {
      if (!LABELS_I18N[lg]) LABELS_I18N[lg] = {};
      if (!LABELS_I18N[lg].templates) LABELS_I18N[lg].templates = {};
      Object.keys(LUX_TPL[lg]).forEach(function (k) { LABELS_I18N[lg].templates[k] = LUX_TPL[lg][k]; });
    });
  })();


  /* ===== Wishora 1-Tap 3D Birthday Magic & 3D Mobile Tilt/Flip (6 languages) ===== */
  (function () {
    var MAGIC_UI = {
      en: {
        magic1TapBadge: "✨ 1-TAP 3D",
        magicPhotoBannerTitle: "✨ 1-Tap Instant 3D Mode",
        magicPhotoBannerDesc: "Just add your photo — Wishora places it automatically in 3D!",
        magicQuickDlBtn: "⬇ Download HD",
        magicQuickTiltBtn: "📱 3D Tilt View",
        btn3dTiltFlip: "📱 3D Tilt & Flip",
        cinemaTiltBtn: "📱 3D Tilt",
        tiltModalBadge: "WISHORA · 3D MOBILE TILT & FLIP",
        tiltModeTextFront: "✨ Text Front · Photo Behind",
        tiltModePhotoFront: "🧑 Photo Pop-Out · Text Behind",
        tiltModeFlipCard: "🔄 3D Flip Card",
        tiltEnableGyro: "📱 Enable Phone Tilt",
        tiltGyroActive: "📱 Phone Tilt Active — Tilt Your Phone!",
        tiltFlipBtn: "🔄 Flip Card",
        tiltShareBtn: "🔗 Copy 3D Link",
        tiltCopied: "✓ 3D Tilt link copied!",
        tiltHint: "Tilt your phone or drag to experience live 3D depth",
        tiltFlipHint: "Tap card or Flip Card to reveal photo & birthday wish",
        tiltDrag360Hint: "👆 Drag 360° to turn front & back",
        tiltFrontCue: "TAP TO FLIP ↻",
        tiltBackLabel: "WITH LOVE",
        tiltDownloadVideoBtn: "🎬 Download 3D Tilt Video",
        tiltShareWaBtn: "💬 Share on WhatsApp",
        tiltRecording: "Recording 3D Tilt...",
        tiltVideoReady: "✓ 3D Tilt video downloaded!",
        tiltDownloadGifBtn: "🎞️ Download 3D Tilt GIF",
        tiltGifBusy: "Creating 3D Tilt GIF...",
        tiltGifReady: "✓ Looping 3D Tilt GIF downloaded! Send on WhatsApp — it tilts automatically!",
        tiltCreatingLink: "Creating 3D share link..."
      },
      ta: {
        magic1TapBadge: "✨ 1-TAP 3D",
        magicPhotoBannerTitle: "✨ 1-Tap உடனடி 3D முறை",
        magicPhotoBannerDesc: "உங்கள் புகைப்படத்தை மட்டும் சேருங்கள் — Wishora தானாகவே 3D-இல் அழகாகப் பொருத்தும்!",
        magicQuickDlBtn: "⬇ HD பதிவிறக்கு",
        magicQuickTiltBtn: "📱 3D சாய்வு காட்சி",
        btn3dTiltFlip: "📱 3D சாய்வு & திருப்பு",
        cinemaTiltBtn: "📱 3D சாய்வு",
        tiltModalBadge: "WISHORA · 3D மொபைல் சாய்வு & திருப்பு",
        tiltModeTextFront: "✨ எழுத்து முன் · படம் பின்",
        tiltModePhotoFront: "🧑 படம் முன் · எழுத்து பின்",
        tiltModeFlipCard: "🔄 3D திருப்பு அட்டை",
        tiltEnableGyro: "📱 மொபைல் சாய்வை இயக்கு",
        tiltGyroActive: "📱 சாய்வு இயங்கியது — மொபைலை அசையுங்கள்!",
        tiltFlipBtn: "🔄 அட்டையைத் திருப்பு",
        tiltShareBtn: "🔗 3D இணைப்பை நகலெடு",
        tiltCopied: "✓ 3D இணைப்பு நகலெடுக்கப்பட்டது!",
        tiltHint: "மொபைலைச் சாய்த்தோ விரலால் நகர்த்தியோ 3D ஆழத்தை உணருங்கள்",
        tiltFlipHint: "பின்பக்கப் புகைப்படத்தையும் வாழ்த்தையும் பார்க்க அட்டையைத் தொடவும்",
        tiltDrag360Hint: "👆 விரலால் 360° சுழற்றி முன் & பின் பக்கம் பாருங்கள்",
        tiltFrontCue: "திருப்பத் தொடவும் ↻",
        tiltBackLabel: "அன்புடன்",
        tiltDownloadVideoBtn: "🎬 3D சாய்வு வீடியோ பதிவிறக்கு",
        tiltShareWaBtn: "💬 வாட்ஸ்அப்பில் பகிர்",
        tiltRecording: "3D சாய்வு பதிவு செய்கிறது...",
        tiltVideoReady: "✓ 3D சாய்வு வீடியோ பதிவிறக்கப்பட்டது!",
        tiltDownloadGifBtn: "🎞️ 3D சாய்வு GIF பதிவிறக்கு",
        tiltGifBusy: "3D சாய்வு GIF உருவாக்குகிறது...",
        tiltGifReady: "✓ 3D சாய்வு GIF பதிவிறக்கப்பட்டது! வாட்ஸ்அப்பில் அனுப்பினால் தானாகவே சாயும்!",
        tiltCreatingLink: "3D இணைப்பு உருவாக்குகிறது..."
      },
      hi: {
        magic1TapBadge: "✨ 1-TAP 3D",
        magicPhotoBannerTitle: "✨ 1-टैप इंस्टेंट 3D मोड",
        magicPhotoBannerDesc: "बस अपनी फ़ोटो जोड़ें — Wishora इसे अपने आप 3D में सेट कर देगा!",
        magicQuickDlBtn: "⬇ HD डाउनलोड",
        magicQuickTiltBtn: "📱 3D टिल्ट व्यू",
        btn3dTiltFlip: "📱 3D टिल्ट और फ्लिप",
        cinemaTiltBtn: "📱 3D टिल्ट",
        tiltModalBadge: "WISHORA · 3D मोबाइल टिल्ट और फ्लिप",
        tiltModeTextFront: "✨ टेक्स्ट आगे · फ़ोटो पीछे",
        tiltModePhotoFront: "🧑 फ़ोटो आगे · टेक्स्ट पीछे",
        tiltModeFlipCard: "🔄 3D फ्लिप कार्ड",
        tiltEnableGyro: "📱 फ़ोन टिल्ट चालू करें",
        tiltGyroActive: "📱 फ़ोन टिल्ट चालू — फ़ोन हिलाएं!",
        tiltFlipBtn: "🔄 कार्ड पलटें",
        tiltShareBtn: "🔗 3D लिंक कॉपी करें",
        tiltCopied: "✓ 3D लिंक कॉपी हो गया!",
        tiltHint: "लाइव 3D गहराई देखने के लिए फ़ोन झुकाएं या स्वाइप करें",
        tiltFlipHint: "पीछे फ़ोटो और शुभकामना देखने के लिए कार्ड पर टैप करें",
        tiltDrag360Hint: "👆 उंगली से 360° घुमाकर आगे और पीछे का हिस्सा देखें",
        tiltFrontCue: "पलटने के लिए टैप करें ↻",
        tiltBackLabel: "सप्रेम",
        tiltDownloadVideoBtn: "🎬 3D टिल्ट वीडियो डाउनलोड",
        tiltShareWaBtn: "💬 व्हाट्सऐप पर शेयर करें",
        tiltRecording: "3D टिल्ट रिकॉर्ड हो रहा है...",
        tiltVideoReady: "✓ 3D टिल्ट वीडियो डाउनलोड हो गया!",
        tiltDownloadGifBtn: "🎞️ 3D टिल्ट GIF डाउनलोड",
        tiltGifBusy: "3D टिल्ट GIF बन रहा है...",
        tiltGifReady: "✓ लूपिंग 3D टिल्ट GIF डाउनलोड हो गया! WhatsApp पर भेजें!",
        tiltCreatingLink: "3D लिंक बन रहा है..."
      },
      te: {
        magic1TapBadge: "✨ 1-TAP 3D",
        magicPhotoBannerTitle: "✨ 1-ట్యాప్ ఇన్‌స్టంట్ 3D మోడ్",
        magicPhotoBannerDesc: "మీ ఫోటోను మాత్రమే జోడించండి — Wishora ఆటోమేటిక్‌గా 3Dలో సెట్ చేస్తుంది!",
        magicQuickDlBtn: "⬇ HD డౌన్‌లోడ్",
        magicQuickTiltBtn: "📱 3D టిల్ట్ వ్యూ",
        btn3dTiltFlip: "📱 3D టిల్ట్ & ఫ్లిప్",
        cinemaTiltBtn: "📱 3D టిల్ట్",
        tiltModalBadge: "WISHORA · 3D మొబైల్ టిల్ట్ & ఫ్లిప్",
        tiltModeTextFront: "✨ టెక్స్ట్ ముందు · ఫోటో వెనుక",
        tiltModePhotoFront: "🧑 ఫోటో ముందు · టెక్స్ట్ వెనుక",
        tiltModeFlipCard: "🔄 3D ఫ్లిప్ కార్డ్",
        tiltEnableGyro: "📱 ఫోన్ టిల్ట్ ఆన్ చేయండి",
        tiltGyroActive: "📱 ఫోన్ టిల్ట్ ఆన్ — ఫోన్ వంచండి!",
        tiltFlipBtn: "🔄 కార్డ్ తిప్పండి",
        tiltShareBtn: "🔗 3D లింక్ కాపీ",
        tiltCopied: "✓ 3D లింక్ కాపీ అయింది!",
        tiltHint: "లైవ్ 3D డెప్త్ కోసం ఫోన్ వంచండి లేదా వేలితో కదపండి",
        tiltFlipHint: "వెనుక ఫోటో మరియు శుభాకాంక్ష కోసం కార్డ్‌ను తాకండి",
        tiltDrag360Hint: "👆 వేలితో 360° తిప్పి ముందు & వెనుక భాగం చూడండి",
        tiltFrontCue: "తిప్పడానికి తాకండి ↻",
        tiltBackLabel: "ప్రేమతో",
        tiltDownloadVideoBtn: "🎬 3D టిల్ట్ వీడియో డౌన్‌లోడ్",
        tiltShareWaBtn: "💬 వాట్సాప్‌లో షేర్ చేయండి",
        tiltRecording: "3D టిల్ట్ రికార్డ్ అవుతోంది...",
        tiltVideoReady: "✓ 3D టిల్ట్ వీడియో డౌన్‌లోడ్ అయింది!",
        tiltDownloadGifBtn: "🎞️ 3D టిల్ట్ GIF డౌన్‌లోడ్",
        tiltGifBusy: "3D టిల్ట్ GIF తయారవుతోంది...",
        tiltGifReady: "✓ 3D టిల్ట్ GIF డౌన్‌లోడ్ అయింది! వాట్సాప్‌లో పంపండి!",
        tiltCreatingLink: "3D లింక్ తయారవుతోంది..."
      },
      ml: {
        magic1TapBadge: "✨ 1-TAP 3D",
        magicPhotoBannerTitle: "✨ 1-ടാപ്പ് ഇൻസ്റ്റന്റ് 3D മോഡ്",
        magicPhotoBannerDesc: "നിങ്ങളുടെ ഫോട്ടോ മാത്രം ചേർക്കുക — Wishora സ്വയമേവ 3D-യിൽ ക്രമീകരിക്കും!",
        magicQuickDlBtn: "⬇ HD ഡൗൺലോഡ്",
        magicQuickTiltBtn: "📱 3D ടിൽറ്റ് വ്യൂ",
        btn3dTiltFlip: "📱 3D ടിൽറ്റ് & ഫ്ലിപ്പ്",
        cinemaTiltBtn: "📱 3D ടിൽറ്റ്",
        tiltModalBadge: "WISHORA · 3D മൊബൈൽ ടിൽറ്റ് & ഫ്ലിപ്പ്",
        tiltModeTextFront: "✨ എഴുത്ത് മുന്നിൽ · ഫോട്ടോ പിന്നിൽ",
        tiltModePhotoFront: "🧑 ഫോട്ടോ മുന്നിൽ · എഴുത്ത് പിന്നിൽ",
        tiltModeFlipCard: "🔄 3D ഫ്ലിപ്പ് കാർഡ്",
        tiltEnableGyro: "📱 ഫോൺ ടിൽറ്റ് ഓൺ ചെയ്യുക",
        tiltGyroActive: "📱 ഫോൺ ടിൽറ്റ് ഓൺ — ഫോൺ ചരിക്കൂ!",
        tiltFlipBtn: "🔄 കാർഡ് മറിക്കുക",
        tiltShareBtn: "🔗 3D ലിങ്ക് കോപ്പി",
        tiltCopied: "✓ 3D ലിങ്ക് കോപ്പി ചെയ്തു!",
        tiltHint: "ലൈവ് 3D ആഴം കാണാൻ ഫോൺ ചരിക്കുകയോ ഡ്രാഗ് ചെയ്യുകയോ ചെയ്യുക",
        tiltFlipHint: "പിൻവശത്തെ ഫോട്ടോയും ആശംസയും കാണാൻ കാർഡിൽ തൊടുക",
        tiltDrag360Hint: "👆 വിരൽ കൊണ്ട് 360° തിരിച്ച് മുൻവശവും പിൻവശവും കാണൂ",
        tiltFrontCue: "മറിക്കാൻ തൊടുക ↻",
        tiltBackLabel: "സ്നേഹത്തോടെ",
        tiltDownloadVideoBtn: "🎬 3D ടിൽറ്റ് വീഡിയോ ഡൗൺലോഡ്",
        tiltShareWaBtn: "💬 വാട്സ്ആപ്പിൽ ഷെയർ ചെയ്യൂ",
        tiltRecording: "3D ടിൽറ്റ് റെക്കോർഡ് ചെയ്യുന്നു...",
        tiltVideoReady: "✓ 3D ടിൽറ്റ് വീഡിയോ ഡൗൺലോഡ് ആയി!",
        tiltDownloadGifBtn: "🎞️ 3D ടിൽറ്റ് GIF ഡൗൺലോഡ്",
        tiltGifBusy: "3D ടിൽറ്റ് GIF തയ്യാറാക്കുന്നു...",
        tiltGifReady: "✓ 3D ടിൽറ്റ് GIF ഡൗൺലോഡ് ആയി! വാട്സ്ആപ്പിൽ അയക്കൂ!",
        tiltCreatingLink: "3D ലിങ്ക് തയ്യാറാക്കുന്നു..."
      },
      kn: {
        magic1TapBadge: "✨ 1-TAP 3D",
        magicPhotoBannerTitle: "✨ 1-ಟ್ಯಾಪ್ ಇನ್‌ಸ್ಟಂಟ್ 3D ಮೋಡ್",
        magicPhotoBannerDesc: "ನಿಮ್ಮ ಫೋಟೋ ಮಾತ್ರ ಸೇರಿಸಿ — Wishora ತಾನಾಗಿಯೇ 3D ನಲ್ಲಿ ಸುಂದರವಾಗಿ ಜೋಡಿಸುತ್ತದೆ!",
        magicQuickDlBtn: "⬇ HD ಡೌನ್‌ಲೋಡ್",
        magicQuickTiltBtn: "📱 3D ಟಿಲ್ಟ್ ವೀಕ್ಷಣೆ",
        btn3dTiltFlip: "📱 3D ಟಿಲ್ಟ್ & ಫ್ಲಿಪ್",
        cinemaTiltBtn: "📱 3D ಟಿಲ್ಟ್",
        tiltModalBadge: "WISHORA · 3D ಮೊಬೈಲ್ ಟಿಲ್ಟ್ & ಫ್ಲಿಪ್",
        tiltModeTextFront: "✨ ಪಠ್ಯ ಮುಂದೆ · ಫೋಟೋ ಹಿಂದೆ",
        tiltModePhotoFront: "🧑 ಫೋಟೋ ಮುಂದೆ · ಪಠ್ಯ ಹಿಂದೆ",
        tiltModeFlipCard: "🔄 3D ಫ್ಲಿಪ್ ಕಾರ್ಡ್",
        tiltEnableGyro: "📱 ಫೋನ್ ಟಿಲ್ಟ್ ಆನ್ ಮಾಡಿ",
        tiltGyroActive: "📱 ಫೋನ್ ಟಿಲ್ಟ್ ಆನ್ — ಫೋನ್ ಓರೆಯಾಗಿಸಿ!",
        tiltFlipBtn: "🔄 ಕಾರ್ಡ್ ತಿರುಗಿಸಿ",
        tiltShareBtn: "🔗 3D ಲಿಂಕ್ ಕಾಪಿ",
        tiltCopied: "✓ 3D ಲಿಂಕ್ ಕಾಪಿ ಆಗಿದೆ!",
        tiltHint: "ಲೈವ್ 3D ಆಳಕ್ಕಾಗಿ ಫೋನ್ ಓರೆಯಾಗಿಸಿ ಅಥವಾ ಬೆರಳಿನಿಂದ ಎಳೆಯಿರಿ",
        tiltFlipHint: "ಹಿಂಭಾಗದ ಫೋಟೋ ಮತ್ತು ಶುಭಾಶಯ ನೋಡಲು ಕಾರ್ಡ್ ಒತ್ತಿರಿ",
        tiltDrag360Hint: "👆 ಬೆರಳಿನಿಂದ 360° ತಿರುಗಿಸಿ ಮುಂಭಾಗ ಮತ್ತು ಹಿಂಭಾಗ ನೋಡಿ",
        tiltFrontCue: "ತಿರುಗಿಸಲು ಒತ್ತಿರಿ ↻",
        tiltBackLabel: "ಪ್ರೀತಿಯಿಂದ",
        tiltDownloadVideoBtn: "🎬 3D ಟಿಲ್ಟ್ ವೀಡಿಯೊ ಡೌನ್‌ಲೋಡ್",
        tiltShareWaBtn: "💬 ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ",
        tiltRecording: "3D ಟಿಲ್ಟ್ ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ...",
        tiltVideoReady: "✓ 3D ಟಿಲ್ಟ್ ವೀಡಿಯೊ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ!",
        tiltDownloadGifBtn: "🎞️ 3D ಟಿಲ್ಟ್ GIF ಡೌನ್‌ಲೋಡ್",
        tiltGifBusy: "3D ಟಿಲ್ಟ್ GIF ತಯಾರಾಗುತ್ತಿದೆ...",
        tiltGifReady: "✓ 3D ಟಿಲ್ಟ್ GIF ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ! ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ!",
        tiltCreatingLink: "3D ಲಿಂಕ್ ತಯಾರಾಗುತ್ತಿದೆ..."
      }
    };
    Object.keys(MAGIC_UI).forEach(function (lg) {
      if (!UI[lg]) return;
      Object.keys(MAGIC_UI[lg]).forEach(function (k) { UI[lg][k] = MAGIC_UI[lg][k]; });
    });
    var MAGIC_TPL = {
      en: {
        "magic-bday-sculptural": "🎂 3D Sculptural Luxury Birthday",
        "magic-bday-holographic": "✨ 3D Holographic Chrome Birthday"
      },
      ta: {
        "magic-bday-sculptural": "🎂 3D சிற்ப ஆடம்பர பிறந்தநாள்",
        "magic-bday-holographic": "✨ 3D ஹாலோகிராபிக் குரோம் பிறந்தநாள்"
      },
      hi: {
        "magic-bday-sculptural": "🎂 3D स्कल्पचरल लक्ज़री जन्मदिन",
        "magic-bday-holographic": "✨ 3D होलोग्राफिक क्रोम जन्मदिन"
      },
      te: {
        "magic-bday-sculptural": "🎂 3D స్కల్ప్చరల్ లగ్జరీ పుట్టినరోజు",
        "magic-bday-holographic": "✨ 3D హోలోగ్రాఫిక్ క్రోమ్ పుట్టినరోజు"
      },
      ml: {
        "magic-bday-sculptural": "🎂 3D സ്കൾപ്ചറൽ ലക്ഷ്വറി ജന്മദിനം",
        "magic-bday-holographic": "✨ 3D ഹോളോഗ്രാഫിക് ക്രോം ജന്മദിനം"
      },
      kn: {
        "magic-bday-sculptural": "🎂 3D ಸ್ಕಲ್ಪ್ಚರಲ್ ಲಕ್ಸುರಿ ಜನ್ಮದಿನ",
        "magic-bday-holographic": "✨ 3D ಹಾಲೋಗ್ರಾಫಿಕ್ ಕ್ರೋಮ್ ಜನ್ಮದಿನ"
      }
    };
    ["en", "ta", "hi", "te", "ml", "kn"].forEach(function (lg) {
      if (!LABELS_I18N[lg]) LABELS_I18N[lg] = {};
      if (!LABELS_I18N[lg].templates) LABELS_I18N[lg].templates = {};
      Object.keys(MAGIC_TPL[lg]).forEach(function (k) { LABELS_I18N[lg].templates[k] = MAGIC_TPL[lg][k]; });
    });
  })();


  /* ===== Wishora Simple 3-Tap UX & 12 Real 3D Studio Art Templates (6 languages) ===== */
  (function () {
    var SIMPLE_UI = {
      en: {
        galleryTitle: "Pick a 3D Template",
        gallerySub: "Tap any design → Add your photo → Download HD or Share on WhatsApp",
        studioTitle: "Create Your Card",
        catAll: "✨ All 3D",
        catBirthday: "🎂 Birthday",
        catWedding: "💍 Wedding",
        catAnniversary: "💎 Anniversary",
        catDiwali: "🪔 Diwali",
        catPongal: "🌾 Pongal",
        catNaming: "👶 Naming",
        catHousewarming: "🏠 Housewarming",
        catNewyear: "🎆 New Year",
        catChristmas: "🎄 Christmas",
        moreClassicTemplates: "✦ More Classic Templates",
        simpleNameLbl: "Name (Optional)",
        simpleWishLbl: "Short Wish (Optional)",
        simpleDownloadHd: "⬇ Download HD",
        simpleShareWa: "✨ Share Interactive 3D Link (WhatsApp)",
        customizeMoreSummary: "⚙ Customize More (3D Text Style, Event Details, Music, Video/GIF, All Templates)",
        simpleChangeTpl: "← Change Template",
        simpleSampleToggle: "Or try a sample photo"
      },
      ta: {
        galleryTitle: "3D டெம்ப்ளேட்டைத் தேர்ந்தெடுக்கவும்",
        gallerySub: "பிடித்த டெம்ப்ளேட்டைத் தொடுங்கள் → போட்டோ சேருங்கள் → HD பதிவிறக்கம் / WhatsApp பகிர்வு",
        studioTitle: "உங்கள் கார்டை உருவாக்குங்கள்",
        catAll: "✨ அனைத்தும் 3D",
        catBirthday: "🎂 பிறந்தநாள்",
        catWedding: "💍 திருமணம்",
        catAnniversary: "💎 திருமண நாள்",
        catDiwali: "🪔 தீபாவளி",
        catPongal: "🌾 பொங்கல்",
        catNaming: "👶 பெயர் சூட்டு",
        catHousewarming: "🏠 வீடு புகுவிழா",
        catNewyear: "🎆 புத்தாண்டு",
        catChristmas: "🎄 கிறிஸ்துமஸ்",
        moreClassicTemplates: "✦ மேலும் பழைய டெம்ப்ளேட்கள்",
        simpleNameLbl: "பெயர் (விருப்பம்)",
        simpleWishLbl: "சிறிய வாழ்த்து (விருப்பம்)",
        simpleDownloadHd: "⬇ HD பதிவிறக்கு",
        simpleShareWa: "✨ 3D Link WhatsApp-ல் பகிர்",
        customizeMoreSummary: "⚙ மேலும் தனிப்பயனாக்கு (3D எழுத்து, விவரம், இசை, வீடியோ/GIF, எல்லா டெம்ப்ளேட்கள்)",
        simpleChangeTpl: "← டெம்ப்ளேட் மாற்று",
        simpleSampleToggle: "அல்லது மாதிரி போட்டோ பாருங்கள்"
      },
      hi: {
        galleryTitle: "3D टेम्पलेट चुनें",
        gallerySub: "पसंदीदा डिज़ाइन टैप करें → फ़ोटो अपलोड करें → HD डाउनलोड या WhatsApp शेयर",
        studioTitle: "अपना कार्ड बनाएं",
        catAll: "✨ सभी 3D",
        catBirthday: "🎂 जन्मदिन",
        catWedding: "💍 शादी",
        catAnniversary: "💎 सालगिरह",
        catDiwali: "🪔 दिवाली",
        catPongal: "🌾 पोंगल",
        catNaming: "👶 नामकरण",
        catHousewarming: "🏠 गृह प्रवेश",
        catNewyear: "🎆 नव वर्ष",
        catChristmas: "🎄 क्रिसमस",
        moreClassicTemplates: "✦ और क्लासिक टेम्पलेट्स",
        simpleNameLbl: "नाम (वैकल्पिक)",
        simpleWishLbl: "संक्षिप्त शुभकामना (वैकल्पिक)",
        simpleDownloadHd: "⬇ HD डाउनलोड",
        simpleShareWa: "✨ 3D Link WhatsApp पर शेयर करें",
        customizeMoreSummary: "⚙ और कस्टमाइज़ करें (3D टेक्स्ट, विवरण, संगीत, वीडियो/GIF, सभी टेम्पलेट्स)",
        simpleChangeTpl: "← टेम्पलेट बदलें",
        simpleSampleToggle: "या सैंपल फ़ोटो आज़माएं"
      },
      te: {
        galleryTitle: "3D టెంప్లేట్ ఎంచుకోండి",
        gallerySub: "నచ్చిన డిజైన్ తాకండి → ఫోటో అప్‌లోడ్ చేయండి → HD డౌన్‌లోడ్ లేదా WhatsApp షేర్",
        studioTitle: "మీ కార్డు తయారు చేయండి",
        catAll: "✨ అన్నీ 3D",
        catBirthday: "🎂 పుట్టినరోజు",
        catWedding: "💍 పెళ్లి",
        catAnniversary: "💎 వార్షికోత్సవం",
        catDiwali: "🪔 దీపావళి",
        catPongal: "🌾 సంక్రాంతి",
        catNaming: "👶 నామకరణం",
        catHousewarming: "🏠 గృహప్రవేశం",
        catNewyear: "🎆 కొత్త సంవత్సరం",
        catChristmas: "🎄 క్రిస్మస్",
        moreClassicTemplates: "✦ మరిన్ని క్లాసిక్ టెంప్లేట్లు",
        simpleNameLbl: "పేరు (ఐచ్ఛికం)",
        simpleWishLbl: "చిన్న శుభాకాంక్ష (ఐచ్ఛికం)",
        simpleDownloadHd: "⬇ HD డౌన్‌లోడ్",
        simpleShareWa: "✨ 3D Link WhatsApp లో షేర్ చేయండి",
        customizeMoreSummary: "⚙ మరింత కస్టమైజ్ చేయండి (3D టెక్స్ట్, వివరాలు, సంగీతం, వీడియో/GIF, అన్ని టెంప్లేట్లు)",
        simpleChangeTpl: "← టెంప్లేట్ మార్చండి",
        simpleSampleToggle: "లేదా శాంపిల్ ఫోటో చూడండి"
      },
      ml: {
        galleryTitle: "3D ടെംപ്ലേറ്റ് തിരഞ്ഞെടുക്കുക",
        gallerySub: "ഇഷ്ടമുള്ള ഡിസൈൻ തൊടുക → ഫോട്ടോ ചേർക്കുക → HD ഡൗൺലോഡ് അല്ലെങ്കിൽ WhatsApp ഷെയർ",
        studioTitle: "നിങ്ങളുടെ കാർഡ് നിർമ്മിക്കുക",
        catAll: "✨ എല്ലാം 3D",
        catBirthday: "🎂 ജന്മദിനം",
        catWedding: "💍 വിവാഹം",
        catAnniversary: "💎 വാർഷികം",
        catDiwali: "🪔 ദീപാവലി",
        catPongal: "🌾 പൊങ്കൽ",
        catNaming: "👶 പേരിടൽ",
        catHousewarming: "🏠 ഗൃഹപ്രവേശം",
        catNewyear: "🎆 പുതുവത്സരം",
        catChristmas: "🎄 ക്രിസ്മസ്",
        moreClassicTemplates: "✦ കൂടുതൽ ക്ലാസിക് ടെംപ്ലേറ്റുകൾ",
        simpleNameLbl: "പേര് (ഐച്ഛികം)",
        simpleWishLbl: "ചെറിയ ആശംസ (ഐച്ഛികം)",
        simpleDownloadHd: "⬇ HD ഡൗൺലോഡ്",
        simpleShareWa: "✨ 3D Link WhatsApp-ൽ ഷെയർ ചെയ്യൂ",
        customizeMoreSummary: "⚙ കൂടുതൽ കസ്റ്റമൈസ് ചെയ്യുക (3D ടെക്സ്റ്റ്, വിശദാംശങ്ങൾ, സംഗീതം, വീഡിയോ/GIF, എല്ലാ ടെംപ്ലേറ്റുകളും)",
        simpleChangeTpl: "← ടെംപ്ലേറ്റ് മാറ്റുക",
        simpleSampleToggle: "അല്ലെങ്കിൽ സാമ്പിൾ ഫോട്ടോ നോക്കുക"
      },
      kn: {
        galleryTitle: "3D ಟೆಂಪ್ಲೇಟ್ ಆಯ್ಕೆಮಾಡಿ",
        gallerySub: "ಇಷ್ಟವಾದ ವಿನ್ಯಾಸ ಒತ್ತಿರಿ → ಫೋಟೋ ಸೇರಿಸಿ → HD ಡೌನ್‌ಲೋಡ್ ಅಥವಾ WhatsApp ಶೇರ್",
        studioTitle: "ನಿಮ್ಮ ಕಾರ್ಡ್ ರಚಿಸಿ",
        catAll: "✨ ಎಲ್ಲಾ 3D",
        catBirthday: "🎂 ಹುಟ್ಟುಹಬ್ಬ",
        catWedding: "💍 ಮದುವೆ",
        catAnniversary: "💎 ವಾರ್ಷಿಕೋತ್ಸವ",
        catDiwali: "🪔 ದೀಪಾವಳಿ",
        catPongal: "🌾 ಪೊಂಗಲ್",
        catNaming: "👶 ನಾಮಕರಣ",
        catHousewarming: "🏠 ಗೃಹಪ್ರವೇಶ",
        catNewyear: "🎆 ಹೊಸ ವರ್ಷ",
        catChristmas: "🎄 ಕ್ರಿಸ್ಮಸ್",
        moreClassicTemplates: "✦ ಇನ್ನಷ್ಟು ಕ್ಲಾಸಿಕ್ ಟೆಂಪ್ಲೇಟ್‌ಗಳು",
        simpleNameLbl: "ಹೆಸರು (ಐಚ್ಛಿಕ)",
        simpleWishLbl: "ಚಿಕ್ಕ ಶುಭಾಶಯ (ಐಚ್ಛಿಕ)",
        simpleDownloadHd: "⬇ HD ಡೌನ್‌ಲೋಡ್",
        simpleShareWa: "✨ 3D Link WhatsApp ನಲ್ಲಿ ಶೇರ್ ಮಾಡಿ",
        customizeMoreSummary: "⚙ ಇನ್ನಷ್ಟು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ (3D ಪಠ್ಯ, ವಿವರ, ಸಂಗೀತ, ವೀಡಿಯೊ/GIF, ಎಲ್ಲಾ ಟೆಂಪ್ಲೇಟ್‌ಗಳು)",
        simpleChangeTpl: "← ಟೆಂಪ್ಲೇಟ್ ಬದಲಿಸಿ",
        simpleSampleToggle: "ಅಥವಾ ಮಾದರಿ ಫೋಟೋ ನೋಡಿ"
      }
    };
    Object.keys(SIMPLE_UI).forEach(function (lg) {
      if (!UI[lg]) return;
      Object.keys(SIMPLE_UI[lg]).forEach(function (k) { UI[lg][k] = SIMPLE_UI[lg][k]; });
    });

    var ART3D_TPL = {
      en: {
        "art-wedding-blackgold": "🖤 Black & Gold Royal Foil Wedding",
        "art-wedding-palace": "🌸 Ivory & Rose-Gold Palace Wedding",
        "art-bday-goldcake": "🎂 Gold Balloons & 3D Cake Birthday",
        "art-anniv-diamond": "💎 Diamond Sparkle Jubilee Anniversary",
        "art-anniv-roses": "🌹 Romantic Velvet Roses Anniversary",
        "art-diwali-mandala": "🪔 Black & Gold Mandala Diwali",
        "art-pongal-harvest": "🌾 Grand 3D Golden Pongal Harvest",
        "art-naming-dreamy": "☁️ Dreamy 3D Pastel Clouds Naming",
        "art-housewarming-lamp": "🪔 Royal 3D Brass Lamp Housewarming",
        "art-newyear-2027": "🎆 Cinematic 3D Fireworks New Year 2027"
      },
      ta: {
        "art-wedding-blackgold": "🖤 கருப்பு & தங்க அரச திருமணம்",
        "art-wedding-palace": "🌸 தந்தம் & ரோஸ்-கோல்ட் அரண்மனை திருமணம்",
        "art-bday-goldcake": "🎂 தங்க பலூன் & 3D கேக் பிறந்தநாள்",
        "art-anniv-diamond": "💎 வைர ஒளி திருமண நாள்",
        "art-anniv-roses": "🌹 வெல்வெட் ரோஜா & மெழுகுவர்த்தி திருமண நாள்",
        "art-diwali-mandala": "🪔 கருப்பு & தங்க மண்டல தீபாவளி",
        "art-pongal-harvest": "🌾 பிரமாண்ட 3D தங்கப் பொங்கல்",
        "art-naming-dreamy": "☁️ கனவு 3D மேகங்கள் பெயர் சூட்டு",
        "art-housewarming-lamp": "🪔 3D குத்துவிளக்கு & மாவிலை வீடு புகுவிழா",
        "art-newyear-2027": "🎆 3D தங்க வாணவேடிக்கை புத்தாண்டு 2027"
      },
      hi: {
        "art-wedding-blackgold": "🖤 ब्लैक एंड गोल्ड रॉयल शादी",
        "art-wedding-palace": "🌸 आइवरी और रोज़-गोल्ड पैलेस शादी",
        "art-bday-goldcake": "🎂 गोल्ड गुब्बारे और 3D केक जन्मदिन",
        "art-anniv-diamond": "💎 डायमंड स्पार्कल जुबली सालगिरह",
        "art-anniv-roses": "🌹 वेलवेट गुलाब और कैंडललाइट सालगिरह",
        "art-diwali-mandala": "🪔 ब्लैक एंड गोल्ड मंडला दिवाली",
        "art-pongal-harvest": "🌾 भव्य 3D सुनहरा पोंगल उत्सव",
        "art-naming-dreamy": "☁️ ड्रीमी 3D पेस्टल बादल नामकरण",
        "art-housewarming-lamp": "🪔 शाही 3D पीतल दीप गृह प्रवेश",
        "art-newyear-2027": "🎆 3D सुनहरी आतिशबाज़ी नव वर्ष 2027"
      },
      te: {
        "art-wedding-blackgold": "🖤 బ్లాక్ & గోల్డ్ రాయల్ పెళ్లి",
        "art-wedding-palace": "🌸 ఐవరీ & రోజ్-గోల్డ్ ప్యాలెస్ పెళ్లి",
        "art-bday-goldcake": "🎂 గోల్డ్ బెలూన్లు & 3D కేక్ పుట్టినరోజు",
        "art-anniv-diamond": "💎 డైమండ్ స్పార్కిల్ జూబ్లీ వార్షికోత్సవం",
        "art-anniv-roses": "🌹 వెల్వెట్ గులాబీల వార్షికోత్సవం",
        "art-diwali-mandala": "🪔 బ్లాక్ & గోల్డ్ మండల దీపావళి",
        "art-pongal-harvest": "🌾 గ్రాండ్ 3D గోల్డెన్ సంక్రాంతి",
        "art-naming-dreamy": "☁️ డ్రీమీ 3D మేఘాల నామకరణం",
        "art-housewarming-lamp": "🪔 రాయల్ 3D దీపం గృహప్రవేశం",
        "art-newyear-2027": "🎆 3D గోల్డెన్ బాణసంచా కొత్త సంవత్సరం 2027"
      },
      ml: {
        "art-wedding-blackgold": "🖤 ബ്ലാക്ക് & ഗോൾഡ് റോയൽ വിവാഹം",
        "art-wedding-palace": "🌸 ഐവറി & റോസ്-ഗോൾഡ് പാലസ് വിവാഹം",
        "art-bday-goldcake": "🎂 ഗോൾഡ് ബലൂൺ & 3D കേക്ക് ജന്മദിനം",
        "art-anniv-diamond": "💎 ഡയമണ്ട് സ്പാർക്കിൾ വാർഷികം",
        "art-anniv-roses": "🌹 വെൽവെറ്റ് റോസ് കാൻഡിൽലൈറ്റ് വാർഷികം",
        "art-diwali-mandala": "🪔 ബ്ലാക്ക് & ഗോൾഡ് മണ്ഡല ദീപാവലി",
        "art-pongal-harvest": "🌾 ഗ്രാൻഡ് 3D ഗോൾഡൻ പൊങ്കൽ",
        "art-naming-dreamy": "☁️ ഡ്രീമി 3D മേഘങ്ങൾ പേരിടൽ",
        "art-housewarming-lamp": "🪔 റോയൽ 3D നിലവിളക്ക് ഗൃഹപ്രവേശം",
        "art-newyear-2027": "🎆 3D ഗോൾഡൻ വെടിക്കെട്ട് പുതുവത്സരം 2027"
      },
      kn: {
        "art-wedding-blackgold": "🖤 ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ರಾಯಲ್ ಮದುವೆ",
        "art-wedding-palace": "🌸 ಐವರಿ & ರೋಸ್-ಗೋಲ್ಡ್ ಅರಮನೆ ಮದುವೆ",
        "art-bday-goldcake": "🎂 ಗೋಲ್ಡ್ ಬಲೂನ್ & 3D ಕೇಕ್ ಹುಟ್ಟುಹಬ್ಬ",
        "art-anniv-diamond": "💎 ಡೈಮಂಡ್ ಸ್ಪಾರ್ಕಲ್ ವಾರ್ಷಿಕೋತ್ಸವ",
        "art-anniv-roses": "🌹 ವೆಲ್ವೆಟ್ ಗುಲಾಬಿ ವಾರ್ಷಿಕೋತ್ಸವ",
        "art-diwali-mandala": "🪔 ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಮಂಡಲ ದೀಪಾವಳಿ",
        "art-pongal-harvest": "🌾 ಗ್ರ್ಯಾಂಡ್ 3D ಗೋಲ್ಡನ್ ಪೊಂಗಲ್",
        "art-naming-dreamy": "☁️ ಡ್ರೀಮಿ 3D ಮೋಡಗಳ ನಾಮಕರಣ",
        "art-housewarming-lamp": "🪔 ರಾಯಲ್ 3D ದೀಪ ಗೃಹಪ್ರವೇಶ",
        "art-newyear-2027": "🎆 3D ಗೋಲ್ಡನ್ ಪಟಾಕಿ ಹೊಸ ವರ್ಷ 2027"
      }
    };
    ["en", "ta", "hi", "te", "ml", "kn"].forEach(function (lg) {
      if (!LABELS_I18N[lg]) LABELS_I18N[lg] = {};
      if (!LABELS_I18N[lg].templates) LABELS_I18N[lg].templates = {};
      Object.keys(ART3D_TPL[lg]).forEach(function (k) { LABELS_I18N[lg].templates[k] = ART3D_TPL[lg][k]; });
    });
  })();

  window.WishoraI18n = {
    t: t,
    label: label,
    sectionInfo: sectionInfo,
    occasionInfo: occasionInfo,
    defaultsFor: defaultsFor,
    applyDom: applyDom,
    initialLang: initialLang,
    DEFAULTS: DEFAULTS_I18N
  };

  /* Fantasy 3D Interactive Worlds (6 languages) */
  (function () {
    var F3D_UI = {
      en: {
        catFantasy3d: "🌌 Fantasy 3D",
        f3dDragHint: "👆 Drag to Rotate 360°",
        f3dReplayBtn: "🔄 Replay 3D",
        f3dMusicBtn: "🔊 Music",
        f3dMusicMuted: "🔇 Muted",
        simpleExport3dVideo: "🎬 Export 3D Video",
        f3dRecording: "🎬 Recording 3D Video…",
        f3dVideoReady: "✅ 3D Video ready & downloaded!",
        f3dVideoFail: "Video export unsupported in this browser — HD Snapshot works!"
      },
      ta: {
        catFantasy3d: "🌌 மாய 3D உலகம்",
        f3dDragHint: "👆 360° சுழற்ற இழுக்கவும்",
        f3dReplayBtn: "🔄 மீண்டும் இயக்கு",
        f3dMusicBtn: "🔊 இசை",
        f3dMusicMuted: "🔇 அமைதி",
        simpleExport3dVideo: "🎬 3D வீடியோ ஏற்றுமதி",
        f3dRecording: "🎬 3D வீடியோ பதிவாகிறது…",
        f3dVideoReady: "✅ 3D வீடியோ பதிவிறக்கம் ஆனது!",
        f3dVideoFail: "இந்த உலாவியில் வீடியோ பதிவு இல்லை — HD படம் பதிவிறக்கலாம்!"
      },
      hi: {
        catFantasy3d: "🌌 फैंटेसी 3D",
        f3dDragHint: "👆 360° घुमाने के लिए खींचें",
        f3dReplayBtn: "🔄 3D रीप्ले",
        f3dMusicBtn: "🔊 संगीत",
        f3dMusicMuted: "🔇 म्यूट",
        simpleExport3dVideo: "🎬 3D वीडियो एक्सपोर्ट",
        f3dRecording: "🎬 3D वीडियो रिकॉर्ड हो रहा है…",
        f3dVideoReady: "✅ 3D वीडियो डाउनलोड हो गया!",
        f3dVideoFail: "इस ब्राउज़र में वीडियो रिकॉर्डिंग समर्थित नहीं — HD स्नैपशॉट उपलब्ध है!"
      },
      te: {
        catFantasy3d: "🌌 ఫాంటసీ 3D",
        f3dDragHint: "👆 360° తిప్పడానికి లాగండి",
        f3dReplayBtn: "🔄 3D రీప్లే",
        f3dMusicBtn: "🔊 సంగీతం",
        f3dMusicMuted: "🔇 మ్యూట్",
        simpleExport3dVideo: "🎬 3D వీడియో ఎక్స్‌పోర్ట్",
        f3dRecording: "🎬 3D వీడియో రికార్డ్ అవుతోంది…",
        f3dVideoReady: "✅ 3D వీడియో డౌన్‌లోడ్ అయింది!",
        f3dVideoFail: "ఈ బ్రౌజర్‌లో వీడియో సపోర్ట్ లేదు — HD ఫోటో డౌన్‌లోడ్ చేసుకోండి!"
      },
      ml: {
        catFantasy3d: "🌌 ഫാന്റസി 3D",
        f3dDragHint: "👆 360° തിരിക്കാൻ വലിക്കുക",
        f3dReplayBtn: "🔄 3D റീപ്ലേ",
        f3dMusicBtn: "🔊 സംഗീതം",
        f3dMusicMuted: "🔇 മ്യൂട്ട്",
        simpleExport3dVideo: "🎬 3D വീഡിയോ എക്സ്പോർട്ട്",
        f3dRecording: "🎬 3D വീഡിയോ റെക്കോർഡ് ചെയ്യുന്നു…",
        f3dVideoReady: "✅ 3D വീഡിയോ ഡൗൺലോഡ് ആയി!",
        f3dVideoFail: "ഈ ബ്രൗസറിൽ വീഡിയോ റെക്കോർഡിംഗ് ഇല്ല — HD ഫോട്ടോ ഡൗൺലോഡ് ചെയ്യാം!"
      },
      kn: {
        catFantasy3d: "🌌 ಫ್ಯಾಂಟಸಿ 3D",
        f3dDragHint: "👆 360° ತಿರುಗಿಸಲು ಎಳೆಯಿರಿ",
        f3dReplayBtn: "🔄 3D ರಿಪ್ಲೇ",
        f3dMusicBtn: "🔊 ಸಂಗೀತ",
        f3dMusicMuted: "🔇 ಮ್ಯೂಟ್",
        simpleExport3dVideo: "🎬 3D ವೀಡಿಯೊ ಎಕ್ಸ್‌ಪೋರ್ಟ್",
        f3dRecording: "🎬 3D ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ…",
        f3dVideoReady: "✅ 3D ವೀಡಿಯೊ ಡೌನ್‌ಲೋಡ್ ಆಯಿತು!",
        f3dVideoFail: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ವೀಡಿಯೊ ರೆಕಾರ್ಡಿಂಗ್ ಇಲ್ಲ — HD ಫೋಟೋ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ!"
      }
    };
    var F3D_TPLS = {
      en: {
        "fantasy-neon-christmas": "🎄 3D Neon Spiral Christmas",
        "fantasy-neon-newyear": "🎆 3D Neon Spiral 2027",
        "fantasy-magical-portal": "Magical Portal",
        "fantasy-floating-universe": "Floating Universe",
        "fantasy-crystal-lotus": "Crystal Lotus",
        "fantasy-crystal-universe": "Crystal Universe"
      },
      ta: {
        "fantasy-neon-christmas": "🎄 3D நியான் கிறிஸ்துமஸ் (Neon Spiral)",
        "fantasy-neon-newyear": "🎆 3D நியான் புத்தாண்டு 2027",
        "fantasy-magical-portal": "மாய வாசல் (Magical Portal)",
        "fantasy-floating-universe": "மிதக்கும் உலகம் (Floating Universe)",
        "fantasy-crystal-lotus": "படிகத் தாமரை (Crystal Lotus)",
        "fantasy-crystal-universe": "கண்ணாடி உலகம் (Crystal Universe)"
      },
      hi: {
        "fantasy-neon-christmas": "🎄 3D नियॉन स्पाइरल क्रिसमस",
        "fantasy-neon-newyear": "🎆 3D नियॉन स्पाइरल 2027",
        "fantasy-magical-portal": "मैजिकल पोर्टल",
        "fantasy-floating-universe": "फ्लोटिंग यूनिवर्स",
        "fantasy-crystal-lotus": "क्रिस्टल लोटस",
        "fantasy-crystal-universe": "क्रिस्टल यूनिवर्स"
      },
      te: {
        "fantasy-neon-christmas": "🎄 3D నియాన్ స్పైరల్ క్రిస్మస్",
        "fantasy-neon-newyear": "🎆 3D నియాన్ స్పైరల్ 2027",
        "fantasy-magical-portal": "మ్యాజికల్ పోర్టల్",
        "fantasy-floating-universe": "ఫ్లోటింగ్ యూనివర్స్",
        "fantasy-crystal-lotus": "క్రిస్టల్ లోటస్",
        "fantasy-crystal-universe": "క్రిస్టల్ యూనివర్స్"
      },
      ml: {
        "fantasy-neon-christmas": "🎄 3D നിയോൺ സ്പൈറൽ ക്രിസ്മസ്",
        "fantasy-neon-newyear": "🎆 3D നിയോൺ സ്പൈറൽ 2027",
        "fantasy-magical-portal": "മാജിക്കൽ പോർട്ടൽ",
        "fantasy-floating-universe": "ഫ്ലോട്ടിംഗ് യൂണിവേഴ്സ്",
        "fantasy-crystal-lotus": "ക്രിസ്റ്റൽ ലോട്ടസ്",
        "fantasy-crystal-universe": "ക്രിസ്റ്റൽ യൂണിവേഴ്സ്"
      },
      kn: {
        "fantasy-neon-christmas": "🎄 3D ನಿಯಾನ್ ಸ್ಪೈರಲ್ ಕ್ರಿಸ್ಮಸ್",
        "fantasy-neon-newyear": "🎆 3D ನಿಯಾನ್ ಸ್ಪೈರಲ್ 2027",
        "fantasy-magical-portal": "ಮ್ಯಾಜಿಕಲ್ ಪೋರ್ಟಲ್",
        "fantasy-floating-universe": "ಫ್ಲೋಟಿಂಗ್ ಯೂನಿವರ್ಸ್",
        "fantasy-crystal-lotus": "ಕ್ರಿಸ್ಟಲ್ ಲೋಟಸ್",
        "fantasy-crystal-universe": "ಕ್ರಿಸ್ಟಲ್ ಯೂನಿವರ್ಸ್"
      }
    };
    Object.keys(F3D_UI).forEach(function (lang) {
      if (!UI[lang]) return;
      Object.keys(F3D_UI[lang]).forEach(function (k) { UI[lang][k] = F3D_UI[lang][k]; });
    });
    Object.keys(F3D_TPLS).forEach(function (lang) {
      if (!LABELS_I18N[lang]) LABELS_I18N[lang] = {};
      if (!LABELS_I18N[lang].templates) LABELS_I18N[lang].templates = {};
      Object.keys(F3D_TPLS[lang]).forEach(function (k) { LABELS_I18N[lang].templates[k] = F3D_TPLS[lang][k]; });
    });
  })();

  /* ===== Studio 3D Photorealistic Templates (6 languages, Dec 25 2026) ===== */
  (function () {
    var STUDIO_TPL_NAMES = {
      en: {
        "pongal-golden-harvest": "🌾 Royal Golden Pongal Harvest 3D",
        "pongal-temple-lamp": "🪔 Temple Lamp & Banana Leaf Pongal 3D",
        "wedding-royal-mandapam": "💍 Royal South Indian Temple Wedding 3D",
        "wedding-palace-reception": "👑 Grand Palace Velvet & Gold Reception 3D",
        "diwali-golden-diya": "🪔 Grand Golden Diya & Rangoli Diwali 3D",
        "diwali-palace-fireworks": "🎆 Royal Palace Fireworks & Lantern Diwali 3D",
        "birthday-luxury-gold": "🎂 Luxury Gold & Velvet Birthday 3D",
        "anniversary-candlelight-roses": "🌹 Romantic Candlelight Roses Anniversary 3D"
      },
      ta: {
        "pongal-golden-harvest": "🌾 தங்கப் பொங்கல் அறுவடை 3D",
        "pongal-temple-lamp": "🪔 குத்துவிளக்கு & வாழை இலை பொங்கல் 3D",
        "wedding-royal-mandapam": "💍 தென்னிந்திய கோவில் திருமண மண்டபம் 3D",
        "wedding-palace-reception": "👑 அரச அரண்மனை திருமண வரவேற்பு 3D",
        "diwali-golden-diya": "🪔 தங்க தீபம் & ரங்கோலி தீபாவளி 3D",
        "diwali-palace-fireworks": "🎆 அரண்மனை வாணவேடிக்கை தீபாவளி 3D",
        "birthday-luxury-gold": "🎂 தங்க வெல்வெட் பிறந்தநாள் 3D",
        "anniversary-candlelight-roses": "🌹 ரோஜா & மெழுகுவர்த்தி திருமண நாள் 3D"
      },
      hi: {
        "pongal-golden-harvest": "🌾 शाही स्वर्ण पोंगल 3D",
        "pongal-temple-lamp": "🪔 मंदिर दीप और केला पत्ता पोंगल 3D",
        "wedding-royal-mandapam": "💍 शाही दक्षिण भारतीय विवाह मंडपम 3D",
        "wedding-palace-reception": "👑 भव्य राजमहल वेडिंग रिसेप्शन 3D",
        "diwali-golden-diya": "🪔 स्वर्ण दीया और रंगोली दीपावली 3D",
        "diwali-palace-fireworks": "🎆 शाही महल आतिशबाजी दीपावली 3D",
        "birthday-luxury-gold": "🎂 लग्जरी गोल्ड और वेलवेट जन्मदिन 3D",
        "anniversary-candlelight-roses": "🌹 रोमांटिक गुलाब और कैंडल एनिवर्सरी 3D"
      },
      te: {
        "pongal-golden-harvest": "🌾 రాయల్ గోల్డెన్ సంక్రాంతి 3D",
        "pongal-temple-lamp": "🪔 దేవాలయ దీపం & అరటి ఆకు పొంగల్ 3D",
        "wedding-royal-mandapam": "💍 రాయల్ టెంపుల్ వివాహ మండపం 3D",
        "wedding-palace-reception": "👑 గ్రాండ్ ప్యాలెస్ రిసెప్షన్ 3D",
        "diwali-golden-diya": "🪔 స్వర్ణ దీపం & రంగోలి దీపావళి 3D",
        "diwali-palace-fireworks": "🎆 రాయల్ ప్యాలెస్ బాణసంచా దీపావళి 3D",
        "birthday-luxury-gold": "🎂 లగ్జరీ గోల్డ్ & వెల్వెట్ పుట్టినరోజు 3D",
        "anniversary-candlelight-roses": "🌹 రొమాంటిక్ రోజెస్ పెళ్లిరోజు 3D"
      },
      ml: {
        "pongal-golden-harvest": "🌾 റോയൽ ഗോൾഡൻ പൊങ്കൽ 3D",
        "pongal-temple-lamp": "🪔 നിലവിളക്ക് & വാഴയില പൊങ്കൽ 3D",
        "wedding-royal-mandapam": "💍 റോയൽ ടെമ്പിൾ വിവാഹ മണ്ഡപം 3D",
        "wedding-palace-reception": "👑 ഗ്രാൻഡ് പാലസ് വിവാഹ റിസപ്ഷൻ 3D",
        "diwali-golden-diya": "🪔 സ്വർണ ദീപം & രംഗോലി ദീപാവലി 3D",
        "diwali-palace-fireworks": "🎆 റോയൽ പാലസ് വെടിക്കെട്ട് ദീപാവലി 3D",
        "birthday-luxury-gold": "🎂 ലക്ഷ്വറി ഗോൾഡ് & വെൽവെറ്റ് പിറന്നാൾ 3D",
        "anniversary-candlelight-roses": "🌹 റൊമാന്റിക് റോസ് വിവാഹ വാർഷികം 3D"
      },
      kn: {
        "pongal-golden-harvest": "🌾 ರಾಯಲ್ ಗೋಲ್ಡನ್ ಪೊಂಗಲ್ 3D",
        "pongal-temple-lamp": "🪔 ದೀಪ ಮತ್ತು ಬಾಳೆ ಎಲೆ ಪೊಂಗಲ್ 3D",
        "wedding-royal-mandapam": "💍 ರಾಯಲ್ ಟೆಂಪಲ್ ವಿವಾಹ ಮಂಟಪ 3D",
        "wedding-palace-reception": "👑 ಗ್ರ್ಯಾಂಡ್ ಪ್ಯಾಲೇಸ್ ರಿಸೆಪ್ಷನ್ 3D",
        "diwali-golden-diya": "🪔 ಚಿನ್ನದ ದೀಪ ಮತ್ತು ರಂಗೋಲಿ ದೀಪಾವಳಿ 3D",
        "diwali-palace-fireworks": "🎆 ರಾಯಲ್ ಪ್ಯಾಲೇಸ್ ಪಟಾಕಿ ದೀಪಾವಳಿ 3D",
        "birthday-luxury-gold": "🎂 ಲಕ್ಸುರಿ ಗೋಲ್ಡ್ ಹುಟ್ಟುಹಬ್ಬ 3D",
        "anniversary-candlelight-roses": "🌹 ರೊಮ್ಯಾಂಟಿಕ್ ಗುಲಾಬಿ ವಾರ್ಷಿಕೋತ್ಸವ 3D"
      }
    };
    Object.keys(STUDIO_TPL_NAMES).forEach(function (lg) {
      if (!LABELS_I18N[lg]) LABELS_I18N[lg] = { templates: {} };
      if (!LABELS_I18N[lg].templates) LABELS_I18N[lg].templates = {};
      var src = STUDIO_TPL_NAMES[lg];
      Object.keys(src).forEach(function (id) { LABELS_I18N[lg].templates[id] = src[id]; });
    });
  })();


  /* ===== Smart Invitation Pack (6 languages, Dec 25 2026) ===== */
  (function () {
    var SMART_INV_UI = {
      en: {
        smartInviteTitle: "📍 Smart Invitation Details",
        smartInviteSub: "Map · Countdown · RSVP · 3D Back",
        invDateLbl: "Event Date",
        invTimeLbl: "Muhurtham / Time",
        invReceptionLbl: "Reception / 2nd Event (Optional)",
        invReceptionPh: "e.g. Reception: 6:30 PM onwards",
        invVenueLbl: "Venue Name & Address",
        invVenuePh: "e.g. Sri Lakshmi Mahal, Anna Nagar, Madurai",
        invMapsLbl: "Google Maps Link (Optional)",
        invMapsPh: "https://maps.app.goo.gl/...",
        invMapsHint: "Leave blank to auto-open Google Maps from Venue Name",
        invHostLbl: "Host / Parents' Names",
        invHostPh: "e.g. Jeyabal & Family",
        invPhoneLbl: "Host WhatsApp / Phone",
        invPhonePh: "+91 98765 43210",
        invFlipSchedule: "🔄 Flip Card · Schedule",
        invFlipFront: "🔄 View Front Card",
        invBtnMap: "📍 Venue Map",
        invBtnSaveDate: "📅 Save Date",
        invBtnRsvp: "✅ RSVP",
        invBtnCall: "📞 Call",
        invCountdownToGo: "to Go",
        invCountdownToday: "🎉 Celebration Today!",
        invUnitD: "d",
        invUnitH: "h",
        invUnitM: "m",
        invUnitS: "s",
        invBackHeading: "EVENT SCHEDULE",
        invBackDateLbl: "Date & Time",
        invBackReceptionLbl: "Reception / Program",
        invBackVenueLbl: "Venue",
        invBackHostLbl: "Invited By",
        invBackNoteLbl: "Warm Note",
        invBackFooter: "POWERED BY WISHORA",
        invRsvpPrompt: "Confirm on WhatsApp · Guests:",
        invRsvpMsg: "Hi! We will happily attend {event} ({guests}). Looking forward to celebrating with you!"
      },
      ta: {
        smartInviteTitle: "📍 ஸ்மார்ட் அழைப்பிதழ் விவரங்கள்",
        smartInviteSub: "மேப் · கவுண்ட்டவுன் · RSVP · 3D பின்பக்கம்",
        invDateLbl: "விழா தேதி",
        invTimeLbl: "முகூர்த்த நேரம்",
        invReceptionLbl: "வரவேற்பு / 2வது நிகழ்வு (விருப்பம்)",
        invReceptionPh: "எ.கா. வரவேற்பு: மாலை 6:30 மணி முதல்",
        invVenueLbl: "மண்டபம் / இடத்தின் முகவரி",
        invVenuePh: "எ.கா. ஸ்ரீ லட்சுமி மஹால், அண்ணா நகர், மதுரை",
        invMapsLbl: "Google Maps இணைப்பு (விருப்பம்)",
        invMapsPh: "https://maps.app.goo.gl/...",
        invMapsHint: "காலியாக விட்டால் மண்டபம் பெயரிலேயே Google Maps திறக்கும்",
        invHostLbl: "அழைப்பவர் / பெற்றோர் பெயர்",
        invHostPh: "எ.கா. ஜெயபால் & குடும்பத்தினர்",
        invPhoneLbl: "WhatsApp / தொலைபேசி எண்",
        invPhonePh: "+91 98765 43210",
        invFlipSchedule: "🔄 திருப்பிப் பார் · விவரம்",
        invFlipFront: "🔄 முன்பக்கம் பார்",
        invBtnMap: "📍 வழி (Map)",
        invBtnSaveDate: "📅 தேதி சேமி",
        invBtnRsvp: "✅ RSVP",
        invBtnCall: "📞 அழைக்க",
        invCountdownToGo: "உள்ளது",
        invCountdownToday: "🎉 இன்று விழா நாள்!",
        invUnitD: "நா",
        invUnitH: "ம",
        invUnitM: "நி",
        invUnitS: "வி",
        invBackHeading: "விழா விவரங்கள்",
        invBackDateLbl: "தேதி & நேரம்",
        invBackReceptionLbl: "வரவேற்பு / நிகழ்வு",
        invBackVenueLbl: "இடம்",
        invBackHostLbl: "அழைப்பவர்",
        invBackNoteLbl: "அன்புக் குறிப்பு",
        invBackFooter: "WISHORA அழைப்பிதழ்",
        invRsvpPrompt: "WhatsApp-ல் உறுதி செய் · விருந்தினர்கள்:",
        invRsvpMsg: "வணக்கம்! {event} விழாவிற்கு நாங்கள் கண்டிப்பாக வருகிறோம் ({guests}). வாழ்த்துக்கள்!"
      },
      hi: {
        smartInviteTitle: "📍 स्मार्ट निमंत्रण विवरण",
        smartInviteSub: "मैप · काउंटडाउन · RSVP · 3D बैक",
        invDateLbl: "कार्यक्रम की तारीख",
        invTimeLbl: "मुहूर्त / समय",
        invReceptionLbl: "रिसेप्शन / दूसरा कार्यक्रम (वैकल्पिक)",
        invReceptionPh: "उदा. रिसेप्शन: शाम 6:30 बजे से",
        invVenueLbl: "स्थल का नाम और पता",
        invVenuePh: "उदा. श्री लक्ष्मी महल, अन्ना नगर, मदुरै",
        invMapsLbl: "Google Maps लिंक (वैकल्पिक)",
        invMapsPh: "https://maps.app.goo.gl/...",
        invMapsHint: "खाली छोड़ने पर स्थल के नाम से Google Maps खुलेगा",
        invHostLbl: "मेज़बान / माता-पिता का नाम",
        invHostPh: "उदा. जयबाल एवं परिवार",
        invPhoneLbl: "WhatsApp / फ़ोन नंबर",
        invPhonePh: "+91 98765 43210",
        invFlipSchedule: "🔄 कार्ड पलटें · कार्यक्रम",
        invFlipFront: "🔄 सामने का कार्ड देखें",
        invBtnMap: "📍 रास्ता (Map)",
        invBtnSaveDate: "📅 तारीख सहेजें",
        invBtnRsvp: "✅ RSVP",
        invBtnCall: "📞 कॉल करें",
        invCountdownToGo: "बाकी",
        invCountdownToday: "🎉 आज शुभ अवसर है!",
        invUnitD: "दिन",
        invUnitH: "घं",
        invUnitM: "मि",
        invUnitS: "से",
        invBackHeading: "कार्यक्रम विवरण",
        invBackDateLbl: "तारीख व समय",
        invBackReceptionLbl: "रिसेप्शन / कार्यक्रम",
        invBackVenueLbl: "स्थल",
        invBackHostLbl: "निमंत्रक",
        invBackNoteLbl: "विशेष संदेश",
        invBackFooter: "POWERED BY WISHORA",
        invRsvpPrompt: "WhatsApp पर पुष्टि करें · मेहमान:",
        invRsvpMsg: "नमस्ते! हम {event} में अवश्य शामिल होंगे ({guests})।"
      },
      te: {
        smartInviteTitle: "📍 స్మార్ట్ ఆహ్వాన వివరాలు",
        smartInviteSub: "మ్యాప్ · కౌంట్‌డౌన్ · RSVP · 3D వెనుక",
        invDateLbl: "వేడుక తేదీ",
        invTimeLbl: "ముహూర్తం / సమయం",
        invReceptionLbl: "రిసెప్షన్ / 2వ వేడుక (ఐచ్ఛికం)",
        invReceptionPh: "ఉదా. రిసెప్షన్: సాయంత్రం 6:30 నుండి",
        invVenueLbl: "వేదిక పేరు & చిరునామా",
        invVenuePh: "ఉదా. శ్రీ లక్ష్మీ మహల్, మధురై",
        invMapsLbl: "Google Maps లింక్ (ఐచ్ఛికం)",
        invMapsPh: "https://maps.app.goo.gl/...",
        invMapsHint: "ఖాళీగా ఉంచితే వేదిక పేరుతో Google Maps తెరుచుకుంటుంది",
        invHostLbl: "ఆహ్వానితులు / తల్లిదండ్రులు",
        invHostPh: "ఉదా. జయబాల్ & కుటుంబం",
        invPhoneLbl: "WhatsApp / ఫోన్ నంబర్",
        invPhonePh: "+91 98765 43210",
        invFlipSchedule: "🔄 తిప్పండి · వివరాలు",
        invFlipFront: "🔄 ముందు వైపు చూడండి",
        invBtnMap: "📍 మ్యాప్",
        invBtnSaveDate: "📅 తేదీ సేవ్",
        invBtnRsvp: "✅ RSVP",
        invBtnCall: "📞 కాల్",
        invCountdownToGo: "మిగిలి ఉంది",
        invCountdownToday: "🎉 ఈరోజే వేడుక!",
        invUnitD: "రో",
        invUnitH: "గం",
        invUnitM: "ని",
        invUnitS: "సె",
        invBackHeading: "వేడుక వివరాలు",
        invBackDateLbl: "తేదీ & సమయం",
        invBackReceptionLbl: "రిసెప్షన్",
        invBackVenueLbl: "వేదిక",
        invBackHostLbl: "ఆహ్వానితులు",
        invBackNoteLbl: "సందేశం",
        invBackFooter: "POWERED BY WISHORA",
        invRsvpPrompt: "WhatsApp లో నిర్ధారించండి · అతిథులు:",
        invRsvpMsg: "నమస్కారం! మేము {event} కు తప్పకుండా వస్తాము ({guests})."
      },
      ml: {
        smartInviteTitle: "📍 സ്മാർട്ട് ക്ഷണക്കത്ത് വിവരങ്ങൾ",
        smartInviteSub: "മാപ്പ് · കൗണ്ട്ഡൗൺ · RSVP · 3D പിൻവശം",
        invDateLbl: "ചടങ്ങ് തീയതി",
        invTimeLbl: "മുഹൂർത്തം / സമയം",
        invReceptionLbl: "റിസപ്ഷൻ / രണ്ടാം ചടങ്ങ് (ഐച്ഛികം)",
        invReceptionPh: "ഉദാ. റിസപ്ഷൻ: വൈകിട്ട് 6:30 മുതൽ",
        invVenueLbl: "വേദിയുടെ പേരും വിലാസവും",
        invVenuePh: "ഉദാ. ശ്രീ ലക്ഷ്മി മഹൽ, മധുര",
        invMapsLbl: "Google Maps ലിങ്ക് (ഐച്ഛികം)",
        invMapsPh: "https://maps.app.goo.gl/...",
        invMapsHint: "ഒഴിച്ചിട്ടാൽ വേദിയുടെ പേരിൽ Google Maps തുറക്കും",
        invHostLbl: "ക്ഷണിക്കുന്നവർ / മാതാപിതാക്കൾ",
        invHostPh: "ഉദാ. ജയബാൽ & കുടുംബം",
        invPhoneLbl: "WhatsApp / ഫോൺ നമ്പർ",
        invPhonePh: "+91 98765 43210",
        invFlipSchedule: "🔄 മറിക്കുക · വിവരങ്ങൾ",
        invFlipFront: "🔄 മുൻവശം കാണുക",
        invBtnMap: "📍 മാപ്പ്",
        invBtnSaveDate: "📅 സേവ് ഡേറ്റ്",
        invBtnRsvp: "✅ RSVP",
        invBtnCall: "📞 വിളിക്കുക",
        invCountdownToGo: "ബാക്കി",
        invCountdownToday: "🎉 ഇന്ന് ആഘോഷ ദിനം!",
        invUnitD: "ദി",
        invUnitH: "മ",
        invUnitM: "മി",
        invUnitS: "സെ",
        invBackHeading: "ചടങ്ങ് വിവരങ്ങൾ",
        invBackDateLbl: "തീയതിയും സമയവും",
        invBackReceptionLbl: "റിസപ്ഷൻ",
        invBackVenueLbl: "വേദി",
        invBackHostLbl: "ക്ഷണിക്കുന്നത്",
        invBackNoteLbl: "സന്ദേശം",
        invBackFooter: "POWERED BY WISHORA",
        invRsvpPrompt: "WhatsApp-ൽ അറിയിക്കുക · അതിഥികൾ:",
        invRsvpMsg: "നമസ്കാരം! {event} ചടങ്ങിൽ ഞങ്ങൾ തീർച്ചയായും പങ്കെടുക്കും ({guests})."
      },
      kn: {
        smartInviteTitle: "📍 ಸ್ಮಾರ್ಟ್ ಆಮಂತ್ರಣ ವಿವರಗಳು",
        smartInviteSub: "ಮ್ಯಾಪ್ · ಕೌಂಟ್‌ಡೌನ್ · RSVP · 3D ಹಿಂಭಾಗ",
        invDateLbl: "ಕಾರ್ಯಕ್ರಮದ ದಿನಾಂಕ",
        invTimeLbl: "ಮುಹೂರ್ತ / ಸಮಯ",
        invReceptionLbl: "ರಿಸೆಪ್ಷನ್ / 2ನೇ ಕಾರ್ಯಕ್ರಮ (ಐಚ್ಛಿಕ)",
        invReceptionPh: "ಉದಾ. ರಿಸೆಪ್ಷನ್: ಸಂಜೆ 6:30 ರಿಂದ",
        invVenueLbl: "ಸ್ಥಳದ ಹೆಸರು ಮತ್ತು ವಿಳಾಸ",
        invVenuePh: "ಉದಾ. ಶ್ರೀ ಲಕ್ಷ್ಮಿ ಮಹಲ್, ಮಧುರೈ",
        invMapsLbl: "Google Maps ಲಿಂಕ್ (ಐಚ್ಛಿಕ)",
        invMapsPh: "https://maps.app.goo.gl/...",
        invMapsHint: "ಖಾಲಿ ಬಿಟ್ಟರೆ ಸ್ಥಳದ ಹೆಸರಿನಿಂದ Google Maps ತೆರೆಯುತ್ತದೆ",
        invHostLbl: "ಆಹ್ವಾನಿಸುವವರು / ಪೋಷಕರು",
        invHostPh: "ಉದಾ. ಜಯಬಾಲ್ & ಕುಟುಂಬ",
        invPhoneLbl: "WhatsApp / ಫೋನ್ ಸಂಖ್ಯೆ",
        invPhonePh: "+91 98765 43210",
        invFlipSchedule: "🔄 ತಿರುಗಿಸಿ · ವಿವರ",
        invFlipFront: "🔄 ಮುಂಭಾಗ ನೋಡಿ",
        invBtnMap: "📍 ಮ್ಯಾಪ್",
        invBtnSaveDate: "📅 ದಿನಾಂಕ ಉಳಿಸಿ",
        invBtnRsvp: "✅ RSVP",
        invBtnCall: "📞 ಕರೆ ಮಾಡಿ",
        invCountdownToGo: "ಬಾಕಿ ಇದೆ",
        invCountdownToday: "🎉 ಇಂದು ಶುಭ ದಿನ!",
        invUnitD: "ದಿ",
        invUnitH: "ಗಂ",
        invUnitM: "ನಿ",
        invUnitS: "ಸೆ",
        invBackHeading: "ಕಾರ್ಯಕ್ರಮ ವಿವರ",
        invBackDateLbl: "ದಿನಾಂಕ ಮತ್ತು ಸಮಯ",
        invBackReceptionLbl: "ರಿಸೆಪ್ಷನ್",
        invBackVenueLbl: "ಸ್ಥಳ",
        invBackHostLbl: "ಆಹ್ವಾನಿಸುವವರು",
        invBackNoteLbl: "ಸಂದೇಶ",
        invBackFooter: "POWERED BY WISHORA",
        invRsvpPrompt: "WhatsApp ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ · ಅತಿಥಿಗಳು:",
        invRsvpMsg: "ನಮಸ್ಕಾರ! ನಾವು {event} ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಖಂಡಿತ ಬರುತ್ತೇವೆ ({guests})."
      }
    };
    Object.keys(SMART_INV_UI).forEach(function (lg) {
      if (!UI[lg]) return;
      var src = SMART_INV_UI[lg];
      Object.keys(src).forEach(function (k) { UI[lg][k] = src[k]; });
    });
  })();


  /* ---------- 2026-12-25 Mega Upgrade: 5 Family Event Studio 3D + Wax-Seal Envelope Music + Pro Combo Packs ---------- */
  (function () {
    var UPGRADE_UI = {
      en: {
        catEngagement: "💍 Engagement",
        catHousewarming: "🏡 Housewarming",
        catBabyshower: "💐 Baby Shower",
        catEarpiercing: "✨ Ear Piercing",
        catNaming: "🌙 Naming",
        occBabyshower: "Valaikappu / Baby Shower",
        occEarpiercing: "Ear Piercing Ceremony",
        envInvited: "✨ YOU'RE INVITED",
        envTapOpen: "Tap to Open Invitation",
        envMusicOn: "Music",
        envMusicOff: "Muted",
        proModalTitle: "Choose Your Pro Pack",
        proModalSub: "Instant UPI / GPay / PhonePe / Cards · Zero Auto-Debit",
        proUnlockPrefix: "Unlock",
        proPlanSingleTitle: "Single Pro Card",
        proPlanSingleDesc: "1 HD/GIF Pro Unlock · Zero Watermark",
        proPlanFestivalTitle: "Festival Pack (10 Cards)",
        proPlanFestivalDesc: "10 Pro Unlocks across all Festivals & Wishes",
        proPlanWeddingTitle: "Wedding & Event Full Suite",
        proPlanWeddingDesc: "Unlimited Pro Invitations · All 3D Luxury Themes · Envelope Music · Priority 4K/HD",
        proPlanPopularBadge: "MOST POPULAR · SAVE 66%",
        proPlanBestBadge: "BEST VALUE · UNLIMITED"
      },
      ta: {
        catEngagement: "💍 நிச்சயதார்த்தம்",
        catHousewarming: "🏡 கிரஹப்பிரவேசம்",
        catBabyshower: "💐 வளைகாப்பு",
        catEarpiercing: "✨ காதணி விழா",
        catNaming: "🌙 பெயர் சூட்டு",
        occBabyshower: "வளைகாப்பு விழா",
        occEarpiercing: "காதணி விழா",
        envInvited: "✨ அன்புடன் அழைக்கிறோம்",
        envTapOpen: "அழைப்பிதழைத் திறக்க தட்டவும்",
        envMusicOn: "இசை",
        envMusicOff: "மௌனம்",
        proModalTitle: "உங்கள் Pro Pack-ஐத் தேர்ந்தெடுங்கள்",
        proModalSub: "உடனடி UPI / GPay / PhonePe / Cards · Auto-Debit இல்லை",
        proUnlockPrefix: "அன்லாக்",
        proPlanSingleTitle: "சிங்கிள் Pro கார்டு",
        proPlanSingleDesc: "1 HD/GIF Pro அன்லாக் · வாட்டர்மார்க் இல்லை",
        proPlanFestivalTitle: "பண்டிகை Pack (10 கார்டுகள்)",
        proPlanFestivalDesc: "எல்லா பண்டிகை & வாழ்த்துக்களுக்கும் 10 Pro அன்லாக்",
        proPlanWeddingTitle: "திருமண & விழா Full Suite",
        proPlanWeddingDesc: "அன்லிமிடெட் Pro அழைப்பிதழ்கள் · 3D தீம்கள் · உறை இசை · 4K/HD",
        proPlanPopularBadge: "மிகப் பிரபலம் · 66% சேமிப்பு",
        proPlanBestBadge: "சிறந்த மதிப்பு · அன்லிமிடெட்"
      },
      hi: {
        catEngagement: "💍 सगाई",
        catHousewarming: "🏡 गृह प्रवेश",
        catBabyshower: "💐 गोद भराई",
        catEarpiercing: "✨ कर्णवेध",
        catNaming: "🌙 नामकरण",
        occBabyshower: "गोद भराई",
        occEarpiercing: "कर्णवेध संस्कार",
        envInvited: "✨ सादर आमंत्रण",
        envTapOpen: "निमंत्रण खोलने के लिए टैप करें",
        envMusicOn: "संगीत",
        envMusicOff: "म्यूट",
        proModalTitle: "अपना Pro पैक चुनें",
        proModalSub: "तुरंत UPI / GPay / PhonePe / Cards · कोई Auto-Debit नहीं",
        proUnlockPrefix: "अनलॉक",
        proPlanSingleTitle: "सिंगल Pro कार्ड",
        proPlanSingleDesc: "1 HD/GIF Pro अनलॉक · बिना वॉटरमार्क",
        proPlanFestivalTitle: "फेस्टिवल पैक (10 कार्ड)",
        proPlanFestivalDesc: "सभी त्योहारों और शुभकामनाओं के लिए 10 Pro अनलॉक",
        proPlanWeddingTitle: "वेडिंग व इवेंट फुल सूट",
        proPlanWeddingDesc: "अनलिमिटेड Pro निमंत्रण · सभी 3D थीम · एनवेलप संगीत · 4K/HD",
        proPlanPopularBadge: "सबसे लोकप्रिय · 66% बचत",
        proPlanBestBadge: "बेस्ट वैल्यू · अनलिमिटेड"
      },
      te: {
        catEngagement: "💍 నిశ్చితార్థం",
        catHousewarming: "🏡 గృహప్రవేశం",
        catBabyshower: "💐 శ్రీమంతం",
        catEarpiercing: "✨ చెవులు కుట్టించడం",
        catNaming: "🌙 నామకరణం",
        occBabyshower: "శ్రీమంతం",
        occEarpiercing: "చెవులు కుట్టించే వేడుక",
        envInvited: "✨ ఆత్మీయ ఆహ్వానం",
        envTapOpen: "ఆహ్వానాన్ని తెరవడానికి ట్యాప్ చేయండి",
        envMusicOn: "సంగీతం",
        envMusicOff: "మ్యూట్",
        proModalTitle: "మీ Pro ప్యాక్ ఎంచుకోండి",
        proModalSub: "తక్షణ UPI / GPay / PhonePe / Cards · ఆటో-డెబిట్ లేదు",
        proUnlockPrefix: "అన్‌లాక్",
        proPlanSingleTitle: "సింగిల్ Pro కార్డ్",
        proPlanSingleDesc: "1 HD/GIF Pro అన్‌లాక్ · వాటర్‌మార్క్ లేదు",
        proPlanFestivalTitle: "ఫెస్టివల్ ప్యాక్ (10 కార్డులు)",
        proPlanFestivalDesc: "అన్ని పండుగలు & శుభాకాంక్షలకు 10 Pro అన్‌లాక్‌లు",
        proPlanWeddingTitle: "వెడ్డింగ్ & ఈవెంట్ ఫుల్ సూట్",
        proPlanWeddingDesc: "అన్‌లిమిటెడ్ Pro ఆహ్వానాలు · అన్ని 3D థీమ్‌లు · సంగీతం · 4K/HD",
        proPlanPopularBadge: "అత్యంత ప్రజాదరణ · 66% ఆదా",
        proPlanBestBadge: "బెస్ట్ వాల్యూ · అన్‌లిమిటెడ్"
      },
      ml: {
        catEngagement: "💍 വിവാഹനിശ്ചയം",
        catHousewarming: "🏡 ഗൃഹപ്രവേശം",
        catBabyshower: "💐 വളക്കാപ്പ്",
        catEarpiercing: "✨ കാതുകുത്ത്",
        catNaming: "🌙 പേരിടൽ",
        occBabyshower: "വളക്കാപ്പ്",
        occEarpiercing: "കാതുകുത്ത് കല്യാണം",
        envInvited: "✨ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു",
        envTapOpen: "ക്ഷണക്കത്ത് തുറക്കാൻ ടാപ്പ് ചെയ്യുക",
        envMusicOn: "സംഗീതം",
        envMusicOff: "മ്യൂട്ട്",
        proModalTitle: "നിങ്ങളുടെ Pro പാക്ക് തിരഞ്ഞെടുക്കുക",
        proModalSub: "ഉടനടി UPI / GPay / PhonePe / Cards · ഓട്ടോ-ഡെബിറ്റ് ഇല്ല",
        proUnlockPrefix: "അൺലോക്ക്",
        proPlanSingleTitle: "സിംഗിൾ Pro കാർഡ്",
        proPlanSingleDesc: "1 HD/GIF Pro അൺലോക്ക് · വാട്ടർമാർക്ക് ഇല്ല",
        proPlanFestivalTitle: "ഫെസ്റ്റിവൽ പാക്ക് (10 കാർഡുകൾ)",
        proPlanFestivalDesc: "എല്ലാ ആഘോഷങ്ങൾക്കും 10 Pro അൺലോക്കുകൾ",
        proPlanWeddingTitle: "വെഡ്ഡിംഗ് & ഇവന്റ് ഫുൾ സ്യൂട്ട്",
        proPlanWeddingDesc: "അൺലിമിറ്റഡ് Pro ക്ഷണക്കത്തുകൾ · എല്ലാ 3D തീമുകളും · സംഗീതം · 4K/HD",
        proPlanPopularBadge: "ഏറ്റവും പ്രിയപ്പെട്ടത് · 66% ലാഭം",
        proPlanBestBadge: "ബെസ്റ്റ് വാല്യൂ · അൺലിമിറ്റഡ്"
      },
      kn: {
        catEngagement: "💍 ನಿಶ್ಚಿತಾರ್ಥ",
        catHousewarming: "🏡 ಗೃಹಪ್ರವೇಶ",
        catBabyshower: "💐 ಸೀಮಂತ",
        catEarpiercing: "✨ ಕಿವಿ ಚುಚ್ಚುವಿಕೆ",
        catNaming: "🌙 ನಾಮಕರಣ",
        occBabyshower: "ಸೀಮಂತ",
        occEarpiercing: "ಕಿವಿ ಚುಚ್ಚುವ ಸಮಾರಂಭ",
        envInvited: "✨ ಆತ್ಮೀಯ ಆಹ್ವಾನ",
        envTapOpen: "ಆಹ್ವಾನ ತೆರೆಯಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
        envMusicOn: "ಸಂಗೀತ",
        envMusicOff: "ಮ್ಯೂಟ್",
        proModalTitle: "ನಿಮ್ಮ Pro ಪ್ಯಾಕ್ ಆಯ್ಕೆಮಾಡಿ",
        proModalSub: "ತಕ್ಷಣ UPI / GPay / PhonePe / Cards · ಆಟೋ-ಡೆಬಿಟ್ ಇಲ್ಲ",
        proUnlockPrefix: "ಅನ್‌ಲಾಕ್",
        proPlanSingleTitle: "ಸಿಂಗಲ್ Pro ಕಾರ್ಡ್",
        proPlanSingleDesc: "1 HD/GIF Pro ಅನ್‌ಲಾಕ್ · ವಾಟರ್‌ಮಾರ್ಕ್ ಇಲ್ಲ",
        proPlanFestivalTitle: "ಫెస్ಟಿವಲ್ ಪ್ಯಾಕ್ (10 ಕಾರ್ಡ್‌ಗಳು)",
        proPlanFestivalDesc: "ಎಲ್ಲಾ ಹಬ್ಬಗಳು ಮತ್ತು ಶುಭಾಶಯಗಳಿಗೆ 10 Pro ಅನ್‌ಲಾಕ್‌ಗಳು",
        proPlanWeddingTitle: "ವೆಡ್ಡಿಂಗ್ & ಇವೆಂಟ್ ಫುಲ್ ಸೂಟ್",
        proPlanWeddingDesc: "ಅನ್‌ಲಿಮಿಟೆಡ್ Pro ಆಹ್ವಾನಗಳು · ಎಲ್ಲಾ 3D ಥೀಮ್‌ಗಳು · ಸಂಗೀತ · 4K/HD",
        proPlanPopularBadge: "ಅತ್ಯಂತ ಜನಪ್ರಿಯ · 66% ಉಳಿತಾಯ",
        proPlanBestBadge: "ಬೆಸ್ಟ್ ವ್ಯಾಲ್ಯೂ · ಅನ್‌ಲಿಮಿಟೆಡ್"
      }
    };
    var UPGRADE_TPLS = {
      en: {
        "housewarming-royal-lamp": "🏡 Royal Brass Lamp & Mango Leaf Housewarming 3D",
        "babyshower-valaikappu-gold": "💐 Golden Bangles & Jasmine Valaikappu 3D",
        "earpiercing-festive-gold": "✨ Festive Temple Garland Ear Piercing 3D",
        "engagement-royal-rings": "💍 Royal Velvet Rings & Roses Engagement 3D",
        "naming-royal-cradle": "🌙 Dreamy Royal Cradle & Gold Stars Naming 3D"
      },
      ta: {
        "housewarming-royal-lamp": "🏡 குத்துவிளக்கு & மாவிலை கிரஹப்பிரவேசம் 3D",
        "babyshower-valaikappu-gold": "💐 தங்க வளையல் & மல்லி வளைகாப்பு 3D",
        "earpiercing-festive-gold": "✨ கோவில் மாலை காதணி விழா 3D",
        "engagement-royal-rings": "💍 ராயல் மோதிரம் & ரோஜா நிச்சயதார்த்தம் 3D",
        "naming-royal-cradle": "🌙 ராயல் தொட்டில் & தங்க நட்சத்திரம் பெயர் சூட்டு 3D"
      },
      hi: {
        "housewarming-royal-lamp": "🏡 रॉयल दीप और आम्रपल्लव गृह प्रवेश 3D",
        "babyshower-valaikappu-gold": "💐 स्वर्ण चूड़ी और मोगरा गोद भराई 3D",
        "earpiercing-festive-gold": "✨ उत्सव मंदिर माला कर्णवेध 3D",
        "engagement-royal-rings": "💍 रॉयल वेलवेट रिंग्स सगाई 3D",
        "naming-royal-cradle": "🌙 रॉयल पालना और स्वर्ण तारे नामकरण 3D"
      },
      te: {
        "housewarming-royal-lamp": "🏡 రాయల్ దీపం & మామిడి ఆకుల గృహప్రవేశం 3D",
        "babyshower-valaikappu-gold": "💐 బంగారు గాజులు & మల్లెల శ్రీమంతం 3D",
        "earpiercing-festive-gold": "✨ ఆలయ మాలల చెవులు కుట్టించే వేడుక 3D",
        "engagement-royal-rings": "💍 రాయల్ రింగ్స్ & గులాబీల నిశ్చితార్థం 3D",
        "naming-royal-cradle": "🌙 రాయల్ ఉయ్యాల & బంగారు తారల నామకరణం 3D"
      },
      ml: {
        "housewarming-royal-lamp": "🏡 റോയൽ നിലവിളക്ക് & മാവില ഗൃഹപ്രവേശം 3D",
        "babyshower-valaikappu-gold": "💐 സ്വർണ്ണ വളകൾ & മുല്ലപ്പൂ വളക്കാപ്പ് 3D",
        "earpiercing-festive-gold": "✨ ഉത്സവ ക്ഷേത്രമാല കാതുകുത്ത് 3D",
        "engagement-royal-rings": "💍 റോയൽ മോതിരം & റോസാപ്പൂ വിവാഹനിശ്ചയം 3D",
        "naming-royal-cradle": "🌙 റോയൽ തൊട്ടിൽ & നക്ഷത്രങ്ങൾ പേരിടൽ 3D"
      },
      kn: {
        "housewarming-royal-lamp": "🏡 ರಾಯಲ್ ದೀಪ ಮತ್ತು ಮಾವಿನ ಎಲೆ ಗೃಹಪ್ರವೇಶ 3D",
        "babyshower-valaikappu-gold": "💐 ಚಿನ್ನದ ಬಳೆ ಮತ್ತು ಮಲ್ಲಿಗೆ ಸೀಮಂತ 3D",
        "earpiercing-festive-gold": "✨ ಹಬ್ಬದ ದೇವಾಲಯ ಮಾಲೆ ಕಿವಿ ಚುಚ್ಚುವಿಕೆ 3D",
        "engagement-royal-rings": "💍 ರಾಯಲ್ ಉಂಗುರ ಮತ್ತು ಗುಲಾಬಿ ನಿಶ್ಚಿತಾರ್ಥ 3D",
        "naming-royal-cradle": "🌙 ರಾಯಲ್ ತೊಟ್ಟಿಲು ಮತ್ತು ಚಿನ್ನದ ನಕ್ಷತ್ರ ನಾಮಕರಣ 3D"
      }
    };
    Object.keys(UPGRADE_UI).forEach(function (lang) {
      if (typeof UI !== "undefined" && UI[lang]) {
        Object.assign(UI[lang], UPGRADE_UI[lang]);
      }
      if (typeof LABELS !== "undefined" && LABELS[lang] && LABELS[lang].templates && UPGRADE_TPLS[lang]) {
        Object.assign(LABELS[lang].templates, UPGRADE_TPLS[lang]);
      }
    });
  })();


  /* ===== Calm Simple Editor & Download Sheet (6 languages, Dec 25 2026) ===== */
  (function () {
    var CALM_UI = {
      en: {
        simple3dPreview: "✨ 3D Preview",
        simpleAddPhoto: "📷 Add Photo",
        simpleAddPhotoShort: "Add Photo",
        simpleNameCleanLbl: "Name / Couple Name",
        simpleEventDetailsTitle: "📍 Add Event Details",
        simpleEventDetailsSub: "Date · Map · RSVP · 3D Back",
        simpleDownloadBtn: "⬇️ Download",
        simpleShareWaShort: "💬 Share on WhatsApp",
        simpleCopy3dLink: "🔗 Copy 3D Link",
        simpleCopied: "Copied!",
        simpleSaveHdPhoto: "Save HD Photo",
        simpleSaveHdPhotoSub: "Best for WhatsApp & Print · Instant",
        simpleSaveGif: "Save Animated GIF",
        simpleSaveGifSub: "Looping Animation · WhatsApp Status",
        simpleSaveTiltVideo: "Save 3D Tilt Video",
        simpleSaveTiltVideoSub: "Spinning 3D Card Video",
        simpleExport3dVideoSub: "Fantasy 3D World Video",
        simpleProPacks: "👑 Remove Watermark / Pro Packs (₹29 · ₹99 · ₹149)",
        simpleProUnlocked: "👑 Pro Unlocked",
        simpleMoreOptions: "⚙️ More Options",
        simplePreviewExtras: "✨ More Previews (3D Envelope · Cinema · 3D Tilt & Flip)",
        simpleClose: "Close"
      },
      ta: {
        simple3dPreview: "✨ 3D முன்னோட்டம்",
        simpleAddPhoto: "📷 போட்டோ சேர்",
        simpleAddPhotoShort: "போட்டோ சேர்",
        simpleNameCleanLbl: "பெயர் / மணமக்கள் பெயர்",
        simpleEventDetailsTitle: "📍 நிகழ்வு விவரங்கள் சேர்",
        simpleEventDetailsSub: "தேதி · மேப் · RSVP · 3D பின்பக்கம்",
        simpleDownloadBtn: "⬇️ பதிவிறக்கு",
        simpleShareWaShort: "💬 WhatsApp-ல் பகிர்",
        simpleCopy3dLink: "🔗 3D Link காப்பி செய்",
        simpleCopied: "காப்பி ஆனது!",
        simpleSaveHdPhoto: "HD போட்டோ சேமி",
        simpleSaveHdPhotoSub: "WhatsApp & பிரிண்ட்டுக்கு சிறந்தது · உடனடி",
        simpleSaveGif: "அனிமேஷன் GIF சேமி",
        simpleSaveGifSub: "லூப் அனிமேஷன் · WhatsApp ஸ்டேட்டஸ்",
        simpleSaveTiltVideo: "3D Tilt வீடியோ சேமி",
        simpleSaveTiltVideoSub: "சுழலும் 3D கார்டு வீடியோ",
        simpleExport3dVideoSub: "Fantasy 3D உலக வீடியோ",
        simpleProPacks: "👑 வாட்டர்மார்க் நீக்கு / Pro பேக்குகள் (₹29 · ₹99 · ₹149)",
        simpleProUnlocked: "👑 Pro திறக்கப்பட்டது",
        simpleMoreOptions: "⚙️ மேலும் விருப்பங்கள்",
        simplePreviewExtras: "✨ மேலும் முன்னோட்டங்கள் (3D உறை · சினிமா · 3D Tilt & Flip)",
        simpleClose: "மூடு"
      },
      hi: {
        simple3dPreview: "✨ 3D प्रीव्यू",
        simpleAddPhoto: "📷 फ़ोटो जोड़ें",
        simpleAddPhotoShort: "फ़ोटो जोड़ें",
        simpleNameCleanLbl: "नाम / जोड़े का नाम",
        simpleEventDetailsTitle: "📍 इवेंट विवरण जोड़ें",
        simpleEventDetailsSub: "तारीख · मैप · RSVP · 3D बैक",
        simpleDownloadBtn: "⬇️ डाउनलोड",
        simpleShareWaShort: "💬 WhatsApp पर शेयर करें",
        simpleCopy3dLink: "🔗 3D Link कॉपी करें",
        simpleCopied: "कॉपी हो गया!",
        simpleSaveHdPhoto: "HD फ़ोटो सेव करें",
        simpleSaveHdPhotoSub: "WhatsApp और प्रिंट के लिए बेस्ट · तुरंत",
        simpleSaveGif: "एनिमेटेड GIF सेव करें",
        simpleSaveGifSub: "लूप एनिमेशन · WhatsApp स्टेटस",
        simpleSaveTiltVideo: "3D Tilt वीडियो सेव करें",
        simpleSaveTiltVideoSub: "घूमता 3D कार्ड वीडियो",
        simpleExport3dVideoSub: "Fantasy 3D वर्ल्ड वीडियो",
        simpleProPacks: "👑 वॉटरमार्क हटाएं / Pro पैक (₹29 · ₹99 · ₹149)",
        simpleProUnlocked: "👑 Pro अनलॉक",
        simpleMoreOptions: "⚙️ और विकल्प",
        simplePreviewExtras: "✨ और प्रीव्यू (3D लिफ़ाफ़ा · सिनेमा · 3D Tilt & Flip)",
        simpleClose: "बंद करें"
      },
      te: {
        simple3dPreview: "✨ 3D ప్రివ్యూ",
        simpleAddPhoto: "📷 ఫోటో జోడించండి",
        simpleAddPhotoShort: "ఫోటో జోడించండి",
        simpleNameCleanLbl: "పేరు / జంట పేరు",
        simpleEventDetailsTitle: "📍 ఈవెంట్ వివరాలు జోడించండి",
        simpleEventDetailsSub: "తేదీ · మ్యాప్ · RSVP · 3D వెనుక",
        simpleDownloadBtn: "⬇️ డౌన్‌లోడ్",
        simpleShareWaShort: "💬 WhatsApp లో షేర్ చేయండి",
        simpleCopy3dLink: "🔗 3D Link కాపీ చేయండి",
        simpleCopied: "కాపీ అయింది!",
        simpleSaveHdPhoto: "HD ఫోటో సేవ్ చేయండి",
        simpleSaveHdPhotoSub: "WhatsApp & ప్రింట్‌కు బెస్ట్ · వెంటనే",
        simpleSaveGif: "యానిమేటెడ్ GIF సేవ్ చేయండి",
        simpleSaveGifSub: "లూప్ యానిమేషన్ · WhatsApp స్టేటస్",
        simpleSaveTiltVideo: "3D Tilt వీడియో సేవ్ చేయండి",
        simpleSaveTiltVideoSub: "తిరిగే 3D కార్డ్ వీడియో",
        simpleExport3dVideoSub: "Fantasy 3D వరల్డ్ వీడియో",
        simpleProPacks: "👑 వాటర్‌మార్క్ తొలగించు / Pro ప్యాక్‌లు (₹29 · ₹99 · ₹149)",
        simpleProUnlocked: "👑 Pro అన్‌లాక్",
        simpleMoreOptions: "⚙️ మరిన్ని ఎంపికలు",
        simplePreviewExtras: "✨ మరిన్ని ప్రివ్యూలు (3D కవరు · సినిమా · 3D Tilt & Flip)",
        simpleClose: "మూసివేయి"
      },
      ml: {
        simple3dPreview: "✨ 3D പ്രിവ്യൂ",
        simpleAddPhoto: "📷 ഫോട്ടോ ചേർക്കൂ",
        simpleAddPhotoShort: "ഫോട്ടോ ചേർക്കൂ",
        simpleNameCleanLbl: "പേര് / വധൂവരന്മാരുടെ പേര്",
        simpleEventDetailsTitle: "📍 ഇവന്റ് വിവരങ്ങൾ ചേർക്കൂ",
        simpleEventDetailsSub: "തീയതി · മാപ്പ് · RSVP · 3D പിന്നിൽ",
        simpleDownloadBtn: "⬇️ ഡൗൺലോഡ്",
        simpleShareWaShort: "💬 WhatsApp-ൽ ഷെയർ ചെയ്യൂ",
        simpleCopy3dLink: "🔗 3D Link കോപ്പി ചെയ്യൂ",
        simpleCopied: "കോപ്പി ചെയ്തു!",
        simpleSaveHdPhoto: "HD ഫോട്ടോ സേവ് ചെയ്യൂ",
        simpleSaveHdPhotoSub: "WhatsApp & പ്രിന്റിന് മികച്ചത് · ഉടൻ",
        simpleSaveGif: "ആനിമേറ്റഡ് GIF സേവ് ചെയ്യൂ",
        simpleSaveGifSub: "ലൂപ്പ് ആനിമേഷൻ · WhatsApp സ്റ്റാറ്റസ്",
        simpleSaveTiltVideo: "3D Tilt വീഡിയോ സേവ് ചെയ്യൂ",
        simpleSaveTiltVideoSub: "കറങ്ങുന്ന 3D കാർഡ് വീഡിയോ",
        simpleExport3dVideoSub: "Fantasy 3D വേൾഡ് വീഡിയോ",
        simpleProPacks: "👑 വാട്ടർമാർക്ക് നീക്കുക / Pro പാക്കുകൾ (₹29 · ₹99 · ₹149)",
        simpleProUnlocked: "👑 Pro അൺലോക്ക്",
        simpleMoreOptions: "⚙️ കൂടുതൽ ഓപ്ഷനുകൾ",
        simplePreviewExtras: "✨ കൂടുതൽ പ്രിവ്യൂകൾ (3D കവർ · സിനിമ · 3D Tilt & Flip)",
        simpleClose: "അടയ്ക്കുക"
      },
      kn: {
        simple3dPreview: "✨ 3D ಪ್ರಿವ್ಯೂ",
        simpleAddPhoto: "📷 ಫೋಟೋ ಸೇರಿಸಿ",
        simpleAddPhotoShort: "ಫೋಟೋ ಸೇರಿಸಿ",
        simpleNameCleanLbl: "ಹೆಸರು / ಜೋಡಿಯ ಹೆಸರು",
        simpleEventDetailsTitle: "📍 ಈವೆಂಟ್ ವಿವರ ಸೇರಿಸಿ",
        simpleEventDetailsSub: "ದಿನಾಂಕ · ಮ್ಯಾಪ್ · RSVP · 3D ಹಿಂಭಾಗ",
        simpleDownloadBtn: "⬇️ ಡೌನ್‌ಲೋಡ್",
        simpleShareWaShort: "💬 WhatsApp ನಲ್ಲಿ ಶೇರ್ ಮಾಡಿ",
        simpleCopy3dLink: "🔗 3D Link ಕಾಪಿ ಮಾಡಿ",
        simpleCopied: "ಕಾಪಿ ಆಗಿದೆ!",
        simpleSaveHdPhoto: "HD ಫೋಟೋ ಉಳಿಸಿ",
        simpleSaveHdPhotoSub: "WhatsApp & ಪ್ರಿಂಟ್‌ಗೆ ಬೆಸ್ಟ್ · ತಕ್ಷಣ",
        simpleSaveGif: "ಆನಿಮೇಟೆಡ್ GIF ಉಳಿಸಿ",
        simpleSaveGifSub: "ಲೂಪ್ ಆನಿಮೇಷನ್ · WhatsApp ಸ್ಟೇಟಸ್",
        simpleSaveTiltVideo: "3D Tilt ವೀಡಿಯೊ ಉಳಿಸಿ",
        simpleSaveTiltVideoSub: "ತಿರುಗುವ 3D ಕಾರ್ಡ್ ವೀಡಿಯೊ",
        simpleExport3dVideoSub: "Fantasy 3D ವರ್ಲ್ಡ್ ವೀಡಿಯೊ",
        simpleProPacks: "👑 ವಾಟರ್‌ಮಾರ್ಕ್ ತೆಗೆಯಿರಿ / Pro ಪ್ಯಾಕ್‌ಗಳು (₹29 · ₹99 · ₹149)",
        simpleProUnlocked: "👑 Pro ಅನ್‌ಲಾಕ್",
        simpleMoreOptions: "⚙️ ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳು",
        simplePreviewExtras: "✨ ಇನ್ನಷ್ಟು ಪ್ರಿವ್ಯೂಗಳು (3D ಲಕೋಟೆ · ಸಿನಿಮಾ · 3D Tilt & Flip)",
        simpleClose: "ಮುಚ್ಚಿ"
      }
    };
    Object.keys(CALM_UI).forEach(function (lang) {
      if (typeof UI !== "undefined" && UI[lang]) Object.assign(UI[lang], CALM_UI[lang]);
    });
  })();

})();
