#!/usr/bin/env bash
# Kirim soal Simulasi JFT berbayar ke Supabase (tabel soal_paket) bila berubah sejak pengiriman terakhir.
# Dipanggil deploy.sh SEBELUM rilis baru tayang, karena build tidak lagi memuat soal berbayar: kalau soal belum ada di
# server, pembeli kehilangan paketnya. Karena itu skrip ini MENGHENTIKAN deploy (exit 1) bila soal belum terkirim.
# Kunci rahasia dari ~/.kisi-seed (izin 600, di luar repo); hash terakhir di ~/.kisi-seed-soal-hash.
cd "$(dirname "$0")/../.." || exit 1
ENV="$HOME/.kisi-seed"; HASH="$HOME/.kisi-seed-soal-hash"

H=$(git rev-parse HEAD:web/x/data HEAD:tools/seed-soal.mjs | tr '\n' ' ')
if [ "$H" = "$(cat "$HASH" 2>/dev/null)" ]; then echo "Soal berbayar: sudah terkini di server."; exit 0; fi

if [ ! -f "$ENV" ]; then echo "Soal berbayar: BELUM di server dan ~/.kisi-seed tidak ada. Simpan kunci di ~/.kisi-seed (chmod 600), lalu ulangi deploy."; exit 1; fi
if [ "$(stat -c %a "$ENV")" != "600" ]; then echo "Soal berbayar: izin ~/.kisi-seed harus 600 (chmod 600 ~/.kisi-seed)."; exit 1; fi

echo "Soal berbayar: berubah, mengirim ke server..."
set -a; . "$ENV"; set +a
if node tools/seed-soal.mjs; then echo "$H" > "$HASH"; echo "Soal berbayar: terkirim."; unset SB_KEY; exit 0; fi
unset SB_KEY
echo "Soal berbayar: GAGAL dikirim. Deploy dihentikan supaya pembeli tidak kehilangan paket. Pastikan supabase/soal.sql sudah dijalankan."
exit 1
