import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { getLeaders } from "@/lib/content";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ArrowRight } from "@/components/Icons";
import { Headquarters } from "@/components/Headquarters";
import { LeadershipTeaser } from "@/components/Leadership";

export function generateMetadata(): Metadata {
  const t = getDictionary().about;
  return pageMetadata({ path: "/a-propos", title: t.title, description: t.heroLead, image: "/images/city-towers.jpg" });
}

export const revalidate = 300;

export default async function AboutPage() {
  const leaders = await getLeaders();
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

      {/* Le groupe, en quelques phrases */}
      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="about-intro" data-reveal>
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
        </div>
      </section>

      {/* Les trois activités : une photo, un paragraphe, un lien */}
      <section className="section" style={{ paddingTop: 0 }} aria-label={dict.nav.businesses}>
        <div className="container about-activities">
          {divisions.map((d) => (
            <article className="about-activity" key={d.slug} data-reveal>
              <div className="about-activity__photo">
                <Image src={d.heroImage} alt={d.heroAlt} fill sizes="(max-width: 860px) 100vw, 50vw" />
              </div>
              <div className="about-activity__text">
                <h3>{d.name}</h3>
                <p>{t.activityText[d.slug]}</p>
                <Link href={href(`/activites/${d.slug}`)} className="text-link">
                  {t.activityCta}
                  <ArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* La direction */}
      {leaders[0] && (
      <LeadershipTeaser
        title={dict.leadership.teaserTitle}
        text={dict.leadership.teaserText}
        cta={dict.leadership.teaserCta}
        leader={leaders[0]}
      />
      )}

      {/* Le siège */}
      <Headquarters label={t.hqLabel} title={t.hqTitle} text={t.hqText} mapLabel={dict.contact.hqMap} />

      {/* Notre façon de travailler, en texte suivi */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="about-how" data-reveal>
            <div>
              <Eyebrow>{t.howEyebrow}</Eyebrow>
              <h2 className="h2" id="how-title">
                {t.howTitle}
              </h2>
            </div>
            <div className="about-how__text">
              {t.howText.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Link href={href("/innovation")} className="text-link">
                {t.innovationCta}
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
