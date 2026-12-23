/* Wishora Engine: Professional Motion
 * Crisp editorial luxury motion graphics: animated hairline gold corner brackets, kinetic light sweeps & minimal equalizer. */
(function () {
  window.WishoraEngines = window.WishoraEngines || {};

  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }

  window.WishoraEngines["pro-motion"] = {
    id: "pro-motion",
    name: "Professional Motion",

    drawBackdrop: function (ctx, W, H, tSec, tpl) {
      ctx.save();
      // Subtle diagonal architectural light bars
      var shift = (tSec * 0.06) % 1;
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.09;
      ctx.fillStyle = tpl.gold1;
      for (var i = -1; i < 3; i++) {
        var bx = (i * 0.45 + shift * 0.45) * W;
        ctx.save();
        ctx.translate(bx, 0);
        ctx.transform(1, 0, -0.35, 1, 0, 0);
        ctx.fillRect(0, 0, W * 0.04, H);
        ctx.restore();
      }
      ctx.restore();
    },

    drawOverlay: function (ctx, W, H, tSec, tpl) {
      var u = Math.min(W, H);
      var pad = u * 0.042;
      var arm = u * 0.055;
      ctx.save();

      // Precision animated gold editorial corner brackets
      ctx.strokeStyle = tpl.gold1;
      ctx.lineWidth = Math.max(1.5, u * 0.003);
      ctx.globalAlpha = 0.72;
      var corners = [
        [pad, pad, 1, 1],
        [W - pad, pad, -1, 1],
        [pad, H - pad, 1, -1],
        [W - pad, H - pad, -1, -1]
      ];
      for (var i = 0; i < corners.length; i++) {
        var cx = corners[i][0], cy = corners[i][1], sx = corners[i][2], sy = corners[i][3];
        ctx.beginPath();
        ctx.moveTo(cx, cy + sy * arm);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + sx * arm, cy);
        ctx.stroke();
      }

      // Sleek minimal audio-reactive gold equalizer bars centered at very bottom
      var barCount = 13;
      var barW = Math.max(2, u * 0.0042);
      var gap = u * 0.008;
      var totalW = barCount * barW + (barCount - 1) * gap;
      var startX = (W - totalW) * 0.5;
      ctx.fillStyle = tpl.gold1;
      for (var j = 0; j < barCount; j++) {
        var centerBias = 1 - Math.abs(j - (barCount - 1) / 2) / (barCount / 2);
        var h = u * (0.004 + (0.008 + 0.008 * centerBias) * Math.abs(Math.sin(tSec * 4.2 + j * 0.65)));
        ctx.globalAlpha = 0.55;
        ctx.fillRect(startX + j * (barW + gap), H - pad * 0.42 - h, barW, h);
      }

      // Crisp opening geometric shutter wipe (0..0.75s)
      if (tSec < 0.75) {
        var wp = easeOutCubic(tSec / 0.75);
        ctx.globalAlpha = (1 - wp) * 0.85;
        ctx.fillStyle = "#0a080e";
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
      ctx.strokeStyle = tpl.gold1;
      ctx.lineWidth = Math.max(2, u * 0.004);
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
