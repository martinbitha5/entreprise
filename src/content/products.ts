/**
 * Produits de GOBLAIRE GROUP.
 *
 * Les produits appartiennent au groupe : ils ne sont rattachés à aucune activité.
 * Seuls les produits dont le développement a commencé sont publiés ici.
 * Pour en ajouter un, ajouter une entrée à `products` : la carte, la page
 * /produits/<slug> et le sitemap sont générés automatiquement.
 */

export type ProductStatus = "available" | "beta" | "in-development";

export type Product = {
  slug: string;
  name: string;
  status: ProductStatus;
  category: string;
  tagline: string;
  description: string;
  features: { title: string; text: string }[];
  image: string;
  imageAlt: string;
  /**
   * Liens de téléchargement de l'application mobile.
   * Tant qu'un lien vaut null, son bouton s'affiche avec « Bientôt disponible »
   * et n'est pas cliquable. Le jour de la sortie, coller ici les liens publics.
   */
  stores?: { ios: string | null; android: string | null };
  /** Site public du produit, s'il existe. */
  website?: string;
};

export const products: Product[] = [
  {
    slug: "zola",
    name: "Zola",
    status: "in-development",
    category: "Rencontres",
    tagline: "L’application de rencontre de la RDC et du Congo-Brazzaville.",
    description:
      "Zola est l’application de rencontres sérieuses née à Kinshasa, pour les Congolais des deux rives du fleuve. Chacun dit dès le départ ce qu’il cherche, les profils sont vérifiés, les conversations restent privées et l’essentiel est gratuit.",
    features: [
      {
        title: "Des intentions claires",
        text: "Relation sérieuse, mariage, amitié ou découverte : chacun l’affiche avant le premier message.",
      },
      {
        title: "Des profils vérifiés",
        text: "Un selfie avec un geste à reproduire, contrôlé par l’équipe. Les profils vérifiés portent un badge.",
      },
      {
        title: "Une messagerie privée",
        text: "Messages, notes vocales, photos et vidéos en temps réel, avec captures d’écran bloquées.",
      },
      {
        title: "Pensée pour le Congo",
        text: "Les villes de RDC et du Congo-Brazzaville, en français, légère même sur un réseau mobile lent.",
      },
    ],
    image: "/images/zola-intentions.webp",
    imageAlt: "Un couple souriant en tenues de pagne assorties",
    website: "https://zola-rdc.com",
    stores: {
      // https://apps.apple.com/app/zola/id<numéro donné par App Store Connect>
      ios: null,
      // https://play.google.com/store/apps/details?id=com.zolardc.app
      android: null,
    },
  },
  {
    slug: "reservation-de-vols-paiement-en-plusieurs-fois",
    name: "Plateforme de réservation de vols",
    status: "in-development",
    category: "Voyage et paiement",
    tagline: "Réserver ses billets d’avion en ligne et les payer en plusieurs fois.",
    description:
      "Une plateforme numérique de GOBLAIRE GROUP pour rechercher, réserver et payer des billets d’avion en ligne depuis la RDC, vers l’Afrique et le monde entier. Le coût du voyage peut être réparti en plusieurs échéances, avec un calendrier clair validé avant la réservation.",
    features: [
      {
        title: "Recherche de vols",
        text: "Trouver itinéraires et tarifs de plusieurs compagnies en une seule recherche.",
      },
      {
        title: "Paiement en plusieurs fois",
        text: "Répartir le coût du billet en échéances adaptées à son budget.",
      },
      {
        title: "Tarifs transparents",
        text: "Le prix complet et chaque échéance affichés avant de confirmer.",
      },
      {
        title: "Gestion du voyage",
        text: "Réservations, documents et paiements réunis dans un espace personnel.",
      },
    ],
    image: "/images/travel-plane.jpg",
    imageAlt: "Un avion sur la piste",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
