/* Wishora 2.0 Engine: Professional Motion (Typography, Transitions, Video Graphics) – Lazy-loaded */
(function () {
  "use strict";
  window.WishoraEngines = window.WishoraEngines || {};

  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }

  window.WishoraEngines["pro-motion"] = {
    id: "pro-motion",
    drawBackdrop: function (ctx, W, H, tSec, tpl) {
      var u = Math.min(W, H);
      // Precision architectural kinetic grid lines
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = Math.max(1, u * 0.0015);
      var step = u * 0.12;
      var offset = (tSec * 18) % step;
      for (var x = -step + offset; x < W + step; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (var y = -step + offset; y < H + step; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Diagonal moving glass motion bars
      ctx.globalCompositeOperation = "lighter";
      for (var b = 0; b < 3; b++) {
        var bx = ((tSec * (60 + b * 22) + b * W * 0.45) % (W * 1.6)) - W * 0.3;
        ctx.fillStyle = b % 2 === 0 ? "rgba(255,225,145,0.06)" : "rgba(120,210,255,0.05)";
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + W * 0.12, 0);
        ctx.lineTo(bx - W * 0.06, H);
        ctx.lineTo(bx - W * 0.18, H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    },

    drawOverlay: function (ctx, W, H, tSec, tpl) {
      var u = Math.min(W, H);
      var pad = u * 0.038;
      var arm = u * 0.055;
      var p = easeOutCubic(Math.min(1, tSec / 1.4));

      // Animated studio motion-graphics corner brackets
      ctx.save();
      ctx.strokeStyle = tpl.gold1;
      ctx.lineWidth = Math.max(2, u * 0.004);
      ctx.globalAlpha = 0.85 * p;
      var corners = [
        [pad, pad, 1, 1],
        [W - pad, pad, -1, 1],
        [pad, H - pad, 1, -1],
        [W - pad, H - pad, -1, -1]
      ];
      for (var i = 0; i < corners.length; i++) {
        var c = corners[i];
        ctx.beginPath();
        ctx.moveTo(c[0] + c[2] * arm * p, c[1]);
        ctx.lineTo(c[0], c[1]);
        ctx.lineTo(c[0], c[1] + c[3] * arm * p);
        ctx.stroke();
      }

      // Rhythmic lower-edge motion accent bars
      var barCount = 9;
      var barW = u * 0.012;
      var gap = u * 0.01;
      var totalW = barCount * barW + (barCount - 1) * gap;
      var startX = (W - totalW) * 0.5;
      ctx.fillStyle = tpl.gold1;
      for (var j = 0; j < barCount; j++) {
        var h = u * (0.006 + 0.014 * Math.abs(Math.sin(tSec * 4.2 + j * 0.65)));
        ctx.globalAlpha = 0.55;
        ctx.fillRect(startX + j * (barW + gap), H - pad * 0.72 - h, barW, h);
      }

      // Crisp opening geometric shutter wipe (0..0.9s)
      if (tSec < 0.9) {
        var wp = easeOutCubic(tSec / 0.9);
        ctx.globalAlpha = 1 - wp;
        ctx.fillStyle = tpl.gold1;
        ctx.fillRect(0, 0, W * 0.5 * (1 - wp), H);
        ctx.fillRect(W - W * 0.5 * (1 - wp), 0, W * 0.5 * (1 - wp), H);
      }
      ctx.restore();
    },

    drawIntro: function (ctx, W, H, tSec, tpl, state, tagline) {
      var u = Math.min(W, H);
      var fadeOut = tSec > 1.75 ? Math.max(0, 1 - (tSec - 1.75) / 0.55) : 1;
      if (fadeOut <= 0) return;

      ctx.save();
      ctx.globalAlpha = fadeOut;
      ctx.fillStyle = "#080b14";
      ctx.fillRect(0, 0, W, H);

      var p = easeOutCubic(Math.min(1, tSec / 1.1));
      // Precision animated motion rules
      ctx.strokeStyle = tpl.gold1;
      ctx.lineWidth = Math.max(2, u * 0.005);
      var lineW = W * 0.56 * p;
      ctx.beginPath();
      ctx.moveTo(W * 0.5 - lineW * 0.5, H * 0.43);
      ctx.lineTo(W * 0.5 + lineW * 0.5, H * 0.43);
      ctx.moveTo(W * 0.5 - lineW * 0.5, H * 0.57);
      ctx.lineTo(W * 0.5 + lineW * 0.5, H * 0.57);
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 " + Math.round(u * 0.072) + "px system-ui, sans-serif";
      ctx.fillText("WISHORA", W * 0.5, H * 0.50);
      ctx.fillStyle = tpl.gold1;
      ctx.font = "600 " + Math.round(u * 0.025) + "px system-ui, sans-serif";
      ctx.fillText(tagline || "Every Moment. Every Emotion. Every Celebration.", W * 0.5, H * 0.63);
      ctx.restore();
    }
  };
})();
