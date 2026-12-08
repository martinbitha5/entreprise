import "@fontsource-variable/plus-jakarta-sans";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/Reveal";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    description: getDictionary(locale).meta.description,
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/icon.svg`,
    description: dict.meta.description,
    foundingLocation: { "@type": "Place", name: "Democratic Republic of the Congo" },
    areaServed: [
      { "@type": "Country", name: "Democratic Republic of the Congo" },
      { "@type": "Place", name: "Africa" },
    ],
    subOrganization: divisions.map((d) => ({
      "@type": "Organization",
      name: d.name,
      description: d.summary[locale],
      url: `${SITE_URL}/${locale}/businesses/${d.slug}`,
    })),
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JavaScript runs. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {dict.a11y.skip}
        </a>
        <Header
          locale={locale}
          nav={dict.nav}
          a11y={dict.a11y}
          divisions={divisions.map((d) => ({ slug: d.slug, name: d.name, color: d.color, summary: d.tagline[locale] }))}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
