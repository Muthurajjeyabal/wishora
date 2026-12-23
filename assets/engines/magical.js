/* Wishora Engine: Magical Animation
 * Enchanted firefly trails, soft ethereal aurora shimmer, delicate fairy-light orbs & stardust. */
(function () {
  window.WishoraEngines = window.WishoraEngines || {};

  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }

  window.WishoraEngines["magical"] = {
    id: "magical",
    name: "Magical Animation",

    drawBackdrop: function (ctx, W, H, tSec) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      // Soft ethereal aurora mist gliding across top half
      for (var i = 0; i < 3; i++) {
        var cx = W * (0.22 + i * 0.28 + Math.sin(tSec * 0.35 + i * 1.4) * 0.08);
        var cy = H * (0.18 + Math.cos(tSec * 0.28 + i) * 0.05);
        var r = Math.min(W, H) * (0.42 + i * 0.06);
        var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        var col = i === 1 ? "rgba(255,190,220,0.13)" : (i === 2 ? "rgba(180,220,255,0.11)" : "rgba(255,224,155,0.14)");
        g.addColorStop(0, col);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    },

    drawOverlay: function (ctx, W, H, tSec) {
      var u = Math.min(W, H);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Enchanted fireflies with luminous drifting trails
      for (var i = 0; i < 24; i++) {
        var fx = W * (0.08 + ((i * 0.237) % 0.84)) + Math.sin(tSec * (0.7 + (i % 4) * 0.2) + i * 1.3) * u * 0.06;
        var fy = H * (0.08 + ((i * 0.193 + tSec * 0.016) % 0.84)) + Math.cos(tSec * (0.6 + (i % 3) * 0.2) + i) * u * 0.04;
        var pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(tSec * (2.4 + (i % 5) * 0.4) + i * 2.1), 2);
        var r = u * (0.010 + (i % 3) * 0.006);
        var g = ctx.createRadialGradient(fx, fy, 0, fx, fy, r * 2.4);
        var coreCol = i % 3 === 0 ? "rgba(255,235,175," : (i % 3 === 1 ? "rgba(255,205,230," : "rgba(205,240,255,");
        g.addColorStop(0, "rgba(255,255,255," + (0.9 * pulse) + ")");
        g.addColorStop(0.35, coreCol + (0.48 * pulse) + ")");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(fx, fy, r * 2.4, 0, Math.PI * 2); ctx.fill();
      }

      // Delicate swirling fairy-stardust arc around upper scene
      for (var s = 0; s < 18; s++) {
        var ang = (s / 18) * Math.PI * 2 + tSec * 0.35;
        var sx = W * 0.5 + Math.cos(ang) * W * 0.41;
        var sy = H * 0.36 + Math.sin(ang) * H * 0.22;
        var sa = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(tSec * 3.8 + s * 1.1), 3);
        var sr = u * (0.003 + sa * 0.004);
        ctx.fillStyle = "rgba(255,248,225," + (sa * 0.75) + ")";
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    },

    drawIntro: function (ctx, W, H, tSec, tpl, state, tagline) {
      var u = Math.min(W, H);
      var fadeOut = tSec > 1.75 ? Math.max(0, 1 - (tSec - 1.75) / 0.55) : 1;
      if (fadeOut <= 0) return;

      ctx.save();
      ctx.globalAlpha = fadeOut;
      var bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
      bg.addColorStop(0, "#241038");
      bg.addColorStop(1, "#090412");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      var p = easeOutCubic(Math.min(1, tSec / 1.25));
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff7eb";
      ctx.shadowColor = "rgba(255,205,235,0.65)";
      ctx.shadowBlur = u * 0.035;
      ctx.font = "700 " + Math.round(u * (0.064 + p * 0.01)) + "px Georgia, serif";
      ctx.fillText("WISHORA", W * 0.5, H * 0.48);

      ctx.shadowBlur = 0;
      ctx.fillStyle = tpl.gold1;
      ctx.font = "500 " + Math.round(u * 0.025) + "px system-ui, sans-serif";
      ctx.fillText(tagline || "Every Moment. Every Emotion. Every Celebration.", W * 0.5, H * 0.56);
      ctx.restore();
    }
  };
})();
