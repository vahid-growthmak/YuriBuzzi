import { featured } from "@/lib/content";

export function Featured() {
  const row = [...featured.logos, ...featured.logos];
  return (
    <section className="featured" id="featured">
      <div className="container">
        <span className="featured__label">{featured.label}</span>
        <div className="featured__marquee">
          <div className="marquee-track">
            {row.map((logo, i) => (
              <span key={`${logo}-${i}`} className="featured__logo font-serif">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
