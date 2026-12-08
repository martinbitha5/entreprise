import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { products } from "@/content/products";
import { ProductCard } from "@/components/Cards";
import { CtaBand } from "@/components/CtaBand";

export function generateMetadata(): Metadata {
  const t = getDictionary().products;
  return pageMetadata({ path: "/produits", title: t.title, description: t.heroLead, image: "/images/travel-plane.jpg" });
}

export default function ProductsPage() {
  const dict = getDictionary();
  const t = dict.products;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        crumbs={[{ label: dict.nav.home, href: href() }, { label: t.title }]}
        crumbLabel={dict.a11y.breadcrumb}
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="product-grid">
            {products.map((p, i) => (
              <ProductCard key={p.slug} product={p} dict={dict} priority={i === 0} />
            ))}
          </div>
          <p className="note" style={{ marginTop: 40 }}>
            {t.note}
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBand
            variant="light"
            title={t.interestTitle}
            text={t.interestText}
            cta={t.interestCta}
            href={href("/contact?topic=product")}
          />
        </div>
      </section>
    </>
  );
}
