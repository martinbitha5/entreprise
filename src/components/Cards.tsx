import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Division } from "@/content/divisions";
import { getDivision } from "@/content/divisions";
import type { Product } from "@/content/products";
import type { Article } from "@/content/news";
import { formatDate, href } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

type CSSVars = React.CSSProperties & Record<`--${string}`, string>;

export function DivisionCard({ division, locale, cta, delay = 0 }: { division: Division; locale: Locale; cta: string; delay?: number }) {
  return (
    <Link
      href={href(locale, `/businesses/${division.slug}`)}
      className="division-card card-link"
      style={{ "--accent": division.color, "--reveal-delay": `${delay}ms` } as CSSVars}
      data-reveal
    >
      <div className="media">
        <Image src={division.heroImage} alt={division.heroAlt[locale]} fill sizes="(max-width: 960px) 100vw, 33vw" />
      </div>
      <div className="division-card__body">
        <span className="division-card__bar" />
        <h3 className="division-card__name">{division.name}</h3>
        <p className="division-card__tagline">{division.tagline[locale]}</p>
        <p className="division-card__summary">{division.summary[locale]}</p>
        <span className="link-arrow">
          {cta}
          <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}

export function StatusLabel({ status, dict }: { status: Product["status"]; dict: Dictionary }) {
  return <span className={`status status--${status}`}>{dict.status[status]}</span>;
}

export function ProductCard({ product, locale, dict, sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw", priority = false }: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  sizes?: string;
  priority?: boolean;
}) {
  const division = getDivision(product.division);
  return (
    <Link
      href={href(locale, `/products/${product.slug}`)}
      className="product-card card-link"
      style={{ "--accent": division?.color ?? "var(--ink)" } as CSSVars}
      data-reveal
    >
      <div className="media">
        <Image src={product.image} alt={product.imageAlt[locale]} fill sizes={sizes} priority={priority} />
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__division">{division?.name}</span>
          <StatusLabel status={product.status} dict={dict} />
        </div>
        <h3>{product.name[locale]}</h3>
        <p className="product-card__tagline">{product.tagline[locale]}</p>
      </div>
      <div className="product-card__foot">
        <span className="link-arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}

export function NewsCard({ article, locale, dict, delay = 0 }: { article: Article; locale: Locale; dict: Dictionary; delay?: number }) {
  return (
    <Link
      href={href(locale, `/news/${article.slug}`)}
      className="news-card card-link"
      style={{ "--reveal-delay": `${delay}ms` } as CSSVars}
      data-reveal
    >
      <div className="media">
        <Image src={article.image} alt={article.imageAlt[locale]} fill sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" />
      </div>
      <div className="news-card__meta">
        <span className="news-card__cat">{dict.newsCategories[article.category]}</span>
        <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
      </div>
      <h3 className="news-card__title">{article.title[locale]}</h3>
      <p className="news-card__excerpt">{article.excerpt[locale]}</p>
    </Link>
  );
}
