/* Wishora Engine: Hollywood Cinematic
 * Anamorphic golden lens flares, dramatic cinema letterbox framing, sweeping spotlights & filmic dust. */
(function () {
  window.WishoraEngines = window.WishoraEngines || {};

  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }

  function drawAnamorphicFlare(ctx, x, y, W, color, alpha) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha;
    var g = ctx.createLinearGradient(x - W * 0.52, y, x + W * 0.52, y);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(0.32, "rgba(255,205,130,0.18)");
    g.addColorStop(0.5, color);
    g.addColorStop(0.68, "rgba(255,205,130,0.18)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - W * 0.52, y - 3, W * 1.04, 6);

    var core = ctx.createRadialGradient(x, y, 0, x, y, W * 0.09);
    core.addColorStop(0, "rgba(255,252,240,0.92)");
    core.addColorStop(0.35, color);
    core.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = core;
    ctx.beginPath(); ctx.arc(x, y, W * 0.09, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawSearchlight(ctx, x, y, angle, length, width, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    var g = ctx.createLinearGradient(0, 0, length, 0);
    g.addColorStop(0, color);
    g.addColorStop(0.65, "rgba(255,210,145,0.04)");
    g.addColorStop(1, "rgba(255,210,145,0)");
    ctx.globalAlpha = alpha;
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -width * 0.08);
    ctx.lineTo(length, -width * 0.52);
    ctx.lineTo(length, width * 0.52);
    ctx.lineTo(0, width * 0.08);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  window.WishoraEngines["hollywood"] = {
    id: "hollywood",
    name: "Hollywood Cinematic",

    drawBackdrop: function (ctx, W, H, tSec) {
      var L = Math.max(W, H) * 1.25;
      var a1 = Math.PI * 0.28 + Math.sin(tSec * 0.5) * 0.16;
      var a2 = Math.PI * 0.72 - Math.cos(tSec * 0.45) * 0.16;
      drawSearchlight(ctx, -W * 0.05, H * 0.04, a1, L, W * 0.36, "rgba(255,212,135,0.22)", 0.85);
      drawSearchlight(ctx, W * 1.05, H * 0.04, a2, L, W * 0.36, "rgba(135,195,255,0.16)", 0.75);
    },

    drawOverlay: function (ctx, W, H, tSec, tpl, state) {
      var u = Math.min(W, H);
      ctx.save();
      // Sweeping warm anamorphic cinema lens flare across upper third
      var fx = W * (0.15 + 0.70 * (0.5 + 0.5 * Math.sin(tSec * 0.48)));
      var fy = H * (0.20 + 0.04 * Math.cos(tSec * 0.65));
      drawAnamorphicFlare(ctx, fx, fy, W, "rgba(255,222,155,0.52)", 0.52 + 0.22 * Math.sin(tSec * 1.6));

      // Subtle cinematic vignette
      var vig = ctx.createRadialGradient(W * 0.5, H * 0.5, u * 0.35, W * 0.5, H * 0.5, Math.max(W, H) * 0.74);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(4,5,10,0.44)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      var isFull = (tpl && tpl.crystal) || (state && (state.cardStyle === "dream-world" || state.cardStyle === "crystal-asian" || state.cardStyle === "neon-pulse"));
      if (!isFull) {
        // Cinema letterbox bars (smoothly settle to sleek film frame)
        var openP = easeOutCubic(Math.min(1, tSec / 2.2));
        var barH = H * 0.09 * (1 - openP) + H * 0.026;
        ctx.fillStyle = "#050408";
        ctx.fillRect(0, 0, W, barH);
        ctx.fillRect(0, H - barH, W, barH);
        // Hairline gold cinema edge inside letterbox
        ctx.fillStyle = "rgba(245,212,135,0.35)";
        ctx.fillRect(0, barH, W, Math.max(1, u * 0.0018));
        ctx.fillRect(0, H - barH - Math.max(1, u * 0.0018), W, Math.max(1, u * 0.0018));
      }
      ctx.restore();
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
      ctx.fillStyle = "rgba(255,224,160,0.85)";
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

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, W, H * 0.11);
      ctx.fillRect(0, H * 0.89, W, H * 0.11);
      ctx.restore();
    }
  };
})();
