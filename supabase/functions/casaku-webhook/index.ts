// Edge Function: Casaku memanggil ini otomatis begitu sebuah transaksi berstatus "paid".
// Daftarkan URL-nya di dashboard casaku.id (menu Webhook):
//   https://<project-ref>.supabase.co/functions/v1/casaku-webhook
// Jalankan: supabase functions deploy casaku-webhook --no-verify-jwt (wajib --no-verify-jwt, Casaku
// tidak kirim token Supabase; keasliannya dicek sendiri lewat header X-Casaku-Signature di bawah).
import { createClient } from "npm:@supabase/supabase-js@2";

Deno.serve(async (req) => {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("X-Casaku-Signature") ?? "";
    if (!signature) return new Response("missing signature", { status: 400 });

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: cfg } = await admin.from("payment_config").select("webhook_secret").eq("id", 1).single();
    if (!cfg?.webhook_secret) return new Response("not configured", { status: 503 });

    const expected = await hmacSha256Hex(rawBody, cfg.webhook_secret);
    if (!timingSafeEqual(expected, signature)) return new Response("invalid signature", { status: 403 });

    const body = JSON.parse(rawBody);
    const { transactionId, status } = body;
    if (!transactionId) return new Response("bad request", { status: 400 });

    if (status === "paid") {
      const { data: pesanan } = await admin.from("pesanan").select("id").eq("external_id", transactionId).eq("status", "pending").maybeSingle();
      if (pesanan) await admin.rpc("pesanan_lunasi", { p_id: pesanan.id });
    }
    // Casaku butuh 200 OK dalam 10 detik; badan respons tidak perlu diisi.
    return new Response("ok", { status: 200 });
  } catch (e) {
    return new Response(String(e), { status: 500 });
  }
});

async function hmacSha256Hex(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
