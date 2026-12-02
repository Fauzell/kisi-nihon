-- Pembayaran otomatis via Midtrans + QRIS (2 Des 2026, permintaan pemilik). Jalankan setelah admin.sql.
-- Kunci Midtrans TIDAK PERNAH masuk tabel yang bisa dibaca browser: payment_config tanpa policy sama
-- sekali (anon/authenticated tidak bisa baca/tulis), hanya lewat admin_set_payment_config() di bawah
-- (admin saja) atau service_role dari Edge Function (supabase/functions/).

-- Harga tiap kode paket/satuan (publik, bukan rahasia) + daftar produk (entitlements) yang didapat.
create table if not exists public.paket_harga (
  kode text primary key,
  produk text[] not null,
  harga int not null,
  nama text not null
);
alter table public.paket_harga enable row level security;
revoke all on public.paket_harga from anon, authenticated;
grant select on public.paket_harga to authenticated;
drop policy if exists paket_harga_baca on public.paket_harga;
create policy paket_harga_baca on public.paket_harga for select to authenticated using (true);
insert into public.paket_harga (kode, produk, harga, nama) values
  ('jft', array['jft'], 35000, 'JFT-Basic A2'),
  ('ssw:koukuu', array['ssw:koukuu'], 40000, '1 bidang SSW: Penerbangan'),
  ('ssw:jidousha', array['ssw:jidousha'], 40000, '1 bidang SSW: Perawatan Mobil'),
  ('paket1:koukuu', array['jft','ssw:koukuu'], 60000, 'JFT + 1 bidang SSW: Penerbangan'),
  ('paket1:jidousha', array['jft','ssw:jidousha'], 60000, 'JFT + 1 bidang SSW: Perawatan Mobil'),
  ('paket2', array['ssw:koukuu','ssw:jidousha'], 70000, '2 bidang SSW: Penerbangan dan Perawatan Mobil')
on conflict (kode) do update set produk = excluded.produk, harga = excluded.harga, nama = excluded.nama;

-- Pesanan: 1 baris per percobaan bayar. id = order_id yang dikirim ke Midtrans. Hanya Edge Function
-- (service_role) yang insert/update; pemilik akun hanya boleh membaca pesanannya sendiri.
create table if not exists public.pesanan (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kode text not null references public.paket_harga(kode),
  produk text[] not null,
  harga int not null,
  status text not null default 'pending' check (status in ('pending','paid','expired','gagal')),
  created_at timestamptz not null default now(),
  dibayar_at timestamptz
);
alter table public.pesanan enable row level security;
revoke all on public.pesanan from anon, authenticated;
grant select on public.pesanan to authenticated;
drop policy if exists pesanan_baca on public.pesanan;
create policy pesanan_baca on public.pesanan for select to authenticated using (user_id = auth.uid());

-- Konfigurasi Midtrans: diisi lewat form di panel admin, ditulis cuma lewat RPC ini (admin saja).
create table if not exists public.payment_config (
  id int primary key default 1,
  client_key text,
  server_key text,
  mode text not null default 'sandbox' check (mode in ('sandbox','production')),
  updated_at timestamptz not null default now(),
  constraint satu_baris check (id = 1)
);
alter table public.payment_config enable row level security;
revoke all on public.payment_config from anon, authenticated;
-- sengaja tanpa policy sama sekali: authenticated/anon tidak bisa baca atau tulis tabel ini langsung.

create or replace function public.admin_set_payment_config(p_client_key text, p_server_key text, p_mode text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.adalah_admin() then raise exception 'forbidden'; end if;
  if p_mode not in ('sandbox', 'production') then raise exception 'mode tidak dikenal'; end if;
  insert into public.payment_config (id, client_key, server_key, mode, updated_at)
  values (1, p_client_key, p_server_key, p_mode, now())
  on conflict (id) do update set client_key = excluded.client_key, server_key = excluded.server_key, mode = excluded.mode, updated_at = now();
  insert into public.audit_logs (actor, action, target, meta) values (auth.uid(), 'set_payment_config', null, jsonb_build_object('mode', p_mode));
end; $$;
revoke all on function public.admin_set_payment_config(text, text, text) from public, anon;

-- Admin lihat status pengaturan tanpa kunci rahasia ditampilkan utuh.
create or replace function public.admin_payment_config()
returns table(client_key text, mode text, ada_server_key boolean, updated_at timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not public.adalah_admin() then raise exception 'forbidden'; end if;
  return query select pc.client_key, pc.mode, pc.server_key is not null, pc.updated_at from public.payment_config pc where pc.id = 1;
end; $$;
revoke all on function public.admin_payment_config() from public, anon;

-- Webhook Midtrans memanggil ini (lewat service_role di Edge Function) begitu status "settlement"/"capture":
-- menandai pesanan lunas lalu memberi semua produk di dalamnya (bukan RPC publik, service_role saja).
create or replace function public.pesanan_lunasi(p_id text) returns void
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  select * into r from public.pesanan where id = p_id and status = 'pending';
  if r is null then return; end if;
  update public.pesanan set status = 'paid', dibayar_at = now() where id = p_id;
  insert into public.entitlements (user_id, product, source)
    select r.user_id, p, 'payment' from unnest(r.produk) as p
    on conflict (user_id, product) where revoked_at is null do nothing;
  insert into public.audit_logs (actor, action, target, meta) values (r.user_id, 'bayar_lunas', r.user_id::text, jsonb_build_object('pesanan', p_id, 'kode', r.kode));
end; $$;
revoke all on function public.pesanan_lunasi(text) from public, anon, authenticated;
