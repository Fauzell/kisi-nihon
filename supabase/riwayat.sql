-- Riwayat skor Simulasi JFT per akun. Hanya jumlah benar dan persentase (bukan skor resmi).
create table if not exists public.riwayat_sim (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nomor text not null check (char_length(nomor) between 1 and 40),
  paket text not null check (char_length(paket) between 1 and 60),
  demo boolean not null default false,
  benar int not null check (benar >= 0),
  total int not null check (total between 1 and 200),
  bagian int[] not null default '{}' check (cardinality(bagian) <= 8),
  detik int not null check (detik between 0 and 36000),
  selesai timestamptz not null default now(),
  unique (user_id, nomor),
  check (benar <= total)
);
alter table public.riwayat_sim enable row level security;
revoke all on public.riwayat_sim from anon, authenticated;
grant select on public.riwayat_sim to authenticated;
create policy riwayat_milik on public.riwayat_sim for select to authenticated using (user_id = auth.uid());

create or replace function public.riwayat_simpan(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if (select count(*) from public.riwayat_sim where user_id = auth.uid()) >= 500 then raise exception 'riwayat penuh'; end if;
  insert into public.riwayat_sim (user_id, nomor, paket, demo, benar, total, bagian, detik)
  values (auth.uid(), p->>'nomor', p->>'paket', coalesce((p->>'demo')::boolean, false), (p->>'benar')::int, (p->>'total')::int,
          coalesce(array(select jsonb_array_elements_text(p->'bagian')::int), '{}'), (p->>'detik')::int)
  on conflict (user_id, nomor) do nothing;
end $$;
revoke all on function public.riwayat_simpan(jsonb) from public, anon;
grant execute on function public.riwayat_simpan(jsonb) to authenticated;
