type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  tone?: "default" | "soft" | "deep";
};

export function Section({ id, eyebrow, title, intro, children, tone = "default" }: SectionProps) {
  return (
    <section id={id} className={`section section--${tone}`}>
      <div className="container">
        <div className="section__header">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2>{title}</h2>
          {intro ? <p>{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
