import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { PageHero } from "@/components/sections/PageHero";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import { FooterCta } from "@/components/sections/FooterCta";
import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { coachingPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Coaching — Yuri Buzzi",
  description: coachingPage.sub,
};

export default function Coaching() {
  const c = coachingPage;
  return (
    <>
      <Navbar light />
      <main>
        <PageHero
          eyebrow={c.eyebrow}
          titleLead="Coaching that helps you be"
          titleAccent="heard."
          sub={c.sub}
        />

        <Services />

        {/* Approach split */}
        <section className="section split">
          <div className="container split__grid split__grid--reverse">
            <Reveal className="split__body">
              <span className="eyebrow">{c.approach.label}</span>
              <h2 className="section-title">
                {c.approach.titleLead} <span className="accent">{c.approach.titleAccent}</span>
              </h2>
              {c.approach.body.map((p) => (
                <p key={p} className="split__text">{p}</p>
              ))}
            </Reveal>
            <div className="split__media">
              <Figure src={c.approach.image} alt="Yuri Buzzi coaching" label="Image" className="split__img" />
            </div>
          </div>
        </section>

        <Process />
        <Pricing />
      </main>
      <FooterCta />
    </>
  );
}
