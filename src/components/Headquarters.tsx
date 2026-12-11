import Image from "next/image";
import Link from "next/link";
import { HEADQUARTERS_LINES, href } from "@/lib/site";

export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HEADQUARTERS_LINES.join(", "))}`;

/** Le siège du groupe : texte à gauche, photo de l'immeuble Equity BCDC à droite. */
export function Headquarters({
  label,
  title,
  text,
  mapLabel,
  link,
  tone = "light",
}: {
  label: string;
  title: string;
  text: string;
  mapLabel: string;
  link?: { path: string; label: string };
  tone?: "light" | "dark";
}) {
  return (
    <section className={`hq hq--${tone}`} aria-labelledby="hq-title">
      <div className="container hq__inner">
        <div className="hq__text" data-reveal>
          <p className="hq__label">{label}</p>
          <h2 className="hq__title" id="hq-title">
            {title}
          </h2>
          <p className="hq__lead">{text}</p>
          <address className="hq__address">
            {HEADQUARTERS_LINES.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <div className="hq__actions">
            {link && (
              <Link href={href(link.path)} className="pill pill--filled">
                {link.label}
              </Link>
            )}
            <a href={MAP_URL} className="pill pill--tonal" target="_blank" rel="noopener noreferrer">
              {mapLabel}
            </a>
          </div>
        </div>
        <figure className="hq__photo" data-reveal>
          <Image
            src="/images/siege-equity-bcdc.webp"
            alt="L’immeuble Equity BCDC, boulevard du 30 Juin à Kinshasa"
            fill
            sizes="(max-width: 860px) 100vw, 40vw"
          />
        </figure>
      </div>
    </section>
  );
}
