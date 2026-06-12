import { Reveal } from "@/components/Reveal";

interface PageHeroProps {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  sub?: string;
  /** serif display for big editorial titles (default), or sans section style */
  serif?: boolean;
}

export function PageHero({
  eyebrow,
  titleLead,
  titleAccent,
  sub,
  serif = true,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <Reveal
          as="h1"
          delay={70}
          className={serif ? "page-hero__title display" : "page-hero__title section-title section-title--xl"}
        >
          {titleLead} <span className="accent">{titleAccent}</span>
        </Reveal>
        {sub && (
          <Reveal delay={140}>
            <p className="page-hero__sub lead">{sub}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
