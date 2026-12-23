/* Wishora menu drawer + language switch on pages without the studio – by JMR Apps */
(function () {
  "use strict";
  var btn = document.getElementById("menu-btn");
  var menu = document.getElementById("site-menu");
  var backdrop = document.getElementById("menu-backdrop");
  var closeBtn = document.getElementById("menu-close");
  if (!btn || !menu) return;
  var lastFocus = null;
  var LANGS = ["ta", "en", "hi", "te", "ml", "kn"];

  function isOpen() { return btn.getAttribute("aria-expanded") === "true"; }

  function openMenu(focusPlans) {
    lastFocus = document.activeElement;
    menu.hidden = false;
    if (backdrop) backdrop.hidden = false;
    menu.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    if (focusPlans) {
      var plans = document.getElementById("plans");
      if (plans) { plans.open = true; plans.scrollIntoView({ block: "nearest" }); }
    }
    var first = menu.querySelector(".menu-link");
    if (first && !focusPlans) setTimeout(function () { first.focus({ preventScroll: true }); }, 30);
  }

  function closeMenu(restoreFocus) {
    if (!isOpen()) return;
    menu.hidden = true;
    if (backdrop) backdrop.hidden = true;
    menu.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (restoreFocus !== false) btn.focus({ preventScroll: true });
  }

  btn.addEventListener("click", function () { if (isOpen()) closeMenu(); else openMenu(false); });
  if (closeBtn) closeBtn.addEventListener("click", function () { closeMenu(); });
  if (backdrop) backdrop.addEventListener("click", function () { closeMenu(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { closeMenu(); }
  });
  document.addEventListener("click", function (e) {
    if (!isOpen()) return;
    if (menu.contains(e.target) || btn.contains(e.target)) return;
    closeMenu(false);
  });

  function scrollToId(id) {
    var el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }

  /* Inject all 7 named Card Design generations into the Menu Drawer on every page */
  (function injectCardStylesMenu() {
    var nav = menu.querySelector(".menu-nav");
    if (!nav || nav.querySelector("[data-card-styles-group]")) return;
    var styles = [
      { id: "dream-world",      label: "🌌 கனவு உலகம்" },
      { id: "crystal-asian",    label: "💎 ஆசிய கிறிஸ்டல் (புல் ஸ்க்ரீன்)" },
      { id: "neon-pulse",       label: "⚡ நியான் எபெக்ட் அனிமேஷன்" },
      { id: "cinematic-scenic", label: "🎬 சினிமா காட்சி கார்டு" },
      { id: "premium-foil",     label: "✨ தங்க வேலைப்பாடு கார்டு" },
      { id: "wishora-v2",       label: "🌟 விஷோரா 2.0 சினிமா" },
      { id: "luxury-3d-v1",     label: "👑 3D ஆடம்பர கார்டு" },
      { id: "classic-simple",   label: "📜 எளிய கிளாசிக் கார்டு" }
    ];
    var grp = document.createElement("div");
    grp.className = "menu-group";
    grp.setAttribute("data-card-styles-group", "1");
    var html = '<div class="menu-group-title">கார்டு வகைகள்</div><div class="menu-grid">';
    for (var i = 0; i < styles.length; i++) {
      html += '<a class="menu-link" href="index.html?style=' + styles[i].id + '#preview-panel" data-pick-card-style="' + styles[i].id + '">' + styles[i].label + '</a>';
    }
    html += '</div>';
    grp.innerHTML = html;
    var topEl = nav.querySelector(".menu-top");
    if (topEl && topEl.nextSibling) nav.insertBefore(grp, topEl.nextSibling);
    else nav.appendChild(grp);
  })();

  menu.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (a) {
      var jump = a.getAttribute("data-jump");
      if (jump && document.getElementById(jump)) {
        e.preventDefault();
        closeMenu(false);
        scrollToId(jump);
        try { history.replaceState(null, "", "#" + jump); } catch (_) {}
        return;
      }
      var cStyle = a.getAttribute("data-pick-card-style");
      if (cStyle && window.WishoraStudio && window.WishoraStudio.pickStyle && document.getElementById("maker")) {
        e.preventDefault();
        window.WishoraStudio.pickStyle(cStyle);
        closeMenu(false);
        var pv = document.getElementById("preview-panel") || document.getElementById("maker");
        if (pv) pv.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var sec = a.getAttribute("data-pick-section");
      if (sec && window.WishoraStudio && document.getElementById("maker")) {
        e.preventDefault();
        window.WishoraStudio.pick(sec, a.getAttribute("data-pick-occ"), a.getAttribute("data-pick-photo"));
        closeMenu(false);
        var t = document.getElementById("step-template") || document.getElementById("maker");
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      closeMenu(false);
      return;
    }
    if (e.target.closest && e.target.closest("[data-lang-btn]")) {
      // keep menu open so the visitor sees the language change
    }
  });

  /* Language switch on pages that do not load app.js (404) */
  if (!document.getElementById("maker")) {
    var apply = function (lang) {
      if (window.WishoraI18n) window.WishoraI18n.applyDom(lang);
      applyAria(lang);
    };
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (b) {
      b.addEventListener("click", function () {
        var l = b.getAttribute("data-lang-btn");
        try { localStorage.setItem("wishora_lang", l); } catch (_) {}
        apply(l);
      });
    });
    var saved = "";
    try { saved = localStorage.getItem("wishora_lang") || ""; } catch (_) {}
    if (LANGS.indexOf(saved) !== -1) apply(saved);
  }

  function applyAria(lang) {
    if (!window.WishoraI18n) return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (n) {
      var v = window.WishoraI18n.t(lang, n.getAttribute("data-i18n-aria"));
      if (v) n.setAttribute("aria-label", v);
    });
    var mb = document.getElementById("menu-btn");
    var txt = mb && mb.querySelector(".menu-btn-text");
    if (mb && txt) mb.setAttribute("aria-label", txt.textContent);
  }
  window.WishoraMenu = { applyAria: applyAria, close: closeMenu, open: openMenu };

  function currentLang() {
    var p = document.querySelector('[data-lang-btn][aria-pressed="true"]');
    return p ? p.getAttribute("data-lang-btn") : "ta";
  }
  applyAria(currentLang());
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("[data-lang-btn]")) setTimeout(function () { applyAria(currentLang()); }, 0);
  });

  /* Old links such as index.html#plans or #faq open the menu section */
  function handleHash() {
    var h = (location.hash || "").replace("#", "");
    if (h === "plans" || h === "faq") {
      openMenu(h === "plans");
      if (h === "faq") { var f = document.getElementById("faq"); if (f) f.open = true; }
    }
  }
  handleHash();
  window.addEventListener("hashchange", handleHash);
})();
