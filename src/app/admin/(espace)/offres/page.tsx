import Link from "next/link";
import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { DIVISIONS } from "@/lib/admin/labels";
import { Badge, Card, Empty, formatDate, Notice, PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Offres d’emploi" };

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ supprime?: string }> }) {
  await requireStaff("content");
  const { supprime } = await searchParams;
  const supabase = await createClient();
  const { data: jobs } = await supabase
    .from("jobs")
    .select("id, slug, title, division, location, contract, published, updated_at")
    .order("created_at", { ascending: false });

  return (
    <>
      <PageHeader
        title="Offres d’emploi"
        text="Les postes affichés sur la page Carrières."
        actions={
          <Link href="/admin/offres/nouveau" className="adm-btn adm-btn--primary">
            Nouvelle offre
          </Link>
        }
      />
      {supprime && <Notice tone="ok">Offre supprimée.</Notice>}
      <Card>
        {!jobs?.length ? (
          <Empty>Aucune offre. La page Carrières invite alors aux candidatures spontanées.</Empty>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Pôle</th>
                  <th>État</th>
                  <th className="num">Modifiée</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id}>
                    <td>
                      <Link href={`/admin/offres/${j.id}`}>{j.title}</Link>
                      <div className="muted">{[j.location, j.contract].filter(Boolean).join(" · ") || "—"}</div>
                    </td>
                    <td>
                      <Badge tone={DIVISIONS[j.division]?.tone}>{DIVISIONS[j.division]?.label}</Badge>
                    </td>
                    <td>{j.published ? <Badge tone="green">En ligne</Badge> : <Badge>Brouillon</Badge>}</td>
                    <td className="num muted">{formatDate(j.updated_at)}</td>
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
