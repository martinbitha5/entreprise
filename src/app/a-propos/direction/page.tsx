import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { leaders } from "@/content/leadership";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { LeaderCard } from "@/components/Leadership";

export function generateMetadata(): Metadata {
  const t = getDictionary().leadership;
  return pageMetadata({ path: "/a-propos/direction", title: t.title, description: t.lead, image: leaders[0]?.photo });
}

export default function LeadershipPage() {
  const dict = getDictionary();
  const t = dict.leadership;

  return (
    <>
      <section className="leaders-hero">
        <div className="container">
          <Breadcrumb
            label={dict.a11y.breadcrumb}
            items={[{ label: dict.nav.about, href: href("/a-propos") }, { label: t.title }]}
          />
          <h1 className="leaders-hero__title">{t.title}</h1>
          <p className="leaders-hero__lead">{t.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="leaders-grid">
            {leaders.map((l) => (
              <LeaderCard key={l.slug} leader={l} readBio={t.readBio} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
