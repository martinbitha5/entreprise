import { getDictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { HEADQUARTERS, SITE_NAME, SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/Reveal";

const dict = getDictionary();

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description: dict.meta.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${HEADQUARTERS.street}, ${HEADQUARTERS.building}`,
      addressLocality: HEADQUARTERS.city,
      addressCountry: "CD",
    },
    foundingLocation: { "@type": "Place", name: "République démocratique du Congo" },
    areaServed: [
      { "@type": "Country", name: "République démocratique du Congo" },
      { "@type": "Place", name: "Afrique" },
    ],
    subOrganization: divisions.map((d) => ({
      "@type": "Organization",
      name: d.name,
      description: d.summary,
      url: `${SITE_URL}/activites/${d.slug}`,
    })),
  };

  return (
    <>
      <a href="#main" className="skip-link">
        {dict.a11y.skip}
      </a>
      <Header
        nav={dict.nav}
        a11y={dict.a11y}
        divisions={divisions.map((d) => ({ slug: d.slug, name: d.name, color: d.color, summary: d.tagline }))}
      />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer dict={dict} />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
    </>
  );
}
