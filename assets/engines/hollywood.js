/* Wishora 2.0 Engine: Hollywood Cinematic (Movie Intro, Camera, Light Effects) – Lazy-loaded */
(function () {
  "use strict";
  window.WishoraEngines = window.WishoraEngines || {};

  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }

  function drawAnamorphicFlare(ctx, x, y, W, color, intensity) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = intensity;
    // Wide horizontal anamorphic streak
    var lg = ctx.createLinearGradient(0, y, W, y);
    lg.addColorStop(0, "rgba(120,190,255,0)");
    lg.addColorStop(Math.max(0.05, Math.min(0.95, x / W - 0.25)), "rgba(120,195,255,0.18)");
    lg.addColorStop(Math.max(0.06, Math.min(0.96, x / W)), "#ffffff");
    lg.addColorStop(Math.max(0.07, Math.min(0.98, x / W + 0.25)), "rgba(255,215,130,0.18)");
    lg.addColorStop(1, "rgba(255,215,130,0)");
    ctx.fillStyle = lg;
    ctx.fillRect(0, y - 3, W, 6);

    // Core glow
    var rg = ctx.createRadialGradient(x, y, 0, x, y, W * 0.22);
    rg.addColorStop(0, "rgba(255,255,255,0.95)");
    rg.addColorStop(0.22, color);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(x, y, W * 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Cinema bokeh ghosts along axis
    var ghosts = [0.22, 0.38, 0.72, 0.85];
    for (var i = 0; i < ghosts.length; i++) {
      var gx = W * ghosts[i];
      var gr = W * (0.018 + (i % 2) * 0.012);
      ctx.fillStyle = i % 2 === 0 ? "rgba(125,200,255,0.18)" : "rgba(255,215,135,0.16)";
      ctx.beginPath();
      ctx.arc(gx, y + (i - 1.5) * 6, gr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSearchlight(ctx, ox, oy, angle, length, spread, color, alpha) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(angle);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha;
    var g = ctx.createLinearGradient(0, 0, length, 0);
    g.addColorStop(0, color);
    g.addColorStop(0.65, "rgba(255,230,170,0.08)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(length, -spread);
    ctx.lineTo(length, spread);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  window.WishoraEngines["hollywood"] = {
    id: "hollywood",
    drawBackdrop: function (ctx, W, H, tSec, tpl) {
      var L = Math.max(W, H) * 1.15;
      // Sweeping cinema premiere searchlights
      var a1 = 0.65 + Math.sin(tSec * 0.65) * 0.32;
      var a2 = Math.PI - 0.65 - Math.cos(tSec * 0.58) * 0.32;
      drawSearchlight(ctx, W * 0.05, -H * 0.05, a1, L, W * 0.22, "rgba(255,222,140,0.22)", 0.85);
      drawSearchlight(ctx, W * 0.95, -H * 0.05, a2, L, W * 0.22, "rgba(130,200,255,0.18)", 0.85);

      // Subtle atmospheric film dust motes
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < 20; i++) {
        var x = ((i * 157 + tSec * 18) % W);
        var y = ((i * 211 + Math.sin(tSec + i) * 35) % H);
        ctx.globalAlpha = 0.16 + 0.2 * Math.abs(Math.sin(tSec * 1.5 + i));
        ctx.fillStyle = i % 3 === 0 ? "#a8d8ff" : tpl.gold1;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(1.2, Math.min(W, H) * 0.003), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    drawOverlay: function (ctx, W, H, tSec, tpl) {
      // Sweeping anamorphic lens flare across top & bottom frame edges
      var flareX = W * (0.5 + Math.sin(tSec * 0.75) * 0.42);
      var flareAlpha = 0.35 + 0.28 * Math.abs(Math.sin(tSec * 1.1));
      drawAnamorphicFlare(ctx, flareX, H * 0.09, W, "rgba(255,220,140,0.38)", flareAlpha);
      drawAnamorphicFlare(ctx, W - flareX, H * 0.91, W, "rgba(125,205,255,0.32)", flareAlpha * 0.75);

      // Cinematic vignette
      var vig = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.35, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.46)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      // Opening movie letterbox bars that smoothly glide open in first 2.6s
      var openP = easeOutCubic(Math.min(1, tSec / 2.6));
      var barH = H * 0.11 * (1 - openP) + H * 0.018;
      ctx.fillStyle = "#040307";
      ctx.fillRect(0, 0, W, barH);
      ctx.fillRect(0, H - barH, W, barH);
    },

    drawIntro: function (ctx, W, H, tSec, tpl, state, tagline) {
      var u = Math.min(W, H);
      var fadeOut = tSec > 1.75 ? Math.max(0, 1 - (tSec - 1.75) / 0.55) : 1;
      if (fadeOut <= 0) return;

      ctx.save();
      ctx.globalAlpha = fadeOut;
      ctx.fillStyle = "#04040a";
      ctx.fillRect(0, 0, W, H);

      var p = easeOutCubic(Math.min(1, tSec / 1.3));
      var L = Math.max(W, H);
      drawSearchlight(ctx, 0, H * 0.15, 0.32 + p * 0.15, L, W * 0.25, "rgba(255,220,140,0.25)", 0.9);
      drawSearchlight(ctx, W, H * 0.85, Math.PI + 0.32 - p * 0.15, L, W * 0.25, "rgba(110,195,255,0.22)", 0.9);
      drawAnamorphicFlare(ctx, W * (0.15 + 0.7 * p), H * 0.48, W, "rgba(255,222,145,0.55)", 0.95);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(175,215,255,0.85)";
      ctx.font = "700 " + Math.round(u * 0.024) + "px system-ui, sans-serif";
      ctx.fillText("WISHORA CINEMA PRESENTS", W * 0.5, H * 0.42);

      var sc = 0.88 + 0.14 * p;
      ctx.save();
      ctx.translate(W * 0.5, H * 0.50);
      ctx.scale(sc, sc);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 " + Math.round(u * 0.072) + "px Georgia, serif";
      ctx.fillText("WISHORA", 0, 0);
      ctx.restore();

      ctx.fillStyle = tpl.gold1;
      ctx.font = "600 " + Math.round(u * 0.026) + "px system-ui, sans-serif";
      ctx.fillText(tagline || "Every Moment. Every Emotion. Every Celebration.", W * 0.5, H * 0.58);

      // Cinema bars
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, W, H * 0.11);
      ctx.fillRect(0, H * 0.89, W, H * 0.11);
      ctx.restore();
    }
  };
})();
