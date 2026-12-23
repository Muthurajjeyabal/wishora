/* Wishora – by JMR Apps. Runs fully in the browser; nothing is uploaded. */
(function () {
  "use strict";

  var SECTIONS = [
    { id: "festival", label: "பண்டிகை வாழ்த்துக்கள்", hint: "பொங்கல், தீபாவளி, புத்தாண்டு போன்ற பண்டிகைகளுக்கு" },
    { id: "invite", label: "அழைப்பிதழ்கள்", hint: "திருமணம், பிறந்தநாள் விழா, வீடு புகுவிழா" },
    { id: "birthday", label: "பிறந்தநாள் வாழ்த்துக்கள்", hint: "குடும்பம், நண்பர்களின் பிறந்தநாளுக்கு" },
    { id: "anniversary", label: "திருமண நாள் வாழ்த்துக்கள்", hint: "தம்பதியரின் திருமண நாளுக்கு" }
  ];

  var OCCASIONS = {
    festival: [
      { id: "newyear", label: "புத்தாண்டு (New Year)", title: "இனிய புத்தாண்டு நல்வாழ்த்துக்கள்", message: "புதிய ஆண்டு உங்கள் வாழ்வில் மகிழ்ச்சியும் ஆரோக்கியமும் தரட்டும்.", motif: "✦" },
      { id: "pongal", label: "பொங்கல் (Pongal)", title: "இனிய பொங்கல் நல்வாழ்த்துக்கள்", message: "பொங்கல் பொங்கி, உங்கள் இல்லத்தில் மகிழ்ச்சி பொங்கட்டும்.", motif: "☀" },
      { id: "christmas", label: "கிறிஸ்துமஸ் (Christmas)", title: "கிறிஸ்துமஸ் நல்வாழ்த்துக்கள்", message: "அன்பும் அமைதியும் நிறைந்த கிறிஸ்துமஸ் அமையட்டும்.", motif: "✧" },
      { id: "republic", label: "குடியரசு தினம் (Republic Day)", title: "குடியரசு தின நல்வாழ்த்துக்கள்", message: "ஒற்றுமையும் பெருமையும் நிறைந்த குடியரசு தினம்.", motif: "❋" },
      { id: "diwali", label: "தீபாவளி (Diwali)", title: "இனிய தீபாவளி நல்வாழ்த்துக்கள்", message: "தீபங்கள் போல் உங்கள் வாழ்க்கை ஒளிரட்டும்.", motif: "❈" },
      { id: "eid", label: "ரம்ஜான் (Eid)", title: "ரம்ஜான் நல்வாழ்த்துக்கள்", message: "அமைதியும் மகிழ்ச்சியும் நிறைந்த ரம்ஜான் திருநாள்.", motif: "☾" },
      { id: "tamilnewyear", label: "தமிழ்ப் புத்தாண்டு", title: "தமிழ்ப் புத்தாண்டு நல்வாழ்த்துக்கள்", message: "இந்தப் புத்தாண்டு நலம், வளம், மகிழ்ச்சி தரட்டும்.", motif: "✿" },
      { id: "onam", label: "ஓணம் (Onam)", title: "ஓணம் நல்வாழ்த்துக்கள்", message: "மகிழ்ச்சியும் செழிப்பும் நிறைந்த ஓணம் அமையட்டும்.", motif: "❀" },
      { id: "holi", label: "ஹோலி (Holi)", title: "ஹோலி நல்வாழ்த்துக்கள்", message: "வண்ணங்கள் போல் உங்கள் வாழ்வு மகிழ்ச்சியால் நிறையட்டும்.", motif: "✺" }
    ],
    invite: [
      { id: "wedding", label: "திருமண அழைப்பிதழ் (Wedding)", title: "திருமண அழைப்பிதழ்", message: "எங்கள் திருமண விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை வாழ்த்திட அன்புடன் அழைக்கிறோம்.", motif: "❦" },
      { id: "engagement", label: "நிச்சயதார்த்தம் (Engagement)", title: "நிச்சயதார்த்த அழைப்பிதழ்", message: "எங்கள் நிச்சயதார்த்த விழாவிற்கு தாங்கள் வருகை தர அன்புடன் அழைக்கிறோம்.", motif: "❦" },
      { id: "bdayparty", label: "பிறந்தநாள் விழா (Birthday party)", title: "பிறந்தநாள் அழைப்பிதழ்", message: "எங்கள் குழந்தையின் பிறந்தநாள் விழாவிற்கு உங்களை அன்புடன் அழைக்கிறோம்.", motif: "★" },
      { id: "housewarming", label: "வீடு புகுவிழா (Housewarming)", title: "வீடு புகுவிழா அழைப்பிதழ்", message: "எங்கள் புதிய இல்லத்தின் புகுவிழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தர அன்புடன் அழைக்கிறோம்.", motif: "⌂" },
      { id: "naming", label: "பெயர் சூட்டு விழா", title: "பெயர் சூட்டு விழா அழைப்பிதழ்", message: "எங்கள் குழந்தையின் பெயர் சூட்டு விழாவிற்கு தாங்கள் வருகை தர அன்புடன் அழைக்கிறோம்.", motif: "✿" }
    ],
    birthday: [
      { id: "bday", label: "பிறந்தநாள் (Birthday)", title: "இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்", message: "உங்கள் வாழ்வில் மகிழ்ச்சியும் ஆரோக்கியமும் என்றும் நிலைத்திருக்க வாழ்த்துகிறேன்.", motif: "★" }
    ],
    anniversary: [
      { id: "anniv", label: "திருமண நாள் (Anniversary)", title: "திருமண நாள் நல்வாழ்த்துக்கள்", message: "உங்கள் அன்பும் ஒற்றுமையும் என்றும் தொடர வாழ்த்துகிறேன்.", motif: "♥" }
    ]
  };

  var TEMPLATES = [
    { id: "classic", name: "பாரம்பரியம்", paid: false, bg: "#7A1F2B", bg2: "#5A1420", ink: "#FFF6E0", accent: "#E8C27A", frame: "double" },
    { id: "simple", name: "எளிமை", paid: false, bg: "#FFF8EC", bg2: "#F6EAD3", ink: "#3B2A1A", accent: "#B5651D", frame: "single" },
    { id: "fresh", name: "பசுமை", paid: false, bg: "#1F5A45", bg2: "#164233", ink: "#F4FFF8", accent: "#CFE9B0", frame: "band" },
    { id: "royal", name: "அரச பொன் (அசைவு)", paid: true, bg: "#14213D", bg2: "#1F2F55", ink: "#FFF4D6", accent: "#F2C14E", frame: "double" },
    { id: "blossom", name: "மலர் மழை (அசைவு)", paid: true, bg: "#FBE4EC", bg2: "#F6CFDD", ink: "#5A1F3A", accent: "#C2456E", frame: "arch" },
    { id: "sparkle", name: "ஒளி வீச்சு (அசைவு)", paid: true, bg: "#2B1B4D", bg2: "#432A73", ink: "#FFFFFF", accent: "#FFD166", frame: "band" }
  ];

  var PHOTOS = [
    { id: "none", label: "புகைப்படம் வேண்டாம்" },
    { id: "family", label: "மாதிரி: குடும்பம்" },
    { id: "couple", label: "மாதிரி: தம்பதி" },
    { id: "child", label: "மாதிரி: குழந்தை" },
    { id: "pot", label: "மாதிரி: பொங்கல் பானை" }
  ];

  var DEFAULTS = {
    festival: { to: "அனைவருக்கும்", from: "உங்கள் குடும்பத்தினர்", when: "", place: "" },
    invite: { to: "பிரியா & கார்த்திக்", from: "இப்படிக்கு: இருவீட்டுக் குடும்பத்தினர்", when: "ஞாயிறு, காலை 9:00", place: "மதுரை" },
    birthday: { to: "அன்பு", from: "அப்பா", when: "", place: "" },
    anniversary: { to: "ராஜா & லட்சுமி", from: "உங்கள் குடும்பம்", when: "", place: "" }
  };

  var SIZES = [
    { id: "post", label: "Instagram 4:5", w: 1080, h: 1350, wide: false },
    { id: "status", label: "WhatsApp Status 9:16", w: 1080, h: 1920, wide: false },
    { id: "square", label: "சதுரம் 1:1", w: 1080, h: 1080, wide: false },
    { id: "facebook", label: "Facebook 1.91:1", w: 1200, h: 628, wide: true }
  ];

  var FONT = '"Noto Sans Tamil", "Catamaran", "Hind Madurai", system-ui, sans-serif';

  var state = {
    section: "festival",
    occ: { festival: "newyear", invite: "wedding", birthday: "bday", anniversary: "anniv" },
    to: DEFAULTS.festival.to,
    from: DEFAULTS.festival.from,
    when: "",
    place: "",
    messages: {},
    photo: "none",
    upload: null,
    template: "classic",
    premium: false,
    motion: true,
    size: "post"
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function currentOcc() {
    var list = OCCASIONS[state.section];
    for (var i = 0; i < list.length; i++) if (list[i].id === state.occ[state.section]) return list[i];
    return list[0];
  }
  function currentTpl() {
    for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].id === state.template) return TEMPLATES[i];
    return TEMPLATES[0];
  }
  function msgKey() { return state.section + ":" + currentOcc().id; }
  function currentMessage() {
    var k = msgKey();
    return Object.prototype.hasOwnProperty.call(state.messages, k) ? state.messages[k] : currentOcc().message;
  }
  function hasWatermark() { return !(state.premium && currentTpl().paid); }

  function personSvg(x, y, s, shirt, skin) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-26 70 C-26 38 -14 30 0 30 C14 30 26 38 26 70 Z" fill="' + shirt + '"/><circle cx="0" cy="12" r="15" fill="' + skin + '"/><path d="M-15 8 C-15 -8 15 -8 15 8 C10 0 -10 0 -15 8 Z" fill="#2A1A12"/></g>';
  }
  function samplePhotoInner(id) {
    var sky = id === "pot" ? "#FFE2A8" : id === "couple" ? "#F7D9E3" : id === "child" ? "#D8ECF8" : "#E4EFD9";
    var body = "";
    if (id === "family") body = personSvg(62, 78, 1.15, "#2F6DB5", "#B8794F") + personSvg(138, 78, 1.15, "#C2456E", "#C98A5E") + personSvg(100, 112, 0.8, "#E0A526", "#C98A5E");
    if (id === "couple") body = personSvg(72, 80, 1.25, "#F4EDE0", "#B8794F") + personSvg(128, 80, 1.25, "#B3243C", "#C98A5E");
    if (id === "child") body = personSvg(100, 78, 1.35, "#3E9C6B", "#C98A5E");
    if (id === "pot") body = '<path d="M70 70 C60 40 80 30 75 10 M100 68 C95 40 110 30 105 5 M130 70 C125 45 140 35 135 12" stroke="#FFFFFF" stroke-width="6" fill="none" opacity="0.8" stroke-linecap="round"/><ellipse cx="100" cy="78" rx="46" ry="10" fill="#FFFDF5"/><path d="M54 78 C54 150 70 180 100 180 C130 180 146 150 146 78 Z" fill="#B5622A"/><path d="M62 100 L138 100" stroke="#F2D27A" stroke-width="5"/><path d="M60 120 C80 130 120 130 140 120" stroke="#7A3E17" stroke-width="3" fill="none"/>';
    return '<rect width="200" height="200" fill="' + sky + '"/><circle cx="160" cy="40" r="22" fill="#FFFFFF" opacity="0.5"/>' + body;
  }
  function samplePhotoSvg(id) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">' + samplePhotoInner(id) + "</svg>";
  }

  /* ---------- live preview (SVG) ---------- */
  var uid = 0;
  function wrapByChars(text, maxChars) {
    var words = String(text).trim().split(/\s+/).filter(Boolean);
    var lines = [], line = "";
    words.forEach(function (w) {
      var next = line ? line + " " + w : w;
      if (line && next.length > maxChars) { lines.push(line); line = w; } else line = next;
    });
    if (line) lines.push(line);
    return lines;
  }

  function renderPreview(svg, W, H, wide, compact) {
    var t = currentTpl(), occ = currentOcc();
    var isInvite = state.section === "invite";
    var hasPhoto = state.upload !== null || state.photo !== "none";
    var anim = state.motion && t.paid;
    var u = (wide ? Math.min(W, H * 1.5) : W) / 100;
    var scale = wide ? 0.78 : compact ? 0.82 : 1;
    var id = "c" + (++uid);
    var parts = [];
    parts.push('<defs><radialGradient id="g' + id + '" cx="50%" cy="20%" r="80%"><stop offset="0" stop-color="' + t.bg2 + '"/><stop offset="1" stop-color="' + t.bg + '"/></radialGradient><clipPath id="p' + id + '"><circle cx="0" cy="0" r="1"/></clipPath></defs>');
    parts.push('<rect width="' + W + '" height="' + H + '" rx="10" fill="url(#g' + id + ')"/>');
    var inset = 0.04 * W;
    if (t.frame === "double") {
      parts.push('<rect x="' + inset + '" y="' + inset + '" width="' + (W - 2 * inset) + '" height="' + (H - 2 * inset) + '" rx="8" fill="none" stroke="' + t.accent + '" stroke-width="' + Math.max(1.5, 0.006 * W) + '"/>');
      var o = inset + 0.018 * W;
      parts.push('<rect x="' + o + '" y="' + o + '" width="' + (W - 2 * o) + '" height="' + (H - 2 * o) + '" rx="6" fill="none" stroke="' + t.accent + '" stroke-width="' + Math.max(1, 0.003 * W) + '"/>');
    } else if (t.frame === "single") {
      parts.push('<rect x="' + inset + '" y="' + inset + '" width="' + (W - 2 * inset) + '" height="' + (H - 2 * inset) + '" rx="6" fill="none" stroke="' + t.accent + '" stroke-width="' + Math.max(1, 0.003 * W) + '"/>');
    } else if (t.frame === "arch") {
      var ax = inset, ay = inset, aw = W - 2 * inset, ah = H - 2 * inset, r = aw / 2;
      parts.push('<path d="M' + ax + ' ' + (ay + ah) + ' L' + ax + ' ' + (ay + r * 0.55) + ' A' + r + ' ' + (r * 0.55) + ' 0 0 1 ' + (ax + aw) + ' ' + (ay + r * 0.55) + ' L' + (ax + aw) + ' ' + (ay + ah) + ' Z" fill="none" stroke="' + t.accent + '" stroke-width="' + Math.max(1.5, 0.005 * W) + '"/>');
    } else {
      var b = 0.025 * W;
      parts.push('<rect x="0" y="0" width="' + W + '" height="' + b + '" fill="' + t.accent + '"/><rect x="0" y="' + (H - b) + '" width="' + W + '" height="' + b + '" fill="' + t.accent + '"/>');
    }
    if (anim) {
      var xs = [8, 22, 37, 51, 66, 80, 92];
      xs.forEach(function (x, i) {
        var sym = t.id === "blossom" ? "❀" : t.id === "royal" ? "✦" : "✧";
        var fs = (10 + (i % 3) * 4) * scale * (W / 340);
        if (t.id === "sparkle") {
          var yy = (((i * 29) % 85) + 5) / 100 * H;
          parts.push('<text x="' + (x / 100 * W) + '" y="' + yy + '" font-size="' + fs + '" fill="' + t.accent + '" text-anchor="middle"><animate attributeName="opacity" values="0.15;1;0.15" dur="2.2s" begin="' + (i * 0.3) + 's" repeatCount="indefinite"/></text>');
        } else {
          parts.push('<text x="' + (x / 100 * W) + '" y="' + H + '" font-size="' + fs + '" fill="' + t.accent + '" text-anchor="middle" opacity="0.9"><animateTransform attributeName="transform" type="translate" from="0 0" to="0 ' + (-H * 1.1) + '" dur="5.5s" begin="' + (i * 0.7) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.9;0.9;0" dur="5.5s" begin="' + (i * 0.7) + 's" repeatCount="indefinite"/></text>');
        }
      });
    }

    var blocks = [];
    blocks.push({ text: occ.title, size: 6.4 * u * scale, weight: 700, color: t.ink, gap: 2.2 * u });
    if (state.to.trim()) blocks.push({ text: state.to, size: (isInvite ? 6 : 5) * u * scale, weight: 600, color: t.accent, gap: 1.8 * u });
    if (isInvite && (state.when.trim() || state.place.trim())) {
      var wl = state.when.trim() && state.place.trim() ? state.when + " · " + state.place : state.when + state.place;
      blocks.push({ text: wl, size: 3.8 * u * scale, weight: 400, color: t.ink, gap: 1.8 * u });
    }
    var msg = currentMessage();
    if (msg.trim()) blocks.push({ text: msg, size: 3.7 * u * scale, weight: 400, color: t.ink, gap: 1.8 * u });
    if (state.from.trim()) blocks.push({ text: isInvite ? state.from : "அன்புடன், " + state.from, size: 3.6 * u * scale, weight: 400, color: t.ink, italic: true, gap: 0 });

    function photoEl(cx, cy, r) {
      var inner;
      if (state.upload !== null) inner = '<image href="' + state.upload + '" x="' + (-r) + '" y="' + (-r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" preserveAspectRatio="xMidYMid slice"/>';
      else inner = '<svg x="' + (-r) + '" y="' + (-r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">' + samplePhotoInner(state.photo) + "</svg>";
      return '<g transform="translate(' + cx + ' ' + cy + ')"><clipPath id="pc' + id + Math.round(cx) + Math.round(cy) + '"><circle r="' + r + '"/></clipPath><g clip-path="url(#pc' + id + Math.round(cx) + Math.round(cy) + ')">' + inner + '</g><circle r="' + r + '" fill="none" stroke="' + t.accent + '" stroke-width="' + Math.max(2, 0.008 * W) + '"/></g>';
    }
    function textBlock(b, x, y, maxCharsWidth) {
      var maxChars = Math.max(8, Math.floor(maxCharsWidth / (b.size * 0.52)));
      var lines = wrapByChars(b.text, maxChars);
      var out = "";
      lines.forEach(function (ln) {
        out += '<text x="' + x + '" y="' + y + '" font-size="' + b.size + '" font-weight="' + b.weight + '" fill="' + b.color + '" text-anchor="middle"' + (b.italic ? ' font-style="italic" opacity="0.92"' : "") + ' dominant-baseline="hanging" font-family=\'' + FONT + "\'>" + esc(ln) + "</text>";
        y += b.size * 1.35;
      });
      return { svg: out, y: y + b.gap, h: lines.length * b.size * 1.35 + b.gap };
    }

    if (wide) {
      var left = 0.08 * W, right = 0.92 * W, textLeft = left;
      if (hasPhoto) {
        var rr = 0.2 * H, cx = left + rr;
        parts.push(photoEl(cx, H / 2, rr));
        textLeft = cx + rr + 0.04 * W;
      }
      var tw = right - textLeft;
      var total = 0;
      blocks.forEach(function (b) { var mc = Math.max(8, Math.floor(tw * 0.96 / (b.size * 0.52))); total += wrapByChars(b.text, mc).length * b.size * 1.35 + b.gap; });
      var yy = (H - total) / 2;
      blocks.forEach(function (b) { var res = textBlock(b, textLeft + tw / 2, yy, tw * 0.96); parts.push(res.svg); yy = res.y; });
    } else {
      var maxW = 0.8 * W;
      var motif = 9 * u * scale;
      var pr = hasPhoto ? 0.15 * W * scale : 0;
      var tot = motif * 1.2 + 2.2 * u;
      if (hasPhoto) tot += pr * 2 + 2.5 * u;
      blocks.forEach(function (b) { var mc = Math.max(8, Math.floor(maxW / (b.size * 0.52))); tot += wrapByChars(b.text, mc).length * b.size * 1.35 + b.gap; });
      var y0 = Math.max(0.08 * H, (H - tot) / 2);
      parts.push('<text x="' + (W / 2) + '" y="' + y0 + '" font-size="' + motif + '" fill="' + t.accent + '" text-anchor="middle" dominant-baseline="hanging">' + esc(occ.motif) + "</text>");
      y0 += motif * 1.2 + 2.2 * u;
      var r0 = textBlock(blocks[0], W / 2, y0, maxW);
      parts.push(r0.svg); y0 = r0.y;
      if (hasPhoto) { parts.push(photoEl(W / 2, y0 + pr, pr)); y0 += pr * 2 + 2.5 * u; }
      for (var i = 1; i < blocks.length; i++) { var ri = textBlock(blocks[i], W / 2, y0, maxW); parts.push(ri.svg); y0 = ri.y; }
    }
    if (hasWatermark()) {
      parts.push('<text x="' + (W * 0.95) + '" y="' + (H * 0.965) + '" font-size="' + (3 * (W / 100) * scale) + '" fill="' + t.ink + '" opacity="0.7" text-anchor="end" font-family=\'' + FONT + "\'>Wishora</text>");
    }
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = parts.join("");
  }

  /* ---------- PNG export (canvas) ---------- */
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = document.createElement("img");
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error("image load failed")); };
      img.src = src;
    });
  }
  function wrapText(ctx, text, maxWidth) {
    var words = String(text).trim().split(/\s+/).filter(Boolean);
    var lines = [], line = "";
    words.forEach(function (w) {
      var next = line ? line + " " + w : w;
      if (line && ctx.measureText(next).width > maxWidth) { lines.push(line); line = w; } else line = next;
    });
    if (line) lines.push(line);
    return lines;
  }
  function drawCover(ctx, img, cx, cy, r) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    var s = Math.max(2 * r / iw, 2 * r / ih), dw = iw * s, dh = ih * s;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh); ctx.restore();
  }

  function renderCardPng(size) {
    var t = currentTpl(), occ = currentOcc();
    var W = size.w, H = size.h;
    var canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext("2d");
    if (!ctx) return Promise.reject(new Error("canvas not available"));
    var u = (size.wide ? Math.min(W, H * 1.5) : W) / 100;
    var isInvite = state.section === "invite";
    var hasPhoto = state.upload !== null || state.photo !== "none";

    var g = ctx.createRadialGradient(W / 2, H * 0.2, 0, W / 2, H * 0.2, Math.max(W, H) * 0.8);
    g.addColorStop(0, t.bg2); g.addColorStop(1, t.bg);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var inset = 0.04 * W;
    ctx.strokeStyle = t.accent;
    if (t.frame === "double") {
      ctx.lineWidth = Math.max(2, 0.006 * W);
      ctx.strokeRect(inset, inset, W - 2 * inset, H - 2 * inset);
      var o = inset + 0.018 * W;
      ctx.lineWidth = Math.max(1, 0.003 * W);
      ctx.strokeRect(o, o, W - 2 * o, H - 2 * o);
    } else if (t.frame === "single" || t.frame === "arch") {
      ctx.lineWidth = Math.max(2, 0.005 * W);
      ctx.strokeRect(inset, inset, W - 2 * inset, H - 2 * inset);
    } else {
      ctx.fillStyle = t.accent;
      var b = 0.025 * W;
      ctx.fillRect(0, 0, W, b); ctx.fillRect(0, H - b, W, b);
    }

    var photoPromise = Promise.resolve(null);
    if (hasPhoto) {
      var srcUrl = state.upload !== null ? state.upload : "data:image/svg+xml;charset=utf-8," + encodeURIComponent(samplePhotoSvg(state.photo));
      photoPromise = loadImage(srcUrl);
    }

    return photoPromise.then(function (photoImg) {
      var blocks = [];
      blocks.push({ text: occ.title, size: 6.4 * u, weight: "700", color: t.ink, gap: 2.2 * u });
      if (state.to.trim()) blocks.push({ text: state.to, size: (isInvite ? 6 : 5) * u, weight: "600", color: t.accent, gap: 1.8 * u });
      if (isInvite && (state.when.trim() || state.place.trim())) {
        var wl = state.when.trim() && state.place.trim() ? state.when + " · " + state.place : state.when + state.place;
        blocks.push({ text: wl, size: 3.8 * u, weight: "400", color: t.ink, gap: 1.8 * u });
      }
      var msg = currentMessage();
      if (msg.trim()) blocks.push({ text: msg, size: 3.7 * u, weight: "400", color: t.ink, gap: 1.8 * u });
      if (state.from.trim()) blocks.push({ text: isInvite ? state.from : "அன்புடன், " + state.from, size: 3.6 * u, weight: "400", color: t.ink, italic: true, alpha: 0.92, gap: 0 });
      function font(bk) { return (bk.italic ? "italic " : "") + bk.weight + " " + bk.size + "px " + FONT; }
      function measure(maxWidth) { var h = 0; blocks.forEach(function (bk) { ctx.font = font(bk); h += wrapText(ctx, bk.text, maxWidth).length * bk.size * 1.35 + bk.gap; }); return h; }
      function drawBlocks(x, top, maxWidth) {
        var y = top;
        blocks.forEach(function (bk) {
          ctx.font = font(bk); ctx.fillStyle = bk.color; ctx.globalAlpha = bk.alpha == null ? 1 : bk.alpha;
          ctx.textAlign = "center"; ctx.textBaseline = "top";
          wrapText(ctx, bk.text, maxWidth).forEach(function (ln) { ctx.fillText(ln, x, y); y += bk.size * 1.35; });
          y += bk.gap;
        });
        ctx.globalAlpha = 1;
      }
      function shrink(total, avail) { if (total <= avail || total <= 0) return; var k = avail / total; blocks.forEach(function (bk) { bk.size *= k; bk.gap *= k; }); }

      if (size.wide) {
        var left = 0.08 * W, right = 0.92 * W, textLeft = left;
        if (photoImg) {
          var r = 0.2 * H, cx = left + r;
          drawCover(ctx, photoImg, cx, H / 2, r);
          ctx.strokeStyle = t.accent; ctx.lineWidth = Math.max(3, 0.008 * W);
          ctx.beginPath(); ctx.arc(cx, H / 2, r, 0, Math.PI * 2); ctx.stroke();
          textLeft = cx + r + 0.04 * W;
        }
        var tw = right - textLeft;
        shrink(measure(tw * 0.96), 0.8 * H);
        drawBlocks(textLeft + tw / 2, (H - measure(tw * 0.96)) / 2, tw * 0.96);
      } else {
        var maxWidth = 0.8 * W, motifSize = 9 * u, photoR = hasPhoto ? 0.15 * W : 0;
        var extra = motifSize * 1.2 + 2.2 * u;
        if (hasPhoto) extra += photoR * 2 + 2.5 * u;
        shrink(extra + measure(maxWidth), 0.82 * H);
        var total = extra + measure(maxWidth);
        var y = Math.max(0.09 * H, (H - total) / 2);
        ctx.font = "400 " + motifSize + "px " + FONT; ctx.fillStyle = t.accent; ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillText(occ.motif, W / 2, y);
        y += motifSize * 1.2 + 2.2 * u;
        var title = blocks[0];
        ctx.font = font(title); ctx.fillStyle = title.color;
        wrapText(ctx, title.text, maxWidth).forEach(function (ln) { ctx.fillText(ln, W / 2, y); y += title.size * 1.35; });
        y += title.gap;
        if (photoImg) {
          drawCover(ctx, photoImg, W / 2, y + photoR, photoR);
          ctx.strokeStyle = t.accent; ctx.lineWidth = Math.max(3, 0.008 * W);
          ctx.beginPath(); ctx.arc(W / 2, y + photoR, photoR, 0, Math.PI * 2); ctx.stroke();
          y += photoR * 2 + 2.5 * u;
        }
        var rest = blocks.slice(1); blocks.length = 0; rest.forEach(function (x) { blocks.push(x); });
        drawBlocks(W / 2, y, maxWidth);
      }

      if (hasWatermark()) {
        ctx.font = "400 " + (3 * (W / 100)) + "px " + FONT;
        ctx.fillStyle = t.ink; ctx.globalAlpha = 0.7; ctx.textAlign = "right"; ctx.textBaseline = "bottom";
        ctx.fillText("Wishora", W * 0.95, H * 0.965); ctx.globalAlpha = 1;
      }
      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) { blob ? resolve(blob) : reject(new Error("toBlob failed")); }, "image/png");
      });
    });
  }

  /* ---------- UI ---------- */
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
      secBox.appendChild(chipButton(s.label, state.section === s.id, function () { pickSection(s.id); }));
    });
    var hint = SECTIONS.filter(function (s) { return s.id === state.section; })[0];
    $("section-hint").textContent = hint ? hint.hint : "";

    var list = OCCASIONS[state.section];
    var occWrap = $("occasion-wrap");
    var sel = $("occasion");
    sel.innerHTML = "";
    list.forEach(function (o) {
      var op = document.createElement("option");
      op.value = o.id; op.textContent = o.label;
      sel.appendChild(op);
    });
    sel.value = currentOcc().id;
    occWrap.hidden = list.length < 2;

    var isInvite = state.section === "invite";
    $("to-label").textContent = isInvite ? "3. மணமக்கள் / விழா நாயகர் பெயர்" : "3. யாருக்கு (பெயர்)";
    $("from-label").textContent = isInvite ? "அழைப்பவர்" : "அனுப்புபவர் பெயர்";
    $("to").value = state.to;
    $("from").value = state.from;
    $("invite-extra").hidden = !isInvite;
    $("when").value = state.when;
    $("place").value = state.place;
    $("message").value = currentMessage();

    var ph = $("photos");
    ph.innerHTML = "";
    PHOTOS.forEach(function (p) {
      ph.appendChild(chipButton(p.label, state.upload === null && state.photo === p.id, function () { state.photo = p.id; state.upload = null; update(); }));
    });
    $("photo-note").textContent = state.upload !== null ? "உங்கள் புகைப்படம் முன்னோட்டத்தில் உள்ளது." : "உங்கள் சொந்த புகைப்படத்தைத் தேர்ந்தெடுக்கலாம். அது உங்கள் மொபைல் அல்லது கணினியிலேயே பயன்படுத்தப்படும்; எங்கும் பதிவேற்றப்படாது.";

    var tb = $("templates");
    tb.innerHTML = "";
    TEMPLATES.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "tpl";
      b.setAttribute("aria-pressed", t.id === state.template ? "true" : "false");
      var locked = t.paid && !state.premium;
      b.innerHTML = '<div class="sw" style="background: radial-gradient(circle at 50% 20%, ' + t.bg2 + ", " + t.bg + "); color: " + t.accent + '">' + esc(currentOcc().motif) + '</div><div class="nm">' + esc(t.name) + '</div><div class="pr">' + (t.paid ? (locked ? "கட்டணம் · மாதிரி" : "கட்டணம்") : "இலவசம்") + "</div>";
      b.addEventListener("click", function () { state.template = t.id; update(); });
      tb.appendChild(b);
    });

    var sz = $("sizes");
    sz.innerHTML = "";
    SIZES.forEach(function (z) {
      sz.appendChild(chipButton(z.label, state.size === z.id, function () { state.size = z.id; update(); }));
    });
    $("motion-wrap").hidden = !currentTpl().paid;
    $("motion").checked = state.motion;
    $("premium").checked = state.premium;
  }

  function pickSection(s) {
    state.section = s;
    state.to = DEFAULTS[s].to; state.from = DEFAULTS[s].from; state.when = DEFAULTS[s].when; state.place = DEFAULTS[s].place;
    update();
  }

  function chooseOccasion(sec, occId, photo) {
    state.section = sec;
    state.occ[sec] = occId;
    state.to = DEFAULTS[sec].to; state.from = DEFAULTS[sec].from; state.when = DEFAULTS[sec].when; state.place = DEFAULTS[sec].place;
    if (photo && state.upload === null) state.photo = photo;
    update();
  }

  function update() {
    buildControls();
    renderPreview($("preview"), 400, 500, false, false);
    var t = currentTpl();
    $("preview-caption").textContent = "நேரடி முன்னோட்டம் · " + t.name + " · " + (hasWatermark() ? "வாட்டர்மார்க் உள்ளது" : "வாட்டர்மார்க் இல்லை");
    renderPreview($("share-status"), 450, 800, false, true);
    renderPreview($("share-post"), 400, 500, false, true);
    renderPreview($("share-facebook"), 764, 400, true, true);
    var st = $("plan-status");
    if (st) st.textContent = t.paid ? (state.premium ? "கட்டண டெம்ப்ளேட், வாட்டர்மார்க் இல்லை" : "கட்டண டெம்ப்ளேட்டின் மாதிரி, வாட்டர்மார்க்குடன்") : "இலவச டெம்ப்ளேட், வாட்டர்மார்க்குடன்";
  }

  var lastUrl = null;
  function download() {
    var size = SIZES.filter(function (z) { return z.id === state.size; })[0] || SIZES[0];
    var note = $("download-note");
    note.textContent = "படம் தயாராகிறது...";
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    ready.then(function () { return renderCardPng(size); }).then(function (blob) {
      if (lastUrl) URL.revokeObjectURL(lastUrl);
      var url = URL.createObjectURL(blob);
      lastUrl = url;
      var name = "wishora-" + currentOcc().id + "-" + size.w + "x" + size.h + ".png";
      var a = document.createElement("a");
      a.href = url; a.download = name; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove();
      var img = $("download-img");
      img.src = url; img.hidden = false;
      var link = $("download-link");
      link.href = url; link.download = name; link.hidden = false;
      link.textContent = "மீண்டும் பதிவிறக்கு: " + name;
      note.textContent = "படம் தயார்: " + name + " (" + Math.round(blob.size / 1024) + " KB). பதிவிறக்கம் தொடங்கவில்லை என்றால், கீழே உள்ள படத்தை நீண்ட நேரம் அழுத்தி (மொபைல்) அல்லது வலது கிளிக் செய்து (கணினி) சேமிக்கவும்.";
      window.__wishoraLastDownload = { name: name, size: blob.size, w: size.w, h: size.h };
    }).catch(function () {
      note.textContent = "படத்தை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.";
    });
  }

  function init() {
    if (!$("maker")) return;
    var body = document.body;
    var ps = body.getAttribute("data-section");
    var po = body.getAttribute("data-occasion");
    var pp = body.getAttribute("data-photo");
    if (ps && OCCASIONS[ps]) {
      state.section = ps;
      state.to = DEFAULTS[ps].to; state.from = DEFAULTS[ps].from; state.when = DEFAULTS[ps].when; state.place = DEFAULTS[ps].place;
      if (po) state.occ[ps] = po;
      if (pp) state.photo = pp;
    }
    $("occasion").addEventListener("change", function (e) { state.occ[state.section] = e.target.value; update(); });
    $("to").addEventListener("input", function (e) { state.to = e.target.value; update(); });
    $("from").addEventListener("input", function (e) { state.from = e.target.value; update(); });
    $("when").addEventListener("input", function (e) { state.when = e.target.value; update(); });
    $("place").addEventListener("input", function (e) { state.place = e.target.value; update(); });
    $("message").addEventListener("input", function (e) { state.messages[msgKey()] = e.target.value; update(); });
    $("reset-message").addEventListener("click", function () { delete state.messages[msgKey()]; update(); });
    $("photo-file").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      if (f.type.indexOf("image/") !== 0) { $("photo-note").textContent = "படக் கோப்பை மட்டும் தேர்ந்தெடுக்கவும்."; return; }
      var reader = new FileReader();
      reader.onload = function () { if (typeof reader.result === "string") { state.upload = reader.result; update(); } };
      reader.onerror = function () { $("photo-note").textContent = "புகைப்படத்தைத் திறக்க முடியவில்லை. மாதிரி புகைப்படத்தைத் தேர்வு செய்யலாம்."; };
      reader.readAsDataURL(f);
    });
    $("motion").addEventListener("change", function (e) { state.motion = e.target.checked; update(); });
    $("premium").addEventListener("change", function (e) { state.premium = e.target.checked; update(); });
    $("download-btn").addEventListener("click", download);
    Array.prototype.forEach.call(document.querySelectorAll("[data-choose-section]"), function (btn) {
      btn.addEventListener("click", function () {
        chooseOccasion(btn.getAttribute("data-choose-section"), btn.getAttribute("data-choose-occasion"), btn.getAttribute("data-choose-photo"));
        var m = $("maker");
        if (m) m.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    update();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
