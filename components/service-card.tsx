import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CtaButton } from "@/components/cta-button";

type ServiceCardProps = {
  title: string;
  description: string;
  audience: string;
  price: string;
  serviceKey: string;
};

export function ServiceCard({
  title,
  description,
  audience,
  price,
  serviceKey,
}: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card__icon" aria-hidden="true">
        <CheckCircle2 size={24} />
      </div>
      <div className="service-card__body">
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="service-card__audience">{audience}</p>
      </div>
      <div className="service-card__footer">
        <strong>{price}</strong>
        <CtaButton type="zalo" source="service" service={serviceKey} variant="secondary">
          Tư vấn dịch vụ
        </CtaButton>
      </div>
      <ArrowUpRight className="service-card__mark" aria-hidden="true" size={22} />
    </article>
  );
}
