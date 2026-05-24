import {
  audiences,
  contact,
  faqs,
  heroStats,
  navItems,
  pricingNote,
  process,
  reasons,
  safetyNotes,
  services,
} from "@/data/landing-content";
import { CtaButton } from "@/components/cta-button";
import { Section } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import { StickyMobileCta } from "@/components/sticky-mobile-cta";
import {
  Activity,
  BadgeCheck,
  HeartPulse,
  Home,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "HomeMediCare",
  url: "https://homecare.cppsw.com/",
  telephone: contact.phone,
  areaServed: {
    "@type": "City",
    name: "Hà Nội",
  },
  medicalSpecialty: "Home health care",
  description:
    "Dịch vụ chăm sóc sức khỏe tại nhà ở Hà Nội: vỗ rung long đờm, cắt chỉ/thay băng, truyền dịch theo chỉ định và chăm sóc bệnh nhân ung thư.",
  availableService: services.map((service) => ({
    "@type": "MedicalProcedure",
    name: service.title,
    description: service.description,
  })),
};

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Bỏ qua đến nội dung chính
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="site-header">
        <a className="brand" href="#" aria-label="HomeMediCare trang chủ">
          <span className="brand__mark" aria-hidden="true">
            <HeartPulse size={24} />
          </span>
          <span>
            <strong>HomeMediCare</strong>
            <small>Chăm sóc tại nhà Hà Nội</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <CtaButton type="zalo" source="hero" variant="secondary" className="header-cta">
          Nhắn Zalo
        </CtaButton>
      </header>

      <main id="main-content">
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__content">
              <p className="eyebrow">Dịch vụ chăm sóc sức khỏe tại nhà Hà Nội</p>
              <h1>HomeMediCare - chăm sóc sức khỏe tại nhà an toàn, tận tâm</h1>
              <p className="hero__lead">
                Hỗ trợ gia đình đặt lịch vỗ rung long đờm, cắt chỉ/thay băng, truyền dịch theo
                chỉ định và chăm sóc bệnh nhân ung thư tại nhà với quy trình rõ ràng, thận trọng.
              </p>
              <div className="hero__actions">
                <CtaButton type="zalo" source="hero">
                  Nhắn Zalo tư vấn ngay
                </CtaButton>
                <CtaButton type="phone" source="hero" variant="light">
                  Gọi hotline
                </CtaButton>
              </div>
              <div className="hero__stats" aria-label="Tóm tắt dịch vụ HomeMediCare">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-visual" aria-label="Minh họa chăm sóc sức khỏe tại nhà">
              <div className="hero-visual__home">
                <Home size={48} />
                <HeartPulse size={72} className="hero-visual__pulse" />
                <Stethoscope size={48} />
              </div>
              <div className="hero-visual__note hero-visual__note--top">
                <ShieldCheck size={20} />
                <span>Sàng lọc an toàn trước lịch hẹn</span>
              </div>
              <div className="hero-visual__note hero-visual__note--bottom">
                <Activity size={20} />
                <span>Theo dõi trong phạm vi dịch vụ</span>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Cam kết dịch vụ">
          <div className="container trust-strip__grid">
            <span>
              <BadgeCheck size={20} aria-hidden="true" />
              Không thu thập thông tin qua form
            </span>
            <span>
              <BadgeCheck size={20} aria-hidden="true" />
              Tư vấn trực tiếp qua Zalo/hotline
            </span>
            <span>
              <BadgeCheck size={20} aria-hidden="true" />
              Ngôn ngữ y tế thận trọng, không hứa quá mức
            </span>
          </div>
        </section>

        <Section
          id="dich-vu"
          eyebrow="Dịch vụ chính"
          title="Dịch vụ chăm sóc sức khỏe tại nhà Hà Nội"
          intro="Các dịch vụ được trình bày rõ phạm vi hỗ trợ, đối tượng phù hợp và giá tham khảo để gia đình dễ trao đổi trước khi đặt lịch."
        >
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.serviceKey} {...service} />
            ))}
          </div>
        </Section>

        <Section
          tone="soft"
          eyebrow="Phù hợp với ai"
          title="Khi gia đình cần hỗ trợ chăm sóc tại nhà"
          intro="HomeMediCare ưu tiên những nhu cầu có thể chăm sóc an toàn tại nhà, đồng thời khuyến nghị đi viện khi có dấu hiệu cấp cứu."
        >
          <div className="audience-grid">
            {audiences.map((item) => (
              <div className="audience-card" key={item}>
                <ShieldCheck size={22} aria-hidden="true" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="bang-gia"
          eyebrow="Bảng giá tham khảo"
          title="Chi phí minh bạch từ bước tư vấn"
          intro="Mức giá dưới đây là giá từ, được xác nhận lại sau khi trao đổi tình trạng, khu vực và thời gian phục vụ."
        >
          <div className="pricing-table" role="list" aria-label="Bảng giá dịch vụ HomeMediCare">
            {services.map((service) => (
              <div className="pricing-row" role="listitem" key={service.serviceKey}>
                <span>{service.title}</span>
                <strong>{service.price}</strong>
              </div>
            ))}
          </div>
          <div className="pricing-note">
            <p>{pricingNote}</p>
            <CtaButton type="zalo" source="pricing">
              Nhắn Zalo để xác nhận giá
            </CtaButton>
          </div>
        </Section>

        <Section
          id="quy-trinh"
          tone="soft"
          eyebrow="Quy trình"
          title="5 bước tiếp nhận và chăm sóc rõ ràng"
          intro="Quy trình giúp gia đình biết trước cần cung cấp thông tin gì, khi nào nên đi viện và chi phí được xác nhận ra sao."
        >
          <div className="process-list">
            {process.map((step, index) => (
              <article className="process-card" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Vì sao chọn HomeMediCare"
          title="Chuyên nghiệp, gần gũi và thận trọng"
          intro="Mỗi điểm chạm đều hướng tới sự rõ ràng cho gia đình: biết dịch vụ nào phù hợp, biết giới hạn an toàn và biết cách theo dõi sau chăm sóc."
        >
          <div className="reason-grid">
            {reasons.map((reason) => (
              <article className="reason-card" key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="an-toan"
          tone="deep"
          eyebrow="Lưu ý y tế quan trọng"
          title="An toàn luôn đứng trước việc đặt lịch"
          intro="Dịch vụ tại nhà chỉ phù hợp khi tình trạng không cần cấp cứu hoặc theo dõi tại bệnh viện."
        >
          <div className="safety-list">
            {safetyNotes.map((note) => (
              <div className="safety-item" key={note}>
                <ShieldCheck size={22} aria-hidden="true" />
                <p>{note}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Câu hỏi thường gặp"
          title="Gia đình thường hỏi trước khi đặt lịch"
          intro="Những câu trả lời ngắn gọn để gia đình quyết định bước liên hệ tiếp theo."
        >
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </Section>

        <section className="final-cta">
          <div className="container final-cta__grid">
            <div>
              <p className="eyebrow">Cần tư vấn hôm nay?</p>
              <h2>Nhắn Zalo HomeMediCare để được trao đổi tình trạng và lịch phù hợp.</h2>
              <p>
                Không cần điền form. Gia đình chỉ cần gửi nhu cầu, khu vực và thời gian mong muốn
                qua Zalo hoặc gọi hotline {contact.phone}.
              </p>
            </div>
            <div className="final-cta__actions">
              <CtaButton type="zalo" source="final">
                Nhắn Zalo tư vấn ngay
              </CtaButton>
              <CtaButton type="phone" source="final" variant="light">
                Gọi hotline
              </CtaButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <strong>HomeMediCare</strong>
            <p>Dịch vụ chăm sóc sức khỏe tại nhà ở Hà Nội.</p>
          </div>
          <div>
            <span>Zalo / Hotline</span>
            <a href={contact.phoneHref}>{contact.phone}</a>
          </div>
        </div>
      </footer>

      <StickyMobileCta />
    </>
  );
}
