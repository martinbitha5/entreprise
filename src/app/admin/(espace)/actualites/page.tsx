import Link from "next/link";
import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { ARTICLE_CATEGORIES } from "@/lib/admin/labels";
import { Badge, Card, Empty, formatDate, Notice, PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Actualités" };

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ supprime?: string }> }) {
  await requireStaff("content");
  const { supprime } = await searchParams;
  const supabase = await createClient();
  const { data: articles } = await supabase
    .from("articles")
    .select("id, slug, title, category, published_on, published, image")
    .order("published_on", { ascending: false })
    .order("created_at", { ascending: false });

  return (
    <>
      <PageHeader
        title="Actualités"
        text="Les articles de la page Actualités du site."
        actions={
          <Link href="/admin/actualites/nouveau" className="adm-btn adm-btn--primary">
            Nouvel article
          </Link>
        }
      />
      {supprime && <Notice tone="ok">Article supprimé.</Notice>}
      <Card>
        {!articles?.length ? (
          <Empty>Aucun article pour le moment.</Empty>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th aria-label="Image" />
                  <th>Titre</th>
                  <th>Catégorie</th>
                  <th>État</th>
                  <th className="num">Date</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((a) => (
                  <tr key={a.id}>
                    <td>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.image} alt="" className="thumb" />
                    </td>
                    <td>
                      <Link href={`/admin/actualites/${a.id}`}>{a.title}</Link>
                      <div className="muted">/actualites/{a.slug}</div>
                    </td>
                    <td>{ARTICLE_CATEGORIES[a.category]}</td>
                    <td>{a.published ? <Badge tone="green">Publié</Badge> : <Badge>Brouillon</Badge>}</td>
                    <td className="num muted">{formatDate(a.published_on)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
