import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { getJob, getJobs } from "@/lib/content";
import { divisionName } from "@/lib/jobs";
import { href, SITE_NAME, SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ArrowRight } from "@/components/Icons";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getJobs()).map((j) => ({ slug: j.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) notFound();
  return job;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await load(params);
  return pageMetadata({
    path: `/carrieres/${job.slug}`,
    title: job.title,
    description: job.summary || `${job.title}, ${divisionName(job.division)}`,
    image: "/images/team-table.jpg",
  });
}

export default async function JobPage({ params }: Props) {
  const job = await load(params);
  const dict = getDictionary();
  const t = dict.careers;
  const apply = href(`/contact?topic=careers&poste=${encodeURIComponent(job.title)}`);

  const facts = [
    { label: t.jobDivision, value: divisionName(job.division) },
    { label: t.jobTeam, value: job.team },
    { label: t.jobLocation, value: job.location },
    { label: t.jobContract, value: job.contract },
  ].filter((f) => f.value);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [job.summary, ...job.description].filter(Boolean).join("\n\n"),
    hiringOrganization: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL },
    ...(job.location
      ? { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location } } }
      : {}),
  };

  return (
    <article>
      <header className="page-hero">
        <div className="container">
          <div className="article__head">
            <Breadcrumb
              label={dict.a11y.breadcrumb}
              items={[
                { label: dict.nav.home, href: href() },
                { label: t.title, href: href("/carrieres") },
                { label: job.title },
              ]}
            />
            <h1 className="h1" style={{ fontSize: "clamp(2rem, 1.4rem + 2.6vw, 3.5rem)" }}>
              {job.title}
            </h1>
            {job.summary && <p className="lead">{job.summary}</p>}
            <dl className="job-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="btn-row">
              <Link href={apply} className="btn btn--primary">
                {t.jobApply}
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="article__body">
            {job.description.length > 0 && <h2 className="h3">{t.jobAbout}</h2>}
            {job.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="btn-row">
              <Link href={apply} className="btn btn--primary">
                {t.jobApply}
                <ArrowRight />
              </Link>
            </div>
            <p style={{ fontSize: "1rem" }}>
              <Link href={href("/carrieres#openings")} className="text-link">
                ← {t.jobAll}
              </Link>
            </p>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
