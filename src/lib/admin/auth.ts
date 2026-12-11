import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Role = "admin" | "editor" | "sales";

export type Staff = {
  id: string;
  email: string;
  fullName: string;
  role: Role;
};

export const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrateur",
  editor: "Éditeur",
  sales: "Commercial",
};

/** Ce que chaque rôle peut ouvrir dans le backoffice. */
export const ACCESS = {
  messages: ["admin", "sales"],
  content: ["admin", "editor"],
  sales: ["admin", "sales"],
  team: ["admin"],
} as const satisfies Record<string, readonly Role[]>;

export type Area = keyof typeof ACCESS;

export function canAccess(role: Role, area: Area) {
  return (ACCESS[area] as readonly Role[]).includes(role);
}

/** La personne connectée et son profil actif, ou null. Mis en cache pour la durée de la requête. */
export const getStaff = cache(async (): Promise<Staff | null> => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, active")
    .eq("id", userId)
    .maybeSingle();
  if (!profile || !profile.active) return null;

  return { id: profile.id, email: profile.email, fullName: profile.full_name, role: profile.role as Role };
});

/** À appeler en tête de chaque page et action du backoffice. */
export async function requireStaff(area?: Area): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) redirect("/admin/connexion");
  if (area && !canAccess(staff.role, area)) redirect("/admin?refus=1");
  return staff;
}
