import { INVOICE_STATUS, QUOTE_STATUS } from "@/lib/admin/labels";

/** Devis et factures partagent la même structure : en-tête, lignes, TVA. */
export type DocKind = "quote" | "invoice";

export const DOCS = {
  quote: {
    table: "quotes",
    linesTable: "quote_lines",
    fk: "quote_id",
    label: "Devis",
    one: "devis",
    path: "/admin/devis",
    statuses: QUOTE_STATUS,
    dateField: "valid_until",
    dateLabel: "Valable jusqu’au",
  },
  invoice: {
    table: "invoices",
    linesTable: "invoice_lines",
    fk: "invoice_id",
    label: "Facture",
    one: "facture",
    path: "/admin/factures",
    statuses: INVOICE_STATUS,
    dateField: "due_date",
    dateLabel: "À payer avant le",
  },
} as const;

export const CURRENCIES = ["USD", "CDF", "EUR"] as const;

export type Line = { description: string; quantity: number; unit_price: number };

const round2 = (n: number) => Math.round(n * 100) / 100;

export function lineTotal(l: Line) {
  return round2((Number(l.quantity) || 0) * (Number(l.unit_price) || 0));
}

export function totals(lines: Line[], taxRate: number) {
  const subtotal = round2(lines.reduce((sum, l) => sum + lineTotal(l), 0));
  const tax = round2((subtotal * (Number(taxRate) || 0)) / 100);
  return { subtotal, tax, total: round2(subtotal + tax) };
}
