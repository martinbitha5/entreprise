export type Leader = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  photoAlt: string;
  bio: string[];
};

/** Équipe dirigeante, dans l'ordre d'affichage. La première personne est mise en avant sur « Qui sommes-nous ». */
export const leaders: Leader[] = [
  {
    slug: "martin-bitha",
    name: "Martin Bitha",
    role: "Fondateur et directeur général",
    photo: "/images/direction/martin-bitha.webp",
    photoAlt: "Portrait de Martin Bitha",
    bio: [
      "Martin Bitha a fondé GOBLAIRE GROUP à Kinshasa et en est le directeur général.",
      "Il dirige les trois activités du groupe, GOBLAIRE TECH, GOBLAIRE TRAVEL et GOBLAIRE DIGITAL, ainsi que le développement de ses applications, dont Zola et Biso.",
    ],
  },
];

export function getLeader(slug: string) {
  return leaders.find((l) => l.slug === slug);
}
