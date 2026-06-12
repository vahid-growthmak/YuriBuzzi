"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { PlusIcon } from "@/components/icons";
import { faq } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">{faq.label}</span>
          </Reveal>
          <Reveal as="h2" delay={60} className="section-title">
            {faq.title}
          </Reveal>
        </div>

        <div className="faq__list">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 50} className="faq__item">
                <button
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.q}</span>
                  <PlusIcon
                    className={`faq__icon ${isOpen ? "is-open" : ""}`}
                    width={22}
                    height={22}
                  />
                </button>
                <div className={`faq__a ${isOpen ? "is-open" : ""}`}>
                  <p>{item.a}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
