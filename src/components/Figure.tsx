import Image from "next/image";

interface FigureProps {
  /** real image path under /public; if it 404s in dev it still lays out correctly */
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  /** when true, render a darker cinematic placeholder (for hero) */
  cinematic?: boolean;
  priority?: boolean;
}

/**
 * Image slot. Renders a real photo when one is supplied, otherwise a warm
 * on-brand gradient placeholder at the slot's aspect ratio so the layout stays
 * pixel-faithful while Yuri's real photography is dropped in later.
 */
export function Figure({
  src,
  alt,
  label,
  className = "",
  cinematic = false,
  priority = false,
}: FigureProps) {
  const useReal = !!src && !src.includes("PLACEHOLDER");

  return (
    <div
      className={`figure ${cinematic ? "figure--cinematic" : ""} ${
        useReal ? "figure--has-image" : ""
      } ${className}`}
      data-label={label}
      role="img"
      aria-label={alt}
    >
      {useReal && (
        <Image
          src={src as string}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      )}
      {!useReal && label && <span className="figure__label">{label}</span>}
    </div>
  );
}
