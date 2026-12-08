import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/i18n/server";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ArrowRight } from "@/components/Icons";

const areaColors = ["var(--tech)", "var(--travel)", "var(--digital)", "var(--ink)"];
const areaImages = ["/images/tech-chip.jpg", "/images/fintech-card.jpg", "/images/tech-screens.jpg", "/images/team-loft.jpg"];

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale).innovation;
  return pageMetadata({ locale, path: "/innovation", title: t.title, description: t.heroLead, image: "/images/tech-circuit.jpg" });
}

export default async function InnovationPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const t = dict.innovation;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        image="/images/tech-circuit.jpg"
        imageAlt=""
        crumbs={[{ label: dict.nav.home, href: href(locale) }, { label: t.title }]}
        crumbLabel={dict.a11y.breadcrumb}
      />

      {/* Areas */}
      <section className="section" aria-labelledby="areas-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>{t.areasEyebrow}</Eyebrow>
            <h2 className="h2" id="areas-title">
              {t.areasTitle}
            </h2>
          </div>
          <div className="product-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {t.areas.map((a, i) => (
              <article
                key={a.title}
                className="product-card"
                style={{ "--accent": areaColors[i], "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                data-reveal
              >
                <div className="media">
                  <Image src={areaImages[i]} alt="" fill sizes="(max-width: 640px) 100vw, 25vw" />
                </div>
                <div className="product-card__body">
                  <span className="division-card__bar" />
                  <h3>{a.title}</h3>
                  <p className="product-card__tagline">{a.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section section--surface" aria-labelledby="principles-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>{t.principlesEyebrow}</Eyebrow>
            <h2 className="h2" id="principles-title">
              {t.principlesTitle}
            </h2>
          </div>
          <div className="feature-grid feature-grid--4" data-reveal>
            {t.principles.map((p, i) => (
              <div className="feature" key={p.title}>
                <span className="feature__index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p className="feature__text">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--dark" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>{t.processEyebrow}</Eyebrow>
            <h2 className="h2" id="process-title">
              {t.processTitle}
            </h2>
          </div>
          <ol className="steps" data-reveal>
            {t.process.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p className="step__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Transformation */}
      <section className="section" aria-labelledby="transformation-title">
        <div className="container">
          <div className="split">
            <div className="media ratio-4-3" data-reveal>
              <Image src="/images/digital-dashboard.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="split__text" data-reveal>
              <Eyebrow>{t.transformationEyebrow}</Eyebrow>
              <h2 className="h2" id="transformation-title">
                {t.transformationTitle}
              </h2>
              <p className="lead">{t.transformationText}</p>
              <div className="btn-row">
                <Link href={href(locale, "/contact?topic=business")} className="btn btn--primary">
                  {t.transformationCta}
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
