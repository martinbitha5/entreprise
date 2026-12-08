import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale).legal;
  return { ...pageMetadata({ locale, path: "/legal", title: t.title, description: t.sections[1].text[0] }), robots: { index: false } };
}

export default async function LegalPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const t = dict.legal;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.updated}
        crumbs={[{ label: dict.nav.home, href: href(locale) }, { label: t.title }]}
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
