import { CtaButton } from "@/components/cta-button";

export function StickyMobileCta() {
  return (
    <div className="sticky-mobile-cta" aria-label="Liên hệ nhanh HomeMediCare">
      <CtaButton type="zalo" source="sticky" variant="primary">
        Nhắn Zalo
      </CtaButton>
      <CtaButton type="phone" source="sticky" variant="secondary">
        Gọi ngay
      </CtaButton>
    </div>
  );
}
