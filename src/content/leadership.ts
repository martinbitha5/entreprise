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
      "Martin Bitha Moponda a fondé GOBLAIRE GROUP à Kinshasa. Il en est le président et le directeur général.",
      "Développeur full stack de métier, il écrit lui-même une bonne partie du code du groupe. Il travaille aussi chez African Transport Systems, à Kinshasa.",
      "Il a construit Istanbul Fast Food, une plateforme de commande et de livraison pour un restaurant de Kinshasa, pensée pour continuer à fonctionner quand la connexion coupe. Il a aussi développé une API de contrôle des cartes d’embarquement et des bagages, destinée à lutter contre la fraude.",
      "Aujourd’hui, il dirige les trois activités du groupe, GOBLAIRE TECH, GOBLAIRE TRAVEL et GOBLAIRE TRADING, ainsi que le développement de ses applications, dont Zola et Biso. Il a aussi conçu le site que vous lisez.",
    ],
  },
];

export function getLeader(slug: string) {
  return leaders.find((l) => l.slug === slug);
}
