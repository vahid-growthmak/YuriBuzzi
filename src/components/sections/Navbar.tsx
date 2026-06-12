"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export function Navbar({ light = false }: { light?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`nav ${scrolled || light ? "nav--scrolled" : ""}`}>
        <div className="nav__inner">
        <nav className="nav__links" aria-label="Main">
          {nav.links.map((l) => (
            <a key={l.label} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#top" className="nav__brand" aria-label={nav.brand}>
          <span className="nav__emblem font-serif">YB</span>
        </a>

        <div className="nav__right">
          <a href={nav.cta.href} className="btn btn--primary nav__cta">
            {nav.cta.label}
          </a>
          <button
            className={`nav__burger ${open ? "is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav__burger-line nav__burger-line--top" />
            <span className="nav__burger-line nav__burger-line--bottom" />
          </button>
        </div>
        </div>
      </header>

      <div className={`nav__overlay ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav className="nav__overlay-links">
          {nav.links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              style={{ transitionDelay: `${0.08 + i * 0.06}s` }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href={nav.cta.href}
            className="btn btn--primary nav__overlay-cta"
            style={{ transitionDelay: `${0.08 + nav.links.length * 0.06}s` }}
            onClick={() => setOpen(false)}
          >
            {nav.cta.label}
          </a>
        </nav>
      </div>
    </>
  );
}
