// Edge Function: dipanggil dari browser (butuh login) untuk membuat pesanan + minta kode QRIS ke Casaku.
// Kunci rahasia Casaku (License Key) tidak pernah ke browser: hanya dibaca di sini dari tabel
// payment_config lewat service_role. Jalankan: supabase functions deploy casaku-create
// Env yang dibutuhkan (otomatis ada di Supabase): SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY.
// Kode QR digambar di sini (server) jadi SVG, bukan di browser, supaya tidak perlu pustaka luar
// baru di CSP; dikirim ke klien sebagai data: URI (sudah diizinkan di img-src).
import { createClient } from "npm:@supabase/supabase-js@2";
import QRCode from "npm:qrcode@1.5.4";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, apikey",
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

    const { data: cfg, error: cfgErr } = await admin.from("payment_config").select("license_key,qr_id").eq("id", 1).single();
    if (cfgErr || !cfg?.license_key || !cfg?.qr_id) return json({ error: "Pembayaran belum dikonfigurasi. Hubungi admin." }, 503);

    const orderId = `KN-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    const { error: insErr } = await admin.from("pesanan").insert({
      id: orderId, user_id: user.id, kode, produk: paket.produk, harga: paket.harga,
    });
    if (insErr) return json({ error: "Gagal membuat pesanan" }, 500);

    const casakuRes = await fetch("https://api.casaku.id/api/generate/qris", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-license-key": cfg.license_key },
      body: JSON.stringify({
        id: cfg.qr_id, amount: paket.harga, useUniqueCode: true,
        packageIds: [kode], expiredInMinutes: 15, prefix: "KN",
      }),
    });
    const casakuData = await casakuRes.json();
    if (!casakuRes.ok || casakuRes.status !== 200 || !casakuData?.data?.qr_string) {
      await admin.from("pesanan").update({ status: "gagal" }).eq("id", orderId);
      if (casakuRes.status === 403) return json({ error: casakuData?.message || "Aplikasi listener Casaku sedang offline. Coba lagi nanti." }, 503);
      if (casakuRes.status === 429) return json({ error: "Terlalu banyak permintaan, coba lagi sebentar." }, 429);
      return json({ error: casakuData?.message || "Casaku menolak transaksi" }, 502);
    }
    const d = casakuData.data;
    await admin.from("pesanan").update({ external_id: d.transactionId, total_bayar: d.totalAmount }).eq("id", orderId);

    const qrSvg = await QRCode.toString(d.qr_string, { type: "svg", margin: 1 });
    return json({
      order_id: orderId,
      qr_svg: "data:image/svg+xml;base64," + btoa(qrSvg),
      total_amount: d.totalAmount,
      expired_in_minutes: d.expiredInMinutes,
    });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS } });
}
