import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { DOCS, totals, type DocKind } from "@/lib/admin/documents";
import { DIVISIONS } from "@/lib/admin/labels";
import { Badge, Empty, formatDate, formatMoney } from "@/components/admin/ui";

/** Liste de devis ou de factures, avec leur montant TTC. */
export async function DocumentTable({
  kind,
  status,
  clientId,
  compact = false,
}: {
  kind: DocKind;
  status?: string;
  clientId?: string;
  compact?: boolean;
}) {
  const doc = DOCS[kind];
  const supabase = await createClient();
  let query = supabase
    .from(doc.table)
    .select(`id, number, title, status, currency, issue_date, ${doc.dateField}, tax_rate, division, client:clients(name), lines:${doc.linesTable}(quantity, unit_price, description)`)
    .order("issue_date", { ascending: false })
    .order("number", { ascending: false })
    .limit(300);
  if (status) query = query.eq("status", status);
  if (clientId) query = query.eq("client_id", clientId);
  const { data } = await query;
  const rows = (data ?? []) as unknown as Array<{
    id: string;
    number: string;
    title: string;
    status: string;
    currency: string;
    issue_date: string;
    tax_rate: number;
    division: string;
    client: { name: string } | null;
    lines: { quantity: number; unit_price: number; description: string }[];
    [key: string]: unknown;
  }>;

  if (rows.length === 0) return <Empty>Aucun {doc.one} {status ? "dans cette liste" : "pour le moment"}.</Empty>;

  return (
    <div className="adm-table-wrap">
      <table className="adm-table">
        <thead>
          <tr>
            <th>Numéro</th>
            {!compact && <th>Client</th>}
            {!compact && <th>Pôle</th>}
            <th>Statut</th>
            <th className="num">Montant TTC</th>
            {!compact && <th className="num">Date</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const s = doc.statuses[r.status];
            return (
              <tr key={r.id}>
                <td>
                  <Link href={`${doc.path}/${r.id}`}>{r.number}</Link>
                  {r.title && <div className="muted">{r.title}</div>}
                </td>
                {!compact && <td>{r.client?.name ?? "—"}</td>}
                {!compact && (
                  <td>
                    <Badge tone={DIVISIONS[r.division]?.tone}>{DIVISIONS[r.division]?.label}</Badge>
                  </td>
                )}
                <td>
                  <Badge tone={s?.tone}>{s?.label ?? r.status}</Badge>
                </td>
                <td className="num">{formatMoney(totals(r.lines, r.tax_rate).total, r.currency)}</td>
                {!compact && <td className="num muted">{formatDate(r.issue_date)}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
