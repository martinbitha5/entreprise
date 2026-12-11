import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { joinParagraphs } from "@/lib/admin/forms";
import { formatSocial } from "@/lib/admin/social";
import { AdminForm, SubmitButton } from "@/components/admin/form";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Notice, PageHeader } from "@/components/admin/ui";
import { LeaderFields } from "../LeaderFields";
import { deleteLeader, saveLeader } from "../actions";

export const metadata: Metadata = { title: "Modifier un profil" };

export default async function EditLeaderPage({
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
  const { data: l } = await supabase.from("leaders").select("*").eq("id", id).maybeSingle();
  if (!l) notFound();

  return (
    <>
      <PageHeader
        title={l.name}
        text={l.role}
        back={{ href: "/admin/direction", label: "Direction" }}
        actions={
          l.published && (
            <a href={`/a-propos/direction/${l.slug}`} target="_blank" rel="noopener" className="adm-btn">
              Voir sur le site
            </a>
          )
        }
      />
      {enregistre && <Notice tone="ok">Profil enregistré. Le site est mis à jour dans les secondes qui suivent.</Notice>}
      <AdminForm
        action={saveLeader.bind(null, l.id)}
        initial={{
          name: l.name,
          role: l.role,
          slug: l.slug,
          bio: joinParagraphs(l.bio),
          social: formatSocial(l.social),
          photo: l.photo,
          photo_alt: l.photo_alt,
          position: String(l.position),
          published: l.published ? "on" : "",
        }}
        upload
      >
        <LeaderFields />
        <div className="adm-form-foot">
          <SubmitButton>Enregistrer les modifications</SubmitButton>
        </div>
      </AdminForm>
      <form action={deleteLeader.bind(null, l.id)}>
        <ConfirmButton message="Supprimer définitivement ce profil ?">Supprimer le profil</ConfirmButton>
      </form>
    </>
  );
}
