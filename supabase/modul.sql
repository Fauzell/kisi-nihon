-- Materi modul berbayar: hanya terbaca oleh akun yang punya akses paketnya (tabel entitlements).
-- Isinya diisi dari konten/ dengan: node tools/seed-modul.mjs (lihat komentar di berkas itu).
create table if not exists public.modul_bab (
  bidang text not null,
  kode text not null,
  produk text not null,
  isi jsonb not null,
  diubah timestamptz not null default now(),
  primary key (bidang, kode)
);
alter table public.modul_bab enable row level security;
revoke all on public.modul_bab from anon, authenticated;
grant select on public.modul_bab to authenticated;
drop policy if exists modul_bab_baca on public.modul_bab;
create policy modul_bab_baca on public.modul_bab for select to authenticated using (public.has_entitlement(produk));

-- Coba gratis bergilir per minggu, khusus SSW (2 Des 2026, permintaan pemilik: JFT TIDAK PERNAH
-- punya coba gratis). 1 bidang bergilir tiap minggu (pekan UTC), hanya 1 bab pertamanya (Buku 1 ·
-- Bab 1) yang terbuka gratis minggu itu. Daftar bidang diambil otomatis dari modul_bab
-- (bidang <> 'JFT'), jadi bidang SSW baru ikut giliran tanpa ubah fungsi ini.
-- security definer + nullif: tanpa itu fungsi memanggil dirinya lewat RLS dan error "division by zero" saat belum ada bidang SSW,
-- yang membuat SEMUA pembacaan modul_bab gagal (3 Des 2026).
drop policy if exists modul_bab_gratis on public.modul_bab;
drop function if exists public.modul_gratis();
create or replace function public.modul_gratis_minggu()
returns table(bidang text, kode text) language sql stable security definer set search_path = public as $$
  with b as (
    select distinct bidang from public.modul_bab where bidang <> 'JFT' order by bidang
  ), pilih as (
    select bidang from b
    offset coalesce(mod(floor(extract(epoch from now()) / 604800)::bigint, nullif((select count(*) from b), 0)), 0)
    limit 1
  )
  select pilih.bidang, m.kode
  from pilih
  join lateral (
    select kode from public.modul_bab m where m.bidang = pilih.bidang order by m.kode limit 1
  ) m on true
$$;
drop policy if exists modul_bab_gratis_minggu on public.modul_bab;
create policy modul_bab_gratis_minggu on public.modul_bab for select to authenticated
  using (exists (select 1 from public.modul_gratis_minggu() g where g.bidang = modul_bab.bidang and g.kode = modul_bab.kode));
