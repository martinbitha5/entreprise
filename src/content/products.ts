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
};

export const products: Product[] = [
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
