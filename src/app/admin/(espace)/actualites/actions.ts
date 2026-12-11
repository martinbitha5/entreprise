"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { dbErrorMessage, field, formValues, imageFromForm, paragraphs, slugify, SLUG_RE } from "@/lib/admin/forms";
import type { FormResult } from "@/components/admin/form";

const CATEGORIES = ["groupe", "produits", "perspectives"];

export async function saveArticle(id: string | null, _state: FormResult, formData: FormData): Promise<FormResult> {
  await requireStaff("content");
  const values = formValues(formData);
  const fail = (error: string) => ({ error, values });

  const title = field(formData, "title", 200);
  const slug = field(formData, "slug", 80) || slugify(title);
  const category = field(formData, "category");
  const publishedOn = field(formData, "published_on", 10);
  const body = paragraphs(field(formData, "body", 20000));

  if (!title) return fail("Le titre est obligatoire.");
  if (!SLUG_RE.test(slug)) return fail("L’adresse ne peut contenir que des minuscules, des chiffres et des tirets.");
  if (!CATEGORIES.includes(category)) return fail("Choisissez une catégorie.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedOn)) return fail("La date de publication est invalide.");
  if (body.length === 0) return fail("Le texte de l’article est vide.");

  const supabase = await createClient();
  const image = await imageFromForm(supabase, formData, "image", "actualites");
  if ("error" in image) return fail(image.error);

  const row = {
    title,
    slug,
    category,
    published_on: publishedOn,
    excerpt: field(formData, "excerpt", 400),
    body,
    image: image.url || "/images/office-bright.jpg",
    image_alt: field(formData, "image_alt", 200),
    published: formData.get("published") === "on",
  };

  const { data, error } = id
    ? await supabase.from("articles").update(row).eq("id", id).select("id").single()
    : await supabase.from("articles").insert(row).select("id").single();
  if (error) return fail(dbErrorMessage(error));

  revalidatePath("/", "layout");
  redirect(`/admin/actualites/${data.id}?enregistre=1`);
}

export async function deleteArticle(id: string) {
  await requireStaff("content");
  const supabase = await createClient();
  await supabase.from("articles").delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect("/admin/actualites?supprime=1");
}
