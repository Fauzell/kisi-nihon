#!/usr/bin/env bash
# Bangun dan tayangkan situs di VPS. Jalankan di server: bash deploy/vps/deploy.sh [cabang]
# Rilis lama disimpan 5 buah; kembali ke rilis sebelumnya: ln -sfn /var/www/kisinihon/releases/<nama> /var/www/kisinihon/current
set -euo pipefail
cd "$(dirname "$0")/../.."
CABANG="${1:-main}"
WEB=/var/www/kisinihon

git fetch -q origin "$CABANG"
git checkout -q "$CABANG"
git merge -q --ff-only "origin/$CABANG"
npm ci --no-audit --no-fund
npm run build

REL="$WEB/releases/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$REL"
rsync -a --delete dist/ "$REL"/
ln -sfn "$REL" "$WEB/current.baru"
mv -Tf "$WEB/current.baru" "$WEB/current"
ls -1dt "$WEB"/releases/* | tail -n +6 | xargs -r rm -rf

curl -fsS -o /dev/null -w "Cek situs lokal: HTTP %{http_code}\n" -H "Host: kisinihon.my.id" http://127.0.0.1/
echo "Tayang: $(basename "$REL") dari $(git rev-parse --short HEAD)"
bash "$(dirname "$0")/seed.sh"
