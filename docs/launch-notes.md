# HomeMediCare Launch Notes

Status: local launch validated; external tunnel route unresolved

## Validation Log

- Passed: `npm install`.
- Passed: `npm run lint` (`tsc --noEmit`).
- Passed: `npm run build`.
- Passed: rendered HTML check at `http://localhost:3000`.
- Passed: Playwright CLI screenshots captured:
  - `docs/mobile-375.png`
  - `docs/desktop-1440.png`
- Passed: CTA href checks for `https://zalo.me/0909000999` and `tel:0909000999`.
- Passed: `docker compose up -d --build`.
- Passed: `curl -I http://localhost:2201` returns `HTTP/1.1 200 OK`.
- Passed: Docker healthcheck reports `healthy`.
- Passed: Lighthouse local scores: Performance 91, Accessibility 100, SEO 100.
- Partial: `https://homecare.cppsw.com` currently returns Cloudflare plain `404 page not found`.

## Cloudflare Tunnel Notes

- Updated `~/.cloudflared/config.yml` with:
  - `hostname: homecare.cppsw.com`
  - `service: http://localhost:2201`
- `cloudflared tunnel --config ~/.cloudflared/config.yml ingress validate` passes.
- `cloudflared tunnel route dns --overwrite-dns local-dev homecare.cppsw.com` reports the hostname is configured to route to tunnel `local-dev`.
- `cloudflared tunnel info local-dev` shows an active connector.
- Remaining issue: public hostname still returns 404, likely requiring Cloudflare dashboard/routing review or propagation beyond local config.

## Analytics Integration Point

All conversion links include data attributes for future privacy-light analytics:

- `data-cta-source`
- `data-cta-type`
- `data-service`

No third-party analytics script is embedded.
