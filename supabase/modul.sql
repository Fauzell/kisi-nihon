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
create policy modul_bab_baca on public.modul_bab for select to authenticated using (public.has_entitlement(produk));
