import type { Localized } from "@/lib/localized";

export type DivisionSlug = "tech" | "travel" | "digital";

export type Capability = {
  title: Localized;
  text: Localized;
};

export type Division = {
  slug: DivisionSlug;
  name: string;
  /** Brand accent used for this business unit. */
  color: string;
  tagline: Localized;
  summary: Localized;
  intro: Localized;
  body: Localized<string[]>;
  heroImage: string;
  heroAlt: Localized;
  secondaryImage: string;
  secondaryAlt: Localized;
  focusTitle: Localized;
  capabilities: Capability[];
  highlight: {
    eyebrow: Localized;
    title: Localized;
    text: Localized;
  };
};

export const divisions: Division[] = [
  {
    slug: "tech",
    name: "GOBLAIRE TECH",
    color: "#2F5BFF",
    tagline: {
      en: "Engineering the software that moves businesses forward.",
      fr: "Concevoir les logiciels qui font avancer les entreprises.",
    },
    summary: {
      en: "Software engineering, web and mobile applications, fintech, artificial intelligence and enterprise technology.",
      fr: "Ingénierie logicielle, applications web et mobiles, fintech, intelligence artificielle et technologies d’entreprise.",
    },
    intro: {
      en: "GOBLAIRE TECH is the technology and software development division of GOBLAIRE GROUP. It designs, builds and operates the group’s digital products, and partners with Congolese and African organisations that want to modernise how they work.",
      fr: "GOBLAIRE TECH est la division technologie et développement logiciel de GOBLAIRE GROUP. Elle conçoit, développe et exploite les produits numériques du groupe, et accompagne les organisations congolaises et africaines qui veulent moderniser leur façon de travailler.",
    },
    body: {
      en: [
        "Our engineers combine product thinking with rigorous software craftsmanship. From the first prototype to large-scale platforms, we build systems that are secure, maintainable and designed for the realities of the DRC: mobile-first usage, mobile money and varying connectivity.",
        "GOBLAIRE TECH is also the technology backbone of the group: it develops and manages the applications behind GOBLAIRE TRAVEL and GOBLAIRE DIGITAL.",
      ],
      fr: [
        "Nos ingénieurs associent vision produit et exigence technique. Du premier prototype aux plateformes à grande échelle, nous construisons des systèmes sûrs, maintenables et pensés pour les réalités de la RDC : usage d’abord mobile, mobile money et connectivité variable.",
        "GOBLAIRE TECH est aussi le socle technologique du groupe : elle développe et gère les applications de GOBLAIRE TRAVEL et de GOBLAIRE DIGITAL.",
      ],
    },
    heroImage: "/images/tech-laptop.jpg",
    heroAlt: { en: "A laptop glowing in a dark room", fr: "Un ordinateur portable lumineux dans une pièce sombre" },
    secondaryImage: "/images/tech-datacenter.jpg",
    secondaryAlt: { en: "Engineers working in a data centre", fr: "Des ingénieures au travail dans un centre de données" },
    focusTitle: { en: "What we build", fr: "Ce que nous construisons" },
    capabilities: [
      {
        title: { en: "Software engineering", fr: "Ingénierie logicielle" },
        text: {
          en: "Robust, well-tested software built on modern architectures and engineering best practices.",
          fr: "Des logiciels robustes et testés, bâtis sur des architectures modernes et les meilleures pratiques.",
        },
      },
      {
        title: { en: "Web applications", fr: "Applications web" },
        text: {
          en: "Fast, accessible web platforms and business applications that people enjoy using.",
          fr: "Des plateformes web et applications métier rapides, accessibles et agréables à utiliser.",
        },
      },
      {
        title: { en: "Mobile applications", fr: "Applications mobiles" },
        text: {
          en: "Native and cross-platform apps for iOS and Android, designed for everyday use.",
          fr: "Des applications natives et multiplateformes pour iOS et Android, pensées pour le quotidien.",
        },
      },
      {
        title: { en: "Fintech solutions", fr: "Solutions fintech" },
        text: {
          en: "Payment flows, mobile money integrations, installment plans and financial services built with security at their core.",
          fr: "Parcours de paiement, intégrations mobile money, paiements échelonnés et services financiers conçus autour de la sécurité.",
        },
      },
      {
        title: { en: "Digital platforms", fr: "Plateformes numériques" },
        text: {
          en: "Scalable platforms that connect customers, partners and services in one place.",
          fr: "Des plateformes évolutives qui réunissent clients, partenaires et services au même endroit.",
        },
      },
      {
        title: { en: "Artificial intelligence", fr: "Intelligence artificielle" },
        text: {
          en: "Practical AI that automates tasks, surfaces insights and improves customer experiences.",
          fr: "Une IA pragmatique qui automatise, éclaire les décisions et améliore l’expérience client.",
        },
      },
      {
        title: { en: "Enterprise technology", fr: "Technologies d’entreprise" },
        text: {
          en: "Systems that streamline operations, integrate data and support critical business processes.",
          fr: "Des systèmes qui fluidifient les opérations, intègrent les données et soutiennent les processus clés.",
        },
      },
      {
        title: { en: "Digital transformation", fr: "Transformation numérique" },
        text: {
          en: "Guidance and delivery for Congolese and African organisations moving their activities into the digital age.",
          fr: "Conseil et mise en œuvre pour les organisations congolaises et africaines qui font entrer leurs activités dans l’ère numérique.",
        },
      },
    ],
    highlight: {
      eyebrow: { en: "The group’s technology backbone", fr: "Le socle technologique du groupe" },
      title: {
        en: "One engineering team behind every GOBLAIRE product.",
        fr: "Une seule équipe d’ingénierie derrière chaque produit GOBLAIRE.",
      },
      text: {
        en: "By developing the group’s applications in-house, GOBLAIRE TECH keeps quality, security and user experience consistent across every business.",
        fr: "En développant les applications du groupe en interne, GOBLAIRE TECH garantit une qualité, une sécurité et une expérience homogènes dans chaque activité.",
      },
    },
  },
  {
    slug: "travel",
    name: "GOBLAIRE TRAVEL",
    color: "#E2742E",
    tagline: {
      en: "Bringing the world closer to the Congo.",
      fr: "Rapprocher le Congo du monde.",
    },
    summary: {
      en: "Flight booking, travel agency services, travel management and flexible, installment-based travel payments.",
      fr: "Réservation de vols, services d’agence de voyage, gestion des déplacements et paiement du voyage en plusieurs fois.",
    },
    intro: {
      en: "GOBLAIRE TRAVEL is the travel and mobility division of GOBLAIRE GROUP. From the DRC, it helps individuals and organisations plan, book and pay for their journeys across Africa and around the world, with clarity and confidence.",
      fr: "GOBLAIRE TRAVEL est la division voyage et mobilité de GOBLAIRE GROUP. Depuis la RDC, elle aide particuliers et organisations à préparer, réserver et payer leurs déplacements en Afrique et dans le monde, en toute clarté et en toute confiance.",
    },
    body: {
      en: [
        "We combine the personal attention of a travel agency with the convenience of modern digital tools: airline ticket reservations, itinerary planning and end-to-end travel management.",
        "We believe travel should be within reach of more Congolese families and professionals. That is why GOBLAIRE TRAVEL is developing a digital platform that lets customers book flights and pay in installments.",
      ],
      fr: [
        "Nous associons l’accompagnement personnalisé d’une agence de voyage à la simplicité des outils numériques modernes : réservation de billets d’avion, organisation d’itinéraires et gestion complète des déplacements.",
        "Nous pensons que le voyage doit être accessible à davantage de familles et de professionnels congolais. C’est pourquoi GOBLAIRE TRAVEL développe une plateforme numérique permettant de réserver ses vols et de les payer en plusieurs fois.",
      ],
    },
    heroImage: "/images/travel-wing.jpg",
    heroAlt: { en: "An aircraft wing above the clouds at sunrise", fr: "L’aile d’un avion au-dessus des nuages au lever du soleil" },
    secondaryImage: "/images/travel-airport.jpg",
    secondaryAlt: { en: "An aircraft at the gate at dusk", fr: "Un avion au terminal au crépuscule" },
    focusTitle: { en: "What we offer", fr: "Ce que nous proposons" },
    capabilities: [
      {
        title: { en: "Airline ticket reservations", fr: "Réservation de billets d’avion" },
        text: {
          en: "Access to a wide range of airlines and routes, with clear fares and personal support.",
          fr: "Un large choix de compagnies et de destinations, des tarifs clairs et un accompagnement personnel.",
        },
      },
      {
        title: { en: "Flight booking services", fr: "Services de réservation de vols" },
        text: {
          en: "Simple, reliable booking for one-way, return and multi-city journeys.",
          fr: "Une réservation simple et fiable pour les allers simples, allers-retours et multi-destinations.",
        },
      },
      {
        title: { en: "Travel agency services", fr: "Services d’agence de voyage" },
        text: {
          en: "Expert advice to plan trips, compare options and handle the details.",
          fr: "Des conseils d’experts pour organiser les voyages, comparer les options et gérer chaque détail.",
        },
      },
      {
        title: { en: "Digital travel platforms", fr: "Plateformes de voyage numériques" },
        text: {
          en: "Online tools to search, book and manage trips anytime, from any device.",
          fr: "Des outils en ligne pour rechercher, réserver et gérer ses voyages à tout moment, sur tout appareil.",
        },
      },
      {
        title: { en: "Travel management", fr: "Gestion des déplacements" },
        text: {
          en: "Organised, cost-aware travel for teams and organisations.",
          fr: "Des déplacements organisés et maîtrisés pour les équipes et les organisations.",
        },
      },
      {
        title: { en: "Flexible travel payments", fr: "Paiement flexible du voyage" },
        text: {
          en: "Installment-based payment options that make travel easier to plan and afford.",
          fr: "Des solutions de paiement en plusieurs fois pour mieux planifier et financer son voyage.",
        },
      },
    ],
    highlight: {
      eyebrow: { en: "In development", fr: "En développement" },
      title: {
        en: "Book your flight today. Pay for it over time.",
        fr: "Réservez votre vol aujourd’hui. Payez-le à votre rythme.",
      },
      text: {
        en: "Our upcoming digital platform will let customers book flights online and spread the cost across several installments, with a transparent schedule from the start.",
        fr: "Notre future plateforme numérique permettra de réserver des vols en ligne et d’en répartir le coût en plusieurs échéances, avec un calendrier transparent dès le départ.",
      },
    },
  },
  {
    slug: "digital",
    name: "GOBLAIRE DIGITAL",
    color: "#7A4DF5",
    tagline: {
      en: "Helping Congolese businesses grow in a digital world.",
      fr: "Aider les entreprises congolaises à grandir dans un monde numérique.",
    },
    summary: {
      en: "Digital services, online business solutions, digital communication and experiences that help businesses grow.",
      fr: "Services numériques, solutions pour le commerce en ligne, communication digitale et expériences qui font grandir les entreprises.",
    },
    intro: {
      en: "GOBLAIRE DIGITAL is the digital services division of GOBLAIRE GROUP. It supports businesses in the DRC and across Africa at every stage of their digital development, from building an online presence to designing memorable digital experiences.",
      fr: "GOBLAIRE DIGITAL est la division services numériques de GOBLAIRE GROUP. Elle accompagne les entreprises de la RDC et de toute l’Afrique à chaque étape de leur développement numérique, de la création d’une présence en ligne à la conception d’expériences digitales marquantes.",
    },
    body: {
      en: [
        "Every business deserves to be found, understood and chosen online. We help our clients clarify their message, reach the right audiences and turn digital channels into real growth.",
        "Working closely with GOBLAIRE TECH, our teams bring strategy, design, content and technology together in a single, coherent offer.",
      ],
      fr: [
        "Chaque entreprise mérite d’être trouvée, comprise et choisie en ligne. Nous aidons nos clients à clarifier leur message, à toucher les bons publics et à faire des canaux numériques un véritable levier de croissance.",
        "En lien étroit avec GOBLAIRE TECH, nos équipes réunissent stratégie, design, contenus et technologie dans une offre unique et cohérente.",
      ],
    },
    heroImage: "/images/digital-desk.jpg",
    heroAlt: { en: "A team collaborating around laptops", fr: "Une équipe qui collabore autour d’ordinateurs portables" },
    secondaryImage: "/images/digital-analytics.jpg",
    secondaryAlt: { en: "Analytics dashboard on a laptop", fr: "Tableau de bord analytique sur un ordinateur portable" },
    focusTitle: { en: "How we help", fr: "Comment nous aidons" },
    capabilities: [
      {
        title: { en: "Digital services", fr: "Services numériques" },
        text: {
          en: "End-to-end services that bring a business’s activities online, efficiently and professionally.",
          fr: "Des services de bout en bout pour faire passer les activités d’une entreprise en ligne, avec efficacité et professionnalisme.",
        },
      },
      {
        title: { en: "Online business solutions", fr: "Solutions pour le commerce en ligne" },
        text: {
          en: "Websites, online stores and tools that help businesses sell and serve customers online.",
          fr: "Sites, boutiques en ligne et outils pour vendre et servir ses clients sur internet.",
        },
      },
      {
        title: { en: "Digital communication", fr: "Communication digitale" },
        text: {
          en: "Clear messaging, content and campaigns that connect brands with their audiences.",
          fr: "Des messages, contenus et campagnes clairs qui relient les marques à leurs publics.",
        },
      },
      {
        title: { en: "Digital experiences", fr: "Expériences digitales" },
        text: {
          en: "Thoughtfully designed interfaces and journeys that people remember for the right reasons.",
          fr: "Des interfaces et parcours soigneusement conçus, qui marquent les esprits pour les bonnes raisons.",
        },
      },
      {
        title: { en: "Digital growth support", fr: "Accompagnement à la croissance" },
        text: {
          en: "Long-term partnership to measure, improve and scale a business’s digital performance.",
          fr: "Un partenariat dans la durée pour mesurer, améliorer et développer la performance numérique.",
        },
      },
    ],
    highlight: {
      eyebrow: { en: "Our commitment", fr: "Notre engagement" },
      title: {
        en: "From first website to full digital strategy.",
        fr: "Du premier site web à la stratégie numérique complète.",
      },
      text: {
        en: "Whether a business is taking its first steps online or accelerating an established presence, GOBLAIRE DIGITAL adapts to its ambitions and grows with it.",
        fr: "Qu’une entreprise fasse ses premiers pas en ligne ou accélère une présence existante, GOBLAIRE DIGITAL s’adapte à ses ambitions et grandit avec elle.",
      },
    },
  },
];

export function getDivision(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}
