import type { Tone } from "@/components/admin/ui";

type Labeled = Record<string, { label: string; tone: Tone }>;

export const MESSAGE_STATUS: Labeled = {
  new: { label: "Nouveau", tone: "blue" },
  in_progress: { label: "En cours", tone: "orange" },
  done: { label: "Traité", tone: "green" },
  archived: { label: "Archivé", tone: "neutral" },
};

export const MESSAGE_TOPICS: Record<string, string> = {
  business: "Demande commerciale",
  partnership: "Partenariat",
  general: "Question générale",
  careers: "Candidature",
  product: "Intérêt pour un produit",
  press: "Presse",
};

export const DIVISIONS: Record<string, { label: string; tone: Tone }> = {
  group: { label: "Groupe", tone: "neutral" },
  tech: { label: "GOBLAIRE TECH", tone: "blue" },
  travel: { label: "GOBLAIRE TRAVEL", tone: "orange" },
  trading: { label: "GOBLAIRE TRADING", tone: "purple" },
};

export const QUOTE_STATUS: Labeled = {
  draft: { label: "Brouillon", tone: "neutral" },
  sent: { label: "Envoyé", tone: "blue" },
  accepted: { label: "Accepté", tone: "green" },
  refused: { label: "Refusé", tone: "red" },
};

export const INVOICE_STATUS: Labeled = {
  draft: { label: "Brouillon", tone: "neutral" },
  sent: { label: "À encaisser", tone: "orange" },
  paid: { label: "Payée", tone: "green" },
  cancelled: { label: "Annulée", tone: "red" },
};

export const ARTICLE_CATEGORIES: Record<string, string> = {
  groupe: "Groupe",
  produits: "Produits",
  perspectives: "Perspectives",
};
