# SEO Analytics And Compliance

## Context Links

- Plan: [HomeMediCare Landing Page Implementation](./plan.md)
- Report: [HomeMediCare Brainstorm Report](../reports/260522-2121-homemedicare-landing-page-brainstorm-report.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 3h

Add SEO metadata, local service signals, safe healthcare wording, and lightweight conversion measurement.

## Requirements

SEO:

- Primary keywords:
  - `dich vu cham soc suc khoe tai nha Ha Noi`
  - `vo rung long dom tai nha Ha Noi`
- Secondary keyword:
  - `cham soc benh nhan ung thu tai nha Ha Noi`
- Add title, meta description, canonical URL, Open Graph tags.
- Add structured data for local service where appropriate.
- Use semantic headings: one H1, logical H2/H3 hierarchy.

Analytics:

- Track click intent for:
  - Zalo CTA.
  - Hotline CTA.
  - Service-specific CTA.
  - Sticky mobile CTA.
- Prefer privacy-light implementation. If no analytics provider is available, add data attributes and document future integration point.

Compliance and trust:

- Avoid claims that imply guaranteed diagnosis, treatment, cure, detox, or emergency replacement.
- Include medical safety note before FAQ.
- Clarify IV infusion requires suitability and indication.

## Architecture

Metadata in app layout/page metadata. Structured data rendered as JSON-LD in the page. CTA component accepts tracking metadata:

```ts
type CtaSource = "hero" | "service" | "pricing" | "sticky" | "final";
```

This keeps future analytics provider integration isolated.

## Related Code Files

Modify/create:

- `/Users/itsddvn/projects/live/hoxuandung-healthcare/app/layout.tsx` - default metadata.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/app/page.tsx` - JSON-LD and heading structure.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/components/cta-button.tsx` - data tracking attributes.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/docs/launch-notes.md` - optional launch/analytics notes.

## Implementation Steps

1. Add metadata:
   - Title: `HomeMediCare | Dich vu cham soc suc khoe tai nha Ha Noi`.
   - Description mentions home healthcare in Ha Noi, Zalo/hotline consultation, and core services.
   - Canonical: `https://homecare.cppsw.com/`.
2. Add Open Graph image strategy:
   - Use generated/static visual if created.
   - Otherwise use site metadata only and document missing asset.
3. Add JSON-LD `MedicalBusiness` or `LocalBusiness` with conservative service descriptions.
4. Add click tracking attributes to CTAs:
   - `data-cta-source`
   - `data-cta-type`
   - `data-service`
5. Review all copy for risky wording.
6. Confirm headings include target keywords naturally.

## Todo List

- [x] Add metadata and canonical.
- [x] Add JSON-LD.
- [x] Add CTA tracking attributes.
- [x] Review medical copy.
- [x] Document analytics integration point.

## Success Criteria

- Page source contains title, description, canonical, and JSON-LD.
- CTA clicks are distinguishable by source and type.
- Main keywords appear naturally in headings/body.
- Safety wording is visible before FAQ.

## Risk Assessment

- Healthcare structured data can be too specific. Mitigation: keep conservative and avoid claiming licensed facility details unless verified.
- Keyword stuffing hurts quality. Mitigation: write natural Vietnamese copy.

## Security Considerations

- No analytics script should collect health condition text because no form exists.
- Avoid leaking tunnel tokens or deployment secrets into source files.

## Next Steps

Containerize the app and configure local production serving on port `2201`.
