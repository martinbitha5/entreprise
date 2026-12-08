import type { Localized } from "@/lib/localized";

/**
 * News & insights. Add new articles at the top of the list.
 * Each entry automatically gets a page at /news/<slug>.
 */

export type NewsCategory = "corporate" | "tech" | "travel" | "digital" | "insights";

export type Article = {
  slug: string;
  date: string; // ISO date
  category: NewsCategory;
  title: Localized;
  excerpt: Localized;
  body: Localized<string[]>;
  image: string;
  imageAlt: Localized;
};

export const articles: Article[] = [
  {
    slug: "committed-to-the-development-of-the-drc",
    date: "2026-12-08",
    category: "corporate",
    title: {
      en: "A Congolese group committed to the development of the DRC",
      fr: "Un groupe congolais engagé pour le développement de la RDC",
    },
    excerpt: {
      en: "Why GOBLAIRE GROUP was founded in the Democratic Republic of the Congo, and what it intends to contribute.",
      fr: "Pourquoi GOBLAIRE GROUP est né en République démocratique du Congo, et ce qu’il entend apporter au pays.",
    },
    body: {
      en: [
        "GOBLAIRE GROUP is a company of the Democratic Republic of the Congo. Its founders believe that technology and digital services can play a decisive role in the development of the country.",
        "The group intends to contribute in concrete ways: by creating skilled jobs in the DRC, by training young Congolese talent, by helping local businesses go digital, and by making services such as online payments and air travel accessible to more people.",
        "This ambition starts in the Congo and extends to the rest of Africa, with the goal of building African products and services that can stand alongside the best in the world.",
      ],
      fr: [
        "GOBLAIRE GROUP est une entreprise de la République démocratique du Congo. Ses fondateurs sont convaincus que la technologie et les services numériques peuvent jouer un rôle décisif dans le développement du pays.",
        "Le groupe entend y contribuer concrètement : en créant des emplois qualifiés en RDC, en formant les jeunes talents congolais, en aidant les entreprises locales à passer au numérique et en rendant accessibles au plus grand nombre des services comme le paiement en ligne et le transport aérien.",
        "Cette ambition commence au Congo et s’étend au reste de l’Afrique, avec l’objectif de bâtir des produits et services africains capables de rivaliser avec les meilleurs au monde.",
      ],
    },
    image: "/images/team-session.jpg",
    imageAlt: { en: "A team meeting around a table", fr: "Une équipe réunie autour d’une table" },
  },
  {
    slug: "goblaire-group-launches-official-website",
    date: "2026-12-08",
    category: "corporate",
    title: {
      en: "GOBLAIRE GROUP launches its official corporate website",
      fr: "GOBLAIRE GROUP lance son site institutionnel officiel",
    },
    excerpt: {
      en: "A new home for the group and its three businesses, available in English and French.",
      fr: "Un nouvel espace pour le groupe et ses trois activités, disponible en anglais et en français.",
    },
    body: {
      en: [
        "GOBLAIRE GROUP, a Congolese technology and services group, today launches its official corporate website. It presents the group’s identity, its ambitions for the DRC and Africa, and its three business divisions: GOBLAIRE TECH, GOBLAIRE TRAVEL and GOBLAIRE DIGITAL.",
        "The website is available in English and French and will be the reference source for the group’s announcements, products and career opportunities.",
        "Visitors can also use it to contact the group for business inquiries, partnership proposals and general questions.",
      ],
      fr: [
        "GOBLAIRE GROUP, groupe congolais de technologies et de services, lance aujourd’hui son site institutionnel officiel. Il présente l’identité du groupe, ses ambitions pour la RDC et l’Afrique, et ses trois divisions : GOBLAIRE TECH, GOBLAIRE TRAVEL et GOBLAIRE DIGITAL.",
        "Le site est disponible en anglais et en français. Il sera la source de référence pour les annonces, les produits et les opportunités de carrière du groupe.",
        "Les visiteurs peuvent également l’utiliser pour contacter le groupe au sujet de projets professionnels, de partenariats ou de questions générales.",
      ],
    },
    image: "/images/office-bright.jpg",
    imageAlt: { en: "A bright, modern office", fr: "Un bureau moderne et lumineux" },
  },
  {
    slug: "introducing-our-three-divisions",
    date: "2026-12-08",
    category: "corporate",
    title: {
      en: "One group, three businesses: introducing our divisions",
      fr: "Un groupe, trois activités : présentation de nos divisions",
    },
    excerpt: {
      en: "How GOBLAIRE TECH, GOBLAIRE TRAVEL and GOBLAIRE DIGITAL work together under one identity.",
      fr: "Comment GOBLAIRE TECH, GOBLAIRE TRAVEL et GOBLAIRE DIGITAL travaillent ensemble sous une même identité.",
    },
    body: {
      en: [
        "GOBLAIRE GROUP is organised around three business divisions, each with its own expertise and customers, and all sharing the same standards of quality and reliability.",
        "GOBLAIRE TECH builds software, applications, fintech and AI solutions, and develops the group’s own products. GOBLAIRE TRAVEL provides flight booking, travel agency and travel management services. GOBLAIRE DIGITAL helps businesses develop their activities online.",
        "Together, the divisions let the group combine deep technical capability with services that customers use every day.",
      ],
      fr: [
        "GOBLAIRE GROUP s’organise autour de trois divisions, chacune avec son expertise et ses clients, et toutes animées par les mêmes exigences de qualité et de fiabilité.",
        "GOBLAIRE TECH développe des logiciels, des applications, des solutions fintech et d’IA, ainsi que les produits du groupe. GOBLAIRE TRAVEL propose des services de réservation de vols, d’agence de voyage et de gestion des déplacements. GOBLAIRE DIGITAL aide les entreprises à développer leurs activités en ligne.",
        "Ensemble, ces divisions permettent au groupe d’associer une forte expertise technique à des services utilisés au quotidien.",
      ],
    },
    image: "/images/city-towers.jpg",
    imageAlt: { en: "Glass towers seen from below", fr: "Des tours de verre vues d’en bas" },
  },
  {
    slug: "travel-platform-pay-in-installments",
    date: "2026-12-08",
    category: "travel",
    title: {
      en: "GOBLAIRE TRAVEL is building a flight booking platform with installment payments",
      fr: "GOBLAIRE TRAVEL développe une plateforme de réservation de vols payables en plusieurs fois",
    },
    excerpt: {
      en: "A new digital platform to book flights online and spread the cost over several payments.",
      fr: "Une nouvelle plateforme numérique pour réserver ses vols en ligne et en étaler le coût.",
    },
    body: {
      en: [
        "GOBLAIRE TRAVEL is developing a digital platform that will allow customers in the DRC to book flights online and pay for them in installments.",
        "The project is being built with GOBLAIRE TECH, which brings the group’s software engineering and fintech expertise to the platform.",
        "More details about availability will be shared on this website as the project progresses.",
      ],
      fr: [
        "GOBLAIRE TRAVEL développe une plateforme numérique qui permettra aux clients en RDC de réserver des vols en ligne et de les payer en plusieurs fois.",
        "Le projet est mené avec GOBLAIRE TECH, qui apporte à la plateforme l’expertise du groupe en ingénierie logicielle et en fintech.",
        "Les informations sur sa disponibilité seront publiées sur ce site au fil de l’avancement du projet.",
      ],
    },
    image: "/images/travel-airport.jpg",
    imageAlt: { en: "An aircraft at the gate at dusk", fr: "Un avion au terminal au crépuscule" },
  },
  {
    slug: "our-approach-to-innovation",
    date: "2026-12-08",
    category: "insights",
    title: {
      en: "Useful, secure, built to last: our approach to innovation",
      fr: "Utile, sûre, durable : notre approche de l’innovation",
    },
    excerpt: {
      en: "The principles that guide how GOBLAIRE GROUP designs new technology and services.",
      fr: "Les principes qui guident la conception des technologies et services de GOBLAIRE GROUP.",
    },
    body: {
      en: [
        "At GOBLAIRE GROUP, innovation starts with a real need. Before building anything, our teams look closely at the problem customers face and at what would genuinely make their lives simpler.",
        "We then build in short cycles, test with real users and improve continuously. Security, privacy and reliability are part of the design from day one, not added at the end.",
        "This approach applies across the group, from software and AI at GOBLAIRE TECH to travel services at GOBLAIRE TRAVEL and digital experiences at GOBLAIRE DIGITAL.",
      ],
      fr: [
        "Chez GOBLAIRE GROUP, l’innovation part d’un besoin réel. Avant de construire quoi que ce soit, nos équipes étudient de près le problème rencontré par les clients et ce qui leur simplifierait vraiment la vie.",
        "Nous avançons ensuite par cycles courts, testons avec de vrais utilisateurs et améliorons en continu. La sécurité, la confidentialité et la fiabilité font partie de la conception dès le premier jour, et non à la fin.",
        "Cette approche s’applique à tout le groupe : logiciels et IA chez GOBLAIRE TECH, services de voyage chez GOBLAIRE TRAVEL, expériences digitales chez GOBLAIRE DIGITAL.",
      ],
    },
    image: "/images/team-workshop.jpg",
    imageAlt: { en: "A team workshop in a bright office", fr: "Un atelier d’équipe dans un bureau lumineux" },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
