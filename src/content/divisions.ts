/**
 * Les trois activités (divisions) de GOBLAIRE GROUP.
 * Elles décrivent des métiers et des services, indépendamment des produits du groupe.
 */

export type DivisionSlug = "tech" | "travel" | "digital";

export type Capability = { title: string; text: string };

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
    tagline: "Concevoir les logiciels qui font avancer les entreprises.",
    summary:
      "Ingénierie logicielle, applications web et mobiles, fintech, intelligence artificielle et technologies d’entreprise.",
    intro:
      "GOBLAIRE TECH est l’activité technologie et développement logiciel de GOBLAIRE GROUP. Elle accompagne les organisations congolaises et africaines qui veulent moderniser leur façon de travailler grâce au logiciel.",
    body: [
      "Nos ingénieurs associent vision produit et exigence technique. Du premier prototype aux plateformes à grande échelle, nous construisons des systèmes sûrs, maintenables et pensés pour les réalités de la RDC : usage d’abord mobile, mobile money et connectivité variable.",
      "Nous intervenons sur l’ensemble du cycle : conseil, conception, développement, mise en production et maintenance.",
    ],
    heroImage: "/images/tech-laptop.jpg",
    heroAlt: "Un ordinateur portable lumineux dans une pièce sombre",
    secondaryImage: "/images/tech-datacenter.jpg",
    secondaryAlt: "Des ingénieures au travail dans un centre de données",
    focusTitle: "Nos domaines d’expertise",
    capabilities: [
      {
        title: "Ingénierie logicielle",
        text: "Des logiciels robustes et testés, bâtis sur des architectures modernes et les meilleures pratiques.",
      },
      {
        title: "Applications web",
        text: "Des plateformes web et applications métier rapides, accessibles et agréables à utiliser.",
      },
      {
        title: "Applications mobiles",
        text: "Des applications natives et multiplateformes pour iOS et Android, pensées pour le quotidien.",
      },
      {
        title: "Solutions fintech",
        text: "Parcours de paiement, intégrations mobile money, paiements échelonnés et services financiers conçus autour de la sécurité.",
      },
      {
        title: "Plateformes numériques",
        text: "Des plateformes évolutives qui réunissent clients, partenaires et services au même endroit.",
      },
      {
        title: "Intelligence artificielle",
        text: "Une IA pragmatique qui automatise, éclaire les décisions et améliore l’expérience client.",
      },
      {
        title: "Technologies d’entreprise",
        text: "Des systèmes qui fluidifient les opérations, intègrent les données et soutiennent les processus clés.",
      },
      {
        title: "Transformation numérique",
        text: "Conseil et mise en œuvre pour les organisations congolaises et africaines qui font entrer leurs activités dans l’ère numérique.",
      },
    ],
    highlight: {
      eyebrow: "Notre façon de travailler",
      title: "Un partenaire technique, du premier atelier à la mise en production.",
      text: "Nous travaillons au plus près de nos clients : nous comprenons leurs enjeux, construisons par étapes courtes et restons à leurs côtés après le lancement pour faire évoluer leurs outils.",
    },
  },
  {
    slug: "travel",
    name: "GOBLAIRE TRAVEL",
    color: "#E2742E",
    tagline: "Rapprocher le Congo du monde.",
    summary:
      "Réservation de vols, services d’agence de voyage, gestion des déplacements et paiement du voyage en plusieurs fois.",
    intro:
      "GOBLAIRE TRAVEL est l’activité voyage et mobilité de GOBLAIRE GROUP. Depuis la RDC, elle aide particuliers et organisations à préparer, réserver et payer leurs déplacements en Afrique et dans le monde, en toute clarté et en toute confiance.",
    body: [
      "Nous associons l’accompagnement personnalisé d’une agence de voyage à la simplicité des outils numériques modernes : réservation de billets d’avion, organisation d’itinéraires et gestion complète des déplacements.",
      "Nous pensons que le voyage doit être accessible à davantage de familles et de professionnels congolais. C’est pourquoi nous proposons des solutions de paiement en plusieurs fois.",
    ],
    heroImage: "/images/travel-wing.jpg",
    heroAlt: "L’aile d’un avion au-dessus des nuages au lever du soleil",
    secondaryImage: "/images/travel-airport.jpg",
    secondaryAlt: "Un avion au terminal au crépuscule",
    focusTitle: "Nos services",
    capabilities: [
      {
        title: "Réservation de billets d’avion",
        text: "Un large choix de compagnies et de destinations, des tarifs clairs et un accompagnement personnel.",
      },
      {
        title: "Services de réservation de vols",
        text: "Une réservation simple et fiable pour les allers simples, allers-retours et multi-destinations.",
      },
      {
        title: "Services d’agence de voyage",
        text: "Des conseils d’experts pour organiser les voyages, comparer les options et gérer chaque détail.",
      },
      {
        title: "Services de voyage en ligne",
        text: "Rechercher, réserver et gérer ses voyages à distance, à tout moment.",
      },
      {
        title: "Gestion des déplacements",
        text: "Des déplacements organisés et maîtrisés pour les équipes et les organisations.",
      },
      {
        title: "Paiement flexible du voyage",
        text: "Des solutions de paiement en plusieurs fois pour mieux planifier et financer son voyage.",
      },
    ],
    highlight: {
      eyebrow: "Notre engagement",
      title: "Un conseiller à vos côtés, du devis au retour.",
      text: "Chaque voyage est suivi de bout en bout : choix de l’itinéraire, réservation, documents de voyage, changements de dernière minute. Nos clients savent toujours à qui s’adresser.",
    },
  },
  {
    slug: "digital",
    name: "GOBLAIRE DIGITAL",
    color: "#7A4DF5",
    tagline: "Aider les entreprises congolaises à grandir dans un monde numérique.",
    summary:
      "Services numériques, solutions pour le commerce en ligne, communication digitale et expériences qui font grandir les entreprises.",
    intro:
      "GOBLAIRE DIGITAL est l’activité services numériques de GOBLAIRE GROUP. Elle accompagne les entreprises de la RDC et de toute l’Afrique à chaque étape de leur développement numérique, de la création d’une présence en ligne à la conception d’expériences digitales marquantes.",
    body: [
      "Chaque entreprise mérite d’être trouvée, comprise et choisie en ligne. Nous aidons nos clients à clarifier leur message, à toucher les bons publics et à faire des canaux numériques un véritable levier de croissance.",
      "Nos équipes réunissent stratégie, design, contenus et technologie dans une offre unique et cohérente.",
    ],
    heroImage: "/images/digital-desk.jpg",
    heroAlt: "Une équipe qui collabore autour d’ordinateurs portables",
    secondaryImage: "/images/digital-analytics.jpg",
    secondaryAlt: "Tableau de bord analytique sur un ordinateur portable",
    focusTitle: "Comment nous aidons",
    capabilities: [
      {
        title: "Services numériques",
        text: "Des services de bout en bout pour faire passer les activités d’une entreprise en ligne, avec efficacité et professionnalisme.",
      },
      {
        title: "Solutions pour le commerce en ligne",
        text: "Sites, boutiques en ligne et outils pour vendre et servir ses clients sur internet.",
      },
      {
        title: "Communication digitale",
        text: "Des messages, contenus et campagnes clairs qui relient les marques à leurs publics.",
      },
      {
        title: "Expériences digitales",
        text: "Des interfaces et parcours soigneusement conçus, qui marquent les esprits pour les bonnes raisons.",
      },
      {
        title: "Accompagnement à la croissance",
        text: "Un partenariat dans la durée pour mesurer, améliorer et développer la performance numérique.",
      },
    ],
    highlight: {
      eyebrow: "Notre engagement",
      title: "Du premier site web à la stratégie numérique complète.",
      text: "Qu’une entreprise fasse ses premiers pas en ligne ou accélère une présence existante, GOBLAIRE DIGITAL s’adapte à ses ambitions et grandit avec elle.",
    },
  },
];

export function getDivision(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}
