export type SocialNetwork = "linkedin" | "facebook" | "threads" | "instagram" | "x" | "tiktok";

export type Leader = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  photoAlt: string;
  bio: string[];
  /** Comptes publics, affichés sous le profil (« Suivre sur »). Ne mettre que des liens fournis par la personne. */
  social?: { network: SocialNetwork; url: string }[];
};

/** Équipe dirigeante, dans l'ordre d'affichage. La première personne est mise en avant sur « Qui sommes-nous ». */
export const leaders: Leader[] = [
  {
    slug: "martin-bitha",
    name: "Martin Bitha",
    role: "Fondateur et directeur général",
    photo: "/images/direction/martin-bitha.webp",
    photoAlt: "Portrait de Martin Bitha",
    social: [
      { network: "facebook", url: "https://www.facebook.com/share/1KPQvVoAcg/" },
      { network: "threads", url: "https://www.threads.com/@martin_bitha" },
      { network: "instagram", url: "https://www.instagram.com/martin_bitha/" },
      { network: "x", url: "https://x.com/martinbitha" },
    ],
    bio: [
      "Martin Bitha a fondé GOBLAIRE GROUP à Kinshasa et en est le directeur général.",
      "Il dirige les trois activités du groupe, GOBLAIRE TECH, GOBLAIRE TRAVEL et GOBLAIRE DIGITAL, ainsi que le développement de ses applications, dont Zola et Biso.",
    ],
  },
];

export function getLeader(slug: string) {
  return leaders.find((l) => l.slug === slug);
}
