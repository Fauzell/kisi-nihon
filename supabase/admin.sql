-- Panel admin: peran admin + verifikasi dua langkah (aal2), peringatan dua tahap dan blokir, monitoring, log tindakan.
-- Menggantikan fungsi register_device dan has_entitlement dari schema.sql (menambah pemeriksaan akun diblokir dan pencatatan peristiwa).
-- Jalankan SETELAH schema.sql, profil.sql, riwayat.sql, kuota.sql.

alter table public.profiles add column if not exists status text not null default 'aktif' check (status in ('aktif', 'peringatan', 'blokir'));

create table if not exists public.pelanggaran (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  jenis text not null check (jenis in ('peringatan', 'blokir', 'pulihkan')),
  alasan text not null check (char_length(alasan) between 1 and 300),
  oleh uuid,
  dibaca boolean not null default false,
  dibuat timestamptz not null default now()
);
create table if not exists public.peristiwa (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  jenis text not null check (jenis in ('perangkat_pindah', 'perangkat_ditolak')),
  waktu timestamptz not null default now()
);
create index if not exists peristiwa_user_waktu on public.peristiwa (user_id, waktu);
alter table public.pelanggaran enable row level security;
alter table public.peristiwa enable row level security;
revoke all on public.pelanggaran, public.peristiwa from anon, authenticated;

create or replace function public.akun_ok() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select status <> 'blokir' from public.profiles where id = auth.uid()), false);
$$;

-- daftar produk yang dijual (satu-satunya tempat; perbarui saat produk bertambah)
create or replace function public.produk_daftar() returns text[]
language sql immutable as $$ select array['jft', 'ssw:koukuu', 'ssw:jidousha', 'ssw:chikusan', 'ssw:shukuhaku', 'ssw:nogyo', 'ssw:inshoku', 'ssw:truk', 'ssw:kaigo', 'ssw:manufaktur']::text[] $$;

-- admin boleh meninjau situs sebagai pengguna 'berbayar' (semua paket, bawaan) atau 'gratis' (hanya paket milik akunnya sendiri)
create table if not exists public.admin_mode (
  user_id uuid primary key references auth.users(id) on delete cascade,
  mode text not null check (mode in ('berbayar', 'gratis'))
);
alter table public.admin_mode enable row level security;
revoke all on public.admin_mode from anon, authenticated;

create or replace function public.admin_peran() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select role = 'admin' from public.profiles where id = auth.uid()), false);
$$;
create or replace function public.admin_mode_ambil() returns text
language sql stable security definer set search_path = public as $$
  select case when public.admin_peran() then coalesce((select mode from public.admin_mode where user_id = auth.uid()), 'berbayar') end;
$$;
create or replace function public.admin_mode_set(p_mode text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.admin_peran() then raise exception 'forbidden'; end if;
  if p_mode not in ('berbayar', 'gratis') then raise exception 'mode tidak dikenal'; end if;
  insert into public.admin_mode (user_id, mode) values (auth.uid(), p_mode)
  on conflict (user_id) do update set mode = excluded.mode;
end $$;

-- Mode tinjau 'gratis' (16 Des 2026): admin diperlakukan seperti pengguna biasa, jadi hanya paket yang memang
-- diberikan ke akunnya sendiri (entitlements) yang terbuka. Dulu mode gratis selalu tanpa paket, sehingga akses yang
-- diberikan admin ke akunnya sendiri lewat panel tidak pernah terbuka. Mode 'berbayar' tetap membuka semua produk.
create or replace function public.admin_semua_produk() returns boolean
language sql stable security definer set search_path = public as $$
  select public.admin_peran() and coalesce((select mode from public.admin_mode where user_id = auth.uid()), 'berbayar') = 'berbayar';
$$;

create or replace function public.has_entitlement(p_product text) returns boolean
language sql stable security definer set search_path = public as $$
  select public.akun_ok() and case
    when public.admin_semua_produk() then p_product = any (public.produk_daftar())
    else exists (
      select 1 from public.entitlements
      where user_id = auth.uid() and product = p_product
        and revoked_at is null and (expires_at is null or expires_at > now()))
  end;
$$;

-- daftar akses akun ini untuk tampilan (admin mengikuti mode tinjau; mode gratis = paket akunnya sendiri)
create or replace function public.akses_saya() returns text[]
language sql stable security definer set search_path = public as $$
  select case
    when not public.akun_ok() then '{}'::text[]
    when public.admin_semua_produk() then public.produk_daftar()
    else coalesce((select array_agg(product order by product) from public.entitlements
                   where user_id = auth.uid() and revoked_at is null and (expires_at is null or expires_at > now())), '{}'::text[])
  end;
$$;

-- Satu sesi aktif (keputusan pemilik 14 Des 2026, menggantikan "pindah 1x per 30 hari"):
-- login baru (p_masuk = true) mengambil alih dan sesi di perangkat lama keluar sendiri (p_masuk = false -> 'keluar').
-- Pindah dibatasi perangkat_batas_harian() kali per 24 jam; lewat batas -> 'blocked'.
create or replace function public.perangkat_batas_harian() returns int
language sql immutable as $$ select 2 $$;

drop function if exists public.register_device(text, text);
create or replace function public.register_device(p_hash text, p_label text default null, p_masuk boolean default true) returns text
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  cur public.devices;
  new_id uuid;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  if p_hash is null or length(p_hash) < 16 then raise exception 'bad device'; end if;
  if not public.akun_ok() then return 'diblokir'; end if;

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

  -- perangkat lain sedang aktif: sesi lama (bukan login baru) keluar, perangkat baru yang menang
  if not coalesce(p_masuk, true) then return 'keluar'; end if;

  if (select count(*) from public.device_transfers where user_id = uid and moved_at > now() - interval '1 day') >= public.perangkat_batas_harian() then
    insert into public.peristiwa (user_id, jenis) values (uid, 'perangkat_ditolak');
    return 'blocked';
  end if;

  update public.devices set active = false where id = cur.id;
  insert into public.devices (user_id, device_hash, label) values (uid, p_hash, p_label)
  on conflict (user_id, device_hash) do update set active = true, last_seen = now()
  returning id into new_id;
  insert into public.device_transfers (user_id, from_device, to_device) values (uid, cur.id, new_id);
  insert into public.peristiwa (user_id, jenis) values (uid, 'perangkat_pindah');
  return 'moved';
end $$;

-- kapan boleh pindah lagi setelah batas harian habis (untuk pesan blokir); null = boleh sekarang
create or replace function public.perangkat_boleh_pindah() returns timestamptz
language sql stable security definer set search_path = public as $$
  select moved_at + interval '1 day' from public.device_transfers
  where user_id = auth.uid() and moved_at > now() - interval '1 day'
  order by moved_at desc offset public.perangkat_batas_harian() - 1 limit 1;
$$;

-- status akun untuk pengguna sendiri (peringatan yang belum dibaca)
create or replace function public.akun_status() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'status', (select status from public.profiles where id = auth.uid()),
    'pesan', (select alasan from public.pelanggaran where user_id = auth.uid() and jenis = 'peringatan' and not dibaca order by dibuat desc limit 1));
$$;
create or replace function public.akun_peringatan_baca() returns void
language sql security definer set search_path = public as $$
  update public.pelanggaran set dibaca = true where user_id = auth.uid() and jenis = 'peringatan' and not dibaca;
$$;

-- admin: peran admin DAN sesi aal2 (verifikasi dua langkah selesai) DAN kode TOTP diverifikasi < 12 jam lalu
create or replace function public.adalah_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select role = 'admin' from public.profiles where id = auth.uid()), false)
     and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
     -- kode autentikator harus diverifikasi dalam 12 jam terakhir (membatasi sesi yang tersimpan di browser)
     and exists (select 1 from jsonb_array_elements(coalesce(auth.jwt() -> 'amr', '[]'::jsonb)) a
                 where a ->> 'method' = 'totp' and (a ->> 'timestamp')::bigint > extract(epoch from now())::bigint - 43200);
$$;
create or replace function public.perlu_admin() returns void
language plpgsql stable security definer set search_path = public as $$
begin if not public.adalah_admin() then raise exception 'forbidden'; end if; end $$;

create or replace function public.admin_catat(p_aksi text, p_target text, p_meta jsonb default null) returns void
language sql security definer set search_path = public as $$
  insert into public.audit_logs (actor, action, target, meta) values (auth.uid(), p_aksi, p_target, p_meta);
$$;

create or replace function public.admin_ringkasan() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r jsonb;
begin
  perform public.perlu_admin();
  select jsonb_build_object(
    'pengguna', (select count(*) from public.profiles),
    'baru_7h', (select count(*) from public.profiles where created_at >= now() - interval '7 days'),
    'aktif_24j', (select count(distinct user_id) from public.devices where last_seen >= now() - interval '1 day'),
    'aktif_7h', (select count(distinct user_id) from public.devices where last_seen >= now() - interval '7 days'),
    'peringatan', (select count(*) from public.profiles where status = 'peringatan'),
    'blokir', (select count(*) from public.profiles where status = 'blokir'),
    'akses', coalesce((select jsonb_object_agg(product, n) from (select product, count(*) n from public.entitlements where revoked_at is null group by product) x), '{}'::jsonb),
    'pembeli', (select count(distinct user_id) from public.entitlements where revoked_at is null),
    'belajar', jsonb_build_object(
      'pengguna_kosakata', (select count(*) from public.user_data where kunci = 'kosakata'),
      'pengguna_modul', (select count(*) from public.user_data where kunci = 'modul'),
      'simulasi_7h', (select count(*) from public.riwayat_sim where selesai >= now() - interval '7 days' and not demo),
      'demo_7h', (select count(*) from public.riwayat_sim where selesai >= now() - interval '7 days' and demo),
      'rata_persen_simulasi', (select round(avg(benar * 100.0 / total)) from public.riwayat_sim where not demo)
    ),
    'mencurigakan', (select count(distinct user_id) from public.admin_mencurigakan_dalam())
  ) into r;
  return r;
end $$;

-- daftar tanda mencurigakan (dipakai ringkasan dan layar admin)
create or replace function public.admin_mencurigakan_dalam() returns table (user_id uuid, alasan text)
language sql stable security definer set search_path = public as $$
  select user_id, 'pindah atau ditolak ' || count(*) || 'x dalam 30 hari' from public.peristiwa where waktu >= now() - interval '30 days' group by user_id having count(*) >= 3
  union all
  select d.user_id, 'perangkat dipakai ' || s.n || ' akun' from public.devices d
    join (select device_hash, count(distinct user_id) n from public.devices group by device_hash having count(distinct user_id) > 1) s using (device_hash);
$$;
create or replace function public.admin_mencurigakan() returns table (user_id uuid, email text, alasan text)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  return query select m.user_id, p.email, string_agg(distinct m.alasan, '; ') from public.admin_mencurigakan_dalam() m join public.profiles p on p.id = m.user_id group by m.user_id, p.email order by 2;
end $$;

create or replace function public.admin_cari(p_q text default '') returns table (id uuid, email text, nama text, status text, dibuat timestamptz, terakhir timestamptz, akses text[])
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  return query
    select p.id, p.email, p.display_name, p.status, p.created_at,
           (select max(d.last_seen) from public.devices d where d.user_id = p.id),
           coalesce((select array_agg(e.product order by e.product) from public.entitlements e where e.user_id = p.id and e.revoked_at is null), '{}')
    from public.profiles p
    where coalesce(p_q, '') = '' or p.email ilike '%' || p_q || '%' or p.display_name ilike '%' || p_q || '%'
    order by p.created_at desc limit 20;
end $$;

create or replace function public.admin_pengguna(p_id uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r jsonb;
begin
  perform public.perlu_admin();
  perform public.admin_catat('lihat_pengguna', p_id::text);
  select jsonb_build_object(
    'profil', (select jsonb_build_object('email', email, 'nama', display_name, 'status', status, 'dibuat', created_at) from public.profiles where id = p_id),
    'perangkat', coalesce((select jsonb_agg(jsonb_build_object('label', label, 'aktif', active, 'pertama', first_seen, 'terakhir', last_seen) order by last_seen desc) from public.devices where user_id = p_id), '[]'::jsonb),
    'pindah_30h', (select count(*) from public.device_transfers where user_id = p_id and moved_at >= now() - interval '30 days'),
    'ditolak_30h', (select count(*) from public.peristiwa where user_id = p_id and jenis = 'perangkat_ditolak' and waktu >= now() - interval '30 days'),
    'ditolak_24j', (select count(*) from public.peristiwa where user_id = p_id and jenis = 'perangkat_ditolak' and waktu >= now() - interval '1 day'),
    'boleh_pindah', (select moved_at + interval '1 day' from public.device_transfers where user_id = p_id and moved_at > now() - interval '1 day'
                     order by moved_at desc offset public.perangkat_batas_harian() - 1 limit 1),
    'akses', coalesce((select jsonb_agg(jsonb_build_object('produk', product, 'sumber', source, 'sejak', granted_at, 'dicabut', revoked_at) order by granted_at desc) from public.entitlements where user_id = p_id), '[]'::jsonb),
    'pelanggaran', coalesce((select jsonb_agg(jsonb_build_object('jenis', jenis, 'alasan', alasan, 'dibuat', dibuat) order by dibuat desc) from public.pelanggaran where user_id = p_id), '[]'::jsonb),
    'kosakata', (select jsonb_build_object('dicatat', count(*), 'dikuasai', count(*) filter (where (e.v ->> 0)::int >= 3),
                   'benar', coalesce(sum((e.v ->> 1)::int), 0), 'salah', coalesce(sum((e.v ->> 2)::int), 0), 'hari_terakhir', max((e.v ->> 3)::int))
                 from public.user_data u, jsonb_each(u.nilai) as e(k, v) where u.user_id = p_id and u.kunci = 'kosakata'),
    'modul', coalesce((select jsonb_object_agg(g, jsonb_build_object('tuntas', t, 'dibuka', n)) from (
                 select case when position(':' in e.k) > 0 then split_part(e.k, ':', 1) else '航空' end g,
                        count(*) filter (where (e.v ->> 'tuntas') = 'true') t, count(*) n
                 from public.user_data u, jsonb_each(u.nilai) as e(k, v) where u.user_id = p_id and u.kunci = 'modul' group by 1) x), '{}'::jsonb),
    'simulasi', jsonb_build_object(
       'jumlah', (select count(*) from public.riwayat_sim where user_id = p_id and not demo),
       'demo', (select count(*) from public.riwayat_sim where user_id = p_id and demo),
       'terbaik', (select max(round(benar * 100.0 / total)) from public.riwayat_sim where user_id = p_id and not demo),
       'rata', (select round(avg(benar * 100.0 / total)) from public.riwayat_sim where user_id = p_id and not demo),
       'terakhir', coalesce((select jsonb_agg(jsonb_build_object('paket', paket, 'demo', demo, 'benar', benar, 'total', total, 'detik', detik, 'selesai', selesai) order by selesai desc)
                    from (select * from public.riwayat_sim where user_id = p_id order by selesai desc limit 10) z), '[]'::jsonb)),
    'kuota_hari_ini', coalesce((select dipakai from public.kuota_harian where user_id = p_id and hari = current_date), 0),
    -- untuk kartu status panel admin: kapan terakhir pindah / ditolak pindah perangkat
    'pindah_terakhir', (select max(moved_at) from public.device_transfers where user_id = p_id),
    'ditolak_terakhir', (select max(waktu) from public.peristiwa where user_id = p_id and jenis = 'perangkat_ditolak'),
    'reset_terakhir', (select max(at) from public.audit_logs where action = 'reset_perangkat' and target = p_id::text)
  ) into r;
  -- pesanan (tabel dari pembayaran.sql, yang dijalankan setelah file ini; dilewati bila belum ada)
  if to_regclass('public.pesanan') is not null then
    r := r || jsonb_build_object('pesanan', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'kode', kode, 'produk', produk, 'harga', harga, 'status', status, 'dibuat', created_at, 'dibayar', dibayar_at) order by created_at desc)
                 from (select * from public.pesanan where user_id = p_id order by created_at desc limit 20) z), '[]'::jsonb));
  end if;
  return r;
end $$;

create or replace function public.admin_beri_akses(p_user uuid, p_produk text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  if not (p_produk = any (public.produk_daftar())) then raise exception 'produk tidak dikenal'; end if;
  if not exists (select 1 from public.profiles where id = p_user) then raise exception 'pengguna tidak ada'; end if;
  insert into public.entitlements (user_id, product, source) values (p_user, p_produk, 'admin')
  on conflict (user_id, product) where revoked_at is null do nothing;
  perform public.admin_catat('beri_akses', p_user::text, jsonb_build_object('produk', p_produk));
end $$;

create or replace function public.admin_cabut_akses(p_user uuid, p_produk text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  update public.entitlements set revoked_at = now() where user_id = p_user and product = p_produk and revoked_at is null;
  perform public.admin_catat('cabut_akses', p_user::text, jsonb_build_object('produk', p_produk));
end $$;

-- peringatan dua tahap: aktif -> peringatan -> blokir
create or replace function public.admin_peringatan(p_user uuid, p_alasan text) returns text
language plpgsql security definer set search_path = public as $$
declare s text; baru text;
begin
  perform public.perlu_admin();
  select status into s from public.profiles where id = p_user;
  if s is null then raise exception 'pengguna tidak ada'; end if;
  if s = 'blokir' then return 'blokir'; end if;
  baru := case when s = 'aktif' then 'peringatan' else 'blokir' end;
  update public.profiles set status = baru where id = p_user;
  insert into public.pelanggaran (user_id, jenis, alasan, oleh) values (p_user, case when baru = 'blokir' then 'blokir' else 'peringatan' end, p_alasan, auth.uid());
  perform public.admin_catat(case when baru = 'blokir' then 'blokir' else 'peringatan' end, p_user::text, jsonb_build_object('alasan', p_alasan));
  return baru;
end $$;

create or replace function public.admin_blokir(p_user uuid, p_alasan text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  update public.profiles set status = 'blokir' where id = p_user;
  insert into public.pelanggaran (user_id, jenis, alasan, oleh) values (p_user, 'blokir', p_alasan, auth.uid());
  update public.devices set active = false where user_id = p_user;
  perform public.admin_catat('blokir', p_user::text, jsonb_build_object('alasan', p_alasan));
end $$;

create or replace function public.admin_pulihkan(p_user uuid, p_alasan text default 'dipulihkan') returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  update public.profiles set status = 'aktif' where id = p_user;
  insert into public.pelanggaran (user_id, jenis, alasan, oleh) values (p_user, 'pulihkan', p_alasan, auth.uid());
  perform public.admin_catat('pulihkan', p_user::text, jsonb_build_object('alasan', p_alasan));
end $$;

-- lepas perangkat aktif (kunci 1 akun 1 perangkat): pengguna bisa masuk lagi di perangkat mana pun,
-- perangkat pertama yang dipakai setelah ini jadi perangkat aktif. Catatan pindah 30 hari tidak dihapus.
create or replace function public.admin_reset_perangkat(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  if not exists (select 1 from public.profiles where id = p_user) then raise exception 'pengguna tidak ada'; end if;
  update public.devices set active = false where user_id = p_user and active;
  perform public.admin_catat('reset_perangkat', p_user::text, null);
end $$;

-- progres belajar semua pengguna (layar Progres di panel admin), yang paling baru belajar di atas
create or replace function public.admin_progres() returns table (id uuid, email text, nama text, kata_dikuasai int, kata_dilatih int, bab_tuntas int, simulasi int, terbaik int, terakhir timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  return query
    select p.id, p.email, p.display_name, coalesce(k.dikuasai, 0), coalesce(k.dilatih, 0), coalesce(m.tuntas, 0), coalesce(s.n, 0), s.terbaik,
           greatest(k.diubah, m.diubah, s.akhir)
    from public.profiles p
    left join lateral (select count(*) filter (where (e.v ->> 0)::int >= 3)::int dikuasai, count(*)::int dilatih, max(u.diubah) diubah
                       from public.user_data u, jsonb_each(u.nilai) e(k, v) where u.user_id = p.id and u.kunci = 'kosakata') k on true
    left join lateral (select count(*) filter (where (e.v ->> 'tuntas') = 'true')::int tuntas, max(u.diubah) diubah
                       from public.user_data u, jsonb_each(u.nilai) e(k, v) where u.user_id = p.id and u.kunci = 'modul') m on true
    left join lateral (select count(*) filter (where not r.demo)::int n, max(round(r.benar * 100.0 / nullif(r.total, 0))) filter (where not r.demo)::int terbaik, max(r.selesai) akhir
                       from public.riwayat_sim r where r.user_id = p.id) s on true
    where coalesce(k.dilatih, 0) + coalesce(m.tuntas, 0) + coalesce(s.n, 0) > 0 or s.akhir is not null
    order by greatest(k.diubah, m.diubah, s.akhir) desc nulls last
    limit 50;
end $$;

create or replace function public.admin_log() returns table (waktu timestamptz, admin text, aksi text, target text, meta jsonb)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.perlu_admin();
  return query select a.at, p.email, a.action, a.target, a.meta from public.audit_logs a left join public.profiles p on p.id = a.actor order by a.at desc limit 50;
end $$;

revoke all on function public.akun_ok(), public.akun_status(), public.akun_peringatan_baca(), public.adalah_admin(), public.perlu_admin(),
  public.admin_catat(text, text, jsonb), public.admin_ringkasan(), public.admin_mencurigakan_dalam(), public.admin_mencurigakan(),
  public.admin_cari(text), public.admin_pengguna(uuid), public.admin_beri_akses(uuid, text), public.admin_cabut_akses(uuid, text),
  public.admin_peringatan(uuid, text), public.admin_blokir(uuid, text), public.admin_pulihkan(uuid, text), public.admin_reset_perangkat(uuid), public.admin_progres(), public.admin_log() from public, anon;
grant execute on function public.akun_status(), public.akun_peringatan_baca(), public.adalah_admin(),
  public.admin_ringkasan(), public.admin_mencurigakan(), public.admin_cari(text), public.admin_pengguna(uuid),
  public.admin_beri_akses(uuid, text), public.admin_cabut_akses(uuid, text), public.admin_peringatan(uuid, text),
  public.admin_blokir(uuid, text), public.admin_pulihkan(uuid, text), public.admin_reset_perangkat(uuid), public.admin_progres(), public.admin_log() to authenticated;
-- fungsi dalam (akun_ok, perlu_admin, admin_catat, admin_mencurigakan_dalam) tidak bisa dipanggil dari browser
revoke execute on function public.akun_ok() from authenticated;
revoke all on function public.produk_daftar(), public.admin_peran(), public.admin_semua_produk(), public.admin_mode_ambil(), public.admin_mode_set(text), public.akses_saya() from public, anon;
grant execute on function public.admin_mode_ambil(), public.admin_mode_set(text), public.akses_saya() to authenticated;
revoke execute on function public.produk_daftar(), public.admin_peran(), public.admin_semua_produk() from authenticated;
revoke all on function public.register_device(text, text, boolean), public.perangkat_boleh_pindah(), public.perangkat_batas_harian() from public, anon;
grant execute on function public.has_entitlement(text), public.register_device(text, text, boolean), public.perangkat_boleh_pindah() to authenticated;
