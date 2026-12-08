/**
 * Produits de GOBLAIRE GROUP.
 *
 * Les produits appartiennent au groupe : ils ne sont rattachés à aucune activité.
 * Seuls les produits dont le développement a commencé sont publiés ici.
 * Chaque produit a sa propre page de présentation sur ce site (/produits/<slug>) :
 * on ne renvoie pas les visiteurs vers le site du produit.
 * Pour en ajouter un, ajouter une entrée à `products` : le catalogue, la page
 * du produit, le pied de page et le sitemap sont générés automatiquement.
 */

export type ProductStatus = "available" | "beta" | "in-development";

/** Teintes pastel des tuiles, comme sur les pages produits d'about.google. */
export type Tone = "blue" | "green" | "pink" | "yellow";

export type ProductTile = {
  label: string;
  text: string;
  tone: Tone;
  /** Ancre de la page produit vers laquelle la tuile mène. */
  anchor: string;
  /** Visuel facultatif : une capture d'écran (affichée dans un téléphone) ou une illustration. */
  screen?: string;
  illustration?: string;
  alt?: string;
};

export type ProductChapter = {
  id: string;
  /** Libellé court dans la barre de navigation de la page. */
  nav: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  tone: Tone;
  /** Capture d'écran affichée dans un téléphone, ou photo. */
  screen?: string;
  photo?: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Nom court, pour la barre de navigation du catalogue. */
  shortName: string;
  /** Libellé du bouton qui mène à la page du produit. */
  cta: string;
  status: ProductStatus;
  category: string;
  tagline: string;
  description: string;
  /** Titre de la section du produit sur la page catalogue. */
  headline: string;
  icon: string;
  /** Dégradé du grand visuel, de gauche à droite. */
  gradient: [string, string];
  /** Trois captures pour le grand visuel ; à défaut, la photo `image`. */
  showcase?: string[];
  image: string;
  imageAlt: string;
  tiles: ProductTile[];
  chapters: ProductChapter[];
  /**
   * Liens de téléchargement de l'application mobile.
   * Tant qu'un lien vaut null, son bouton s'affiche avec « Bientôt disponible »
   * et n'est pas cliquable. Le jour de la sortie, coller ici les liens publics.
   */
  stores?: { ios: string | null; android: string | null };
};

export const products: Product[] = [
  {
    slug: "zola",
    name: "Zola",
    shortName: "Zola",
    cta: "Découvrir Zola",
    status: "in-development",
    category: "Rencontres",
    tagline: "Des rencontres sérieuses, près de chez toi, avec des personnes vérifiées.",
    description:
      "Zola est l’application de rencontre née à Kinshasa, pour les Congolais des deux rives du fleuve. Chacun dit dès le départ ce qu’il cherche, les profils sont vérifiés, les conversations restent privées et l’essentiel est gratuit.",
    headline: "Zola, des rencontres qui comptent",
    icon: "/images/zola/icone.webp",
    gradient: ["#ff2d78", "#ff6a3d"],
    showcase: ["/images/zola/ecran-fiche.webp", "/images/zola/ecran-rencontres.webp", "/images/zola/ecran-chat.webp"],
    image: "/images/zola-intentions.webp",
    imageAlt: "Un couple souriant en tenues de pagne assorties",
    tiles: [
      {
        label: "Intentions",
        text: "Relation sérieuse, mariage, amitié : chacun affiche ce qu’il cherche avant le premier message.",
        tone: "blue",
        anchor: "intentions",
        screen: "/images/zola/ecran-intention.webp",
        alt: "L’écran « Que recherches-tu ? » de Zola",
      },
      {
        label: "Profils vérifiés",
        text: "Un selfie avec un geste à reproduire, contrôlé par l’équipe. Le badge bleu, c’est la garantie de savoir à qui tu parles.",
        tone: "green",
        anchor: "confiance",
        illustration: "/images/zola/leopard-verifie.webp",
        alt: "Le léopard de Zola tient un bouclier de vérification",
      },
      {
        label: "Messagerie privée",
        text: "Messages, notes vocales, photos et vidéos, sans jamais donner ton numéro.",
        tone: "pink",
        anchor: "discuter",
        screen: "/images/zola/ecran-chat.webp",
        alt: "Une conversation dans Zola",
      },
      {
        label: "Activité",
        text: "Vois qui t’a liké, qui a regardé ton profil, et retrouve tes favoris. Un like en retour et c’est un match.",
        tone: "yellow",
        anchor: "rencontrer",
        illustration: "/images/zola/licorne-likes.webp",
        alt: "La licorne de Zola entourée de cœurs",
      },
    ],
    chapters: [
      {
        id: "rencontrer",
        nav: "Rencontrer",
        label: "Rencontrer",
        title: "Des Congolais qui cherchent la même chose que toi",
        text: "Découvre les profils de ta ville, carte après carte. Glisse pour voir toutes les photos, touche la carte pour lire le profil en entier, puis like, passe ou écris directement.",
        points: [
          "Kinshasa, Lubumbashi, Goma, Brazzaville et les grandes villes des deux pays",
          "Filtres simples : âge, intentions, religion, enfants, profils vérifiés ou en ligne",
          "Les favoris pour garder un profil de côté",
        ],
        tone: "pink",
        screen: "/images/zola/ecran-rencontres.webp",
        alt: "L’écran Rencontres de Zola avec le profil de Grâce",
      },
      {
        id: "intentions",
        nav: "Intentions",
        label: "Intentions",
        title: "Dis clairement ce que tu cherches",
        text: "Relation sérieuse, mariage, amitié, rien de sérieux ou te laisser surprendre. Ton intention s’affiche sur ton profil, et tu peux filtrer les profils selon la leur. Fini les malentendus.",
        points: [
          "Cinq intentions, visibles dès la première carte",
          "Modifiable à tout moment",
        ],
        tone: "blue",
        screen: "/images/zola/ecran-intention.webp",
        alt: "Le choix de l’intention dans Zola",
      },
      {
        id: "discuter",
        nav: "Discuter",
        label: "Discuter",
        title: "Discute en toute confiance",
        text: "Quand c’est un match, la conversation s’ouvre. Un profil te plaît vraiment ? Ose le premier mot avec un message direct, même avant le match.",
        points: [
          "Messages, notes vocales, photos et vidéos en temps réel",
          "Réponses, réactions, messages modifiés ou supprimés",
          "Pas de numéro ni de réseaux sociaux dans le premier message",
        ],
        tone: "green",
        screen: "/images/zola/ecran-chat.webp",
        alt: "Une conversation entre Grâce et Yannick dans Zola",
      },
      {
        id: "confiance",
        nav: "Confiance",
        label: "La confiance avant tout",
        title: "Ta vie privée, tes règles",
        text: "Zola est pensée pour que chacun se sente en sécurité. Ton e-mail, ton numéro et ta position exacte ne sont jamais montrés aux autres : seule ta ville apparaît.",
        points: [
          "Profils vérifiés par selfie, avec un badge bleu",
          "Captures d’écran bloquées sur les profils et les conversations",
          "Mode Invisible, statut en ligne masquable et code secret",
          "Signaler et bloquer en un geste, avec une équipe de modération",
          "Réservé aux personnes de 18 ans et plus",
        ],
        tone: "yellow",
        screen: "/images/zola/ecran-confidentialite.webp",
        alt: "Les réglages de confidentialité de Zola",
      },
    ],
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
    shortName: "Réservation de vols",
    cta: "Découvrir la plateforme",
    status: "in-development",
    category: "Voyage et paiement",
    tagline: "Réserver ses billets d’avion en ligne et les payer en plusieurs fois.",
    description:
      "Une plateforme numérique de GOBLAIRE GROUP pour rechercher, réserver et payer des billets d’avion en ligne depuis la RDC, vers l’Afrique et le monde entier. Le coût du voyage peut être réparti en plusieurs échéances, avec un calendrier clair validé avant la réservation.",
    headline: "Voyager maintenant, payer en plusieurs fois",
    icon: "/images/vols/icone.svg",
    gradient: ["#2f5bff", "#18b6e8"],
    image: "/images/travel-plane.jpg",
    imageAlt: "Un avion sur la piste",
    tiles: [
      {
        label: "Recherche de vols",
        text: "Itinéraires et tarifs de plusieurs compagnies, en une seule recherche.",
        tone: "blue",
        anchor: "rechercher",
      },
      {
        label: "Paiement en plusieurs fois",
        text: "Le coût du billet réparti en échéances adaptées à son budget.",
        tone: "green",
        anchor: "payer",
      },
      {
        label: "Tarifs transparents",
        text: "Le prix complet et chaque échéance affichés avant de confirmer.",
        tone: "yellow",
        anchor: "payer",
      },
      {
        label: "Espace voyageur",
        text: "Réservations, documents et paiements réunis au même endroit.",
        tone: "pink",
        anchor: "voyager",
      },
    ],
    chapters: [
      {
        id: "rechercher",
        nav: "Rechercher",
        label: "Rechercher",
        title: "Tous les vols, en une seule recherche",
        text: "Comparez les itinéraires et les tarifs de plusieurs compagnies depuis la RDC, vers l’Afrique et le reste du monde.",
        points: ["Départs depuis Kinshasa et les grandes villes du pays", "Vols directs et avec escales", "Résultats clairs, triés selon vos critères"],
        tone: "blue",
        photo: "/images/travel-airport.jpg",
        alt: "Le hall d’un aéroport",
      },
      {
        id: "payer",
        nav: "Payer",
        label: "Payer en plusieurs fois",
        title: "Un calendrier de paiement clair, validé avant la réservation",
        text: "Le coût du voyage peut être réparti en plusieurs échéances. Le prix complet et le montant de chaque échéance sont affichés avant de confirmer.",
        points: ["Échéances adaptées à votre budget", "Aucune surprise : tout est affiché avant de payer"],
        tone: "green",
        photo: "/images/fintech-card.jpg",
        alt: "Un paiement par carte",
      },
      {
        id: "voyager",
        nav: "Voyager",
        label: "Voyager",
        title: "Tout votre voyage au même endroit",
        text: "Réservations, documents de voyage et suivi des paiements réunis dans un espace personnel.",
        points: ["Billets et documents toujours à portée de main", "Suivi des échéances payées et à venir"],
        tone: "yellow",
        photo: "/images/travel-wing.jpg",
        alt: "L’aile d’un avion au-dessus des nuages",
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
