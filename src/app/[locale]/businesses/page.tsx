import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight } from "@/components/Icons";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale).businesses;
  return pageMetadata({ locale, path: "/businesses", title: t.title, description: t.heroLead });
}

export default async function BusinessesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const t = dict.businesses;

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
          {divisions.map((d) => (
            <article
              key={d.slug}
              className="business-row"
              style={{ "--accent": d.color } as React.CSSProperties}
              aria-labelledby={`business-${d.slug}`}
            >
              <Link href={href(locale, `/businesses/${d.slug}`)} className="business-row__media card-link" data-reveal tabIndex={-1} aria-hidden="true">
                <div className="media">
                  <Image src={d.heroImage} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
              </Link>
              <div className="business-row__text" data-reveal>
                <span className="division-card__bar" />
                <h2 className="division-card__name" id={`business-${d.slug}`}>
                  {d.name}
                </h2>
                <p className="h2" style={{ color: "var(--ink)", fontSize: "clamp(1.75rem, 1.3rem + 1.5vw, 2.5rem)" }}>
                  {d.tagline[locale]}
                </p>
                <p className="lead">{d.intro[locale]}</p>
                <ul className="business-row__list">
                  {d.capabilities.slice(0, 5).map((c) => (
                    <li key={c.title.en} className="tag">
                      <span className="tag__dot" />
                      {c.title[locale]}
                    </li>
                  ))}
                </ul>
                <div className="btn-row" style={{ marginTop: 8 }}>
                  <Link href={href(locale, `/businesses/${d.slug}`)} className="btn btn--primary">
                    {t.discover} {d.name}
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBand title={dict.home.contactTitle} text={dict.home.contactText} cta={dict.common.contactUs} href={href(locale, "/contact?topic=business")} />
        </div>
      </section>
    </>
  );
}
