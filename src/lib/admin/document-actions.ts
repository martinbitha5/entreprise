"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { dbErrorMessage, field, formValues } from "@/lib/admin/forms";
import { CURRENCIES, DOCS, type DocKind, type Line } from "@/lib/admin/documents";
import type { FormResult } from "@/components/admin/form";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseLines(raw: string): Line[] | null {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return null;
    return data
      .map((l) => ({
        description: String(l.description ?? "").trim().slice(0, 1000),
        quantity: Number(l.quantity),
        unit_price: Number(l.unit_price),
      }))
      .filter((l) => l.description);
  } catch {
    return null;
  }
}

export async function saveDocument(
  kind: DocKind,
  id: string | null,
  _state: FormResult,
  formData: FormData,
): Promise<FormResult> {
  await requireStaff("sales");
  const doc = DOCS[kind];
  const values = formValues(formData);
  const fail = (error: string) => ({ error, values });

  const clientId = field(formData, "client_id", 40);
  const currency = field(formData, "currency", 3);
  const issueDate = field(formData, "issue_date", 10);
  const secondDate = field(formData, "second_date", 10);
  const taxRate = Number(field(formData, "tax_rate", 6).replace(",", "."));
  const lines = parseLines(String(formData.get("lines") ?? "[]"));

  if (!clientId) return fail("Choisissez un client.");
  if (!(CURRENCIES as readonly string[]).includes(currency)) return fail("Choisissez une devise.");
  if (!DATE_RE.test(issueDate)) return fail("La date d’émission est invalide.");
  if (secondDate && !DATE_RE.test(secondDate)) return fail(`La date « ${doc.dateLabel} » est invalide.`);
  if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100) return fail("Le taux de TVA doit être compris entre 0 et 100.");
  if (!lines || lines.length === 0) return fail("Ajoutez au moins une ligne avec une désignation.");
  if (lines.some((l) => !Number.isFinite(l.quantity) || l.quantity < 0 || !Number.isFinite(l.unit_price) || l.unit_price < 0)) {
    return fail("Les quantités et les prix doivent être des nombres positifs.");
  }

  const supabase = await createClient();
  const { data: client } = await supabase.from("clients").select("division").eq("id", clientId).maybeSingle();
  if (!client) return fail("Ce client n’existe plus.");

  const row = {
    client_id: clientId,
    division: client.division,
    title: field(formData, "title", 200),
    currency,
    issue_date: issueDate,
    [doc.dateField]: secondDate || null,
    tax_rate: taxRate,
    notes: field(formData, "notes", 5000),
  };

  let docId = id;
  if (docId) {
    const { error } = await supabase.from(doc.table).update(row).eq("id", docId);
    if (error) return fail(dbErrorMessage(error));
    const { error: delError } = await supabase.from(doc.linesTable).delete().eq(doc.fk, docId);
    if (delError) return fail(dbErrorMessage(delError));
  } else {
    const { data: number, error: numError } = await supabase.rpc("next_document_number", { kind });
    if (numError || !number) return fail("Impossible d’attribuer un numéro. Réessayez.");
    const { data, error } = await supabase
      .from(doc.table)
      .insert({ ...row, number })
      .select("id")
      .single();
    if (error) return fail(dbErrorMessage(error));
    docId = data.id;
  }

  const { error: linesError } = await supabase
    .from(doc.linesTable)
    .insert(lines.map((l, position) => ({ ...l, position, [doc.fk]: docId })));
  if (linesError) return fail(dbErrorMessage(linesError));

  revalidatePath(doc.path);
  redirect(`${doc.path}/${docId}?enregistre=1`);
}

export async function setDocumentStatus(kind: DocKind, id: string, formData: FormData) {
  await requireStaff("sales");
  const doc = DOCS[kind];
  const status = field(formData, "status", 20);
  if (!(status in doc.statuses)) redirect(`${doc.path}/${id}`);

  const update: Record<string, unknown> = { status };
  if (kind === "invoice") {
    update.paid_on = status === "paid" ? field(formData, "paid_on", 10) || new Date().toISOString().slice(0, 10) : null;
  }
  const supabase = await createClient();
  await supabase.from(doc.table).update(update).eq("id", id);
  revalidatePath(doc.path);
  redirect(`${doc.path}/${id}?statut=1`);
}

/** Crée une facture à partir d'un devis (mêmes lignes) et marque le devis comme accepté. */
export async function convertQuote(quoteId: string) {
  await requireStaff("sales");
  const supabase = await createClient();
  const { data: q } = await supabase.from("quotes").select("*, quote_lines(*)").eq("id", quoteId).maybeSingle();
  if (!q) redirect("/admin/devis");

  const { data: number } = await supabase.rpc("next_document_number", { kind: "invoice" });
  if (!number) redirect(`/admin/devis/${quoteId}?erreur=numero`);

  const { data: invoice, error } = await supabase
    .from("invoices")
    .insert({
      number,
      client_id: q.client_id,
      quote_id: q.id,
      division: q.division,
      title: q.title,
      currency: q.currency,
      tax_rate: q.tax_rate,
      notes: q.notes,
    })
    .select("id")
    .single();
  if (error || !invoice) redirect(`/admin/devis/${quoteId}?erreur=facture`);

  const lines = [...(q.quote_lines ?? [])].sort((a, b) => a.position - b.position);
  if (lines.length) {
    await supabase.from("invoice_lines").insert(
      lines.map((l) => ({
        invoice_id: invoice.id,
        position: l.position,
        description: l.description,
        quantity: l.quantity,
        unit_price: l.unit_price,
      })),
    );
  }
  await supabase.from("quotes").update({ status: "accepted" }).eq("id", q.id);

  revalidatePath("/admin/devis");
  revalidatePath("/admin/factures");
  redirect(`/admin/factures/${invoice.id}?depuis=devis`);
}

/** Seuls les brouillons peuvent être supprimés : un document envoyé reste dans l'historique. */
export async function deleteDocument(kind: DocKind, id: string) {
  await requireStaff("sales");
  const doc = DOCS[kind];
  const supabase = await createClient();
  await supabase.from(doc.table).delete().eq("id", id).eq("status", "draft");
  revalidatePath(doc.path);
  redirect(`${doc.path}?supprime=1`);
}
