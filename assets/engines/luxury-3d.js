/* Wishora Engine: Ultra Luxury 3D
 * Volumetric royal gold light shafts, shimmering gold dust motes, soft bokeh chandeliers & 3D foil gleam. */
(function () {
  window.WishoraEngines = window.WishoraEngines || {};

  function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }

  function drawLightRay(ctx, x, y, angle, length, width, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    var g = ctx.createLinearGradient(0, 0, length, 0);
    g.addColorStop(0, color);
    g.addColorStop(0.55, "rgba(255,230,165,0.06)");
    g.addColorStop(1, "rgba(255,230,165,0)");
    ctx.globalAlpha = alpha;
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -width * 0.12);
    ctx.lineTo(length, -width * 0.55);
    ctx.lineTo(length, width * 0.55);
    ctx.lineTo(0, width * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  window.WishoraEngines["luxury-3d"] = {
    id: "luxury-3d",
    name: "Ultra Luxury 3D",

    drawBackdrop: function (ctx, W, H, tSec, tpl) {
      var u = Math.min(W, H);
      ctx.save();
      // Subtle volumetric gold light shafts from upper crown
      var sway = Math.sin(tSec * 0.45) * 0.08;
      drawLightRay(ctx, W * 0.15, -H * 0.05, Math.PI * 0.36 + sway, Math.max(W, H) * 1.1, u * 0.32, "rgba(255,224,148,0.16)", 0.85);
      drawLightRay(ctx, W * 0.85, -H * 0.05, Math.PI * 0.64 - sway, Math.max(W, H) * 1.1, u * 0.30, "rgba(255,212,130,0.14)", 0.80);

      // Soft out-of-focus chandelier bokeh orbs in background
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < 16; i++) {
        var bx = W * (((i * 0.193 + 0.07) % 0.88) + 0.06) + Math.sin(tSec * 0.35 + i) * u * 0.015;
        var by = H * (((i * 0.271 + 0.05 - tSec * 0.008) % 1 + 1) % 1);
        var br = u * (0.018 + (i % 4) * 0.012);
        var pulse = 0.45 + 0.55 * Math.sin(tSec * 1.4 + i * 1.7);
        var g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        g.addColorStop(0, "rgba(255,244,204," + (0.28 * pulse) + ")");
        g.addColorStop(0.5, "rgba(244,196,98," + (0.12 * pulse) + ")");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    },

    drawOverlay: function (ctx, W, H, tSec, tpl) {
      var u = Math.min(W, H);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Rising fine golden dust motes & candlelit embers
      for (var i = 0; i < 36; i++) {
        var seed = i * 1.6180339;
        var px = W * (((seed * 0.37) % 1)) + Math.sin(tSec * (0.6 + (i % 5) * 0.15) + i) * u * 0.022;
        var py = H * (1 - ((tSec * (0.028 + (i % 4) * 0.012) + (i * 0.137)) % 1));
        var tw = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(tSec * 3.1 + i * 2.3), 2);
        var pr = u * (0.002 + (i % 3) * 0.0014);
        var mg = ctx.createRadialGradient(px, py, 0, px, py, pr * 4.2);
        mg.addColorStop(0, "rgba(255,250,230," + (0.85 * tw) + ")");
        mg.addColorStop(0.35, "rgba(250,214,125," + (0.35 * tw) + ")");
        mg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = mg;
        ctx.beginPath(); ctx.arc(px, py, pr * 4.2, 0, Math.PI * 2); ctx.fill();
      }

      // Periodic delicate 4-point gold-foil specular glints near upper corners
      var spots = [
        { x: W * 0.12, y: H * 0.11 },
        { x: W * 0.88, y: H * 0.11 },
        { x: W * 0.10, y: H * 0.89 },
        { x: W * 0.90, y: H * 0.89 }
      ];
      for (var k = 0; k < spots.length; k++) {
        var sp = Math.pow(Math.max(0, Math.sin(tSec * 1.9 + k * 1.7)), 6);
        if (sp < 0.05) continue;
        var sx = spots[k].x, sy = spots[k].y, sr = u * (0.018 + sp * 0.018);
        ctx.save();
        ctx.translate(sx, sy);
        ctx.globalAlpha = sp * 0.85;
        ctx.strokeStyle = "#fff9e2";
        ctx.lineWidth = Math.max(1, u * 0.0022);
        ctx.beginPath();
        ctx.moveTo(-sr, 0); ctx.lineTo(sr, 0);
        ctx.moveTo(0, -sr); ctx.lineTo(0, sr);
        ctx.stroke();
        var sg = ctx.createRadialGradient(0, 0, 0, 0, 0, sr * 0.55);
        sg.addColorStop(0, "rgba(255,255,245,0.95)");
        sg.addColorStop(1, "rgba(255,220,130,0)");
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(0, 0, sr * 0.55, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    },

    drawIntro: function (ctx, W, H, tSec, tpl, state, tagline) {
      var u = Math.min(W, H);
      var fadeOut = tSec > 1.75 ? Math.max(0, 1 - (tSec - 1.75) / 0.55) : 1;
      if (fadeOut <= 0) return;

      ctx.save();
      ctx.globalAlpha = fadeOut;
      var bg = ctx.createRadialGradient(W * 0.5, H * 0.48, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
      bg.addColorStop(0, "#24140d");
      bg.addColorStop(1, "#070405");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      var p = easeOutCubic(Math.min(1, tSec / 1.2));
      drawLightRay(ctx, W * 0.5, H * 0.48, -Math.PI * 0.25 + p * 0.15, Math.max(W, H) * 0.7, u * 0.22, "rgba(255,225,150,0.22)", 0.9);
      drawLightRay(ctx, W * 0.5, H * 0.48, Math.PI * 0.75 + p * 0.15, Math.max(W, H) * 0.7, u * 0.22, "rgba(255,225,150,0.22)", 0.9);

      var r = u * (0.13 + p * 0.045);
      ctx.strokeStyle = tpl.gold1;
      ctx.lineWidth = Math.max(1.5, u * 0.003);
      ctx.globalAlpha = fadeOut * 0.65;
      ctx.beginPath(); ctx.arc(W * 0.5, H * 0.48, r, 0, Math.PI * 2); ctx.stroke();

      ctx.globalAlpha = fadeOut;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      var tg = ctx.createLinearGradient(W * 0.3, H * 0.44, W * 0.7, H * 0.52);
      tg.addColorStop(0, "#fff8e0");
      tg.addColorStop(0.5, tpl.gold1);
      tg.addColorStop(1, "#fff2c2");
      ctx.fillStyle = tg;
      ctx.font = "700 " + Math.round(u * (0.064 + 0.01 * p)) + "px Georgia, serif";
      ctx.shadowColor = "rgba(250,210,115,0.45)";
      ctx.shadowBlur = u * 0.03;
      ctx.fillText("WISHORA", W * 0.5, H * 0.48);

      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255,244,224,0.86)";
      ctx.font = "500 " + Math.round(u * 0.025) + "px system-ui, sans-serif";
      ctx.fillText(tagline || "Every Moment. Every Emotion. Every Celebration.", W * 0.5, H * 0.57);
      ctx.restore();
    }
  };
})();
