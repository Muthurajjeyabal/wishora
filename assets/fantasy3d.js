/* Wishora Interactive Fantasy 3D Studio (Three.js WebGL + Web Audio + Cinematic Video Export)
 * 4 Unique Real Interactive 3D Worlds:
 *   1. fantasy-magical-portal     - 01. Magical Portal
 *   2. fantasy-floating-universe  - 02. Floating Universe
 *   3. fantasy-crystal-lotus      - 03. Crystal Lotus
 *   4. fantasy-crystal-universe   - 04. Crystal Universe
 */
(function (global) {
  "use strict";

  var SCENES = [
    "fantasy-neon-christmas",
    "fantasy-neon-newyear",
    "fantasy-magical-portal",
    "fantasy-floating-universe",
    "fantasy-crystal-lotus",
    "fantasy-crystal-universe"
  ];

  function isNeonSpiralId(id) {
    return id === "fantasy-neon-christmas" || id === "fantasy-neon-newyear";
  }

  function isFantasyId(id) {
    return SCENES.indexOf(id) !== -1;
  }

  function easeOutCubic(t) {
    t = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - t, 3);
  }
  function easeInOutSine(t) {
    t = Math.max(0, Math.min(1, t));
    return -(Math.cos(Math.PI * t) - 1) / 2;
  }

  /* ---------- Procedural Canvas Textures ---------- */
  function makeGlowTexture(innerColor, midColor, outerColor) {
    var c = document.createElement("canvas");
    c.width = 128; c.height = 128;
    var ctx = c.getContext("2d");
    var g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, innerColor || "rgba(255,255,255,1)");
    g.addColorStop(0.28, midColor || "rgba(255,220,130,0.75)");
    g.addColorStop(0.65, outerColor || "rgba(160,90,255,0.22)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function makeVortexTexture() {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    var ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 512, 512);
    var cx = 256, cy = 256;
    var bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, 250);
    bg.addColorStop(0, "rgba(255,250,220,1)");
    bg.addColorStop(0.18, "rgba(255,190,110,0.92)");
    bg.addColorStop(0.45, "rgba(180,75,255,0.78)");
    bg.addColorStop(0.78, "rgba(75,24,160,0.38)");
    bg.addColorStop(1, "rgba(15,6,40,0)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    ctx.save();
    ctx.translate(cx, cy);
    for (var arm = 0; arm < 7; arm++) {
      ctx.save();
      ctx.rotate((arm / 7) * Math.PI * 2);
      ctx.beginPath();
      for (var i = 0; i < 70; i++) {
        var frac = i / 70;
        var ang = frac * 3.8;
        var rad = 10 + frac * 225;
        var x = Math.cos(ang) * rad;
        var y = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = arm % 2 === 0 ? "rgba(255,220,145,0.65)" : "rgba(225,130,255,0.58)";
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function makeSkyBackdropTexture(topHex, midHex, botHex, nebulaHex1, nebulaHex2) {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    var ctx = c.getContext("2d");
    var g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, topHex);
    g.addColorStop(0.55, midHex);
    g.addColorStop(1, botHex);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    // Nebula clouds
    var n1 = ctx.createRadialGradient(140, 170, 10, 140, 170, 210);
    n1.addColorStop(0, nebulaHex1);
    n1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = n1;
    ctx.fillRect(0, 0, 512, 512);

    var n2 = ctx.createRadialGradient(380, 290, 10, 380, 290, 220);
    n2.addColorStop(0, nebulaHex2);
    n2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = n2;
    ctx.fillRect(0, 0, 512, 512);

    // Crisp stars
    for (var i = 0; i < 180; i++) {
      var sx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      var sy = (Math.sin(i * 78.233) * 43758.5453) % 1;
      sx = (sx < 0 ? sx + 1 : sx) * 512;
      sy = (sy < 0 ? sy + 1 : sy) * 512;
      var sr = (i % 7 === 0) ? 1.9 : ((i % 3 === 0) ? 1.2 : 0.7);
      ctx.fillStyle = i % 5 === 0 ? "rgba(255,236,175,0.9)" : "rgba(235,245,255,0.8)";
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function makePortraitCanvasTexture(img, ringHex) {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    var ctx = c.getContext("2d");
    var cx = 256, cy = 256, r = 240;

    ctx.clearRect(0, 0, 512, 512);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Luminous studio backdrop behind cutout/transparent portraits
    var bg = ctx.createRadialGradient(cx, cy - 40, 20, cx, cy, r);
    bg.addColorStop(0, "#3b2266");
    bg.addColorStop(0.55, "#190e36");
    bg.addColorStop(1, "#090414");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      var iw = img.naturalWidth, ih = img.naturalHeight;
      var scale = Math.max(512 / iw, 512 / ih);
      var dw = iw * scale, dh = ih * scale;
      var dx = (512 - dw) / 2;
      // Bias slightly upward so faces/heads stay centered
      var dy = Math.min(0, (512 - dh) * 0.28);
      ctx.drawImage(img, dx, dy, dw, dh);
      if (window.WishoraPhotoStudio3D) {
        try { window.WishoraPhotoStudio3D.overlay(ctx, img, 0, 0, 512, 512, {}); } catch (_) {}
      }
    } else {
      // Elegant glowing golden silhouette emblem when no photo uploaded
      var sg = ctx.createRadialGradient(cx, cy - 20, 10, cx, cy, 170);
      sg.addColorStop(0, "rgba(255,235,165,0.45)");
      sg.addColorStop(1, "rgba(255,180,80,0)");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = "rgba(255,232,168,0.85)";
      ctx.beginPath();
      ctx.arc(cx, cy - 48, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, cy + 108, 112, 92, 0, Math.PI, 0, false);
      ctx.fill();
    }

    // Soft vignette inside rim
    var vig = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(8,4,20,0.48)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 512, 512);
    ctx.restore();

    // Inner metallic gold ring
    ctx.beginPath();
    ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx.strokeStyle = ringHex || "#ffd875";
    ctx.lineWidth = 10;
    ctx.stroke();

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function makeMetallicNameplateTexture(title, name, wish, accentHex) {
    var c = document.createElement("canvas");
    c.width = 1024; c.height = 420;
    var ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 1024, 420);

    var safeTitle = (title || "Happy Birthday").trim().slice(0, 44);
    var safeName = (name || "Dear Friend").trim().slice(0, 34);
    var safeWish = (wish || "").trim().slice(0, 90);

    // Subtle dark glass aura behind typography for crystal-clear readability in 3D space
    var aura = ctx.createRadialGradient(512, 200, 30, 512, 200, 470);
    aura.addColorStop(0, "rgba(10, 6, 26, 0.74)");
    aura.addColorStop(0.65, "rgba(10, 6, 26, 0.36)");
    aura.addColorStop(1, "rgba(10, 6, 26, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, 1024, 420);

    // Ornamental top golden divider
    var divG = ctx.createLinearGradient(220, 0, 804, 0);
    divG.addColorStop(0, "rgba(255,215,120,0)");
    divG.addColorStop(0.5, accentHex || "#ffe28a");
    divG.addColorStop(1, "rgba(255,215,120,0)");
    ctx.fillStyle = divG;
    ctx.fillRect(220, 38, 584, 3);

    // 1) Greeting Title (luminous silver-gold)
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 44px 'Playfair Display', 'Noto Sans Tamil', Georgia, serif";
    ctx.shadowColor = "rgba(0,0,0,0.9)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    var tg = ctx.createLinearGradient(0, 64, 0, 118);
    tg.addColorStop(0, "#ffffff");
    tg.addColorStop(0.5, "#ffe9a8");
    tg.addColorStop(1, "#e8b347");
    ctx.fillStyle = tg;
    ctx.fillText(safeTitle, 512, 92, 940);

    // 2) Hero 3D Metallic Extruded Name
    var nameSize = safeName.length > 18 ? 72 : (safeName.length > 12 ? 88 : 104);
    ctx.font = "900 " + nameSize + "px 'Cinzel Decorative', 'Playfair Display', 'Noto Sans Tamil', serif";
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.shadowBlur = 0;

    // 3D metallic depth extrusion stack
    for (var d = 10; d >= 1; d--) {
      ctx.fillStyle = d > 6 ? "#3c2104" : (d > 3 ? "#7a470a" : "#b87416");
      ctx.fillText(safeName, 512, 206 + d * 1.4, 940);
    }

    // Metallic gold sheen gradient face
    var ng = ctx.createLinearGradient(0, 148, 0, 260);
    ng.addColorStop(0, "#fffdf0");
    ng.addColorStop(0.24, "#ffe68a");
    ng.addColorStop(0.5, "#f3b838");
    ng.addColorStop(0.72, "#fff2ba");
    ng.addColorStop(1, "#b87312");
    ctx.fillStyle = ng;
    ctx.shadowColor = "rgba(255, 210, 95, 0.72)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 0;
    ctx.fillText(safeName, 512, 206, 940);

    // Bright bevel outline
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = "rgba(255,252,230,0.82)";
    ctx.strokeText(safeName, 512, 206, 940);

    // 3) Animated Short Wish line (if present)
    ctx.shadowColor = "rgba(0,0,0,0.9)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 2;
    if (safeWish) {
      ctx.font = "600 32px 'Playfair Display', 'Noto Sans Tamil', sans-serif";
      ctx.fillStyle = "#f4eaff";
      // Wrap up to 2 lines cleanly
      var words = safeWish.split(/\s+/);
      var l1 = "", l2 = "";
      for (var w = 0; w < words.length; w++) {
        var cand = l1 ? l1 + " " + words[w] : words[w];
        if (ctx.measureText(cand).width < 880 || !l1) l1 = cand;
        else l2 = l2 ? l2 + " " + words[w] : words[w];
      }
      ctx.fillText(l1, 512, l2 ? 314 : 332, 920);
      if (l2) ctx.fillText(l2, 512, 358, 920);
    }

    // Bottom ornamental golden bar
    ctx.fillStyle = divG;
    ctx.fillRect(280, 392, 464, 3);

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  /* ---------- Unique Web Audio API Synth per Fantasy 3D Scene ---------- */

  function makeLensFlareTexture(coreColor, streakColor, outerColor) {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 128;
    var ctx = c.getContext("2d");
    var cx = 256, cy = 64;

    // Wide horizontal anamorphic lens flare streak
    var hGrad = ctx.createLinearGradient(0, cy, 512, cy);
    hGrad.addColorStop(0, "rgba(0,0,0,0)");
    hGrad.addColorStop(0.18, outerColor || "rgba(255,165,40,0.16)");
    hGrad.addColorStop(0.42, streakColor || "rgba(255,220,110,0.72)");
    hGrad.addColorStop(0.5, coreColor || "rgba(255,255,245,1)");
    hGrad.addColorStop(0.58, streakColor || "rgba(255,220,110,0.72)");
    hGrad.addColorStop(0.82, outerColor || "rgba(255,165,40,0.16)");
    hGrad.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = hGrad;
    ctx.fillRect(0, cy - 3, 512, 6);

    // Softer secondary horizontal bloom
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = hGrad;
    ctx.fillRect(24, cy - 11, 464, 22);
    ctx.globalAlpha = 1;

    // Intense central radiant core
    var rGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 62);
    rGrad.addColorStop(0, "rgba(255,255,255,1)");
    rGrad.addColorStop(0.22, coreColor || "rgba(255,242,175,0.95)");
    rGrad.addColorStop(0.52, streakColor || "rgba(255,180,60,0.38)");
    rGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx.fill();

    // Subtle vertical cross-glint
    var vGrad = ctx.createLinearGradient(cx, 6, cx, 122);
    vGrad.addColorStop(0, "rgba(0,0,0,0)");
    vGrad.addColorStop(0.5, "rgba(255,250,220,0.8)");
    vGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = vGrad;
    ctx.fillRect(cx - 2, 6, 4, 116);

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function drawArchedText(ctx, text, cx, cy, radius, fontSpec, fillGrad, strokeCol, strokeW, glowCol, glowBlur, charSpread) {
    ctx.save();
    ctx.font = fontSpec;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var chars = text.split("");
    var widths = chars.map(function (ch) { return ctx.measureText(ch).width + (charSpread || 4); });
    var totalW = widths.reduce(function (a, b) { return a + b; }, 0);
    var totalAngle = totalW / radius;
    var curAngle = -totalAngle / 2;

    for (var i = 0; i < chars.length; i++) {
      var cw = widths[i];
      var midAngle = curAngle + (cw / 2) / radius;
      ctx.save();
      ctx.translate(cx + Math.sin(midAngle) * radius, cy - Math.cos(midAngle) * radius);
      ctx.rotate(midAngle);

      // Outer neon drop-shadow / glow passes
      ctx.shadowColor = glowCol;
      ctx.shadowBlur = glowBlur;
      ctx.shadowOffsetY = 4;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = glowCol;
      ctx.lineWidth = strokeW + 6;
      ctx.strokeText(chars[i], 0, 0);

      // Thick crisp white inner stroke
      ctx.shadowBlur = Math.round(glowBlur * 0.45);
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = strokeW;
      ctx.strokeText(chars[i], 0, 0);

      // Rich metallic gradient fill
      ctx.shadowBlur = 0;
      ctx.fillStyle = fillGrad;
      ctx.fillText(chars[i], 0, 0);
      ctx.restore();

      curAngle += cw / radius;
    }
    ctx.restore();
  }

  function makeArchedTitleTexture(mode) {
    var c = document.createElement("canvas");
    c.width = 1024; c.height = 460;
    var ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 1024, 460);

    var goldGrad = ctx.createLinearGradient(0, -55, 0, 55);
    goldGrad.addColorStop(0, "#fffbe0");
    goldGrad.addColorStop(0.24, "#ffe26a");
    goldGrad.addColorStop(0.5, "#f59e0b");
    goldGrad.addColorStop(0.76, "#ffea8a");
    goldGrad.addColorStop(1, "#b86206");

    if (mode === "newyear") {
      var cyanGrad = ctx.createLinearGradient(0, -45, 0, 45);
      cyanGrad.addColorStop(0, "#eaffff");
      cyanGrad.addColorStop(0.35, "#5ceeff");
      cyanGrad.addColorStop(0.7, "#0ea5e9");
      cyanGrad.addColorStop(1, "#e0f8ff");

      drawArchedText(
        ctx, "HAPPY NEW YEAR", 512, 1080, 960,
        "900 78px 'Outfit', 'Montserrat', 'Arial Rounded MT Bold', system-ui, sans-serif",
        cyanGrad, "#ffffff", 9, "rgba(0, 210, 255, 0.92)", 28, 3
      );
      drawArchedText(
        ctx, "2027", 512, 1265, 1005,
        "900 132px 'Outfit', 'Montserrat', 'Arial Rounded MT Bold', system-ui, sans-serif",
        goldGrad, "#ffffff", 11, "rgba(255, 165, 20, 0.95)", 32, 8
      );
    } else {
      drawArchedText(
        ctx, "MERRY", 512, 1045, 920,
        "900 104px 'Outfit', 'Montserrat', 'Arial Rounded MT Bold', system-ui, sans-serif",
        goldGrad, "#ffffff", 10, "rgba(255, 42, 20, 0.95)", 30, 6
      );
      drawArchedText(
        ctx, "CHRISTMAS", 512, 1235, 980,
        "900 106px 'Outfit', 'Montserrat', 'Arial Rounded MT Bold', system-ui, sans-serif",
        goldGrad, "#ffffff", 10, "rgba(255, 42, 20, 0.95)", 30, 5
      );
    }

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function makeNeonNameTexture(name, wish, mode) {
    var c = document.createElement("canvas");
    c.width = 1024; c.height = 280;
    var ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 1024, 280);

    var nText = (name || "Dear Friend").trim().slice(0, 32);
    var wText = (wish || "").trim().slice(0, 54);
    var isNY = mode === "newyear";
    var glowCol = isNY ? "rgba(0, 215, 255, 0.85)" : "rgba(255, 45, 35, 0.85)";
    var subCol = isNY ? "#d9f9ff" : "#ffe7c2";

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Subtle decorative golden side-flares
    var lineGrad = ctx.createLinearGradient(160, 0, 864, 0);
    lineGrad.addColorStop(0, "rgba(255,215,100,0)");
    lineGrad.addColorStop(0.25, "rgba(255,220,120,0.65)");
    lineGrad.addColorStop(0.5, "rgba(255,250,210,0.95)");
    lineGrad.addColorStop(0.75, "rgba(255,220,120,0.65)");
    lineGrad.addColorStop(1, "rgba(255,215,100,0)");
    ctx.fillStyle = lineGrad;
    ctx.fillRect(160, 44, 704, 3);

    var nameY = wText ? 128 : 146;
    var fontSize = nText.length > 18 ? 64 : 80;
    ctx.font = "900 " + fontSize + "px 'Cinzel', 'Playfair Display', Georgia, serif";

    var ng = ctx.createLinearGradient(0, nameY - 44, 0, nameY + 44);
    ng.addColorStop(0, "#fffce0");
    ng.addColorStop(0.32, "#ffe170");
    ng.addColorStop(0.65, "#f5a524");
    ng.addColorStop(1, "#fff2b3");

    ctx.shadowColor = glowCol;
    ctx.shadowBlur = 24;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(255,255,255,0.88)";
    ctx.lineWidth = 5;
    ctx.strokeText(nText, 512, nameY);
    ctx.fillStyle = ng;
    ctx.fillText(nText, 512, nameY);

    if (wText) {
      ctx.shadowColor = "rgba(0,0,0,0.85)";
      ctx.shadowBlur = 10;
      ctx.font = "600 32px 'Outfit', 'Noto Sans Tamil', system-ui, sans-serif";
      ctx.fillStyle = subCol;
      ctx.fillText(wText, 512, 218);
    }

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createAudioEngine() {
    var ctx = null, master = null, speakerGain = null, recGain = null, recDest = null, timer = null;
    var muted = false, recordingAudio = false, activeScene = null, step = 0, activeOscs = [];

    var PATTERNS = {
      "fantasy-magical-portal": {
        tempo: 620,
        wave: "triangle",
        padWave: "sine",
        notes: [293.66, 349.23, 440.0, 523.25, 587.33, 440.0, 392.0, 349.23],
        bass: [146.83, 146.83, 130.81, 130.81, 116.54, 116.54, 130.81, 146.83]
      },
      "fantasy-floating-universe": {
        tempo: 520,
        wave: "sine",
        padWave: "triangle",
        notes: [329.63, 392.0, 493.88, 659.25, 587.33, 493.88, 440.0, 392.0],
        bass: [164.81, 164.81, 196.0, 196.0, 146.83, 146.83, 130.81, 164.81]
      },
      "fantasy-crystal-lotus": {
        tempo: 480,
        wave: "triangle",
        padWave: "sine",
        notes: [261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 392.0, 329.63],
        bass: [130.81, 130.81, 196.0, 196.0, 174.61, 174.61, 196.0, 130.81]
      },
      "fantasy-crystal-universe": {
        tempo: 430,
        wave: "sine",
        padWave: "sine",
        notes: [523.25, 659.25, 783.99, 659.25, 587.33, 783.99, 880.0, 783.99, 659.25],
        bass: [261.63, 261.63, 261.63, 196.0, 196.0, 196.0, 220.0, 220.0, 196.0]
      },
      "fantasy-neon-christmas": {
        tempo: 390,
        wave: "sine",
        padWave: "triangle",
        sparkleIntro: true,
        // Warm festive holiday chime motif (G4 C5 C5 D5 C5 B4 A4 A4 D5 D5 E5 D5 C5 B4 G4)
        notes: [392.0, 523.25, 523.25, 587.33, 523.25, 493.88, 440.0, 440.0, 587.33, 587.33, 659.25, 587.33, 523.25, 493.88, 392.0, 523.25],
        bass: [196.0, 261.63, 261.63, 261.63, 220.0, 220.0, 174.61, 174.61, 196.0, 196.0, 261.63, 196.0, 261.63, 196.0, 196.0, 261.63]
      },
      "fantasy-neon-newyear": {
        tempo: 360,
        wave: "triangle",
        padWave: "sine",
        sparkleIntro: true,
        notes: [523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 783.99, 880.0, 987.77, 1046.5, 1174.66],
        bass: [261.63, 261.63, 196.0, 196.0, 220.0, 220.0, 174.61, 196.0, 220.0, 246.94, 261.63, 261.63]
      }
    };

    function ensureCtx() {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 1.0;
        speakerGain = ctx.createGain();
        speakerGain.gain.value = muted ? 0 : 0.24;
        master.connect(speakerGain);
        speakerGain.connect(ctx.destination);
        try {
          recGain = ctx.createGain();
          recGain.gain.value = 0;
          recDest = ctx.createMediaStreamDestination();
          master.connect(recGain);
          recGain.connect(recDest);
        } catch (_) { recGain = null; recDest = null; }
      }
      if (ctx.state === "suspended") {
        try { ctx.resume(); } catch (_) {}
      }
      return ctx;
    }

    function killOscillators() {
      if (!activeOscs.length) return;
      var list = activeOscs.slice();
      activeOscs.length = 0;
      for (var oi = 0; oi < list.length; oi++) {
        try { list[oi].stop(); } catch (_) {}
        try { list[oi].disconnect(); } catch (_) {}
      }
    }

    function playNote(freq, dur, wave, gainVal, delay) {
      if (!ctx || !master) return;
      var t0 = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = wave || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gainVal, t0 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(master);
      activeOscs.push(osc);
      osc.onended = function () {
        var idx = activeOscs.indexOf(osc);
        if (idx >= 0) activeOscs.splice(idx, 1);
      };
      osc.start(t0);
      osc.stop(t0 + dur + 0.04);
    }

    function start(sceneId) {
      stop();
      activeScene = sceneId;
      step = 0;
      if (!ensureCtx()) return;
      if (speakerGain && ctx) {
        speakerGain.gain.cancelScheduledValues(ctx.currentTime);
        speakerGain.gain.setTargetAtTime(muted ? 0 : 0.24, ctx.currentTime, 0.03);
      }
      if (recGain && ctx) {
        recGain.gain.cancelScheduledValues(ctx.currentTime);
        recGain.gain.setTargetAtTime(recordingAudio ? 0.24 : 0, ctx.currentTime, 0.02);
      }
      var pat = PATTERNS[sceneId] || PATTERNS["fantasy-magical-portal"];
      function tick() {
        if (!ctx || activeScene !== sceneId) return;
        var idx = step % pat.notes.length;
        playNote(pat.notes[idx], pat.tempo / 1000 * 1.9, pat.wave, 0.28, 0);
        if (step % 2 === 0) {
          playNote(pat.notes[idx] * 2, pat.tempo / 1000 * 1.4, "sine", 0.09, 0.08);
        }
        if (step % 2 === 0) {
          playNote(pat.bass[idx % pat.bass.length], pat.tempo / 1000 * 3.4, pat.padWave, 0.18, 0);
        }
        step++;
      }
      if (pat.sparkleIntro) {
        var gliss = sceneId === "fantasy-neon-newyear"
          ? [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98, 2093.0]
          : [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5, 1567.98];
        for (var gi = 0; gi < gliss.length; gi++) {
          playNote(gliss[gi], 0.85, "sine", 0.09, 0.15 + gi * 0.42);
        }
        playNote(1318.51, 1.8, "sine", 0.22, 4.45);
        playNote(1975.53, 1.6, "sine", 0.14, 4.48);
        playNote(2637.02, 1.4, "sine", 0.09, 4.52);
      }
      tick();
      timer = setInterval(tick, pat.tempo);
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      activeScene = null;
      if (ctx) {
        var now = ctx.currentTime;
        if (speakerGain) {
          speakerGain.gain.cancelScheduledValues(now);
          speakerGain.gain.setTargetAtTime(0, now, 0.015);
        }
        if (recGain) {
          recGain.gain.cancelScheduledValues(now);
          recGain.gain.setTargetAtTime(0, now, 0.015);
        }
      }
      killOscillators();
      if (ctx && !recordingAudio && muted && ctx.state === "running") {
        try { ctx.suspend(); } catch (_) {}
      }
    }

    function setMuted(m) {
      muted = !!m;
      if (ctx && speakerGain) {
        var now = ctx.currentTime;
        speakerGain.gain.cancelScheduledValues(now);
        speakerGain.gain.setTargetAtTime(muted ? 0 : 0.24, now, 0.02);
      }
      if (muted && !recordingAudio) {
        if (timer) { clearInterval(timer); timer = null; }
        killOscillators();
        if (ctx && ctx.state === "running") {
          setTimeout(function () {
            if (muted && !recordingAudio && ctx && ctx.state === "running") {
              try { ctx.suspend(); } catch (_) {}
            }
          }, 60);
        }
      } else if (!muted && ctx && ctx.state === "suspended") {
        try { ctx.resume(); } catch (_) {}
      }
    }

    function silenceImmediately() {
      recordingAudio = false;
      muted = true;
      stop();
      if (ctx && ctx.state === "running") {
        try { ctx.suspend(); } catch (_) {}
      }
    }

    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) silenceImmediately();
      });
    }
    if (typeof global !== "undefined" && global.addEventListener) {
      global.addEventListener("pagehide", silenceImmediately);
    }

    return {
      start: start,
      stop: stop,
      setMuted: setMuted,
      isMuted: function () { return muted; },
      ensureForRecord: function (sceneId) {
        recordingAudio = true;
        ensureCtx();
        // Keep speakers silent if user muted; always feed recGain for crisp video audio
        if (speakerGain && ctx) {
          speakerGain.gain.cancelScheduledValues(ctx.currentTime);
          speakerGain.gain.setValueAtTime(muted ? 0 : 0.24, ctx.currentTime);
        }
        if (recGain && ctx) {
          recGain.gain.cancelScheduledValues(ctx.currentTime);
          recGain.gain.setValueAtTime(0.24, ctx.currentTime);
        }
        start(sceneId);
        return recDest ? recDest.stream : null;
      },
      restoreAfterRecord: function () {
        // Always cut music cleanly the moment Export 3D Video finishes or errors
        silenceImmediately();
      }
    };
  }

  /* ---------- Main Interactive 3D Engine ---------- */
  function createEngine() {
    var container = null;
    var renderer = null;
    var scene = null;
    var camera = null;
    var rafId = 0;
    var running = false;
    var currentSceneId = null;
    var worldGroup = null;
    var animUpdater = null;
    var openStart = 0;
    var lastFrame = 0;
    var recordingMode = false;
    var recordStart = 0;

    // Live user data
    var data = {
      title: "Happy Birthday",
      name: "Aarav",
      wish: "",
      photoImg: null,
      photoSrc: "",
      hasUploadedPhoto: false
    };

    // Shared references updated live when photo/name change
    var portraitMesh = null;
    var portraitMeshes = [];
    var neonPortraitGroup = null;
    var portraitRingHex = "#ffd875";
    var nameplateMesh = null;
    var nameplateAccent = "#ffe28a";

    // Orbit camera state
    var orbit = {
      az: 0, el: 0.14, dist: 7.4,
      tAz: 0, tEl: 0.14, tDist: 7.4,
      dragging: false, lastX: 0, lastY: 0,
      lastInteract: 0,
      pinchDist: 0
    };

    var audio = createAudioEngine();

    function disposeGroup(g) {
      if (!g) return;
      g.traverse(function (obj) {
        if (obj.geometry) { try { obj.geometry.dispose(); } catch (_) {} }
        if (obj.material) {
          var mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(function (m) {
            if (m.map) { try { m.map.dispose(); } catch (_) {} }
            try { m.dispose(); } catch (_) {}
          });
        }
      });
    }

    function createPortraitMedallion(radius, ringHex) {
      portraitRingHex = ringHex || "#ffd875";
      var g = new THREE.Group();
      var tex = makePortraitCanvasTexture(data.photoImg, portraitRingHex);

      // Shared FrontSide material on both front (+Z) and back (-Z, rotated PI) faces
      // so the user photo renders upright and un-mirrored from BOTH front and back!
      var discGeo = new THREE.CircleGeometry(radius, 48);
      var discMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide });

      var frontDisc = new THREE.Mesh(discGeo, discMat);
      frontDisc.position.z = 0.032;
      g.add(frontDisc);

      var backDisc = new THREE.Mesh(discGeo, discMat);
      backDisc.rotation.y = Math.PI;
      backDisc.position.z = -0.032;
      g.add(backDisc);

      portraitMesh = frontDisc;
      portraitMeshes = [frontDisc, backDisc];

      // Sculpted 3D metallic gold bezel ring (visible from both front & back)
      var bezelGeo = new THREE.TorusGeometry(radius + 0.04, 0.075, 18, 56);
      var bezelMat = new THREE.MeshStandardMaterial({
        color: 0xffd166,
        emissive: 0x5c3605,
        metalness: 0.88,
        roughness: 0.22
      });
      g.add(new THREE.Mesh(bezelGeo, bezelMat));

      // Outer luminous energy halo ring
      var haloGeo = new THREE.TorusGeometry(radius + 0.15, 0.022, 10, 56);
      var haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(portraitRingHex),
        transparent: true,
        opacity: 0.72
      });
      g.add(new THREE.Mesh(haloGeo, haloMat));

      return g;
    }

    function create3DNameplate(width, height, accentHex) {
      nameplateAccent = accentHex || "#ffe28a";
      var g = new THREE.Group();
      var tex = makeMetallicNameplateTexture(data.title, data.name, data.wish, nameplateAccent);

      // Paired front & back FrontSide planes so text reads forward from BOTH 0° and 180°!
      var planeGeo = new THREE.PlaneGeometry(width, height);
      var planeMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide
      });
      var meshFront = new THREE.Mesh(planeGeo, planeMat);
      meshFront.position.z = 0.018;
      meshFront.renderOrder = 10;
      g.add(meshFront);

      var meshBack = new THREE.Mesh(planeGeo, planeMat);
      meshBack.position.z = -0.018;
      meshBack.rotation.y = Math.PI;
      meshBack.renderOrder = 10;
      g.add(meshBack);

      nameplateMesh = meshFront;

      // Subtle 3D golden rail bar underneath for physical depth when rotating
      var barGeo = new THREE.BoxGeometry(width * 0.62, 0.045, 0.08);
      var barMat = new THREE.MeshStandardMaterial({
        color: 0xffd166,
        emissive: 0x6b3f08,
        metalness: 0.9,
        roughness: 0.2
      });
      var bar = new THREE.Mesh(barGeo, barMat);
      bar.position.y = -height * 0.44;
      bar.position.z = 0;
      g.add(bar);

      return g;
    }

    function createParticleField(count, spreadX, spreadY, spreadZ, colorHex, size, innerCol, midCol) {
      var geo = new THREE.BufferGeometry();
      var pos = new Float32Array(count * 3);
      var phases = new Float32Array(count);
      for (var i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spreadX;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
        phases[i] = Math.random() * Math.PI * 2;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      var mat = new THREE.PointsMaterial({
        color: colorHex,
        size: size,
        map: makeGlowTexture(innerCol || "rgba(255,255,255,1)", midCol || "rgba(255,220,130,0.8)", "rgba(180,100,255,0)"),
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      var pts = new THREE.Points(geo, mat);
      pts.userData.phases = phases;
      return pts;
    }

    /* ==================== SCENE 1: 01. MAGICAL PORTAL ==================== */
    function buildMagicalPortal() {
      var g = new THREE.Group();
      scene.background = makeSkyBackdropTexture("#090418", "#1a0c3c", "#0b041c", "rgba(145,55,255,0.42)", "rgba(255,145,70,0.22)");
      orbit.tAz = 0.08; orbit.tEl = 0.1; orbit.tDist = 7.6;

      // Lighting
      g.add(new THREE.AmbientLight(0x8866cc, 0.95));
      var key = new THREE.PointLight(0xffb85c, 2.8, 18);
      key.position.set(0, 1.4, 2.8);
      g.add(key);
      var rim = new THREE.PointLight(0xb84dff, 2.6, 18);
      rim.position.set(0, 1.2, -1.5);
      g.add(rim);

      var stoneMat = new THREE.MeshStandardMaterial({ color: 0x261d3a, roughness: 0.65, metalness: 0.35 });
      var goldMat = new THREE.MeshStandardMaterial({ color: 0xf7c552, emissive: 0x5c3708, roughness: 0.22, metalness: 0.88 });

      // Luminous misty stone steps
      for (var s = 0; s < 4; s++) {
        var stepW = 4.6 - s * 0.48;
        var stepD = 2.6 - s * 0.35;
        var stepMesh = new THREE.Mesh(new THREE.BoxGeometry(stepW, 0.22, stepD), stoneMat);
        stepMesh.position.set(0, -2.55 + s * 0.22, 0.55 - s * 0.18);
        g.add(stepMesh);
        var trim = new THREE.Mesh(new THREE.BoxGeometry(stepW + 0.04, 0.04, stepD + 0.04), goldMat);
        trim.position.set(0, -2.44 + s * 0.22, 0.55 - s * 0.18);
        g.add(trim);
      }

      // Left & Right sculpted portal pillars
      [-1.58, 1.58].forEach(function (px) {
        var pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 3.45, 12), stoneMat);
        pillar.position.set(px, -0.15, -0.2);
        g.add(pillar);
        var cap = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.26, 0.78), goldMat);
        cap.position.set(px, 1.62, -0.2);
        g.add(cap);
        var base = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.32, 0.84), goldMat);
        base.position.set(px, -1.8, -0.2);
        g.add(base);
      });

      // Ornate arched gateway + glowing rune studs
      var arch = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.28, 16, 40, Math.PI), stoneMat);
      arch.position.set(0, 1.58, -0.2);
      g.add(arch);
      var goldArch = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.09, 12, 48, Math.PI), goldMat);
      goldArch.position.set(0, 1.58, 0.06);
      g.add(goldArch);

      // Crown spire on top of arch
      var crown = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.95, 6), goldMat);
      crown.position.set(0, 3.55, -0.15);
      g.add(crown);

      var runes = [];
      for (var r = 0; r < 11; r++) {
        var ang = (r / 10) * Math.PI;
        var rune = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.09, 0),
          new THREE.MeshBasicMaterial({ color: 0xffe484 })
        );
        rune.position.set(Math.cos(ang) * 1.58, 1.58 + Math.sin(ang) * 1.58, 0.16);
        g.add(rune);
        runes.push(rune);
      }

      // Swirling energy vortex inside the portal
      var vortexTex = makeVortexTexture();
      var vortexPlane = new THREE.Mesh(
        new THREE.CircleGeometry(1.52, 48),
        new THREE.MeshBasicMaterial({ map: vortexTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      vortexPlane.position.set(0, 0.72, -0.25);
      g.add(vortexPlane);

      // Counter-rotating energy torus rings
      var ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.36, 0.045, 12, 48),
        new THREE.MeshBasicMaterial({ color: 0xd975ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
      );
      ring1.position.set(0, 0.72, -0.1);
      g.add(ring1);

      var ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.12, 0.035, 12, 48),
        new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
      );
      ring2.position.set(0, 0.72, 0.0);
      g.add(ring2);

      // User 3D Portrait Medallion gliding OUT of the portal
      var portrait = createPortraitMedallion(0.92, "#ffd875");
      portrait.position.set(0, 1.05, -0.8);
      g.add(portrait);

      // 3D Metallic Gold Nameplate floating heroically in front
      var nameplate = create3DNameplate(3.9, 1.58, "#ffe28a");
      nameplate.position.set(0, -1.05, 1.15);
      g.add(nameplate);

      // Spiraling portal starlight particles
      var stars = createParticleField(340, 7.5, 8.5, 6.5, 0xffe4a0, 0.16, "rgba(255,255,255,1)", "rgba(235,140,255,0.8)");
      g.add(stars);

      animUpdater = function (t, openP) {
        var ep = easeOutCubic(openP);
        vortexPlane.rotation.z = -t * 1.15;
        vortexPlane.scale.setScalar(0.15 + ep * 0.88 + Math.sin(t * 2.4) * 0.04);
        ring1.rotation.z = t * 0.9;
        ring1.rotation.x = Math.sin(t * 0.8) * 0.25;
        ring2.rotation.z = -t * 1.35;
        ring2.rotation.y = Math.cos(t * 0.9) * 0.3;

        // Portrait glides smoothly forward out of portal
        portrait.position.z = -1.2 + ep * 2.05;
        portrait.position.y = 1.02 + Math.sin(t * 1.8) * 0.09;
        portrait.scale.setScalar(0.25 + ep * 0.75);

        // Nameplate rises & reveals
        var np = easeOutCubic((openP - 0.22) / 0.78);
        nameplate.position.y = -1.55 + np * 0.45 + Math.sin(t * 1.6 + 1) * 0.04;
        nameplate.scale.setScalar(0.4 + np * 0.6);

        // Runes pulse
        for (var i = 0; i < runes.length; i++) {
          var s = 0.75 + 0.45 * Math.sin(t * 3.2 + i * 0.65);
          runes[i].scale.setScalar(s * ep);
        }
        stars.rotation.y = t * 0.12;
        stars.rotation.z = t * 0.05;
      };

      return g;
    }

    /* ==================== SCENE 2: 02. FLOATING UNIVERSE ==================== */
    function buildFloatingUniverse() {
      var g = new THREE.Group();
      scene.background = makeSkyBackdropTexture("#070822", "#171148", "#0b1a3a", "rgba(180,65,255,0.40)", "rgba(35,230,220,0.34)");
      orbit.tAz = -0.18; orbit.tEl = 0.16; orbit.tDist = 7.9;

      g.add(new THREE.AmbientLight(0x7ca2ff, 0.95));
      var moonLight = new THREE.PointLight(0x66ffda, 2.4, 20);
      moonLight.position.set(-2.5, 3.4, 2.5);
      g.add(moonLight);
      var warmLight = new THREE.PointLight(0xffcb6b, 2.5, 16);
      warmLight.position.set(2.2, 1.5, 2.6);
      g.add(warmLight);

      var islandGroup = new THREE.Group();
      islandGroup.position.set(0, -1.15, -0.2);
      g.add(islandGroup);

      // Faceted floating obsidian rock base
      var rockMat = new THREE.MeshStandardMaterial({ color: 0x1b2038, roughness: 0.75, metalness: 0.25, flatShading: true });
      var rock = new THREE.Mesh(new THREE.ConeGeometry(1.95, 2.45, 7), rockMat);
      rock.rotation.x = Math.PI;
      rock.position.y = -1.2;
      islandGroup.add(rock);

      // Lush emerald-teal plateau top
      var topMat = new THREE.MeshStandardMaterial({ color: 0x168068, emissive: 0x063028, roughness: 0.55, flatShading: true });
      var plateau = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.85, 0.28, 8), topMat);
      plateau.position.y = 0.1;
      islandGroup.add(plateau);

      // Glowing cyan crystal shards on island
      var crysMat = new THREE.MeshStandardMaterial({ color: 0x4df7e6, emissive: 0x149990, roughness: 0.15, metalness: 0.35, flatShading: true });
      [[-1.1, 0.55, 0.35, 0.22, 0.85], [1.15, 0.45, -0.25, 0.18, 0.7], [-0.75, 0.38, -0.7, 0.15, 0.55]].forEach(function (c) {
        var sh = new THREE.Mesh(new THREE.ConeGeometry(c[3], c[4], 5), crysMat);
        sh.position.set(c[0], c[1], c[2]);
        sh.rotation.z = (c[0] < 0 ? 0.18 : -0.2);
        islandGroup.add(sh);
      });

      // Stylized crystalline fantasy tree
      var trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.2, 1.15, 7),
        new THREE.MeshStandardMaterial({ color: 0x3b251c, roughness: 0.8 })
      );
      trunk.position.set(-0.95, 0.72, -0.45);
      islandGroup.add(trunk);
      var canopyMat = new THREE.MeshStandardMaterial({ color: 0x2df2b8, emissive: 0x0a6b52, roughness: 0.25, flatShading: true });
      [[-0.95, 1.48, -0.45, 0.62], [-1.35, 1.25, -0.3, 0.42], [-0.58, 1.28, -0.62, 0.45]].forEach(function (f) {
        var leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(f[3], 0), canopyMat);
        leaf.position.set(f[0], f[1], f[2]);
        islandGroup.add(leaf);
      });

      // Glowing cyan waterfall cascading off front-right edge
      var wfGeo = new THREE.CylinderGeometry(0.24, 0.34, 2.5, 10, 1, true);
      var wfMat = new THREE.MeshBasicMaterial({ color: 0x54fff2, transparent: true, opacity: 0.78, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
      var waterfall = new THREE.Mesh(wfGeo, wfMat);
      waterfall.position.set(0.85, -1.15, 1.18);
      islandGroup.add(waterfall);

      // Orbiting golden astrolabe rings around island
      var goldRingMat = new THREE.MeshStandardMaterial({ color: 0xffd260, emissive: 0x6b4308, metalness: 0.9, roughness: 0.2 });
      var astro1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.045, 12, 64), goldRingMat);
      astro1.rotation.x = 1.22;
      astro1.rotation.y = 0.28;
      astro1.position.y = 0.45;
      islandGroup.add(astro1);

      var astro2 = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.03, 10, 64), goldRingMat);
      astro2.rotation.x = 1.38;
      astro2.rotation.y = -0.32;
      astro2.position.y = 0.52;
      islandGroup.add(astro2);

      // Glowing emerald-gold crescent moon in upper-left sky
      var moonGroup = new THREE.Group();
      moonGroup.position.set(-1.65, 2.75, -1.8);
      var moonMain = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.14, 12, 32, Math.PI * 1.25), new THREE.MeshBasicMaterial({ color: 0x7effd4 }));
      moonMain.rotation.z = 2.25;
      moonGroup.add(moonMain);
      g.add(moonGroup);

      // Floating golden celebration lanterns
      var lanterns = [];
      var lanMat = new THREE.MeshBasicMaterial({ color: 0xffda73 });
      for (var l = 0; l < 6; l++) {
        var lg = new THREE.Group();
        var body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.24, 6), lanMat);
        lg.add(body);
        var ang = (l / 6) * Math.PI * 2;
        lg.position.set(Math.cos(ang) * 2.45, 0.6 + (l % 3) * 0.75, Math.sin(ang) * 1.65);
        g.add(lg);
        lanterns.push({ mesh: lg, baseY: lg.position.y, ang: ang, rad: 2.35 + (l % 2) * 0.4 });
      }

      // Levitating 3D Portrait above the island
      var portrait = createPortraitMedallion(0.95, "#66ffe3");
      portrait.position.set(0.15, 1.35, 0.55);
      g.add(portrait);

      // 3D Metallic Nameplate
      var nameplate = create3DNameplate(3.8, 1.54, "#7effe5");
      nameplate.position.set(0, -0.58, 2.48);
      g.add(nameplate);

      // 360° Nebula Starfield
      var stars = createParticleField(420, 12, 12, 10, 0x9ef7ff, 0.15, "rgba(255,255,255,1)", "rgba(95,245,235,0.8)");
      g.add(stars);

      animUpdater = function (t, openP) {
        var ep = easeOutCubic(openP);
        islandGroup.position.y = -1.25 + Math.sin(t * 1.1) * 0.14;
        astro1.rotation.z = t * 0.45;
        astro2.rotation.z = -t * 0.32;
        waterfall.material.opacity = 0.62 + Math.sin(t * 5.2) * 0.18;

        portrait.position.y = 0.2 + ep * 1.2 + Math.sin(t * 1.7) * 0.11;
        portrait.scale.setScalar(0.2 + ep * 0.8);

        var np = easeOutCubic((openP - 0.2) / 0.8);
        nameplate.position.y = -1.15 + np * 0.52 + Math.sin(t * 1.5 + 1.2) * 0.05;
        nameplate.scale.setScalar(0.35 + np * 0.65);

        for (var i = 0; i < lanterns.length; i++) {
          var ln = lanterns[i];
          var a = ln.ang + t * 0.28;
          ln.mesh.position.x = Math.cos(a) * ln.rad;
          ln.mesh.position.z = Math.sin(a) * (ln.rad * 0.72);
          ln.mesh.position.y = ln.baseY + Math.sin(t * 2 + i) * 0.22;
        }
        stars.rotation.y = t * 0.06;
      };

      return g;
    }

    /* ==================== SCENE 3: 03. CRYSTAL LOTUS ==================== */
    function buildCrystalLotus() {
      var g = new THREE.Group();
      scene.background = makeSkyBackdropTexture("#09061a", "#1f1242", "#140a24", "rgba(255,175,85,0.28)", "rgba(120,75,255,0.34)");
      orbit.tAz = 0.12; orbit.tEl = 0.22; orbit.tDist = 7.7;

      g.add(new THREE.AmbientLight(0x9a78e6, 1.0));
      var coreLight = new THREE.PointLight(0xffcb5c, 3.2, 16);
      coreLight.position.set(0, 0.2, 0.6);
      g.add(coreLight);
      var cyanRim = new THREE.PointLight(0x52e8ff, 2.2, 16);
      cyanRim.position.set(-2.6, 2.2, 2.0);
      g.add(cyanRim);
      var magRim = new THREE.PointLight(0xff6be0, 2.0, 16);
      magRim.position.set(2.6, 1.8, -1.6);
      g.add(magRim);

      // Dark reflective mirror water surface + concentric golden ripples
      var water = new THREE.Mesh(
        new THREE.CircleGeometry(5.5, 48),
        new THREE.MeshStandardMaterial({ color: 0x0b081c, emissive: 0x160c28, roughness: 0.12, metalness: 0.85 })
      );
      water.rotation.x = -Math.PI / 2;
      water.position.y = -1.62;
      g.add(water);

      var ripples = [];
      for (var rp = 0; rp < 3; rp++) {
        var rMesh = new THREE.Mesh(
          new THREE.RingGeometry(1.5 + rp * 0.72, 1.56 + rp * 0.72, 48),
          new THREE.MeshBasicMaterial({ color: 0xffcf70, transparent: true, opacity: 0.35 - rp * 0.08, side: THREE.DoubleSide })
        );
        rMesh.rotation.x = -Math.PI / 2;
        rMesh.position.y = -1.6 + rp * 0.005;
        g.add(rMesh);
        ripples.push(rMesh);
      }

      // Build 3D tapered crystal petal geometry
      function makePetalGeo(w, h) {
        var shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.quadraticCurveTo(w, h * 0.38, 0, h);
        shape.quadraticCurveTo(-w, h * 0.38, 0, 0);
        var geo = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2 });
        geo.translate(0, 0, -0.04);
        return geo;
      }

      var lotusGroup = new THREE.Group();
      lotusGroup.position.set(0, -1.42, 0);
      g.add(lotusGroup);

      // Glowing golden stamen core
      var core = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 24, 18),
        new THREE.MeshBasicMaterial({ color: 0xffe078 })
      );
      core.position.y = 0.25;
      lotusGroup.add(core);

      // 3 Concentric tiers of 3D crystal petals that physically UNFOLD open!
      var petalTiers = [
        { count: 8, radius: 0.52, w: 0.44, h: 1.72, color: 0x8f5cff, emissive: 0x3b1775, closedTilt: 0.32, openTilt: 1.18 },
        { count: 8, radius: 0.36, w: 0.38, h: 1.52, color: 0x4de6ff, emissive: 0x135978, closedTilt: 0.22, openTilt: 0.84, offset: Math.PI / 8 },
        { count: 6, radius: 0.22, w: 0.32, h: 1.24, color: 0xff92e8, emissive: 0x6e1a5e, closedTilt: 0.14, openTilt: 0.52, offset: Math.PI / 6 }
      ];

      var allPetals = [];
      petalTiers.forEach(function (tier) {
        var geo = makePetalGeo(tier.w, tier.h);
        var mat = new THREE.MeshStandardMaterial({
          color: tier.color,
          emissive: tier.emissive,
          roughness: 0.14,
          metalness: 0.42,
          transparent: true,
          opacity: 0.88,
          flatShading: true
        });
        for (var i = 0; i < tier.count; i++) {
          var ang = (i / tier.count) * Math.PI * 2 + (tier.offset || 0);
          var pivot = new THREE.Group();
          pivot.rotation.y = ang;
          pivot.position.set(Math.sin(ang) * tier.radius, 0.06, Math.cos(ang) * tier.radius);
          var pMesh = new THREE.Mesh(geo, mat);
          pivot.add(pMesh);
          lotusGroup.add(pivot);
          allPetals.push({ mesh: pMesh, closed: tier.closedTilt, open: tier.openTilt });
        }
      });

      // Radiant upward golden light shaft cone
      var beam = new THREE.Mesh(
        new THREE.ConeGeometry(1.55, 4.2, 24, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffd578, transparent: true, opacity: 0.14, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      beam.rotation.x = Math.PI;
      beam.position.set(0, 1.0, 0);
      g.add(beam);

      // User 3D Portrait rising out of the blooming Crystal Lotus heart
      var portrait = createPortraitMedallion(0.92, "#ffdf85");
      portrait.position.set(0, 1.15, 0.15);
      g.add(portrait);

      // 3D Metallic Gold Nameplate
      var nameplate = create3DNameplate(3.8, 1.54, "#ffe28a");
      nameplate.position.set(0, -0.58, 2.28);
      g.add(nameplate);

      // Rising golden fireflies
      var fireflies = createParticleField(320, 7.5, 7.5, 7.5, 0xffe082, 0.16, "rgba(255,255,230,1)", "rgba(255,195,75,0.85)");
      g.add(fireflies);

      animUpdater = function (t, openP) {
        var bloom = easeInOutSine(Math.min(1, openP * 1.15));
        for (var i = 0; i < allPetals.length; i++) {
          var p = allPetals[i];
          var breathe = Math.sin(t * 1.4 + i * 0.4) * 0.04;
          p.mesh.rotation.x = p.closed + (p.open - p.closed) * bloom + breathe;
        }
        lotusGroup.rotation.y = t * 0.18;
        core.scale.setScalar(0.85 + Math.sin(t * 3.0) * 0.12);
        beam.material.opacity = 0.04 + bloom * 0.14 + Math.sin(t * 2.2) * 0.03;

        // Portrait rises smoothly out of the opening lotus
        var rise = easeOutCubic((openP - 0.12) / 0.88);
        portrait.position.y = -0.65 + rise * 2.0 + Math.sin(t * 1.7) * 0.09;
        portrait.scale.setScalar(0.18 + rise * 0.82);

        var np = easeOutCubic((openP - 0.26) / 0.74);
        nameplate.position.y = -1.15 + np * 0.56 + Math.sin(t * 1.6 + 1) * 0.04;
        nameplate.scale.setScalar(0.35 + np * 0.65);

        for (var r = 0; r < ripples.length; r++) {
          var sc = 1 + ((t * 0.25 + r * 0.33) % 1) * 0.45;
          ripples[r].scale.setScalar(sc);
        }
        fireflies.rotation.y = -t * 0.1;
        fireflies.position.y = Math.sin(t * 0.6) * 0.25;
      };

      return g;
    }

    /* ==================== SCENE 4: 04. CRYSTAL UNIVERSE ==================== */
    function buildCrystalUniverse() {
      var g = new THREE.Group();
      scene.background = makeSkyBackdropTexture("#040615", "#0c1238", "#050412", "rgba(55,190,255,0.34)", "rgba(185,75,255,0.32)");
      orbit.tAz = 0.15; orbit.tEl = 0.14; orbit.tDist = 7.7;

      g.add(new THREE.AmbientLight(0x8ea8ff, 1.0));
      var topGlow = new THREE.PointLight(0x82f0ff, 2.4, 18);
      topGlow.position.set(-2.2, 3.2, 2.8);
      g.add(topGlow);
      var goldKey = new THREE.PointLight(0xffcf6b, 2.9, 18);
      goldKey.position.set(2.0, 1.0, 3.0);
      g.add(goldKey);

      var goldMat = new THREE.MeshStandardMaterial({ color: 0xf6c34e, emissive: 0x5c3606, metalness: 0.9, roughness: 0.2 });

      // Ornate carved 3D gold-and-jeweled pedestal
      var pedGroup = new THREE.Group();
      pedGroup.position.set(0, -1.92, 0);
      g.add(pedGroup);

      var pedBase = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.78, 0.72, 24), goldMat);
      pedGroup.add(pedBase);
      var pedCollar = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.44, 0.28, 24), goldMat);
      pedCollar.position.y = 0.46;
      pedGroup.add(pedCollar);
      var pedRing = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.09, 14, 48), goldMat);
      pedRing.rotation.x = Math.PI / 2;
      pedRing.position.y = 0.6;
      pedGroup.add(pedRing);

      // Sapphire & Amethyst jewels studded around pedestal
      for (var j = 0; j < 12; j++) {
        var jAng = (j / 12) * Math.PI * 2;
        var gem = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.11, 0),
          new THREE.MeshBasicMaterial({ color: j % 2 === 0 ? 0x38b6ff : 0xc05cff })
        );
        gem.position.set(Math.sin(jAng) * 1.56, 0.02, Math.cos(jAng) * 1.56);
        pedGroup.add(gem);
      }

      // Inside the Globe: Soft snowy cloud floor + Glowing Golden Miniature Palace Spire
      var globeCenterY = 0.52;
      var palaceGroup = new THREE.Group();
      palaceGroup.position.set(0, globeCenterY - 1.38, -0.32);
      g.add(palaceGroup);

      var snowFloor = new THREE.Mesh(
        new THREE.CylinderGeometry(1.55, 1.18, 0.28, 28),
        new THREE.MeshStandardMaterial({ color: 0xe6f2ff, emissive: 0x263866, roughness: 0.7 })
      );
      palaceGroup.add(snowFloor);

      // Central golden palace spire & side turrets
      var mainKeep = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.85, 8), goldMat);
      mainKeep.position.y = 0.52;
      palaceGroup.add(mainKeep);
      var mainSpire = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.92, 8), goldMat);
      mainSpire.position.y = 1.4;
      palaceGroup.add(mainSpire);
      [[-0.55, 0.4, 0.15, 0.52], [0.55, 0.4, 0.15, 0.52], [-0.36, 0.45, -0.38, 0.62], [0.36, 0.45, -0.38, 0.62]].forEach(function (tw) {
        var tBody = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, tw[3], 6), goldMat);
        tBody.position.set(tw[0], tw[1], tw[2]);
        palaceGroup.add(tBody);
        var tRoof = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.42, 6), goldMat);
        tRoof.position.set(tw[0], tw[1] + tw[3] * 0.5 + 0.2, tw[2]);
        palaceGroup.add(tRoof);
      });

      // Swirling aurora ribbons inside the glass globe
      var aurora1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.62, 0.04, 10, 56),
        new THREE.MeshBasicMaterial({ color: 0x4df5ff, transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending })
      );
      aurora1.position.set(0, globeCenterY, 0);
      aurora1.rotation.set(0.75, 0.4, 0.2);
      g.add(aurora1);

      var aurora2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.48, 0.038, 10, 56),
        new THREE.MeshBasicMaterial({ color: 0xffd260, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending })
      );
      aurora2.position.set(0, globeCenterY, 0);
      aurora2.rotation.set(-0.65, -0.5, 0.35);
      g.add(aurora2);

      // User 3D Portrait floating magically INSIDE the crystal orb
      var portrait = createPortraitMedallion(0.76, "#7ceeff");
      portrait.position.set(0, globeCenterY + 0.52, 0.38);
      g.add(portrait);

      // Sparkling gold snow-dust inside spherical boundary
      var snowGeo = new THREE.BufferGeometry();
      var sCount = 340;
      var sPos = new Float32Array(sCount * 3);
      for (var s = 0; s < sCount; s++) {
        var u = Math.random(), v = Math.random();
        var theta = u * 2.0 * Math.PI;
        var phi = Math.acos(2.0 * v - 1.0);
        var rr = Math.cbrt(Math.random()) * 1.78;
        sPos[s * 3] = rr * Math.sin(phi) * Math.cos(theta);
        sPos[s * 3 + 1] = globeCenterY + rr * Math.cos(phi);
        sPos[s * 3 + 2] = rr * Math.sin(phi) * Math.sin(theta);
      }
      snowGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
      var snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({
        color: 0xfff0b8,
        size: 0.12,
        map: makeGlowTexture("rgba(255,255,255,1)", "rgba(135,235,255,0.85)", "rgba(0,0,0,0)"),
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      g.add(snow);

      // Outer Translucent Crystal Glass Dome (rendered cleanly around the interior)
      var glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xc8eeff,
        emissive: 0x0b1f44,
        roughness: 0.06,
        metalness: 0.12,
        transparent: true,
        opacity: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        depthWrite: false
      });
      var glassSphere = new THREE.Mesh(new THREE.SphereGeometry(2.05, 42, 32), glassMat);
      glassSphere.position.set(0, globeCenterY, 0);
      g.add(glassSphere);

      // Specular iridescent rim halo around the crystal globe
      var rimHalo = new THREE.Mesh(
        new THREE.TorusGeometry(2.06, 0.032, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0x8ef2ff, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending })
      );
      rimHalo.position.set(0, globeCenterY, 0);
      g.add(rimHalo);

      // 3D Metallic Gold Nameplate floating in front of the crystal globe
      var nameplate = create3DNameplate(3.85, 1.54, "#96f2ff");
      nameplate.position.set(0, -1.08, 1.95);
      g.add(nameplate);

      // Outer deep space stars
      var outerStars = createParticleField(220, 12, 12, 10, 0xd8e8ff, 0.13);
      g.add(outerStars);

      animUpdater = function (t, openP) {
        var ep = easeOutCubic(openP);
        aurora1.rotation.z = t * 0.65;
        aurora1.rotation.y = t * 0.35;
        aurora2.rotation.z = -t * 0.55;
        aurora2.rotation.x = -0.65 + Math.sin(t * 0.8) * 0.2;

        snow.rotation.y = t * 0.28;
        rimHalo.lookAt(camera.position);

        portrait.scale.setScalar(0.2 + ep * 0.8);
        portrait.position.y = globeCenterY + 0.5 + Math.sin(t * 1.9) * 0.08;

        var np = easeOutCubic((openP - 0.22) / 0.78);
        nameplate.scale.setScalar(0.35 + np * 0.65);
        nameplate.position.y = -1.48 + np * 0.4 + Math.sin(t * 1.6) * 0.04;
        outerStars.rotation.y = -t * 0.04;
      };

      return g;
    }


    /* ---------- SCENE 5 & 6: 3D NEON LIGHT-PAINTING SPIRAL (CHRISTMAS & NEW YEAR 2027) ---------- */
    function buildNeonSpiralScene(mode) {
      var isNY = mode === "newyear";
      scene.background = new THREE.Color(0x000000);
      scene.fog = new THREE.FogExp2(0x000000, 0.025);

      var g = new THREE.Group();
      neonPortraitGroup = null;

      // Subtle lighting for 3D metallic star rim & optional portrait bezel
      g.add(new THREE.AmbientLight(isNY ? 0x99d9ff : 0xffcbb8, 0.85));
      var topLight = new THREE.PointLight(0xffdf80, 3.2, 22);
      topLight.position.set(0, 2.5, 3.5);
      g.add(topLight);
      var rimLight = new THREE.PointLight(isNY ? 0x00e5ff : 0xff1e4d, 2.8, 22);
      rimLight.position.set(0, -1.2, 4.0);
      g.add(rimLight);

      // Subtle deep-space micro-stars in pitch black background
      var bgStars = createParticleField(
        70, 12, 14, 10, 0xffffff, 0.065,
        "rgba(255,255,255,0.85)", isNY ? "rgba(120,220,255,0.35)" : "rgba(255,190,140,0.35)"
      );
      bgStars.position.z = -3.5;
      g.add(bgStars);

      // --- 1. MULTI-STRAND 3D HELICAL NEON LIGHT-PAINTING SPIRAL (0 -> 4.5s) ---
      var spiralGroup = new THREE.Group();
      g.add(spiralGroup);

      var yBottom = -2.00;
      var yTop = 1.54;
      var rBase = isNY ? 1.64 : 1.84;
      var rTop = 0.05;
      var turns = isNY ? 5.6 : 6.75;
      var curveSamples = 210;
      var tubularSegs = 230;
      var radialSegs = 6;
      var strandCount = 4;

      var christmasPalette = [
        { core: 0xffeef5, glow: 0xff1a4b, halo: 0xd90429, coreR: 0.028, glowR: 0.078, phase: 0.0, twistR: 0.048 },
        { core: 0xffd6e6, glow: 0xff2e63, halo: 0xc90032, coreR: 0.022, glowR: 0.064, phase: 1.57, twistR: 0.068 },
        { core: 0xfff5f8, glow: 0xff0d3c, halo: 0xb80028, coreR: 0.019, glowR: 0.056, phase: 3.14, twistR: 0.058 },
        { core: 0xffe3b8, glow: 0xff4d30, halo: 0xd61c2c, coreR: 0.016, glowR: 0.048, phase: 4.71, twistR: 0.078 }
      ];
      var newYearPalette = [
        { core: 0xeaffff, glow: 0x00e5ff, halo: 0x0284c7, coreR: 0.028, glowR: 0.080, phase: 0.0, twistR: 0.065, angleOff: 0.0 },
        { core: 0xfff9d6, glow: 0xffc83d, halo: 0xd97706, coreR: 0.026, glowR: 0.074, phase: 2.09, twistR: 0.060, angleOff: Math.PI },
        { core: 0xf7e6ff, glow: 0xb84dff, halo: 0x7e22ce, coreR: 0.022, glowR: 0.066, phase: 4.18, twistR: 0.072, angleOff: Math.PI * 0.5 },
        { core: 0xdffbff, glow: 0x38bdf8, halo: 0x0369a1, coreR: 0.018, glowR: 0.054, phase: 1.05, twistR: 0.082, angleOff: Math.PI * 1.5 }
      ];
      var pal = isNY ? newYearPalette : christmasPalette;

      function spiralPoint(u, twistPhase, twistRad, angleOff) {
        var radius = rBase * Math.pow(1 - u, isNY ? 0.88 : 0.96) + rTop * u;
        var angle = u * turns * Math.PI * 2 + (angleOff || 0);
        var y = yBottom + u * (yTop - yBottom);
        var tw = u * 26 + (twistPhase || 0);
        var twFade = 0.25 + 0.75 * (1 - u * 0.65);
        var dr = Math.cos(tw) * (twistRad || 0.05) * twFade;
        var dy = Math.sin(tw) * (twistRad || 0.05) * twFade;
        return new THREE.Vector3(
          Math.cos(angle) * (radius + dr),
          y + dy,
          Math.sin(angle) * (radius + dr)
        );
      }

      var primaryCurve = null;
      var tubeGeos = [];
      var outerGlowMats = [];

      for (var s = 0; s < strandCount; s++) {
        var cfg = pal[s];
        var pts = [];
        for (var k = 0; k <= curveSamples; k++) {
          var u = k / curveSamples;
          pts.push(spiralPoint(u, cfg.phase, cfg.twistR, cfg.angleOff || 0));
        }
        var curve = new THREE.CatmullRomCurve3(pts);
        if (s === 0) primaryCurve = curve;

        // 1) Hot inner white-tinted neon core tube
        var coreGeo = new THREE.TubeGeometry(curve, tubularSegs, cfg.coreR, radialSegs, false);
        coreGeo.setDrawRange(0, 0);
        var coreMat = new THREE.MeshBasicMaterial({
          color: cfg.core,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        spiralGroup.add(new THREE.Mesh(coreGeo, coreMat));
        tubeGeos.push(coreGeo);

        // 2) Saturated outer neon glow tube
        var glowGeo = new THREE.TubeGeometry(curve, tubularSegs, cfg.glowR, radialSegs, false);
        glowGeo.setDrawRange(0, 0);
        var glowMat = new THREE.MeshBasicMaterial({
          color: cfg.glow,
          transparent: true,
          opacity: 0.36,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        spiralGroup.add(new THREE.Mesh(glowGeo, glowMat));
        tubeGeos.push(glowGeo);
        outerGlowMats.push(glowMat);

        // 3) Soft wide bloom aura on primary strands
        if (s < 2) {
          var haloGeo = new THREE.TubeGeometry(curve, tubularSegs, cfg.glowR * 1.95, radialSegs, false);
          haloGeo.setDrawRange(0, 0);
          var haloMat = new THREE.MeshBasicMaterial({
            color: cfg.halo,
            transparent: true,
            opacity: 0.13,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          });
          spiralGroup.add(new THREE.Mesh(haloGeo, haloMat));
          tubeGeos.push(haloGeo);
          outerGlowMats.push(haloMat);
        }
      }

      // Glowing drawing-tip spark sprite riding the spiral head while drawing
      var tipSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeGlowTexture(
          "rgba(255,255,255,1)",
          isNY ? "rgba(120,235,255,0.92)" : "rgba(255,175,205,0.95)",
          isNY ? "rgba(0,180,255,0)" : "rgba(255,20,70,0)"
        ),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      tipSprite.scale.set(0.85, 0.85, 1);
      spiralGroup.add(tipSprite);

      // --- 2. SPARKLING 3D FAIRY DUST PARTICLES (Continuously Emitted from Spiral) ---
      var dustCount = 380;
      var dustGeo = new THREE.BufferGeometry();
      var dustPos = new Float32Array(dustCount * 3);
      var dustCols = new Float32Array(dustCount * 3);
      var dustMeta = [];
      var cRed = new THREE.Color(isNY ? 0x00e5ff : 0xff2a55);
      var cGold = new THREE.Color(0xffd866);
      var cPink = new THREE.Color(isNY ? 0xc084fc : 0xffb3cc);

      for (var di = 0; di < dustCount; di++) {
        var spawnU = Math.random();
        var origin = spiralPoint(spawnU, (di % 4) * 1.57, 0.06, isNY ? (di % 2) * Math.PI : 0);
        var outLen = Math.sqrt(origin.x * origin.x + origin.z * origin.z) || 1;
        var nx = origin.x / outLen;
        var nz = origin.z / outLen;
        var spreadSpeed = 0.08 + Math.random() * 0.34;
        var col = (di % 3 === 0) ? cGold : ((di % 3 === 1) ? cRed : cPink);

        dustCols[di * 3] = col.r;
        dustCols[di * 3 + 1] = col.g;
        dustCols[di * 3 + 2] = col.b;
        dustPos[di * 3] = 0;
        dustPos[di * 3 + 1] = -999;
        dustPos[di * 3 + 2] = 0;

        dustMeta.push({
          spawnU: spawnU,
          ox: origin.x + (Math.random() - 0.5) * 0.14,
          oy: origin.y + (Math.random() - 0.5) * 0.14,
          oz: origin.z + (Math.random() - 0.5) * 0.14,
          vx: nx * spreadSpeed + (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.42) * 0.24,
          vz: nz * spreadSpeed + (Math.random() - 0.5) * 0.18,
          life: 1.8 + Math.random() * 2.6,
          phase: Math.random() * Math.PI * 2
        });
      }
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      dustGeo.setAttribute("color", new THREE.BufferAttribute(dustCols, 3));
      var dustMat = new THREE.PointsMaterial({
        size: 0.26,
        map: makeGlowTexture("rgba(255,255,255,1)", "rgba(255,245,215,0.85)", "rgba(255,200,120,0)"),
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      var fairyDust = new THREE.Points(dustGeo, dustMat);
      spiralGroup.add(fairyDust);

      // --- 3. GLOWING 3D GOLDEN WIREFRAME STAR PEAK REVEAL (4.5 -> 5.5s) ---
      var starGroup = new THREE.Group();
      starGroup.position.set(0, 1.84, 0);
      starGroup.scale.setScalar(0.001);
      g.add(starGroup);

      function buildWireframeStar(pointsN, outerR, innerR, depthZ, colorHex) {
        var verts = [];
        var ringPts = [];
        for (var p = 0; p < pointsN * 2; p++) {
          var rad = (p % 2 === 0) ? outerR : innerR;
          var ang = (p * Math.PI) / pointsN + Math.PI / 2;
          ringPts.push(new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad, 0));
        }
        var frontApex = new THREE.Vector3(0, 0, depthZ);
        var backApex = new THREE.Vector3(0, 0, -depthZ);

        function pushEdge(a, b) {
          verts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
        for (var j = 0; j < ringPts.length; j++) {
          var cur = ringPts[j];
          var nxt = ringPts[(j + 1) % ringPts.length];
          pushEdge(cur, nxt);
          pushEdge(cur, frontApex);
          pushEdge(cur, backApex);
          if (j % 2 === 0) {
            // Crisp inner star-facet cross-ribs
            pushEdge(cur, ringPts[(j + 4) % ringPts.length]);
          }
        }
        var sGeo = new THREE.BufferGeometry();
        sGeo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
        var sMat = new THREE.LineBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.98,
          blending: THREE.AdditiveBlending
        });
        return new THREE.LineSegments(sGeo, sMat);
      }

      var starPts = isNY ? 8 : 5;
      var outerWireStar = buildWireframeStar(starPts, isNY ? 0.64 : 0.62, isNY ? 0.28 : 0.25, 0.17, 0xffe478);
      var innerWireStar = buildWireframeStar(starPts, isNY ? 0.42 : 0.40, isNY ? 0.18 : 0.16, 0.12, 0xfff8d6);
      starGroup.add(outerWireStar);
      starGroup.add(innerWireStar);

      // Luminous golden core glow + horizontal anamorphic lens flare streak
      var starFlareSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeLensFlareTexture(
          "rgba(255,255,245,1)",
          isNY ? "rgba(120,235,255,0.85)" : "rgba(255,210,85,0.88)",
          isNY ? "rgba(0,175,255,0.18)" : "rgba(255,140,25,0.18)"
        ),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      starFlareSprite.scale.set(5.6, 1.05, 1);
      starGroup.add(starFlareSprite);

      var starCoreSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeGlowTexture("rgba(255,255,255,1)", "rgba(255,232,140,0.92)", "rgba(255,165,30,0)"),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      starCoreSprite.scale.set(1.35, 1.35, 1);
      starGroup.add(starCoreSprite);

      // --- 4. ARCHED BOLD METALLIC-GOLD TITLE POP-IN (5.5 -> 6.5s) ---
      // Paired FrontSide planes so the title reads forward & crisp even when rotated 180° to the back!
      var titleTex = makeArchedTitleTexture(mode);
      var titleMat = new THREE.MeshBasicMaterial({
        map: titleTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.FrontSide
      });
      var titleGeo = new THREE.PlaneGeometry(3.98, 1.79);
      var titleMesh = new THREE.Group();
      var titleFront = new THREE.Mesh(titleGeo, titleMat);
      titleFront.position.z = 0.02;
      titleFront.renderOrder = 12;
      var titleBack = new THREE.Mesh(titleGeo, titleMat);
      titleBack.position.z = -0.02;
      titleBack.rotation.y = Math.PI;
      titleBack.renderOrder = 12;
      titleMesh.add(titleFront);
      titleMesh.add(titleBack);
      titleMesh.position.set(0, 2.56, 0.18);
      titleMesh.scale.setScalar(0.001);
      g.add(titleMesh);

      // --- 5. USER NAMEPLATE BELOW TREE (5.7 -> 6.5s) ---
      var nameTex = makeNeonNameTexture(data.name, data.wish, mode);
      var nameMat = new THREE.MeshBasicMaterial({
        map: nameTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.FrontSide
      });
      var nameGeo = new THREE.PlaneGeometry(4.1, 1.12);
      var nameMesh = new THREE.Group();
      var nameFront = new THREE.Mesh(nameGeo, nameMat);
      nameFront.position.z = 0.02;
      nameFront.renderOrder = 12;
      var nameBack = new THREE.Mesh(nameGeo, nameMat);
      nameBack.position.z = -0.02;
      nameBack.rotation.y = Math.PI;
      nameBack.renderOrder = 12;
      nameMesh.add(nameFront);
      nameMesh.add(nameBack);
      nameMesh.position.set(0, -2.76, 0.22);
      nameMesh.scale.setScalar(0.001);
      g.add(nameMesh);
      nameplateMesh = nameFront;

      // --- 6. OPTIONAL FLOATING 3D PORTRAIT MEDALLION (Only shown when user uploads a photo) ---
      var optPortrait = createPortraitMedallion(0.56, isNY ? "#38e8ff" : "#ffd866");
      optPortrait.position.set(1.48, 1.18, 0.42);
      optPortrait.visible = !!data.hasUploadedPhoto;
      g.add(optPortrait);
      neonPortraitGroup = optPortrait;

      // Default camera framing for full 9:16 vertical composition
      orbit.tAz = 0.0;
      orbit.tEl = 0.05;
      orbit.tDist = 9.35;

      var totalIndices = tubularSegs * radialSegs * 6;

      function elasticPop(p) {
        if (p <= 0) return 0.001;
        if (p >= 1) return 1;
        // Crisp 0 -> 1.08 -> 1.0 festive pop
        if (p < 0.65) {
          var k1 = easeOutCubic(p / 0.65);
          return 0.001 + k1 * 1.09;
        }
        var k2 = (p - 0.65) / 0.35;
        return 1.09 - easeInOutSine(k2) * 0.09;
      }

      animUpdater = function (t) {
        // Phase 1: Progressive 3D Helical Spiral Draw (0.0s -> 4.5s)
        var drawDur = 4.5;
        var drawP = Math.max(0, Math.min(1, t / drawDur));
        // Slight ease at very start & apex while keeping silky upward momentum
        var drawEased = drawP < 1 ? (0.12 * drawP + 0.88 * easeInOutSine(drawP)) : 1;
        var drawCount = Math.floor(drawEased * tubularSegs) * radialSegs * 6;
        if (drawCount > totalIndices) drawCount = totalIndices;

        for (var ti = 0; ti < tubeGeos.length; ti++) {
          tubeGeos[ti].setDrawRange(0, drawCount);
        }

        // Subtle breathing neon glow once drawn
        var glowPulse = 0.92 + Math.sin(t * 3.4) * 0.08;
        for (var gi = 0; gi < outerGlowMats.length; gi++) {
          var baseOp = (gi % 2 === 0) ? 0.36 : 0.14;
          outerGlowMats[gi].opacity = baseOp * glowPulse;
        }

        // Drawing tip flare rides the leading head during 0 -> 4.5s
        if (primaryCurve && drawP > 0.005 && drawP < 1) {
          var headPt = primaryCurve.getPoint(drawEased);
          tipSprite.position.copy(headPt);
          tipSprite.visible = true;
          var ts = 0.78 + Math.sin(t * 18) * 0.18;
          tipSprite.scale.set(ts, ts, 1);
          tipSprite.material.opacity = 1;
        } else if (drawP >= 1) {
          var fadeTip = Math.max(0, 1 - (t - drawDur) * 2.5);
          tipSprite.material.opacity = fadeTip;
          tipSprite.visible = fadeTip > 0.01;
        } else {
          tipSprite.visible = false;
        }

        // Update 3D Fairy Dust particles emitted along spiral
        var pArr = dustGeo.attributes.position.array;
        for (var di = 0; di < dustCount; di++) {
          var m = dustMeta[di];
          if (drawEased < m.spawnU) {
            pArr[di * 3 + 1] = -999;
          } else {
            var spawnTime = m.spawnU * drawDur;
            var age = t - spawnTime;
            var cycleAge = age > m.life ? (age % m.life) : age;
            var drift = cycleAge * 0.65;
            pArr[di * 3] = m.ox + m.vx * drift + Math.sin(t * 1.9 + m.phase) * 0.05;
            pArr[di * 3 + 1] = m.oy + m.vy * drift + Math.cos(t * 1.5 + m.phase) * 0.04;
            pArr[di * 3 + 2] = m.oz + m.vz * drift + Math.sin(t * 1.7 + m.phase) * 0.05;
          }
        }
        dustGeo.attributes.position.needsUpdate = true;

        // Gentle living rotation of spiral tree after draw completes
        if (t > drawDur) {
          spiralGroup.rotation.y = (t - drawDur) * 0.18;
        } else {
          spiralGroup.rotation.y = 0;
        }

        // Phase 2: Glowing Golden 3D Wireframe Star Peak Reveal (4.5s -> 5.5s)
        var starP = Math.max(0, Math.min(1, (t - 4.45) / 0.95));
        if (starP > 0) {
          var sScale = elasticPop(starP);
          starGroup.scale.setScalar(sScale);
          outerWireStar.rotation.y = (t - 4.45) * 0.65;
          innerWireStar.rotation.y = -(t - 4.45) * 0.95;
          var flarePulse = 0.88 + Math.sin(t * 5.2) * 0.14;
          starFlareSprite.scale.set(5.5 * flarePulse, 1.02 * flarePulse, 1);
          starFlareSprite.material.opacity = Math.min(1, starP * 1.35);
          starCoreSprite.material.opacity = Math.min(1, starP * 1.4);
        } else {
          starGroup.scale.setScalar(0.001);
        }

        // Phase 3: Arched Bold Metallic-Gold Title Pop-In (5.5s -> 6.35s)
        var titleP = Math.max(0, Math.min(1, (t - 5.45) / 0.85));
        if (titleP > 0) {
          titleMesh.scale.setScalar(elasticPop(titleP));
          titleMat.opacity = Math.min(1, titleP * 2.2);
          titleMesh.position.y = 2.56 + Math.sin(t * 2.0) * 0.025;
        } else {
          titleMesh.scale.setScalar(0.001);
          titleMat.opacity = 0;
        }

        // Phase 4: User Nameplate Fade/Pop-In (5.7s -> 6.45s)
        var nameP = Math.max(0, Math.min(1, (t - 5.65) / 0.78));
        if (nameP > 0) {
          nameMesh.scale.setScalar(elasticPop(nameP));
          nameMat.opacity = Math.min(1, nameP * 2.2);
          nameMesh.position.y = -2.76 + Math.sin(t * 1.8) * 0.02;
        } else {
          nameMesh.scale.setScalar(0.001);
          nameMat.opacity = 0;
        }

        // Optional uploaded portrait medallion
        if (neonPortraitGroup) {
          neonPortraitGroup.visible = !!data.hasUploadedPhoto;
          if (neonPortraitGroup.visible) {
            var pp = Math.max(0, Math.min(1, (t - 3.6) / 1.0));
            neonPortraitGroup.scale.setScalar(elasticPop(pp));
            neonPortraitGroup.position.y = 1.18 + Math.sin(t * 2.1) * 0.07;
            neonPortraitGroup.rotation.y = Math.sin(t * 1.1) * 0.14;
          }
        }
      };

      return g;
    }

    /* ---------- Pointer / Touch 360° Orbit Controls ---------- */
    function bindControls(el) {
      el.addEventListener("pointerdown", function (e) {
        orbit.dragging = true;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        orbit.lastInteract = performance.now();
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      });
      el.addEventListener("pointermove", function (e) {
        if (!orbit.dragging) return;
        var dx = e.clientX - orbit.lastX;
        var dy = e.clientY - orbit.lastY;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        orbit.tAz -= dx * 0.011;
        orbit.tEl = Math.max(-0.42, Math.min(0.72, orbit.tEl + dy * 0.0085));
        orbit.lastInteract = performance.now();
        var hintEl = document.getElementById("f3d-drag-hint");
        if (hintEl && (Math.abs(dx) > 1 || Math.abs(dy) > 1)) hintEl.classList.add("is-hidden");
      });
      function endDrag(e) {
        orbit.dragging = false;
        try { if (e && e.pointerId != null) el.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      el.addEventListener("pointerup", endDrag);
      el.addEventListener("pointercancel", endDrag);
      el.addEventListener("wheel", function (e) {
        e.preventDefault();
        orbit.tDist = Math.max(5.2, Math.min(11.2, orbit.tDist + e.deltaY * 0.004));
        orbit.lastInteract = performance.now();
      }, { passive: false });
    }

    function ensureMounted(viewportEl) {
      if (renderer && container === viewportEl) return true;
      if (!global.THREE) return false;
      container = viewportEl;
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
      renderer.setSize(480, 853, false);
      renderer.domElement.className = "fantasy3d-canvas";
      renderer.domElement.setAttribute("aria-label", "Interactive 3D Fantasy Scene");

      // Insert canvas before overlay controls
      container.insertBefore(renderer.domElement, container.firstChild);
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(44, 480 / 853, 0.1, 160);
      bindControls(renderer.domElement);
      return true;
    }

    function renderLoop(now) {
      if (!running) return;
      rafId = requestAnimationFrame(renderLoop);
      if (!renderer || !scene || !camera) return;

      var t = (now - openStart) / 1000;
      var openP = Math.min(1, t / 2.6);

      if (recordingMode) {
        var rt = (now - recordStart) / 1000;
        t = rt;
        openP = Math.min(1, rt / 2.3);
        if (isNeonSpiralId(currentSceneId)) {
          // Smooth 7-second cinematic 3D spiral reveal orbit
          orbit.tAz = Math.sin(rt * 0.55) * 0.30;
          orbit.tEl = 0.05 + Math.sin(rt * 0.42) * 0.05;
          orbit.tDist = 9.15 - easeOutCubic(Math.min(1, rt / 4.6)) * 0.35;
        } else {
          // Smooth cinematic 6-second 3D camera sweep
          orbit.tAz = Math.sin(rt * 0.85) * 0.52;
          orbit.tEl = 0.14 + Math.sin(rt * 0.55) * 0.1;
          orbit.tDist = 8.4 - easeOutCubic(Math.min(1, rt / 2.8)) * 0.9;
        }
      } else if (!orbit.dragging && now - orbit.lastInteract > 2400) {
        // Gentle idle camera float
        orbit.tAz += isNeonSpiralId(currentSceneId) ? 0.0014 : 0.0022;
      }

      orbit.az += (orbit.tAz - orbit.az) * 0.09;
      orbit.el += (orbit.tEl - orbit.el) * 0.09;
      orbit.dist += (orbit.tDist - orbit.dist) * 0.09;

      camera.position.x = Math.sin(orbit.az) * Math.cos(orbit.el) * orbit.dist;
      camera.position.y = Math.sin(orbit.el) * orbit.dist + 0.15;
      camera.position.z = Math.cos(orbit.az) * Math.cos(orbit.el) * orbit.dist;
      camera.lookAt(0, 0.08, 0);

      if (animUpdater) animUpdater(t, openP);
      renderer.render(scene, camera);
      lastFrame = now;
    }

    function loadScene(sceneId, viewportEl, userData) {
      if (!ensureMounted(viewportEl)) return false;
      if (userData) setData(userData, true);

      if (worldGroup) {
        scene.remove(worldGroup);
        disposeGroup(worldGroup);
        worldGroup = null;
      }
      portraitMesh = null;
      portraitMeshes = [];
      neonPortraitGroup = null;
      var hintReset = document.getElementById("f3d-drag-hint");
      if (hintReset) hintReset.classList.remove("is-hidden");
      nameplateMesh = null;
      currentSceneId = sceneId;

      if (sceneId === "fantasy-neon-christmas") worldGroup = buildNeonSpiralScene("christmas");
      else if (sceneId === "fantasy-neon-newyear") worldGroup = buildNeonSpiralScene("newyear");
      else if (sceneId === "fantasy-magical-portal") worldGroup = buildMagicalPortal();
      else if (sceneId === "fantasy-floating-universe") worldGroup = buildFloatingUniverse();
      else if (sceneId === "fantasy-crystal-lotus") worldGroup = buildCrystalLotus();
      else worldGroup = buildCrystalUniverse();

      scene.add(worldGroup);
      openStart = performance.now();
      orbit.az = orbit.tAz;
      orbit.el = orbit.tEl;
      orbit.dist = orbit.tDist + (isNeonSpiralId(sceneId) ? 0.45 : 1.4); // Dramatic zoom-in on entry
      orbit.lastInteract = performance.now();

      if (!running) {
        running = true;
        rafId = requestAnimationFrame(renderLoop);
      }
      return true;
    }

    function setData(next, skipTexRefresh) {
      if (!next) return;
      var textChanged = false;
      if (typeof next.title === "string" && next.title !== data.title) { data.title = next.title; textChanged = true; }
      if (typeof next.name === "string" && next.name !== data.name) { data.name = next.name; textChanged = true; }
      if (typeof next.wish === "string" && next.wish !== data.wish) { data.wish = next.wish; textChanged = true; }
      if (typeof next.hasUploadedPhoto === "boolean") {
        data.hasUploadedPhoto = next.hasUploadedPhoto;
        if (neonPortraitGroup) neonPortraitGroup.visible = data.hasUploadedPhoto;
      }

      if (!skipTexRefresh && textChanged && nameplateMesh) {
        var oldM = nameplateMesh.material.map;
        if (isNeonSpiralId(currentSceneId)) {
          nameplateMesh.material.map = makeNeonNameTexture(data.name, data.wish, currentSceneId === "fantasy-neon-newyear" ? "newyear" : "christmas");
        } else {
          nameplateMesh.material.map = makeMetallicNameplateTexture(data.title, data.name, data.wish, nameplateAccent);
        }
        nameplateMesh.material.needsUpdate = true;
        if (oldM) try { oldM.dispose(); } catch (_) {}
      }

      function applyPortraitTex(imgOrNull) {
        if (!portraitMesh && !portraitMeshes.length) return;
        var oldTex = portraitMesh && portraitMesh.material ? portraitMesh.material.map : null;
        var newTex = makePortraitCanvasTexture(imgOrNull, portraitRingHex);
        var targets = portraitMeshes.length ? portraitMeshes : (portraitMesh ? [portraitMesh] : []);
        for (var pi = 0; pi < targets.length; pi++) {
          if (targets[pi] && targets[pi].material) {
            targets[pi].material.map = newTex;
            targets[pi].material.needsUpdate = true;
          }
        }
        if (oldTex && oldTex !== newTex) try { oldTex.dispose(); } catch (_) {}
      }

      if (next.photoImg && next.photoImg !== data.photoImg) {
        data.photoImg = next.photoImg;
        if (!skipTexRefresh) applyPortraitTex(data.photoImg);
      } else if (typeof next.photoSrc === "string" && next.photoSrc !== data.photoSrc) {
        data.photoSrc = next.photoSrc;
        if (!next.photoSrc) {
          data.photoImg = null;
          if (!skipTexRefresh) applyPortraitTex(null);
        } else {
          var im = new Image();
          im.crossOrigin = "anonymous";
          im.onload = function () {
            im._wishoraCustomerPhoto = !!data.hasUploadedPhoto;
            data.photoImg = im;
            applyPortraitTex(im);
          };
          im.src = next.photoSrc;
        }
      }
    }

    function replay() {
      openStart = performance.now();
      if (isNeonSpiralId(currentSceneId)) {
        orbit.tAz = 0.0;
        orbit.tEl = 0.05;
        orbit.tDist = 9.05;
        orbit.dist = 9.5;
      } else {
        orbit.tAz = 0.08;
        orbit.tEl = 0.14;
        orbit.dist = orbit.tDist + 1.5;
      }
      orbit.lastInteract = performance.now();
    }

    function pause() {
      running = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      audio.stop();
    }

    // HQ exports: render the Fantasy 3D scene at Full HD (1080x1920) for snapshots / recordings, then restore the live preview size.
    var HQ_EXPORT_PR = 2.25; // 480x853 base x 2.25 = 1080x1919
    function beginHqExport() {
      try {
        var prev = renderer.getPixelRatio();
        if (prev >= HQ_EXPORT_PR) return null;
        renderer.setPixelRatio(HQ_EXPORT_PR);
        renderer.setSize(480, 853, false);
        return prev;
      } catch (_) { return null; }
    }
    function endHqExport(prev) {
      if (prev === null || prev === undefined || !renderer) return;
      try { renderer.setPixelRatio(prev); renderer.setSize(480, 853, false); } catch (_) {}
    }

    function capturePngBlob() {
      return new Promise(function (resolve, reject) {
        if (!renderer || !scene || !camera) return reject(new Error("3D viewer not active"));
        var prevPr = beginHqExport();
        var restore = function () { endHqExport(prevPr); };
        renderer.render(scene, camera);
        var src = renderer.domElement;
        var needWm = !!(global.WishoraDrawWatermark && !(global.WishoraPro && global.WishoraPro.isUnlocked()));
        if (needWm && src.width > 0 && src.height > 0) {
          try {
            var c2 = document.createElement("canvas");
            c2.width = src.width; c2.height = src.height;
            var ctx2 = c2.getContext("2d");
            ctx2.drawImage(src, 0, 0, c2.width, c2.height);
            global.WishoraDrawWatermark(ctx2, c2.width, c2.height);
            c2.toBlob(function (b) {
              restore();
              b ? resolve(b) : reject(new Error("3D snapshot failed"));
            }, "image/png");
            return;
          } catch (_) {}
        }
        src.toBlob(function (b) {
          restore();
          b ? resolve(b) : reject(new Error("3D snapshot failed"));
        }, "image/png");
      });
    }

    function exportVideo(durationSec, onProgress) {
      durationSec = durationSec || 6;
      try {
        if (global.WishoraVoice && global.WishoraVoice.has && global.WishoraVoice.has() && global.WishoraVoice.duration) {
          var vSec = global.WishoraVoice.duration() || 0;
          if (vSec > durationSec) durationSec = Math.min(15, vSec + 0.4);
        }
      } catch (_) {}
      return new Promise(function (resolve, reject) {
        if (!renderer || !renderer.domElement || typeof renderer.domElement.captureStream !== "function" || typeof global.MediaRecorder === "undefined") {
          return reject(new Error("Video recording not supported in this browser"));
        }
        var prevPrVid = beginHqExport();
        try { renderer.render(scene, camera); } catch (_) {}
        var needWm = !!(global.WishoraDrawWatermark && !(global.WishoraPro && global.WishoraPro.isUnlocked()));
        var wmCanvas = null, wmCtx = null, wmRaf = 0;
        var streamSource = renderer.domElement;
        if (needWm && renderer.domElement.width > 0 && renderer.domElement.height > 0) {
          wmCanvas = document.createElement("canvas");
          wmCanvas.width = renderer.domElement.width;
          wmCanvas.height = renderer.domElement.height;
          wmCtx = wmCanvas.getContext("2d");
          if (typeof wmCanvas.captureStream === "function") {
            streamSource = wmCanvas;
            var drawWmFrame = function () {
              if (!recordingMode || !wmCtx || !renderer) return;
              try {
                wmCtx.drawImage(renderer.domElement, 0, 0, wmCanvas.width, wmCanvas.height);
                global.WishoraDrawWatermark(wmCtx, wmCanvas.width, wmCanvas.height);
              } catch (_) {}
              wmRaf = requestAnimationFrame(drawWmFrame);
            };
            wmCtx.drawImage(renderer.domElement, 0, 0, wmCanvas.width, wmCanvas.height);
            global.WishoraDrawWatermark(wmCtx, wmCanvas.width, wmCanvas.height);
            wmRaf = requestAnimationFrame(drawWmFrame);
          }
        }
        var vStream = streamSource.captureStream(30);
        var tracks = vStream.getVideoTracks().slice();
        var aStream = audio.ensureForRecord(currentSceneId);
        if (aStream) {
          aStream.getAudioTracks().forEach(function (t) { tracks.push(t); });
        }
        var combined = new MediaStream(tracks);
        if (global.WishoraVoice && global.WishoraVoice.has && global.WishoraVoice.has()) {
          global.WishoraVoice.mixInto(combined).then(function (m) { startRecorder(m || combined); }, function () { startRecorder(combined); });
        } else {
          startRecorder(combined);
        }
        function startRecorder(combined) {
        var mimes = [
          "video/mp4;codecs=avc1.640028,mp4a.40.2",
          "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
          "video/mp4;codecs=avc1",
          "video/mp4",
          "video/webm;codecs=vp9,opus",
          "video/webm;codecs=h264,opus",
          "video/webm;codecs=vp8,opus",
          "video/webm;codecs=vp8",
          "video/webm"
        ];
        var mime = "";
        for (var i = 0; i < mimes.length; i++) {
          if (MediaRecorder.isTypeSupported(mimes[i])) { mime = mimes[i]; break; }
        }
        var rec;
        try {
          rec = mime ? new MediaRecorder(combined, { mimeType: mime, videoBitsPerSecond: 12000000, audioBitsPerSecond: 192000 }) : new MediaRecorder(combined, { videoBitsPerSecond: 12000000, audioBitsPerSecond: 192000 });
        } catch (err) {
          endHqExport(prevPrVid);
          audio.restoreAfterRecord();
          return reject(err);
        }

        var chunks = [];
        rec.ondataavailable = function (ev) { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
        rec.onerror = function (ev) {
          if (wmRaf) { cancelAnimationFrame(wmRaf); wmRaf = 0; }
          recordingMode = false;
          endHqExport(prevPrVid);
          audio.restoreAfterRecord();
          reject(ev.error || new Error("Recorder error"));
        };
        rec.onstop = function () {
          if (wmRaf) { cancelAnimationFrame(wmRaf); wmRaf = 0; }
          recordingMode = false;
          endHqExport(prevPrVid);
          audio.restoreAfterRecord();
          var ext = (mime && mime.indexOf("mp4") !== -1) ? "mp4" : "webm";
          var blob = new Blob(chunks, { type: mime || "video/webm" });
          resolve({ blob: blob, ext: ext, mime: mime || "video/webm" });
        };

        recordingMode = true;
        recordStart = performance.now();
        openStart = recordStart;
        rec.start(250);

        var progTimer = setInterval(function () {
          var elapsed = Math.min(durationSec, (performance.now() - recordStart) / 1000);
          if (typeof onProgress === "function") onProgress(elapsed, durationSec);
        }, 250);

        setTimeout(function () {
          clearInterval(progTimer);
          if (rec.state !== "inactive") rec.stop();
        }, durationSec * 1000);
        }
      });
    }

    return {
      SCENES: SCENES,
      isFantasyId: isFantasyId,
      loadScene: loadScene,
      setData: setData,
      replay: replay,
      pause: pause,
      startMusic: function () { if (currentSceneId) audio.start(currentSceneId); },
      stopMusic: function () { audio.stop(); },
      toggleMusic: function () {
        if (!currentSceneId) return false;
        if (audio.isMuted()) {
          audio.setMuted(false);
          audio.start(currentSceneId);
          return true;
        } else {
          audio.setMuted(true);
          return false;
        }
      },
      isMusicOn: function () { return !audio.isMuted(); },
      capturePngBlob: capturePngBlob,
      exportVideo: exportVideo,
      getCameraOrbit: function () { return { az: orbit.az, el: orbit.el, dist: orbit.dist }; },
      setCameraOrbit: function (az, el, dist) {
        if (typeof az === "number") orbit.tAz = az;
        if (typeof el === "number") orbit.tEl = el;
        if (typeof dist === "number") orbit.tDist = dist;
        orbit.lastInteract = performance.now();
      },
      getCanvas: function () { return renderer ? renderer.domElement : null; }
    };
  }

  global.WishoraFantasy3D = createEngine();
})(window);
