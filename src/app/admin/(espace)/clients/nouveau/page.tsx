import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { AdminForm, SubmitButton } from "@/components/admin/form";
import { PageHeader } from "@/components/admin/ui";
import { ClientFields } from "../ClientFields";
import { saveClient } from "../actions";

export const metadata: Metadata = { title: "Nouveau client" };

export default async function NewClientPage() {
  await requireStaff("sales");
  return (
    <>
      <PageHeader title="Nouveau client" back={{ href: "/admin/clients", label: "Clients" }} />
      <AdminForm action={saveClient.bind(null, null)} initial={{ division: "tech" }}>
        <ClientFields />
        <div className="adm-form-foot">
          <SubmitButton>Enregistrer le client</SubmitButton>
        </div>
      </AdminForm>
    </>
  );
}
