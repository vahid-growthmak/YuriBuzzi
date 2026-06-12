"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { ConnectIcon, GrowthIcon, ShineIcon } from "@/components/icons";
import { process } from "@/lib/content";

const icons = [ConnectIcon, GrowthIcon, ShineIcon];

export function Process() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    const path = pathRef.current;
    if (!grid || !path) return;

    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      path.style.strokeDashoffset = "0";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = grid.getBoundingClientRect();
      const vh = window.innerHeight;
      // line draws as the icon row rises through this band; fully reversible
      const start = vh * 0.9;
      const end = vh * 0.45;
      const p = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      path.style.strokeDashoffset = `${len * (1 - p)}`;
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
    <section className="section process">
      <div className="container">
        <div className="process__grid" ref={gridRef}>
          <svg
            className="process__line"
            viewBox="0 0 1000 64"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              ref={pathRef}
              d="M 167 34 C 290 4, 388 64, 500 34 C 612 4, 710 64, 833 34"
              fill="none"
              stroke="rgba(153, 88, 42, 0.5)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          {process.steps.map((s, i) => {
            const Icon = icons[i] ?? ConnectIcon;
            return (
              <Reveal key={s.title} delay={i * 130} className="process__step">
                <span className="process__icon">
                  <Icon width={26} height={26} />
                </span>
                <h3 className="process__title">{s.title}</h3>
                <p className="process__desc">{s.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
