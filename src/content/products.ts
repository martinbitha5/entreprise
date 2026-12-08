import type { Localized } from "@/lib/localized";
import type { DivisionSlug } from "@/content/divisions";

/**
 * Product catalogue.
 * To add a new product, append an entry to `products` below:
 * a listing card, a detail page (/products/<slug>) and sitemap entries are generated automatically.
 */

export type ProductStatus = "available" | "beta" | "in-development" | "planned";

export type Product = {
  slug: string;
  name: Localized;
  division: DivisionSlug;
  status: ProductStatus;
  category: Localized;
  tagline: Localized;
  description: Localized;
  features: { title: Localized; text: Localized }[];
  image: string;
  imageAlt: Localized;
  /** Featured products appear on the home page. */
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "travel-booking-platform",
    name: { en: "GOBLAIRE Travel Platform", fr: "Plateforme GOBLAIRE Travel" },
    division: "travel",
    status: "in-development",
    category: { en: "Digital travel", fr: "Voyage numérique" },
    tagline: {
      en: "Search, compare and book flights in a few clear steps.",
      fr: "Rechercher, comparer et réserver ses vols en quelques étapes claires.",
    },
    description: {
      en: "A digital platform for booking airline tickets online from the DRC, to destinations across Africa and around the world. It brings flight search, booking and trip management together in one simple, reliable experience, on the web and on mobile.",
      fr: "Une plateforme numérique de réservation de billets d’avion en ligne depuis la RDC, vers l’Afrique et le monde entier. Elle réunit la recherche de vols, la réservation et la gestion du voyage dans une expérience simple et fiable, sur le web comme sur mobile.",
    },
    features: [
      {
        title: { en: "Flight search", fr: "Recherche de vols" },
        text: { en: "Find routes and fares across airlines in one search.", fr: "Trouver itinéraires et tarifs de plusieurs compagnies en une seule recherche." },
      },
      {
        title: { en: "Clear pricing", fr: "Tarifs transparents" },
        text: { en: "The full price, shown upfront, with no surprises at checkout.", fr: "Le prix complet affiché dès le départ, sans surprise au paiement." },
      },
      {
        title: { en: "Trip management", fr: "Gestion du voyage" },
        text: { en: "Bookings, documents and updates in one personal space.", fr: "Réservations, documents et mises à jour dans un espace personnel." },
      },
      {
        title: { en: "Human support", fr: "Assistance humaine" },
        text: { en: "Travel advisers available when a journey needs a personal touch.", fr: "Des conseillers disponibles quand un voyage demande un accompagnement personnel." },
      },
    ],
    image: "/images/travel-plane.jpg",
    imageAlt: { en: "An aircraft on the runway", fr: "Un avion sur la piste" },
    featured: true,
  },
  {
    slug: "pay-in-installments",
    name: { en: "Travel Pay in Installments", fr: "Voyage payable en plusieurs fois" },
    division: "travel",
    status: "in-development",
    category: { en: "Travel fintech", fr: "Fintech du voyage" },
    tagline: {
      en: "Fly now and spread the cost of your ticket over time.",
      fr: "Partez maintenant et étalez le coût de votre billet dans le temps.",
    },
    description: {
      en: "A flexible payment solution, developed with GOBLAIRE TECH, that lets travellers in the DRC pay for their flights in several installments, with a clear schedule agreed before booking.",
      fr: "Une solution de paiement flexible, développée avec GOBLAIRE TECH, qui permet aux voyageurs en RDC de payer ses vols en plusieurs échéances, avec un calendrier clair validé avant la réservation.",
    },
    features: [
      {
        title: { en: "Flexible schedules", fr: "Échéanciers flexibles" },
        text: { en: "Choose the payment plan that suits your budget.", fr: "Choisir le plan de paiement adapté à son budget." },
      },
      {
        title: { en: "Transparent terms", fr: "Conditions transparentes" },
        text: { en: "Every amount and date is known before you confirm.", fr: "Chaque montant et chaque date sont connus avant de confirmer." },
      },
      {
        title: { en: "Secure payments", fr: "Paiements sécurisés" },
        text: { en: "Built on secure, modern payment infrastructure.", fr: "Bâti sur une infrastructure de paiement moderne et sécurisée." },
      },
      {
        title: { en: "Integrated booking", fr: "Réservation intégrée" },
        text: { en: "Available directly within the GOBLAIRE Travel Platform.", fr: "Disponible directement dans la plateforme GOBLAIRE Travel." },
      },
    ],
    image: "/images/travel-lounge.jpg",
    imageAlt: { en: "A traveller relaxing at the airport", fr: "Un voyageur détendu à l’aéroport" },
    featured: true,
  },
  {
    slug: "payments-platform",
    name: { en: "GOBLAIRE Payments", fr: "GOBLAIRE Payments" },
    division: "tech",
    status: "planned",
    category: { en: "Fintech", fr: "Fintech" },
    tagline: {
      en: "Payment infrastructure for the group’s digital services.",
      fr: "L’infrastructure de paiement des services numériques du groupe.",
    },
    description: {
      en: "A fintech foundation designed by GOBLAIRE TECH to power secure card and mobile money payments, installment plans and financial flows across the group’s products, and eventually for partners.",
      fr: "Un socle fintech conçu par GOBLAIRE TECH pour sécuriser les paiements par carte et mobile money, les paiements échelonnés et les flux financiers des produits du groupe, puis, à terme, de ses partenaires.",
    },
    features: [
      {
        title: { en: "Online payments", fr: "Paiements en ligne" },
        text: { en: "Accept card and mobile money payments across web and mobile.", fr: "Encaisser des paiements par carte et mobile money, sur le web et le mobile." },
      },
      {
        title: { en: "Installment engine", fr: "Moteur d’échéances" },
        text: { en: "Create and manage flexible payment schedules.", fr: "Créer et gérer des échéanciers de paiement flexibles." },
      },
      {
        title: { en: "Security first", fr: "Sécurité avant tout" },
        text: { en: "Designed around data protection and fraud prevention.", fr: "Pensé autour de la protection des données et de la prévention de la fraude." },
      },
      {
        title: { en: "Open integration", fr: "Intégration ouverte" },
        text: { en: "APIs that connect to partner services.", fr: "Des API pour se connecter aux services partenaires." },
      },
    ],
    image: "/images/fintech-card.jpg",
    imageAlt: { en: "Paying online with a card and a laptop", fr: "Paiement en ligne avec une carte et un ordinateur portable" },
    featured: true,
  },
  {
    slug: "enterprise-suite",
    name: { en: "GOBLAIRE Enterprise Suite", fr: "Suite GOBLAIRE Entreprise" },
    division: "tech",
    status: "planned",
    category: { en: "Enterprise software", fr: "Logiciel d’entreprise" },
    tagline: {
      en: "Business applications that bring operations together.",
      fr: "Des applications métier qui unifient les opérations.",
    },
    description: {
      en: "A set of enterprise applications designed to help organisations manage operations, customers and data in one connected environment.",
      fr: "Un ensemble d’applications d’entreprise conçu pour aider les organisations à piloter leurs opérations, leurs clients et leurs données dans un environnement connecté.",
    },
    features: [
      {
        title: { en: "Connected modules", fr: "Modules connectés" },
        text: { en: "Activate only the tools each team needs.", fr: "Activer uniquement les outils utiles à chaque équipe." },
      },
      {
        title: { en: "Real-time insight", fr: "Vision en temps réel" },
        text: { en: "Dashboards that turn data into decisions.", fr: "Des tableaux de bord qui transforment les données en décisions." },
      },
      {
        title: { en: "Role-based access", fr: "Accès par rôle" },
        text: { en: "The right information for the right people.", fr: "La bonne information pour les bonnes personnes." },
      },
      {
        title: { en: "Cloud-ready", fr: "Prête pour le cloud" },
        text: { en: "Accessible anywhere, built to scale.", fr: "Accessible partout, conçue pour monter en charge." },
      },
    ],
    image: "/images/digital-dashboard.jpg",
    imageAlt: { en: "A business analytics dashboard", fr: "Un tableau de bord analytique" },
  },
  {
    slug: "ai-services",
    name: { en: "GOBLAIRE AI Services", fr: "GOBLAIRE AI Services" },
    division: "tech",
    status: "planned",
    category: { en: "Artificial intelligence", fr: "Intelligence artificielle" },
    tagline: {
      en: "Applied AI to automate tasks and enrich customer experiences.",
      fr: "Une IA appliquée pour automatiser et enrichir l’expérience client.",
    },
    description: {
      en: "AI capabilities integrated into the group’s products and offered to businesses: intelligent assistants, document processing and data-driven recommendations, designed responsibly.",
      fr: "Des capacités d’IA intégrées aux produits du groupe et proposées aux entreprises : assistants intelligents, traitement de documents et recommandations fondées sur les données, conçus de manière responsable.",
    },
    features: [
      {
        title: { en: "Intelligent assistants", fr: "Assistants intelligents" },
        text: { en: "Help customers and teams find answers faster.", fr: "Aider clients et équipes à trouver plus vite les réponses." },
      },
      {
        title: { en: "Automation", fr: "Automatisation" },
        text: { en: "Reduce repetitive work in everyday processes.", fr: "Réduire les tâches répétitives des processus quotidiens." },
      },
      {
        title: { en: "Insights", fr: "Analyses" },
        text: { en: "Turn data into useful, actionable recommendations.", fr: "Transformer les données en recommandations utiles et concrètes." },
      },
      {
        title: { en: "Responsible by design", fr: "Responsable par conception" },
        text: { en: "Privacy, transparency and human oversight built in.", fr: "Confidentialité, transparence et contrôle humain intégrés." },
      },
    ],
    image: "/images/tech-chip.jpg",
    imageAlt: { en: "A close-up of a circuit board", fr: "Gros plan sur un circuit électronique" },
  },
  {
    slug: "digital-presence",
    name: { en: "GOBLAIRE Digital Presence", fr: "GOBLAIRE Présence Digitale" },
    division: "digital",
    status: "planned",
    category: { en: "Online business", fr: "Commerce en ligne" },
    tagline: {
      en: "Everything a business needs to be seen and chosen online.",
      fr: "Tout ce qu’il faut à une entreprise pour être vue et choisie en ligne.",
    },
    description: {
      en: "A complete offer from GOBLAIRE DIGITAL that combines a professional website, digital communication and growth support for Congolese businesses building their presence online.",
      fr: "Une offre complète de GOBLAIRE DIGITAL qui réunit site professionnel, communication digitale et accompagnement à la croissance pour les entreprises congolaises qui développent leur présence en ligne.",
    },
    features: [
      {
        title: { en: "Professional websites", fr: "Sites professionnels" },
        text: { en: "Fast, responsive sites that reflect your brand.", fr: "Des sites rapides et adaptatifs, à l’image de votre marque." },
      },
      {
        title: { en: "Content & communication", fr: "Contenus et communication" },
        text: { en: "Messages and campaigns that reach the right people.", fr: "Des messages et campagnes qui touchent les bonnes personnes." },
      },
      {
        title: { en: "Online sales", fr: "Vente en ligne" },
        text: { en: "Tools to sell and serve customers online.", fr: "Des outils pour vendre et servir ses clients en ligne." },
      },
      {
        title: { en: "Performance tracking", fr: "Suivi de performance" },
        text: { en: "Clear reporting to measure what works.", fr: "Des indicateurs clairs pour mesurer ce qui fonctionne." },
      },
    ],
    image: "/images/digital-meeting.jpg",
    imageAlt: { en: "Colleagues reviewing a website on a laptop", fr: "Des collègues examinent un site web sur un ordinateur" },
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
