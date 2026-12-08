import type { Metadata } from "next";
import { locales, ogLocales, type Locale } from "@/i18n/config";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type PageMetaInput = {
  locale: Locale;
  /** Path without locale prefix, e.g. "/about". */
  path: string;
  title?: string;
  description: string;
  image?: string;
};

export function pageMetadata({ locale, path, title, description, image = "/images/hero-earth.jpg" }: PageMetaInput): Metadata {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${SITE_URL}/${l}${suffix}`;
  languages["x-default"] = `${SITE_URL}/en${suffix}`;
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  return {
    title: title ? { absolute: fullTitle } : { absolute: `${SITE_NAME}: ${description.split(".")[0]}` },
    description,
    alternates: { canonical: `${SITE_URL}/${locale}${suffix}`, languages },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: `${SITE_URL}/${locale}${suffix}`,
      locale: ogLocales[locale],
      images: [{ url: `${SITE_URL}${image}`, width: 1600, height: 1067 }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
