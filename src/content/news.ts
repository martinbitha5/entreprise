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
    title: "Pourquoi GOBLAIRE GROUP est né à Kinshasa",
    excerpt: "Ce que le groupe veut faire en RDC, et par où il commence.",
    body: [
      "GOBLAIRE GROUP est une entreprise de la République démocratique du Congo, avec son siège à Kinshasa. Ses fondateurs pensent que beaucoup de services du quotidien peuvent devenir plus simples grâce au téléphone : payer, se faire livrer, réserver un billet, rencontrer quelqu’un.",
      "Le groupe veut embaucher et former des jeunes Congolais, aider les entreprises locales à travailler en ligne et lancer ses propres applications. Les premières sont Zola, pour les rencontres, et Biso, pour la livraison.",
      "Tout commence au Congo. Si ces produits trouvent leur public, le groupe les proposera ensuite dans d’autres pays africains.",
    ],
    image: "/images/team-session.jpg",
    imageAlt: "Une équipe réunie autour d’une table",
  },
  {
    slug: "lancement-du-site-officiel",
    date: "2026-12-08",
    category: "groupe",
    title: "GOBLAIRE GROUP lance son site institutionnel officiel",
    excerpt: "Le groupe, ses activités et ses produits sont désormais présentés en ligne.",
    body: [
      "GOBLAIRE GROUP ouvre son site officiel. On y trouve la présentation du groupe, ses trois activités (GOBLAIRE TECH, GOBLAIRE TRAVEL et GOBLAIRE TRADING) et les applications en cours de développement.",
      "Les annonces, les nouveaux produits et les offres d’emploi seront publiés ici en premier.",
      "Le formulaire de contact permet d’écrire directement à l’équipe concernée, pour un projet, un partenariat ou une question.",
    ],
    image: "/images/office-bright.jpg",
    imageAlt: "Un bureau moderne et lumineux",
  },
  {
    slug: "presentation-de-nos-trois-activites",
    date: "2026-12-08",
    category: "groupe",
    title: "Un groupe, trois activités : présentation de GOBLAIRE TECH, TRAVEL et TRADING",
    excerpt: "Technologie, voyage et fourniture aux entreprises : qui fait quoi dans le groupe.",
    body: [
      "GOBLAIRE GROUP est organisé en trois activités. Chacune a son métier et ses clients.",
      "GOBLAIRE TECH accompagne les organisations dans leurs projets logiciels, fintech et d’intelligence artificielle. GOBLAIRE TRAVEL propose des services de réservation de vols, d’agence de voyage et de gestion des déplacements. GOBLAIRE TRADING fournit aux entreprises le matériel, les fournitures et les équipements dont elles ont besoin.",
      "Les particuliers viennent surtout pour les voyages, les entreprises pour les logiciels et la présence en ligne. Quand un projet touche plusieurs métiers, les équipes travaillent ensemble.",
    ],
    image: "/images/city-towers.jpg",
    imageAlt: "Des tours de verre vues d’en bas",
  },
  {
    slug: "plateforme-de-reservation-de-vols-en-developpement",
    date: "2026-12-08",
    category: "produits",
    title: "GOBLAIRE GROUP développe une plateforme de réservation de vols payables en plusieurs fois",
    excerpt: "Réserver ses billets d’avion en ligne et en étaler le paiement.",
    body: [
      "GOBLAIRE GROUP développe une plateforme pour réserver des billets d’avion en ligne depuis la RDC et les payer en plusieurs fois.",
      "Le prix complet et le montant de chaque échéance seront affichés avant la réservation. Le but : qu’un billet ne soit plus à payer en une seule fois.",
      "La date d’ouverture sera annoncée sur ce site.",
    ],
    image: "/images/travel-airport.jpg",
    imageAlt: "Un avion au terminal au crépuscule",
  },
  {
    slug: "notre-approche-de-l-innovation",
    date: "2026-12-08",
    category: "perspectives",
    title: "Comment nous construisons nos produits",
    excerpt: "Parler aux utilisateurs d’abord, sortir vite une première version, corriger ensuite.",
    body: [
      "Avant de construire quoi que ce soit, nous allons voir les personnes concernées et nous regardons comment elles font aujourd’hui. Pour Biso, par exemple : des commandes passées sur WhatsApp, sans prix ferme ni heure de livraison.",
      "Nous sortons ensuite une première version, nous observons son usage et nous corrigeons. La protection des données se décide au début du projet, pas à la fin.",
      "Nous appliquons la même méthode aux projets que nos clients nous confient.",
    ],
    image: "/images/team-workshop.jpg",
    imageAlt: "Un atelier d’équipe dans un bureau lumineux",
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
