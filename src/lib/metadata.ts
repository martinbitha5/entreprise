import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type PageMetaInput = {
  /** Chemin de la page, par ex. "/a-propos". */
  path: string;
  title?: string;
  description: string;
  image?: string;
};

export function pageMetadata({ path, title, description, image = "/images/hero-earth.jpg" }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url || "/" },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      locale: "fr_FR",
      images: [{ url: `${SITE_URL}${image}`, width: 1600, height: 1067 }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
