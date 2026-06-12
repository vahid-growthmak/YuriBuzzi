import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { about } from "@/lib/content";

export function About() {
  return (
    <section className="about" id="about">
      <div className="about__media">
        <Figure
          src={about.image}
          alt={about.imageAlt}
          label="Portrait"
          className="about__img"
        />
      </div>

      <div className="about__panel">
        <Reveal className="about__panel-inner">
          <span className="eyebrow about__label">{about.label}</span>
          <h2 className="about__title">
            Hi, I&apos;m <span className="accent">Yuri.</span>
          </h2>
          <h3 className="about__subtitle">{about.subtitle}</h3>
          {about.body.map((p) => (
            <p key={p} className="about__body">
              {p}
            </p>
          ))}
          <span className="about__signature font-serif">{about.signature}</span>
        </Reveal>
      </div>
    </section>
  );
}
