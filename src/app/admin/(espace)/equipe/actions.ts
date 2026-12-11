"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff, type Role } from "@/lib/admin/auth";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { field, formValues } from "@/lib/admin/forms";
import { SITE_URL } from "@/lib/site";
import type { FormResult } from "@/components/admin/form";

const ROLES: Role[] = ["admin", "editor", "sales"];

async function siteOrigin() {
  const h = await headers();
  return h.get("origin") || SITE_URL;
}

export async function inviteMember(_state: FormResult, formData: FormData): Promise<FormResult> {
  await requireStaff("team");
  const values = formValues(formData);
  const fail = (error: string) => ({ error, values });

  const email = field(formData, "email", 254).toLowerCase();
  const fullName = field(formData, "full_name", 120);
  const role = field(formData, "role") as Role;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail("L’adresse e-mail n’est pas valide.");
  if (!fullName) return fail("Indiquez le nom de la personne.");
  if (!ROLES.includes(role)) return fail("Choisissez un rôle.");

  const admin = createAdminClient();
  if (!admin) {
    return fail(
      "Les invitations ne sont pas encore activées : la clé secrète Supabase (SUPABASE_SECRET_KEY) doit être ajoutée aux variables d’environnement du serveur.",
    );
  }

  const { error } = await admin.auth.admin.inviteUserByEmail(email, {
    data: { role, full_name: fullName },
    redirectTo: `${await siteOrigin()}/admin/bienvenue`,
  });
  if (error) {
    if (/already been registered|already registered|exists/i.test(error.message)) {
      return fail("Cette adresse a déjà un compte. Modifiez son rôle dans la liste ci-dessous.");
    }
    return fail(`L’invitation n’a pas pu être envoyée : ${error.message}`);
  }

  revalidatePath("/admin/equipe");
  redirect(`/admin/equipe?invite=${encodeURIComponent(email)}`);
}

export async function updateMember(id: string, formData: FormData) {
  const me = await requireStaff("team");
  const role = field(formData, "role") as Role;
  const active = formData.get("active") === "on";
  const fullName = field(formData, "full_name", 120);

  // Un administrateur ne peut pas se retirer ses propres droits : il resterait bloqué dehors.
  if (id === me.id && (role !== "admin" || !active)) redirect("/admin/equipe?erreur=soi");
  if (!ROLES.includes(role)) redirect("/admin/equipe");

  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ role, active, full_name: fullName }).eq("id", id);
  if (error) redirect("/admin/equipe?erreur=maj");

  // Avec la clé secrète, un compte désactivé est aussi bloqué à la connexion.
  const admin = createAdminClient();
  if (admin) await admin.auth.admin.updateUserById(id, { ban_duration: active ? "none" : "876000h" });

  revalidatePath("/admin/equipe");
  redirect("/admin/equipe?enregistre=1");
}

export async function sendAccessLink(email: string) {
  await requireStaff("team");
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/callback?suite=/admin/bienvenue`,
  });
  redirect(`/admin/equipe?lien=${encodeURIComponent(email)}`);
}
