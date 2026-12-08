import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getDivision } from "@/content/divisions";
import { getProduct, products } from "@/content/products";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { ProductCard, StatusLabel } from "@/components/Cards";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) notFound();
  return { locale: locale as Locale, product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, product } = await load(params);
  return pageMetadata({
    locale,
    path: `/products/${product.slug}`,
    title: product.name[locale],
    description: product.description[locale],
    image: product.image,
  });
}

export default async function ProductPage({ params }: Props) {
  const { locale, product } = await load(params);
  const dict = getDictionary(locale);
  const t = dict.products;
  const division = getDivision(product.division)!;
  const more = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div style={{ "--accent": division.color } as React.CSSProperties}>
      <section className="page-hero">
        <div className="container">
          <div className="product-hero">
            <div className="product-hero__text">
              <Breadcrumb
                label={dict.a11y.breadcrumb}
                items={[
                  { label: dict.nav.home, href: href(locale) },
                  { label: dict.nav.products, href: href(locale, "/products") },
                  { label: product.name[locale] },
                ]}
              />
              <span className="product-card__division">{division.name}</span>
              <h1 className="h1">{product.name[locale]}</h1>
              <p className="lead">{product.tagline[locale]}</p>
              <dl className="facts">
                <div>
                  <dt>{dict.common.status}</dt>
                  <dd>
                    <StatusLabel status={product.status} dict={dict} />
                  </dd>
                </div>
                <div>
                  <dt>{dict.common.category}</dt>
                  <dd>{product.category[locale]}</dd>
                </div>
                <div>
                  <dt>{dict.common.division}</dt>
                  <dd>
                    <Link href={href(locale, `/businesses/${division.slug}`)}>{division.name}</Link>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="media">
              <Image src={product.image} alt={product.imageAlt[locale]} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="overview-title">
        <div className="container">
          <div className="intro-statement" data-reveal>
            <Eyebrow>
              <span id="overview-title">{t.overview}</span>
            </Eyebrow>
            <p className="h2" style={{ color: "var(--ink)", fontSize: "clamp(1.5rem, 1.15rem + 1.3vw, 2.25rem)" }}>
              {product.description[locale]}
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="features-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="h2" id="features-title">
              {t.features}
            </h2>
          </div>
          <div className="feature-grid feature-grid--4" data-reveal>
            {product.features.map((f, i) => (
              <div className="feature" key={f.title.en}>
                <span className="feature__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title[locale]}</h3>
                <p className="feature__text">{f.text[locale]}</p>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 32 }}>
            {t.note}
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBand
            title={t.interestTitle}
            text={t.interestText}
            cta={t.interestCta}
            href={href(locale, `/contact?topic=product&product=${product.slug}`)}
          />
        </div>
      </section>

      <section className="section section--cool" aria-labelledby="more-products">
        <div className="container">
          <div className="section-head section-head--row" data-reveal>
            <div>
              <h2 className="h2" id="more-products">
                {t.moreTitle}
              </h2>
            </div>
            <Link href={href(locale, "/products")} className="btn btn--secondary">
              {dict.common.allProducts}
            </Link>
          </div>
          <div className="product-grid">
            {more.map((p) => (
              <ProductCard key={p.slug} product={p} locale={locale} dict={dict} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
