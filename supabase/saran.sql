-- Formulir "Saran dan masukan" (pengganti Netlify Forms). Jalankan sekali di Supabase > SQL Editor.
-- Siapa pun boleh MENGIRIM (kunci publishable); hanya pemilik proyek yang bisa MEMBACA lewat Supabase Studio.
create table if not exists public.saran (
  id bigint generated always as identity primary key,
  jenis text not null check (jenis in ('Fitur baru','Soal atau jawaban salah','Tampilan','Lainnya')),
  isi text not null check (char_length(isi) between 1 and 1000),
  email text check (email is null or char_length(email) <= 200),
  created_at timestamptz not null default now()
);
alter table public.saran enable row level security;
drop policy if exists saran_kirim on public.saran;
create policy saran_kirim on public.saran for insert to anon, authenticated with check (true);
revoke all on public.saran from anon, authenticated;
grant insert on public.saran to anon, authenticated;

-- Pembatas laju (4 Des 2026): satu perangkat maks. 5 kiriman per jam dan 20 per 24 jam, isi sama persis ditolak 24 jam.
-- `perangkat` = id acak yang disimpan browser (localStorage), bukan data pribadi. Aman diulang. Ini menahan spam santai,
-- bukan penyerang yang mengganti id.
alter table public.saran add column if not exists perangkat text check (perangkat is null or char_length(perangkat) between 8 and 64);
create index if not exists saran_perangkat_waktu on public.saran (perangkat, created_at);

create or replace function public.saran_batas() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.perangkat is null then raise exception 'perangkat_tidak_valid'; end if;
  if (select count(*) from public.saran where perangkat = new.perangkat and created_at > now() - interval '1 hour') >= 5
     or (select count(*) from public.saran where perangkat = new.perangkat and created_at > now() - interval '24 hours') >= 20
     or exists (select 1 from public.saran where perangkat = new.perangkat and isi = new.isi and created_at > now() - interval '24 hours')
  then raise exception 'terlalu_sering'; end if;
  return new;
end $$;
drop trigger if exists saran_batas on public.saran;
create trigger saran_batas before insert on public.saran for each row execute function public.saran_batas();
revoke all on function public.saran_batas() from public;

