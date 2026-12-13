-- Pembayaran otomatis via Casaku + QRIS (2 Des 2026, permintaan pemilik). Jalankan setelah admin.sql.
-- CATATAN KEAMANAN UNTUK PEMILIK: Casaku bukan Penyelenggara Jasa Pembayaran (PJP) berlisensi Bank
-- Indonesia yang kami bisa pastikan; uang pembeli masuk ke QRIS/akun yang terdaftar di Casaku (bukan
-- langsung ke rekening KISI NIHON), dideteksi lewat aplikasi Android "listener". Risiko dana tergantung
-- kejujuran dan keberlangsungan Casaku. Pemilik sudah diberi tahu dan memilih tetap memakainya.
-- Kunci rahasia (License Key, Webhook Secret) TIDAK PERNAH masuk tabel yang bisa dibaca browser:
-- payment_config tanpa policy sama sekali, hanya lewat admin_set_payment_config()/admin_payment_config()
-- (admin saja) atau service_role dari Edge Function (supabase/functions/casaku-*).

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
  ('ssw:chikusan', array['ssw:chikusan'], 40000, '1 bidang SSW: Peternakan'),
  ('ssw:shukuhaku', array['ssw:shukuhaku'], 40000, '1 bidang SSW: Akomodasi'),
  ('ssw:nogyo', array['ssw:nogyo'], 40000, '1 bidang SSW: Pertanian'),
  ('ssw:inshoku', array['ssw:inshoku'], 40000, '1 bidang SSW: Pengolahan Makanan'),
  ('ssw:truk', array['ssw:truk'], 40000, '1 bidang SSW: Angkutan Truk'),
  ('ssw:kaigo', array['ssw:kaigo'], 40000, '1 bidang SSW: Perawatan Lansia'),
  ('ssw:manufaktur', array['ssw:manufaktur'], 40000, '1 bidang SSW: Manufaktur'),
  ('paket1:koukuu', array['jft','ssw:koukuu'], 60000, 'JFT + 1 bidang SSW: Penerbangan'),
  ('paket1:jidousha', array['jft','ssw:jidousha'], 60000, 'JFT + 1 bidang SSW: Perawatan Mobil'),
  ('paket1:chikusan', array['jft','ssw:chikusan'], 60000, 'JFT + 1 bidang SSW: Peternakan'),
  ('paket1:shukuhaku', array['jft','ssw:shukuhaku'], 60000, 'JFT + 1 bidang SSW: Akomodasi'),
  ('paket1:nogyo', array['jft','ssw:nogyo'], 60000, 'JFT + 1 bidang SSW: Pertanian'),
  ('paket1:inshoku', array['jft','ssw:inshoku'], 60000, 'JFT + 1 bidang SSW: Pengolahan Makanan'),
  ('paket1:truk', array['jft','ssw:truk'], 60000, 'JFT + 1 bidang SSW: Angkutan Truk'),
  ('paket1:kaigo', array['jft','ssw:kaigo'], 60000, 'JFT + 1 bidang SSW: Perawatan Lansia'),
  ('paket1:manufaktur', array['jft','ssw:manufaktur'], 60000, 'JFT + 1 bidang SSW: Manufaktur'),
  ('paket2', array['ssw:koukuu','ssw:jidousha'], 70000, '2 bidang SSW: Penerbangan dan Perawatan Mobil')
on conflict (kode) do update set produk = excluded.produk, harga = excluded.harga, nama = excluded.nama;

-- Paket 2 per pasangan bidang (13 Des 2026). Dulu 'paket2' selalu memberi Penerbangan + Perawatan Mobil, karena
-- tombolnya tidak meminta pilihan. Sekarang pembeli memilih bidang utama + cadangan, dan kodenya
-- 'paket2:<a>-<b>' (urutan a lalu b mengikuti daftar di bawah, sama dengan PF_BIDANG di web/index.html; 36 pasangan).
-- Baris 'paket2' lama tetap ada karena pesanan lama merujuknya; halaman tidak lagi mengirim kode itu.
insert into public.paket_harga (kode, produk, harga, nama)
select 'paket2:' || a.slug || '-' || b.slug, array['ssw:' || a.slug, 'ssw:' || b.slug], 70000,
       '2 bidang SSW: ' || a.nama || ' dan ' || b.nama
from (values (1,'koukuu','Penerbangan'),(2,'jidousha','Perawatan Mobil'),(3,'chikusan','Peternakan'),(4,'shukuhaku','Akomodasi'),
             (5,'nogyo','Pertanian'),(6,'inshoku','Pengolahan Makanan'),(7,'truk','Angkutan Truk'),(8,'kaigo','Perawatan Lansia'),(9,'manufaktur','Manufaktur')) as a(i, slug, nama)
join (values (1,'koukuu','Penerbangan'),(2,'jidousha','Perawatan Mobil'),(3,'chikusan','Peternakan'),(4,'shukuhaku','Akomodasi'),
             (5,'nogyo','Pertanian'),(6,'inshoku','Pengolahan Makanan'),(7,'truk','Angkutan Truk'),(8,'kaigo','Perawatan Lansia'),(9,'manufaktur','Manufaktur')) as b(i, slug, nama)
  on a.i < b.i
on conflict (kode) do update set produk = excluded.produk, harga = excluded.harga, nama = excluded.nama;

-- Pesanan: 1 baris per percobaan bayar. id = order_id kami sendiri; external_id = transactionId dari
-- Casaku (dipakai webhook untuk mencari baris ini, karena webhook Casaku tidak mengirim order_id kami).
-- Hanya Edge Function (service_role) yang insert/update; pemilik akun hanya boleh membaca pesanannya sendiri.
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
alter table public.pesanan add column if not exists external_id text;
alter table public.pesanan add column if not exists total_bayar int;
alter table public.pesanan enable row level security;
revoke all on public.pesanan from anon, authenticated;
grant select on public.pesanan to authenticated;
drop policy if exists pesanan_baca on public.pesanan;
create policy pesanan_baca on public.pesanan for select to authenticated using (user_id = auth.uid());
create unique index if not exists pesanan_external_id on public.pesanan (external_id) where external_id is not null;

-- Konfigurasi Casaku: diisi lewat form di panel admin, ditulis cuma lewat RPC ini (admin saja).
-- qr_id = UUID QRIS statis yang didaftarkan di dashboard casaku.id (menu QRIS).
-- dibuat ulang bila sebelumnya terpasang untuk gateway lain (kolomnya beda, aman: hanya kunci rahasia
-- yang hilang, harus diisi ulang lewat panel admin; tidak ada data pengguna di tabel ini)
drop table if exists public.payment_config;
create table public.payment_config (
  id int primary key default 1,
  license_key text,
  webhook_secret text,
  qr_id text,
  updated_at timestamptz not null default now(),
  constraint satu_baris check (id = 1)
);
alter table public.payment_config enable row level security;
revoke all on public.payment_config from anon, authenticated;
-- sengaja tanpa policy sama sekali: authenticated/anon tidak bisa baca atau tulis tabel ini langsung.

create or replace function public.admin_set_payment_config(p_license_key text, p_webhook_secret text, p_qr_id text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.adalah_admin() then raise exception 'forbidden'; end if;
  insert into public.payment_config (id, license_key, webhook_secret, qr_id, updated_at)
  values (1, p_license_key, p_webhook_secret, p_qr_id, now())
  on conflict (id) do update set license_key = excluded.license_key, webhook_secret = excluded.webhook_secret, qr_id = excluded.qr_id, updated_at = now();
  insert into public.audit_logs (actor, action, target, meta) values (auth.uid(), 'set_payment_config', null, '{}'::jsonb);
end; $$;
revoke all on function public.admin_set_payment_config(text, text, text) from public, anon;

-- Admin lihat status pengaturan tanpa kunci rahasia ditampilkan utuh.
create or replace function public.admin_payment_config()
returns table(qr_id text, ada_license_key boolean, ada_webhook_secret boolean, updated_at timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not public.adalah_admin() then raise exception 'forbidden'; end if;
  return query select pc.qr_id, pc.license_key is not null, pc.webhook_secret is not null, pc.updated_at from public.payment_config pc where pc.id = 1;
end; $$;
revoke all on function public.admin_payment_config() from public, anon;

-- Webhook Casaku memanggil ini (lewat service_role di Edge Function) begitu status "paid":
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

-- Dipanggil langsung dari browser (2 Des 2026, permintaan pemilik "pengguna bisa membatalkan
-- pemesanannya"): hanya boleh membatalkan pesanan milik sendiri yang masih 'pending'.
create or replace function public.pesanan_batalkan(p_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.pesanan set status = 'gagal' where id = p_id and user_id = auth.uid() and status = 'pending';
end; $$;
revoke all on function public.pesanan_batalkan(text) from public, anon;
grant execute on function public.pesanan_batalkan(text) to authenticated;

-- Dipanggil otomatis dari browser tiap kali Riwayat Pembayaran dibuka (2 Des 2026, permintaan pemilik
-- "pembayaran yg gagal akan terhapus setelah 30 hari"): hapus permanen pesanan gagal/kedaluwarsa milik
-- sendiri yang sudah lebih dari 30 hari. Pesanan lunas tidak pernah terhapus.
create or replace function public.pesanan_bersihkan() returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from public.pesanan where user_id = auth.uid() and status <> 'paid' and created_at < now() - interval '30 days';
end; $$;
revoke all on function public.pesanan_bersihkan() from public, anon;
grant execute on function public.pesanan_bersihkan() to authenticated;
