import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ArrowRight } from "@/components/Icons";
import { DrcFlag } from "@/components/Flag";
import { Headquarters } from "@/components/Headquarters";
import { LeadershipTeaser } from "@/components/Leadership";
import { leaders } from "@/content/leadership";

export function generateMetadata(): Metadata {
  const t = getDictionary().about;
  return pageMetadata({ path: "/a-propos", title: t.title, description: t.heroLead, image: "/images/city-towers.jpg" });
}

export default function AboutPage() {
  const dict = getDictionary();
  const t = dict.about;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        image="/images/city-towers.jpg"
        imageAlt=""
        crumbs={[{ label: dict.nav.home, href: href() }, { label: t.title }]}
        crumbLabel={dict.a11y.breadcrumb}
      />

      {/* Who we are + group structure */}
      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="split split--top">
            <div className="split__text" data-reveal>
              <Eyebrow>{t.whoEyebrow}</Eyebrow>
              <h2 className="h2" id="who-title">
                {t.whoTitle}
              </h2>
              {t.whoText.map((p) => (
                <p className="lead" key={p}>
                  {p}
                </p>
              ))}
            </div>
            <div data-reveal>
              <p className="visually-hidden">{t.structureTitle}</p>
              <div className="structure" aria-label={t.structureTitle} role="group">
                <div className="structure__parent">
                  <small>{t.structureParent}</small>
                  <strong>GOBLAIRE GROUP</strong>
                </div>
                <span className="structure__stem" aria-hidden="true" />
                <div className="structure__children">
                  {divisions.map((d) => (
                    <Link
                      key={d.slug}
                      href={href(`/activites/${d.slug}`)}
                      className="structure__child"
                      style={{ "--accent": d.color } as React.CSSProperties}
                    >
                      <strong>{d.name.replace("GOBLAIRE ", "GOBLAIRE ")}</strong>
                      <span>{d.tagline}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ce que nous faisons, d'après les statuts */}
      <section className="section section--surface" aria-labelledby="what-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>{t.whatEyebrow}</Eyebrow>
            <h2 className="h2" id="what-title">
              {t.whatTitle}
            </h2>
            <p className="lead">{t.whatText}</p>
          </div>
          <div className="what-grid" data-reveal>
            {t.whatAreas.map((area, i) => (
              <div className="what-area" key={area.title}>
                <span className="feature__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{area.title}</h3>
                <ul>
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="facts" data-reveal>
            <h3 className="facts__title">{t.factsTitle}</h3>
            <dl>
              {t.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* La direction */}
      <LeadershipTeaser title={dict.leadership.teaserTitle} text={dict.leadership.teaserText} cta={dict.leadership.teaserCta} leader={leaders[0]} />

      {/* Le siège */}
      <Headquarters label={t.hqLabel} title={t.hqTitle} text={t.hqText} mapLabel={dict.contact.hqMap} />

      {/* Commitment to the DRC */}
      <section className="section section--dark" id="commitment" aria-labelledby="commitment-title">
        <div className="container">
          <div className="congo__head" data-reveal>
            <div className="congo__title">
              <p className="eyebrow">
                <DrcFlag />
                {t.commitmentEyebrow}
              </p>
              <h2 className="h2" id="commitment-title">
                {t.commitmentTitle}
              </h2>
            </div>
            <p className="lead">{t.commitmentText}</p>
          </div>
          <div className="feature-grid feature-grid--4" data-reveal>
            {dict.commitments.map((c, i) => (
              <div className="feature" key={c.title}>
                <span className="feature__index" style={{ color: "#F7D618" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{c.title}</h3>
                <p className="feature__text">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>{t.valuesEyebrow}</Eyebrow>
            <h2 className="h2" id="values-title">
              {t.valuesTitle}
            </h2>
          </div>
          <div className="feature-grid feature-grid--4" data-reveal>
            {dict.values.map((v, i) => (
              <div className="feature" key={v.title}>
                <span className="feature__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p className="feature__text">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation approach */}
      <section className="section" aria-labelledby="approach-title">
        <div className="container">
          <div className="split">
            <div className="split__text" data-reveal>
              <Eyebrow>{t.innovationEyebrow}</Eyebrow>
              <h2 className="h2" id="approach-title">
                {t.innovationTitle}
              </h2>
              <p className="lead">{t.innovationText}</p>
              <div className="btn-row">
                <Link href={href("/innovation")} className="btn btn--primary">
                  {t.innovationCta}
                  <ArrowRight />
                </Link>
              </div>
            </div>
            <div className="media ratio-4-3" data-reveal>
              <Image src="/images/team-workshop.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
