"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { articles, type NewsCategory } from "@/content/news";
import { NewsCard } from "./Cards";

export function NewsList({ locale, dict, skip = 0 }: { locale: Locale; dict: Dictionary; skip?: number }) {
  const [filter, setFilter] = useState<"all" | NewsCategory>("all");
  const list = articles.slice(skip);
  const categories = Array.from(new Set(list.map((a) => a.category)));
  const visible = filter === "all" ? list : list.filter((a) => a.category === filter);

  if (list.length === 0) return null;

  return (
    <>
      {categories.length > 1 && (
        <div className="filters" role="group" aria-label={dict.news.filterLabel}>
          <span className="filters__label">{dict.news.filterLabel}</span>
          <button type="button" className="chip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            {dict.news.filterAll}
          </button>
          {categories.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {dict.newsCategories[c]}
            </button>
          ))}
        </div>
      )}
      {visible.length > 0 ? (
        <div className="news-grid">
          {visible.map((a, i) => (
            <NewsCard key={a.slug} article={a} locale={locale} dict={dict} delay={(i % 3) * 80} />
          ))}
        </div>
      ) : (
        <p className="empty-state">{dict.news.empty}</p>
      )}
    </>
  );
}
