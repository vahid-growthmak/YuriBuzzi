import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">{testimonials.label}</span>
          </Reveal>
          <Reveal as="h2" delay={60} className="section-title">
            {testimonials.titleLead}{" "}
            <span className="accent">{testimonials.titleAccent}</span>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead section-head__sub">{testimonials.sub}</p>
          </Reveal>
          <Reveal delay={180}>
            <a href={testimonials.cta.href} className="btn btn--primary">
              {testimonials.cta.label}
            </a>
          </Reveal>
        </div>

        <div className="testimonials__grid">
          {testimonials.items.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 90} className="quote-card">
              <span className="quote-card__mark font-serif" aria-hidden>
                &ldquo;
              </span>
              <p className="quote-card__quote">{t.quote}</p>
              <div className="quote-card__author">
                <span className="quote-card__avatar" aria-hidden />
                <div>
                  <span className="quote-card__name">{t.name}</span>
                  <span className="quote-card__role">{t.role}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
