import { MessageCircle, Phone } from "lucide-react";
import { contact } from "@/data/landing-content";

export type CtaSource = "hero" | "service" | "pricing" | "sticky" | "final";
export type CtaType = "zalo" | "phone";

type CtaButtonProps = {
  type: CtaType;
  source: CtaSource;
  service?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

export function CtaButton({
  type,
  source,
  service,
  children,
  variant = "primary",
  className = "",
}: CtaButtonProps) {
  const href = type === "zalo" ? contact.zaloHref : contact.phoneHref;
  const Icon = type === "zalo" ? MessageCircle : Phone;

  return (
    <a
      className={`cta-button cta-button--${variant} ${className}`}
      href={href}
      aria-label={`${children} - HomeMediCare`}
      data-cta-source={source}
      data-cta-type={type}
      data-service={service}
    >
      <Icon aria-hidden="true" size={20} strokeWidth={2.2} />
      <span>{children}</span>
    </a>
  );
}
