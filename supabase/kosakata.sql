-- Penguasaan kosakata per akun: kunci 'kosakata' di user_data (peta kata -> [deret benar, total benar, total salah, hari]).
alter table public.user_data drop constraint if exists user_data_kunci_check;
alter table public.user_data add constraint user_data_kunci_check check (kunci in ('modul', 'kosakata'));
alter table public.user_data drop constraint if exists user_data_nilai_check;
alter table public.user_data add constraint user_data_nilai_check check (jsonb_typeof(nilai) = 'object' and pg_column_size(nilai) <= 300000);
