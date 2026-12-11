import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { ArrowUpRight } from "@/components/Icons";
import { Headquarters } from "@/components/Headquarters";
import { StoreBadges } from "@/components/StoreBadges";
import { getProduct } from "@/content/products";

export function generateMetadata(): Metadata {
  const dict = getDictionary();
  return pageMetadata({ path: "/", title: dict.home.title, description: dict.meta.description });
}

export default function HomePage() {
  const t = getDictionary().home;
  const zola = getProduct("zola");

  return (
    <>
      {/* Grande image d'ouverture, pleine largeur */}
      <div className="g-hero">
        <Image src="/images/team-loft.jpg" alt={t.heroAlt} fill priority sizes="100vw" />
      </div>

      {/* Titre centré et action principale */}
      <section className="g-intro">
        <div className="container">
          <h1 className="g-intro__title">{t.heroTitle}</h1>
          <Link href={href("/a-propos")} className="pill pill--filled">
            {t.heroCta}
          </Link>
        </div>
      </section>

      {/* Trois cartes */}
      <section className="g-cards" aria-label={t.heroCta}>
        <div className="container g-cards__grid">
          {t.cards.map((c, i) => (
            <Link
              key={c.path}
              href={href(c.path)}
              className="g-card"
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
            >
              <div className="g-card__media">
                <Image src={c.image} alt={c.alt} fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="g-card__body">
                <span className="g-card__label">{c.label}</span>
                <p className="g-card__text">{c.text}</p>
                <ArrowUpRight size={20} className="g-card__arrow" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Le siège, à Kinshasa */}
      <Headquarters
        label={t.hqLabel}
        title={t.hqTitle}
        text={t.hqText}
        mapLabel={t.hqMap}
        link={{ path: "/a-propos", label: t.hqCta }}
      />

      {/* Mises en avant : image + titre */}
      <section className="g-features">
        <div className="container g-features__list">
          <div className="g-feature" data-reveal>
            <div className="g-feature__media">
              <Image src="/images/zola-match.webp" alt={t.zolaAlt} fill sizes="(max-width: 860px) 100vw, 40vw" />
            </div>
            <div className="g-feature__text">
              <h2 className="g-feature__title">{t.zolaTitle}</h2>
              <p className="g-feature__lead">{t.zolaText}</p>
              {zola?.stores && <StoreBadges stores={zola.stores} app={zola.name} />}
              <Link href={href("/produits/zola")} className="pill pill--tonal">
                {t.zolaCta}
              </Link>
            </div>
          </div>

          <div className="g-feature g-feature--reverse" data-reveal>
            <div className="g-feature__media">
              <Image src="/images/team-laptops.jpg" alt={t.careersAlt} fill sizes="(max-width: 860px) 100vw, 40vw" />
            </div>
            <div className="g-feature__text">
              <h2 className="g-feature__title">{t.careersTitle}</h2>
              <p className="g-feature__lead">{t.careersText}</p>
              <Link href={href("/carrieres")} className="pill pill--tonal">
                {t.careersCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau arrondi d'appel à l'action */}
      <section className="g-band-wrap">
        <div className="container">
          <div className="g-band" data-reveal>
            <div>
              <h2 className="g-band__title">{t.bandTitle}</h2>
              <p className="g-band__text">{t.bandText}</p>
            </div>
            <Link href={href("/contact")} className="pill pill--filled">
              {t.bandCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
