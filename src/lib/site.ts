export const SITE_NAME = "GOBLAIRE GROUP";

/** URL publique du site. Définir NEXT_PUBLIC_SITE_URL en production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Chemin interne normalisé, par ex. href("/a-propos"). */
export function href(path = "/"): string {
  return path.startsWith("/") ? path : `/${path}`;
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
}
