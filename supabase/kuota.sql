-- Jatah latihan kosakata harian per akun (angka terbesar yang pernah tercatat hari itu). Hanya lewat fungsi.
create table if not exists public.kuota_harian (
  user_id uuid not null references auth.users(id) on delete cascade,
  hari date not null,
  dipakai int not null check (dipakai between 0 and 100000),
  primary key (user_id, hari)
);
alter table public.kuota_harian enable row level security;
revoke all on public.kuota_harian from anon, authenticated;

create or replace function public.kuota_catat(p_hari date, p_n int) returns int
language plpgsql security definer set search_path = public as $$
declare hasil int;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_hari < (now() at time zone 'utc')::date - 1 or p_hari > (now() at time zone 'utc')::date + 1 then raise exception 'tanggal tidak valid'; end if;
  delete from public.kuota_harian where user_id = auth.uid() and hari < p_hari - 7;
  insert into public.kuota_harian (user_id, hari, dipakai) values (auth.uid(), p_hari, least(greatest(p_n, 0), 100000))
  on conflict (user_id, hari) do update set dipakai = greatest(public.kuota_harian.dipakai, excluded.dipakai)
  returning dipakai into hasil;
  return hasil;
end $$;

create or replace function public.kuota_ambil(p_hari date) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select dipakai from public.kuota_harian where user_id = auth.uid() and hari = p_hari), 0);
$$;

revoke all on function public.kuota_catat(date, int), public.kuota_ambil(date) from public, anon;
grant execute on function public.kuota_catat(date, int), public.kuota_ambil(date) to authenticated;
