#!/usr/bin/env bash
# Pasang staging di VPS (sekali saja, setelah setup.sh). Jalankan: sudo bash deploy/vps/setup-staging.sh
# Sebelum itu: buat catatan DNS A untuk staging.kisinihon.my.id yang mengarah ke IP server ini.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p /var/www/kisinihon-staging/releases
install -m 644 nginx-staging.conf /etc/nginx/sites-available/kisinihon-staging
ln -sfn /etc/nginx/sites-available/kisinihon-staging /etc/nginx/sites-enabled/kisinihon-staging
if [ ! -f /etc/nginx/kisi-staging.htpasswd ]; then
  echo "Buat kata sandi staging (nama pengguna dan sandi dipilih sendiri):"
  read -rp "Nama pengguna: " U
  htpasswd -c /etc/nginx/kisi-staging.htpasswd "$U"
fi
nginx -t
systemctl reload nginx
echo "Selesai. Berikutnya: sudo certbot --nginx -d staging.kisinihon.my.id lalu bash deploy/vps/deploy.sh staging staging"
