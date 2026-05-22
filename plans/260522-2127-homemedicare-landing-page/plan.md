---
title: "HomeMediCare Landing Page Implementation"
description: "Build and deploy a conversion-focused HomeMediCare landing page for home healthcare services in Ha Noi."
status: partial
priority: P1
effort: 18h
issue:
branch:
tags: [feature, frontend, infra, seo]
blockedBy: []
blocks: []
created: 2026-05-22
---

# HomeMediCare Landing Page Implementation

## Overview

Build a full landing page for **HomeMediCare**, a home healthcare service in Ha Noi. Primary conversion is Zalo `0909000999`; secondary conversion is phone hotline `0909000999`. Final app must run in Docker on host port `2201` and be reachable through Cloudflare Tunnel domain `homecare.cppsw.com`.

Source report: [HomeMediCare Brainstorm Report](../reports/260522-2121-homemedicare-landing-page-brainstorm-report.md)

## Cross-Plan Dependencies

No unfinished plans found under `plans/*/plan.md`. No detected blockers.

## Implementation Choice

Use a small production-grade web app rather than static HTML only.

Recommended stack:

- Next.js or equivalent React SSR/static app if implementation starts from empty repo.
- Tailwind CSS or plain CSS modules for fast, controlled responsive styling.
- Docker multi-stage build with app listening on container port `3000`, mapped to host port `2201`.
- Cloudflare Tunnel routes `homecare.cppsw.com` to `http://localhost:2201`.

Reason: SEO landing page needs metadata, mobile performance, structured content, and easy future edits.

## Phases

| Phase | Name | Status |
|---:|---|---|
| 1 | [Project Scaffold](./phase-01-project-scaffold.md) | Completed |
| 2 | [Landing Page Content And UI](./phase-02-landing-page-content-ui.md) | Completed |
| 3 | [SEO Analytics And Compliance](./phase-03-seo-analytics-compliance.md) | Completed |
| 4 | [Docker And Cloudflare Tunnel](./phase-04-docker-cloudflare-tunnel.md) | Partial |
| 5 | [Validation And Launch Checklist](./phase-05-validation-launch-checklist.md) | Partial |

## Key Requirements

- Brand: HomeMediCare.
- Market: Ha Noi.
- All user-facing Vietnamese copy must use proper Vietnamese diacritics.
- Style: clean, healthcare, modern; white and blue; professional but close.
- Primary CTA: `Nhan Zalo tu van ngay`.
- Secondary CTA: `Goi hotline`.
- Phone/Zalo: `0909000999`.
- No contact form.
- Mobile sticky bottom CTA with Zalo and call actions.
- Services: vo rung long dom, cat chi/thay bang, truyen dich theo chi dinh, cham soc benh nhan ung thu.
- Pricing shown as `Tu...`, with disclaimer.
- Medical safety section before FAQ.
- Avoid overclaiming medical outcomes.

## Dependencies

- Node.js LTS for implementation.
- Docker and Docker Compose for deployment.
- Cloudflare Tunnel is already installed on this machine; implementation only needs tunnel configuration.
- Cloudflare account/DNS access for `cppsw.com` if hostname routing is not already present.
- Final content approval for any logo, slogan, and generated graphics if added.

## Success Criteria

- `docker compose up -d --build` serves the app on `http://localhost:2201`.
- `homecare.cppsw.com` resolves through Cloudflare Tunnel to the same app.
- Mobile viewport shows readable content and fixed bottom CTA without overlap.
- Zalo and phone links work from all CTA placements.
- Page includes SEO metadata and safe medical wording.
- Lighthouse target: Performance >= 90, Accessibility >= 90, SEO >= 90 on production build.

## Cook Handoff

## Implementation Sync - 2026-05-22

- App scaffolded with Next.js, TypeScript, standalone output, structured content data, reusable CTA/service/section components, and global responsive CSS.
- Vietnamese landing page implemented with services, pricing, 5-step process, audience fit, safety notes before FAQ, final CTA, and mobile sticky CTA.
- SEO metadata, canonical URL, JSON-LD, robots.txt, sitemap.xml, and CTA tracking attributes added.
- Docker build and Compose deployment pass locally. `http://localhost:2201` returns 200 and container health is `healthy`.
- Cloudflare Tunnel config and DNS route were updated for `homecare.cppsw.com -> http://localhost:2201`, and the local tunnel process is running. Public hostname still returns Cloudflare plain 404 as of 2026-05-22 21:52 Asia/Ho_Chi_Minh, so external routing remains unresolved.
- Lighthouse local scores: Performance 91, Accessibility 100, SEO 100.

Run implementation with:

```bash
$dex:cook --auto /Users/itsddvn/projects/live/hoxuandung-healthcare/plans/260522-2127-homemedicare-landing-page/plan.md
```
