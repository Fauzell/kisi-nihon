-- Urutan bidang SSW terlaris untuk menu Latihan kosakata (15 Des 2026, keputusan pemilik "Pakai data penjualan").
-- Jalankan di SQL Editor Supabase setelah schema.sql dan pembayaran.sql. Aman dijalankan ulang.
-- Hanya mengirim kode bidang yang urut dari yang paling banyak dibeli, tanpa jumlah dan tanpa data pembeli,
-- karena pembeli tidak bisa membaca pembelian orang lain (RLS entitlements hanya milik sendiri).
-- Dihitung dari akses hasil pembayaran (source 'payment') yang belum dicabut; akses pemberian admin tidak dihitung.
create or replace function public.bidang_terlaris() returns text[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(product order by n desc, product), '{}')
  from (
    select product, count(distinct user_id) as n
    from public.entitlements
    where source = 'payment' and revoked_at is null and product like 'ssw:%'
    group by product
  ) t;
$$;

revoke all on function public.bidang_terlaris() from public;
grant execute on function public.bidang_terlaris() to anon, authenticated;
