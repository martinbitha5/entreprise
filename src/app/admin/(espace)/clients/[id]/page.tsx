import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { AdminForm, SubmitButton } from "@/components/admin/form";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Card, Notice, PageHeader } from "@/components/admin/ui";
import { DocumentTable } from "@/components/admin/DocumentTable";
import { ClientFields } from "../ClientFields";
import { deleteClient, saveClient } from "../actions";

export const metadata: Metadata = { title: "Client" };

export default async function ClientPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ enregistre?: string; erreur?: string }>;
}) {
  await requireStaff("sales");
  const { id } = await params;
  const { enregistre, erreur } = await searchParams;
  const supabase = await createClient();
  const { data: c } = await supabase.from("clients").select("*").eq("id", id).maybeSingle();
  if (!c) notFound();

  return (
    <>
      <PageHeader
        title={c.name}
        back={{ href: "/admin/clients", label: "Clients" }}
        actions={
          <>
            <Link href={`/admin/devis/nouveau?client=${c.id}`} className="adm-btn">
              Nouveau devis
            </Link>
            <Link href={`/admin/factures/nouveau?client=${c.id}`} className="adm-btn adm-btn--primary">
              Nouvelle facture
            </Link>
          </>
        }
      />
      {enregistre && <Notice tone="ok">Fiche client enregistrée.</Notice>}
      {erreur && (
        <Notice tone="error">Ce client a des devis ou des factures : supprimez-les d’abord, ou gardez la fiche.</Notice>
      )}
      <div className="adm-split">
        <Card title="Devis">
          <DocumentTable kind="quote" clientId={c.id} compact />
        </Card>
        <Card title="Factures">
          <DocumentTable kind="invoice" clientId={c.id} compact />
        </Card>
      </div>
      <AdminForm
        action={saveClient.bind(null, c.id)}
        initial={{
          name: c.name,
          division: c.division,
          contact_name: c.contact_name,
          email: c.email,
          phone: c.phone,
          address: c.address,
          tax_id: c.tax_id,
          notes: c.notes,
        }}
      >
        <ClientFields />
        <div className="adm-form-foot">
          <SubmitButton>Enregistrer la fiche</SubmitButton>
        </div>
      </AdminForm>
      <form action={deleteClient.bind(null, c.id)}>
        <ConfirmButton message="Supprimer définitivement ce client ?">Supprimer le client</ConfirmButton>
      </form>
    </>
  );
}
