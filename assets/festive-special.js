/* Wishora Festive Specials – photorealistic Christmas & New Year 2027 templates (cinema photography backdrops + live animation).
 * Fully canvas-drawn (no baked images) so the live preview AND the exported looping GIF animate:
 * snowfall, twinkling fairy lights, fireworks bursts, gold shimmer sweeps and floating photo frames.
 * All motion is periodic over LOOP seconds (whole number of cycles) so the GIF loops seamlessly. */
(function () {
  "use strict";
  var LOOP = 3.0;
  var TAU = Math.PI * 2;

  function rnd(i, salt) {
    var x = Math.sin(i * 127.1 + (salt || 0) * 311.7 + 0.37) * 43758.5453;
    return x - Math.floor(x);
  }
  function frac(v) { return v - Math.floor(v); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }


  /* ---------- Photorealistic cinema backdrops (generated photography, 720x1280 WebP) ---------- */
  var BACKDROPS = {
    "xmas-tree": "assets/templates/xmas-real-golden-tree.webp",
    "xmas-santa": "assets/templates/xmas-real-crimson-gold.webp",
    "ny-fireworks": "assets/templates/ny2027-real-fireworks.webp",
    "ny-champagne": "assets/templates/ny2027-real-champagne.webp",
    "pongal-harvest": "assets/templates/studio-pongal-golden-harvest.webp",
    "pongal-lamp": "assets/templates/studio-pongal-temple-lamp.webp",
    "wedding-mandapam": "assets/templates/studio-wedding-royal-mandapam.webp",
    "wedding-palace": "assets/templates/studio-wedding-palace-reception.webp",
    "diwali-diya": "assets/templates/studio-diwali-golden-diya.webp",
    "diwali-fireworks": "assets/templates/studio-diwali-palace-fireworks.webp",
    "bday-gold": "assets/templates/studio-birthday-luxury-gold.webp",
    "anniv-roses": "assets/templates/studio-anniversary-candlelight-roses.webp",
    "housewarming-lamp": "assets/templates/studio-housewarming-royal-lamp.webp",
    "babyshower-valaikappu": "assets/templates/studio-babyshower-valaikappu-gold.webp",
    "earpiercing-festive": "assets/templates/studio-earpiercing-festive-gold.webp",
    "engagement-rings": "assets/templates/studio-engagement-royal-rings.webp",
    "naming-cradle": "assets/templates/studio-naming-royal-cradle.webp"
  };
  var bdCache = {}, bdPromises = {};
  var canWebp = (function () {
    try {
      var c = document.createElement("canvas");
      return c.toDataURL("image/webp").indexOf("data:image/webp") === 0;
    } catch (_) { return false; }
  })();
  function backdropSrc(style) {
    var src = BACKDROPS[style] || BACKDROPS["xmas-tree"];
    return canWebp ? src : src.replace(/\.webp$/, ".jpg");
  }
  function loadBackdrop(style) {
    var src = backdropSrc(style);
    if (bdCache[src]) return Promise.resolve(bdCache[src]);
    if (bdPromises[src]) return bdPromises[src];
    bdPromises[src] = new Promise(function (resolve) {
      var im = new Image();
      im.decoding = "async";
      im.onload = function () {
        var done = function () { bdCache[src] = im; resolve(im); };
        if (im.decode) im.decode().then(done, done); else done();
      };
      im.onerror = function () {
        // Fallback to JPEG if WebP fails for any reason
        if (/\.webp$/.test(im.src) || /\.webp$/.test(src)) {
          var j = new Image();
          j.onload = function () { bdCache[src] = j; resolve(j); };
          j.onerror = function () { resolve(null); };
          j.src = src.replace(/\.webp$/, ".jpg");
        } else resolve(null);
      };
      im.src = src;
    });
    return bdPromises[src];
  }
  function preloadAll() {
    return Promise.all(Object.keys(BACKDROPS).map(loadBackdrop));
  }
  function ready(tpl) {
    if (tpl && tpl.isFestiveSpecial) return loadBackdrop(tpl.festiveStyle || "xmas-tree");
    return Promise.resolve(null);
  }
  if (typeof document !== "undefined") {
    // Preload as soon as the script runs so thumbnails & first paint have the photo ready.
    setTimeout(preloadAll, 0);
  }

  /* Ken Burns breathing zoom + gentle parallax drift, seamless over the loop (sin of loop phase). */
  function drawBackdrop(ctx, W, H, t, style, wide) {
    var src = backdropSrc(style);
    var img = bdCache[src];
    if (!img) { loadBackdrop(style); }
    var ph = TAU * t / LOOP;
    if (img && (img.naturalWidth || img.width)) {
      var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
      var zoom = 1.035 + 0.012 * Math.sin(ph);
      var sc = Math.max(W / iw, H / ih) * zoom;
      var dw = iw * sc, dh = ih * sc;
      var dx = (W - dw) / 2 + Math.sin(ph + 0.8) * W * 0.004;
      var dy = (H - dh) / 2 + Math.cos(ph) * H * 0.003;
      ctx.drawImage(img, dx, dy, dw, dh);
    } else {
      var g = ctx.createLinearGradient(0, 0, 0, H);
      if (style === "xmas-santa") { g.addColorStop(0, "#2a0508"); g.addColorStop(1, "#0a0103"); }
      else if (style === "xmas-tree") { g.addColorStop(0, "#04101c"); g.addColorStop(1, "#02060c"); }
      else { g.addColorStop(0, "#03040f"); g.addColorStop(1, "#010106"); }
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
  }

  /* Cinematic grading: vignette + depth shadows behind title / photo / caption zones. */
  function drawCinemaGrade(ctx, W, H, style, zones) {
    var v = ctx.createRadialGradient(W * 0.5, H * 0.45, Math.min(W, H) * 0.35, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,0.48)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    (zones || []).forEach(function (z) {
      var g = ctx.createRadialGradient(z.x, z.y, 0, z.x, z.y, z.r);
      g.addColorStop(0, "rgba(0,0,0," + z.a + ")");
      g.addColorStop(0.65, "rgba(0,0,0," + (z.a * 0.55).toFixed(3) + ")");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.save();
      ctx.translate(z.x, z.y); ctx.scale(z.sx || 1.6, 1); ctx.translate(-z.x, -z.y);
      ctx.fillStyle = g; ctx.fillRect(z.x - z.r * 2, z.y - z.r, z.r * 4, z.r * 2);
      ctx.restore();
    });
  }

  /* Soft out-of-focus bokeh snow at three depths (photographic, no drawn flake shapes). */
  function drawBokehSnow(ctx, W, H, t, front) {
    var s = W / 450;
    var layers = front
      ? [{ n: 9, r: 11, loops: 2, a: 0.42, blur: true, salt: 40 }]
      : [{ n: 46, r: 1.3, loops: 1, a: 0.75, salt: 31 }, { n: 24, r: 2.8, loops: 1, a: 0.7, salt: 32 }, { n: 8, r: 6.5, loops: 2, a: 0.32, salt: 33 }];
    layers.forEach(function (L) {
      for (var i = 0; i < L.n; i++) {
        var x0 = rnd(i, L.salt) * W;
        var p = frac(rnd(i, L.salt + 1) + L.loops * t / LOOP);
        var y = -30 * s + p * (H + 60 * s);
        var x = x0 + Math.sin(TAU * (1 + (i % 2)) * t / LOOP + i) * W * 0.03;
        var r = L.r * s * (0.7 + rnd(i, L.salt + 2) * 0.6);
        var g = ctx.createRadialGradient(x, y, 0, x, y, r * (L.blur ? 1.6 : 2.0));
        if (L.blur) {
          g.addColorStop(0, "rgba(255,255,255," + (L.a * 0.55).toFixed(3) + ")");
          g.addColorStop(0.55, "rgba(240,246,255," + (L.a * 0.35).toFixed(3) + ")");
          g.addColorStop(0.85, "rgba(230,240,255," + (L.a * 0.18).toFixed(3) + ")");
          g.addColorStop(1, "rgba(230,240,255,0)");
        } else {
          g.addColorStop(0, "rgba(255,255,255," + L.a + ")");
          g.addColorStop(0.45, "rgba(235,244,255," + (L.a * 0.45).toFixed(3) + ")");
          g.addColorStop(1, "rgba(225,238,255,0)");
        }
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r * (L.blur ? 1.6 : 2.0), 0, TAU); ctx.fill();
      }
    });
  }

  /* Warm lens-flare twinkles pulsing over the fairy-light areas of the photo. */
  function drawLightTwinkles(ctx, W, H, t, spots, color) {
    var s = W / 450;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    spots.forEach(function (sp, i) {
      var tw = Math.pow(0.5 + 0.5 * Math.sin(TAU * (1 + i % 3) * t / LOOP + i * 1.7), 2);
      var x = sp[0] * W, y = sp[1] * H;
      var R = (10 + 16 * tw) * s * (sp[2] || 1);
      var g = ctx.createRadialGradient(x, y, 0, x, y, R);
      g.addColorStop(0, "rgba(255,236,180," + (0.55 * tw + 0.08).toFixed(3) + ")");
      g.addColorStop(0.25, "rgba(" + color + "," + (0.28 * tw).toFixed(3) + ")");
      g.addColorStop(1, "rgba(" + color + ",0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
      if (tw > 0.35) {
        var L = R * 1.6;
        var lg = ctx.createLinearGradient(x - L, y, x + L, y);
        lg.addColorStop(0, "rgba(255,230,170,0)"); lg.addColorStop(0.5, "rgba(255,240,200," + (0.5 * tw).toFixed(3) + ")"); lg.addColorStop(1, "rgba(255,230,170,0)");
        ctx.fillStyle = lg; ctx.fillRect(x - L, y - 0.6 * s, L * 2, 1.2 * s);
        var lg2 = ctx.createLinearGradient(x, y - L, x, y + L);
        lg2.addColorStop(0, "rgba(255,230,170,0)"); lg2.addColorStop(0.5, "rgba(255,240,200," + (0.45 * tw).toFixed(3) + ")"); lg2.addColorStop(1, "rgba(255,230,170,0)");
        ctx.fillStyle = lg2; ctx.fillRect(x - 0.6 * s, y - L, 1.2 * s, L * 2);
      }
    });
    ctx.restore();
  }

  /* Fine golden glitter / stardust drifting slowly. */
  function drawGlitterDust(ctx, W, H, t, n, rising, tint) {
    var s = W / 450;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < n; i++) {
      var loops = 1 + (i % 2);
      var p = frac(rnd(i, 101) + loops * t / LOOP);
      var y = rising ? H + 10 * s - p * (H + 20 * s) : -10 * s + p * (H + 20 * s);
      var x = rnd(i, 102) * W + Math.sin(TAU * (1 + i % 3) * t / LOOP + i) * W * 0.025;
      var tw = Math.pow(Math.abs(Math.sin(TAU * (2 + i % 3) * t / LOOP + i * 0.7)), 2);
      var r = (0.8 + rnd(i, 103) * 1.8) * s;
      var g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
      g.addColorStop(0, "rgba(" + tint + "," + (0.25 + 0.7 * tw).toFixed(3) + ")");
      g.addColorStop(1, "rgba(" + tint + ",0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  /* Subtle rotating specular light rays from top. */
  function drawLightRays(ctx, W, H, t, tint) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var ph = TAU * t / LOOP;
    for (var i = 0; i < 4; i++) {
      var a = -Math.PI / 2 + (i - 1.5) * 0.22 + Math.sin(ph + i) * 0.05;
      var ox = W * (0.5 + (i - 1.5) * 0.12), oy = -H * 0.05;
      var len = H * 1.1, wdt = W * 0.07;
      ctx.save();
      ctx.translate(ox, oy); ctx.rotate(a + Math.PI / 2);
      var g = ctx.createLinearGradient(0, 0, 0, len);
      g.addColorStop(0, "rgba(" + tint + ",0.10)"); g.addColorStop(1, "rgba(" + tint + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-wdt * 0.2, 0); ctx.lineTo(wdt * 0.2, 0); ctx.lineTo(wdt, len); ctx.lineTo(-wdt, len); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function isLatin(s) { return /^[\x00-\x7F\s.,!'"’&-]*$/.test(String(s || "")); }

  /* ---------- Backgrounds ---------- */
  function drawChristmasBg(ctx, W, H, t, variant) {
    var g = ctx.createLinearGradient(0, 0, W * 0.3, H);
    if (variant === "santa") {
      g.addColorStop(0, "#1a0208"); g.addColorStop(0.35, "#4a0714"); g.addColorStop(0.7, "#2a0410"); g.addColorStop(1, "#0b0106");
    } else {
      g.addColorStop(0, "#061a14"); g.addColorStop(0.3, "#0b2e24"); g.addColorStop(0.62, "#3a0a16"); g.addColorStop(1, "#12030a");
    }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Warm golden bokeh lights drifting slowly
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < 26; i++) {
      var bx = rnd(i, 1) * W + Math.sin(TAU * t / LOOP + i) * W * 0.03;
      var by = rnd(i, 2) * H + Math.cos(TAU * t / LOOP + i * 0.7) * H * 0.015;
      var br = (0.025 + rnd(i, 3) * 0.06) * W;
      var pulse = 0.55 + 0.45 * Math.sin(TAU * (1 + (i % 3)) * t / LOOP + i);
      var rg = ctx.createRadialGradient(bx, by, 0, bx, by, br);
      var warm = i % 4 === 0 ? "255,120,90" : (i % 4 === 1 ? "255,214,120" : "255,190,80");
      rg.addColorStop(0, "rgba(" + warm + "," + (0.22 * pulse).toFixed(3) + ")");
      rg.addColorStop(0.6, "rgba(" + warm + "," + (0.08 * pulse).toFixed(3) + ")");
      rg.addColorStop(1, "rgba(" + warm + ",0)");
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.fill();
    }
    ctx.restore();

    // Vignette
    var v = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.3, W / 2, H * 0.5, Math.max(W, H) * 0.75);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }

  function drawNewYearBg(ctx, W, H, t, variant) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    if (variant === "champagne") {
      g.addColorStop(0, "#0a0704"); g.addColorStop(0.4, "#1c1408"); g.addColorStop(0.75, "#0e0a05"); g.addColorStop(1, "#030202");
    } else {
      g.addColorStop(0, "#03041a"); g.addColorStop(0.45, "#0b0f3d"); g.addColorStop(0.8, "#14103a"); g.addColorStop(1, "#05030f");
    }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Stars
    for (var i = 0; i < 70; i++) {
      var sx = rnd(i, 11) * W, sy = rnd(i, 12) * H * 0.8;
      var tw = 0.3 + 0.7 * Math.abs(Math.sin(TAU * (1 + i % 3) * t / LOOP + i));
      ctx.fillStyle = "rgba(255,245,220," + (tw * 0.8).toFixed(3) + ")";
      var sr = (0.6 + rnd(i, 13) * 1.4) * (W / 450);
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill();
    }

    // Horizon aura glow
    var hy = H * 0.86;
    var hg = ctx.createRadialGradient(W / 2, hy, 0, W / 2, hy, W * 0.8);
    if (variant === "champagne") {
      hg.addColorStop(0, "rgba(255,200,90,0.42)"); hg.addColorStop(0.5, "rgba(200,140,40,0.12)"); hg.addColorStop(1, "rgba(0,0,0,0)");
    } else {
      hg.addColorStop(0, "rgba(255,190,90,0.40)"); hg.addColorStop(0.35, "rgba(170,80,200,0.16)"); hg.addColorStop(1, "rgba(0,0,0,0)");
    }
    ctx.fillStyle = hg; ctx.fillRect(0, 0, W, H);

    // City skyline silhouette
    ctx.fillStyle = variant === "champagne" ? "#050403" : "#02020a";
    ctx.beginPath();
    ctx.moveTo(0, H);
    var x = 0, k = 0;
    while (x < W) {
      var bw = W * (0.035 + rnd(k, 21) * 0.05);
      var bh = H * (0.04 + rnd(k, 22) * 0.11);
      ctx.lineTo(x, H - bh);
      ctx.lineTo(x + bw, H - bh);
      x += bw; k++;
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    // Window lights
    x = 0; k = 0;
    while (x < W) {
      var bw2 = W * (0.035 + rnd(k, 21) * 0.05);
      var bh2 = H * (0.04 + rnd(k, 22) * 0.11);
      for (var wy = H - bh2 + 6; wy < H - 6; wy += 9 * (W / 450)) {
        for (var wx = x + 4; wx < x + bw2 - 4; wx += 8 * (W / 450)) {
          if (rnd(Math.round(wx + wy), 23) > 0.55) {
            var fl = 0.5 + 0.5 * Math.sin(TAU * t / LOOP + wx);
            ctx.fillStyle = "rgba(255,214,130," + (0.35 + 0.4 * fl).toFixed(3) + ")";
            ctx.fillRect(wx, wy, 2.2 * (W / 450), 3 * (W / 450));
          }
        }
      }
      x += bw2; k++;
    }
  }

  /* ---------- Snow ---------- */
  function drawSnowflakeShape(ctx, x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot);
    ctx.strokeStyle = "rgba(255,255,255," + alpha.toFixed(3) + ")";
    ctx.lineWidth = Math.max(0.8, r * 0.16);
    ctx.lineCap = "round";
    for (var a = 0; a < 6; a++) {
      ctx.rotate(TAU / 6);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.3, -r * 0.8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(-r * 0.3, -r * 0.8); ctx.stroke();
    }
    ctx.restore();
  }
  function drawSnow(ctx, W, H, t, front) {
    var layers = front ? [{ n: 14, size: 9, loops: 1, a: 0.95, salt: 40 }]
      : [{ n: 40, size: 2.2, loops: 1, a: 0.55, salt: 31 }, { n: 26, size: 4.2, loops: 1, a: 0.75, salt: 32 }, { n: 12, size: 6.5, loops: 2, a: 0.9, salt: 33 }];
    var s = W / 450;
    layers.forEach(function (L) {
      for (var i = 0; i < L.n; i++) {
        var x0 = rnd(i, L.salt) * W;
        var p = frac(rnd(i, L.salt + 1) + L.loops * t / LOOP);
        var y = -20 * s + p * (H + 40 * s);
        var drift = Math.sin(TAU * (1 + (i % 2)) * t / LOOP + i) * W * 0.035;
        var x = x0 + drift;
        var r = L.size * s * (0.75 + rnd(i, L.salt + 2) * 0.5);
        if (L.size >= 6) {
          ctx.save();
          ctx.shadowColor = "rgba(200,230,255,0.8)"; ctx.shadowBlur = 8 * s;
          drawSnowflakeShape(ctx, x, y, r, TAU * t / LOOP * (i % 2 ? 1 : -1) + i, L.a);
          ctx.restore();
        } else {
          var g = ctx.createRadialGradient(x, y, 0, x, y, r * 1.8);
          g.addColorStop(0, "rgba(255,255,255," + L.a + ")");
          g.addColorStop(0.5, "rgba(230,242,255," + (L.a * 0.5).toFixed(3) + ")");
          g.addColorStop(1, "rgba(220,235,255,0)");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, r * 1.8, 0, TAU); ctx.fill();
        }
      }
    });
  }

  /* ---------- Christmas tree ---------- */
  function drawStar(ctx, cx, cy, R, points, rot) {
    ctx.beginPath();
    for (var i = 0; i < points * 2; i++) {
      var rr = i % 2 === 0 ? R : R * 0.42;
      var a = rot + i * Math.PI / points - Math.PI / 2;
      var px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawTree(ctx, cx, topY, treeH, treeW, t, variant) {
    var s = treeW / 200;
    // trunk
    ctx.fillStyle = "#3a1e0c";
    ctx.fillRect(cx - treeW * 0.06, topY + treeH * 0.92, treeW * 0.12, treeH * 0.1);
    // glow behind tree
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var tg = ctx.createRadialGradient(cx, topY + treeH * 0.55, 0, cx, topY + treeH * 0.55, treeW * 0.9);
    tg.addColorStop(0, "rgba(255,190,80,0.22)"); tg.addColorStop(1, "rgba(255,190,80,0)");
    ctx.fillStyle = tg; ctx.fillRect(cx - treeW, topY - treeH * 0.2, treeW * 2, treeH * 1.5);
    ctx.restore();

    var tiers = 5;
    var cols = variant === "santa"
      ? [["#0f5a2a", "#063a1a"], ["#12662f", "#073f1c"]]
      : [["#0d6b3a", "#04351d"], ["#0f7a42", "#053d21"]];
    for (var i = tiers - 1; i >= 0; i--) {
      var ty = topY + (i / tiers) * treeH * 0.9;
      var th = treeH * 0.9 / tiers * 1.55;
      var hw = treeW * 0.5 * ((i + 1.35) / tiers);
      var grd = ctx.createLinearGradient(cx - hw, ty, cx + hw, ty + th);
      grd.addColorStop(0, cols[i % 2][0]); grd.addColorStop(1, cols[i % 2][1]);
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.moveTo(cx, ty);
      ctx.quadraticCurveTo(cx - hw * 0.55, ty + th * 0.55, cx - hw, ty + th);
      ctx.quadraticCurveTo(cx - hw * 0.5, ty + th * 0.9, cx, ty + th * 0.98);
      ctx.quadraticCurveTo(cx + hw * 0.5, ty + th * 0.9, cx + hw, ty + th);
      ctx.quadraticCurveTo(cx + hw * 0.55, ty + th * 0.55, cx, ty);
      ctx.closePath(); ctx.fill();
      // snow dusting on branches
      ctx.strokeStyle = "rgba(235,245,255,0.55)"; ctx.lineWidth = 2.2 * s;
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.92, ty + th * 0.97);
      ctx.quadraticCurveTo(cx, ty + th * 0.86, cx + hw * 0.92, ty + th * 0.97);
      ctx.stroke();
      // garland
      ctx.strokeStyle = "rgba(255,210,110,0.75)"; ctx.lineWidth = 1.6 * s;
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.35, ty + th * 0.3);
      ctx.quadraticCurveTo(cx, ty + th * 0.78, cx + hw * 0.8, ty + th * 0.62);
      ctx.stroke();
    }

    // Ornaments with gentle swing
    var ornCols = ["#e11d2e", "#ffd24a", "#f5f0e6", "#c8102e", "#ffbf3f", "#e63946"];
    for (var o = 0; o < 16; o++) {
      var fy = 0.2 + rnd(o, 51) * 0.72;
      var hwAt = treeW * 0.5 * (fy * 0.95 + 0.1);
      var ox = cx + (rnd(o, 52) * 2 - 1) * hwAt * 0.78;
      var oy = topY + fy * treeH * 0.9 + treeH * 0.05;
      var sw = Math.sin(TAU * t / LOOP * (1 + o % 2) + o) * 0.18;
      var orr = (4.5 + rnd(o, 53) * 3) * s;
      ctx.save();
      ctx.translate(ox, oy - orr * 1.6); ctx.rotate(sw); ctx.translate(0, orr * 1.6);
      ctx.strokeStyle = "rgba(255,230,160,0.8)"; ctx.lineWidth = 1 * s;
      ctx.beginPath(); ctx.moveTo(0, -orr * 1.6); ctx.lineTo(0, -orr); ctx.stroke();
      var og = ctx.createRadialGradient(-orr * 0.35, -orr * 0.35, orr * 0.1, 0, 0, orr);
      var oc = ornCols[o % ornCols.length];
      og.addColorStop(0, "#ffffff"); og.addColorStop(0.25, oc); og.addColorStop(1, "#3a0508");
      if (oc === "#ffd24a" || oc === "#ffbf3f") { og.addColorStop(1, "#6b4206"); }
      if (oc === "#f5f0e6") { og.addColorStop(1, "#7a7568"); }
      ctx.fillStyle = og;
      ctx.beginPath(); ctx.arc(0, 0, orr, 0, TAU); ctx.fill();
      ctx.fillStyle = "#e8c36a"; ctx.fillRect(-orr * 0.25, -orr * 1.15, orr * 0.5, orr * 0.3);
      ctx.restore();
    }

    // Fairy lights twinkling
    var lightCols = ["#ff3b4e", "#ffd84a", "#4dff88", "#4ab8ff", "#ff7ad9", "#ffae3b"];
    for (var li = 0; li < 46; li++) {
      var lf = li / 45;
      var ly = topY + treeH * 0.08 + lf * treeH * 0.84;
      var lhw = treeW * 0.5 * (lf * 0.95 + 0.08);
      var lx = cx + Math.sin(lf * 22) * lhw * 0.85;
      var tw = 0.35 + 0.65 * Math.abs(Math.sin(TAU * (1 + li % 3) * t / LOOP + li * 1.3));
      var lc = lightCols[li % lightCols.length];
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.shadowColor = lc; ctx.shadowBlur = 12 * s * tw;
      ctx.globalAlpha = tw;
      ctx.fillStyle = lc;
      ctx.beginPath(); ctx.arc(lx, ly, 2.6 * s, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // Bethlehem 8-point star on top, pulsing
    var starY = topY - 2 * s;
    var pulse = 0.5 + 0.5 * Math.sin(TAU * 2 * t / LOOP);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var sg = ctx.createRadialGradient(cx, starY, 0, cx, starY, treeW * (0.35 + 0.1 * pulse));
    sg.addColorStop(0, "rgba(255,236,170," + (0.75).toFixed(2) + ")");
    sg.addColorStop(0.4, "rgba(255,200,80,0.25)");
    sg.addColorStop(1, "rgba(255,200,80,0)");
    ctx.fillStyle = sg; ctx.fillRect(cx - treeW, starY - treeW, treeW * 2, treeW * 2);
    // rays
    ctx.strokeStyle = "rgba(255,230,150," + (0.35 + 0.3 * pulse).toFixed(3) + ")";
    ctx.lineWidth = 1.4 * s;
    for (var rr = 0; rr < 8; rr++) {
      var ra = rr * TAU / 8 + TAU * t / LOOP * 0.125;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(ra) * treeW * 0.1, starY + Math.sin(ra) * treeW * 0.1);
      ctx.lineTo(cx + Math.cos(ra) * treeW * (0.26 + 0.05 * pulse), starY + Math.sin(ra) * treeW * (0.26 + 0.05 * pulse));
      ctx.stroke();
    }
    ctx.restore();
    var stG = ctx.createLinearGradient(cx, starY - treeW * 0.1, cx, starY + treeW * 0.1);
    stG.addColorStop(0, "#fffbe0"); stG.addColorStop(0.5, "#ffd75a"); stG.addColorStop(1, "#c98a14");
    ctx.fillStyle = stG;
    drawStar(ctx, cx, starY, treeW * 0.12, 8, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,250,220,0.9)"; ctx.lineWidth = 1 * s; ctx.stroke();
  }

  /* ---------- Swinging bells (Santa variant) ---------- */
  function drawBell(ctx, x, y, size, swing, t) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(swing);
    ctx.strokeStyle = "#d9b25a"; ctx.lineWidth = size * 0.06;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, size * 0.25); ctx.stroke();
    var g = ctx.createLinearGradient(-size * 0.5, 0, size * 0.5, 0);
    g.addColorStop(0, "#8a5a10"); g.addColorStop(0.35, "#fff1b0"); g.addColorStop(0.6, "#e2b03c"); g.addColorStop(1, "#7a4c0a");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-size * 0.5, size * 1.05);
    ctx.quadraticCurveTo(-size * 0.48, size * 0.35, 0, size * 0.28);
    ctx.quadraticCurveTo(size * 0.48, size * 0.35, size * 0.5, size * 1.05);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f4cf6a";
    ctx.beginPath(); ctx.ellipse(0, size * 1.06, size * 0.56, size * 0.1, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#7a4c0a";
    ctx.beginPath(); ctx.arc(Math.sin(swing * 3) * size * 0.15, size * 1.2, size * 0.1, 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* ---------- Garland across the top ---------- */
  function drawGarland(ctx, W, H, t, yBase) {
    var s = W / 450;
    ctx.strokeStyle = "rgba(20,90,45,0.95)"; ctx.lineWidth = 7 * s;
    ctx.beginPath();
    ctx.moveTo(0, yBase);
    ctx.quadraticCurveTo(W * 0.25, yBase + H * 0.06, W * 0.5, yBase + H * 0.015);
    ctx.quadraticCurveTo(W * 0.75, yBase - H * 0.02, W, yBase + H * 0.03);
    ctx.stroke();
    var cols = ["#ff3b4e", "#ffd84a", "#4dff88", "#4ab8ff", "#ff9a3b"];
    for (var i = 0; i <= 22; i++) {
      var f = i / 22;
      var x = f * W;
      var y;
      if (f < 0.5) { var u = f / 0.5; y = (1 - u) * (1 - u) * yBase + 2 * (1 - u) * u * (yBase + H * 0.06) + u * u * (yBase + H * 0.015); }
      else { var u2 = (f - 0.5) / 0.5; y = (1 - u2) * (1 - u2) * (yBase + H * 0.015) + 2 * (1 - u2) * u2 * (yBase - H * 0.02) + u2 * u2 * (yBase + H * 0.03); }
      var tw = 0.4 + 0.6 * Math.abs(Math.sin(TAU * (1 + i % 3) * t / LOOP + i));
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.shadowColor = cols[i % cols.length]; ctx.shadowBlur = 14 * s * tw;
      ctx.globalAlpha = tw;
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath(); ctx.arc(x, y + 8 * s, 3.4 * s, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }

  /* ---------- Fireworks ---------- */
  var FW_COLORS = [
    ["#ffe08a", "#ffb830"], ["#ff5ad1", "#ff2ea6"], ["#5af0ff", "#22c3ff"], ["#6dff9e", "#22d36b"], ["#ffffff", "#ffd27a"], ["#ff8a5a", "#ff4d2e"]
  ];
  function drawFireworks(ctx, W, H, t, count, area) {
    var s = W / 450;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (var b = 0; b < count; b++) {
      var period = LOOP / 2; // each shell fires twice per loop
      var offset = rnd(b, 61) * period;
      var tt = (t + offset) % period;
      var cyc = Math.floor((t + offset) / period);
      var seed = b * 7 + cyc * 13;
      var cx = W * (0.1 + rnd(seed, 62) * 0.8);
      var cy = H * (area.top + rnd(seed, 63) * (area.bottom - area.top));
      var rise = period * 0.28;
      var col = FW_COLORS[(b + cyc) % FW_COLORS.length];
      if (tt < rise) {
        // rising trail
        var rp = tt / rise;
        var ry = H * 0.95 - (H * 0.95 - cy) * (1 - Math.pow(1 - rp, 1.6));
        var grd = ctx.createLinearGradient(cx, ry, cx, ry + H * 0.08);
        grd.addColorStop(0, "rgba(255,240,200,0.95)"); grd.addColorStop(1, "rgba(255,200,120,0)");
        ctx.strokeStyle = grd; ctx.lineWidth = 2 * s;
        ctx.beginPath(); ctx.moveTo(cx, ry); ctx.lineTo(cx + Math.sin(rp * 6) * 2, ry + H * 0.08); ctx.stroke();
        ctx.fillStyle = "#fff8e0"; ctx.beginPath(); ctx.arc(cx, ry, 2.2 * s, 0, TAU); ctx.fill();
        continue;
      }
      var bp = (tt - rise) / (period - rise); // 0..1 explosion progress
      var fade = Math.pow(1 - bp, 1.3);
      var R = W * (0.16 + rnd(seed, 64) * 0.1);
      var n = 46;
      var kind = seed % 3;
      // flash at burst start
      if (bp < 0.15) {
        var fg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.6);
        fg.addColorStop(0, "rgba(255,255,240," + (0.6 * (1 - bp / 0.15)).toFixed(3) + ")");
        fg.addColorStop(1, "rgba(255,220,150,0)");
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(cx, cy, R * 0.6, 0, TAU); ctx.fill();
      }
      for (var p = 0; p < n; p++) {
        var a = p * TAU / n + rnd(seed, 65) * 0.3;
        var rr = R * (1 - Math.pow(1 - bp, 2.2)) * (kind === 1 ? (0.75 + 0.25 * Math.cos(a * 5)) : 1);
        var px = cx + Math.cos(a) * rr;
        var py = cy + Math.sin(a) * rr + bp * bp * H * 0.09;
        // trail
        var tp = Math.max(0, bp - 0.12);
        var tr = R * (1 - Math.pow(1 - tp, 2.2));
        var tx = cx + Math.cos(a) * tr;
        var ty = cy + Math.sin(a) * tr + tp * tp * H * 0.09;
        ctx.strokeStyle = col[1];
        ctx.globalAlpha = fade * 0.55;
        ctx.lineWidth = 1.4 * s;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(px, py); ctx.stroke();
        var sparkle = 0.6 + 0.4 * Math.sin(bp * 40 + p);
        ctx.globalAlpha = fade * sparkle;
        var pr = (1.6 + rnd(p, 66) * 1.2) * s;
        ctx.fillStyle = col[0];
        ctx.globalAlpha = fade * sparkle * 0.28;
        ctx.beginPath(); ctx.arc(px, py, pr * 2.6, 0, TAU); ctx.fill();
        ctx.globalAlpha = fade * sparkle;
        ctx.fillStyle = p % 3 === 0 ? "#ffffff" : col[0];
        ctx.beginPath(); ctx.arc(px, py, pr, 0, TAU); ctx.fill();
      }
      // inner ring for some
      if (kind === 2) {
        for (var q = 0; q < 18; q++) {
          var aq = q * TAU / 18;
          var rq = R * 0.45 * (1 - Math.pow(1 - bp, 2.2));
          ctx.globalAlpha = fade * 0.9;
          ctx.fillStyle = "#fff4c8";
          ctx.beginPath(); ctx.arc(cx + Math.cos(aq) * rq, cy + Math.sin(aq) * rq + bp * bp * H * 0.09, 1.5 * s, 0, TAU); ctx.fill();
        }
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    }
    ctx.restore();
  }

  /* ---------- Confetti, ribbons, stardust ---------- */
  function drawConfetti(ctx, W, H, t, goldOnly) {
    var s = W / 450;
    var cols = goldOnly ? ["#ffe9a8", "#f5c451", "#d99a22", "#fff6d6"] : ["#ffd24a", "#ff5ad1", "#5af0ff", "#ffffff", "#ff8a5a", "#ffe9a8"];
    for (var i = 0; i < 46; i++) {
      var loops = 1 + (i % 2);
      var p = frac(rnd(i, 71) + loops * t / LOOP);
      var y = -20 * s + p * (H + 40 * s);
      var x = rnd(i, 72) * W + Math.sin(TAU * (1 + i % 3) * t / LOOP + i) * W * 0.04;
      var rot = TAU * (1 + i % 2) * t / LOOP + i;
      var flip = Math.cos(TAU * 2 * t / LOOP + i);
      ctx.save();
      ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, Math.max(0.15, Math.abs(flip)));
      ctx.fillStyle = cols[i % cols.length];
      ctx.globalAlpha = 0.85;
      if (i % 4 === 0) {
        // ribbon curl
        ctx.strokeStyle = cols[i % cols.length]; ctx.lineWidth = 2.2 * s;
        ctx.beginPath(); ctx.moveTo(-6 * s, 0); ctx.quadraticCurveTo(0, -8 * s, 6 * s, 0); ctx.quadraticCurveTo(0, 6 * s, -4 * s, 10 * s); ctx.stroke();
      } else {
        ctx.fillRect(-3.5 * s, -2 * s, 7 * s, 4 * s);
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    // stardust sparkles
    for (var k = 0; k < 30; k++) {
      var sx = rnd(k, 81) * W, sy = rnd(k, 82) * H;
      var tw = Math.pow(Math.abs(Math.sin(TAU * (1 + k % 3) * t / LOOP + k)), 3);
      if (tw < 0.05) continue;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "rgba(255,240,190," + tw.toFixed(3) + ")";
      var L = (3 + rnd(k, 83) * 5) * s * tw;
      drawStar(ctx, sx, sy, L, 4, 0); ctx.fill();
      ctx.restore();
    }
  }

  /* ---------- Champagne bubbles ---------- */
  function drawBubbles(ctx, W, H, t) {
    var s = W / 450;
    for (var i = 0; i < 34; i++) {
      var loops = 1 + (i % 2);
      var p = frac(rnd(i, 91) + loops * t / LOOP);
      var y = H + 10 * s - p * (H + 20 * s);
      var x = rnd(i, 92) * W + Math.sin(TAU * t / LOOP * 2 + i) * W * 0.015;
      var r = (2 + rnd(i, 93) * 5) * s;
      ctx.strokeStyle = "rgba(255,226,150," + (0.55 * (1 - p * 0.5)).toFixed(3) + ")";
      ctx.lineWidth = 1.2 * s;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
      ctx.fillStyle = "rgba(255,240,200,0.7)";
      ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.22, 0, TAU); ctx.fill();
    }
  }

  /* ---------- Photo medallion with gentle 3D tilt/float ---------- */
  /* Tight bounding box of the visible subject in a transparent cutout (cached per image). */
  function trimBoxFor(img) {
    if (!img) return null;
    if (img._wishoraTrimChecked) return img._wishoraTrimBox || null;
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return null;
    img._wishoraTrimChecked = true;
    img._wishoraTrimBox = null;
    try {
      var maxSide = 256;
      var k = Math.min(1, maxSide / Math.max(iw, ih));
      var cw = Math.max(1, Math.round(iw * k)), ch = Math.max(1, Math.round(ih * k));
      var c = document.createElement("canvas"); c.width = cw; c.height = ch;
      var cx = c.getContext("2d", { willReadFrequently: true });
      cx.drawImage(img, 0, 0, cw, ch);
      var d = cx.getImageData(0, 0, cw, ch).data;
      var minX = cw, minY = ch, maxX = -1, maxY = -1, transparent = 0;
      for (var y = 0; y < ch; y++) {
        for (var x = 0; x < cw; x++) {
          var al = d[(y * cw + x) * 4 + 3];
          if (al < 250) transparent++;
          if (al > 16) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < minX || transparent < cw * ch * 0.02) return null; // opaque photo: no trim
      var bx = minX / cw * iw, by = minY / ch * ih;
      var bw = (maxX - minX + 1) / cw * iw, bh = (maxY - minY + 1) / ch * ih;
      if (bw * bh > iw * ih * 0.92) return null; // subject already fills the frame
      var mx = bw * 0.04, my = bh * 0.04;
      bx = Math.max(0, bx - mx); by = Math.max(0, by - my);
      bw = Math.min(iw - bx, bw + mx * 2); bh = Math.min(ih - by, bh + my * 2);
      img._wishoraTrimBox = { sx: bx, sy: by, sw: bw, sh: bh };
    } catch (_) { img._wishoraTrimBox = null; }
    return img._wishoraTrimBox;
  }

  /* Draw the photo (or tight-cropped cutout subject) into the frame.
     adj: { zoom, x, y } from the user's Photo Zoom / crop controls. */
  function drawPhotoCover(ctx, img, cx, cy, rw, rh, adj) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    adj = adj || {};
    var zoom = adj.zoom || 1;
    var box = trimBoxFor(img);
    if (box) {
      // Cutout: cover-fit the tight subject box so the people fill the gold frame big & clear.
      var fit = Math.max(rw / box.sw, rh / box.sh) * 1.0 * zoom;
      var dw = box.sw * fit, dh = box.sh * fit;
      var dx = cx - dw / 2 + (adj.x || 0) * rw;
      // bias upward toward faces: subject centre sits ~46% down the frame
      // bias toward the top of the subject (~30% from top) so faces stay in frame
      var dy = (dh > rh) ? (cy - rh / 2 - (dh - rh) * 0.12) : (cy - dh / 2);
      dy += (adj.y || 0) * rh;
      ctx.drawImage(img, box.sx, box.sy, box.sw, box.sh, dx, dy, dw, dh);
      return;
    }
    var sc = Math.max(rw / iw, rh / ih) * zoom;
    var dw2 = iw * sc, dh2 = ih * sc;
    // bias slightly upward so faces stay in frame
    var dy2 = cy - dh2 * 0.46;
    if (dy2 > cy - rh / 2) dy2 = cy - rh / 2;
    if (dy2 + dh2 < cy + rh / 2) dy2 = cy + rh / 2 - dh2;
    var dx2 = cx - dw2 / 2 + (adj.x || 0) * rw;
    dy2 += (adj.y || 0) * rh;
    ctx.drawImage(img, dx2, dy2, dw2, dh2);
  }

  function drawMedallion(ctx, cx, cy, R, t, img, theme, shape, adj) {
    var s = R / 100;
    var tilt = Math.sin(TAU * t / LOOP);
    var floatY = Math.sin(TAU * t / LOOP + 1.2) * R * 0.035;
    cy += floatY;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.transform(1, tilt * 0.025, -tilt * 0.03, 1 - Math.abs(tilt) * 0.015, 0, 0);
    ctx.rotate(tilt * 0.035);

    var rw = shape === "arch" ? R * 0.86 : R;
    var rh = shape === "arch" ? R * 1.08 : R;

    function path() {
      ctx.beginPath();
      if (shape === "arch") {
        ctx.moveTo(-rw, rh);
        ctx.lineTo(-rw, -rh * 0.25);
        ctx.arc(0, -rh * 0.25, rw, Math.PI, 0);
        ctx.lineTo(rw, rh);
        ctx.closePath();
      } else if (shape === "rect") {
        var rr = R * 0.12;
        ctx.moveTo(-rw + rr, -rh); ctx.lineTo(rw - rr, -rh); ctx.quadraticCurveTo(rw, -rh, rw, -rh + rr);
        ctx.lineTo(rw, rh - rr); ctx.quadraticCurveTo(rw, rh, rw - rr, rh);
        ctx.lineTo(-rw + rr, rh); ctx.quadraticCurveTo(-rw, rh, -rw, rh - rr);
        ctx.lineTo(-rw, -rh + rr); ctx.quadraticCurveTo(-rw, -rh, -rw + rr, -rh);
        ctx.closePath();
      } else {
        ctx.arc(0, 0, R, 0, TAU);
      }
    }

    // outer glow halo pulsing
    var pulse = 0.5 + 0.5 * Math.sin(TAU * t / LOOP);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var halo = ctx.createRadialGradient(0, 0, R * 0.85, 0, 0, R * 1.45);
    var hc = theme === "ny" ? "255,205,110" : "255,214,120";
    halo.addColorStop(0, "rgba(" + hc + "," + (0.42 + 0.18 * pulse).toFixed(3) + ")");
    halo.addColorStop(1, "rgba(" + hc + ",0)");
    ctx.fillStyle = halo;
    ctx.fillRect(-R * 1.6, -R * 1.7, R * 3.2, R * 3.4);
    ctx.restore();

    // shadow
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 24 * s; ctx.shadowOffsetY = 8 * s;
    path(); ctx.fillStyle = "#1a0c04"; ctx.fill();
    ctx.restore();

    // photo
    ctx.save();
    path(); ctx.clip();
    var isCutout = !!(img && trimBoxFor(img));
    if (img && !isCutout) {
      drawPhotoCover(ctx, img, 0, 0, rw * 2, rh * 2, adj);
    } else {
      // warm luminous festive glow behind cutouts (and when there is no photo)
      var wg = ctx.createRadialGradient(0, -rh * 0.25, R * 0.05, 0, rh * 0.1, R * 1.25);
      if (theme === "ny") {
        wg.addColorStop(0, "#ffe2a0"); wg.addColorStop(0.3, "#c9922f"); wg.addColorStop(0.65, "#6a4612"); wg.addColorStop(1, "#1d1206");
      } else {
        wg.addColorStop(0, "#ffd98a"); wg.addColorStop(0.3, "#d08a2a"); wg.addColorStop(0.62, "#7a2a1a"); wg.addColorStop(1, "#2a0a0c");
      }
      ctx.fillStyle = wg; ctx.fillRect(-rw * 1.1, -rh * 1.4, rw * 2.2, rh * 3);
      // soft bokeh orbs inside the frame
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var bo = 0; bo < 9; bo++) {
        var bxo = (rnd(bo, 121) - 0.5) * rw * 1.9, byo = (rnd(bo, 122) - 0.5) * rh * 1.9;
        var bro = R * (0.08 + rnd(bo, 123) * 0.16);
        var bg2 = ctx.createRadialGradient(bxo, byo, 0, bxo, byo, bro);
        bg2.addColorStop(0, "rgba(255,226,150,0.35)"); bg2.addColorStop(1, "rgba(255,200,110,0)");
        ctx.fillStyle = bg2; ctx.beginPath(); ctx.arc(bxo, byo, bro, 0, TAU); ctx.fill();
      }
      ctx.restore();
      if (img) {
        // soft shadow under the cutout to seat it in the glow
        ctx.save();
        ctx.shadowColor = "rgba(20,8,2,0.55)"; ctx.shadowBlur = R * 0.12; ctx.shadowOffsetY = R * 0.04;
        drawPhotoCover(ctx, img, 0, 0, rw * 2, rh * 2, adj);
        ctx.restore();
      }
    }
    if (false) {
      var pg = ctx.createRadialGradient(0, -rh * 0.2, 0, 0, 0, R * 1.2);
      pg.addColorStop(0, "#3a2a14"); pg.addColorStop(1, "#120a04");
      ctx.fillStyle = pg; ctx.fillRect(-rw, -rh * 1.4, rw * 2, rh * 3);
    }
    // inner vignette
    var iv = ctx.createRadialGradient(0, 0, R * 0.6, 0, 0, R * 1.15);
    iv.addColorStop(0, "rgba(0,0,0,0)"); iv.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = iv; ctx.fillRect(-rw * 1.1, -rh * 1.4, rw * 2.2, rh * 3);
    if (img && window.WishoraPhotoStudio3D) {
      try { window.WishoraPhotoStudio3D.overlay(ctx, img, -rw, -rh, rw * 2, rh * 2, { cutout: isCutout }); } catch (_) {}
    }
    ctx.restore();

    // photoreal brushed metallic gold bevel: outer dark rim, gold body, inner shadow lip
    ctx.save();
    ctx.lineWidth = R * 0.012;
    ctx.strokeStyle = "rgba(30,16,2,0.85)";
    ctx.save(); ctx.scale(1.075, 1.075); path(); ctx.stroke(); ctx.restore();
    var ring = ctx.createLinearGradient(-R, -R, R, R);
    ring.addColorStop(0, "#fff4c4"); ring.addColorStop(0.18, "#d9a63c"); ring.addColorStop(0.36, "#fff0b0");
    ring.addColorStop(0.52, "#a86f14"); ring.addColorStop(0.7, "#f2cb63"); ring.addColorStop(0.86, "#8a5a0c"); ring.addColorStop(1, "#e8bd55");
    ctx.lineWidth = R * 0.085;
    ctx.strokeStyle = ring;
    path(); ctx.stroke();
    // brushed highlights: thin bright inner & outer lips
    ctx.lineWidth = R * 0.010;
    ctx.strokeStyle = "rgba(255,250,225,0.85)";
    ctx.save(); ctx.scale(1.046, 1.046); path(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = "rgba(60,32,4,0.7)";
    ctx.save(); ctx.scale(0.956, 0.956); path(); ctx.stroke(); ctx.restore();
    // animated specular sheen sweeping around the rim
    var sweepA = TAU * t / LOOP - Math.PI * 0.75;
    ctx.save();
    path();
    ctx.lineWidth = R * 0.085;
    ctx.globalCompositeOperation = "lighter";
    for (var k = 0; k < 2; k++) {
      var ca = sweepA + k * Math.PI;
      ctx.beginPath();
      if (shape === "circle" || !shape) ctx.arc(0, 0, R, ca - 0.42, ca + 0.42);
      else { ctx.arc(0, 0, R, ca - 0.42, ca + 0.42); }
      var hx = Math.cos(ca) * R, hy = Math.sin(ca) * R;
      var hg = ctx.createRadialGradient(hx, hy, 0, hx, hy, R * 0.55);
      hg.addColorStop(0, "rgba(255,255,240," + (k ? 0.45 : 0.8) + ")");
      hg.addColorStop(1, "rgba(255,240,200,0)");
      ctx.strokeStyle = hg;
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();

    // rotating rim sparkles
    var nSp = 14;
    for (var i = 0; i < nSp; i++) {
      var a = i * TAU / nSp + TAU * t / LOOP * 0.5;
      var rx = Math.cos(a) * rw * 1.07, ry = Math.sin(a) * rh * 1.07;
      if (shape === "arch") ry -= rh * 0.0;
      var tw = Math.pow(Math.abs(Math.sin(TAU * (1 + i % 2) * t / LOOP + i * 0.9)), 2);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "rgba(255,244,200," + (0.25 + 0.75 * tw).toFixed(3) + ")";
      drawStar(ctx, rx, ry, R * (0.035 + 0.05 * tw), 4, a); ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  /* ---------- Metallic kinetic typography with light sweep ---------- */
  function fitFont(ctx, text, weight, family, size, maxW) {
    var sz = size;
    for (var i = 0; i < 30; i++) {
      ctx.font = weight + " " + Math.round(sz) + "px " + family;
      if (ctx.measureText(text).width <= maxW || sz < 8) break;
      sz *= 0.94;
    }
    return sz;
  }

  function drawGoldText(ctx, text, cx, cy, size, weight, family, t, opts) {
    opts = opts || {};
    if (!text) return;
    ctx.save();
    ctx.font = weight + " " + Math.round(size) + "px " + family;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    var tw = ctx.measureText(text).width;
    var depth = Math.max(2, size * 0.07);

    // neon halo
    if (opts.neon) {
      ctx.save();
      var np = 0.6 + 0.4 * Math.sin(TAU * 2 * t / LOOP);
      ctx.shadowColor = opts.neon; ctx.shadowBlur = size * (0.35 + 0.25 * np);
      ctx.fillStyle = opts.neon;
      ctx.globalAlpha = 0.55;
      ctx.fillText(text, cx, cy);
      ctx.fillText(text, cx, cy);
      ctx.restore();
    }

    // extrusion
    for (var d = Math.round(depth); d >= 1; d--) {
      ctx.fillStyle = d > depth * 0.5 ? "#5a3806" : "#8a5a10";
      ctx.fillText(text, cx + d * 0.35, cy + d);
    }
    // dark outline
    ctx.lineJoin = "round";
    ctx.lineWidth = size * 0.06;
    ctx.strokeStyle = opts.outline || "rgba(40,18,2,0.85)";
    ctx.strokeText(text, cx, cy);

    // gold fill
    var g = ctx.createLinearGradient(0, cy - size * 0.55, 0, cy + size * 0.55);
    if (opts.frost) {
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.28, "#fff4cc"); g.addColorStop(0.5, "#f3c95a");
      g.addColorStop(0.62, "#fff8e0"); g.addColorStop(1, "#c98a1c");
    } else {
      g.addColorStop(0, "#fffbe6"); g.addColorStop(0.3, "#ffe08a"); g.addColorStop(0.5, "#d99a24");
      g.addColorStop(0.56, "#fff2b8"); g.addColorStop(1, "#a86e10");
    }
    ctx.fillStyle = g;
    ctx.fillText(text, cx, cy);

    // light sweep shimmer clipped to glyphs
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var sweepP = frac(t / LOOP);
    var sx = cx - tw * 0.7 + sweepP * tw * 1.4;
    var sg = ctx.createLinearGradient(sx - size * 0.5, 0, sx + size * 0.5, 0);
    sg.addColorStop(0, "rgba(255,255,255,0)");
    sg.addColorStop(0.5, "rgba(255,255,255,0.85)");
    sg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sg;
    // draw text with sweep gradient; use source-atop by clipping to text
    ctx.globalCompositeOperation = "source-over";
    // clip to glyphs via destination trick: draw sweep then keep only where text is
    ctx.save();
    // Use lighter with a mask: draw sweep on top with 'source-atop' inside a fresh layer is complex; approximate with clipping path unavailable for text.
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = sg;
    ctx.fillText(text, cx, cy);
    ctx.restore();
    ctx.restore();

    // snow frost caps on top edge (christmas)
    if (opts.frost) {
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.0)";
      ctx.restore();
    }
    ctx.restore();
  }

  function drawCaption(ctx, W, H, text, y) {
    ctx.save();
    ctx.font = "600 " + Math.round(W * 0.038) + "px \"Playfair Display\", Georgia, serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.9)"; ctx.shadowBlur = 10;
    ctx.fillStyle = "#ffe9b0";
    ctx.fillText(text, W * 0.5, y);
    ctx.restore();
  }


  /* ---------- Occasion-specific Studio 3D live animations (all seamless over LOOP=3.0s) ---------- */
  function drawSteamWisps(ctx, W, H, t, ox, oy) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var ph = t / LOOP;
    for (var i = 0; i < 8; i++) {
      var p = frac(ph + i / 8);
      var fade = Math.sin(p * Math.PI);
      var x = W * (ox + (rnd(i, 401) - 0.5) * 0.14) + Math.sin(p * TAU + i * 1.4) * W * 0.032;
      var y = H * (oy - p * 0.19);
      var r = W * (0.045 + p * 0.075);
      var g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(255,248,232," + (0.16 * fade).toFixed(3) + ")");
      g.addColorStop(0.55, "rgba(255,232,190," + (0.07 * fade).toFixed(3) + ")");
      g.addColorStop(1, "rgba(255,220,160,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function drawFloatingPetals(ctx, W, H, t, count, palette, frontOnly) {
    ctx.save();
    var ph = t / LOOP;
    for (var i = 0; i < count; i++) {
      var depth = rnd(i, 501);
      if (frontOnly && depth < 0.6) continue;
      if (!frontOnly && depth >= 0.6) continue;
      var spd = depth > 0.6 ? 1 : 1;
      var p = frac(rnd(i, 502) + ph * spd);
      var baseX = rnd(i, 503) * W;
      // gently prefer outer edges so center medallion stays clear
      if (baseX > W * 0.28 && baseX < W * 0.72 && rnd(i, 509) < 0.55) {
        baseX = baseX < W * 0.5 ? baseX * 0.45 : W - (W - baseX) * 0.45;
      }
      var x = baseX + Math.sin(TAU * p + rnd(i, 504) * TAU) * W * (0.03 + depth * 0.03);
      var y = -H * 0.05 + p * H * 1.12;
      var rx = W * (0.008 + depth * 0.011);
      var ry = rx * (0.45 + 0.35 * Math.abs(Math.sin(TAU * p * 2 + i)));
      var rot = TAU * p * (rnd(i, 505) > 0.5 ? 1 : -1) + rnd(i, 506) * TAU;
      var col = palette[i % palette.length];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = 0.55 + depth * 0.35;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,240,0.28)";
      ctx.beginPath();
      ctx.ellipse(-rx * 0.22, -ry * 0.2, rx * 0.42, ry * 0.35, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawFlameHalos(ctx, W, H, t, pts, rgb) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var ph = TAU * t / LOOP;
    for (var i = 0; i < pts.length; i++) {
      var pt = pts[i];
      var flk = 0.72 + 0.28 * Math.sin(ph * 3 + i * 1.9) * Math.cos(ph * 2 + i * 0.7);
      var x = W * pt[0], y = H * pt[1], r = W * (pt[2] || 0.09) * (0.92 + 0.14 * flk);
      var g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(255,252,225," + (0.48 * flk).toFixed(3) + ")");
      g.addColorStop(0.32, "rgba(" + (rgb || "255,180,65") + "," + (0.28 * flk).toFixed(3) + ")");
      g.addColorStop(1, "rgba(" + (rgb || "255,150,40") + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function drawRisingEmbers(ctx, W, H, t, count, rgb) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var ph = t / LOOP;
    for (var i = 0; i < count; i++) {
      var p = frac(rnd(i, 601) + ph);
      var fade = Math.sin(p * Math.PI);
      var x = rnd(i, 602) * W + Math.sin(p * TAU * 2 + i) * W * 0.025;
      var y = H * (0.96 - p * 0.78);
      var r = W * (0.003 + rnd(i, 603) * 0.006);
      var g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
      g.addColorStop(0, "rgba(255,250,210," + (0.85 * fade).toFixed(3) + ")");
      g.addColorStop(0.45, "rgba(" + (rgb || "255,175,55") + "," + (0.45 * fade).toFixed(3) + ")");
      g.addColorStop(1, "rgba(255,140,20,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function drawSkyLanterns(ctx, W, H, t, count) {
    ctx.save();
    var ph = t / LOOP;
    for (var i = 0; i < count; i++) {
      var p = frac(rnd(i, 701) + ph);
      var fade = Math.sin(p * Math.PI);
      var side = i % 2 === 0 ? 0.06 + rnd(i, 702) * 0.2 : 0.74 + rnd(i, 702) * 0.2;
      var x = W * side + Math.sin(p * TAU + i * 1.7) * W * 0.02;
      var y = H * (0.72 - p * 0.68);
      var sc = 0.65 + rnd(i, 703) * 0.55;
      var lw = W * 0.024 * sc, lh = lw * 1.35;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      var g = ctx.createRadialGradient(x, y, 0, x, y, lw * 2.8);
      g.addColorStop(0, "rgba(255,220,130," + (0.45 * fade).toFixed(3) + ")");
      g.addColorStop(1, "rgba(255,150,40,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, lw * 2.8, 0, TAU); ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.78 * fade;
      var lg = ctx.createLinearGradient(x, y - lh * 0.5, x, y + lh * 0.5);
      lg.addColorStop(0, "#ff9d3b"); lg.addColorStop(0.55, "#ffd275"); lg.addColorStop(1, "#fff6cc");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x - lw * 0.5, y - lh * 0.5, lw, lh, lw * 0.28) : ctx.rect(x - lw * 0.5, y - lh * 0.5, lw, lh);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawMetallicConfetti(ctx, W, H, t, count) {
    ctx.save();
    var ph = t / LOOP;
    var cols = ["#fff0a8", "#e5b242", "#ffd970", "#f8e4b0", "#c98b20"];
    for (var i = 0; i < count; i++) {
      var p = frac(rnd(i, 801) + ph);
      var bx = rnd(i, 802) * W;
      if (bx > W * 0.27 && bx < W * 0.73 && rnd(i, 809) < 0.5) {
        bx = bx < W * 0.5 ? bx * 0.42 : W - (W - bx) * 0.42;
      }
      var x = bx + Math.sin(p * TAU * 2 + i) * W * 0.03;
      var y = -H * 0.04 + p * H * 1.1;
      var cw = W * (0.008 + rnd(i, 803) * 0.009);
      var ch = cw * (0.4 + 0.5 * Math.abs(Math.cos(p * TAU * 3 + i)));
      var rot = p * TAU * 2 + rnd(i, 804) * TAU;
      var glint = 0.65 + 0.35 * Math.abs(Math.sin(p * TAU * 4 + i));
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = 0.72 * glint;
      ctx.fillStyle = cols[i % cols.length];
      ctx.fillRect(-cw * 0.5, -ch * 0.5, cw, ch);
      ctx.restore();
    }
    ctx.restore();
  }

  var STUDIO_CONFIGS = {
    "pongal-harvest": {
      occ: "pongal",
      cy: 0.305, R: 0.182, topY: 0.068, bottomY: 0.855,
      enTop: "Happy", enMain: "PONGAL",
      caption: "Joy · Prosperity · Abundant Harvest",
      neon: "#ffb838", theme: "xmas",
      i18n: {
        ta: ["இனிய பொங்கல்", "நல்வாழ்த்துக்கள்"],
        hi: ["शुभ पोंगल", "हार्दिक शुभकामनाएं"],
        te: ["సంక్రాంతి", "శుభాకాంక్షలు"],
        ml: ["പൊങ്കൽ", "ആശംസകൾ"],
        kn: ["ಪೊಂಗಲ್", "ಶುಭಾಶಯಗಳು"]
      }
    },
    "pongal-lamp": {
      occ: "pongal",
      cy: 0.405, R: 0.202, topY: 0.085, bottomY: 0.855,
      enTop: "Happy", enMain: "PONGAL",
      caption: "May your home shine with warmth & harvest",
      neon: "#ffb838", theme: "xmas",
      i18n: {
        ta: ["இனிய பொங்கல்", "நல்வாழ்த்துக்கள்"],
        hi: ["शुभ पोंगल", "हार्दिक शुभकामनाएं"],
        te: ["సంక్రాంతి", "శుభాకాంక్షలు"],
        ml: ["പൊങ്കൽ", "ആശംസകൾ"],
        kn: ["ಪೊಂಗಲ್", "ಶುಭಾಶಯಗಳು"]
      }
    },
    "wedding-mandapam": {
      occ: "wedding",
      cy: 0.415, R: 0.208, topY: 0.088, bottomY: 0.84,
      enTop: "Wedding", enMain: "INVITATION",
      caption: "Together with their families",
      neon: "#ffd070", theme: "xmas",
      i18n: {
        ta: ["திருமண", "அழைப்பிதழ்"],
        hi: ["शुभ विवाह", "निमंत्रण"],
        te: ["శుభ వివాహ", "ఆహ్వానం"],
        ml: ["വിവാഹ", "ക്ഷണക്കത്ത്"],
        kn: ["ಶುಭ ವಿವಾಹ", "ಆಮಂತ್ರಣ"]
      }
    },
    "wedding-palace": {
      occ: "wedding",
      cy: 0.465, R: 0.208, topY: 0.085, bottomY: 0.84,
      enTop: "Wedding", enMain: "RECEPTION",
      caption: "A royal celebration of love",
      neon: "#ffd278", theme: "ny",
      i18n: {
        ta: ["திருமண வரவேற்பு", "அழைப்பிதழ்"],
        hi: ["विवाह स्वागत", "समारोह"],
        te: ["వివాహ విందు", "ఆహ్వానం"],
        ml: ["വിവാഹ സൽക്കാരം", "ക്ഷണക്കത്ത്"],
        kn: ["ವಿವಾಹ ಆರತಕ್ಷತೆ", "ಆಮಂತ್ರಣ"]
      }
    },
    "diwali-diya": {
      occ: "diwali",
      cy: 0.365, R: 0.202, topY: 0.082, bottomY: 0.855,
      enTop: "Happy", enMain: "DIWALI",
      caption: "May the festival of lights brighten your life",
      neon: "#ffb838", theme: "ny",
      i18n: {
        ta: ["இனிய தீபாவளி", "நல்வாழ்த்துக்கள்"],
        hi: ["शुभ दीपावली", "हार्दिक शुभकामनाएं"],
        te: ["దీపావళి", "శుభాకాంక్షలు"],
        ml: ["ദീപാവലി", "ആശംസകൾ"],
        kn: ["ದೀಪಾವಳಿ", "ಶುಭಾಶಯಗಳು"]
      }
    },
    "diwali-fireworks": {
      occ: "diwali",
      cy: 0.405, R: 0.205, topY: 0.082, bottomY: 0.855,
      enTop: "Happy", enMain: "DIWALI",
      caption: "Sparkle · Joy · Prosperity",
      neon: "#ff90d8", theme: "ny",
      i18n: {
        ta: ["இனிய தீபாவளி", "நல்வாழ்த்துக்கள்"],
        hi: ["शुभ दीपावली", "हार्दिक शुभकामनाएं"],
        te: ["దీపావళి", "శుభాకాంక్షలు"],
        ml: ["ദീപാവലി", "ആശംസകൾ"],
        kn: ["ದೀಪಾವಳಿ", "ಶುಭಾಶಯಗಳು"]
      }
    },
    "bday-gold": {
      occ: "birthday",
      cy: 0.42, R: 0.212, topY: 0.088, bottomY: 0.85,
      enTop: "Happy", enMain: "BIRTHDAY",
      caption: "Wishing you a golden year ahead",
      neon: "#ffc845", theme: "ny",
      i18n: {
        ta: ["இனிய பிறந்தநாள்", "நல்வாழ்த்துக்கள்"],
        hi: ["जन्मदिन की", "हार्दिक शुभकामनाएं"],
        te: ["పుట్టినరోజు", "శుభాకాంక్షలు"],
        ml: ["പിറന്നാൾ", "ആശംസകൾ"],
        kn: ["ಹುಟ್ಟುಹಬ್ಬದ", "ಶುಭಾಶಯಗಳು"]
      }
    },
    "anniv-roses": {
      occ: "anniversary",
      cy: 0.42, R: 0.208, topY: 0.088, bottomY: 0.85,
      enTop: "Happy", enMain: "ANNIVERSARY",
      caption: "Celebrating timeless love & togetherness",
      neon: "#ff9eb5", theme: "xmas",
      i18n: {
        ta: ["இனிய திருமண நாள்", "நல்வாழ்த்துக்கள்"],
        hi: ["शादी की सालगिरह", "मुबारक हो"],
        te: ["పెళ్లిరోజు", "శుభాకాంక్షలు"],
        ml: ["വിവാഹ വാർഷിക", "ആശംസകൾ"],
        kn: ["ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವ", "ಶುಭಾಶಯಗಳು"]
      }
    },
    "housewarming-lamp": {
      occ: "housewarming",
      cy: 0.41, R: 0.208, topY: 0.085, bottomY: 0.855,
      enTop: "Housewarming", enMain: "INVITATION",
      caption: "Gruhapravesham · Bless our new home",
      neon: "#ffd26a", theme: "ny",
      i18n: {
        ta: ["கிரஹப்பிரவேசம்", "அழைப்பிதழ்"],
        hi: ["गृह प्रवेश", "निमंत्रण"],
        te: ["గృహప్రవేశం", "ఆహ్వానం"],
        ml: ["ഗൃഹപ്രവേശം", "ക്ഷണക്കത്ത്"],
        kn: ["ಗೃಹಪ್ರವೇಶ", "ಆಹ್ವಾನ"]
      }
    },
    "babyshower-valaikappu": {
      occ: "babyshower",
      cy: 0.41, R: 0.208, topY: 0.085, bottomY: 0.855,
      enTop: "Valaikappu", enMain: "BABY SHOWER",
      caption: "Blessing the mother-to-be with love & joy",
      neon: "#ffb6d5", theme: "xmas",
      i18n: {
        ta: ["வளைகாப்பு விழா", "அழைப்பிதழ்"],
        hi: ["गोद भराई", "निमंत्रण"],
        te: ["శ్రీమంతం", "ఆహ్వానం"],
        ml: ["വളക്കാപ്പ്", "ക്ഷണക്കത്ത്"],
        kn: ["ಸೀಮಂತ", "ಆಹ್ವಾನ"]
      }
    },
    "earpiercing-festive": {
      occ: "earpiercing",
      cy: 0.41, R: 0.208, topY: 0.085, bottomY: 0.855,
      enTop: "Ear Piercing", enMain: "CEREMONY",
      caption: "Come bless our little star with joy",
      neon: "#ffcf54", theme: "ny",
      i18n: {
        ta: ["காதணி விழா", "அழைப்பிதழ்"],
        hi: ["कर्णवेध संस्कार", "निमंत्रण"],
        te: ["చెవులు కుట్టించే వేడుక", "ఆహ్వానం"],
        ml: ["കാതുകുത്ത് കല്യാണം", "ക്ഷണക്കത്ത്"],
        kn: ["ಕಿವಿ ಚುಚ್ಚುವ ಸಮಾರಂಭ", "ಆಹ್ವಾನ"]
      }
    },
    "engagement-rings": {
      occ: "engagement",
      cy: 0.41, R: 0.208, topY: 0.085, bottomY: 0.855,
      enTop: "Royal", enMain: "ENGAGEMENT",
      caption: "Ring Ceremony · Two hearts, one promise",
      neon: "#ffd980", theme: "ny",
      i18n: {
        ta: ["நிச்சயதார்த்த", "அழைப்பிதழ்"],
        hi: ["सगाई समारोह", "निमंत्रण"],
        te: ["నిశ్చితార్థం", "ఆహ్వానం"],
        ml: ["വിവാഹനിശ്ചയം", "ക്ഷണക്കത്ത്"],
        kn: ["ನಿಶ್ಚಿತಾರ್ಥ", "ಆಹ್ವಾನ"]
      }
    },
    "naming-cradle": {
      occ: "naming",
      cy: 0.40, R: 0.208, topY: 0.082, bottomY: 0.855,
      enTop: "Naming", enMain: "CEREMONY",
      caption: "Cradle Ceremony · Welcoming our little star",
      neon: "#ffe28a", theme: "ny",
      i18n: {
        ta: ["பெயர் சூட்டு விழா", "அழைப்பிதழ்"],
        hi: ["नामकरण संस्कार", "निमंत्रण"],
        te: ["నామకరణం", "ఆహ్వానం"],
        ml: ["പേരിടൽ ചടങ്ങ്", "ക്ഷണക്കത്ത്"],
        kn: ["ನಾಮಕರಣ", "ಆಹ್ವಾನ"]
      }
    }
  };

  function drawStudio3D(ctx, W, H, t, photoImg, wide, style, cfg, info) {
    var name = (info.name || "").trim();
    var msg = (info.message || "").trim();
    var when = (info.when || "").trim();
    var place = (info.place || "").trim();
    var lang = info.lang || "en";
    var photoAdj = info.photo || null;
    var titleFont = '"Playfair Display", Georgia, serif';
    var scriptFont = '"Great Vibes", "Playfair Display", cursive';
    var indicFont = '"Noto Serif Tamil", "Noto Sans Tamil", Georgia, serif';
    var maxW = wide ? W * 0.46 : W * 0.88;

    // 1) Cinema backdrop with seamless Ken Burns breathing
    drawBackdrop(ctx, W, H, t, style, wide);

    // 2) Occasion-specific back atmosphere FX
    if (style === "pongal-harvest") {
      drawLightRays(ctx, W, H, t, "255,214,120");
      drawSteamWisps(ctx, W, H, t, 0.50, 0.47);
      drawFloatingPetals(ctx, W, H, t, 22, ["#ff8a18", "#ffb824", "#ffd552", "#fff5dc"], false);
      drawGlitterDust(ctx, W, H, t, 34, false, "255,228,150");
    } else if (style === "pongal-lamp") {
      drawFlameHalos(ctx, W, H, t, [[0.035, 0.415, 0.11], [0.835, 0.435, 0.11], [0.50, 0.25, 0.08]], "255,180,60");
      drawFloatingPetals(ctx, W, H, t, 22, ["#fff9ea", "#ff9520", "#ffc436"], false);
      drawGlitterDust(ctx, W, H, t, 30, false, "255,224,140");
    } else if (style === "wedding-mandapam") {
      drawFlameHalos(ctx, W, H, t, [[0.075, 0.64, 0.10], [0.925, 0.64, 0.10]], "255,185,75");
      drawFloatingPetals(ctx, W, H, t, 26, ["#fff7f0", "#e63956", "#ff9eb5", "#ffd480"], false);
      drawGlitterDust(ctx, W, H, t, 34, false, "255,226,155");
    } else if (style === "wedding-palace") {
      drawLightTwinkles(ctx, W, H, t, [[0.50, 0.12, 1.0], [0.40, 0.10, 0.7], [0.60, 0.10, 0.7], [0.50, 0.24, 0.8], [0.16, 0.56, 0.6], [0.84, 0.56, 0.6]], "255,232,175");
      drawFloatingPetals(ctx, W, H, t, 24, ["#ffd9e2", "#d93b58", "#fff5ea"], false);
      drawGlitterDust(ctx, W, H, t, 40, true, "255,228,160");
    } else if (style === "diwali-diya") {
      drawFlameHalos(ctx, W, H, t, [
        [0.09, 0.87, 0.10], [0.42, 0.83, 0.09], [0.68, 0.82, 0.09], [0.92, 0.88, 0.10],
        [0.16, 0.79, 0.08], [0.84, 0.79, 0.08], [0.09, 0.17, 0.11], [0.91, 0.17, 0.11]
      ], "255,170,45");
      drawRisingEmbers(ctx, W, H, t, 28, "255,180,55");
      drawGlitterDust(ctx, W, H, t, 32, false, "255,222,135");
    } else if (style === "diwali-fireworks") {
      drawFireworks(ctx, W, H, t, 4, { top: 0.06, bottom: 0.28 });
      drawSkyLanterns(ctx, W, H, t, 8);
      drawGlitterDust(ctx, W, H, t, 36, false, "255,214,135");
    } else if (style === "bday-gold") {
      drawLightTwinkles(ctx, W, H, t, [[0.32, 0.12, 0.9], [0.50, 0.08, 1.0], [0.68, 0.14, 0.9], [0.42, 0.22, 0.7], [0.58, 0.24, 0.7], [0.50, 0.88, 0.8]], "255,218,125");
      drawMetallicConfetti(ctx, W, H, t, 32);
      drawGlitterDust(ctx, W, H, t, 44, true, "255,220,130");
    } else if (style === "anniv-roses") {
      drawFlameHalos(ctx, W, H, t, [[0.14, 0.72, 0.10], [0.82, 0.71, 0.10], [0.09, 0.79, 0.08], [0.90, 0.78, 0.08]], "255,185,95");
      drawFloatingPetals(ctx, W, H, t, 26, ["#d62849", "#ff8fab", "#ffb3c6", "#9e1934"], false);
      drawGlitterDust(ctx, W, H, t, 34, false, "255,216,155");
    } else if (style === "housewarming-lamp") {
      drawFlameHalos(ctx, W, H, t, [[0.21, 0.65, 0.11], [0.82, 0.65, 0.11]], "255,190,85");
      drawSteamWisps(ctx, W, H, t, 0.65, 0.58);
      drawFloatingPetals(ctx, W, H, t, 22, ["#ff8c1a", "#ffb703", "#fff5db", "#e85d04"], false);
      drawGlitterDust(ctx, W, H, t, 34, true, "255,222,135");
    } else if (style === "babyshower-valaikappu") {
      drawLightTwinkles(ctx, W, H, t, [[0.28, 0.18, 0.85], [0.50, 0.14, 0.95], [0.72, 0.20, 0.85], [0.38, 0.76, 0.75], [0.64, 0.74, 0.75]], "255,220,175");
      drawFloatingPetals(ctx, W, H, t, 28, ["#fffdf7", "#ff9ebb", "#ffd6e0", "#f4acb7"], false);
      drawGlitterDust(ctx, W, H, t, 36, false, "255,224,170");
    } else if (style === "earpiercing-festive") {
      drawFlameHalos(ctx, W, H, t, [[0.08, 0.82, 0.11], [0.92, 0.82, 0.11]], "255,195,80");
      drawLightTwinkles(ctx, W, H, t, [[0.48, 0.12, 0.9], [0.54, 0.24, 0.8], [0.46, 0.34, 0.75], [0.12, 0.14, 0.7], [0.88, 0.14, 0.7]], "255,225,130");
      drawFloatingPetals(ctx, W, H, t, 24, ["#ff9500", "#ffd166", "#fff8e8", "#e63946"], false);
      drawGlitterDust(ctx, W, H, t, 38, true, "255,220,120");
    } else if (style === "engagement-rings") {
      drawLightTwinkles(ctx, W, H, t, [[0.50, 0.14, 1.0], [0.44, 0.22, 0.85], [0.56, 0.23, 0.85], [0.48, 0.63, 0.9], [0.54, 0.63, 0.9]], "255,232,165");
      drawFloatingPetals(ctx, W, H, t, 26, ["#c9184a", "#fff0f3", "#ffccd5", "#800f2f"], false);
      drawGlitterDust(ctx, W, H, t, 38, false, "255,228,160");
    } else if (style === "naming-cradle") {
      drawLightTwinkles(ctx, W, H, t, [[0.52, 0.16, 1.0], [0.30, 0.11, 0.75], [0.70, 0.12, 0.75], [0.22, 0.26, 0.7], [0.78, 0.28, 0.7], [0.40, 0.24, 0.65], [0.64, 0.23, 0.65]], "255,236,165");
      drawFloatingPetals(ctx, W, H, t, 18, ["#fff8eb", "#ffd8b1", "#ffedd8", "#f6c98e"], false);
      drawGlitterDust(ctx, W, H, t, 42, true, "255,232,155");
    }

    // 3) Cinema readability grading behind top headline & bottom signature
    if (!wide) {
      drawCinemaGrade(ctx, W, H, style, [
        { x: W * 0.5, y: H * 0.10, r: H * 0.13, a: 0.44 },
        { x: W * 0.5, y: H * 0.87, r: H * 0.12, a: 0.52 }
      ]);
    } else {
      drawCinemaGrade(ctx, W, H, style, []);
    }

    // 4) Brushed 24K metallic gold circular medallion + localized designer typography
    var loc = (lang !== "en" && cfg.i18n && cfg.i18n[lang]) ? cfg.i18n[lang] : null;
    if (!wide) {
      if (photoImg) {
        drawMedallion(ctx, W * 0.5, H * cfg.cy, W * cfg.R, t, photoImg, cfg.theme || "ny", "circle", photoAdj);
      }

      var y1 = H * cfg.topY;
      if (loc) {
        var ls1 = fitFont(ctx, loc[0], "700", indicFont, W * 0.082, maxW);
        drawGoldText(ctx, loc[0], W * 0.5, y1 + ls1 * 0.35, ls1, "700", indicFont, t, { neon: cfg.neon });
        var ls2 = fitFont(ctx, loc[1], "800", indicFont, W * 0.072, maxW);
        drawGoldText(ctx, loc[1], W * 0.5, y1 + ls1 * 1.38, ls2, "800", indicFont, t + 0.55, {});
      } else {
        var sz1 = fitFont(ctx, cfg.enTop, "400", scriptFont, W * 0.155, maxW);
        drawGoldText(ctx, cfg.enTop, W * 0.5, y1 + sz1 * 0.12, sz1, "400", scriptFont, t, {});
        var sz2 = fitFont(ctx, cfg.enMain, "800", titleFont, W * 0.108, maxW);
        drawGoldText(ctx, cfg.enMain, W * 0.5, y1 + sz1 * 0.68 + sz2 * 0.25, sz2, "800", titleFont, t + 0.6, { neon: cfg.neon });
      }

      var by = H * cfg.bottomY;
      if (name) {
        var nf = isLatin(name) ? titleFont : indicFont;
        var sn = fitFont(ctx, name, "700", nf, W * 0.068, maxW);
        drawGoldText(ctx, name, W * 0.5, by, sn, "700", nf, t, {});
        by += sn * 1.22;
      }
      if (cfg.occ === "wedding" && (when || place)) {
        var detail = [when, place].filter(Boolean).join(" · ");
        drawCaption(ctx, W, H, detail, by);
        by += W * 0.055;
      }
      if (msg) {
        drawWrapped(ctx, msg, W * 0.5, name ? by : H * 0.875, W * 0.84, W * 0.038, "#fff5de");
      } else if (!name) {
        drawCaption(ctx, W, H, cfg.caption, H * 0.875);
      }
    } else {
      if (photoImg) {
        drawMedallion(ctx, W * 0.26, H * 0.5, H * 0.28, t, photoImg, cfg.theme || "ny", "circle", photoAdj);
      }
      var zx = W * 0.64;
      if (loc) {
        drawGoldText(ctx, loc[0], zx, H * 0.34, fitFont(ctx, loc[0], "700", indicFont, H * 0.11, W * 0.48), "700", indicFont, t, { neon: cfg.neon });
        drawGoldText(ctx, loc[1], zx, H * 0.52, fitFont(ctx, loc[1], "800", indicFont, H * 0.095, W * 0.48), "800", indicFont, t + 0.5, {});
      } else {
        drawGoldText(ctx, cfg.enTop, zx, H * 0.32, fitFont(ctx, cfg.enTop, "400", scriptFont, H * 0.20, W * 0.46), "400", scriptFont, t, {});
        drawGoldText(ctx, cfg.enMain, zx, H * 0.52, fitFont(ctx, cfg.enMain, "800", titleFont, H * 0.125, W * 0.48), "800", titleFont, t + 0.6, { neon: cfg.neon });
      }
      if (name) {
        var nf2 = isLatin(name) ? titleFont : indicFont;
        drawGoldText(ctx, name, zx, H * 0.72, fitFont(ctx, name, "700", nf2, H * 0.075, W * 0.46), "700", nf2, t, {});
      }
    }

    // 5) Subtle foreground petal depth pass for floral themes
    if (style === "pongal-harvest" || style === "pongal-lamp") {
      drawFloatingPetals(ctx, W, H, t, 14, ["#ff9018", "#ffc836", "#fff6e0"], true);
    } else if (style === "wedding-mandapam" || style === "wedding-palace" || style === "anniv-roses") {
      drawFloatingPetals(ctx, W, H, t, 14, ["#e63956", "#ff9eb5", "#fff5ee"], true);
    }
  }

  function draw(ctx, W, H, tSec, photoImg, wide, tpl, info) {
    info = info || {};
    var t = tSec || 0;
    var style = tpl.festiveStyle || "xmas-tree";
    if (STUDIO_CONFIGS[style]) {
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
      drawStudio3D(ctx, W, H, t, photoImg, wide, style, STUDIO_CONFIGS[style], info);
      ctx.restore();
      return;
    }
    var isXmas = style.indexOf("xmas") === 0;
    var santa = style === "xmas-santa";
    var champ = style === "ny-champagne";
    var name = (info.name || "").trim();
    var msg = (info.message || "").trim();
    var photoAdj = info.photo || null;
    var titleFont = '"Playfair Display", Georgia, serif';
    var scriptFont = '"Great Vibes", "Playfair Display", cursive';
    var maxW = wide ? W * 0.46 : W * 0.88;

    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();

    // 1) Photoreal cinema backdrop with seamless Ken Burns breathing
    drawBackdrop(ctx, W, H, t, style, wide);

    // 2) Atmosphere animations blended into the photograph
    if (isXmas) {
      drawBokehSnow(ctx, W, H, t, false);
      if (santa) {
        drawLightTwinkles(ctx, W, H, t, [[0.10, 0.50, 0.8], [0.9, 0.47, 0.8], [0.15, 0.60, 0.6], [0.86, 0.58, 0.6], [0.5, 0.30, 0.5]], "255,190,90");
      } else {
        drawLightTwinkles(ctx, W, H, t, [[0.50, 0.20, 1.1], [0.40, 0.36, 0.7], [0.60, 0.40, 0.7], [0.34, 0.56, 0.8], [0.66, 0.58, 0.8], [0.30, 0.76, 0.7], [0.70, 0.78, 0.7], [0.50, 0.88, 0.8], [0.44, 0.66, 0.6], [0.57, 0.30, 0.6]], "255,190,90");
      }
      drawGlitterDust(ctx, W, H, t, 26, false, "255,236,190");
    } else {
      drawLightRays(ctx, W, H, t, champ ? "255,210,120" : "255,220,160");
      if (!champ) drawFireworks(ctx, W, H, t, 4, { top: 0.05, bottom: 0.24 });
      else drawBubbles(ctx, W, H, t);
      drawGlitterDust(ctx, W, H, t, champ ? 60 : 40, champ, "255,214,120");
    }

    // 3) Cinema grading for contrast behind photo & text
    if (!wide) {
      drawCinemaGrade(ctx, W, H, style, [
        { x: W * 0.5, y: H * 0.11, r: H * 0.13, a: 0.42 },
        { x: W * 0.5, y: H * 0.86, r: H * 0.10, a: 0.45 }
      ]);
    } else {
      drawCinemaGrade(ctx, W, H, style, []);
    }

    // 4) Photo medallion + typography
    if (isXmas) {
      if (!wide) {
        var tree = style === "xmas-tree";
        var R = W * (tree ? 0.205 : 0.215);
        var cy = H * (tree ? 0.455 : 0.43);
        // soft shadow plate behind medallion
        if (photoImg) drawMedallion(ctx, W * 0.5, cy, R, t, photoImg, "xmas", santa ? "arch" : "circle", photoAdj);

        var y1 = H * (tree ? 0.075 : 0.10);
        var sz1 = fitFont(ctx, "Merry", "400", scriptFont, W * (tree ? 0.17 : 0.18), maxW);
        drawGoldText(ctx, "Merry", W * 0.5, y1, sz1, "400", scriptFont, t, { frost: true });
        var sz2 = fitFont(ctx, "CHRISTMAS", "800", titleFont, W * 0.115, maxW);
        drawGoldText(ctx, "CHRISTMAS", W * 0.5, y1 + sz1 * 0.62 + sz2 * 0.25, sz2, "800", titleFont, t + 0.6, { frost: true });

        var by = H * 0.86;
        if (name) {
          var sn = fitFont(ctx, name, "700", isLatin(name) ? titleFont : '"Noto Serif Tamil", serif', W * 0.07, maxW);
          drawGoldText(ctx, name, W * 0.5, by, sn, "700", isLatin(name) ? titleFont : '"Noto Serif Tamil", serif', t, {});
          by += sn * 1.25;
        }
        if (msg) drawWrapped(ctx, msg, W * 0.5, name ? by : H * 0.865, W * 0.84, W * 0.04, "#fff4dc");
        else if (!name) drawCaption(ctx, W, H, "Wishing you joy, peace & love", H * 0.87);
      } else {
        if (photoImg) drawMedallion(ctx, W * 0.76, H * 0.5, H * 0.27, t, photoImg, "xmas", santa ? "arch" : "circle", photoAdj);
        var lx = W * 0.30;
        var a1 = fitFont(ctx, "Merry", "400", scriptFont, H * 0.2, W * 0.36);
        drawGoldText(ctx, "Merry", lx, H * 0.36, a1, "400", scriptFont, t, { frost: true });
        var a2 = fitFont(ctx, "CHRISTMAS", "800", titleFont, H * 0.12, W * 0.38);
        drawGoldText(ctx, "CHRISTMAS", lx, H * 0.54, a2, "800", titleFont, t + 0.6, { frost: true });
        if (name) drawGoldText(ctx, name, lx, H * 0.68, fitFont(ctx, name, "700", titleFont, H * 0.07, W * 0.36), "700", titleFont, t, {});
      }
      drawBokehSnow(ctx, W, H, t, true);
    } else {
      if (!wide) {
        var z = fitFont(ctx, "2027", "900", titleFont, W * 0.25, W * 0.8);
        drawGoldText(ctx, "2027", W * 0.5, H * 0.125, z, "900", titleFont, t, { neon: champ ? "#ffb830" : "#c89bff" });
        var Rn = W * 0.215;
        if (photoImg) drawMedallion(ctx, W * 0.5, H * 0.43, Rn, t, photoImg, "ny", champ ? "circle" : "rect", photoAdj);
        var h1 = fitFont(ctx, "Happy", "400", scriptFont, W * 0.16, maxW);
        drawGoldText(ctx, "Happy", W * 0.5, H * 0.665, h1, "400", scriptFont, t + 0.4, {});
        var h2 = fitFont(ctx, "NEW YEAR", "800", titleFont, W * 0.115, maxW);
        drawGoldText(ctx, "NEW YEAR", W * 0.5, H * 0.755, h2, "800", titleFont, t + 0.9, { neon: champ ? "#ffb830" : "#c89bff" });
        var by2 = H * 0.865;
        if (name) {
          var snn = fitFont(ctx, name, "700", isLatin(name) ? titleFont : '"Noto Serif Tamil", serif', W * 0.065, maxW);
          drawGoldText(ctx, name, W * 0.5, by2, snn, "700", isLatin(name) ? titleFont : '"Noto Serif Tamil", serif', t, {});
          by2 += snn * 1.2;
        }
        if (msg) drawWrapped(ctx, msg, W * 0.5, by2, W * 0.84, W * 0.038, "#fff4dc");
        else if (!name) drawCaption(ctx, W, H, champ ? "Cheers to new beginnings" : "Health · Happiness · Success", H * 0.865);
      } else {
        if (photoImg) drawMedallion(ctx, W * 0.24, H * 0.5, H * 0.28, t, photoImg, "ny", champ ? "circle" : "rect", photoAdj);
        var zx = W * 0.64;
        drawGoldText(ctx, "2027", zx, H * 0.3, fitFont(ctx, "2027", "900", titleFont, H * 0.3, W * 0.5), "900", titleFont, t, { neon: champ ? "#ffb830" : "#c89bff" });
        drawGoldText(ctx, "Happy New Year", zx, H * 0.6, fitFont(ctx, "Happy New Year", "700", scriptFont, H * 0.16, W * 0.52), "700", scriptFont, t + 0.5, {});
        if (name) drawGoldText(ctx, name, zx, H * 0.76, fitFont(ctx, name, "700", titleFont, H * 0.07, W * 0.5), "700", titleFont, t, {});
      }
    }
    ctx.restore();
  }

  function drawWrapped(ctx, text, cx, cy, maxW, size, color) {
    ctx.save();
    var fam = isLatin(text) ? '"Playfair Display", Georgia, serif' : '"Noto Sans Tamil", "Noto Serif Tamil", sans-serif';
    ctx.font = "600 " + Math.round(size) + "px " + fam;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    var words = String(text).split(/\s+/), lines = [], cur = "";
    words.forEach(function (w) {
      var test = cur ? cur + " " + w : w;
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
    });
    if (cur) lines.push(cur);
    lines = lines.slice(0, 3);
    ctx.shadowColor = "rgba(0,0,0,0.85)"; ctx.shadowBlur = 8;
    ctx.fillStyle = color;
    lines.forEach(function (ln, i) { ctx.fillText(ln, cx, cy + i * size * 1.3); });
    ctx.restore();
  }

  window.WishoraFestiveSpecial = { draw: draw, LOOP: LOOP, ready: ready, preloadAll: preloadAll, backdrops: BACKDROPS };
})();
