import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getArticles } from "@/lib/content";
import { formatDate, href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { NewsList } from "@/components/NewsList";
import { ArrowRight } from "@/components/Icons";

export const revalidate = 300;

export function generateMetadata(): Metadata {
  const t = getDictionary().news;
  return pageMetadata({ path: "/actualites", title: t.title, description: t.heroLead, image: "/images/team-session.jpg" });
}

export default async function NewsPage() {
  const articles = await getArticles();
  const dict = getDictionary();
  const t = dict.news;
  const [lead] = articles;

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
          {lead && (
            <Link href={href(`/actualites/${lead.slug}`)} className="news-featured card-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="media">
                <Image src={lead.image} alt={lead.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 58vw" />
              </div>
              <div className="stack">
                <div className="news-card__meta">
                  <span className="news-card__cat">{dict.newsCategories[lead.category]}</span>
                  <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                </div>
                <h2 className="news-featured__title">{lead.title}</h2>
                <p className="lead">{lead.excerpt}</p>
                <span className="link-arrow">
                  {dict.common.readArticle}
                  <ArrowRight />
                </span>
              </div>
            </Link>
          )}
          <NewsList dict={dict} articles={articles.slice(1)} />
        </div>
      </section>
    </>
  );
}
