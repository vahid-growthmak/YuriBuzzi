import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { CountUp } from "@/components/CountUp";
import { hero, stats } from "@/lib/content";

export function Hero() {
  return (
    <section className="hero" id="top">
      <Figure
        src={hero.image}
        alt={hero.imageAlt}
        label="Cinematic portrait"
        cinematic
        priority
        className="hero__bg"
      />

      <div className="hero__inner">
        <div className="hero__content">
          <Reveal>
            <span className="eyebrow eyebrow--ghost">{hero.eyebrow}</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="hero__title display">
              {hero.headlineLead}{" "}
              <span className="accent">{hero.headlineAccent}</span>{" "}
              {hero.headlineTail}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="hero__sub">{hero.sub}</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="hero__actions">
              <a href={hero.primary.href} className="btn btn--primary">
                {hero.primary.label}
              </a>
              <a href={hero.secondary.href} className="btn btn--ghost">
                {hero.secondary.label}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={320} className="hero__stats">
          {stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-num">
                <CountUp value={s.value} />
              </span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
