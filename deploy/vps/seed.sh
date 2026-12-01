#!/usr/bin/env bash
# Kirim materi modul berbayar ke Supabase bila isi konten/ (atau alat pengirimnya) berubah sejak pengiriman terakhir.
# Kunci rahasia dibaca dari ~/.kisi-seed (izin 600, di luar repo). Dipanggil deploy.sh; tidak pernah menghentikan deploy.
cd "$(dirname "$0")/../.." || exit 0
ENV="$HOME/.kisi-seed"; HASH="$HOME/.kisi-seed-hash"

if [ ! -f "$ENV" ]; then echo "Materi modul: dilewati (kunci belum disimpan di ~/.kisi-seed)."; exit 0; fi
if [ "$(stat -c %a "$ENV")" != "600" ]; then echo "Materi modul: dilewati, izin ~/.kisi-seed harus 600 (chmod 600 ~/.kisi-seed)."; exit 0; fi

H=$(git rev-parse HEAD:konten HEAD:tools/seed-modul.mjs HEAD:tools/modul-pilot.mjs | tr '\n' ' ')
if [ "$H" = "$(cat "$HASH" 2>/dev/null)" ]; then echo "Materi modul: sudah terkini."; exit 0; fi

echo "Materi modul: konten berubah, mengirim ke server..."
set -a; . "$ENV"; set +a
if node tools/seed-modul.mjs; then echo "$H" > "$HASH"; echo "Materi modul: terkirim."; else echo "Materi modul: GAGAL dikirim (situs tetap tayang). Coba lagi dengan: bash deploy/vps/seed.sh"; fi
unset SB_KEY
exit 0
