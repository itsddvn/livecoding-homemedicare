---
title: "HomeMediCare Landing Page Implementation"
date: 2026-05-22
plan: "plans/260522-2127-homemedicare-landing-page/plan.md"
---

# HomeMediCare Landing Page Implementation

## Context

Implemented the existing HomeMediCare landing-page plan for a home healthcare service in Hà Nội. The page is optimized for Zalo conversion, safe medical wording, local SEO, Docker deployment, and Cloudflare Tunnel routing.

## What Happened

- Created a Next.js TypeScript app with standalone output.
- Added structured Vietnamese content in `data/landing-content.ts`.
- Built reusable CTA, section, service card, and mobile sticky CTA components.
- Applied the UI/UX Pro Max design pass: professional healthcare blue, restrained orange CTA, mobile-first layout, visible focus states, 44px+ touch targets, and no emoji icons.
- Added SEO metadata, canonical URL, JSON-LD, `robots.txt`, `sitemap.xml`, and CTA data attributes.
- Added Dockerfile, Compose service on host port `2201`, healthcheck, deployment docs, and launch notes.

## Validation

- `npm run lint` passed.
- `npm run build` passed.
- Playwright CLI screenshots captured for 375px mobile and 1440px desktop.
- Docker Compose build succeeded and container health is `healthy`.
- `http://localhost:2201` returns 200.
- Lighthouse local scores: Performance 91, Accessibility 100, SEO 100.

## Open Item

`homecare.cppsw.com` is configured locally in `~/.cloudflared/config.yml` and DNS route command reports it points to the `local-dev` tunnel, but the public hostname still returns Cloudflare plain 404. This needs Cloudflare-side routing/DNS review or propagation follow-up.
