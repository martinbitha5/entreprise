import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { getJobs } from "@/lib/content";
import { divisionName } from "@/lib/jobs";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ArrowRight } from "@/components/Icons";

export const revalidate = 300;

export function generateMetadata(): Metadata {
  const t = getDictionary().careers;
  return pageMetadata({ path: "/carrieres", title: t.title, description: t.heroLead, image: "/images/team-table.jpg" });
}

export default async function CareersPage() {
  const jobs = await getJobs();
  const dict = getDictionary();
  const t = dict.careers;
  const applyHref = href("/contact?topic=careers");

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        image="/images/team-table.jpg"
        imageAlt=""
        crumbs={[{ label: dict.nav.home, href: href() }, { label: t.title }]}
        crumbLabel={dict.a11y.breadcrumb}
      >
        <div className="btn-row">
          <a href="#openings" className="btn btn--primary">
            {t.openingsTitle}
            <ArrowRight />
          </a>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="why-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>{t.whyEyebrow}</Eyebrow>
            <h2 className="h2" id="why-title">
              {t.whyTitle}
            </h2>
          </div>
          <div className="feature-grid feature-grid--4" data-reveal>
            {t.why.map((w, i) => (
              <div className="feature" key={w.title}>
                <h3>{w.title}</h3>
                <p className="feature__text">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="areas-title">
        <div className="container">
          <div className="split split--top">
            <div className="split__text" data-reveal>
              <Eyebrow>{t.areasEyebrow}</Eyebrow>
              <h2 className="h2" id="areas-title">
                {t.areasTitle}
              </h2>
              <div className="media ratio-4-3" style={{ marginTop: 16 }}>
                <Image src="/images/team-loft.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
            </div>
            <ul className="channel-list" data-reveal>
              {t.areas.map((a) => (
                <li className="channel" key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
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

      <section className="section" style={{ paddingTop: 0 }} id="openings" aria-labelledby="openings-title">
        <div className="container">
          {jobs.length > 0 && (
            <div className="job-board" data-reveal>
              <h2 className="h2" id="openings-title">
                {t.openingsTitle}
              </h2>
              <ul className="job-list">
                {jobs.map((job) => (
                  <li key={job.slug}>
                    <Link href={href(`/carrieres/${job.slug}`)} className="job-row">
                      <span className="job-row__title">{job.title}</span>
                      <span className="job-row__meta">
                        {[divisionName(job.division), job.location, job.contract].filter(Boolean).join(" · ")}
                      </span>
                      {job.summary && <span className="job-row__summary">{job.summary}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="cta-band" data-reveal>
            <div className="cta-band__text">
              <h2 className="h2" id={jobs.length > 0 ? undefined : "openings-title"}>
                {jobs.length > 0 ? t.openingsCta : t.openingsTitle}
              </h2>
              <p className="lead">{jobs.length > 0 ? t.openingsTextWithJobs : t.openingsText}</p>
            </div>
            <Link href={applyHref} className="btn btn--light">
              {t.openingsCta}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
