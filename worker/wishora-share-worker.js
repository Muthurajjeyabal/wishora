
// Public read endpoints (share JSON / OG image) stay readable cross-origin; write endpoints only
// answer browser calls from the Wishora site itself.
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
const ALLOWED_WRITE_ORIGINS = new Set(["https://wishora.jmrapps.com"]);
const WRITE_PATHS = new Set(["/api/share", "/api/visit", "/api/payment/create-order", "/api/payment/verify"]);

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
};
const ROBOTS_HEADERS = { "X-Robots-Tag": "noindex, nofollow, noarchive" };
const ID_RE = /^[A-Za-z0-9_-]{6,32}$/;

function isWriteOriginAllowed(request) {
  const origin = request.headers.get("origin");
  // Non-browser clients send no Origin header and are not governed by CORS; browsers always send Origin on POST.
  if (!origin) return true;
  return ALLOWED_WRITE_ORIGINS.has(origin);
}

function writeCors(request) {
  const origin = request.headers.get("origin") || "";
  const h = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
  if (ALLOWED_WRITE_ORIGINS.has(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}

function harden(resp) {
  const headers = new Headers(resp.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!headers.has(k)) headers.set(k, v);
  return new Response(resp.body, { status: resp.status, statusText: resp.statusText, headers });
}

function redirectWith(location, extra) {
  return new Response(null, { status: 302, headers: { Location: location, ...extra } });
}

function timingSafeEqualStr(a, b) {
  a = String(a); b = String(b);
  const enc = new TextEncoder();
  const ab = enc.encode(a), bb = enc.encode(b);
  let diff = ab.length ^ bb.length;
  const n = Math.max(ab.length, bb.length);
  for (let i = 0; i < n; i++) diff |= (ab[i] || 0) ^ (bb[i] || 0);
  return diff === 0;
}

async function hmacSha256Hex(secret, message) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS, ...extraHeaders },
  });
}

// 16 URL-safe chars from a 64-symbol alphabet = 96 bits of cryptographic entropy (no modulo bias).
function makeId(len = 16) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const buf = new Uint8Array(len);
  crypto.getRandomValues(buf);
  let out = "";
  for (let i = 0; i < len; i++) out += chars[buf[i] & 63];
  return out;
}

async function makeUniqueId(env) {
  for (let i = 0; i < 5; i++) {
    const id = makeId(16);
    const existing = await env.WISHORA_SHARES.get(id);
    if (!existing) return id;
  }
  return makeId(24);
}

// Keep the host phone number out of public link-preview text.
function stripPhone(text, phone) {
  let out = String(text || "");
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length >= 7) {
    const tail = digits.slice(-10);
    const pat = tail.split("").join("[\\s().-]*");
    try { out = out.replace(new RegExp("\\+?[\\d\\s().-]*" + pat, "g"), " "); } catch (_) {}
  }
  return out.replace(/\s+/g, " ").trim();
}


// ---- Rich WhatsApp / social link preview helpers ----
const SITE_URL = "https://wishora.jmrapps.com/";
const WORKER_URL = "https://wishora-share.muthurajjeyabal.workers.dev";
const DEFAULT_OG_IMAGE = "https://wishora.jmrapps.com/assets/og-wishora.jpg";
const SHARE_TTL = 60 * 60 * 24 * 30;
const OG_MAX_BYTES = 200 * 1024;

function escHtml(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function cleanText(v, max) {
  if (typeof v !== "string") return "";
  return v.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

// Returns base64 payload (without prefix) if ogImg is a valid JPEG data URL <= 200KB, else null.
function validOgJpeg(ogImg) {
  if (typeof ogImg !== "string" || !ogImg.startsWith("data:image/jpeg;base64,")) return null;
  const b64 = ogImg.slice("data:image/jpeg;base64,".length).replace(/\s+/g, "");
  if (!b64 || !/^[A-Za-z0-9+/]+={0,2}$/.test(b64)) return null;
  const padding = b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0;
  const bytes = Math.floor(b64.length * 3 / 4) - padding;
  if (bytes <= 0 || bytes > OG_MAX_BYTES) return null;
  try {
    const head = atob(b64.slice(0, 8));
    if (!(head.charCodeAt(0) === 0xff && head.charCodeAt(1) === 0xd8)) return null;
  } catch (_) {
    return null;
  }
  return b64;
}

function isPreviewCrawler(ua) {
  return /WhatsApp|facebookexternalhit|Facebot|TelegramBot|Twitterbot|LinkedInBot|Slackbot|Discordbot|Pinterest|redditbot|SkypeUriPreview|Googlebot|bingbot|vkShare|Embedly|Iframely|W3C_Validator|preview/i.test(ua || "");
}

// 4. Lightweight privacy-friendly visit counter (no cookies, no IP/personal data stored)
function utcDay(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

async function readCount(env, key) {
  const v = await env.WISHORA_SHARES.get(key);
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

async function bumpCount(env, key, ttl) {
  const next = (await readCount(env, key)) + 1;
  await env.WISHORA_SHARES.put(key, String(next), ttl ? { expirationTtl: ttl } : undefined);
  return next;
}

async function handleRequest(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "GET" && path === "/robots.txt") {
      return new Response("User-agent: *\nDisallow: /\n", {
        status: 200,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", ...ROBOTS_HEADERS },
      });
    }

    if (request.method === "OPTIONS") {
      if (WRITE_PATHS.has(path)) {
        return new Response(null, { status: 204, headers: { ...writeCors(request), "Access-Control-Max-Age": "86400" } });
      }
      return new Response(null, { status: 204, headers: { ...CORS, "Access-Control-Max-Age": "86400" } });
    }

    if (request.method === "POST" && WRITE_PATHS.has(path) && !isWriteOriginAllowed(request)) {
      return json({ error: "origin_not_allowed" }, 403, writeCors(request));
    }

    if (request.method === "GET" && (path === "/" || path === "/health")) {
      return json({ ok: true, service: "wishora-share" });
    }

    if (request.method === "POST" && path === "/api/share") {
      const len = Number(request.headers.get("content-length") || 0);
      if (len > 760000) {
        return json({ error: "payload_too_large" }, 413);
      }
      const raw = await request.text();
      if (raw.length > 760000) {
        return json({ error: "payload_too_large" }, 413);
      }
      let body;
      try {
        body = JSON.parse(raw);
      } catch (_) {
        return json({ error: "invalid_json" }, 400);
      }
      if (!body || typeof body !== "object") {
        return json({ error: "invalid_payload" }, 400);
      }

      const photoDataUrl = typeof body.photoDataUrl === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(body.photoDataUrl) && body.photoDataUrl.length <= 360000
        ? body.photoDataUrl
        : null;

      const record = {
        v: 1,
        createdAt: Date.now(),
        template: typeof body.template === "string" ? body.template.slice(0, 80) : "",
        occasion: typeof body.occasion === "string" ? body.occasion.slice(0, 40) : "",
        name: typeof body.name === "string" ? body.name.slice(0, 120) : "",
        message: typeof body.message === "string" ? body.message.slice(0, 400) : "",
        date: typeof body.date === "string" ? body.date.slice(0, 80) : "",
        venue: typeof body.venue === "string" ? body.venue.slice(0, 160) : "",
        from: typeof body.from === "string" ? body.from.slice(0, 120) : "",
        lang: typeof body.lang === "string" ? body.lang.slice(0, 12) : "en",
        style: typeof body.style === "string" ? body.style.slice(0, 40) : "",
        font3d: typeof body.font3d === "string" ? body.font3d.slice(0, 40) : "",
        tiltMode: typeof body.tiltMode === "string" ? body.tiltMode.slice(0, 24) : "",
        reveal: typeof body.reveal === "string" ? body.reveal.slice(0, 24) : "",
        fantasyId: typeof body.fantasyId === "string" ? body.fantasyId.slice(0, 60) : "",
        noPhoto: !!body.noPhoto,
        inv: (body.inv && typeof body.inv === "object") ? {
          date: typeof body.inv.date === "string" ? body.inv.date.slice(0, 20) : "",
          time: typeof body.inv.time === "string" ? body.inv.time.slice(0, 16) : "",
          reception: typeof body.inv.reception === "string" ? body.inv.reception.slice(0, 120) : "",
          venue: typeof body.inv.venue === "string" ? body.inv.venue.slice(0, 180) : "",
          mapsUrl: (typeof body.inv.mapsUrl === "string" && /^https?:\/\//i.test(body.inv.mapsUrl.trim())) ? body.inv.mapsUrl.trim().slice(0, 320) : "",
          host: typeof body.inv.host === "string" ? body.inv.host.slice(0, 120) : "",
          phone: typeof body.inv.phone === "string" ? body.inv.phone.replace(/[^\d+\s()-]/g, "").slice(0, 24) : "",
        } : null,
        photoDataUrl,
        vcard: sanitizeVcard(body.vcard),
      };

      const ogTitle = cleanText(body.ogTitle, 140);
      const ogDesc = cleanText(body.ogDesc, 240);
      const ogB64 = validOgJpeg(body.ogImg);
      if (ogTitle) record.ogTitle = ogTitle;
      if (ogDesc) record.ogDesc = ogDesc;
      if (ogB64) record.hasOg = true;

      const id = await makeUniqueId(env);
      await env.WISHORA_SHARES.put(id, JSON.stringify(record), {
        expirationTtl: SHARE_TTL,
      });
      if (ogB64) {
        try {
          await env.WISHORA_SHARES.put("og:" + id, ogB64, { expirationTtl: SHARE_TTL });
        } catch (_) {}
      }

      const shareUrl = "https://wishora.jmrapps.com/?s=" + id + (record.reveal ? "&reveal=" + encodeURIComponent(record.reveal) : "");
      return json({ id, url: shareUrl, previewUrl: WORKER_URL + "/c/" + id, hasOg: !!ogB64 });
    }

    if (request.method === "GET" && path.startsWith("/api/share/")) {
      const id = path.slice("/api/share/".length);
      if (!ID_RE.test(id)) {
        return json({ error: "invalid_id" }, 400, ROBOTS_HEADERS);
      }
      const val = await env.WISHORA_SHARES.get(id);
      if (!val) {
        return json({ error: "not_found" }, 404, ROBOTS_HEADERS);
      }
      return new Response(val, {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "private, no-store",
          ...ROBOTS_HEADERS,
          ...CORS,
        },
      });
    }


    // Rich preview image: GET /og/:id.jpg (or /og/:id)
    if (request.method === "GET" && path.startsWith("/og/")) {
      let id = path.slice("/og/".length);
      if (id.toLowerCase().endsWith(".jpg")) id = id.slice(0, -4);
      const fallback = () => redirectWith(DEFAULT_OG_IMAGE, ROBOTS_HEADERS);
      if (!ID_RE.test(id)) return fallback();
      const b64 = await env.WISHORA_SHARES.get("og:" + id);
      if (!b64) return fallback();
      try {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new Response(bytes, {
          status: 200,
          headers: {
            "Content-Type": "image/jpeg",
            "Cache-Control": "private, no-store",
            ...ROBOTS_HEADERS,
            "Access-Control-Allow-Origin": "*",
          },
        });
      } catch (_) {
        return fallback();
      }
    }

    // Rich preview page: GET /c/:id  (crawlers read OG tags; browsers are redirected to the 3D card)
    if (request.method === "GET" && path.startsWith("/c/")) {
      const id = path.slice("/c/".length);
      const validId = ID_RE.test(id);
      let rec = null;
      if (validId) {
        try {
          const val = await env.WISHORA_SHARES.get(id);
          if (val) rec = JSON.parse(val);
        } catch (_) { rec = null; }
      }
      if (!rec) {
        return redirectWith(SITE_URL, ROBOTS_HEADERS);
      }
      const extra = new URLSearchParams();
      url.searchParams.forEach((v, k) => {
        if (/^(np|pz|px|py|mode)$/.test(k) && /^[\w.-]{0,24}$/.test(v)) extra.set(k, v);
      });
      const target = SITE_URL + "?s=" + encodeURIComponent(id) + "&reveal=tilt" + (extra.toString() ? "&" + extra.toString() : "");
      const previewUrl = WORKER_URL + "/c/" + encodeURIComponent(id);
      const name = cleanText(rec.name, 80);
      const hostPhone = rec.inv && typeof rec.inv === "object" ? rec.inv.phone : "";
      // Compact small-photo preview: short clean title + one short line of description.
      let title = stripPhone(cleanText(rec.ogTitle, 140), hostPhone).replace(/\s*✨\s*$/, "").trim();
      // Older shares stored "<Name> · <Card title> ✨": keep just the card title.
      if (name && title.indexOf(name + " · ") === 0) title = title.slice((name + " · ").length).trim();
      if (title.length > 60) title = title.slice(0, 60).trim();
      const safeTitle = title || "Wishora 3D Card";
      const desc = "Tap to open 3D Card ✨";
      const image = rec.hasOg ? WORKER_URL + "/og/" + encodeURIComponent(id) + ".jpg" : DEFAULT_OG_IMAGE;
      // 300x300 square thumbnail -> WhatsApp compact small-thumbnail layout.
      const imgW = rec.hasOg ? "300" : "1200";
      const imgH = rec.hasOg ? "300" : "630";
      const bot = isPreviewCrawler(request.headers.get("user-agent"));
      const t = escHtml(target);
      const html = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n" +
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
        "<meta name=\"robots\" content=\"noindex, nofollow, noarchive\">\n" +
        "<meta name=\"referrer\" content=\"no-referrer\">\n" +
        "<title>" + escHtml(safeTitle) + "</title>\n" +
        "<meta name=\"description\" content=\"" + escHtml(desc) + "\">\n" +
        "<meta property=\"og:type\" content=\"website\">\n" +
        "<meta property=\"og:site_name\" content=\"Wishora by JMR Apps\">\n" +
        "<meta property=\"og:title\" content=\"" + escHtml(safeTitle) + "\">\n" +
        "<meta property=\"og:description\" content=\"" + escHtml(desc) + "\">\n" +
        "<meta property=\"og:image\" content=\"" + escHtml(image) + "\">\n" +
        "<meta property=\"og:image:secure_url\" content=\"" + escHtml(image) + "\">\n" +
        "<meta property=\"og:image:type\" content=\"image/jpeg\">\n" +
        "<meta property=\"og:image:width\" content=\"" + imgW + "\">\n" +
        "<meta property=\"og:image:height\" content=\"" + imgH + "\">\n" +
        "<meta property=\"og:image:alt\" content=\"" + escHtml(safeTitle) + "\">\n" +
        "<meta property=\"og:url\" content=\"" + escHtml(previewUrl) + "\">\n" +
        "<meta name=\"twitter:card\" content=\"" + (rec.hasOg ? "summary" : "summary_large_image") + "\">\n" +
        "<meta name=\"twitter:title\" content=\"" + escHtml(safeTitle) + "\">\n" +
        "<meta name=\"twitter:description\" content=\"" + escHtml(desc) + "\">\n" +
        "<meta name=\"twitter:image\" content=\"" + escHtml(image) + "\">\n" +
        "<link rel=\"canonical\" href=\"" + t + "\">\n" +
        (bot ? "" : "<meta http-equiv=\"refresh\" content=\"0;url=" + t + "\">\n") +
        "<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#140b22;color:#ffe9b0;font-family:system-ui,sans-serif;text-align:center}a{display:inline-block;margin-top:14px;padding:12px 22px;border-radius:999px;background:linear-gradient(135deg,#f6d98a,#c9973a);color:#2a1a05;font-weight:800;text-decoration:none}</style>\n" +
        "</head>\n<body>\n<main><div>" + escHtml(safeTitle) + "</div><a href=\"" + t + "\">✨ Open Interactive 3D Card</a></main>\n</body>\n</html>\n";
      return new Response(html, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "private, no-store",
          ...ROBOTS_HEADERS,
          "Content-Security-Policy": "default-src 'none'; img-src 'self' https://wishora.jmrapps.com https://wishora-share.muthurajjeyabal.workers.dev data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        },
      });
    }

    // 4. Visit counter
    if (request.method === "POST" && path === "/api/visit") {
      try {
        const day = utcDay();
        // Keep daily keys ~400 days so history stays small.
        const [today, total] = await Promise.all([
          bumpCount(env, "stats:visits:" + day, 60 * 60 * 24 * 400),
          bumpCount(env, "stats:visits:total"),
        ]);
        return json({ ok: true, day, today, total }, 200, { "Cache-Control": "no-store" });
      } catch (_) {
        return json({ ok: false, error: "visit_error" }, 200, { "Cache-Control": "no-store" });
      }
    }

    if (request.method === "GET" && path === "/api/stats") {
      try {
        const day = utcDay();
        const y = new Date(Date.now() - 86400000);
        const [today, yesterday, total] = await Promise.all([
          readCount(env, "stats:visits:" + day),
          readCount(env, "stats:visits:" + utcDay(y)),
          readCount(env, "stats:visits:total"),
        ]);
        return json({ ok: true, day, timezone: "UTC", today, yesterday, total }, 200, { "Cache-Control": "no-store" });
      } catch (_) {
        return json({ ok: false, error: "stats_error" }, 500, { "Cache-Control": "no-store" });
      }
    }

    // Authoritative server-side Pro Combo Plans (prevents client price tampering)
    const PRO_PLANS = {
      single_29: {
        id: "single_29",
        amountInr: 29,
        amountPaise: 2900,
        credits: 1,
        unlimited: false,
        durationDays: 30,
        label: "Single Pro Card",
      },
      festival_99: {
        id: "festival_99",
        amountInr: 99,
        amountPaise: 9900,
        credits: 10,
        unlimited: false,
        durationDays: 90,
        label: "Festival Pack (10 Cards)",
      },
      wedding_149: {
        id: "wedding_149",
        amountInr: 149,
        amountPaise: 14900,
        credits: 999,
        unlimited: true,
        durationDays: 365,
        label: "Wedding & Event Full Suite",
      },
    };

    function resolvePlan(rawPlanId) {
      if (typeof rawPlanId === "string" && PRO_PLANS[rawPlanId]) {
        return PRO_PLANS[rawPlanId];
      }
      return PRO_PLANS.single_29;
    }

    // 2. Razorpay Create Order
    if (request.method === "POST" && path === "/api/payment/create-order") {
      if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
        return json({ error: "not_configured", message: "Razorpay keys not set yet." }, 503);
      }
      try {
        const body = await request.json().catch(() => ({}));
        const plan = resolvePlan(body.planId);
        const auth = btoa(env.RAZORPAY_KEY_ID + ":" + env.RAZORPAY_KEY_SECRET);
        const resp = await fetch("https://api.razorpay.com/v1/orders", {
          method: "POST",
          headers: {
            "Authorization": "Basic " + auth,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: plan.amountPaise,
            currency: "INR",
            receipt: "wishora_" + plan.id + "_" + Date.now(),
            notes: { product: "wishora_" + plan.id, planId: plan.id },
          }),
        });
        const order = await resp.json();
        if (!resp.ok) return json({ error: "razorpay_order_failed", detail: order }, 502);
        return json({
          id: order.id,
          amount: order.amount,
          currency: order.currency,
          planId: plan.id,
          amountInr: plan.amountInr,
          credits: plan.credits,
          unlimited: plan.unlimited,
          durationDays: plan.durationDays,
          label: plan.label,
        }, 200);
      } catch (_) {
        return json({ error: "create_order_error" }, 500);
      }
    }

    // 3. Razorpay Signature Verification
    if (request.method === "POST" && path === "/api/payment/verify") {
      if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
        return json({ error: "not_configured", message: "Razorpay keys not set yet." }, 503);
      }
      try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planId } = await request.json();
        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
          return json({ verified: false, error: "missing_fields" }, 400);
        }
        const expected = await hmacSha256Hex(
          env.RAZORPAY_KEY_SECRET,
          razorpay_order_id + "|" + razorpay_payment_id
        );
        if (!timingSafeEqualStr(expected, String(razorpay_signature).toLowerCase())) {
          return json({ verified: false, error: "invalid_signature" }, 403);
        }
        // Bind the unlocked plan to what was actually paid: read the order back from Razorpay
        // (amount + notes.planId were set server-side at order creation) instead of trusting client planId.
        if (!/^order_[A-Za-z0-9]{6,40}$/.test(String(razorpay_order_id)) || !/^pay_[A-Za-z0-9]{6,40}$/.test(String(razorpay_payment_id))) {
          return json({ verified: false, error: "invalid_ids" }, 400);
        }
        const auth = btoa(env.RAZORPAY_KEY_ID + ":" + env.RAZORPAY_KEY_SECRET);
        const [orderResp, payResp] = await Promise.all([
          fetch("https://api.razorpay.com/v1/orders/" + encodeURIComponent(razorpay_order_id), { headers: { "Authorization": "Basic " + auth } }),
          fetch("https://api.razorpay.com/v1/payments/" + encodeURIComponent(razorpay_payment_id), { headers: { "Authorization": "Basic " + auth } }),
        ]);
        if (!orderResp.ok || !payResp.ok) {
          return json({ verified: false, error: "order_lookup_failed" }, 502);
        }
        const order = await orderResp.json();
        const payment = await payResp.json();
        if (!payment || payment.order_id !== razorpay_order_id || !/^(captured|authorized)$/.test(String(payment.status || ""))) {
          return json({ verified: false, error: "payment_not_completed" }, 403);
        }
        const paidPlanId = order && order.notes && typeof order.notes.planId === "string" ? order.notes.planId : "";
        let plan = PRO_PLANS[paidPlanId] || null;
        if (!plan) {
          plan = Object.values(PRO_PLANS).find((p) => p.amountPaise === Number(order && order.amount)) || null;
        }
        if (!plan || Number(order.amount) !== plan.amountPaise || Number(payment.amount) !== plan.amountPaise) {
          return json({ verified: false, error: "plan_mismatch" }, 403);
        }
        const expiresAt = Date.now() + plan.durationDays * 86400000;
        const token = await hmacSha256Hex(
          env.RAZORPAY_KEY_SECRET,
          razorpay_payment_id + "|" + plan.id + "|" + expiresAt
        );
        return json({
          verified: true,
          token,
          expiresAt,
          planId: plan.id,
          amountInr: plan.amountInr,
          credits: plan.credits,
          unlimited: plan.unlimited,
          durationDays: plan.durationDays,
          label: plan.label,
        }, 200);
      } catch (_) {
        return json({ verified: false, error: "verify_error" }, 500);
      }
    }
    return json({ error: "not_found" }, 404);
}


// Smart Visiting Card fields. Web links are kept only when they are http(s); handles are kept as typed.
function vcStr(v, max) {
  return typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";
}
function vcHttp(v) {
  const s = vcStr(v, 400);
  return /^https?:\/\//i.test(s) ? s : "";
}
function vcPhone(v) {
  return vcStr(v, 24).replace(/[^\d+\s()-]/g, "");
}
function vcSocial(v) {
  const s = vcStr(v, 200);
  if (/^[a-z][a-z0-9+.-]*:/i.test(s) && !/^https?:\/\//i.test(s)) return "";
  return s;
}
function sanitizeVcard(v) {
  if (!v || typeof v !== "object") return null;
  const src = Array.isArray(v.services) ? v.services : [];
  const services = [];
  for (let i = 0; i < 4; i++) {
    const it = src[i] && typeof src[i] === "object" ? src[i] : {};
    const rawUrl = vcStr(it.url, 400);
    services.push({
      title: vcStr(it.title, 80),
      subtitle: vcStr(it.subtitle, 120),
      url: vcHttp(rawUrl) || (/^[a-z][a-z0-9+.-]*:/i.test(rawUrl) ? "" : rawUrl),
    });
  }
  return {
    name: vcStr(v.name, 120),
    tagline: vcStr(v.tagline, 120),
    phone: vcPhone(v.phone),
    whatsapp: vcPhone(v.whatsapp),
    website: vcSocial(v.website).slice(0, 300),
    maps: vcSocial(v.maps).slice(0, 300),
    services,
    youtube: vcSocial(v.youtube),
    instagram: vcSocial(v.instagram),
    facebook: vcSocial(v.facebook),
    linkedin: vcSocial(v.linkedin),
  };
}

export default {
  async fetch(request, env) {
    const out = harden(await handleRequest(request, env));
    const path = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
    if (WRITE_PATHS.has(path)) {
      const headers = new Headers(out.headers);
      headers.delete("Access-Control-Allow-Origin");
      for (const [k, v] of Object.entries(writeCors(request))) headers.set(k, v);
      return new Response(out.body, { status: out.status, statusText: out.statusText, headers });
    }
    return out;
  },
};
