import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Division } from "@/content/divisions";
import type { Product } from "@/content/products";
import type { Article } from "@/content/news";
import { formatDate, href } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

type CSSVars = React.CSSProperties & Record<`--${string}`, string>;

export function DivisionCard({ division, cta, delay = 0 }: { division: Division; cta: string; delay?: number }) {
  return (
    <Link
      href={href(`/activites/${division.slug}`)}
      className="division-card card-link"
      style={{ "--accent": division.color, "--reveal-delay": `${delay}ms` } as CSSVars}
      data-reveal
    >
      <div className="media">
        <Image src={division.heroImage} alt={division.heroAlt} fill sizes="(max-width: 960px) 100vw, 33vw" />
      </div>
      <div className="division-card__body">
        <span className="division-card__bar" />
        <h3 className="division-card__name">{division.name}</h3>
        <p className="division-card__tagline">{division.tagline}</p>
        <p className="division-card__summary">{division.summary}</p>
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

export function ProductCard({ product, dict, sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw", priority = false }: {
  product: Product;
  dict: Dictionary;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Link href={href(`/produits/${product.slug}`)} className="product-card card-link" data-reveal>
      <div className="media">
        <Image src={product.image} alt={product.imageAlt} fill sizes={sizes} priority={priority} />
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">{product.category}</span>
          <StatusLabel status={product.status} dict={dict} />
        </div>
        <h3>{product.name}</h3>
        <p className="product-card__tagline">{product.tagline}</p>
      </div>
      <div className="product-card__foot">
        <span className="link-arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}

export function NewsCard({ article, dict, delay = 0 }: { article: Article; dict: Dictionary; delay?: number }) {
  return (
    <Link
      href={href(`/actualites/${article.slug}`)}
      target="_blank"
      rel="noopener noreferrer"
      className="news-card card-link"
      style={{ "--reveal-delay": `${delay}ms` } as CSSVars}
      data-reveal
    >
      <div className="media">
        <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" />
      </div>
      <div className="news-card__meta">
        <span className="news-card__cat">{dict.newsCategories[article.category]}</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </div>
      <h3 className="news-card__title">{article.title}</h3>
      <p className="news-card__excerpt">{article.excerpt}</p>
    </Link>
  );
}
