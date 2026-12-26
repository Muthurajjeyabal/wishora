/* Wishora Studio 3D Photo Match engine – by JMR Apps
   Grades a customer's uploaded photo to match the active template's Studio 3D lighting,
   color grade, rim glow and depth. Applied automatically on upload; optional
   Auto / Soft / Original choice lives inside More Options. */
(function () {
  "use strict";

  var MODE_KEY = "wishora_photo_studio3d";
  var mode = "auto";
  try { var saved = localStorage.getItem(MODE_KEY); if (saved === "soft" || saved === "original" || saved === "auto") mode = saved; } catch (_) {}

  var time = 0, staticFrame = false, tiltAngle = null;
  var tpl = null;
  var listeners = [];
  var origDraw = CanvasRenderingContext2D.prototype.drawImage;
  var inHook = false;

  /* ---------------- Profiles ---------------- */
  // key: key-light direction [x,y] (unit, y down), rim/rim2: rgb, shadow/high: grade colors
  function P(o) { return o; }
  var PROFILES = {
    gold: P({ key: [0.7, -0.7], shadow: [92, 46, 18], high: [255, 214, 140], rim: [255, 206, 112], rim2: null, keyCol: [255, 222, 160], contrast: 1.0, sat: 1.05, warm: 0.05, bloom: 0.10, vig: [34, 16, 6], vigA: 0.42, flare: null }),
    diwali: P({ key: [0, 1], shadow: [34, 22, 78], high: [255, 196, 110], rim: [255, 184, 84], rim2: [255, 214, 130], keyCol: [255, 176, 80], contrast: 1.08, sat: 1.06, warm: 0.05, bloom: 0.10, vig: [10, 8, 34], vigA: 0.46, flare: null }),
    christmas: P({ key: [0.6, -0.7], shadow: [22, 44, 70], high: [255, 236, 196], rim: [255, 222, 150], rim2: [150, 214, 255], keyCol: [255, 244, 224], contrast: 1.12, sat: 1.02, warm: 0.0, bloom: 0.08, vig: [6, 16, 30], vigA: 0.42, flare: null, sparkle: true }),
    newyear: P({ key: [0.2, -1], shadow: [18, 14, 22], high: [255, 226, 170], rim: [246, 214, 140], rim2: null, keyCol: [255, 240, 210], contrast: 1.16, sat: 1.0, warm: 0.02, bloom: 0.08, vig: [4, 3, 8], vigA: 0.50, flare: [255, 214, 140] }),
    romance: P({ key: [0.5, -0.6], shadow: [110, 48, 52], high: [255, 206, 184], rim: [255, 186, 160], rim2: [255, 214, 150], keyCol: [255, 206, 176], contrast: 0.94, sat: 1.02, warm: 0.06, bloom: 0.16, vig: [70, 14, 26], vigA: 0.40, flare: null, soft: true }),
    fantasy: P({ key: [-0.6, -0.6], shadow: [48, 26, 96], high: [190, 230, 255], rim: [90, 230, 255], rim2: [255, 110, 230], keyCol: [210, 200, 255], contrast: 1.08, sat: 1.06, warm: -0.02, bloom: 0.10, vig: [14, 6, 36], vigA: 0.44, flare: null, sweep: true })
  };

  function profileFor(t) {
    var id = (t && t.id) || "";
    var s = id.toLowerCase();
    var occ = "";
    try { occ = ((t && t.forOcc) || []).join(" ").toLowerCase(); } catch (_) {}
    var all = s + " " + occ;
    if (t && (t.isFantasy3D || /^fantasy/.test(s)) && !/christmas|newyear/.test(s)) return { name: "fantasy", p: PROFILES.fantasy };
    if (/holographic|chrome-tilt/.test(s)) return { name: "fantasy", p: PROFILES.fantasy };
    if (/christmas|xmas|winter|santa/.test(all)) return { name: "christmas", p: PROFILES.christmas };
    if (/diwali|deepavali/.test(all)) return { name: "diwali", p: PROFILES.diwali };
    if (/anniv|rose-velvet|reception|romance/.test(all) && !/diamond-jubilee-anniv|diamond/.test(s)) return { name: "romance", p: PROFILES.romance };
    if (/newyear|new-year|birthday|bday|blackgold|jubilee|neon-party/.test(all)) return { name: "newyear", p: PROFILES.newyear };
    if (/wedding|pongal|temple|housewarming|valaikappu|babyshower|naming|cradle|earpiercing|ear-piercing|engagement|ring|royal|gold|palace|ivory|crimson|emerald|saffron|violet|mandapam/.test(all)) return { name: "gold", p: PROFILES.gold };
    // Smart fallback: sample template colors
    var g = hexRgb(t && t.gold1) || [255, 214, 140];
    var b = hexRgb(t && t.bg1) || [40, 20, 20];
    var fp = P({ key: [0.7, -0.7], shadow: [Math.round(b[0] * 0.8 + 20), Math.round(b[1] * 0.8 + 12), Math.round(b[2] * 0.8 + 12)], high: g, rim: g, rim2: null, keyCol: g, contrast: 1.04, sat: 1.03, warm: 0.03, bloom: 0.09, vig: [Math.round(b[0] * 0.4), Math.round(b[1] * 0.4), Math.round(b[2] * 0.4)], vigA: 0.42, flare: null });
    return { name: "sampled", p: fp };
  }
  function hexRgb(h) {
    if (!h || typeof h !== "string") return null;
    var m = h.match(/^#([0-9a-f]{6})$/i);
    if (!m) return null;
    var n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function strength() { return mode === "soft" ? 0.55 : mode === "original" ? 0 : 1; }

  /* ---------------- Customer photo detection ---------------- */
  function isCustomer(src) {
    if (!src || mode === "original") return false;
    if (src._wishoraCustomerPhoto) return true;
    try {
      var c = window.__wishoraCustomerPhotoImg;
      if (c && src === c && window.__wishoraCustomerPhotoActive) return true;
    } catch (_) {}
    return false;
  }

  /* ---------------- Analysis + grading ---------------- */
  var statsCache = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  var gradeCache = typeof WeakMap !== "undefined" ? new WeakMap() : null;

  function dims(img) {
    return { w: img.naturalWidth || img.width || 0, h: img.naturalHeight || img.height || 0 };
  }

  function analyze(img) {
    if (statsCache && statsCache.has(img)) return statsCache.get(img);
    var st = { mean: 0.5, std: 0.2, sat: 0.3, cutout: false };
    try {
      var c = document.createElement("canvas");
      c.width = 64; c.height = 64;
      var cx = c.getContext("2d", { willReadFrequently: true });
      inHook = true;
      origDraw.call(cx, img, 0, 0, 64, 64);
      inHook = false;
      var d = cx.getImageData(0, 0, 64, 64).data;
      var n = 0, sum = 0, sum2 = 0, satSum = 0, clear = 0;
      for (var i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 20) { clear++; continue; }
        var r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
        var l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        sum += l; sum2 += l * l; n++;
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        satSum += mx > 0 ? (mx - mn) / mx : 0;
      }
      if (n > 0) {
        st.mean = sum / n;
        st.std = Math.sqrt(Math.max(0, sum2 / n - st.mean * st.mean));
        st.sat = satSum / n;
      }
      st.cutout = clear / (d.length / 4) > 0.02;
    } catch (_) { inHook = false; }
    if (statsCache) statsCache.set(img, st);
    return st;
  }

  function softLight(a, b) {
    if (b <= 0.5) return a - (1 - 2 * b) * a * (1 - a);
    var dd = a <= 0.25 ? ((16 * a - 12) * a + 4) * a : Math.sqrt(a);
    return a + (2 * b - 1) * (dd - a);
  }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function graded(img) {
    var pr = profileFor(tpl);
    var k = strength();
    var key = pr.name + "|" + mode + "|" + (tpl && tpl.id || "");
    var m = gradeCache && gradeCache.get(img);
    if (m && m[key]) return m[key];
    var dm = dims(img);
    if (!dm.w || !dm.h) return img;
    var out = img;
    try {
      var maxSide = 1600;
      var sc = Math.min(1, maxSide / Math.max(dm.w, dm.h));
      var w = Math.max(1, Math.round(dm.w * sc)), h = Math.max(1, Math.round(dm.h * sc));
      var c = document.createElement("canvas");
      c.width = w; c.height = h;
      var cx = c.getContext("2d", { willReadFrequently: true });
      inHook = true;
      origDraw.call(cx, img, 0, 0, w, h);
      inHook = false;
      var id = cx.getImageData(0, 0, w, h);
      gradeData(id.data, analyze(img), pr.p, k);
      cx.putImageData(id, 0, 0);
      c._wishoraScaleX = w / dm.w; c._wishoraScaleY = h / dm.h;
      out = c;
    } catch (_) { inHook = false; out = img; }
    if (gradeCache) { if (!m) { m = {}; gradeCache.set(img, m); } m[key] = out; }
    return out;
  }

  function gradeData(d, st, p, k) {
    // Exposure: lift dark photos, tame very bright ones
    var expo = 1;
    if (st.mean < 0.46) expo = 1 + Math.min(0.42, (0.46 - st.mean) * 1.25) * k;
    else if (st.mean > 0.70) expo = 1 - Math.min(0.12, (st.mean - 0.70) * 0.6) * k;
    // Contrast: flat / washed-out photos get a stronger S-curve
    var flat = st.std < 0.19 ? (0.19 - st.std) / 0.19 : 0;
    var washed = st.mean > 0.62 && st.std < 0.22 ? 0.25 : 0;
    var cAmt = (0.16 + 0.34 * flat + washed) * p.contrast * k;
    var satBoost = 1 + ((p.sat - 1) + (st.sat < 0.22 ? 0.10 : 0)) * k;
    var sh = p.shadow, hi = p.high;
    var shAmt = 0.34 * k, hiAmt = 0.26 * k;
    var warm = p.warm * k;
    // Build LUT for tone curve (exposure + S curve) on luminance-independent channel values
    var lut = new Float32Array(256);
    for (var v = 0; v < 256; v++) {
      var x = clamp01((v / 255) * expo);
      // gentle filmic shoulder for lifted highlights
      if (expo > 1 && x > 0.8) x = 0.8 + (x - 0.8) * 0.82;
      var s = x * x * (3 - 2 * x);
      // S-curve blended, slight black-point for cinema depth
      var y = x + (s - x) * Math.min(0.85, cAmt);
      y = y * (1 - 0.025 * k) + 0.004 * k;
      lut[v] = clamp01(y);
    }
    for (var i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      var r = lut[d[i]], g = lut[d[i + 1]], b = lut[d[i + 2]];
      var l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      // saturation
      r = l + (r - l) * satBoost; g = l + (g - l) * satBoost; b = l + (b - l) * satBoost;
      // warmth (skin-safe, small)
      r += warm * 0.35 * (0.4 + 0.6 * l); b -= warm * 0.35 * (0.4 + 0.6 * l);
      r = clamp01(r); g = clamp01(g); b = clamp01(b);
      // shadow toning (soft-light) & highlight toning (soft-light)
      var sw = Math.pow(1 - l, 1.5) * shAmt;
      var hw = Math.pow(l, 1.6) * hiAmt;
      if (sw > 0.002) {
        r += (softLight(r, sh[0] / 255) - r) * sw;
        g += (softLight(g, sh[1] / 255) - g) * sw;
        b += (softLight(b, sh[2] / 255) - b) * sw;
      }
      if (hw > 0.002) {
        r += (softLight(r, hi[0] / 255) - r) * hw;
        g += (softLight(g, hi[1] / 255) - g) * hw;
        b += (softLight(b, hi[2] / 255) - b) * hw;
      }
      d[i] = Math.round(clamp01(r) * 255);
      d[i + 1] = Math.round(clamp01(g) * 255);
      d[i + 2] = Math.round(clamp01(b) * 255);
    }
  }

  /* ---------------- drawImage hook (pixel grade everywhere) ---------------- */
  CanvasRenderingContext2D.prototype.drawImage = function () {
    var src = arguments[0];
    if (inHook || !isCustomer(src)) return origDraw.apply(this, arguments);
    var g = graded(src);
    if (g === src) return origDraw.apply(this, arguments);
    var a = arguments;
    if (a.length >= 9) {
      var fx = g._wishoraScaleX || 1, fy = g._wishoraScaleY || 1;
      return origDraw.call(this, g, a[1] * fx, a[2] * fy, a[3] * fx, a[4] * fy, a[5], a[6], a[7], a[8]);
    }
    var args = Array.prototype.slice.call(a);
    args[0] = g;
    return origDraw.apply(this, args);
  };

  /* ---------------- Portrait lighting overlay ---------------- */
  function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.toFixed(3) + ")"; }

  // ctx: target (current clip respected). Box x,y,w,h in current user space.
  // o: { cutout: bool, shape: "circle"|"rect", srcImg, animate: bool }
  function overlay(ctx, srcImg, x, y, w, h, o) {
    var k = strength();
    if (!k || !isCustomer(srcImg) || !ctx || !(w > 2) || !(h > 2)) return;
    o = o || {};
    var pr = profileFor(tpl).p;
    var st = analyze(srcImg);
    var cut = !!o.cutout || st.cutout;
    var cx = x + w / 2, cy = y + h / 2;
    var R = Math.max(w, h) / 2;
    var comp = cut ? "source-atop" : "source-over";
    try {
      ctx.save();
      if (!cut) { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); }

      // 1. Key light from the template's light direction (soft, screen)
      var kd = pr.key, kl = Math.sqrt(kd[0] * kd[0] + kd[1] * kd[1]) || 1;
      var kx = kd[0] / kl, ky = kd[1] / kl;
      var kg = ctx.createLinearGradient(cx + kx * R, cy + ky * R, cx - kx * R * 0.9, cy - ky * R * 0.9);
      kg.addColorStop(0, rgba(pr.keyCol, 0.20 * k));
      kg.addColorStop(0.45, rgba(pr.keyCol, 0.06 * k));
      kg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = cut ? "source-atop" : "screen";
      ctx.fillStyle = kg;
      ctx.fillRect(x, y, w, h);

      // 2. Specular highlight bloom near the key side
      if (pr.bloom) {
        var bx = cx + kx * R * 0.55, by = cy + ky * R * 0.55;
        var bg = ctx.createRadialGradient(bx, by, 0, bx, by, R * 0.75);
        bg.addColorStop(0, rgba(pr.high, pr.bloom * 1.3 * k));
        bg.addColorStop(1, rgba(pr.high, 0));
        ctx.fillStyle = bg;
        ctx.fillRect(x, y, w, h);
      }

      // 3. Inner depth vignette (velvet shadow toward edges)
      if (!cut) {
        var vg = ctx.createRadialGradient(cx - kx * R * 0.08, cy - ky * R * 0.08, R * 0.52, cx, cy, R * 1.12);
        vg.addColorStop(0, rgba(pr.vig, 0));
        vg.addColorStop(0.72, rgba(pr.vig, pr.vigA * 0.28 * k));
        vg.addColorStop(1, rgba(pr.vig, pr.vigA * k));
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = vg;
        ctx.fillRect(x, y, w, h);
      } else {
        var vg2 = ctx.createLinearGradient(0, y + h * 0.62, 0, y + h);
        vg2.addColorStop(0, rgba(pr.vig, 0));
        vg2.addColorStop(1, rgba(pr.vig, 0.30 * k));
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = vg2;
        ctx.fillRect(x, y, w, h);
      }

      // 4. Directional rim-light halo along the portrait edge
      ctx.globalCompositeOperation = cut ? "source-atop" : "screen";
      rimBand(ctx, x, y, w, h, cx, cy, R, kx, ky, pr.rim, 0.62 * k, cut);
      if (pr.rim2) rimBand(ctx, x, y, w, h, cx, cy, R, -kx, -ky * 0.6 - 0.2, pr.rim2, 0.42 * k, cut);

      // 5. Corner bokeh flare kiss (New Year / black & gold)
      if (pr.flare && !cut) {
        var fx = x + w * 0.90, fy = y + h * 0.10;
        var fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, R * 0.42);
        fg.addColorStop(0, rgba(pr.flare, 0.30 * k));
        fg.addColorStop(0.4, rgba(pr.flare, 0.10 * k));
        fg.addColorStop(1, rgba(pr.flare, 0));
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = fg;
        ctx.fillRect(x, y, w, h);
      }

      // 6. Moving studio glass sheen
      if (o.animate !== false) {
        var ph;
        if (staticFrame) ph = 0.38;
        else if (tiltAngle !== null) ph = 0.5 + 0.5 * Math.sin(tiltAngle);
        else ph = ((time * 0.22) % 1.6) / 1.6;
        var sx = x - w * 0.35 + ph * w * 1.7;
        var sg = ctx.createLinearGradient(sx - w * 0.22, y, sx + w * 0.22, y + h);
        var sheenCol = pr.sweep ? [200, 240, 255] : [255, 248, 228];
        sg.addColorStop(0, rgba(sheenCol, 0));
        sg.addColorStop(0.42, rgba(sheenCol, 0.03 * k));
        sg.addColorStop(0.5, rgba(sheenCol, (pr.sweep ? 0.20 : 0.15) * k));
        sg.addColorStop(0.58, rgba(sheenCol, 0.03 * k));
        sg.addColorStop(1, rgba(sheenCol, 0));
        ctx.globalCompositeOperation = cut ? "source-atop" : "screen";
        ctx.fillStyle = sg;
        ctx.fillRect(x, y, w, h);
      }
      ctx.restore();
    } catch (_) { try { ctx.restore(); } catch (__) {} }
  }

  function rimBand(ctx, x, y, w, h, cx, cy, R, kx, ky, col, alpha, cut) {
    // glow concentrated on the edge facing the light: radial edge band x directional falloff
    var edge = ctx.createRadialGradient(cx, cy, R * (cut ? 0.62 : 0.70), cx, cy, R * 1.08);
    edge.addColorStop(0, rgba(col, 0));
    edge.addColorStop(0.7, rgba(col, alpha * 0.35));
    edge.addColorStop(1, rgba(col, alpha));
    var dir = ctx.createLinearGradient(cx + kx * R, cy + ky * R, cx - kx * R, cy - ky * R);
    dir.addColorStop(0, "rgba(255,255,255,1)");
    dir.addColorStop(0.55, "rgba(255,255,255,0.45)");
    dir.addColorStop(1, "rgba(255,255,255,0.10)");
    // draw edge band masked by direction into a temp canvas so the rim is directional
    var tw = Math.max(2, Math.min(512, Math.round(w))), th = Math.max(2, Math.min(512, Math.round(h)));
    var tc = document.createElement("canvas");
    tc.width = tw; tc.height = th;
    var tx = tc.getContext("2d");
    var s = tw / w;
    tx.save();
    tx.scale(s, th / h);
    tx.translate(-x, -y);
    tx.fillStyle = edge;
    tx.fillRect(x, y, w, h);
    tx.globalCompositeOperation = "destination-in";
    tx.fillStyle = dir;
    tx.fillRect(x, y, w, h);
    tx.restore();
    ctx.drawImage(tc, x, y, w, h);
  }

  // Moving sheen over a pre-built tilt portrait canvas when it is composited each frame.
  function sheenOn(ctx, portraitCanvas, x, y, w, h) {
    var src = portraitCanvas && portraitCanvas._wishoraStudioPortrait;
    var k = strength();
    if (!src || !k || mode === "original") return;
    var pr = profileFor(tpl).p;
    var cut = !!portraitCanvas._wishoraStudioCutout;
    try {
      var ph = tiltAngle !== null ? 0.5 + 0.5 * Math.sin(tiltAngle) : ((time * 0.22) % 1.6) / 1.6;
      var sx = x - w * 0.35 + ph * w * 1.7;
      var sg = ctx.createLinearGradient(sx - w * 0.22, y, sx + w * 0.22, y + h);
      var col = pr.sweep ? [200, 240, 255] : [255, 248, 228];
      sg.addColorStop(0, rgba(col, 0));
      sg.addColorStop(0.42, rgba(col, 0.03 * k));
      sg.addColorStop(0.5, rgba(col, 0.16 * k));
      sg.addColorStop(0.58, rgba(col, 0.03 * k));
      sg.addColorStop(1, rgba(col, 0));
      ctx.save();
      if (true) {
        // confine to the portrait canvas alpha (medallion / feathered edges)
        var tc = document.createElement("canvas");
        tc.width = Math.max(2, Math.round(w)); tc.height = Math.max(2, Math.round(h));
        var tx = tc.getContext("2d");
        tx.fillStyle = sg;
        tx.fillRect(0, 0, tc.width, tc.height);
        tx.globalCompositeOperation = "destination-in";
        tx.drawImage(portraitCanvas, 0, 0, tc.width, tc.height);
        ctx.globalCompositeOperation = "screen";
        ctx.drawImage(tc, x, y, w, h);
      } else {
        ctx.fillStyle = sg;
        ctx.fillRect(x, y, w, h);
      }
      ctx.restore();
    } catch (_) { try { ctx.restore(); } catch (__) {} }
  }

  /* ---------------- DOM tilt preview (non-canvas photo) ---------------- */
  function processDomImage(imgEl, tplObj) {
    if (!imgEl || mode === "original") return;
    var srcImg = imgEl;
    if (!srcImg.complete || !(srcImg.naturalWidth > 0)) {
      imgEl.addEventListener("load", function () { processDomImage(imgEl, tplObj); }, { once: true });
      return;
    }
    if (!window.__wishoraCustomerPhotoActive) return;
    if (tplObj) tpl = tplObj;
    try {
      srcImg._wishoraCustomerPhoto = true;
      var w = srcImg.naturalWidth, h = srcImg.naturalHeight;
      var sc = Math.min(1, 1200 / Math.max(w, h));
      var c = document.createElement("canvas");
      c.width = Math.round(w * sc); c.height = Math.round(h * sc);
      var cx = c.getContext("2d");
      cx.drawImage(srcImg, 0, 0, c.width, c.height); // graded by hook
      var prevStatic = staticFrame; staticFrame = true;
      overlay(cx, srcImg, 0, 0, c.width, c.height, { animate: true });
      staticFrame = prevStatic;
      var url = c.toDataURL("image/png");
      if (imgEl.getAttribute("data-studio3d-src") !== imgEl.src) imgEl.setAttribute("data-studio3d-orig", imgEl.src);
      imgEl.src = url;
      imgEl.setAttribute("data-studio3d-src", url);
    } catch (_) {}
  }

  /* ---------------- More Options toggle ---------------- */
  var T = {
    en: { title: "✨ Studio 3D Photo Match", auto: "Auto (Studio 3D)", soft: "Soft", original: "Original" },
    ta: { title: "✨ ஸ்டுடியோ 3D போட்டோ மேட்ச்", auto: "ஆட்டோ (ஸ்டுடியோ 3D)", soft: "மென்மை", original: "அசல்" },
    hi: { title: "✨ स्टूडियो 3D फोटो मैच", auto: "ऑटो (स्टूडियो 3D)", soft: "सॉफ्ट", original: "ओरिजिनल" },
    te: { title: "✨ స్టూడియో 3D ఫోటో మ్యాచ్", auto: "ఆటో (స్టూడియో 3D)", soft: "సాఫ్ట్", original: "ఒరిజినల్" },
    ml: { title: "✨ സ്റ്റുഡിയോ 3D ഫോട്ടോ മാച്ച്", auto: "ഓട്ടോ (സ്റ്റുഡിയോ 3D)", soft: "സോഫ്റ്റ്", original: "ഒറിജിനൽ" },
    kn: { title: "✨ ಸ್ಟುಡಿಯೋ 3D ಫೋಟೋ ಮ್ಯಾಚ್", auto: "ಆಟೋ (ಸ್ಟುಡಿಯೋ 3D)", soft: "ಸಾಫ್ಟ್", original: "ಒರಿಜಿನಲ್" }
  };
  function lang() { var l = (document.documentElement.lang || "en").slice(0, 2); return T[l] ? l : "en"; }
  function applyLabels() {
    var box = document.getElementById("studio3d-photo-match");
    if (!box) return;
    var d = T[lang()];
    box.querySelector(".studio3d-title").textContent = d.title;
    Array.prototype.forEach.call(box.querySelectorAll("[data-mode]"), function (b) {
      var m = b.getAttribute("data-mode");
      b.textContent = d[m];
      var on = m === mode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function setMode(m) {
    if (m !== "auto" && m !== "soft" && m !== "original") return;
    mode = m;
    try { localStorage.setItem(MODE_KEY, m); } catch (_) {}
    applyLabels();
    listeners.forEach(function (fn) { try { fn(mode); } catch (_) {} });
    try { document.dispatchEvent(new CustomEvent("wishora:studio3d-mode", { detail: { mode: mode } })); } catch (_) {}
  }
  function buildToggle() {
    var body = document.querySelector("#more-options-drawer .more-options-body");
    if (!body || document.getElementById("studio3d-photo-match")) return;
    var box = document.createElement("div");
    box.className = "adv-group studio3d-photo-match";
    box.id = "studio3d-photo-match";
    box.innerHTML = '<div class="lbl studio3d-title"></div><div class="studio3d-seg" role="group">' +
      '<button type="button" data-mode="auto"></button><button type="button" data-mode="soft"></button><button type="button" data-mode="original"></button></div>';
    var voice = document.getElementById("voice-greeting");
    if (voice && voice.parentNode === body) body.insertBefore(box, voice);
    else body.appendChild(box);
    box.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-mode]") : null;
      if (b) setMode(b.getAttribute("data-mode"));
    });
    applyLabels();
  }
  function initUi() {
    buildToggle();
    if (!document.getElementById("studio3d-photo-match")) setTimeout(buildToggle, 400);
    if (window.MutationObserver) new MutationObserver(applyLabels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(initUi, 0); });
  else setTimeout(initUi, 0);

  window.WishoraPhotoStudio3D = {
    overlay: overlay,
    sheenOn: sheenOn,
    setTemplate: function (t) { if (t) tpl = t; },
    setTime: function (t, isStatic) { time = +t || 0; staticFrame = !!isStatic; tiltAngle = null; },
    setTilt: function (p) { tiltAngle = (+p || 0) * Math.PI * 2; staticFrame = false; },
    getMode: function () { return mode; },
    setMode: setMode,
    isCustomer: isCustomer,
    processDomImage: processDomImage,
    profileName: function () { return profileFor(tpl).name; },
    onChange: function (fn) { listeners.push(fn); },
    refreshLabels: applyLabels
  };
})();
