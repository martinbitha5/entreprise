import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canAccess, requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { DIVISIONS, MESSAGE_STATUS, MESSAGE_TOPICS } from "@/lib/admin/labels";
import { Badge, Card, formatDateTime, Notice, PageHeader } from "@/components/admin/ui";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { deleteMessage, updateMessage } from "../actions";

export const metadata: Metadata = { title: "Message" };

export default async function MessagePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ enregistre?: string }>;
}) {
  const staff = await requireStaff("messages");
  const { id } = await params;
  const { enregistre } = await searchParams;
  const supabase = await createClient();

  const [{ data: m }, { data: team }] = await Promise.all([
    supabase.from("messages").select("*").eq("id", id).maybeSingle(),
    supabase.from("profiles").select("id, full_name, email").eq("active", true).order("full_name"),
  ]);
  if (!m) notFound();

  const subject = `Re : ${MESSAGE_TOPICS[m.topic] ?? "votre message"} — GOBLAIRE GROUP`;
  const mailto = `mailto:${m.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      <PageHeader
        title={`${m.first_name} ${m.last_name}`}
        text={`${MESSAGE_TOPICS[m.topic] ?? m.topic} · reçu le ${formatDateTime(m.created_at)}`}
        back={{ href: "/admin/messages", label: "Messages" }}
        actions={
          <a href={mailto} className="adm-btn adm-btn--primary">
            Répondre par e-mail
          </a>
        }
      />
      {enregistre && <Notice tone="ok">Modifications enregistrées.</Notice>}
      <div className="adm-split">
        <Card title="Message">
          <p className="adm-message">{m.message}</p>
        </Card>
        <div style={{ display: "grid", gap: 20 }}>
          <Card title="Coordonnées">
            <dl className="adm-dl">
              <dt>E-mail</dt>
              <dd>
                <a className="adm-link" href={`mailto:${m.email}`}>
                  {m.email}
                </a>
              </dd>
              <dt>Téléphone</dt>
              <dd>{m.phone ? <a href={`tel:${m.phone}`}>{m.phone}</a> : "—"}</dd>
              <dt>Organisation</dt>
              <dd>{m.company || "—"}</dd>
              <dt>Pôle</dt>
              <dd>
                <Badge tone={DIVISIONS[m.division]?.tone}>{DIVISIONS[m.division]?.label ?? "—"}</Badge>
              </dd>
              {m.product && (
                <>
                  <dt>Produit</dt>
                  <dd>{m.product}</dd>
                </>
              )}
            </dl>
          </Card>
          <Card title="Suivi">
            <form action={updateMessage.bind(null, m.id)} className="adm-form">
              <label className="adm-field">
                <span>Statut</span>
                <select name="status" defaultValue={m.status}>
                  {Object.entries(MESSAGE_STATUS).map(([value, s]) => (
                    <option key={value} value={value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="adm-field">
                <span>Suivi par</span>
                <select name="assigned_to" defaultValue={m.assigned_to ?? ""}>
                  <option value="">Personne</option>
                  {team?.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.full_name || p.email}
                    </option>
                  ))}
                </select>
              </label>
              <label className="adm-field">
                <span>Notes internes</span>
                <textarea name="notes" defaultValue={m.notes} placeholder="Visibles uniquement par l’équipe" />
              </label>
              <button className="adm-btn adm-btn--primary">Enregistrer</button>
            </form>
          </Card>
          {canAccess(staff.role, "team") && (
            <form action={deleteMessage.bind(null, m.id)}>
              <ConfirmButton message="Supprimer définitivement ce message ?">Supprimer le message</ConfirmButton>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
