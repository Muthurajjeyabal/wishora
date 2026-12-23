/* Wishora 2.0 Engine: Ultra Luxury 3D (Gold, Diamonds, 3D Objects) – Lazy-loaded */
(function () {
  "use strict";
  window.WishoraEngines = window.WishoraEngines || {};

  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }

  function draw3DDiamond(ctx, cx, cy, size, rotY, rotX, gold1, gold2, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalAlpha = alpha;
    var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    var cosX = Math.cos(rotX);
    var s = size;
    // Brilliant-cut diamond crown + pavilion vertices projected in 2.5D
    var topY = -s * 0.65 * cosX;
    var girdleY = -s * 0.12 * cosX;
    var botY = s * 0.95 * cosX;
    var girdlePts = [];
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * Math.PI * 2 + rotY;
      girdlePts.push({ x: Math.cos(a) * s * 0.78, y: girdleY + Math.sin(a) * s * 0.18, z: Math.sin(a) });
    }
    var crownPts = [];
    for (var j = 0; j < 6; j++) {
      var a2 = (j / 6) * Math.PI * 2 + rotY + 0.25;
      crownPts.push({ x: Math.cos(a2) * s * 0.42, y: topY + Math.sin(a2) * s * 0.10, z: Math.sin(a2) });
    }

    // Pavilion facets
    for (var p = 0; p < 6; p++) {
      var aP = girdlePts[p], bP = girdlePts[(p + 1) % 6];
      var shade = 0.45 + 0.55 * Math.max(0, (aP.z + bP.z) * 0.5 + 0.5);
      var g = ctx.createLinearGradient(aP.x, aP.y, 0, botY);
      g.addColorStop(0, shade > 0.7 ? "#ffffff" : gold1);
      g.addColorStop(0.45, shade > 0.65 ? "#e9f6ff" : gold2);
      g.addColorStop(1, "#3b2307");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(aP.x, aP.y);
      ctx.lineTo(bP.x, bP.y);
      ctx.lineTo(0, botY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = Math.max(0.8, s * 0.025);
      ctx.stroke();
    }

    // Crown facets
    for (var c = 0; c < 6; c++) {
      var g1 = girdlePts[c], g2 = girdlePts[(c + 1) % 6];
      var c1 = crownPts[c], c2 = crownPts[(c + 1) % 6];
      var glint = (Math.sin(rotY * 2 + c * 1.1) + 1) * 0.5;
      ctx.fillStyle = glint > 0.65 ? "rgba(255,255,255,0.88)" : (glint > 0.35 ? "rgba(255,244,210,0.68)" : "rgba(218,165,64,0.52)");
      ctx.beginPath();
      ctx.moveTo(g1.x, g1.y);
      ctx.lineTo(g2.x, g2.y);
      ctx.lineTo(c2.x, c2.y);
      ctx.lineTo(c1.x, c1.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,250,235,0.55)";
      ctx.lineWidth = Math.max(0.7, s * 0.022);
      ctx.stroke();
    }

    // Table facet
    ctx.fillStyle = "rgba(255,255,255,0.78)";
    ctx.beginPath();
    for (var t = 0; t < 6; t++) {
      if (t === 0) ctx.moveTo(crownPts[t].x, crownPts[t].y);
      else ctx.lineTo(crownPts[t].x, crownPts[t].y);
    }
    ctx.closePath();
    ctx.fill();

    // Specular star glint on diamond edge
    var glintPulse = Math.max(0, Math.sin(rotY * 3.1));
    if (glintPulse > 0.35) {
      drawStarGlint(ctx, crownPts[0].x, crownPts[0].y, s * 0.85 * glintPulse, "#ffffff", glintPulse * 0.9);
    }
    ctx.restore();
  }

  function drawStarGlint(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha;
    var rg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.65);
    rg.addColorStop(0, "#ffffff");
    rg.addColorStop(0.3, color);
    rg.addColorStop(1, "rgba(255,230,150,0)");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(1, r * 0.06);
    ctx.beginPath();
    ctx.moveTo(-r, 0); ctx.lineTo(r, 0);
    ctx.moveTo(0, -r); ctx.lineTo(0, r);
    ctx.stroke();
    ctx.restore();
  }

  function drawGold3DRing(ctx, cx, cy, radius, tSec, gold1, gold2, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tSec * 0.25);
    ctx.scale(1, 0.42 + Math.sin(tSec * 0.7) * 0.14);
    ctx.globalAlpha = alpha;
    var g = ctx.createLinearGradient(-radius, -radius, radius, radius);
    g.addColorStop(0, gold2);
    g.addColorStop(0.3, "#fff6d6");
    g.addColorStop(0.55, gold1);
    g.addColorStop(0.85, "#fff8e0");
    g.addColorStop(1, gold2);
    ctx.strokeStyle = g;
    ctx.lineWidth = Math.max(2, radius * 0.025);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = Math.max(1, radius * 0.01);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  window.WishoraEngines["luxury-3d"] = {
    id: "luxury-3d",
    drawBackdrop: function (ctx, W, H, tSec, tpl) {
      var u = Math.min(W, H);
      // Warm luxury gold radial aura
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      var g = ctx.createRadialGradient(W * 0.5, H * 0.38, 0, W * 0.5, H * 0.38, u * 0.72);
      g.addColorStop(0, "rgba(255, 224, 138, 0.18)");
      g.addColorStop(0.5, "rgba(212, 154, 42, 0.07)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // Orbiting 3D gold rings
      drawGold3DRing(ctx, W * 0.5, H * 0.5, u * 0.44, tSec * 0.7, tpl.gold1, tpl.gold2, 0.34);
      drawGold3DRing(ctx, W * 0.5, H * 0.5, u * 0.35, -tSec * 0.55 + 1.4, tpl.gold1, tpl.gold2, 0.24);

      // Floating gold dust bokeh
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < 24; i++) {
        var x = ((i * 197.3 + tSec * 14 * (0.4 + (i % 4) * 0.2)) % (W + 40)) - 20;
        var y = H - ((i * 131.7 + tSec * 22 * (0.5 + (i % 3) * 0.25)) % (H + 40)) + 20;
        var r = u * (0.004 + (i % 5) * 0.0022);
        var a = 0.22 + 0.35 * Math.abs(Math.sin(tSec * 1.8 + i));
        var dg = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4);
        dg.addColorStop(0, "#fff8dc");
        dg.addColorStop(0.4, tpl.gold1);
        dg.addColorStop(1, "rgba(255,220,120,0)");
        ctx.globalAlpha = a;
        ctx.fillStyle = dg;
        ctx.beginPath();
        ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    drawOverlay: function (ctx, W, H, tSec, tpl) {
      var u = Math.min(W, H);
      // 4 corner floating 3D faceted diamonds
      var spots = [
        { x: W * 0.11, y: H * 0.14, s: u * 0.036, sp: 1.1 },
        { x: W * 0.89, y: H * 0.16, s: u * 0.032, sp: -1.3 },
        { x: W * 0.12, y: H * 0.86, s: u * 0.030, sp: 0.9 },
        { x: W * 0.88, y: H * 0.84, s: u * 0.038, sp: -1.0 }
      ];
      for (var i = 0; i < spots.length; i++) {
        var sp = spots[i];
        var bob = Math.sin(tSec * 1.8 + i * 1.7) * u * 0.012;
        draw3DDiamond(ctx, sp.x, sp.y + bob, sp.s, tSec * sp.sp + i, 0.35 + Math.sin(tSec + i) * 0.15, tpl.gold1, tpl.gold2, 0.92);
      }

      // Luxury diagonal metallic light sheen sweeping every 3.5s
      var sweep = ((tSec * 0.32) % 1.4) - 0.2;
      if (sweep >= 0 && sweep <= 1) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        var sx = W * (sweep * 1.6 - 0.3);
        var lg = ctx.createLinearGradient(sx - W * 0.18, 0, sx + W * 0.18, H * 0.45);
        lg.addColorStop(0, "rgba(255,240,190,0)");
        lg.addColorStop(0.5, "rgba(255,244,205,0.12)");
        lg.addColorStop(1, "rgba(255,240,190,0)");
        ctx.fillStyle = lg;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    },

    drawIntro: function (ctx, W, H, tSec, tpl, state, tagline) {
      // 0..2.2s luxury diamond & gold crest opening sting
      var u = Math.min(W, H);
      var p = Math.min(1, tSec / 1.5);
      var fadeOut = tSec > 1.7 ? Math.max(0, 1 - (tSec - 1.7) / 0.55) : 1;
      if (fadeOut <= 0) return;

      ctx.save();
      ctx.globalAlpha = fadeOut;
      var bg = ctx.createRadialGradient(W * 0.5, H * 0.46, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.85);
      bg.addColorStop(0, "#241608");
      bg.addColorStop(1, "#060409");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      var ep = easeOutCubic(p);
      drawGold3DRing(ctx, W * 0.5, H * 0.42, u * 0.24 * ep, tSec * 1.4, tpl.gold1, tpl.gold2, 0.7);
      draw3DDiamond(ctx, W * 0.5, H * 0.42, u * 0.11 * ep, tSec * 2.2, 0.35, tpl.gold1, tpl.gold2, 0.98);
      drawStarGlint(ctx, W * 0.5, H * 0.42, u * 0.22 * Math.sin(p * Math.PI), tpl.gold1, 0.85);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = tpl.gold1;
      ctx.font = "700 " + Math.round(u * 0.068) + "px Georgia, serif";
      ctx.fillText("WISHORA", W * 0.5, H * 0.59);
      ctx.fillStyle = "rgba(255,245,220,0.88)";
      ctx.font = "600 " + Math.round(u * 0.026) + "px system-ui, sans-serif";
      ctx.fillText(tagline || "Every Moment. Every Emotion. Every Celebration.", W * 0.5, H * 0.65);
      ctx.restore();
    }
  };
})();
