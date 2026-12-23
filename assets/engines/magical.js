/* Wishora 2.0 Engine: Magical Animation (Flowers, Particles, Fantasy) – Lazy-loaded */
(function () {
  "use strict";
  window.WishoraEngines = window.WishoraEngines || {};

  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }

  function drawLotusBlossom(ctx, x, y, r, rot, c1, c2, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    for (var i = 0; i < 8; i++) {
      ctx.save();
      ctx.rotate((i / 8) * Math.PI * 2);
      var g = ctx.createLinearGradient(0, 0, 0, -r);
      g.addColorStop(0, c2);
      g.addColorStop(0.6, c1);
      g.addColorStop(1, "#ffffff");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(r * 0.42, -r * 0.48, 0, -r);
      ctx.quadraticCurveTo(-r * 0.42, -r * 0.48, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "#ffe680";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  window.WishoraEngines["magical"] = {
    id: "magical",
    drawBackdrop: function (ctx, W, H, tSec, tpl) {
      // Ethereal fantasy aurora ribbons
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var r = 0; r < 3; r++) {
        ctx.beginPath();
        var baseY = H * (0.22 + r * 0.28);
        ctx.moveTo(0, baseY);
        for (var x = 0; x <= W; x += W / 8) {
          var y = baseY + Math.sin(x * 0.004 + tSec * (0.9 + r * 0.25) + r * 2) * H * 0.07;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = r === 0 ? "rgba(255,140,210,0.16)" : (r === 1 ? "rgba(130,225,255,0.14)" : "rgba(255,215,120,0.15)");
        ctx.lineWidth = Math.min(W, H) * 0.08;
        ctx.lineCap = "round";
        ctx.stroke();
      }
      ctx.restore();

      // Spiraling stardust helix
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      var u = Math.min(W, H);
      for (var i = 0; i < 36; i++) {
        var frac = ((i / 36) + tSec * 0.09) % 1;
        var ang = frac * Math.PI * 6 + i * 0.4;
        var sx = W * 0.5 + Math.cos(ang) * W * (0.18 + 0.28 * Math.sin(frac * Math.PI));
        var sy = H * (1.05 - frac * 1.1);
        var sr = u * (0.0035 + (i % 4) * 0.0018);
        var sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 3);
        sg.addColorStop(0, "#ffffff");
        sg.addColorStop(0.4, i % 2 === 0 ? "#ffb3e6" : tpl.gold1);
        sg.addColorStop(1, "rgba(255,180,240,0)");
        ctx.globalAlpha = 0.55 * Math.sin(frac * Math.PI);
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, sy, sr * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    drawOverlay: function (ctx, W, H, tSec, tpl) {
      var u = Math.min(W, H);
      // Glowing fireflies
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < 18; i++) {
        var fx = W * (0.08 + 0.84 * ((Math.sin(tSec * 0.35 + i * 1.9) + 1) * 0.5));
        var fy = H * (0.08 + 0.84 * ((Math.cos(tSec * 0.28 + i * 2.3) + 1) * 0.5));
        var pulse = 0.35 + 0.65 * Math.abs(Math.sin(tSec * 2.4 + i * 1.3));
        var fr = u * 0.016 * pulse;
        var fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr * 2.2);
        fg.addColorStop(0, "#ffffff");
        fg.addColorStop(0.35, i % 2 === 0 ? "#ffe78f" : "#ff9ce0");
        fg.addColorStop(1, "rgba(255,200,255,0)");
        ctx.globalAlpha = 0.8 * pulse;
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(fx, fy, fr * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Blossoming fantasy flowers along the margins
      var blossoms = [
        { x: W * 0.10, y: H * 0.18, r: u * 0.036, c1: "#ff9cc8", c2: "#b02762" },
        { x: W * 0.90, y: H * 0.22, r: u * 0.032, c1: "#ffd87a", c2: "#c26c19" },
        { x: W * 0.09, y: H * 0.82, r: u * 0.034, c1: "#b8f0ff", c2: "#2d7da3" },
        { x: W * 0.91, y: H * 0.78, r: u * 0.038, c1: "#ffb0da", c2: "#992667" }
      ];
      for (var b = 0; b < blossoms.length; b++) {
        var bl = blossoms[b];
        var breathe = 0.88 + 0.16 * Math.sin(tSec * 1.7 + b);
        drawLotusBlossom(ctx, bl.x, bl.y + Math.sin(tSec + b) * u * 0.015, bl.r * breathe, tSec * 0.45 * (b % 2 === 0 ? 1 : -1), bl.c1, bl.c2, 0.86);
      }
    },

    drawIntro: function (ctx, W, H, tSec, tpl, state, tagline) {
      var u = Math.min(W, H);
      var fadeOut = tSec > 1.75 ? Math.max(0, 1 - (tSec - 1.75) / 0.55) : 1;
      if (fadeOut <= 0) return;

      ctx.save();
      ctx.globalAlpha = fadeOut;
      var bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.85);
      bg.addColorStop(0, "#240d33");
      bg.addColorStop(1, "#070412");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      var p = easeOutCubic(Math.min(1, tSec / 1.4));
      // Blooming enchanted mandala portal
      for (var k = 0; k < 6; k++) {
        var ang = (k / 6) * Math.PI * 2 + tSec * 0.9;
        var dist = u * 0.18 * p;
        drawLotusBlossom(ctx, W * 0.5 + Math.cos(ang) * dist, H * 0.44 + Math.sin(ang) * dist, u * 0.045 * p, ang, "#ffadd9", "#b83276", 0.9);
      }
      drawLotusBlossom(ctx, W * 0.5, H * 0.44, u * 0.075 * p, -tSec * 0.6, "#ffe494", "#c97d1a", 0.95);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff1f9";
      ctx.font = "700 " + Math.round(u * 0.068) + "px Georgia, serif";
      ctx.fillText("WISHORA", W * 0.5, H * 0.61);
      ctx.fillStyle = "#ffd6ea";
      ctx.font = "600 " + Math.round(u * 0.026) + "px system-ui, sans-serif";
      ctx.fillText(tagline || "Every Moment. Every Emotion. Every Celebration.", W * 0.5, H * 0.67);
      ctx.restore();
    }
  };
})();
