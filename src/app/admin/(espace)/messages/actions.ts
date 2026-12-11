"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";

const STATUSES = ["new", "in_progress", "done", "archived"];

export async function updateMessage(id: string, formData: FormData) {
  await requireStaff("messages");
  const status = String(formData.get("status") ?? "");
  const assigned = String(formData.get("assigned_to") ?? "");
  const notes = String(formData.get("notes") ?? "").slice(0, 5000);

  const supabase = await createClient();
  await supabase
    .from("messages")
    .update({
      status: STATUSES.includes(status) ? status : "new",
      assigned_to: assigned || null,
      notes,
    })
    .eq("id", id);

  revalidatePath("/admin/messages");
  redirect(`/admin/messages/${id}?enregistre=1`);
}

export async function deleteMessage(id: string) {
  await requireStaff("team");
  const supabase = await createClient();
  await supabase.from("messages").delete().eq("id", id);
  revalidatePath("/admin/messages");
  redirect("/admin/messages");
}
