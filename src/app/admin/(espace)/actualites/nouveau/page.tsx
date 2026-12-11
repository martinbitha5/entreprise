import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { AdminForm, SubmitButton } from "@/components/admin/form";
import { PageHeader } from "@/components/admin/ui";
import { ArticleFields } from "../ArticleFields";
import { saveArticle } from "../actions";

export const metadata: Metadata = { title: "Nouvel article" };

export default async function NewArticlePage() {
  await requireStaff("content");
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHeader title="Nouvel article" back={{ href: "/admin/actualites", label: "Actualités" }} />
      <AdminForm
        action={saveArticle.bind(null, null)}
        initial={{ published_on: today, category: "groupe", image: "/images/office-bright.jpg" }}
        upload
      >
        <ArticleFields />
        <div className="adm-form-foot">
          <SubmitButton>Enregistrer l’article</SubmitButton>
        </div>
      </AdminForm>
    </>
  );
}
