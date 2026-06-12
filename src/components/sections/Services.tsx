import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">{services.label}</span>
          </Reveal>
          <Reveal as="h2" delay={60} className="section-title">
            {services.titleLead}{" "}
            <span className="accent">{services.titleAccent}</span>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead section-head__sub">{services.sub}</p>
          </Reveal>
          <Reveal delay={180}>
            <a href={services.cta.href} className="btn btn--primary">
              {services.cta.label}
            </a>
          </Reveal>
        </div>

        <div className="services__grid">
          {services.items.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="service-card">
              <Figure
                src={s.image}
                alt={s.title}
                label="Image"
                className="service-card__img"
              />
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
