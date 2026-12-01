-- KISI NIHON Tahap 2: akun, perangkat, akses paket. Jalankan sekali di Supabase > SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'user' check (role in ('user','editor','moderator','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_hash text not null,
  label text,
  active boolean not null default true,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  unique (user_id, device_hash)
);
create unique index if not exists devices_one_active on public.devices (user_id) where active;

create table if not exists public.device_transfers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  from_device uuid references public.devices(id),
  to_device uuid references public.devices(id),
  moved_at timestamptz not null default now()
);

create table if not exists public.entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product text not null,
  source text not null default 'admin' check (source in ('admin','payment')),
  granted_at timestamptz not null default now(),
  expires_at timestamptz,
  revoked_at timestamptz
);
create unique index if not exists entitlements_one_live on public.entitlements (user_id, product) where revoked_at is null;

create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor uuid,
  action text not null,
  target text,
  meta jsonb,
  at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.devices enable row level security;
alter table public.device_transfers enable row level security;
alter table public.entitlements enable row level security;
alter table public.audit_logs enable row level security;

create policy profiles_own_select on public.profiles for select using (id = auth.uid());
create policy profiles_own_update on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy devices_own_select on public.devices for select using (user_id = auth.uid());
create policy transfers_own_select on public.device_transfers for select using (user_id = auth.uid());
create policy entitlements_own_select on public.entitlements for select using (user_id = auth.uid());

revoke update on public.profiles from authenticated;
grant update (display_name) on public.profiles to authenticated;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'));
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.has_entitlement(p_product text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.entitlements
    where user_id = auth.uid() and product = p_product
      and revoked_at is null and (expires_at is null or expires_at > now())
  );
$$;

-- 1 akun = 1 perangkat aktif; pindah maksimal 1x per 30 hari. Hasil: 'ok' | 'moved' | 'blocked'.
create or replace function public.register_device(p_hash text, p_label text default null) returns text
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  cur public.devices;
  new_id uuid;
  last_move timestamptz;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  if p_hash is null or length(p_hash) < 16 then raise exception 'bad device'; end if;

  select * into cur from public.devices where user_id = uid and active;
  if not found then
    insert into public.devices (user_id, device_hash, label) values (uid, p_hash, p_label)
    on conflict (user_id, device_hash) do update set active = true, last_seen = now();
    return 'ok';
  end if;

  if cur.device_hash = p_hash then
    update public.devices set last_seen = now() where id = cur.id;
    return 'ok';
  end if;

  select max(moved_at) into last_move from public.device_transfers where user_id = uid;
  if last_move is not null and last_move > now() - interval '30 days' then
    return 'blocked';
  end if;

  update public.devices set active = false where id = cur.id;
  insert into public.devices (user_id, device_hash, label) values (uid, p_hash, p_label)
  on conflict (user_id, device_hash) do update set active = true, last_seen = now()
  returning id into new_id;
  insert into public.device_transfers (user_id, from_device, to_device) values (uid, cur.id, new_id);
  return 'moved';
end $$;

revoke all on function public.register_device(text, text) from public, anon;
revoke all on function public.has_entitlement(text) from public, anon;
grant execute on function public.register_device(text, text) to authenticated;
grant execute on function public.has_entitlement(text) to authenticated;
