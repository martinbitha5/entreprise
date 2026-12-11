import type { MetadataRoute } from "next";
import { divisions } from "@/content/divisions";
import { products } from "@/content/products";
import { articles } from "@/content/news";
import { leaders } from "@/content/leadership";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/a-propos",
    "/a-propos/direction",
    ...leaders.map((l) => `/a-propos/direction/${l.slug}`),
    "/activites",
    ...divisions.map((d) => `/activites/${d.slug}`),
    "/produits",
    ...products.map((p) => `/produits/${p.slug}`),
    "/innovation",
    "/carrieres",
    "/actualites",
    ...articles.map((a) => `/actualites/${a.slug}`),
    "/contact",
    "/mentions-legales",
  ];

  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path.startsWith("/actualites") ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
