import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { divisions, getDivision } from "@/content/divisions";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { ArrowUpRight } from "@/components/Icons";

type Props = { params: Promise<{ division: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return divisions.map((d) => ({ division: d.slug }));
}

async function load(params: Props["params"]) {
  const { division: slug } = await params;
  const division = getDivision(slug);
  if (!division) notFound();
  return { division };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division } = await load(params);
  return pageMetadata({
    path: `/activites/${division.slug}`,
    title: division.name,
    description: division.intro,
    image: division.heroImage,
  });
}

export default async function DivisionPage({ params }: Props) {
  const { division } = await load(params);
  const dict = getDictionary();
  const t = dict.businesses;
  const accent = { "--accent": division.color } as React.CSSProperties;
  const others = divisions.filter((d) => d.slug !== division.slug);

  return (
    <div style={accent}>
      <section className="division-hero">
        <div className="division-hero__bg">
          <Image src={division.heroImage} alt="" fill priority sizes="100vw" />
        </div>
        <div className="container">
          <div className="division-hero__content">
            <Breadcrumb
              label={dict.a11y.breadcrumb}
              items={[
                { label: dict.nav.home, href: href() },
                { label: dict.nav.businesses, href: href("/activites") },
                { label: division.name },
              ]}
            />
            <p className="division-hero__name">
              <span />
              {division.name}
            </p>
            <h1 className="h1">{division.tagline}</h1>
            <p className="lead">{division.summary}</p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className="intro-statement" data-reveal>
            <Eyebrow>{dict.common.partOf}</Eyebrow>
            <div className="intro-statement__text">
              <p className="h2" style={{ color: "var(--ink)", fontSize: "clamp(1.625rem, 1.2rem + 1.5vw, 2.5rem)" }}>
                {division.intro}
              </p>
              {division.body.map((p) => (
                <p className="lead" key={p}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section section--surface" aria-labelledby="capabilities-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="h2" id="capabilities-title">
              {division.focusTitle}
            </h2>
          </div>
          <div className={division.capabilities.length % 3 === 1 ? "service-grid service-grid--2" : "service-grid"} data-reveal>
            {division.capabilities.map((c) => (
              <article className="service-card" key={c.title}>
                <div className="service-card__photo">
                  <Image src={c.image} alt={c.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </div>
                <div className="service-card__body">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight */}
      <section className="section">
        <div className="container">
          <div className="highlight" data-reveal>
            <div className="highlight__text">
              <p className="highlight__eyebrow">{division.highlight.eyebrow}</p>
              <h2 className="h2">{division.highlight.title}</h2>
              <p className="lead">{division.highlight.text}</p>
            </div>
            <div className="media">
              <Image src={division.secondaryImage} alt={division.secondaryAlt} fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <div className="container">
          <CtaBand
            title={`${t.contactTitle} ${division.name} ?`}
            text={t.contactText}
            cta={dict.common.contactUs}
            href={href(`/contact?topic=business&business=${division.slug}`)}
          />
        </div>
      </section>

      {/* Other businesses */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="other-businesses">
        <div className="container">
          <h2 className="eyebrow" id="other-businesses" style={{ marginBottom: 32 }}>
            {t.otherTitle}
          </h2>
          <div className="duo">
            {others.map((d) => (
              <Link key={d.slug} href={href(`/activites/${d.slug}`)} className="duo__panel" data-reveal style={{ minHeight: 360 }}>
                <div className="duo__bg">
                  <Image src={d.heroImage} alt="" fill sizes="(max-width: 860px) 100vw, 50vw" />
                </div>
                <div className="duo__content">
                  <p className="division-hero__name" style={{ "--accent": d.color } as React.CSSProperties}>
                    <span />
                    {d.name}
                  </p>
                  <h3 style={{ color: "#fff", fontSize: "1.5rem", fontWeight: 400 }}>{d.tagline}</h3>
                  <span className="link-arrow" style={{ color: "#fff" }}>
                    {dict.common.discover}
                    <ArrowUpRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
