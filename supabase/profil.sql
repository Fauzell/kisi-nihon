-- Data profil di server (Tahap 2): email, kemajuan belajar, lembar hasil terenkripsi.
-- PRASYARAT sekali: buat kunci enkripsi di Vault (tidak pernah terlihat siapa pun):
--   select vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'kisi_lembar_key', 'kunci lembar hasil');

alter table public.profiles add column if not exists email text;
update public.profiles p set email = u.email from auth.users u where u.id = p.id and p.email is null;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'), new.email);
  return new;
end $$;

-- kemajuan belajar (kunci 'modul'); hanya lewat fungsi, bukan akses tabel langsung
create table if not exists public.user_data (
  user_id uuid not null references auth.users(id) on delete cascade,
  kunci text not null check (kunci in ('modul', 'kosakata')),
  nilai jsonb not null check (jsonb_typeof(nilai) = 'object' and pg_column_size(nilai) <= 300000),
  diubah timestamptz not null default now(),
  primary key (user_id, kunci)
);
alter table public.user_data enable row level security;
revoke all on public.user_data from anon, authenticated;

create or replace function public.data_simpan(p_kunci text, p_nilai jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into public.user_data (user_id, kunci, nilai) values (auth.uid(), p_kunci, p_nilai)
  on conflict (user_id, kunci) do update set nilai = excluded.nilai, diubah = now();
end $$;

create or replace function public.data_ambil(p_kunci text) returns jsonb
language sql stable security definer set search_path = public as $$
  select nilai from public.user_data where user_id = auth.uid() and kunci = p_kunci;
$$;

-- lembar hasil (data pribadi sensitif): dienkripsi per baris, kunci di Vault
create table if not exists public.lembar (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data bytea not null,
  diubah timestamptz not null default now()
);
alter table public.lembar enable row level security;
revoke all on public.lembar from anon, authenticated;

create or replace function public.kunci_lembar() returns text
language plpgsql security definer set search_path = public as $$
declare k text;
begin
  select decrypted_secret into k from vault.decrypted_secrets where name = 'kisi_lembar_key';
  if k is null then raise exception 'kunci lembar belum dibuat'; end if;
  return k;
end $$;

create or replace function public.lembar_simpan(p jsonb) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p is null or p = '{}'::jsonb then
    delete from public.lembar where user_id = auth.uid();
    return;
  end if;
  if jsonb_typeof(p) <> 'object' or exists (
    select 1 from jsonb_each(p) e
    where e.key not in ('nama','negara','lahir','jk','lokasi')
       or jsonb_typeof(e.value) <> 'string' or char_length(e.value #>> '{}') > 100
  ) then raise exception 'bad data'; end if;
  insert into public.lembar (user_id, data) values (auth.uid(), pgp_sym_encrypt(p::text, public.kunci_lembar()))
  on conflict (user_id) do update set data = excluded.data, diubah = now();
end $$;

create or replace function public.lembar_ambil() returns jsonb
language plpgsql stable security definer set search_path = public, extensions as $$
declare d bytea;
begin
  select data into d from public.lembar where user_id = auth.uid();
  if d is null then return null; end if;
  return pgp_sym_decrypt(d, public.kunci_lembar())::jsonb;
end $$;

revoke all on function public.kunci_lembar() from public, anon, authenticated;
revoke all on function public.data_simpan(text, jsonb), public.data_ambil(text), public.lembar_simpan(jsonb), public.lembar_ambil() from public, anon;
grant execute on function public.data_simpan(text, jsonb), public.data_ambil(text), public.lembar_simpan(jsonb), public.lembar_ambil() to authenticated;
