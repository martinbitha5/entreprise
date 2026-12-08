import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { TopicLink } from "@/components/TopicLink";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale).contact;
  return pageMetadata({ locale, path: "/contact", title: t.title, description: t.heroLead });
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const t = dict.contact;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        crumbs={[{ label: dict.nav.home, href: href(locale) }, { label: t.title }]}
        crumbLabel={dict.a11y.breadcrumb}
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-layout">
            <aside className="contact-aside">
              <div>
                <h2 className="eyebrow" style={{ marginBottom: 16 }}>
                  {t.channelsTitle}
                </h2>
                <ul className="channel-list">
                  {t.channels.map((c) => (
                    <li className="channel" key={c.key}>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                      <TopicLink href={href(locale, `/contact?topic=${c.key}`)}>{t.selectTopic}</TopicLink>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="eyebrow" style={{ marginBottom: 20 }}>
                  {t.infoTitle}
                </h2>
                <dl className="info-list">
                  <div>
                    <dt>{t.emailLabel}</dt>
                    <dd>
                      <span className="placeholder-value">{t.emailPlaceholder}</span>
                      <p className="note" style={{ marginTop: 8 }}>
                        {t.emailNote}
                      </p>
                    </dd>
                  </div>
                  <div>
                    <dt>{t.responseLabel}</dt>
                    <dd>{t.responseText}</dd>
                  </div>
                  <div>
                    <dt>{t.languagesLabel}</dt>
                    <dd>{t.languagesText}</dd>
                  </div>
                </dl>
              </div>
            </aside>
            <div className="form-card" id="contact-form">
              <ContactForm locale={locale} dict={dict} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
