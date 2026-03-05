#!/bin/bash
# SSL setup for ClubSnow HTTPS
# Run this on the server before starting nginx with production profile.

set -e
SSL_DIR="$(cd "$(dirname "$0")" && pwd)/ssl"
mkdir -p "$SSL_DIR"

if [ -f "$SSL_DIR/cert.pem" ] && [ -f "$SSL_DIR/key.pem" ]; then
    echo "SSL certs already exist in $SSL_DIR"
    exit 0
fi

echo "No SSL certs found. Generating self-signed cert for initial setup..."
echo "Replace with Cloudflare Origin Certificate for production (see docker/ssl/README.md)"
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout "$SSL_DIR/key.pem" -out "$SSL_DIR/cert.pem" \
    -subj "/CN=clubsnow.net"
echo "Done. Certs created in $SSL_DIR"
