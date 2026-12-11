import type { MetadataRoute } from "next";
import { divisions } from "@/content/divisions";
import { products } from "@/content/products";
import { getArticles, getJobs, getLeaders } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, leaders, jobs] = await Promise.all([getArticles(), getLeaders(), getJobs()]);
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
    ...jobs.map((j) => `/carrieres/${j.slug}`),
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
