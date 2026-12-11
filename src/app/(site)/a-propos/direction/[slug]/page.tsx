import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { getLeader, getLeaders } from "@/lib/content";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ArrowLeft } from "@/components/Icons";
import { SocialLinks } from "@/components/Leadership";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getLeaders()).map((l) => ({ slug: l.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const leader = await getLeader(slug);
  if (!leader) notFound();
  return leader;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const leader = await load(params);
  return pageMetadata({
    path: `/a-propos/direction/${leader.slug}`,
    title: `${leader.name}, ${leader.role.toLowerCase()}`,
    description: leader.bio[0],
    image: leader.photo,
  });
}

export default async function LeaderPage({ params }: Props) {
  const leader = await load(params);
  const dict = getDictionary();
  const t = dict.leadership;

  return (
    <>
      <section className="leader-head">
        <div className="container">
          <Breadcrumb
            label={dict.a11y.breadcrumb}
            items={[{ label: t.title, href: href("/a-propos/direction") }, { label: leader.name }]}
          />
          <div className="leader-head__inner">
            <div className="leader-head__photo">
              <Image src={leader.photo} alt={leader.photoAlt} fill priority sizes="(max-width: 640px) 60vw, 300px" />
            </div>
            <div>
              <h1 className="leader-head__name">{leader.name}</h1>
              <p className="leader-head__role">{leader.role}</p>
              <SocialLinks leader={leader} label={t.followOn} />
            </div>
          </div>
        </div>
      </section>

      <section className="leader-bio">
        <div className="container">
          <div className="leader-bio__text">
            {leader.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Link href={href("/a-propos/direction")} className="pill pill--tonal leader-bio__back">
              <ArrowLeft />
              {t.back}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
