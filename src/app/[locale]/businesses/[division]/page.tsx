import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { divisions, getDivision } from "@/content/divisions";
import { products } from "@/content/products";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { ProductCard } from "@/components/Cards";
import { ArrowUpRight } from "@/components/Icons";

type Props = { params: Promise<{ locale: string; division: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => divisions.map((d) => ({ locale, division: d.slug })));
}

async function load(params: Props["params"]) {
  const { locale, division: slug } = await params;
  const division = getDivision(slug);
  if (!isLocale(locale) || !division) notFound();
  return { locale: locale as Locale, division };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, division } = await load(params);
  return pageMetadata({
    locale,
    path: `/businesses/${division.slug}`,
    title: division.name,
    description: division.intro[locale],
    image: division.heroImage,
  });
}

export default async function DivisionPage({ params }: Props) {
  const { locale, division } = await load(params);
  const dict = getDictionary(locale);
  const t = dict.businesses;
  const accent = { "--accent": division.color } as React.CSSProperties;
  const divisionProducts = products.filter((p) => p.division === division.slug);
  const others = divisions.filter((d) => d.slug !== division.slug);

  return (
    <div style={accent}>
      <section className="division-hero">
        <div className="division-hero__bg">
          <Image src={division.heroImage} alt="" fill priority sizes="100vw" />
        </div>
        <div className="container">
          <div className="division-hero__content">
            <Breadcrumb
              label={dict.a11y.breadcrumb}
              items={[
                { label: dict.nav.home, href: href(locale) },
                { label: dict.nav.businesses, href: href(locale, "/businesses") },
                { label: division.name },
              ]}
            />
            <p className="division-hero__name">
              <span />
              {division.name}
            </p>
            <h1 className="h1">{division.tagline[locale]}</h1>
            <p className="lead">{division.summary[locale]}</p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className="intro-statement" data-reveal>
            <Eyebrow>{dict.common.partOf}</Eyebrow>
            <div className="intro-statement__text">
              <p className="h2" style={{ color: "var(--ink)", fontSize: "clamp(1.625rem, 1.2rem + 1.5vw, 2.5rem)" }}>
                {division.intro[locale]}
              </p>
              {division.body[locale].map((p) => (
                <p className="lead" key={p}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section section--surface" aria-labelledby="capabilities-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="h2" id="capabilities-title">
              {division.focusTitle[locale]}
            </h2>
          </div>
          <div className={division.capabilities.length % 4 === 0 ? "feature-grid feature-grid--4" : "feature-grid"} data-reveal>
            {division.capabilities.map((c, i) => (
              <div className="feature" key={c.title.en}>
                <span className="feature__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title[locale]}</h3>
                <p className="feature__text">{c.text[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight */}
      <section className="section">
        <div className="container">
          <div className="highlight" data-reveal>
            <div className="highlight__text">
              <p className="highlight__eyebrow">{division.highlight.eyebrow[locale]}</p>
              <h2 className="h2">{division.highlight.title[locale]}</h2>
              <p className="lead">{division.highlight.text[locale]}</p>
            </div>
            <div className="media">
              <Image src={division.secondaryImage} alt={division.secondaryAlt[locale]} fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      {divisionProducts.length > 0 && (
        <section className="section section--cool" aria-labelledby="division-products">
          <div className="container">
            <div className="section-head section-head--row" data-reveal>
              <div>
                <h2 className="h2" id="division-products">
                  {t.productsTitle} {division.name}
                </h2>
              </div>
              <Link href={href(locale, `/products?business=${division.slug}`)} className="btn btn--secondary">
                {dict.common.allProducts}
              </Link>
            </div>
            <div className="product-grid">
              {divisionProducts.map((p) => (
                <ProductCard key={p.slug} product={p} locale={locale} dict={dict} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="section">
        <div className="container">
          <CtaBand
            title={`${t.contactTitle} ${division.name}${locale === "fr" ? " ?" : "?"}`}
            text={t.contactText}
            cta={dict.common.contactUs}
            href={href(locale, `/contact?topic=business&business=${division.slug}`)}
          />
        </div>
      </section>

      {/* Other businesses */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="other-businesses">
        <div className="container">
          <h2 className="eyebrow" id="other-businesses" style={{ marginBottom: 32 }}>
            {t.otherTitle}
          </h2>
          <div className="duo">
            {others.map((d) => (
              <Link key={d.slug} href={href(locale, `/businesses/${d.slug}`)} className="duo__panel" data-reveal style={{ minHeight: 360 }}>
                <div className="duo__bg">
                  <Image src={d.heroImage} alt="" fill sizes="(max-width: 860px) 100vw, 50vw" />
                </div>
                <div className="duo__content">
                  <p className="division-hero__name" style={{ "--accent": d.color } as React.CSSProperties}>
                    <span />
                    {d.name}
                  </p>
                  <h3 style={{ color: "#fff", fontSize: "1.5rem", fontWeight: 400 }}>{d.tagline[locale]}</h3>
                  <span className="link-arrow" style={{ color: "#fff" }}>
                    {dict.common.discover}
                    <ArrowUpRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
