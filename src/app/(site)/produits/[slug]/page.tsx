import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { getProduct, products } from "@/content/products";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { StatusLabel } from "@/components/Cards";
import { StoreBadges } from "@/components/StoreBadges";
import { ChipNav } from "@/components/ChipNav";
import { Phone, ProductIcon, Showcase, TileMosaic } from "@/components/ProductBlocks";
import { ArrowUpRight } from "@/components/Icons";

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
  const others = products.filter((p) => p.slug !== product.slug);
  const endId = product.stores ? "telecharger" : "lancement";

  return (
    <>
      {/* En-tête centré : icône, nom, accroche, action principale */}
      <section className="pd-head">
        <div className="container pd-head__inner">
          <Breadcrumb
            label={dict.a11y.breadcrumb}
            items={[
              { label: dict.nav.home, href: href() },
              { label: dict.nav.products, href: href("/produits") },
              { label: product.name },
            ]}
          />
          <ProductIcon product={product} size={72} />
          <h1 className="pd-head__title">{product.name}</h1>
          <p className="pd-head__lead">{product.tagline}</p>
          <div className="pd-head__meta">
            <span>{product.category}</span>
            <StatusLabel status={product.status} dict={dict} />
          </div>
          {product.stores ? (
            <StoreBadges stores={product.stores} app={product.name} />
          ) : (
            <Link href={href(`/contact?topic=product&product=${product.slug}`)} className="pill pill--filled">
              {t.launchCta}
            </Link>
          )}
        </div>
      </section>

      <ChipNav
        label={t.pageNav}
        items={[
          { id: "presentation", label: t.overviewNav },
          ...product.chapters.map((c) => ({ id: c.id, label: c.nav })),
          { id: endId, label: product.stores ? t.downloadNav : t.launchNav },
        ]}
      />

      {/* Grand visuel */}
      <div className="pp-visual">
        <Showcase product={product} priority />
      </div>

      {/* Présentation */}
      <section id="presentation" className="pd-intro">
        <div className="container">
          <p className="pd-intro__text" data-reveal>
            {product.description}
          </p>
        </div>
      </section>

      {/* Chapitres : texte + capture ou photo, en alternance */}
      <div className="pd-chapters">
        {product.chapters.map((c, i) => (
          <section key={c.id} id={c.id} className={`pd-chapter${i % 2 === 1 ? " pd-chapter--reverse" : ""}`}>
            <div className="container pd-chapter__inner">
              <div className={`pd-chapter__visual tone--${c.tone}`} data-reveal>
                {c.screen ? (
                  <Phone src={c.screen} alt={c.alt} sizes="(max-width: 860px) 60vw, 320px" />
                ) : (
                  c.photo && <Image src={c.photo} alt={c.alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
                )}
              </div>
              <div className="pd-chapter__text" data-reveal>
                <span className="pd-chapter__label">{c.label}</span>
                <h2 className="pd-chapter__title">{c.title}</h2>
                <p className="pd-chapter__lead">{c.text}</p>
                <ul className="pd-chapter__points">
                  {c.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* L'essentiel en tuiles pastel */}
      <section className="pp-product pp-product--alt">
        <div className="container">
          <div className="pp-product__head" data-reveal>
            <h2 className="pp-product__title">{t.highlightsTitle}</h2>
          </div>
          <TileMosaic product={product} />
        </div>
      </section>

      {/* Téléchargement ou lancement */}
      <section id={endId} className="pd-end">
        <div className="container">
          <div className="pd-end__card" style={{ "--g1": product.gradient[0], "--g2": product.gradient[1] } as React.CSSProperties} data-reveal>
            <ProductIcon product={product} size={64} />
            {product.stores ? (
              <>
                <h2 className="pd-end__title">Télécharge {product.name}</h2>
                <p className="pd-end__text">{t.downloadText}</p>
                <StoreBadges stores={product.stores} app={product.name} />
              </>
            ) : (
              <>
                <h2 className="pd-end__title">{t.launchTitle}</h2>
                <p className="pd-end__text">{t.launchText}</p>
                <Link href={href(`/contact?topic=product&product=${product.slug}`)} className="pill pill--filled">
                  {t.launchCta}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Autres produits */}
      {others.length > 0 && (
        <section className="pp-all" aria-labelledby="more-products">
          <div className="container">
            <h2 className="pp-all__title" id="more-products">
              {t.moreTitle}
            </h2>
            <div className="pp-all__grid">
              {others.map((p) => (
                <Link key={p.slug} href={href(`/produits/${p.slug}`)} className="pp-all__item">
                  <ProductIcon product={p} size={28} />
                  <span>{p.name}</span>
                  <ArrowUpRight size={16} className="pp-all__arrow" />
                </Link>
              ))}
              <Link href={href("/produits")} className="pp-all__item">
                <span className="pp-all__dot" aria-hidden="true" />
                <span>{dict.common.allProducts}</span>
                <ArrowUpRight size={16} className="pp-all__arrow" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
