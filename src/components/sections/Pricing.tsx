import { Reveal } from "@/components/Reveal";
import { CheckIcon } from "@/components/icons";
import { pricing } from "@/lib/content";

export function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">{pricing.label}</span>
          </Reveal>
          <Reveal as="h2" delay={60} className="section-title">
            {pricing.titleLead}{" "}
            <span className="accent">{pricing.titleAccent}</span>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead section-head__sub">{pricing.sub}</p>
          </Reveal>
        </div>

        <div className="pricing__grid">
          {pricing.plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 110} className="plan">
              <span className="plan__badge">{plan.kind}</span>
              <h3 className="plan__name">{plan.name}</h3>
              <div className="plan__price">{plan.price}</div>
              <p className="plan__desc">{plan.desc}</p>
              <a href={plan.cta.href} className="btn btn--primary plan__cta">
                {plan.cta.label}
              </a>
              <span className="plan__features-title">{plan.featuresTitle}</span>
              <ul className="plan__features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <span className="plan__check" aria-hidden>
                      <CheckIcon width={12} height={12} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
