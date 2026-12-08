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

/** Siège de GOBLAIRE GROUP, en République démocratique du Congo. */
export const HEADQUARTERS = {
  building: "Immeuble Equity BCDC, 11ᵉ niveau",
  street: "15, boulevard du 30 Juin",
  city: "Kinshasa",
  country: "République démocratique du Congo",
} as const;

export const HEADQUARTERS_LINES = [
  HEADQUARTERS.building,
  HEADQUARTERS.street,
  `${HEADQUARTERS.city}, ${HEADQUARTERS.country}`,
] as const;
