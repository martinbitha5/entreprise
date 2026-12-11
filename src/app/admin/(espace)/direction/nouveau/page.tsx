import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { AdminForm, SubmitButton } from "@/components/admin/form";
import { PageHeader } from "@/components/admin/ui";
import { LeaderFields } from "../LeaderFields";
import { saveLeader } from "../actions";

export const metadata: Metadata = { title: "Nouveau profil" };

export default async function NewLeaderPage() {
  await requireStaff("content");
  return (
    <>
      <PageHeader title="Ajouter une personne" back={{ href: "/admin/direction", label: "Direction" }} />
      <AdminForm action={saveLeader.bind(null, null)} initial={{ position: "10", published: "on" }} upload>
        <LeaderFields />
        <div className="adm-form-foot">
          <SubmitButton>Enregistrer le profil</SubmitButton>
        </div>
      </AdminForm>
    </>
  );
}
