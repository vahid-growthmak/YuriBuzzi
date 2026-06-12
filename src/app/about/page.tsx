import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { PageHero } from "@/components/sections/PageHero";
import { FooterCta } from "@/components/sections/FooterCta";
import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { CheckIcon } from "@/components/icons";
import { aboutPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — Yuri Buzzi",
  description: aboutPage.sub,
};

export default function About() {
  const a = aboutPage;
  return (
    <>
      <Navbar light />
      <main>
        <PageHero
          eyebrow={a.eyebrow}
          titleLead={a.titleLead}
          titleAccent={a.titleAccent}
          sub={a.sub}
        />

        {/* Philosophy split */}
        <section className="section split split--alt">
          <div className="container split__grid">
            <div className="split__media">
              <Figure src={a.philosophy.image} alt="Yuri Buzzi" label="Portrait" className="split__img" />
            </div>
            <Reveal className="split__body">
              <span className="eyebrow">{a.philosophy.label}</span>
              <h2 className="section-title">
                {a.philosophy.titleLead} <span className="accent">{a.philosophy.titleAccent}</span>
              </h2>
              {a.philosophy.body.map((p) => (
                <p key={p} className="split__text">{p}</p>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Values */}
        <section className="section values">
          <div className="container">
            <div className="section-head">
              <Reveal><span className="eyebrow">{a.values.label}</span></Reveal>
              <Reveal as="h2" delay={60} className="section-title">
                {a.values.titleLead} <span className="accent">{a.values.titleAccent}</span>
              </Reveal>
            </div>
            <div className="values__grid">
              {a.values.items.map((v, i) => (
                <Reveal key={v.title} delay={i * 80} className="value-card">
                  <h3 className="value-card__title">{v.title}</h3>
                  <p className="value-card__desc">{v.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials */}
        <section className="section creds">
          <div className="container">
            <div className="section-head">
              <Reveal><span className="eyebrow">{a.creds.label}</span></Reveal>
              <Reveal as="h2" delay={60} className="section-title">
                {a.creds.titleLead} <span className="accent">{a.creds.titleAccent}</span>
              </Reveal>
            </div>
            <ul className="creds__list">
              {a.creds.items.map((c, i) => (
                <Reveal as="li" key={c} delay={i * 60} className="creds__item">
                  <span className="plan__check" aria-hidden><CheckIcon width={12} height={12} /></span>
                  {c}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <FooterCta />
    </>
  );
}
