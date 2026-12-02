// Edge Function: dipanggil dari browser (butuh login) untuk membuat pesanan + minta Snap token Midtrans.
// Kunci rahasia Midtrans (SERVER_KEY) tidak pernah ke browser: hanya dibaca di sini dari tabel
// payment_config lewat service_role. Jalankan: supabase functions deploy midtrans-create
// Env yang dibutuhkan (otomatis ada di Supabase): SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY.
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  try {
    const auth = req.headers.get("Authorization") ?? "";
    const anon = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: auth } },
    });
    const { data: userRes, error: userErr } = await anon.auth.getUser();
    if (userErr || !userRes?.user) return json({ error: "Belum masuk" }, 401);
    const user = userRes.user;

    const { kode } = await req.json();
    if (!kode || typeof kode !== "string") return json({ error: "kode wajib diisi" }, 400);

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: paket, error: paketErr } = await admin.from("paket_harga").select("produk,harga,nama").eq("kode", kode).single();
    if (paketErr || !paket) return json({ error: "Paket tidak dikenal" }, 404);

    const { data: cfg, error: cfgErr } = await admin.from("payment_config").select("server_key,client_key,mode").eq("id", 1).single();
    if (cfgErr || !cfg?.server_key) return json({ error: "Pembayaran belum dikonfigurasi. Hubungi admin." }, 503);

    const orderId = `KN-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    const { error: insErr } = await admin.from("pesanan").insert({
      id: orderId, user_id: user.id, kode, produk: paket.produk, harga: paket.harga,
    });
    if (insErr) return json({ error: "Gagal membuat pesanan" }, 500);

    const base = cfg.mode === "production" ? "https://app.midtrans.com" : "https://app.sandbox.midtrans.com";
    const authHeader = "Basic " + btoa(cfg.server_key + ":");
    const mtRes = await fetch(`${base}/snap/v1/transactions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: authHeader },
      body: JSON.stringify({
        transaction_details: { order_id: orderId, gross_amount: paket.harga },
        customer_details: { email: user.email, first_name: (user.user_metadata?.name || user.email || "").slice(0, 60) },
        enabled_payments: ["gopay", "other_qris"],
        item_details: [{ id: kode, price: paket.harga, quantity: 1, name: paket.nama }],
      }),
    });
    const mtData = await mtRes.json();
    if (!mtRes.ok || !mtData?.token) {
      await admin.from("pesanan").update({ status: "gagal" }).eq("id", orderId);
      return json({ error: mtData?.error_messages?.join(", ") || "Midtrans menolak transaksi" }, 502);
    }

    return json({ order_id: orderId, token: mtData.token, snap_js: `${base}/snap/snap.js`, client_key: cfg.client_key });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS } });
}
