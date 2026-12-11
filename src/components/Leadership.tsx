import Image from "next/image";
import Link from "next/link";
import type { Leader } from "@/content/leadership";
import { href } from "@/lib/site";
import { ArrowRight, FacebookIcon, InstagramIcon, LinkedInIcon, ThreadsIcon, TikTokIcon, XIcon } from "./Icons";

/** Bloc « Rencontrez notre direction » : texte à gauche, portrait à droite. */
export function LeadershipTeaser({
  title,
  text,
  cta,
  leader,
}: {
  title: string;
  text: string;
  cta: string;
  leader: Leader;
}) {
  return (
    <section className="lead-teaser" aria-labelledby="lead-teaser-title">
      <div className="container lead-teaser__inner">
        <div className="lead-teaser__text" data-reveal>
          <h2 className="lead-teaser__title" id="lead-teaser-title">
            {title}
          </h2>
          <p className="lead-teaser__lead">{text}</p>
          <Link href={href("/a-propos/direction")} className="pill pill--filled">
            {cta}
          </Link>
        </div>
        <div className="lead-teaser__photo" data-reveal>
          <Image src={leader.photo} alt={leader.photoAlt} fill sizes="(max-width: 860px) 100vw, 40vw" />
          <span className="lead-teaser__caption">
            <strong>{leader.name}</strong>
            <span>{leader.role}</span>
          </span>
        </div>
      </div>
    </section>
  );
}

/** Carte d'un dirigeant dans la grille de la page Direction. */
export function LeaderCard({ leader, readBio }: { leader: Leader; readBio: string }) {
  const link = href(`/a-propos/direction/${leader.slug}`);
  return (
    <article className="leader-card">
      <Link href={link} className="leader-card__photo" tabIndex={-1} aria-hidden="true">
        <Image src={leader.photo} alt="" fill sizes="(max-width: 640px) 100vw, 25vw" />
      </Link>
      <h2 className="leader-card__name">{leader.name}</h2>
      <p className="leader-card__role">{leader.role}</p>
      <Link href={link} className="leader-card__more">
        <span className="leader-card__more-icon" aria-hidden="true">
          <ArrowRight size={14} />
        </span>
        {readBio}
        <span className="visually-hidden"> : {leader.name}</span>
      </Link>
    </article>
  );
}

const NETWORKS = {
  linkedin: { name: "LinkedIn", Icon: LinkedInIcon },
  facebook: { name: "Facebook", Icon: FacebookIcon },
  threads: { name: "Threads", Icon: ThreadsIcon },
  instagram: { name: "Instagram", Icon: InstagramIcon },
  x: { name: "X", Icon: XIcon },
  tiktok: { name: "TikTok", Icon: TikTokIcon },
} as const;

/** « Suivre sur » + icônes des réseaux, comme sur les profils de meta.com. */
export function SocialLinks({ leader, label }: { leader: Leader; label: string }) {
  if (!leader.social?.length) return null;
  return (
    <div className="leader-social">
      <span>{label}</span>
      <ul>
        {leader.social.map(({ network, url }) => {
          const { name, Icon } = NETWORKS[network];
          return (
            <li key={network}>
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${leader.name} sur ${name}`}>
                <Icon />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
