/* Wishora Growth & Monetization:
 * - Viral Watermark helper (auto-skipped for Wishora Pro)
 * - Floating Shared-Link Viral CTA Bar ("Love this 3D Wish? Create yours FREE")
 * - Rs.29 UPI / Razorpay Pro Pass Modal & Checkout
 * - Conditional Google AdSense Loader (zero empty boxes until adsenseClientId is set)
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "wishora_pro_pass";

  function cfg() {
    var c = global.WISHORA_MONETIZATION || {};
    return {
      razorpayKeyId: (c.razorpayKeyId || "").trim(),
      adsenseClientId: (c.adsenseClientId || "").trim(),
      adsenseSlotId: (c.adsenseSlotId || "").trim(),
      workerBase: (c.workerBase || "https://wishora-share.muthurajjeyabal.workers.dev").replace(/\/+$/, ""),
      proPriceInr: Number(c.proPriceInr) || 29,
      proDurationDays: Number(c.proDurationDays) || 30
    };
  }

  function currentLang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase().slice(0, 2);
    return ["ta", "en", "hi", "te", "ml", "kn"].indexOf(l) >= 0 ? l : "en";
  }

  function tr(key, fallback) {
    if (global.WishoraI18n && typeof global.WishoraI18n.t === "function") {
      var val = global.WishoraI18n.t(currentLang(), key);
      if (val && val !== key) return val;
    }
    return fallback || key;
  }

  function readPass() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      if (!parsed.expiresAt || Number(parsed.expiresAt) <= Date.now()) {
        localStorage.removeItem(STORAGE_KEY);
        return null;
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function isUnlocked() {
    return !!readPass();
  }

  function savePass(passObj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(passObj));
    } catch (_) {}
    syncUI();
  }

  /* ---------- 1. Luxury Viral Watermark (Free Exports Only) ---------- */
  function drawWatermark(ctx, w, h) {
    if (!ctx || !w || !h) return;
    if (isUnlocked()) return;
    try {
      ctx.save();
      var minDim = Math.min(w, h);
      var fontSize = Math.max(11, Math.min(34, Math.round(minDim * 0.023)));
      var text = "Made with Wishora · wishora.jmrapps.com";
      ctx.font = "600 " + fontSize + "px 'Plus Jakarta Sans', 'Noto Sans Tamil', system-ui, -apple-system, sans-serif";
      var tw = ctx.measureText(text).width;
      var padX = Math.round(fontSize * 0.95);
      var padY = Math.round(fontSize * 0.44);
      var pillW = Math.min(w - 20, tw + padX * 2);
      var pillH = fontSize + padY * 2;
      var x = Math.round((w - pillW) / 2);
      var marginBottom = Math.max(10, Math.round(h * 0.016));
      var y = Math.round(h - pillH - marginBottom);
      var r = Math.round(pillH / 2);

      // Soft dark luxury pill
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + pillW, y, x + pillW, y + pillH, r);
      ctx.arcTo(x + pillW, y + pillH, x, y + pillH, r);
      ctx.arcTo(x, y + pillH, x, y, r);
      ctx.arcTo(x, y, x + pillW, y, r);
      ctx.closePath();

      ctx.fillStyle = "rgba(12, 8, 22, 0.58)";
      ctx.fill();
      ctx.lineWidth = Math.max(1, Math.round(minDim * 0.0015));
      ctx.strokeStyle = "rgba(246, 209, 118, 0.42)";
      ctx.stroke();

      // Warm gold typography
      ctx.fillStyle = "rgba(255, 232, 168, 0.94)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, w / 2, y + pillH / 2 + 0.5, pillW - padX);
      ctx.restore();
    } catch (_) {}
  }

  /* ---------- 2. Razorpay Checkout Loader ---------- */
  var rzpPromise = null;
  function loadRazorpaySdk() {
    if (global.Razorpay) return Promise.resolve(global.Razorpay);
    if (rzpPromise) return rzpPromise;
    rzpPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.async = true;
      s.onload = function () { global.Razorpay ? resolve(global.Razorpay) : reject(new Error("Razorpay SDK unavailable")); };
      s.onerror = function () { reject(new Error("Razorpay SDK failed to load")); };
      document.head.appendChild(s);
    });
    return rzpPromise;
  }

  /* ---------- 3. Pro Pass Modal ---------- */
  function ensureProModal() {
    var existing = document.getElementById("wishora-pro-modal");
    if (existing) return existing;
    var wrap = document.createElement("div");
    wrap.id = "wishora-pro-modal";
    wrap.className = "wishora-pro-modal";
    wrap.hidden = true;
    wrap.innerHTML =
      '<div class="wishora-pro-dialog" role="dialog" aria-modal="true" aria-labelledby="wishora-pro-title">' +
        '<button type="button" class="wishora-pro-close" id="wishora-pro-close" aria-label="Close">✕</button>' +
        '<div class="wishora-pro-badge" data-i18n="proModalBadge">👑 WISHORA PRO PASS</div>' +
        '<h3 class="wishora-pro-title" id="wishora-pro-title" data-i18n="proModalTitle">Remove Watermark &amp; Unlock 4K Pro</h3>' +
        '<div class="wishora-pro-price-row">' +
          '<span class="wishora-pro-price" data-i18n="proModalPrice">₹29</span>' +
          '<span class="wishora-pro-period" data-i18n="proModalSub">/ 30-Day Pass · UPI / GPay / PhonePe / Cards</span>' +
        '</div>' +
        '<ul class="wishora-pro-list">' +
          '<li data-i18n="proFeat1">✨ Zero Watermark on all HD Cards, 3D Tilt Videos &amp; GIFs</li>' +
          '<li data-i18n="proFeat2">🎬 4K Ultra-HD &amp; Fantasy 3D Studio Exports</li>' +
          '<li data-i18n="proFeat3">💎 Priority Access to New Festival &amp; Wedding 3D Scenes</li>' +
          '<li data-i18n="proFeat4">⚡ Instant Activation · No Subscription Auto-Debit</li>' +
        '</ul>' +
        '<div class="wishora-pro-status" id="wishora-pro-status" role="status" aria-live="polite" hidden></div>' +
        '<div class="wishora-pro-actions">' +
          '<button type="button" class="wishora-pro-pay-btn" id="wishora-pro-pay-btn" data-i18n="proPayBtn">👑 Unlock Pro Pass · ₹29</button>' +
          '<button type="button" class="wishora-pro-later-btn" id="wishora-pro-later-btn" data-i18n="proCloseBtn">Continue Free</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closeModal();
    });
    document.getElementById("wishora-pro-close").addEventListener("click", closeModal);
    document.getElementById("wishora-pro-later-btn").addEventListener("click", closeModal);
    document.getElementById("wishora-pro-pay-btn").addEventListener("click", startCheckout);
    return wrap;
  }

  function applyModalTranslations(root) {
    if (!root) return;
    var els = root.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-i18n");
      var v = tr(k, els[i].textContent);
      if (v) els[i].textContent = v;
    }
  }

  function setStatus(msg, tone) {
    var st = document.getElementById("wishora-pro-status");
    if (!st) return;
    st.textContent = msg;
    st.className = "wishora-pro-status" + (tone ? " is-" + tone : "");
    st.hidden = !msg;
  }

  function openModal() {
    var modal = ensureProModal();
    applyModalTranslations(modal);
    var payBtn = document.getElementById("wishora-pro-pay-btn");
    var c = cfg();
    if (isUnlocked()) {
      var pass = readPass();
      var exp = pass && pass.expiresAt ? new Date(pass.expiresAt).toLocaleDateString() : "";
      setStatus(tr("proSuccess", "👑 Wishora Pro is active! All exports are watermark-free.") + (exp ? " (" + exp + ")" : ""), "success");
      if (payBtn) payBtn.hidden = true;
    } else if (!c.razorpayKeyId) {
      setStatus(tr("proNotConfigured", "UPI / Razorpay checkout activates as soon as the store key is connected — all 3D templates & HD downloads are 100% FREE right now!"), "info");
      if (payBtn) {
        payBtn.hidden = false;
        payBtn.disabled = false;
      }
    } else {
      setStatus("", "");
      if (payBtn) {
        payBtn.hidden = false;
        payBtn.disabled = false;
      }
    }
    modal.hidden = false;
  }

  function closeModal() {
    var modal = document.getElementById("wishora-pro-modal");
    if (modal) modal.hidden = true;
  }

  function startCheckout() {
    var c = cfg();
    if (isUnlocked()) {
      openModal();
      return;
    }
    if (!c.razorpayKeyId) {
      setStatus(tr("proNotConfigured", "UPI / Razorpay checkout activates as soon as the store key is connected — all 3D templates & HD downloads are 100% FREE right now!"), "info");
      return;
    }
    var payBtn = document.getElementById("wishora-pro-pay-btn");
    if (payBtn) payBtn.disabled = true;
    setStatus(tr("proBusy", "Opening secure UPI / Razorpay checkout..."), "info");

    Promise.all([
      loadRazorpaySdk(),
      fetch(c.workerBase + "/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "pro_30d", amountInr: c.proPriceInr })
      }).then(function (r) {
        return r.json().then(function (d) {
          if (!r.ok) throw new Error((d && d.error) || ("order_http_" + r.status));
          return d;
        });
      })
    ]).then(function (res) {
      var RazorpayCtor = res[0];
      var order = res[1];
      if (!order || !order.id) throw new Error("invalid_order");
      var rzp = new RazorpayCtor({
        key: c.razorpayKeyId,
        amount: order.amount || c.proPriceInr * 100,
        currency: order.currency || "INR",
        name: "Wishora Pro",
        description: "30-Day No-Watermark & 4K Pro Pass",
        image: "https://wishora.jmrapps.com/assets/wishora-logo-badge.png",
        order_id: order.id,
        theme: { color: "#d4af37" },
        modal: {
          ondismiss: function () {
            if (payBtn) payBtn.disabled = false;
            setStatus("", "");
          }
        },
        handler: function (response) {
          setStatus(tr("proVerifying", "Verifying payment..."), "info");
          fetch(c.workerBase + "/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })
          }).then(function (vr) {
            return vr.json().then(function (vd) {
              if (!vr.ok || !vd || !vd.verified) throw new Error("verify_failed");
              savePass({
                token: vd.token || response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                expiresAt: vd.expiresAt || (Date.now() + c.proDurationDays * 86400000)
              });
              setStatus(tr("proSuccess", "👑 Wishora Pro Unlocked! All exports are now watermark-free."), "success");
              if (payBtn) payBtn.hidden = true;
            });
          }).catch(function () {
            if (payBtn) payBtn.disabled = false;
            setStatus(tr("proError", "Could not verify payment right now. Please try again."), "error");
          });
        }
      });
      rzp.open();
    }).catch(function (err) {
      if (payBtn) payBtn.disabled = false;
      if (err && String(err.message).indexOf("not_configured") >= 0) {
        setStatus(tr("proNotConfigured", "UPI / Razorpay checkout activates as soon as the store key is connected — all 3D templates & HD downloads are 100% FREE right now!"), "info");
      } else {
        setStatus(tr("proError", "Could not start checkout right now. Free downloads remain 100% available!"), "error");
      }
    });
  }

  /* ---------- 4. Floating Shared-Link Viral CTA Bar ---------- */
  var ctaDismissed = false;
  function showViralCta() {
    if (ctaDismissed) return;
    var bar = document.getElementById("wishora-viral-cta");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "wishora-viral-cta";
      bar.className = "wishora-viral-cta";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Create your own 3D Wish");
      bar.innerHTML =
        '<button type="button" class="wishora-viral-cta-main" id="wishora-viral-cta-go">' +
          '<span class="wishora-viral-cta-text" data-i18n="viralCtaText">✨ Love this 3D Wish? Create yours FREE with your photo →</span>' +
        '</button>' +
        '<button type="button" class="wishora-viral-cta-close" id="wishora-viral-cta-close" aria-label="Dismiss">×</button>';
      document.body.appendChild(bar);

      document.getElementById("wishora-viral-cta-close").addEventListener("click", function () {
        ctaDismissed = true;
        bar.hidden = true;
      });
      document.getElementById("wishora-viral-cta-go").addEventListener("click", function () {
        bar.hidden = true;
        ctaDismissed = true;
        // Close any open shared viewer modals cleanly
        ["tilt-modal", "envelope-modal", "cinema-modal"].forEach(function (mid) {
          var m = document.getElementById(mid);
          if (m) m.hidden = true;
        });
        document.body.classList.remove("modal-open");
        try {
          if (global.history && global.history.replaceState) {
            global.history.replaceState({}, "", "/");
          }
        } catch (_) {}
        var target = document.getElementById("step-photo") || document.getElementById("maker");
        if (target && typeof target.scrollIntoView === "function") {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        var photoBtn = document.getElementById("photo-upload-btn") || document.getElementById("photo-input");
        if (photoBtn) {
          photoBtn.classList.add("wishora-pulse-highlight");
          setTimeout(function () { photoBtn.classList.remove("wishora-pulse-highlight"); }, 2200);
        }
      });
    }
    applyModalTranslations(bar);
    bar.hidden = false;
  }

  /* ---------- 5. Conditional Google AdSense Loader ---------- */
  function initAdSense() {
    var c = cfg();
    if (!c.adsenseClientId || c.adsenseClientId.indexOf("ca-pub-") !== 0) return;
    if (isUnlocked()) return;
    if (document.getElementById("wishora-adsense-script")) return;

    var sc = document.createElement("script");
    sc.id = "wishora-adsense-script";
    sc.async = true;
    sc.crossOrigin = "anonymous";
    sc.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(c.adsenseClientId);
    document.head.appendChild(sc);

    var footer = document.querySelector("footer.site");
    if (footer && !document.getElementById("wishora-ad-slot")) {
      var box = document.createElement("div");
      box.id = "wishora-ad-slot";
      box.className = "wishora-ad-wrap";
      box.innerHTML =
        '<ins class="adsbygoogle" style="display:block" data-ad-client="' + c.adsenseClientId + '"' +
        (c.adsenseSlotId ? ' data-ad-slot="' + c.adsenseSlotId + '"' : "") +
        ' data-ad-format="auto" data-full-width-responsive="true"></ins>';
      footer.parentNode.insertBefore(box, footer);
      try { (global.adsbygoogle = global.adsbygoogle || []).push({}); } catch (_) {}
      watchAdFill(box);
    }
  }

  /* Reveal the ad slot only once AdSense reports a filled ad; otherwise keep it collapsed. */
  function watchAdFill(box) {
    var ins = box.querySelector("ins.adsbygoogle");
    if (!ins) return;
    var check = function () {
      var st = ins.getAttribute("data-ad-status");
      if (st === "filled") {
        box.classList.add("is-filled");
        box.classList.remove("is-collapsed");
        return true;
      }
      box.classList.remove("is-filled");
      if (st === "unfilled") box.classList.add("is-collapsed");
      return false;
    };
    check();
    try {
      var mo = new MutationObserver(function () { check(); });
      mo.observe(ins, { attributes: true, attributeFilter: ["data-ad-status", "style"] });
    } catch (_) {}
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (check() || tries > 40) clearInterval(timer);
    }, 500);
  }

  /* ---------- 5b. Lightweight privacy-friendly visit ping (no cookies, no personal data) ---------- */
  function pingVisit() {
    try {
      if (/^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname) || location.protocol === "file:") return;
      var url = cfg().workerBase + "/api/visit";
      var shared = "";
      try { shared = new URLSearchParams(location.search).get("s") ? "share" : ""; } catch (_) {}
      var body = JSON.stringify({ p: location.pathname.slice(0, 120), src: shared });
      if (navigator.sendBeacon) {
        try {
          if (navigator.sendBeacon(url, new Blob([body], { type: "text/plain;charset=UTF-8" }))) return;
        } catch (_) {}
      }
      if (global.fetch) {
        fetch(url, { method: "POST", body: body, keepalive: true, mode: "cors", headers: { "Content-Type": "text/plain;charset=UTF-8" } }).catch(function () {});
      }
    } catch (_) {}
  }

  /* ---------- 6. Sync UI & Auto-Init ---------- */
  function syncUI() {
    var unlocked = isUnlocked();
    var triggers = document.querySelectorAll(".wishora-pro-trigger");
    var label = unlocked
      ? tr("proActiveBtn", "👑 Wishora Pro Active")
      : tr("proBtn", "👑 Remove Watermark · ₹29");
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].textContent = label;
      triggers[i].classList.toggle("is-pro-active", unlocked);
    }
    applyModalTranslations(document.getElementById("wishora-pro-modal"));
    applyModalTranslations(document.getElementById("wishora-viral-cta"));
  }

  function bindAll() {
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".wishora-pro-trigger") : null;
      if (btn) {
        e.preventDefault();
        openModal();
      }
    });

    // Re-sync when user switches language
    document.addEventListener("click", function (e) {
      var lb = e.target && e.target.closest ? e.target.closest("[data-lang-btn]") : null;
      if (lb) setTimeout(syncUI, 60);
    });

    // Auto-show Viral CTA Bar if visitor arrived via a shared link (?s=... or ?reveal=...)
    try {
      var qp = new URLSearchParams(global.location.search);
      if (qp.get("s") || qp.get("reveal")) {
        setTimeout(showViralCta, 450);
      }
    } catch (_) {}

    syncUI();
    initAdSense();
    pingVisit();
  }

  global.WishoraDrawWatermark = drawWatermark;
  global.WishoraViralCta = { show: showViralCta };
  global.WishoraPro = {
    isUnlocked: isUnlocked,
    getStatus: function () {
      var p = readPass();
      var c = cfg();
      return {
        unlocked: !!p,
        expiresAt: p ? p.expiresAt : null,
        priceInr: c.proPriceInr,
        configured: !!c.razorpayKeyId
      };
    },
    openModal: openModal,
    closeModal: closeModal,
    startCheckout: startCheckout,
    syncUI: syncUI
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAll);
  } else {
    bindAll();
  }
})(window);
