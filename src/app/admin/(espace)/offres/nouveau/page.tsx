import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { AdminForm, SubmitButton } from "@/components/admin/form";
import { PageHeader } from "@/components/admin/ui";
import { JobFields } from "../JobFields";
import { saveJob } from "../actions";

export const metadata: Metadata = { title: "Nouvelle offre" };

export default async function NewJobPage() {
  await requireStaff("content");
  return (
    <>
      <PageHeader title="Nouvelle offre d’emploi" back={{ href: "/admin/offres", label: "Offres d’emploi" }} />
      <AdminForm action={saveJob.bind(null, null)} initial={{ division: "group", location: "Kinshasa" }}>
        <JobFields />
        <div className="adm-form-foot">
          <SubmitButton>Enregistrer l’offre</SubmitButton>
        </div>
      </AdminForm>
    </>
  );
}
