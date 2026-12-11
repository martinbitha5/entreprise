import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { joinParagraphs } from "@/lib/admin/forms";
import { AdminForm, SubmitButton } from "@/components/admin/form";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Notice, PageHeader } from "@/components/admin/ui";
import { ArticleFields } from "../ArticleFields";
import { deleteArticle, saveArticle } from "../actions";

export const metadata: Metadata = { title: "Modifier un article" };

export default async function EditArticlePage({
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
  const { data: a } = await supabase.from("articles").select("*").eq("id", id).maybeSingle();
  if (!a) notFound();

  return (
    <>
      <PageHeader
        title={a.title}
        back={{ href: "/admin/actualites", label: "Actualités" }}
        actions={
          a.published && (
            <a href={`/actualites/${a.slug}`} target="_blank" rel="noopener" className="adm-btn">
              Voir sur le site
            </a>
          )
        }
      />
      {enregistre && (
        <Notice tone="ok">Article enregistré. Le site est mis à jour dans les secondes qui suivent.</Notice>
      )}
      <AdminForm
        action={saveArticle.bind(null, a.id)}
        initial={{
          title: a.title,
          slug: a.slug,
          excerpt: a.excerpt,
          body: joinParagraphs(a.body),
          category: a.category,
          published_on: a.published_on,
          image: a.image,
          image_alt: a.image_alt,
          published: a.published ? "on" : "",
        }}
        upload
      >
        <ArticleFields />
        <div className="adm-form-foot">
          <SubmitButton>Enregistrer les modifications</SubmitButton>
        </div>
      </AdminForm>
      <form action={deleteArticle.bind(null, a.id)}>
        <ConfirmButton message="Supprimer définitivement cet article ?">Supprimer l’article</ConfirmButton>
      </form>
    </>
  );
}
