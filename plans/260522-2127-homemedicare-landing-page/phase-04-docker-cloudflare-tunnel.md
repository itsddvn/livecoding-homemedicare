# Docker And Cloudflare Tunnel

## Context Links

- Plan: [HomeMediCare Landing Page Implementation](./plan.md)
- Report: [HomeMediCare Brainstorm Report](../reports/260522-2121-homemedicare-landing-page-brainstorm-report.md)

## Overview

Priority: P1  
Status: Partial  
Estimate: 4h

Make the landing page runnable by Docker on host port `2201` and document Cloudflare Tunnel routing for `homecare.cppsw.com`.

## Requirements

- `docker compose up -d --build` starts the web app.
- Host port must be `2201`.
- App should expose a healthcheck endpoint or use a simple HTTP healthcheck.
- Cloudflare Tunnel domain: `homecare.cppsw.com`.
- Cloudflare Tunnel is already installed on this machine; do not spend time installing it.
- Secrets/tunnel tokens must not be committed.

## Architecture

Recommended runtime:

```text
Browser -> Cloudflare -> Cloudflare Tunnel -> localhost:2201 -> Docker container -> web app
```

Docker Compose maps:

```yaml
ports:
  - "2201:3000"
```

Cloudflare Tunnel public hostname maps:

```yaml
hostname: homecare.cppsw.com
service: http://localhost:2201
```

## Related Code Files

Create/modify:

- `/Users/itsddvn/projects/live/hoxuandung-healthcare/Dockerfile` - production image.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/docker-compose.yml` - local deployment on port 2201.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/.dockerignore` - clean image context.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/docs/deploy-homecare-cloudflare.md` - tunnel setup instructions.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/.env.example` - non-secret config if needed.

## Implementation Steps

1. Add multi-stage Dockerfile:
   - Install dependencies.
   - Build app.
   - Run production server as non-root user where supported.
2. Add `.dockerignore` for `node_modules`, build output, local env files, logs.
3. Add `docker-compose.yml`:
   - Service name: `homemedicare-landing`.
   - Build current directory.
   - Restart policy: `unless-stopped`.
   - Port mapping: `2201:3000`.
   - Healthcheck using `wget`/`curl` or app route.
4. Configure the existing Cloudflare Tunnel installation:
   - Reuse the installed `cloudflared` setup on this machine.
   - Update/create the local tunnel config only as needed.
   - Public hostname `homecare.cppsw.com`.
   - Service `http://localhost:2201`.
   - DNS managed by Cloudflare.
5. Verify local:
   - `docker compose up -d --build`
   - `curl -I http://localhost:2201`
6. Verify external after tunnel:
   - `curl -I https://homecare.cppsw.com`

## Todo List

- [x] Add Dockerfile.
- [x] Add docker-compose.yml with port 2201.
- [x] Add .dockerignore.
- [x] Add Cloudflare Tunnel deployment doc.
- [x] Verify local container response.
- [ ] Verify domain response after tunnel is configured.

## Validation Note - 2026-05-22

Local Docker deployment is healthy on `http://localhost:2201`. The active local Cloudflare Tunnel config now includes `homecare.cppsw.com -> http://localhost:2201`, validates successfully, and DNS route creation reports the hostname is configured for tunnel `local-dev`. Public `https://homecare.cppsw.com` still returns Cloudflare plain 404, so external routing needs Cloudflare-side follow-up.

## Success Criteria

- App is reachable at `http://localhost:2201`.
- Cloudflare Tunnel routes `https://homecare.cppsw.com` to the app.
- No secrets committed.
- Container restarts automatically after host reboot if Docker service is enabled.

## Risk Assessment

- Cloudflare Tunnel is installed, but hostname/DNS permissions may still be needed. Mitigation: document exact config and leave token values out of repo.
- Host port `2201` may already be in use. Mitigation: implementation must check `lsof -i :2201` before launch.
- Next.js standalone output may need config. Mitigation: set output mode deliberately if using Next.js Docker optimization.

## Security Considerations

- Never commit tunnel token or credentials JSON.
- Use HTTPS through Cloudflare.
- Keep origin bound to localhost where possible.

## Next Steps

Run full validation, browser checks, and launch checklist.
