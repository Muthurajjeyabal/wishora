/* Wishora Phase 2 On-Device Photo Background Remover – by JMR Apps
 * 100% browser-side: photos NEVER leave the user's device.
 * Primary: MediaPipe Tasks Vision SelfieSegmenter (real neural-network portrait segmentation in WASM).
 * Secondary / Fallback: Edge-aware border-sampled color + BFS flood-fill segmentation (works offline & for non-portrait objects). */
(function () {
  "use strict";

  var segmenterPromise = null;

  function loadImageFromSrc(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error("Image load failed")); };
      img.src = src;
    });
  }

  function scaleToCanvas(img, maxDim) {
    var w = img.naturalWidth || img.width || 512;
    var h = img.naturalHeight || img.height || 512;
    var scale = Math.min(1, maxDim / Math.max(w, h));
    var cw = Math.max(16, Math.round(w * scale));
    var ch = Math.max(16, Math.round(h * scale));
    var c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    var ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, cw, ch);
    return { canvas: c, ctx: ctx, w: cw, h: ch };
  }

  function loadMediaPipeSegmenter() {
    if (segmenterPromise) return segmenterPromise;
    segmenterPromise = (async function () {
      var mod = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm");
      var FilesetResolver = mod.FilesetResolver;
      var ImageSegmenter = mod.ImageSegmenter;
      var vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
      );
      return ImageSegmenter.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite",
          delegate: "CPU"
        },
        runningMode: "IMAGE",
        outputCategoryMask: false,
        outputConfidenceMasks: true
      });
    })().catch(function (err) {
      segmenterPromise = null;
      throw err;
    });
    return segmenterPromise;
  }

  async function removeWithMediaPipe(img, sensitivity) {
    var seg = await loadMediaPipeSegmenter();
    var work = scaleToCanvas(img, 1600);
    var res = seg.segment(work.canvas);
    var masks = res && res.confidenceMasks;
    if (!masks || !masks.length) {
      if (res && res.close) res.close();
      throw new Error("No confidence mask returned");
    }
    var mask = masks[0];
    var maskW = mask.width;
    var maskH = mask.height;
    var conf = mask.getAsFloat32Array();

    // Threshold tuned by sensitivity (default 50 -> 0.50; higher sensitivity removes more background)
    var thresh = 0.25 + (Math.max(10, Math.min(90, sensitivity)) / 100) * 0.55;
    var feather = 0.14;

    var imgData = work.ctx.getImageData(0, 0, work.w, work.h);
    var d = imgData.data;
    var fgCount = 0;
    var total = work.w * work.h;

    for (var y = 0; y < work.h; y++) {
      var my = Math.min(maskH - 1, Math.floor((y * maskH) / work.h));
      for (var x = 0; x < work.w; x++) {
        var mx = Math.min(maskW - 1, Math.floor((x * maskW) / work.w));
        var p = conf[my * maskW + mx];
        var alphaF;
        if (p >= thresh + feather) {
          alphaF = 1;
          fgCount++;
        } else if (p <= thresh - feather) {
          alphaF = 0;
        } else {
          alphaF = (p - (thresh - feather)) / (2 * feather);
          if (alphaF > 0.5) fgCount++;
        }
        var idx = (y * work.w + x) * 4;
        d[idx + 3] = Math.round(d[idx + 3] * alphaF);
      }
    }

    if (res.close) res.close();

    // If model found almost no person (<3% of image), throw so caller can use color/object segmentation
    if (fgCount < total * 0.03) {
      throw new Error("No portrait foreground detected");
    }

    work.ctx.putImageData(imgData, 0, 0);
    return {
      dataUrl: work.canvas.toDataURL("image/png"),
      method: "ai-mediapipe",
      foregroundRatio: fgCount / total
    };
  }

  /* On-device Edge-Aware Border Color + BFS Flood-Fill Background Remover
   * Works completely offline and handles both portraits and objects (pots, logos, flowers). */
  function removeWithEdgeColor(img, sensitivity) {
    var work = scaleToCanvas(img, 1600);
    var w = work.w, h = work.h;
    var imgData = work.ctx.getImageData(0, 0, w, h);
    var d = imgData.data;

    // 1. Collect representative background color clusters along the 4 edges
    var samples = [];
    var stepX = Math.max(1, Math.floor(w / 24));
    var stepY = Math.max(1, Math.floor(h / 24));
    function addSample(px, py) {
      var i = (py * w + px) * 4;
      if (d[i + 3] < 20) return;
      samples.push([d[i], d[i + 1], d[i + 2]]);
    }
    for (var sx = 0; sx < w; sx += stepX) { addSample(sx, 0); addSample(sx, h - 1); }
    for (var sy = 0; sy < h; sy += stepY) { addSample(0, sy); addSample(w - 1, sy); }

    // Reduce samples into up to 6 dominant border color centroids
    var seeds = [];
    for (var si = 0; si < samples.length; si++) {
      var c = samples[si];
      var merged = false;
      for (var k = 0; k < seeds.length; k++) {
        var s = seeds[k];
        var dr = c[0] - s[0], dg = c[1] - s[1], db = c[2] - s[2];
        if (dr * dr + dg * dg + db * db < 900) {
          s[3]++;
          s[0] += (c[0] - s[0]) / s[3];
          s[1] += (c[1] - s[1]) / s[3];
          s[2] += (c[2] - s[2]) / s[3];
          merged = true;
          break;
        }
      }
      if (!merged && seeds.length < 8) seeds.push([c[0], c[1], c[2], 1]);
    }
    seeds.sort(function (a, b) { return b[3] - a[3]; });
    var bgColors = seeds.slice(0, 5);

    // Perceptual color distance (redmean approximation)
    function minBgDist(r, g, b) {
      var best = 999999;
      for (var k = 0; k < bgColors.length; k++) {
        var sc = bgColors[k];
        var rm = (r + sc[0]) * 0.5;
        var dr = r - sc[0], dg = g - sc[1], db = b - sc[2];
        var dist = Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db);
        if (dist < best) best = dist;
      }
      return best;
    }

    // Sensitivity 10..90 -> color tolerance 22..135
    var tol = 18 + (Math.max(10, Math.min(90, sensitivity)) / 100) * 125;
    var hardTol = tol * 0.78;

    // 2. BFS flood-fill from image perimeter so interior subject colors matching background are preserved
    var visited = new Uint8Array(w * h);
    var bgMask = new Float32Array(w * h); // 0 = foreground, 1 = background
    var queue = new Int32Array(w * h);
    var head = 0, tail = 0;

    function tryEnqueue(x, y) {
      var p = y * w + x;
      if (visited[p]) return;
      visited[p] = 1;
      var i = p * 4;
      var dist = minBgDist(d[i], d[i + 1], d[i + 2]);
      if (dist <= tol) {
        bgMask[p] = dist <= hardTol ? 1.0 : 1.0 - (dist - hardTol) / Math.max(1, tol - hardTol);
        queue[tail++] = p;
      }
    }

    for (var bx = 0; bx < w; bx++) { tryEnqueue(bx, 0); tryEnqueue(bx, h - 1); }
    for (var by = 1; by < h - 1; by++) { tryEnqueue(0, by); tryEnqueue(w - 1, by); }

    while (head < tail) {
      var cur = queue[head++];
      var cx = cur % w;
      var cy = (cur - cx) / w;
      if (cx > 0) tryEnqueue(cx - 1, cy);
      if (cx < w - 1) tryEnqueue(cx + 1, cy);
      if (cy > 0) tryEnqueue(cx, cy - 1);
      if (cy < h - 1) tryEnqueue(cx, cy + 1);
    }

    // 3. Soft 3x3 feathering pass on alpha mask for smooth edges
    var alpha = new Uint8Array(w * h);
    var fgCount = 0;
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var sum = 0, cnt = 0;
        for (var dy = -1; dy <= 1; dy++) {
          var ny = y + dy;
          if (ny < 0 || ny >= h) continue;
          for (var dx = -1; dx <= 1; dx++) {
            var nx = x + dx;
            if (nx < 0 || nx >= w) continue;
            sum += 1 - bgMask[ny * w + nx];
            cnt++;
          }
        }
        var a = Math.round((sum / cnt) * 255);
        alpha[y * w + x] = a;
        if (a > 128) fgCount++;
      }
    }

    for (var p2 = 0; p2 < w * h; p2++) {
      d[p2 * 4 + 3] = Math.round((d[p2 * 4 + 3] * alpha[p2]) / 255);
    }

    work.ctx.putImageData(imgData, 0, 0);
    return {
      dataUrl: work.canvas.toDataURL("image/png"),
      method: "on-device-color",
      foregroundRatio: fgCount / (w * h)
    };
  }

  async function removeBackground(dataUrl, options) {
    var opts = options || {};
    var mode = opts.mode || "ai"; // "ai" | "color"
    var sensitivity = typeof opts.sensitivity === "number" ? opts.sensitivity : 50;
    var img = await loadImageFromSrc(dataUrl);
    if (mode === "color") {
      return removeWithEdgeColor(img, sensitivity);
    }
    try {
      return await removeWithMediaPipe(img, sensitivity);
    } catch (err) {
      var fallback = removeWithEdgeColor(img, sensitivity);
      fallback.fallback = true;
      fallback.fallbackReason = String(err && err.message ? err.message : err);
      return fallback;
    }
  }

  window.WishoraBgRemover = {
    removeBackground: removeBackground
  };
})();
