import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { HEADQUARTERS_LINES, href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { TopicLink } from "@/components/TopicLink";

export function generateMetadata(): Metadata {
  const t = getDictionary().contact;
  return pageMetadata({ path: "/contact", title: t.title, description: t.heroLead });
}

export default function ContactPage() {
  const dict = getDictionary();
  const t = dict.contact;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        crumbs={[{ label: dict.nav.home, href: href() }, { label: t.title }]}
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
                      <TopicLink href={href(`/contact?topic=${c.key}`)}>{t.selectTopic}</TopicLink>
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
                    <dt>{t.hqLabel}</dt>
                    <dd>
                      <address className="hq-address">
                        {HEADQUARTERS_LINES.map((line) => (
                          <span key={line}>{line}</span>
                        ))}
                      </address>
                      <a
                        className="text-link"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HEADQUARTERS_LINES.join(", "))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.hqMap}
                      </a>
                    </dd>
                  </div>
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
              <ContactForm dict={dict} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
