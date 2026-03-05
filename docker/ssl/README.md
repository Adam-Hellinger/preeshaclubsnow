# SSL Certificates for HTTPS

Place your SSL certificate files here:

- **cert.pem** - Certificate (public)
- **key.pem** - Private key

## Option 1: Cloudflare Origin Certificate (Recommended)

When using Cloudflare, this is the simplest approach:

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → your domain → **SSL/TLS** → **Origin Server**
2. Click **Create Certificate**
3. Select **RSA (2048)** and **15 years**
4. Add hostnames: `clubsnow.net` and `*.clubsnow.net`
5. Click **Create**
6. Copy the **Origin Certificate** → save as `cert.pem` in this folder
7. Copy the **Private Key** → save as `key.pem` in this folder
8. In Cloudflare SSL/TLS settings, set mode to **Full (strict)**

## Option 2: Self-signed (Testing only)

```bash
cd docker
./setup-ssl.sh
```

Or manually:
```bash
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout ssl/key.pem -out ssl/cert.pem \
  -subj "/CN=clubsnow.net"
```

Browser will show a security warning - only for local/testing.
