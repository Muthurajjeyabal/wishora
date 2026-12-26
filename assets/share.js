/* Wishora WhatsApp share – by JMR Apps */
(function () {
  "use strict";

  var SITE = "https://wishora.jmrapps.com/";
  var MSG = {
    ta: "✨ Wishora-வில் 3D வாழ்த்து & அழைப்பிதழ் உருவாக்குங்கள்:",
    en: "✨ Create 3D greetings & invitations on Wishora:",
    hi: "✨ Wishora पर 3D शुभकामनाएँ और निमंत्रण बनाएँ:",
    te: "✨ Wishoraలో 3D శుభాకాంక్షలు & ఆహ్వానాలు రూపొందించండి:",
    ml: "✨ Wishora-യിൽ 3D ആശംസകളും ക്ഷണക്കത്തുകളും തയ്യാറാക്കൂ:",
    kn: "✨ Wishora ನಲ್ಲಿ 3D ಶುಭಾಶಯಗಳು ಮತ್ತು ಆಹ್ವಾನಗಳನ್ನು ರಚಿಸಿ:"
  };
  var NOTE = {
    shared: { ta: "பகிரப்பட்டது ✓", en: "Shared ✓", hi: "साझा किया गया ✓", te: "పంచబడింది ✓", ml: "പങ്കിട്ടു ✓", kn: "ಹಂಚಲಾಗಿದೆ ✓" },
    link: { ta: "WhatsApp திறக்கிறது…", en: "Opening WhatsApp…", hi: "WhatsApp खुल रहा है…", te: "WhatsApp తెరుచుకుంటోంది…", ml: "WhatsApp തുറക്കുന്നു…", kn: "WhatsApp ತೆರೆಯುತ್ತಿದೆ…" },
    busy: { ta: "தயாராகிறது…", en: "Preparing…", hi: "तैयार हो रहा है…", te: "సిద్ధమవుతోంది…", ml: "തയ്യാറാക്കുന്നു…", kn: "ಸಿದ್ಧವಾಗುತ್ತಿದೆ…" }
  };

  function $(id) { return document.getElementById(id); }
  function lang() {
    var l = document.documentElement.lang || "ta";
    return MSG[l] ? l : "ta";
  }
  function pageUrl() {
    var c = document.querySelector('link[rel="canonical"]');
    var u = (c && c.href) || SITE;
    return u.indexOf("404") >= 0 ? SITE : u;
  }
  function waUrl() {
    return "https://wa.me/?text=" + encodeURIComponent(MSG[lang()] + " " + pageUrl());
  }
  function note(key) {
    var n = $("whatsapp-share-note");
    if (!n) return;
    n.textContent = NOTE[key][lang()];
    n.hidden = false;
  }
  function remember(info) { window.__wishoraLastShare = info; }

  function openWhatsAppWithUrl(targetUrl, how) {
    var isCardLink = /[?&]s=|\/c\//.test(String(targetUrl || ""));
    var url = "https://wa.me/?text=" + encodeURIComponent(isCardLink ? String(targetUrl).trim() : (MSG[lang()] + " " + targetUrl));
    remember({ mode: "wa-link", via: how, url: url, shareUrl: targetUrl });
    note("link");
    var a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    document.body.appendChild(a); a.click(); a.remove();
  }

  function openWhatsApp(how) {
    var api = window.WishoraExport;
    if (api && typeof api.createShareLink === "function") {
      note("busy");
      api.createShareLink({ reveal: "" }).then(function (shortUrl) {
        openWhatsAppWithUrl(shortUrl || pageUrl(), how);
      }, function () {
        openWhatsAppWithUrl(pageUrl(), how);
      });
      return;
    }
    openWhatsAppWithUrl(pageUrl(), how);
  }

  function fileFrom(item) {
    var type = (item.blob.type || "").split(";")[0] || (item.kind === "video" ? "video/webm" : "image/png");
    var name = item.name || (item.kind === "video" ? "wishora.webm" : "wishora.png");
    return new File([item.blob], name, { type: type });
  }
  function canShareFile(file) {
    try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [file] })); } catch (_) { return false; }
  }

  function shareFile(item) {
    var file;
    try { file = fileFrom(item); } catch (_) { return Promise.resolve(false); }
    if (!canShareFile(file)) return Promise.resolve(false);
    return navigator.share({ files: [file], title: "Wishora", text: MSG[lang()] + " " + pageUrl() }).then(function () {
      remember({ mode: "file", kind: item.kind, name: file.name, type: file.type, bytes: file.size });
      note("shared");
      return true;
    }, function (err) {
      if (err && err.name === "AbortError") {
        remember({ mode: "cancelled", kind: item.kind });
        return true;
      }
      return false;
    });
  }

  function onShareClick() {
    var api = window.WishoraExport;
    var latest = api && api.latest ? api.latest() : null;
    if (latest && latest.blob) {
      var f;
      try { f = fileFrom(latest); } catch (_) { f = null; }
      if (f && canShareFile(f)) {
        shareFile(latest).then(function (done) { if (!done) openWhatsApp("file-share-failed"); });
        return;
      }
      // File sharing not available on this browser: send the link on WhatsApp.
      openWhatsApp("no-file-share");
      return;
    }
    // Nothing downloaded yet: render the greeting image now, then share it.
    if (api && api.makePng && navigator.share && navigator.canShare) {
      note("busy");
      api.makePng().then(function (item) {
        return shareFile(item);
      }).then(function (done) {
        if (!done) openWhatsApp("no-file-share");
      }, function () { openWhatsApp("render-failed"); });
      return;
    }
    openWhatsApp("no-file-share");
  }

  function refreshLink() {
    var a = $("whatsapp-link-btn");
    if (a) a.href = waUrl();
  }

  function init() {
    var btn = $("whatsapp-share-btn");
    if (btn) btn.addEventListener("click", onShareClick);
    var a = $("whatsapp-link-btn");
    if (a) a.addEventListener("click", function () { refreshLink(); remember({ mode: "wa-link", via: "link-button", url: a.href }); });
    refreshLink();
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (b) {
      b.addEventListener("click", function () { setTimeout(refreshLink, 0); });
    });
    if (window.MutationObserver) {
      new MutationObserver(refreshLink).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
