import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { products } from "@/content/products";
import { articles } from "@/content/news";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Eyebrow } from "@/components/Eyebrow";
import { DivisionCard, NewsCard, ProductCard, StatusLabel } from "@/components/Cards";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { DrcFlag } from "@/components/Flag";

export function generateMetadata(): Metadata {
  const dict = getDictionary();
  return pageMetadata({ path: "/", title: dict.home.title, description: dict.meta.description });
}

export default function HomePage() {
  const dict = getDictionary();
  const t = dict.home;
  const [tech, travel, digital] = divisions;
  const [spotlight, ...otherProducts] = products;

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h1 className="display">{t.heroTitle}</h1>
            <p className="lead hero__lead">{t.heroLead}</p>
            <div className="btn-row">
              <Link href={href("/activites")} className="btn btn--primary">
                {t.heroPrimary}
                <ArrowRight />
              </Link>
              <Link href={href("/a-propos")} className="btn btn--secondary">
                {t.heroSecondary}
              </Link>
            </div>
          </div>
          <div className="hero__visual">
            <div className="media">
              <Image
                src="/images/hero-earth.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 1408px) 100vw, 1280px"
              />
            </div>
            <p className="hero__caption">
              <DrcFlag />
              {t.heroCaption}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className="intro-statement" data-reveal>
            <Eyebrow>{t.introEyebrow}</Eyebrow>
            <div className="intro-statement__text">
              <h2 className="h2">{t.introTitle}</h2>
              <p className="lead">{t.introText}</p>
              <Link href={href("/a-propos")} className="link-arrow">
                {dict.common.learnMore}
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rooted in the Congo */}
      <section className="section section--surface congo" aria-labelledby="congo-title">
        <div className="container">
          <div className="congo__head" data-reveal>
            <div className="congo__title">
              <p className="eyebrow">
                <DrcFlag />
                {t.congoEyebrow}
              </p>
              <h2 className="h2" id="congo-title">
                {t.congoTitle}
              </h2>
            </div>
            <div className="congo__text">
              <p className="lead">{t.congoText}</p>
              <Link href={href("/a-propos#commitment")} className="link-arrow">
                {t.congoCta}
                <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="feature-grid feature-grid--4" data-reveal>
            {dict.commitments.map((c, i) => (
              <div className="feature" key={c.title}>
                <span className="feature__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p className="feature__text">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="section" aria-labelledby="divisions-title">
        <div className="container">
          <div className="section-head section-head--row" data-reveal>
            <div>
              <h2 className="h2" id="divisions-title">
                {t.divisionsTitle}
              </h2>
              <p className="lead">{t.divisionsLead}</p>
            </div>
            <Link href={href("/activites")} className="btn btn--secondary">
              {dict.nav.businessesOverview}
            </Link>
          </div>
          <div className="division-grid">
            {divisions.map((d, i) => (
              <DivisionCard key={d.slug} division={d} cta={dict.common.discover} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section" aria-label={t.missionEyebrow}>
        <div className="container">
          <div className="mission" data-reveal>
            <Eyebrow>{t.missionEyebrow}</Eyebrow>
            <p className="mission__text">
              {t.missionStart}{" "}
              <span className="mission__word" style={{ "--accent": tech.color } as React.CSSProperties}>
                {t.missionTech}
              </span>
              {t.missionMiddle}{" "}
              <span className="mission__word" style={{ "--accent": travel.color } as React.CSSProperties}>
                {t.missionTravel}
              </span>{" "}
              {t.missionAnd}{" "}
              <span className="mission__word" style={{ "--accent": digital.color } as React.CSSProperties}>
                {t.missionDigital}
              </span>{" "}
              {t.missionEnd}
            </p>
          </div>
        </div>
      </section>

      {/* Produits du groupe */}
      {spotlight && (
        <section className="section section--cool" aria-labelledby="products-title">
          <div className="container">
            <div className="section-head section-head--row" data-reveal>
              <div>
                <Eyebrow>{t.productsEyebrow}</Eyebrow>
                <h2 className="h2" id="products-title">
                  {t.productsTitle}
                </h2>
                <p className="lead">{t.productsLead}</p>
              </div>
              <Link href={href("/produits")} className="btn btn--secondary">
                {dict.common.allProducts}
              </Link>
            </div>
            <div className="split">
              <div className="media ratio-4-3" data-reveal>
                <Image src={spotlight.image} alt={spotlight.imageAlt} fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <div className="split__text" data-reveal>
                <div className="product-card__meta">
                  <span className="product-card__category">{spotlight.category}</span>
                  <StatusLabel status={spotlight.status} dict={dict} />
                </div>
                <h3 className="h2">{spotlight.name}</h3>
                <p className="lead">{spotlight.description}</p>
                <div className="btn-row">
                  <Link href={href(`/produits/${spotlight.slug}`)} className="btn btn--primary">
                    {dict.common.viewProduct}
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            </div>
            {otherProducts.length > 0 && (
              <div className="product-grid" style={{ marginTop: 48 }}>
                {otherProducts.slice(0, 3).map((p) => (
                  <ProductCard key={p.slug} product={p} dict={dict} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Innovation */}
      <section className="section" aria-labelledby="innovation-title">
        <div className="container">
          <div className="split">
            <div className="media ratio-4-3" data-reveal>
              <Image src="/images/tech-datacenter.jpg" alt={divisions[0].secondaryAlt} fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="split__text" data-reveal>
              <Eyebrow>{t.innovationEyebrow}</Eyebrow>
              <h2 className="h2" id="innovation-title">
                {t.innovationTitle}
              </h2>
              <p className="lead">{t.innovationText}</p>
              <div className="btn-row">
                <Link href={href("/innovation")} className="btn btn--primary">
                  {t.innovationCta}
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section--dark" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>{t.valuesEyebrow}</Eyebrow>
            <h2 className="h2" id="values-title">
              {t.valuesTitle}
            </h2>
          </div>
          <div className="feature-grid" data-reveal>
            {dict.values.map((v, i) => (
              <div className="feature" key={v.title}>
                <span className="feature__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p className="feature__text">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="section" aria-labelledby="news-title">
        <div className="container">
          <div className="section-head section-head--row" data-reveal>
            <div>
              <Eyebrow>{t.newsEyebrow}</Eyebrow>
              <h2 className="h2" id="news-title">
                {t.newsTitle}
              </h2>
            </div>
            <Link href={href("/actualites")} className="btn btn--secondary">
              {dict.common.allNews}
            </Link>
          </div>
          <div className="news-grid">
            {articles.slice(0, 3).map((a, i) => (
              <NewsCard key={a.slug} article={a} dict={dict} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* Careers & contact */}
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="duo">
            <Link href={href("/carrieres")} className="duo__panel" data-reveal>
              <div className="duo__bg">
                <Image src="/images/team-laptops.jpg" alt="" fill sizes="(max-width: 860px) 100vw, 50vw" />
              </div>
              <div className="duo__content">
                <h2>{t.careersTitle}</h2>
                <p>{t.careersText}</p>
                <span className="btn btn--light" style={{ justifySelf: "start" }}>
                  {t.careersCta}
                  <ArrowRight />
                </span>
              </div>
            </Link>
            <Link href={href("/contact")} className="duo__panel" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
              <div className="duo__bg">
                <Image src="/images/team-office.jpg" alt="" fill sizes="(max-width: 860px) 100vw, 50vw" />
              </div>
              <div className="duo__content">
                <h2>{t.contactTitle}</h2>
                <p>{t.contactText}</p>
                <span className="btn btn--light" style={{ justifySelf: "start" }}>
                  {t.contactCta}
                  <ArrowRight />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
