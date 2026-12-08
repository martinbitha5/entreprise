import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { ProductCatalog } from "@/components/ProductCatalog";
import { CtaBand } from "@/components/CtaBand";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale).products;
  return pageMetadata({ locale, path: "/products", title: t.title, description: t.heroLead, image: "/images/travel-plane.jpg" });
}

export default async function ProductsPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const t = dict.products;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        crumbs={[{ label: dict.nav.home, href: href(locale) }, { label: t.title }]}
        crumbLabel={dict.a11y.breadcrumb}
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ProductCatalog locale={locale} dict={dict} />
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
            href={href(locale, "/contact?topic=product")}
          />
        </div>
      </section>
    </>
  );
}
