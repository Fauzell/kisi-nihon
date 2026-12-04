#!/usr/bin/env bash
# Bangun dan tayangkan situs di VPS. Jalankan di server:
#   produksi: bash deploy/vps/deploy.sh            (cabang main, kisinihon.my.id)
#   staging : bash deploy/vps/deploy.sh staging staging   (cabang staging, staging.kisinihon.my.id)
# Rilis lama disimpan 5 buah; kembali ke rilis sebelumnya: ln -sfn /var/www/kisinihon/releases/<nama> /var/www/kisinihon/current
set -euo pipefail
cd "$(dirname "$0")/../.."
CABANG="${1:-main}"
LINGKUNGAN="${2:-produksi}"
if [ "$LINGKUNGAN" = "staging" ]; then WEB=/var/www/kisinihon-staging; HOST=staging.kisinihon.my.id; else WEB=/var/www/kisinihon; HOST=kisinihon.my.id; fi

git fetch -q origin "$CABANG"
git checkout -q "$CABANG"
git merge -q --ff-only "origin/$CABANG"
npm ci --no-audit --no-fund
npm run build

# soal berbayar sudah tidak ada di build: pastikan sudah di server SEBELUM rilis baru tayang (menghentikan deploy bila gagal)
[ "$LINGKUNGAN" = "staging" ] || bash "$(dirname "$0")/seed-soal.sh"

REL="$WEB/releases/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$REL"
rsync -a --delete dist/ "$REL"/
ln -sfn "$REL" "$WEB/current.baru"
mv -Tf "$WEB/current.baru" "$WEB/current"
ls -1dt "$WEB"/releases/* | tail -n +6 | xargs -r rm -rf

curl -sS -o /dev/null -w "Cek situs lokal: HTTP %{http_code}\n" -H "Host: $HOST" ${AUTH:+-u "$AUTH"} http://127.0.0.1/
echo "Tayang: $(basename "$REL") dari $(git rev-parse --short HEAD)"
# materi berbayar hanya dikirim ke database dari produksi; staging tidak pernah menyentuh database
[ "$LINGKUNGAN" = "staging" ] || bash "$(dirname "$0")/seed.sh"
