-- Soal Simulasi JFT berbayar dikirim dari server (4 Des 2026, permintaan pemilik "kunci soal berbayar di server").
-- Jalankan setelah admin.sql (memakai has_entitlement). Aman diulang. Isi tabel dengan `node tools/seed-soal.mjs` di VPS.
--   soal_ambil(paket)          : soal TANPA kunci jawaban (a) dan pembahasan (e); hanya akun yang punya akses produk paket itu.
--   soal_kunci(paket, jawaban) : kunci dan pembahasan, dikirim setelah ujian selesai; maks. 3x per paket per 12 jam per akun.
-- Tabel tidak punya akses langsung dari browser. Pembeli tetap bisa menyalin soal setelah selesai: ini menutup unduhan
-- tanpa membeli, bukan kebocoran oleh pembeli.
create table if not exists public.soal_paket (
  paket text primary key check (paket ~ '^[a-z0-9-]{2,40}$'),
  produk text not null,
  soal jsonb not null check (jsonb_typeof(soal->'s') = 'array')
);
alter table public.soal_paket enable row level security;
revoke all on public.soal_paket from anon, authenticated;

create table if not exists public.soal_kunci_log (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  paket text not null,
  at timestamptz not null default now()
);
create index if not exists soal_kunci_log_user on public.soal_kunci_log (user_id, paket, at);
alter table public.soal_kunci_log enable row level security;
revoke all on public.soal_kunci_log from anon, authenticated;

create or replace function public.soal_ambil(p_paket text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v public.soal_paket;
begin
  select * into v from public.soal_paket where paket = p_paket;
  if not found then raise exception 'paket_tidak_ada'; end if;
  if auth.uid() is null or not public.has_entitlement(v.produk) then raise exception 'tidak_punya_akses'; end if;
  return jsonb_build_object(
    'n', v.soal->'n',
    's', (select coalesce(jsonb_agg(
           (select coalesce(jsonb_agg(q - 'a' - 'e' order by qi), '[]'::jsonb) from jsonb_array_elements(sesi) with ordinality as t(q, qi))
           order by si), '[]'::jsonb)
         from jsonb_array_elements(v.soal->'s') with ordinality as u(sesi, si)));
end $$;

create or replace function public.soal_kunci(p_paket text, p_jawaban jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v public.soal_paket;
begin
  select * into v from public.soal_paket where paket = p_paket;
  if not found then raise exception 'paket_tidak_ada'; end if;
  if auth.uid() is null or not public.has_entitlement(v.produk) then raise exception 'tidak_punya_akses'; end if;
  if p_jawaban is null or jsonb_typeof(p_jawaban) <> 'array' or jsonb_array_length(p_jawaban) = 0 then raise exception 'jawaban_kosong'; end if;
  if (select count(*) from public.soal_kunci_log where user_id = auth.uid() and paket = p_paket and at > now() - interval '12 hours') >= 3
  then raise exception 'terlalu_sering'; end if;
  insert into public.soal_kunci_log (user_id, paket) values (auth.uid(), p_paket);
  return jsonb_build_object(
    'a', (select coalesce(jsonb_agg((select coalesce(jsonb_agg(q->'a' order by qi), '[]'::jsonb) from jsonb_array_elements(sesi) with ordinality as t(q, qi)) order by si), '[]'::jsonb)
          from jsonb_array_elements(v.soal->'s') with ordinality as u(sesi, si)),
    'e', (select coalesce(jsonb_agg((select coalesce(jsonb_agg(coalesce(q->'e', '""'::jsonb) order by qi), '[]'::jsonb) from jsonb_array_elements(sesi) with ordinality as t(q, qi)) order by si), '[]'::jsonb)
          from jsonb_array_elements(v.soal->'s') with ordinality as u(sesi, si)));
end $$;

revoke all on function public.soal_ambil(text), public.soal_kunci(text, jsonb) from public, anon;
grant execute on function public.soal_ambil(text), public.soal_kunci(text, jsonb) to authenticated;
