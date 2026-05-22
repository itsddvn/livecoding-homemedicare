# Landing Page Content And UI

## Context Links

- Plan: [HomeMediCare Landing Page Implementation](./plan.md)
- Report: [HomeMediCare Brainstorm Report](../reports/260522-2121-homemedicare-landing-page-brainstorm-report.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 6h

Build the complete conversion-focused landing page using the approved brainstorm direction.

## Key Insights

- Primary conversion is Zalo, not a form.
- Audience includes parents of children with phlegmy cough, post-discharge patients, and cancer patients/families.
- Tone must be professional and close, without aggressive medical claims.
- Page should be long enough to build trust and support SEO.

## Requirements

Functional:

- All visible Vietnamese copy must use proper Vietnamese diacritics.
- Hero with brand-led headline: `HomeMediCare - chăm sóc sức khỏe tại nhà an toàn, tận tâm`.
- CTA links:
  - Zalo: use `https://zalo.me/0909000999` unless business account URL differs.
  - Phone: `tel:0909000999`.
- Service cards with description, suitable audience, price, and mini CTA.
- Audience section.
- Pricing section.
- 5-step process.
- Why choose HomeMediCare section.
- Professional process/team section.
- Safety note section before FAQ.
- FAQ with 6 questions.
- Final CTA.
- Fixed mobile bottom CTA.

Non-functional:

- Mobile-first.
- Clean healthcare visual style.
- White base, light blue sections, blue CTA, restrained accent color.
- No card nesting.
- Text must not overlap or overflow buttons on small screens.

## Architecture

Page sections:

1. Header/navigation with CTA.
2. Hero with clean medical/home-care graphic area.
3. Trust/service summary strip.
4. Main services.
5. Suitable audiences.
6. Pricing.
7. Process.
8. Why choose HomeMediCare.
9. Professional workflow.
10. Safety notes.
11. FAQ.
12. Final CTA/footer.
13. Mobile sticky CTA.

Content should be rendered from structured arrays where sections repeat.

## Related Code Files

Modify/create:

- `/Users/itsddvn/projects/live/hoxuandung-healthcare/app/page.tsx` - section composition.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/app/globals.css` - responsive layout and visual styling.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/data/landing-content.ts` - Vietnamese copy and pricing.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/components/service-card.tsx` - service card.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/components/cta-button.tsx` - CTA variants.
- `/Users/itsddvn/projects/live/hoxuandung-healthcare/components/sticky-mobile-cta.tsx` - fixed CTA.

## Implementation Steps

1. Write full Vietnamese landing copy from report decisions, using Vietnamese with diacritics everywhere visible to users.
2. Use service priority order:
   1. Vo rung long dom tai nha - `Tu 250.000d/lan`.
   2. Cat chi / thay bang tai nha - `Tu 200.000d/lan`.
   3. Truyen dich theo chi dinh - `Tu 350.000d/lan`.
   4. Cham soc benh nhan ung thu tai nha - `Tu 500.000d/buoi`.
3. Add pricing note: `Chi phí có thể thay đổi theo khu vực, thời gian phục vụ và tình trạng thực tế.`
4. Add safety language:
   - Home care does not replace emergency care.
   - Emergency symptoms require hospital/emergency support.
   - IV infusion only when suitable and indicated.
5. Add CTA after hero, services, pricing, FAQ/final section.
6. Create a clean illustration approach:
   - Use CSS/HTML medical-home graphic or a generated bitmap if approved.
   - Avoid generic stock photos.
7. Add desktop and mobile responsive rules.

## Todo List

- [x] Write landing page copy.
- [x] Build all sections.
- [x] Add service and pricing cards.
- [x] Add CTA links in all expected places.
- [x] Add mobile sticky CTA.
- [x] Verify mobile spacing and no overlap.

## Success Criteria

- Page reads as a complete healthcare landing page.
- Primary Zalo CTA is visually dominant.
- Sticky mobile CTA does not hide footer content.
- No unsupported medical claims.
- Pricing is visible and qualified with disclaimer.

## Risk Assessment

- Medical copy can imply treatment promises. Mitigation: use `ho tro`, `theo chi dinh`, `theo tinh trang thuc te`.
- Long page can dilute CTA. Mitigation: repeat CTA after decision-heavy sections.
- Generated image approval is unresolved. Mitigation: implement with clean icons/graphic first; add generated image only as optional enhancement.

## Security Considerations

- Do not collect patient information on page.
- Do not embed third-party trackers until explicitly configured and approved.

## Next Steps

After UI, add SEO metadata, structured data, tracking hooks, and compliance checks.
