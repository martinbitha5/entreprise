import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { getProduct, products } from "@/content/products";
import { href, SITE_NAME } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { ProductCard, StatusLabel } from "@/components/Cards";
import { StoreBadges } from "@/components/StoreBadges";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return { product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product } = await load(params);
  return pageMetadata({
    path: `/produits/${product.slug}`,
    title: product.name,
    description: product.description,
    image: product.image,
  });
}

export default async function ProductPage({ params }: Props) {
  const { product } = await load(params);
  const dict = getDictionary();
  const t = dict.products;
  const more = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="product-hero">
            <div className="product-hero__text">
              <Breadcrumb
                label={dict.a11y.breadcrumb}
                items={[
                  { label: dict.nav.home, href: href() },
                  { label: dict.nav.products, href: href("/produits") },
                  { label: product.name },
                ]}
              />
              <span className="product-card__category">{product.category}</span>
              <h1 className="h1">{product.name}</h1>
              <p className="lead">{product.tagline}</p>
              <dl className="facts">
                <div>
                  <dt>{dict.common.status}</dt>
                  <dd>
                    <StatusLabel status={product.status} dict={dict} />
                  </dd>
                </div>
                <div>
                  <dt>{dict.common.category}</dt>
                  <dd>{product.category}</dd>
                </div>
                <div>
                  <dt>{dict.common.owner}</dt>
                  <dd>{SITE_NAME}</dd>
                </div>
              </dl>
              {product.stores && <StoreBadges stores={product.stores} app={product.name} />}
              {product.website && (
                <div className="btn-row">
                  <a href={product.website} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
                    Visiter le site de {product.name}
                  </a>
                </div>
              )}
            </div>
            <div className="media">
              <Image src={product.image} alt={product.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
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
              {product.description}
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
              <div className="feature" key={f.title}>
                <span className="feature__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p className="feature__text">{f.text}</p>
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
            href={href(`/contact?topic=product&product=${product.slug}`)}
          />
        </div>
      </section>

      {more.length > 0 && (
        <section className="section section--cool" aria-labelledby="more-products">
        <div className="container">
          <div className="section-head section-head--row" data-reveal>
            <div>
              <h2 className="h2" id="more-products">
                {t.moreTitle}
              </h2>
            </div>
            <Link href={href("/produits")} className="btn btn--secondary">
              {dict.common.allProducts}
            </Link>
          </div>
          <div className="product-grid">
            {more.map((p) => (
              <ProductCard key={p.slug} product={p} dict={dict} />
            ))}
          </div>
        </div>
      </section>
      )}
    </div>
  );
}
