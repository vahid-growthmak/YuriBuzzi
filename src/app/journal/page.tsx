import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { PageHero } from "@/components/sections/PageHero";
import { FooterCta } from "@/components/sections/FooterCta";
import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { ArrowRightIcon } from "@/components/icons";
import { journalPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal — Yuri Buzzi",
  description: journalPage.sub,
};

export default function Journal() {
  const j = journalPage;
  return (
    <>
      <Navbar light />
      <main>
        <PageHero
          eyebrow={j.eyebrow}
          titleLead={j.titleLead}
          titleAccent={j.titleAccent}
          sub={j.sub}
        />

        <section className="section journal">
          <div className="container">
            <div className="journal__grid">
              {j.articles.map((a, i) => (
                <Reveal as="article" key={a.title} delay={(i % 3) * 90} className="post-card">
                  <Figure src={a.image} alt={a.title} label="Image" className="post-card__img" />
                  <span className="post-card__tag">{a.tag}</span>
                  <h3 className="post-card__title">{a.title}</h3>
                  <p className="post-card__excerpt">{a.excerpt}</p>
                  <span className="post-card__more">
                    Read article <ArrowRightIcon width={15} height={15} />
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="section newsletter">
          <div className="container">
            <Reveal className="newsletter__card">
              <h3 className="newsletter__title section-title">
                {j.newsletter.titleLead} <span className="accent">{j.newsletter.titleAccent}</span>
              </h3>
              <p className="newsletter__sub">{j.newsletter.sub}</p>
              <form className="newsletter__form" action="#" method="post">
                <input
                  type="email"
                  required
                  placeholder={j.newsletter.placeholder}
                  aria-label="Email address"
                  className="newsletter__input"
                />
                <button type="submit" className="btn btn--primary">
                  {j.newsletter.cta}
                </button>
              </form>
            </Reveal>
          </div>
        </section>
      </main>
      <FooterCta />
    </>
  );
}
