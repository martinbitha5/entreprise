import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionaries";
import { articles } from "@/content/news";
import { formatDate, href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { NewsList } from "@/components/NewsList";
import { ArrowRight } from "@/components/Icons";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale).news;
  return pageMetadata({ locale, path: "/news", title: t.title, description: t.heroLead, image: "/images/team-session.jpg" });
}

export default async function NewsPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const t = dict.news;
  const [lead] = articles;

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
          {lead && (
            <Link href={href(locale, `/news/${lead.slug}`)} className="news-featured card-link">
              <div className="media">
                <Image src={lead.image} alt={lead.imageAlt[locale]} fill priority sizes="(max-width: 900px) 100vw, 58vw" />
              </div>
              <div className="stack">
                <div className="news-card__meta">
                  <span className="news-card__cat">{dict.newsCategories[lead.category]}</span>
                  <time dateTime={lead.date}>{formatDate(lead.date, locale)}</time>
                </div>
                <h2 className="news-featured__title">{lead.title[locale]}</h2>
                <p className="lead">{lead.excerpt[locale]}</p>
                <span className="link-arrow">
                  {dict.common.readArticle}
                  <ArrowRight />
                </span>
              </div>
            </Link>
          )}
          <NewsList locale={locale} dict={dict} skip={1} />
        </div>
      </section>
    </>
  );
}
