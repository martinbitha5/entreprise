"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { dbErrorMessage, field, formValues } from "@/lib/admin/forms";
import type { FormResult } from "@/components/admin/form";

const DIVISIONS = ["tech", "travel", "trading"];

export async function saveClient(id: string | null, _state: FormResult, formData: FormData): Promise<FormResult> {
  await requireStaff("sales");
  const values = formValues(formData);
  const fail = (error: string) => ({ error, values });

  const name = field(formData, "name", 200);
  const division = field(formData, "division");
  const email = field(formData, "email", 254);
  if (!name) return fail("Le nom du client est obligatoire.");
  if (!DIVISIONS.includes(division)) return fail("Choisissez le pôle qui suit ce client.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail("L’adresse e-mail n’est pas valide.");

  const row = {
    name,
    division,
    email,
    contact_name: field(formData, "contact_name", 160),
    phone: field(formData, "phone", 40),
    address: field(formData, "address", 600),
    tax_id: field(formData, "tax_id", 120),
    notes: field(formData, "notes", 5000),
  };

  const supabase = await createClient();
  const { data, error } = id
    ? await supabase.from("clients").update(row).eq("id", id).select("id").single()
    : await supabase.from("clients").insert(row).select("id").single();
  if (error) return fail(dbErrorMessage(error));

  revalidatePath("/admin/clients");
  redirect(`/admin/clients/${data.id}?enregistre=1`);
}

export async function deleteClient(id: string) {
  await requireStaff("sales");
  const supabase = await createClient();
  const { error } = await supabase.from("clients").delete().eq("id", id);
  if (error) redirect(`/admin/clients/${id}?erreur=lie`);
  revalidatePath("/admin/clients");
  redirect("/admin/clients?supprime=1");
}
