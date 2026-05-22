# Validation And Launch Checklist

## Context Links

- Plan: [HomeMediCare Landing Page Implementation](./plan.md)
- Report: [HomeMediCare Brainstorm Report](../reports/260522-2121-homemedicare-landing-page-brainstorm-report.md)

## Overview

Priority: P1  
Status: Partial  
Estimate: 2h

Validate build quality, responsive UI, CTA behavior, Docker serving, and Cloudflare Tunnel launch readiness.

## Requirements

- Run code quality checks available in the chosen stack.
- Verify desktop and mobile render.
- Verify all Zalo/phone CTAs.
- Verify Docker port `2201`.
- Verify tunnel domain after Cloudflare configuration.
- Capture final known limitations.

## Architecture

Validation covers four layers:

1. Static checks: lint/type/build.
2. Browser checks: desktop/mobile layout and interactions.
3. Runtime checks: Docker local port.
4. Network checks: Cloudflare domain.

## Related Code Files

Modify/create:

- `/Users/itsddvn/projects/live/hoxuandung-healthcare/docs/launch-notes.md` - final validation record.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/README.md` - local/deploy commands if no README exists.

## Implementation Steps

1. Run package checks:
   - `npm run lint` if configured.
   - `npm run build`.
2. Run local preview/dev check.
3. Open app in browser at desktop and mobile viewport.
4. Check:
   - Hero visible above fold.
   - Service cards readable.
   - Pricing table/card visible.
   - Sticky CTA visible only on mobile or not intrusive on desktop.
   - Footer not hidden by sticky CTA.
5. Click/inspect links:
   - Zalo CTAs point to `https://zalo.me/0909000999`.
   - Phone CTAs point to `tel:0909000999`.
6. Run Docker:
   - `docker compose up -d --build`.
   - `curl -I http://localhost:2201`.
7. Configure/verify Cloudflare Tunnel:
   - `curl -I https://homecare.cppsw.com`.
8. Run Lighthouse or equivalent production audit.
9. Write launch notes with:
   - Commands run.
   - Results.
   - Known unresolved items.

## Todo List

- [x] Run lint/type/build checks.
- [x] Verify desktop layout.
- [x] Verify mobile layout.
- [x] Verify CTA links.
- [x] Verify Docker port 2201.
- [ ] Verify Cloudflare domain.
- [x] Record launch notes.

## Success Criteria

- Build passes.
- Browser page is visually complete on desktop and mobile.
- No text overlap or clipped CTA labels.
- All CTAs route correctly.
- Docker serves the app on `2201`.
- `https://homecare.cppsw.com` serves the app after tunnel setup.

## Risk Assessment

- Lighthouse may flag missing real OG image. Mitigation: document and add generated/approved image in follow-up.
- Domain validation depends on Cloudflare account access. Mitigation: separate local Docker success from external tunnel success.

## Security Considerations

- Confirm no `.env`, tunnel token, or credential files are committed.
- Confirm no accidental patient-data collection exists.

## Next Steps

After validation passes, mark phases complete and archive launch notes for future maintenance.
