import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { divisions } from "@/content/divisions";
import { products } from "@/content/products";
import { articles } from "@/content/news";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/businesses",
    ...divisions.map((d) => `/businesses/${d.slug}`),
    "/products",
    ...products.map((p) => `/products/${p.slug}`),
    "/innovation",
    "/careers",
    "/news",
    ...articles.map((a) => `/news/${a.slug}`),
    "/contact",
  ];

  return paths.map((path) => ({
    url: `${SITE_URL}/en${path}`,
    changeFrequency: path.startsWith("/news") ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
    },
  }));
}
