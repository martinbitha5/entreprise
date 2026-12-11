"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { dbErrorMessage, field, formValues, imageFromForm, paragraphs, slugify, SLUG_RE } from "@/lib/admin/forms";
import { parseSocial } from "@/lib/admin/social";
import type { FormResult } from "@/components/admin/form";

export async function saveLeader(id: string | null, _state: FormResult, formData: FormData): Promise<FormResult> {
  await requireStaff("content");
  const values = formValues(formData);
  const fail = (error: string) => ({ error, values });

  const name = field(formData, "name", 120);
  const slug = field(formData, "slug", 80) || slugify(name);
  const role = field(formData, "role", 160);
  const social = parseSocial(field(formData, "social", 4000));

  if (!name) return fail("Le nom est obligatoire.");
  if (!role) return fail("La fonction est obligatoire.");
  if (!SLUG_RE.test(slug)) return fail("L’adresse ne peut contenir que des minuscules, des chiffres et des tirets.");
  if ("error" in social) return fail(social.error);

  const supabase = await createClient();
  const photo = await imageFromForm(supabase, formData, "photo", "direction");
  if ("error" in photo) return fail(photo.error);
  if (!photo.url) return fail("Ajoutez une photo.");

  const row = {
    name,
    slug,
    role,
    photo: photo.url,
    photo_alt: field(formData, "photo_alt", 200) || `Portrait de ${name}`,
    bio: paragraphs(field(formData, "bio", 20000)),
    social: social.links,
    position: Number.parseInt(field(formData, "position", 4), 10) || 0,
    published: formData.get("published") === "on",
  };

  const { data, error } = id
    ? await supabase.from("leaders").update(row).eq("id", id).select("id").single()
    : await supabase.from("leaders").insert(row).select("id").single();
  if (error) return fail(dbErrorMessage(error));

  revalidatePath("/", "layout");
  redirect(`/admin/direction/${data.id}?enregistre=1`);
}

export async function deleteLeader(id: string) {
  await requireStaff("content");
  const supabase = await createClient();
  await supabase.from("leaders").delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect("/admin/direction?supprime=1");
}
