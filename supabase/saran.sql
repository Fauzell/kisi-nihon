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
create policy saran_kirim on public.saran for insert to anon, authenticated with check (true);
revoke all on public.saran from anon, authenticated;
grant insert on public.saran to anon, authenticated;
