"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { dbErrorMessage, field, formValues, paragraphs, slugify, SLUG_RE } from "@/lib/admin/forms";
import type { FormResult } from "@/components/admin/form";

const DIVISIONS = ["group", "tech", "travel", "trading"];

export async function saveJob(id: string | null, _state: FormResult, formData: FormData): Promise<FormResult> {
  await requireStaff("content");
  const values = formValues(formData);
  const fail = (error: string) => ({ error, values });

  const title = field(formData, "title", 160);
  const slug = field(formData, "slug", 80) || slugify(title);
  const division = field(formData, "division");

  if (!title) return fail("L’intitulé du poste est obligatoire.");
  if (!SLUG_RE.test(slug)) return fail("L’adresse ne peut contenir que des minuscules, des chiffres et des tirets.");
  if (!DIVISIONS.includes(division)) return fail("Choisissez un pôle.");

  const row = {
    title,
    slug,
    division,
    team: field(formData, "team", 120),
    location: field(formData, "location", 120),
    contract: field(formData, "contract", 80),
    summary: field(formData, "summary", 400),
    description: paragraphs(field(formData, "description", 20000)),
    published: formData.get("published") === "on",
  };

  const supabase = await createClient();
  const { data, error } = id
    ? await supabase.from("jobs").update(row).eq("id", id).select("id").single()
    : await supabase.from("jobs").insert(row).select("id").single();
  if (error) return fail(dbErrorMessage(error));

  revalidatePath("/", "layout");
  redirect(`/admin/offres/${data.id}?enregistre=1`);
}

export async function deleteJob(id: string) {
  await requireStaff("content");
  const supabase = await createClient();
  await supabase.from("jobs").delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect("/admin/offres?supprime=1");
}
