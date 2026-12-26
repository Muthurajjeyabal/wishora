/* Wishora Clickable PDF E-Invite writer – by JMR Apps.
   Pure JS, no dependencies. Builds a 1-page PDF (A4 or 9:16) that embeds one JPEG
   page image and adds real /Subtype /Link URI annotations over button rectangles. */
(function (global) {
  "use strict";

  function latin1Bytes(str) {
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xff;
    return out;
  }

  function pdfEscapeUri(uri) {
    // PDF literal string: escape \ ( ) and non-ASCII / control bytes as octal.
    var s = String(uri || "");
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c === 0x5c || c === 0x28 || c === 0x29) out += "\\" + s.charAt(i);
      else if (c < 0x20 || c > 0x7e) {
        // Percent-encode non-ASCII safely
        var enc = encodeURIComponent(s.charAt(i));
        out += enc;
      } else out += s.charAt(i);
    }
    return out;
  }

  function safeUri(uri) {
    var s = String(uri || "").trim();
    return /^(https?:\/\/|tel:|mailto:)/i.test(s) ? s : "";
  }

  function dataUrlToBytes(dataUrl) {
    var idx = String(dataUrl).indexOf(",");
    var b64 = String(dataUrl).slice(idx + 1);
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function jpegSize(bytes) {
    // Parse SOF marker for width/height
    var i = 2;
    while (i < bytes.length) {
      if (bytes[i] !== 0xff) { i++; continue; }
      var marker = bytes[i + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      var len = (bytes[i + 2] << 8) | bytes[i + 3];
      if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7) || (marker >= 0xc9 && marker <= 0xcb) || (marker >= 0xcd && marker <= 0xcf)) {
        return { h: (bytes[i + 5] << 8) | bytes[i + 6], w: (bytes[i + 7] << 8) | bytes[i + 8] };
      }
      i += 2 + len;
    }
    return null;
  }

  function fmt(n) { return (Math.round(n * 100) / 100).toString(); }

  /**
   * opts: {
   *   jpegDataUrl, imgW, imgH (pixel size of the page image),
   *   pageW, pageH (PDF points; default A4 595.28 x 841.89),
   *   links: [{ x, y, w, h, uri }]  rectangles in IMAGE PIXELS, origin top-left,
   *   title
   * }
   */
  function buildPdf(opts) {
    var jpeg = dataUrlToBytes(opts.jpegDataUrl);
    var size = jpegSize(jpeg) || { w: opts.imgW || 1, h: opts.imgH || 1 };
    var imgW = opts.imgW || size.w, imgH = opts.imgH || size.h;
    var pageW = opts.pageW || 595.28, pageH = opts.pageH || 841.89;
    var sx = pageW / imgW, sy = pageH / imgH;

    var parts = [];
    var offsets = [];
    var pos = 0;
    function push(chunk) {
      var b = typeof chunk === "string" ? latin1Bytes(chunk) : chunk;
      parts.push(b); pos += b.length;
    }
    function obj(num, body, streamBytes) {
      offsets[num] = pos;
      push(num + " 0 obj\n" + body + "\n");
      if (streamBytes) {
        push("stream\n");
        push(streamBytes);
        push("\nendstream\n");
      }
      push("endobj\n");
    }

    push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

    var links = (opts.links || []).map(function (l) {
      var uri = safeUri(l.uri);
      if (!uri) return null;
      var x1 = l.x * sx, x2 = (l.x + l.w) * sx;
      var y2 = pageH - l.y * sy, y1 = pageH - (l.y + l.h) * sy;
      return { rect: [x1, y1, x2, y2], uri: uri };
    }).filter(Boolean);

    var firstLinkObj = 6;
    var annotRefs = links.map(function (_, i) { return (firstLinkObj + i) + " 0 R"; }).join(" ");

    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    obj(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + fmt(pageW) + " " + fmt(pageH) + "] " +
      "/Resources << /XObject << /Im0 4 0 R >> /ProcSet [/PDF /ImageC] >> /Contents 5 0 R" +
      (links.length ? " /Annots [" + annotRefs + "]" : "") + " >>");
    obj(4, "<< /Type /XObject /Subtype /Image /Width " + size.w + " /Height " + size.h +
      " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpeg.length + " >>", jpeg);
    var content = "q\n" + fmt(pageW) + " 0 0 " + fmt(pageH) + " 0 0 cm\n/Im0 Do\nQ\n";
    obj(5, "<< /Length " + content.length + " >>", content);
    links.forEach(function (l, i) {
      obj(firstLinkObj + i, "<< /Type /Annot /Subtype /Link /Rect [" + l.rect.map(fmt).join(" ") + "] " +
        "/Border [0 0 0] /F 4 /A << /S /URI /URI (" + pdfEscapeUri(l.uri) + ") >> >>");
    });

    var total = firstLinkObj + links.length;
    var xrefPos = pos;
    var xref = "xref\n0 " + total + "\n0000000000 65535 f \n";
    for (var n = 1; n < total; n++) {
      xref += ("0000000000" + offsets[n]).slice(-10) + " 00000 n \n";
    }
    push(xref);
    var title = String(opts.title || "Wishora E-Invite").replace(/[^\x20-\x7e]/g, "").replace(/[\\()]/g, "");
    push("trailer\n<< /Size " + total + " /Root 1 0 R /Info << /Title (" + title + ") /Producer (Wishora by JMR Apps) >> >>\nstartxref\n" + xrefPos + "\n%%EOF\n");

    var len = 0;
    parts.forEach(function (p) { len += p.length; });
    var outBytes = new Uint8Array(len);
    var o = 0;
    parts.forEach(function (p) { outBytes.set(p, o); o += p.length; });
    return new Blob([outBytes], { type: "application/pdf" });
  }

  global.WishoraPdf = { build: buildPdf };
})(typeof window !== "undefined" ? window : globalThis);
