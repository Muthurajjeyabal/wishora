/**
 * Wishora Share & Razorpay Payment Cloudflare Worker
 * Endpoints:
 *   POST /api/share                  -> Store 30-day shared greeting in env.WISHORA_SHARES KV
 *   GET  /api/share/:id              -> Fetch shared greeting JSON
 *   POST /api/payment/create-order   -> Create Razorpay Order (requires env.RAZORPAY_KEY_ID & env.RAZORPAY_KEY_SECRET)
 *   POST /api/payment/verify         -> Verify Razorpay HMAC-SHA256 signature & issue 30-day Pro Pass token
 */
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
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

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });
    const url = new URL(request.url);

    // 1. Share Link Endpoints (Cloudflare KV, 30-day TTL)
    if (request.method === "POST" && url.pathname === "/api/share") {
      try {
        const body = await request.json();
        const id = crypto.randomUUID().replace(/-/g, "").slice(0, 8);
        await env.WISHORA_SHARES.put(id, JSON.stringify(body), { expirationTtl: 30 * 86400 });
        return json({ id }, 200);
      } catch (err) {
        return json({ error: "share_store_failed" }, 400);
      }
    }

    if (request.method === "GET" && url.pathname.startsWith("/api/share/")) {
      const id = url.pathname.slice("/api/share/".length).trim();
      if (!/^[a-z0-9]{6,16}$/i.test(id)) return json({ error: "invalid_id" }, 400);
      const raw = await env.WISHORA_SHARES.get(id);
      if (!raw) return json({ error: "not_found" }, 404);
      return new Response(raw, { status: 200, headers: { "Content-Type": "application/json", ...CORS_HEADERS } });
    }

    // 2. Razorpay Create Order
    if (request.method === "POST" && url.pathname === "/api/payment/create-order") {
      if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
        return json({ error: "not_configured", message: "Razorpay keys not set yet." }, 503);
      }
      try {
        const body = await request.json().catch(() => ({}));
        const amountInr = Math.max(29, Math.min(999, Number(body.amountInr) || 29));
        const auth = btoa(env.RAZORPAY_KEY_ID + ":" + env.RAZORPAY_KEY_SECRET);
        const resp = await fetch("https://api.razorpay.com/v1/orders", {
          method: "POST",
          headers: {
            "Authorization": "Basic " + auth,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: amountInr * 100,
            currency: "INR",
            receipt: "wishora_" + Date.now(),
            notes: { product: "wishora_pro_30d" },
          }),
        });
        const order = await resp.json();
        if (!resp.ok) return json({ error: "razorpay_order_failed", detail: order }, 502);
        return json({ id: order.id, amount: order.amount, currency: order.currency }, 200);
      } catch (_) {
        return json({ error: "create_order_error" }, 500);
      }
    }

    // 3. Razorpay Signature Verification
    if (request.method === "POST" && url.pathname === "/api/payment/verify") {
      if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
        return json({ error: "not_configured", message: "Razorpay keys not set yet." }, 503);
      }
      try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json();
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
        const expiresAt = Date.now() + 30 * 86400000;
        const token = await hmacSha256Hex(env.RAZORPAY_KEY_SECRET, razorpay_payment_id + "|" + expiresAt);
        return json({ verified: true, token, expiresAt }, 200);
      } catch (_) {
        return json({ verified: false, error: "verify_error" }, 500);
      }
    }

    return json({ error: "not_found" }, 404);
  },
};
