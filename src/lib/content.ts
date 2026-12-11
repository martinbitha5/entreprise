import "server-only";
import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/server";
import { articles as staticArticles, type Article, type NewsCategory } from "@/content/news";
import { leaders as staticLeaders, type Leader } from "@/content/leadership";

/**
 * Contenus du site gérés depuis le backoffice (Supabase).
 * Si la base ne répond pas, le site affiche le contenu livré avec le code
 * (src/content), pour ne jamais présenter une page vide.
 */

/** Durée maximale avant qu'une page publique relise la base (le backoffice force aussi la mise à jour). */
export const CONTENT_REVALIDATE = 300;

export type Job = {
  slug: string;
  title: string;
  division: "group" | "tech" | "travel" | "trading";
  team: string;
  location: string;
  contract: string;
  summary: string;
  description: string[];
};

export const getArticles = cache(async (): Promise<Article[]> => {
  const { data, error } = await createPublicClient()
    .from("articles")
    .select("slug, published_on, category, title, excerpt, body, image, image_alt")
    .eq("published", true)
    .order("published_on", { ascending: false })
    .order("created_at", { ascending: false });
  if (error || !data) {
    if (error) console.error("[content] articles", error.message);
    return staticArticles;
  }
  return data.map((a) => ({
    slug: a.slug,
    date: a.published_on,
    category: a.category as NewsCategory,
    title: a.title,
    excerpt: a.excerpt,
    body: a.body,
    image: a.image,
    imageAlt: a.image_alt,
  }));
});

export async function getArticle(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug);
}

export const getLeaders = cache(async (): Promise<Leader[]> => {
  const { data, error } = await createPublicClient()
    .from("leaders")
    .select("slug, name, role, photo, photo_alt, bio, social")
    .eq("published", true)
    .order("position")
    .order("name");
  if (error || !data) {
    if (error) console.error("[content] leaders", error.message);
    return staticLeaders;
  }
  return data.map((l) => ({
    slug: l.slug,
    name: l.name,
    role: l.role,
    photo: l.photo,
    photoAlt: l.photo_alt,
    bio: l.bio,
    social: l.social,
  }));
});

export async function getLeader(slug: string) {
  return (await getLeaders()).find((l) => l.slug === slug);
}

export const getJobs = cache(async (): Promise<Job[]> => {
  const { data, error } = await createPublicClient()
    .from("jobs")
    .select("slug, title, division, team, location, contract, summary, description")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) console.error("[content] jobs", error.message);
  return (data as Job[] | null) ?? [];
});

export async function getJob(slug: string) {
  return (await getJobs()).find((j) => j.slug === slug);
}
