import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ArrowRight } from "@/components/Icons";
import { DrcFlag } from "@/components/Flag";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale).about;
  return pageMetadata({ locale, path: "/about", title: t.title, description: t.heroLead, image: "/images/city-towers.jpg" });
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const t = dict.about;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        image="/images/city-towers.jpg"
        imageAlt=""
        crumbs={[{ label: dict.nav.home, href: href(locale) }, { label: t.title }]}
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
                      href={href(locale, `/businesses/${d.slug}`)}
                      className="structure__child"
                      style={{ "--accent": d.color } as React.CSSProperties}
                    >
                      <strong>{d.name.replace("GOBLAIRE ", "GOBLAIRE ")}</strong>
                      <span>{d.tagline[locale]}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      {/* Vision & mission */}
      <section className="section section--surface">
        <div className="container">
          <div className="split split--top">
            <div className="split__text" data-reveal>
              <Eyebrow>{t.visionEyebrow}</Eyebrow>
              <p className="h2" style={{ color: "var(--ink)" }}>
                {t.visionTitle}
              </p>
            </div>
            <div className="split__text" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
              <Eyebrow>{t.missionEyebrow}</Eyebrow>
              <p className="h2" style={{ color: "var(--ink)" }}>
                {t.missionTitle}
              </p>
              <p className="lead">{t.missionText}</p>
            </div>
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
          <div className="feature-grid" data-reveal>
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
                <Link href={href(locale, "/innovation")} className="btn btn--primary">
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

      {/* Ambition */}
      <section className="section section--dark" aria-labelledby="ambition-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>{t.ambitionEyebrow}</Eyebrow>
            <h2 className="h2" id="ambition-title">
              {t.ambitionTitle}
            </h2>
            <p className="lead">{t.ambitionText}</p>
          </div>
          <div className="steps" data-reveal style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {t.ambitionPoints.map((p, i) => (
              <div className="step" key={p.title}>
                <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p className="step__text">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
