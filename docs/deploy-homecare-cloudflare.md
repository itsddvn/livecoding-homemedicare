# HomeMediCare Cloudflare Tunnel Deployment

Target hostname: `homecare.cppsw.com`

Local origin:

```text
http://localhost:2201
```

## Local App

```bash
docker compose up -d --build
curl -I http://localhost:2201
```

## Tunnel Route

Cloudflare Tunnel is expected to already be installed on this machine. Do not commit tunnel tokens, credentials JSON, or account-specific secrets.

The public hostname should route:

```yaml
hostname: homecare.cppsw.com
service: http://localhost:2201
```

After updating the local tunnel config or Cloudflare dashboard route, verify:

```bash
curl -I https://homecare.cppsw.com
```

If DNS or account access is missing, local Docker validation on `http://localhost:2201` can still pass while the external hostname remains pending.
