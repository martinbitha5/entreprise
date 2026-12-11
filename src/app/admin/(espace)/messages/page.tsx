import Link from "next/link";
import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { DIVISIONS, MESSAGE_STATUS, MESSAGE_TOPICS } from "@/lib/admin/labels";
import { Badge, Card, Empty, formatDateTime, PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Messages" };

const FILTERS = [
  { value: "open", label: "À traiter" },
  { value: "new", label: "Nouveaux" },
  { value: "in_progress", label: "En cours" },
  { value: "done", label: "Traités" },
  { value: "archived", label: "Archivés" },
  { value: "all", label: "Tous" },
];

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ statut?: string }> }) {
  await requireStaff("messages");
  const { statut = "open" } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("messages")
    .select("id, created_at, topic, division, first_name, last_name, company, email, status, assigned:profiles(full_name, email)")
    .order("created_at", { ascending: false })
    .limit(200);
  if (statut === "open") query = query.in("status", ["new", "in_progress"]);
  else if (statut !== "all") query = query.eq("status", statut);
  const { data: messages } = await query;

  return (
    <>
      <PageHeader title="Messages" text="Les demandes reçues par le formulaire de contact du site." />
      <nav className="adm-filters" aria-label="Filtrer par statut">
        {FILTERS.map((f) => (
          <Link key={f.value} href={`/admin/messages?statut=${f.value}`} aria-current={statut === f.value ? "true" : undefined}>
            {f.label}
          </Link>
        ))}
      </nav>
      <Card>
        {!messages?.length ? (
          <Empty>Aucun message dans cette liste.</Empty>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Expéditeur</th>
                  <th>Objet</th>
                  <th>Pôle</th>
                  <th>Suivi par</th>
                  <th>Statut</th>
                  <th className="num">Reçu</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => {
                  const assigned = Array.isArray(m.assigned) ? m.assigned[0] : m.assigned;
                  return (
                    <tr key={m.id}>
                      <td>
                        <Link href={`/admin/messages/${m.id}`}>
                          {m.first_name} {m.last_name}
                        </Link>
                        <div className="muted">{m.company || m.email}</div>
                      </td>
                      <td>{MESSAGE_TOPICS[m.topic] ?? m.topic}</td>
                      <td>
                        <Badge tone={DIVISIONS[m.division]?.tone}>{DIVISIONS[m.division]?.label ?? "—"}</Badge>
                      </td>
                      <td className="muted">{assigned ? assigned.full_name || assigned.email : "—"}</td>
                      <td>
                        <Badge tone={MESSAGE_STATUS[m.status].tone}>{MESSAGE_STATUS[m.status].label}</Badge>
                      </td>
                      <td className="num muted">{formatDateTime(m.created_at)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
