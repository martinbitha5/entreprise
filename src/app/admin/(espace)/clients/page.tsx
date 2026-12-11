import Link from "next/link";
import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { DIVISIONS } from "@/lib/admin/labels";
import { Badge, Card, Empty, Notice, PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Clients" };

const FILTERS = [
  { value: "", label: "Tous" },
  { value: "tech", label: "TECH" },
  { value: "travel", label: "TRAVEL" },
  { value: "trading", label: "TRADING" },
];

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ pole?: string; q?: string; supprime?: string }>;
}) {
  await requireStaff("sales");
  const { pole = "", q = "", supprime } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("clients")
    .select("id, name, division, contact_name, email, phone")
    .order("name")
    .limit(500);
  if (pole) query = query.eq("division", pole);
  const search = q.trim().replace(/[%,()]/g, " ").slice(0, 80);
  if (search) query = query.or(`name.ilike.%${search}%,contact_name.ilike.%${search}%,email.ilike.%${search}%`);
  const { data: clients } = await query;

  return (
    <>
      <PageHeader
        title="Clients"
        text="Les clients de chaque pôle, avec leurs devis et leurs factures."
        actions={
          <Link href="/admin/clients/nouveau" className="adm-btn adm-btn--primary">
            Nouveau client
          </Link>
        }
      />
      {supprime && <Notice tone="ok">Client supprimé.</Notice>}
      <div className="adm-toolbar">
        <nav className="adm-filters" aria-label="Filtrer par pôle">
          {FILTERS.map((f) => (
            <Link
              key={f.value}
              href={`/admin/clients${f.value ? `?pole=${f.value}` : ""}`}
              aria-current={pole === f.value ? "true" : undefined}
            >
              {f.label}
            </Link>
          ))}
        </nav>
        <form className="adm-search" role="search">
          {pole && <input type="hidden" name="pole" value={pole} />}
          <input type="search" name="q" defaultValue={q} placeholder="Rechercher un client" aria-label="Rechercher un client" />
        </form>
      </div>
      <Card>
        {!clients?.length ? (
          <Empty>{search ? "Aucun client ne correspond à cette recherche." : "Aucun client pour le moment."}</Empty>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Contact</th>
                  <th>Pôle</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <Link href={`/admin/clients/${c.id}`}>{c.name}</Link>
                    </td>
                    <td className="muted">
                      {[c.contact_name, c.email, c.phone].filter(Boolean).join(" · ") || "—"}
                    </td>
                    <td>
                      <Badge tone={DIVISIONS[c.division].tone}>{DIVISIONS[c.division].label}</Badge>
                    </td>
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
