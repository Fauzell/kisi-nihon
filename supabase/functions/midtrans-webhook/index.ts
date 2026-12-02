// Edge Function: Midtrans memanggil ini otomatis setiap status transaksi berubah (settlement, expire, dll).
// Daftarkan URL-nya di Midtrans Dashboard > Settings > Configuration > Payment Notification URL:
//   https://<project-ref>.supabase.co/functions/v1/midtrans-webhook
// Jalankan: supabase functions deploy midtrans-webhook --no-verify-jwt (wajib --no-verify-jwt, Midtrans
// tidak kirim token Supabase; keasliannya dicek sendiri lewat signature_key di bawah).
import { createClient } from "npm:@supabase/supabase-js@2";

Deno.serve(async (req) => {
  try {
    const body = await req.json();
    const { order_id, status_code, gross_amount, signature_key, transaction_status, fraud_status } = body;
    if (!order_id || !signature_key) return new Response("bad request", { status: 400 });

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: cfg } = await admin.from("payment_config").select("server_key").eq("id", 1).single();
    if (!cfg?.server_key) return new Response("not configured", { status: 503 });

    const expected = await sha512Hex(order_id + status_code + gross_amount + cfg.server_key);
    if (expected !== signature_key) return new Response("invalid signature", { status: 403 });

    if (transaction_status === "capture" || transaction_status === "settlement") {
      if (!fraud_status || fraud_status === "accept") {
        await admin.rpc("pesanan_lunasi", { p_id: order_id });
      }
    } else if (["expire", "cancel", "deny"].includes(transaction_status)) {
      await admin.from("pesanan").update({ status: transaction_status === "expire" ? "expired" : "gagal" }).eq("id", order_id).eq("status", "pending");
    }
    // Midtrans cukup butuh 200 OK; tidak perlu isi badan respons.
    return new Response("ok", { status: 200 });
  } catch (e) {
    return new Response(String(e), { status: 500 });
  }
});

async function sha512Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-512", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
