"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { problem } from "@/lib/content";

// scattered resting positions + a per-card parallax speed (px of drift) and a
// small static tilt, to mirror the template's floating-cards composition
// each card orbits a small circle as the section scrolls through view;
// distinct phase + radius so they sit at different points around their orbits
const TAU = Math.PI * 2;
const cards = [
  { pos: { top: "4%", left: "1%" }, radius: 18, phase: (0 / 6) * TAU, tilt: -3 },
  { pos: { top: "1%", right: "3%" }, radius: 22, phase: (1 / 6) * TAU, tilt: 2.5 },
  { pos: { top: "40%", left: "-2%" }, radius: 16, phase: (2 / 6) * TAU, tilt: 2 },
  { pos: { top: "46%", right: "-1%" }, radius: 20, phase: (3 / 6) * TAU, tilt: -2.5 },
  { pos: { bottom: "5%", left: "7%" }, radius: 18, phase: (4 / 6) * TAU, tilt: 3 },
  { pos: { bottom: "1%", right: "8%" }, radius: 22, phase: (5 / 6) * TAU, tilt: -2 },
];
// fraction of a full circle the cards sweep across the whole scroll-through
// (small = a slow, gentle arc rather than spinning loops)
const ORBIT = 0.16;

export function Problem() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.innerWidth < 760) {
        innerRefs.current.forEach((el, i) => {
          if (el) el.style.transform = `rotate(${cards[i].tilt}deg)`;
        });
        return;
      }
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: -0.5 (section below) → +0.5 (section above viewport centre)
      const center = rect.top + rect.height / 2;
      const progress = (vh / 2 - center) / vh;
      innerRefs.current.forEach((el, i) => {
        if (!el) return;
        const { radius, phase, tilt } = cards[i];
        const a = progress * ORBIT * TAU + phase;
        const x = Math.cos(a) * radius;
        const y = Math.sin(a) * radius;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      className="section problem"
      aria-labelledby="problem-title"
      ref={sectionRef}
    >
      <div className="container problem__stage">
        {problem.cards.map((c, i) => (
          <Reveal
            key={c.text}
            delay={i * 110}
            className="problem__card"
            style={cards[i].pos}
          >
            <div
              className="problem__card-inner"
              ref={(el) => {
                innerRefs.current[i] = el;
              }}
              style={{ transform: `rotate(${cards[i].tilt}deg)` }}
            >
              <span className="problem__avatar" aria-hidden />
              <div>
                <span className="problem__name">{c.name}</span>
                <p className="problem__text">{c.text}</p>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal
          as="h2"
          className="problem__title section-title section-title--xl"
        >
          <span id="problem-title">
            {problem.titleLead}{" "}
            <span className="accent">{problem.titleAccent}</span>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
