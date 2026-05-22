---
type: journal
created: 2026-05-22
project: hoxuandung-healthcare
plan: plans/260522-2127-homemedicare-landing-page
---

# HomeMediCare Landing Page Plan

## Context

Created implementation plan from `plans/reports/260522-2121-homemedicare-landing-page-brainstorm-report.md`.

## What Happened

- Scanned existing `plans/*/plan.md`; no unfinished plans found.
- Checked for `docs/development-rules.md`; file not present.
- Checked repository structure; project currently contains only the brainstorm report.
- Created a 5-phase plan for landing page scaffold, UI/content, SEO/compliance, Docker/Cloudflare Tunnel, and validation.

## Decisions

- Plan assumes a small Next.js/React-style production app because the project is empty and SEO/deployment requirements are explicit.
- Docker host port fixed at `2201`.
- Cloudflare Tunnel target fixed at `homecare.cppsw.com -> http://localhost:2201`.
- User-facing Vietnamese copy must always use proper Vietnamese diacritics.
- Cloudflare Tunnel is already installed on this machine; implementation only needs configuration.
- No implementation code was written in this planning step.

## Next

Run:

```bash
$dex:cook --auto /Users/itsddvn/projects/live/hoxuandung-healthcare/plans/260522-2127-homemedicare-landing-page/plan.md
```
