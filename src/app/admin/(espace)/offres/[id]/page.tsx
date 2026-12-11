import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { joinParagraphs } from "@/lib/admin/forms";
import { AdminForm, SubmitButton } from "@/components/admin/form";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Notice, PageHeader } from "@/components/admin/ui";
import { JobFields } from "../JobFields";
import { deleteJob, saveJob } from "../actions";

export const metadata: Metadata = { title: "Modifier une offre" };

export default async function EditJobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ enregistre?: string }>;
}) {
  await requireStaff("content");
  const { id } = await params;
  const { enregistre } = await searchParams;
  const supabase = await createClient();
  const { data: j } = await supabase.from("jobs").select("*").eq("id", id).maybeSingle();
  if (!j) notFound();

  return (
    <>
      <PageHeader
        title={j.title}
        back={{ href: "/admin/offres", label: "Offres d’emploi" }}
        actions={
          j.published && (
            <a href={`/carrieres/${j.slug}`} target="_blank" rel="noopener" className="adm-btn">
              Voir sur le site
            </a>
          )
        }
      />
      {enregistre && <Notice tone="ok">Offre enregistrée. Le site est mis à jour dans les secondes qui suivent.</Notice>}
      <AdminForm
        action={saveJob.bind(null, j.id)}
        initial={{
          title: j.title,
          slug: j.slug,
          division: j.division,
          team: j.team,
          location: j.location,
          contract: j.contract,
          summary: j.summary,
          description: joinParagraphs(j.description),
          published: j.published ? "on" : "",
        }}
      >
        <JobFields />
        <div className="adm-form-foot">
          <SubmitButton>Enregistrer les modifications</SubmitButton>
        </div>
      </AdminForm>
      <form action={deleteJob.bind(null, j.id)}>
        <ConfirmButton message="Supprimer définitivement cette offre ?">Supprimer l’offre</ConfirmButton>
      </form>
    </>
  );
}
