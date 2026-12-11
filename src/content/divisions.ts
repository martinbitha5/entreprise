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
    tagline: "Logiciels, sites et applications pour les entreprises.",
    summary:
      "Ingénierie logicielle, applications web et mobiles, fintech, intelligence artificielle et technologies d’entreprise.",
    intro:
      "GOBLAIRE TECH est l’activité de développement logiciel du groupe. Elle conçoit et réalise des applications web et mobiles pour les entreprises et les organisations, en RDC et ailleurs en Afrique.",
    body: [
      "Nous développons pour les conditions réelles de la RDC : la plupart des utilisateurs sont sur téléphone, paient en mobile money et n’ont pas toujours une bonne connexion. Nos applications sont pensées pour ça dès le départ.",
      "Nous pouvons prendre un projet du cahier des charges jusqu’à la mise en ligne, puis assurer la maintenance.",
    ],
    heroImage: "/images/tech-laptop.jpg",
    heroAlt: "Un ordinateur portable lumineux dans une pièce sombre",
    secondaryImage: "/images/tech-datacenter.jpg",
    secondaryAlt: "Des ingénieures au travail dans un centre de données",
    focusTitle: "Nos domaines d’expertise",
    capabilities: [
      {
        title: "Ingénierie logicielle",
        text: "Du code relu et testé, que votre équipe pourra reprendre et faire évoluer.",
      },
      {
        title: "Applications web",
        text: "Sites, espaces clients et outils internes, rapides à charger même avec une petite connexion.",
      },
      {
        title: "Applications mobiles",
        text: "Applications iOS et Android, publiées sur l’App Store et Google Play.",
      },
      {
        title: "Solutions fintech",
        text: "Paiement par mobile money et par carte, intégré à vos applications.",
      },
      {
        title: "Plateformes numériques",
        text: "Places de marché et plateformes qui mettent en relation clients, marchands et livreurs.",
      },
      {
        title: "Intelligence artificielle",
        text: "Automatiser des tâches répétitives : tri de demandes, réponses aux questions fréquentes, modération.",
      },
      {
        title: "Technologies d’entreprise",
        text: "Gestion des stocks, des commandes ou du personnel, reliée à vos outils existants.",
      },
      {
        title: "Transformation numérique",
        text: "Passer du papier et des tableurs à des outils en ligne, étape par étape.",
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
    tagline: "Billets d’avion et organisation de voyages, depuis Kinshasa.",
    summary:
      "Réservation de vols, services d’agence de voyage et gestion des déplacements, depuis la RDC vers l’Afrique et le monde.",
    intro:
      "GOBLAIRE TRAVEL est l’activité voyage du groupe. Elle réserve des billets d’avion et organise les déplacements des particuliers et des entreprises, de la RDC vers l’Afrique et le reste du monde.",
    body: [
      "Nous travaillons comme une agence de voyage : on compare les vols pour vous, on réserve et on reste joignable pendant le voyage.",
      "Pour rendre le billet d’avion plus accessible, le groupe développe aussi une plateforme qui permettra de le payer en plusieurs fois.",
    ],
    heroImage: "/images/travel-wing.jpg",
    heroAlt: "L’aile d’un avion au-dessus des nuages au lever du soleil",
    secondaryImage: "/images/travel-airport.jpg",
    secondaryAlt: "Un avion au terminal au crépuscule",
    focusTitle: "Nos services",
    capabilities: [
      {
        title: "Réservation de billets d’avion",
        text: "Plusieurs compagnies comparées, le prix complet annoncé avant de réserver.",
      },
      {
        title: "Itinéraires",
        text: "Allers simples, allers-retours et voyages avec plusieurs étapes.",
      },
      {
        title: "Services d’agence de voyage",
        text: "Conseils sur les escales, les bagages et les documents à prévoir selon la destination.",
      },
      {
        title: "Gestion des déplacements",
        text: "Un interlocuteur unique pour les voyages de vos équipes, avec un suivi des dépenses.",
      },
    ],
    highlight: {
      eyebrow: "Notre engagement",
      title: "Le même conseiller, du devis au retour.",
      text: "Un vol annulé ou une date à changer : vous appelez la personne qui a fait votre réservation, pas un standard.",
    },
  },
  {
    slug: "digital",
    name: "GOBLAIRE DIGITAL",
    color: "#7A4DF5",
    tagline: "Sites, réseaux sociaux et vente en ligne pour les entreprises.",
    summary:
      "Sites internet, boutiques en ligne, réseaux sociaux et design pour les entreprises.",
    intro:
      "GOBLAIRE DIGITAL est l’activité services numériques du groupe. Elle aide les entreprises à exister en ligne : un site, une boutique, des réseaux sociaux tenus à jour.",
    body: [
      "Beaucoup de clients cherchent d’abord sur internet avant d’acheter ou d’appeler. Nous aidons les entreprises à y être visibles, avec des informations justes et un message clair.",
      "Une même équipe s’occupe du design, des textes et de la technique, ce qui évite de multiplier les prestataires.",
    ],
    heroImage: "/images/digital-desk.jpg",
    heroAlt: "Une équipe qui collabore autour d’ordinateurs portables",
    secondaryImage: "/images/digital-analytics.jpg",
    secondaryAlt: "Tableau de bord analytique sur un ordinateur portable",
    focusTitle: "Nos services",
    capabilities: [
      {
        title: "Services numériques",
        text: "Création de sites, noms de domaine, adresses e-mail professionnelles.",
      },
      {
        title: "Solutions pour le commerce en ligne",
        text: "Boutiques en ligne avec paiement mobile money et suivi des commandes.",
      },
      {
        title: "Communication digitale",
        text: "Publications, visuels et campagnes sur les réseaux sociaux.",
      },
      {
        title: "Design",
        text: "Logos, chartes graphiques et maquettes d’écrans.",
      },
      {
        title: "Accompagnement à la croissance",
        text: "Suivi des visites et des ventes, avec un point régulier pour décider quoi améliorer.",
      },
    ],
    highlight: {
      eyebrow: "Notre engagement",
      title: "On commence petit si vous voulez.",
      text: "Une page simple avec vos horaires et votre adresse, puis une boutique quand vous êtes prêt : nous adaptons le projet à votre budget.",
    },
  },
];

export function getDivision(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}
