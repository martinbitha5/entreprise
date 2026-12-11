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
    title: "La vision de GOBLAIRE GROUP",
    excerpt: "Les ambitions du groupe et ses premières étapes.",
    body: [
      "GOBLAIRE GROUP part d’un constat : de nombreux services du quotidien peuvent être simplifiés par le téléphone, qu’il s’agisse de payer, de se faire livrer, de réserver un billet ou de faire une rencontre.",
      "Le groupe recrute et forme ses équipes, accompagne les entreprises dans leur passage au numérique et développe ses propres plateformes. Les premières sont Zola, pour les rencontres, et Biso, pour la livraison.",
      "Ces plateformes sont lancées en République démocratique du Congo, où le groupe a son siège. Elles sont conçues pour être ensuite déployées dans d’autres pays africains.",
    ],
    image: "/images/team-session.jpg",
    imageAlt: "Une équipe réunie autour d’une table",
  },
  {
    slug: "lancement-du-site-officiel",
    date: "2026-12-08",
    category: "groupe",
    title: "GOBLAIRE GROUP lance son site institutionnel officiel",
    excerpt: "Le groupe, ses pôles et ses produits sont désormais présentés en ligne.",
    body: [
      "GOBLAIRE GROUP ouvre son site officiel. On y trouve la présentation du groupe, ses trois pôles (GOBLAIRE TECH, GOBLAIRE TRAVEL et GOBLAIRE TRADING) et les applications en cours de développement.",
      "Les annonces du groupe, ses nouveaux produits et ses offres d’emploi y seront publiés en priorité.",
      "Le formulaire de contact transmet chaque demande, projet, partenariat ou question, directement à l’équipe concernée.",
    ],
    image: "/images/office-bright.jpg",
    imageAlt: "Un bureau moderne et lumineux",
  },
  {
    slug: "presentation-de-nos-trois-activites",
    date: "2026-12-08",
    category: "groupe",
    title: "Un groupe, trois pôles : GOBLAIRE TECH, TRAVEL et TRADING",
    excerpt: "Technologie, voyage et approvisionnement : le rôle de chaque pôle.",
    body: [
      "GOBLAIRE GROUP est organisé en trois pôles, chacun avec son métier et ses clients.",
      "GOBLAIRE TECH accompagne les organisations dans leurs projets logiciels, fintech et d’intelligence artificielle. GOBLAIRE TRAVEL propose des services de réservation de vols, d’agence de voyage et de gestion des déplacements. GOBLAIRE TRADING assure l’approvisionnement des entreprises et des administrations en matériel, fournitures et équipements.",
      "Les pôles servent aussi bien les particuliers que les entreprises. Lorsqu’un projet relève de plusieurs métiers, leurs équipes travaillent ensemble.",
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
      "GOBLAIRE GROUP développe une plateforme de réservation de billets d’avion en ligne, avec paiement en plusieurs fois.",
      "Le prix total et le montant de chaque échéance seront affichés avant la réservation, afin que le coût d’un voyage puisse être réparti dans le temps.",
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
    excerpt: "Écouter les utilisateurs, livrer une première version, puis l’améliorer.",
    body: [
      "Chaque projet commence sur le terrain, auprès des futurs utilisateurs, pour comprendre leurs pratiques actuelles. Pour Biso, par exemple : des commandes passées sur WhatsApp, sans prix ferme ni heure de livraison.",
      "Une première version est ensuite mise en service, son usage est mesuré et le produit est ajusté. La protection des données est définie dès le début du projet.",
      "Cette méthode s’applique également aux projets que nos clients nous confient.",
    ],
    image: "/images/team-workshop.jpg",
    imageAlt: "Un atelier d’équipe dans un bureau lumineux",
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
