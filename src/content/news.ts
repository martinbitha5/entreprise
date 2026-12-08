/**
 * Actualités. Ajouter les nouveaux articles en tête de liste :
 * chaque entrée obtient automatiquement une page /actualites/<slug>.
 */

export type NewsCategory = "groupe" | "produits" | "perspectives";

export type Article = {
  slug: string;
  date: string; // date ISO
  category: NewsCategory;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
};

export const articles: Article[] = [
  {
    slug: "un-groupe-congolais-engage-pour-le-developpement-de-la-rdc",
    date: "2026-12-08",
    category: "groupe",
    title: "Un groupe congolais engagé pour le développement de la RDC",
    excerpt: "Pourquoi GOBLAIRE GROUP est né en République démocratique du Congo, et ce qu’il entend apporter au pays.",
    body: [
      "GOBLAIRE GROUP est une entreprise de la République démocratique du Congo. Ses fondateurs sont convaincus que la technologie et les services numériques peuvent jouer un rôle décisif dans le développement du pays.",
      "Le groupe entend y contribuer concrètement : en créant des emplois qualifiés en RDC, en formant les jeunes talents congolais, en aidant les entreprises locales à passer au numérique et en rendant accessibles au plus grand nombre des services comme le paiement en ligne et le transport aérien.",
      "Cette ambition commence au Congo et s’étend au reste de l’Afrique, avec l’objectif de bâtir des produits et services africains capables de rivaliser avec les meilleurs au monde.",
    ],
    image: "/images/team-session.jpg",
    imageAlt: "Une équipe réunie autour d’une table",
  },
  {
    slug: "lancement-du-site-officiel",
    date: "2026-12-08",
    category: "groupe",
    title: "GOBLAIRE GROUP lance son site institutionnel officiel",
    excerpt: "Un nouvel espace pour présenter le groupe, ses activités et ses produits.",
    body: [
      "GOBLAIRE GROUP, groupe congolais de technologies et de services, lance aujourd’hui son site institutionnel officiel. Il présente l’identité du groupe, ses ambitions pour la RDC et l’Afrique, ses trois activités (GOBLAIRE TECH, GOBLAIRE TRAVEL et GOBLAIRE DIGITAL) et ses produits.",
      "Le site sera la source de référence pour les annonces, les produits et les opportunités de carrière du groupe.",
      "Les visiteurs peuvent également l’utiliser pour contacter le groupe au sujet de projets professionnels, de partenariats ou de questions générales.",
    ],
    image: "/images/office-bright.jpg",
    imageAlt: "Un bureau moderne et lumineux",
  },
  {
    slug: "presentation-de-nos-trois-activites",
    date: "2026-12-08",
    category: "groupe",
    title: "Un groupe, trois activités : présentation de GOBLAIRE TECH, TRAVEL et DIGITAL",
    excerpt: "Comment les trois activités du groupe servent leurs clients sous une même identité.",
    body: [
      "GOBLAIRE GROUP s’organise autour de trois activités, chacune avec son expertise et ses clients, et toutes animées par les mêmes exigences de qualité et de fiabilité.",
      "GOBLAIRE TECH accompagne les organisations dans leurs projets logiciels, fintech et d’intelligence artificielle. GOBLAIRE TRAVEL propose des services de réservation de vols, d’agence de voyage et de gestion des déplacements. GOBLAIRE DIGITAL aide les entreprises à développer leurs activités en ligne.",
      "Ensemble, ces activités permettent au groupe de servir les particuliers comme les entreprises, en RDC et dans toute l’Afrique.",
    ],
    image: "/images/city-towers.jpg",
    imageAlt: "Des tours de verre vues d’en bas",
  },
  {
    slug: "plateforme-de-reservation-de-vols-en-developpement",
    date: "2026-12-08",
    category: "produits",
    title: "GOBLAIRE GROUP développe une plateforme de réservation de vols payables en plusieurs fois",
    excerpt: "Un premier produit pour réserver ses billets d’avion en ligne et en étaler le paiement.",
    body: [
      "GOBLAIRE GROUP a lancé le développement de son premier produit : une plateforme numérique qui permettra de réserver des billets d’avion en ligne depuis la RDC et de les payer en plusieurs fois.",
      "L’objectif est de rendre le voyage aérien plus accessible, avec des tarifs transparents et un échéancier clair connu avant la réservation.",
      "Les informations sur sa disponibilité seront publiées sur ce site au fil de l’avancement du projet.",
    ],
    image: "/images/travel-airport.jpg",
    imageAlt: "Un avion au terminal au crépuscule",
  },
  {
    slug: "notre-approche-de-l-innovation",
    date: "2026-12-08",
    category: "perspectives",
    title: "Utile, sûre, durable : notre approche de l’innovation",
    excerpt: "Les principes qui guident la conception des technologies et services de GOBLAIRE GROUP.",
    body: [
      "Chez GOBLAIRE GROUP, l’innovation part d’un besoin réel. Avant de construire quoi que ce soit, nos équipes étudient de près le problème rencontré par les clients et ce qui leur simplifierait vraiment la vie.",
      "Nous avançons ensuite par cycles courts, testons avec de vrais utilisateurs et améliorons en continu. La sécurité, la confidentialité et la fiabilité font partie de la conception dès le premier jour, et non à la fin.",
      "Cette approche guide l’ensemble du groupe, de ses produits aux services rendus par ses trois activités.",
    ],
    image: "/images/team-workshop.jpg",
    imageAlt: "Un atelier d’équipe dans un bureau lumineux",
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
