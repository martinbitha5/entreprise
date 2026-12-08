import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";

export function generateMetadata(): Metadata {
  const t = getDictionary().legal;
  return { ...pageMetadata({ path: "/mentions-legales", title: t.title, description: t.sections[1].text[0] }), robots: { index: false } };
}

export default function LegalPage() {
  const dict = getDictionary();
  const t = dict.legal;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.updated}
        crumbs={[{ label: dict.nav.home, href: href() }, { label: t.title }]}
        crumbLabel={dict.a11y.breadcrumb}
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <div className="legal">
            {t.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                <h2 id={`${s.id}-title`}>{s.title}</h2>
                {s.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
