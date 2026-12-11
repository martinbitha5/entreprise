import Link from "next/link";
import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { Badge, Card, Empty, Notice, PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Direction" };

export default async function LeadersPage({ searchParams }: { searchParams: Promise<{ supprime?: string }> }) {
  await requireStaff("content");
  const { supprime } = await searchParams;
  const supabase = await createClient();
  const { data: leaders } = await supabase
    .from("leaders")
    .select("id, slug, name, role, photo, position, published")
    .order("position")
    .order("name");

  return (
    <>
      <PageHeader
        title="Direction"
        text="Les profils de la page Direction, dans l’ordre d’affichage."
        actions={
          <Link href="/admin/direction/nouveau" className="adm-btn adm-btn--primary">
            Ajouter une personne
          </Link>
        }
      />
      {supprime && <Notice tone="ok">Profil supprimé.</Notice>}
      <Card>
        {!leaders?.length ? (
          <Empty>Aucun profil.</Empty>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th aria-label="Photo" />
                  <th>Nom</th>
                  <th>État</th>
                  <th className="num">Ordre</th>
                </tr>
              </thead>
              <tbody>
                {leaders.map((l) => (
                  <tr key={l.id}>
                    <td>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.photo} alt="" className="thumb" />
                    </td>
                    <td>
                      <Link href={`/admin/direction/${l.id}`}>{l.name}</Link>
                      <div className="muted">{l.role}</div>
                    </td>
                    <td>{l.published ? <Badge tone="green">Affiché</Badge> : <Badge>Masqué</Badge>}</td>
                    <td className="num muted">{l.position}</td>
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
