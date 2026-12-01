#!/usr/bin/env bash
# Pasang nginx untuk KISI NIHON di VPS (sekali saja). Jalankan: sudo bash deploy/vps/setup.sh
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Jalankan dengan sudo."; exit 1; }
cd "$(dirname "$0")"
OWNER="${SUDO_USER:-kisiadmin}"

apt-get update -y
apt-get install -y nginx certbot python3-certbot-nginx rsync

install -d -o "$OWNER" -g "$OWNER" /var/www/kisinihon /var/www/kisinihon/releases
install -m 644 kisi-headers.conf kisi-umum.conf /etc/nginx/snippets/
install -m 644 nginx-kisinihon.conf /etc/nginx/sites-available/kisinihon
ln -sfn /etc/nginx/sites-available/kisinihon /etc/nginx/sites-enabled/kisinihon
rm -f /etc/nginx/sites-enabled/default

ufw allow 'Nginx Full'
nginx -t
systemctl enable --now nginx
systemctl reload nginx
echo "Selesai. Berikutnya: bash deploy/vps/deploy.sh"
