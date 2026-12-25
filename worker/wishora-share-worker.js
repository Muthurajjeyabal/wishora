
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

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

function makeId(len = 8) {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  const buf = new Uint8Array(len);
  crypto.getRandomValues(buf);
  let out = "";
  for (let i = 0; i < len; i++) out += chars[buf[i] % chars.length];
  return out;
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: { ...CORS, "Access-Control-Max-Age": "86400" } });
    }

    if (request.method === "GET" && (path === "/" || path === "/health")) {
      return json({ ok: true, service: "wishora-share" });
    }

    if (request.method === "POST" && path === "/api/share") {
      const len = Number(request.headers.get("content-length") || 0);
      if (len > 450000) {
        return json({ error: "payload_too_large" }, 413);
      }
      const raw = await request.text();
      if (raw.length > 450000) {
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

      const photoDataUrl = typeof body.photoDataUrl === "string" && body.photoDataUrl.startsWith("data:image/") && body.photoDataUrl.length <= 360000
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
      };

      const id = makeId(8);
      await env.WISHORA_SHARES.put(id, JSON.stringify(record), {
        expirationTtl: 60 * 60 * 24 * 30,
      });

      const shareUrl = "https://wishora.jmrapps.com/?s=" + id + (record.reveal ? "&reveal=" + encodeURIComponent(record.reveal) : "");
      return json({ id, url: shareUrl });
    }

    if (request.method === "GET" && path.startsWith("/api/share/")) {
      const id = path.slice("/api/share/".length);
      if (!/^[a-z0-9]{6,16}$/i.test(id)) {
        return json({ error: "invalid_id" }, 400);
      }
      const val = await env.WISHORA_SHARES.get(id);
      if (!val) {
        return json({ error: "not_found" }, 404);
      }
      return new Response(val, {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=3600",
          ...CORS,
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
        if (expected !== razorpay_signature) {
          return json({ verified: false, error: "invalid_signature" }, 403);
        }
        const plan = resolvePlan(planId);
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
  },
};
