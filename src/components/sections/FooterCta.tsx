import { Reveal } from "@/components/Reveal";
import { finalCta, footer } from "@/lib/content";

export function FooterCta() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <Reveal className="footer__cta">
          <span className="footer__emblem font-serif" aria-hidden>
            YB
          </span>
          <h2 className="section-title section-title--xl footer__cta-title">
            {finalCta.titleLead}{" "}
            <span className="accent">{finalCta.titleAccent}</span>
          </h2>
          <p className="footer__cta-sub">{finalCta.sub}</p>
          <a href={finalCta.cta.href} className="btn btn--primary btn--lg">
            {finalCta.cta.label}
          </a>
        </Reveal>

        <div className="footer__grid">
          <div className="footer__brand">
            <span className="footer__brand-name font-serif">{footer.brand}</span>
            <p className="footer__tagline">{footer.tagline}</p>
          </div>
          {footer.groups.map((g) => (
            <div key={g.title} className="footer__group">
              <span className="footer__group-title">{g.title}</span>
              <ul>
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
