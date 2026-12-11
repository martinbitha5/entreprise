/**
 * Les trois activités de GOBLAIRE GROUP, alignées sur l'objet social des statuts (article 2) :
 * 1. technologie et développement logiciel,
 * 2. agence de voyages et services touristiques,
 * 3. commerce général, fourniture et approvisionnement des entreprises.
 */

export type DivisionSlug = "tech" | "travel" | "trading";

export type Capability = { title: string; text: string; image: string; alt: string };

export type Division = {
  slug: DivisionSlug;
  name: string;
  /** Couleur d'accent de l'activité. */
  color: string;
  tagline: string;
  summary: string;
  intro: string;
  body: string[];
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  focusTitle: string;
  capabilities: Capability[];
  highlight: { eyebrow: string; title: string; text: string };
};

export const divisions: Division[] = [
  {
    slug: "tech",
    name: "GOBLAIRE TECH",
    color: "#2F5BFF",
    tagline: "Logiciels, sites, matériel informatique et formation.",
    summary:
      "Applications web et mobiles, sites et plateformes, conseil et sécurité informatique, hébergement, matériel et réseaux, formation.",
    intro:
      "GOBLAIRE TECH est l’activité technologie du groupe. Elle conçoit et maintient des logiciels, des applications et des sites, conseille les organisations sur leur informatique, fournit le matériel et forme les équipes.",
    body: [
      "Nous développons pour les conditions réelles des marchés où nous opérons : la plupart des utilisateurs sont sur téléphone, paient en mobile money et n’ont pas toujours une bonne connexion.",
      "Un même interlocuteur peut prendre en charge le logiciel, l’hébergement, le matériel et la formation des personnes qui vont s’en servir.",
    ],
    heroImage: "/images/tech-laptop.jpg",
    heroAlt: "Un ordinateur portable lumineux dans une pièce sombre",
    secondaryImage: "/images/tech-datacenter.jpg",
    secondaryAlt: "Des ingénieures au travail dans un centre de données",
    focusTitle: "Nos services",
    capabilities: [
      {
        title: "Logiciels, applications et sites",
        text: "Conception, développement et maintenance d’applications web et mobiles, de sites internet et de plateformes, avec paiement mobile money si besoin.",
        image: "/images/tech-code.jpg",
        alt: "Du code affiché sur un écran",
      },
      {
        title: "Conseil et sécurité informatique",
        text: "Audit de vos outils, passage du papier au numérique, organisation du système d’information et protection des données.",
        image: "/images/team-table.jpg",
        alt: "Une équipe en réunion autour d’une table",
      },
      {
        title: "Hébergement et cloud",
        text: "Hébergement de vos applications et de vos données, gestion des serveurs et des services en ligne.",
        image: "/images/tech-datacenter.jpg",
        alt: "Des baies de serveurs dans un centre de données",
      },
      {
        title: "Matériel, réseaux et télécoms",
        text: "Fourniture, installation et entretien d’ordinateurs, de réseaux et d’équipements de télécommunication.",
        image: "/images/tech-network.webp",
        alt: "Des câbles réseau bleus branchés sur un équipement",
      },
      {
        title: "Formation",
        text: "Formation de vos équipes aux outils informatiques et numériques qu’elles utilisent au quotidien.",
        image: "/images/tech-training.webp",
        alt: "Une équipe réunie autour d’un ordinateur",
      },
    ],
    highlight: {
      eyebrow: "Notre façon de travailler",
      title: "Des livraisons courtes, que vous pouvez tester.",
      text: "Nous découpons le projet en étapes de quelques semaines. À chaque étape, vous testez une version qui fonctionne et vous nous dites ce qu’il faut changer. Après la mise en ligne, nous restons disponibles pour la maintenance.",
    },
  },
  {
    slug: "travel",
    name: "GOBLAIRE TRAVEL",
    color: "#E2742E",
    tagline: "Billetterie, séjours et voyages d’affaires.",
    summary:
      "Billetterie, organisation de voyages et de séjours, hôtels et voitures, visas et assurances, voyages d’affaires et événements.",
    intro:
      "GOBLAIRE TRAVEL est l’agence de voyages du groupe. Elle vend des billets, organise des voyages et des séjours, et s’occupe des formalités, pour les particuliers comme pour les entreprises, en RDC et à l’étranger.",
    body: [
      "Nous comparons les offres pour vous, nous réservons et nous restons joignables pendant le voyage.",
      "Pour rendre le billet d’avion plus accessible, le groupe développe aussi une plateforme qui permettra de le payer en plusieurs fois.",
    ],
    heroImage: "/images/travel-wing.jpg",
    heroAlt: "L’aile d’un avion au-dessus des nuages au lever du soleil",
    secondaryImage: "/images/travel-airport.jpg",
    secondaryAlt: "Un avion au terminal au crépuscule",
    focusTitle: "Nos services",
    capabilities: [
      {
        title: "Billetterie",
        text: "Billets d’avion, de train, de bateau et de bus. Plusieurs offres comparées, le prix complet annoncé avant de réserver.",
        image: "/images/travel-plane.jpg",
        alt: "Un avion de ligne en vol",
      },
      {
        title: "Voyages et séjours",
        text: "Organisation et réservation de voyages et de séjours, seul, en famille ou en groupe.",
        image: "/images/travel-coast.jpg",
        alt: "Une côte vue d’en haut",
      },
      {
        title: "Hôtels, voitures et transport",
        text: "Réservation d’hôtels, location de voitures et transport sur place.",
        image: "/images/travel-hotel.webp",
        alt: "Une chambre d’hôtel baignée de lumière",
      },
      {
        title: "Visas, documents et assurance",
        text: "Aide pour les demandes de visa, les documents de voyage et l’assurance voyage.",
        image: "/images/travel-passport.webp",
        alt: "Un passeport ouvert couvert de tampons",
      },
      {
        title: "Voyages d’affaires et événements",
        text: "Déplacements des équipes, circuits et excursions, séminaires et événements, avec un seul interlocuteur.",
        image: "/images/travel-events.webp",
        alt: "Un public assis devant une présentation sur grand écran",
      },
    ],
    highlight: {
      eyebrow: "Notre engagement",
      title: "Le même conseiller, du devis au retour.",
      text: "Un vol annulé ou une date à changer : vous appelez la personne qui a fait votre réservation, pas un standard.",
    },
  },
  {
    slug: "trading",
    name: "GOBLAIRE TRADING",
    color: "#7A4DF5",
    tagline: "Fournitures, équipements et approvisionnement pour les entreprises.",
    summary:
      "Achat, import, export et distribution de biens et d’équipements, fournitures pour les entreprises et les administrations, logistique, appels d’offres.",
    intro:
      "GOBLAIRE TRADING est l’activité commerce général du groupe. Elle achète, importe et livre les biens et les équipements dont les entreprises et les administrations ont besoin.",
    body: [
      "Matériel de bureau, consommables, équipements : nous trouvons le produit, nous l’importons si nécessaire et nous le livrons.",
      "Nous répondons aussi aux appels d’offres publics et privés.",
    ],
    heroImage: "/images/trading-warehouse.webp",
    heroAlt: "De hautes étagères remplies de cartons dans un grand entrepôt",
    secondaryImage: "/images/trading-truck.webp",
    secondaryAlt: "Un camion de marchandises sur la route",
    focusTitle: "Nos services",
    capabilities: [
      {
        title: "Achat, import et export",
        text: "Achat, importation, exportation et distribution de biens, de produits et d’équipements. Représentation de marques.",
        image: "/images/trading-port.webp",
        alt: "Un porte-conteneurs et des grues dans un port",
      },
      {
        title: "Fournitures pour les entreprises",
        text: "Matériel, consommables et fournitures de bureau pour les entreprises, les administrations et les organismes publics ou privés.",
        image: "/images/trading-supplies.webp",
        alt: "Des étagères remplies de classeurs et de dossiers colorés",
      },
      {
        title: "Logistique et stockage",
        text: "Stockage, préparation et livraison des commandes, pour un approvisionnement régulier.",
        image: "/images/trading-stock.webp",
        alt: "Une allée d’entrepôt bordée de cartons",
      },
      {
        title: "Appels d’offres",
        text: "Réponse aux appels d’offres et aux marchés publics et privés.",
        image: "/images/trading-tender.webp",
        alt: "Deux personnes qui examinent des documents ensemble",
      },
    ],
    highlight: {
      eyebrow: "Notre engagement",
      title: "Un devis détaillé avant chaque commande.",
      text: "Le prix, les quantités et le délai de livraison sont écrits dans le devis. Vous commandez en sachant ce que vous payez.",
    },
  },
];

export function getDivision(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}
