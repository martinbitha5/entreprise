import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { articles, getArticle } from "@/content/news";
import { formatDate, href, SITE_NAME, SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { NewsCard } from "@/components/Cards";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));
}

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  const article = getArticle(slug);
  if (!isLocale(locale) || !article) notFound();
  return { locale: locale as Locale, article };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, article } = await load(params);
  return pageMetadata({
    locale,
    path: `/news/${article.slug}`,
    title: article.title[locale],
    description: article.excerpt[locale],
    image: article.image,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { locale, article } = await load(params);
  const dict = getDictionary(locale);
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title[locale],
    description: article.excerpt[locale],
    datePublished: article.date,
    inLanguage: locale,
    image: `${SITE_URL}${article.image}`,
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: `${SITE_URL}/${locale}/news/${article.slug}`,
  };

  return (
    <>
      <article>
        <header className="page-hero">
          <div className="container">
            <div className="article__head">
              <Breadcrumb
                label={dict.a11y.breadcrumb}
                items={[
                  { label: dict.nav.home, href: href(locale) },
                  { label: dict.news.title, href: href(locale, "/news") },
                  { label: article.title[locale] },
                ]}
              />
              <div className="article__meta">
                <span className="news-card__cat">{dict.newsCategories[article.category]}</span>
                <span>
                  {dict.news.published} <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
                </span>
              </div>
              <h1 className="h1" style={{ fontSize: "clamp(2rem, 1.4rem + 2.6vw, 3.5rem)" }}>
                {article.title[locale]}
              </h1>
              <p className="lead">{article.excerpt[locale]}</p>
            </div>
            <div className="page-hero__image">
              <div className="media">
                <Image src={article.image} alt={article.imageAlt[locale]} fill priority sizes="(max-width: 1408px) 100vw, 1280px" />
              </div>
            </div>
          </div>
        </header>
        <div className="container">
          <div className="article__body">
            {article.body[locale].map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p style={{ fontSize: "1rem" }}>
              <Link href={href(locale, "/news")} className="text-link">
                ← {dict.common.allNews}
              </Link>
            </p>
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </article>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2 className="h2" id="related-title">
                {dict.news.related}
              </h2>
            </div>
            <div className="news-grid">
              {related.map((a, i) => (
                <NewsCard key={a.slug} article={a} locale={locale} dict={dict} delay={i * 80} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
