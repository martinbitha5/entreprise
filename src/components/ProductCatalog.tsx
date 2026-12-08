"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { products } from "@/content/products";
import { divisions, type DivisionSlug } from "@/content/divisions";
import { ProductCard } from "./Cards";

type Filter = "all" | DivisionSlug;

export function ProductCatalog({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [filter, setFilter] = useState<Filter>("all");

  // Allow deep links such as /products?business=travel
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("business");
    if (value && divisions.some((d) => d.slug === value)) setFilter(value as DivisionSlug);
  }, []);

  const select = (value: Filter) => {
    setFilter(value);
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("business");
    else url.searchParams.set("business", value);
    window.history.replaceState(null, "", url);
  };

  const visible = filter === "all" ? products : products.filter((p) => p.division === filter);
  const t = dict.products;

  return (
    <>
      <div className="filters" role="group" aria-label={t.filterLabel}>
        <span className="filters__label">{t.filterLabel}</span>
        <button type="button" className="chip" aria-pressed={filter === "all"} onClick={() => select("all")}>
          {t.filterAll}
        </button>
        {divisions.map((d) => (
          <button key={d.slug} type="button" className="chip" aria-pressed={filter === d.slug} onClick={() => select(d.slug)}>
            <span className="chip__dot" style={{ background: d.color }} aria-hidden="true" />
            {d.name}
          </button>
        ))}
        <span className="catalog-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? t.countOne : t.countMany}
        </span>
      </div>
      {visible.length > 0 ? (
        <div className="product-grid">
          {visible.map((p) => (
            <ProductCard key={p.slug} product={p} locale={locale} dict={dict} />
          ))}
        </div>
      ) : (
        <p className="empty-state">{t.empty}</p>
      )}
    </>
  );
}
