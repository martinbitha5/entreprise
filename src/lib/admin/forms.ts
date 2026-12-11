import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Lecture d'un champ texte, nettoyé et borné. */
export function field(formData: FormData, name: string, max = 500) {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

/** Paragraphes séparés par une ligne vide. */
export function paragraphs(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
}

export function joinParagraphs(list: string[] | null | undefined) {
  return (list ?? []).join("\n\n");
}

/** Adresse lisible à partir d'un titre : « Ingénieur·e données » → « ingenieur-e-donnees ». */
export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Toutes les valeurs texte du formulaire, pour les réafficher après une erreur. */
export function formValues(formData: FormData) {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !key.startsWith("$")) values[key] = value;
  }
  return values;
}

const MIME_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

/**
 * Envoie l'image choisie dans le stockage « site-media » et renvoie son adresse publique.
 * Renvoie le chemin saisi si aucun fichier n'a été choisi.
 */
export async function imageFromForm(
  supabase: SupabaseClient,
  formData: FormData,
  name: string,
  folder: string,
): Promise<{ url: string } | { error: string }> {
  const typed = field(formData, name, 500);
  const file = formData.get(`${name}_file`);
  if (!(file instanceof File) || file.size === 0) {
    if (typed && !typed.startsWith("/images/") && !typed.startsWith("https://")) {
      return { error: "Le chemin de l’image doit commencer par /images/ ou https://." };
    }
    return { url: typed };
  }
  const ext = MIME_EXT[file.type];
  if (!ext) return { error: "Format d’image non accepté (JPEG, PNG, WebP ou AVIF)." };
  if (file.size > 5 * 1024 * 1024) return { error: "L’image dépasse 5 Mo." };

  const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "image";
  const path = `${folder}/${Date.now()}-${base}.${ext}`;
  const { error } = await supabase.storage.from("site-media").upload(path, file, { contentType: file.type });
  if (error) return { error: `Envoi de l’image impossible : ${error.message}` };
  return { url: supabase.storage.from("site-media").getPublicUrl(path).data.publicUrl };
}

/** Message lisible pour les erreurs courantes de la base. */
export function dbErrorMessage(error: { code?: string; message: string }) {
  if (error.code === "23505") return "Cette adresse (slug) est déjà utilisée. Choisissez-en une autre.";
  if (error.code === "23514") return "Une valeur ne respecte pas le format attendu.";
  if (error.code === "42501") return "Votre rôle ne permet pas cette modification.";
  return `Enregistrement impossible : ${error.message}`;
}
