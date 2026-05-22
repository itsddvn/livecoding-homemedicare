# Project Scaffold

## Context Links

- Plan: [HomeMediCare Landing Page Implementation](./plan.md)
- Report: [HomeMediCare Brainstorm Report](../reports/260522-2121-homemedicare-landing-page-brainstorm-report.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 3h

Create the web app foundation in an otherwise empty project. Keep the stack simple, maintainable, and deployable by Docker.

## Requirements

- Scaffold a production web app in the project root.
- Use TypeScript if choosing React/Next.js.
- Use a simple component structure; avoid unnecessary CMS, database, auth, or backend API.
- Ensure build output can run in Docker.
- Keep content editable in one clear file/module where practical.

## Architecture

Recommended structure if using Next.js:

```text
app/
  layout.tsx
  page.tsx
components/
  cta-button.tsx
  sticky-mobile-cta.tsx
  service-card.tsx
  section.tsx
data/
  landing-content.ts
public/
  ...
Dockerfile
docker-compose.yml
```

Static content lives in `data/landing-content.ts`; UI components consume that data. This keeps future price/service edits low-risk.

## Related Code Files

Create:

- `/Users/itsddvn/projects/live/hoxuandung-healthcare/package.json` - scripts and dependencies.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/app/layout.tsx` - metadata and page shell.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/app/page.tsx` - landing composition.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/app/globals.css` - base styling.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/data/landing-content.ts` - all service/copy data.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/components/*` - reusable page components.

## Implementation Steps

1. Initialize app with a minimal React/Next.js TypeScript setup.
2. Add styling system. Prefer Tailwind only if it keeps implementation faster; otherwise use CSS modules/global CSS.
3. Create shared content data for brand, contact links, services, pricing, process, safety notes, and FAQ.
4. Add responsive layout primitives for section spacing, constrained content width, and mobile sticky CTA padding.
5. Confirm `npm run build` succeeds before moving to page details.

## Todo List

- [x] Scaffold app.
- [x] Add content data model.
- [x] Add base layout and global CSS.
- [x] Add reusable components.
- [x] Verify local dev and production build.

## Success Criteria

- App starts locally.
- Production build passes.
- No unused generated sample pages remain.
- Folder structure is small and obvious.

## Risk Assessment

- Empty repo may have no preferred conventions. Mitigation: choose conservative, common Next.js structure.
- Overengineering risk. Mitigation: no CMS, database, auth, or API unless later requested.

## Security Considerations

- No form input means no user data handling.
- External links must use explicit safe URLs.

## Next Steps

After scaffold, implement the complete landing page sections and visual system.
