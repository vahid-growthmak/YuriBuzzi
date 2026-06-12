import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { PageHero } from "@/components/sections/PageHero";
import { FooterCta } from "@/components/sections/FooterCta";
import { Reveal } from "@/components/Reveal";
import { contactPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact — Yuri Buzzi",
  description: contactPage.sub,
};

export default function Contact() {
  const c = contactPage;
  return (
    <>
      <Navbar light />
      <main>
        <PageHero
          eyebrow={c.eyebrow}
          titleLead={c.titleLead}
          titleAccent={c.titleAccent}
          sub={c.sub}
        />

        <section className="section contact">
          <div className="container contact__grid">
            {/* Booking */}
            <Reveal className="contact__panel contact__panel--book">
              <span className="eyebrow">{c.booking.label}</span>
              <h2 className="contact__panel-title section-title">{c.booking.title}</h2>
              <p className="contact__panel-body">{c.booking.body}</p>
              <a
                href={c.booking.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                {c.booking.cta.label}
              </a>
            </Reveal>

            {/* Message form */}
            <Reveal delay={100} className="contact__panel contact__panel--form">
              <h2 className="contact__panel-title section-title">{c.form.title}</h2>
              <form className="contact__form" action="#" method="post">
                {c.form.fields.map((f) =>
                  f.type === "textarea" ? (
                    <label key={f.name} className="field field--full">
                      <span className="field__label">{f.label}</span>
                      <textarea
                        name={f.name}
                        rows={5}
                        placeholder={f.placeholder}
                        className="field__input"
                      />
                    </label>
                  ) : (
                    <label key={f.name} className="field">
                      <span className="field__label">{f.label}</span>
                      <input
                        type={f.type}
                        name={f.name}
                        placeholder={f.placeholder}
                        className="field__input"
                      />
                    </label>
                  )
                )}
                <button type="submit" className="btn btn--primary contact__submit">
                  {c.form.submit}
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
