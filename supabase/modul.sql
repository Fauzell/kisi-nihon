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

-- Modul gratis minggu ini (1 Des 2026, permintaan pemilik): 1 bidang bergilir tiap minggu, 2 bab
-- tambahan terbuka gratis (di luar bab contoh yang sudah gratis selamanya). Bidang dan bab tetap,
-- hanya giliran minggunya yang berganti (pekan UTC, berganti tiap Senin 00:00 UTC).
create or replace function public.modul_gratis_minggu()
returns table(bidang text, kode text) language sql stable as $$
  select b, k from (values
    ('JFT', 'A2'), ('JFT', 'A3'),
    ('航空', 'A1'), ('航空', 'A2'),
    ('自動車整備', 'A1'), ('自動車整備', 'A2')
  ) as t(b, k)
  where b = (array['JFT', '航空', '自動車整備'])[1 + mod(floor(extract(epoch from now()) / 604800)::bigint, 3)]
$$;
drop policy if exists modul_bab_gratis_minggu on public.modul_bab;
create policy modul_bab_gratis_minggu on public.modul_bab for select to authenticated
  using (exists (select 1 from public.modul_gratis_minggu() g where g.bidang = modul_bab.bidang and g.kode = modul_bab.kode));
