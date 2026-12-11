import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { getArticle, getArticles } from "@/lib/content";
import { formatDate, href, SITE_NAME, SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { NewsCard } from "@/components/Cards";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  return { article };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { article } = await load(params);
  return pageMetadata({
    path: `/actualites/${article.slug}`,
    title: article.title,
    description: article.excerpt,
    image: article.image,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { article } = await load(params);
  const dict = getDictionary();
  const related = (await getArticles()).filter((a) => a.slug !== article.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    inLanguage: "fr",
    image: `${SITE_URL}${article.image}`,
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: `${SITE_URL}/actualites/${article.slug}`,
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
                  { label: dict.nav.home, href: href() },
                  { label: dict.news.title, href: href("/actualites") },
                  { label: article.title },
                ]}
              />
              <div className="article__meta">
                <span className="news-card__cat">{dict.newsCategories[article.category]}</span>
                <span>
                  {dict.news.published} <time dateTime={article.date}>{formatDate(article.date)}</time>
                </span>
              </div>
              <h1 className="h1" style={{ fontSize: "clamp(2rem, 1.4rem + 2.6vw, 3.5rem)" }}>
                {article.title}
              </h1>
              <p className="lead">{article.excerpt}</p>
            </div>
            <div className="page-hero__image">
              <div className="media">
                <Image src={article.image} alt={article.imageAlt} fill priority sizes="(max-width: 1408px) 100vw, 1280px" />
              </div>
            </div>
          </div>
        </header>
        <div className="container">
          <div className="article__body">
            {article.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p style={{ fontSize: "1rem" }}>
              <Link href={href("/actualites")} className="text-link">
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
                <NewsCard key={a.slug} article={a} dict={dict} delay={i * 80} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
