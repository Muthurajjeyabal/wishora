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
      { id: "dream-world",      key: "csDream",     label: "🌌 கனவு உலகம்" },
      { id: "crystal-asian",    key: "csCrystal",   label: "💎 ஆசிய கிறிஸ்டல் (புல் ஸ்க்ரீன்)" },
      { id: "neon-pulse",       key: "csNeon",      label: "⚡ நியான் எபெக்ட் அனிமேஷன்" },
      { id: "cinematic-scenic", key: "csCinematic", label: "🎬 சினிமா காட்சி கார்டு" },
      { id: "premium-foil",     key: "csFoil",      label: "✨ தங்க வேலைப்பாடு கார்டு" },
      { id: "wishora-v2",       key: "csV2",        label: "🌟 விஷோரா 2.0 சினிமா" },
      { id: "luxury-3d-v1",     key: "csLuxury",    label: "👑 3D ஆடம்பர கார்டு" },
      { id: "classic-simple",   key: "csClassic",   label: "📜 எளிய கிளாசிக் கார்டு" }
    ];
    var grp = document.createElement("div");
    grp.className = "menu-group";
    grp.setAttribute("data-card-styles-group", "1");
    var html = '<div class="menu-group-title" data-card-styles-title="1">கார்டு வகைகள்</div><div class="menu-grid">';
    for (var i = 0; i < styles.length; i++) {
      html += '<a class="menu-link" href="index.html?style=' + styles[i].id + '#preview-panel" data-pick-card-style="' + styles[i].id + '" data-card-style-label="' + styles[i].key + '">' + styles[i].label + '</a>';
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
    /* ?lang= URL override, then saved wishora_lang, then English by default */
    apply(window.WishoraI18n && window.WishoraI18n.initialLang ? window.WishoraI18n.initialLang() : "en");
  }

  /* Header language dropdown (🌐 EN ▾). Its options carry data-lang-btn, so the
     studio (app.js) or this file (pages without the studio) switch the language. */
  (function headerLangDropdown() {
    var dd = document.getElementById("lang-dd");
    var ddBtn = document.getElementById("lang-dd-btn");
    var list = document.getElementById("lang-dd-list");
    if (!dd || !ddBtn || !list) return;
    function isDdOpen() { return ddBtn.getAttribute("aria-expanded") === "true"; }
    function openDd(focusActive) {
      list.hidden = false;
      ddBtn.setAttribute("aria-expanded", "true");
      if (focusActive) {
        var a = list.querySelector('[aria-pressed="true"]') || list.querySelector(".lang-dd-opt");
        if (a) a.focus({ preventScroll: true });
      }
    }
    function closeDd(restoreFocus) {
      if (!isDdOpen()) return;
      list.hidden = true;
      ddBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus) ddBtn.focus({ preventScroll: true });
    }
    ddBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (isDdOpen()) closeDd(false); else openDd(false);
    });
    ddBtn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openDd(true); }
    });
    list.addEventListener("keydown", function (e) {
      var opts = Array.prototype.slice.call(list.querySelectorAll(".lang-dd-opt"));
      var i = opts.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
      else if (e.key === "Home") { e.preventDefault(); opts[0].focus(); }
      else if (e.key === "End") { e.preventDefault(); opts[opts.length - 1].focus(); }
    });
    list.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-lang-btn]")) {
        setTimeout(function () { closeDd(true); applyAria(currentLang()); }, 0);
      }
    });
    document.addEventListener("click", function (e) {
      if (isDdOpen() && !dd.contains(e.target)) closeDd(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isDdOpen()) closeDd(true);
    });
    btn.addEventListener("click", function () { closeDd(false); });
  })();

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
    return p ? p.getAttribute("data-lang-btn") : (document.documentElement.lang || "en");
  }
  applyAria(currentLang());
  if (!window.WishoraI18n) document.documentElement.classList.remove("i18n-pending");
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
