import type { Metadata } from "next";
import { requireStaff, ROLE_LABELS, type Role } from "@/lib/admin/auth";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { AdminForm, SelectField, SubmitButton, TextField } from "@/components/admin/form";
import { Badge, Card, formatDate, Notice, PageHeader } from "@/components/admin/ui";
import { inviteMember, sendAccessLink, updateMember } from "./actions";

export const metadata: Metadata = { title: "Équipe et accès" };

const ROLE_HELP: Record<Role, string> = {
  admin: "Tout le backoffice, y compris l’équipe et les accès.",
  editor: "Actualités, offres d’emploi et direction.",
  sales: "Messages, clients, devis et factures.",
};

const ROLE_OPTIONS = (Object.keys(ROLE_LABELS) as Role[]).map((value) => ({ value, label: ROLE_LABELS[value] }));

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string; enregistre?: string; erreur?: string; lien?: string }>;
}) {
  const me = await requireStaff("team");
  const { invite, enregistre, erreur, lien } = await searchParams;
  const supabase = await createClient();
  const { data: members } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, active, created_at")
    .order("active", { ascending: false })
    .order("full_name");
  const canInvite = createAdminClient() !== null;

  return (
    <>
      <PageHeader title="Équipe et accès" text="Les personnes qui ont accès au backoffice et ce qu’elles peuvent faire." />
      {invite && <Notice tone="ok">Invitation envoyée à {invite}. La personne choisit son mot de passe depuis le lien reçu.</Notice>}
      {lien && <Notice tone="ok">Un lien pour choisir un nouveau mot de passe a été envoyé à {lien}.</Notice>}
      {enregistre && <Notice tone="ok">Accès mis à jour.</Notice>}
      {erreur === "soi" && <Notice tone="error">Vous ne pouvez pas retirer vos propres droits d’administrateur.</Notice>}
      {erreur === "maj" && <Notice tone="error">La modification n’a pas pu être enregistrée.</Notice>}

      <div className="adm-split">
        <Card title="Membres">
          <ul className="adm-members">
            {members?.map((m) => {
              const self = m.id === me.id;
              return (
                <li key={m.id} className="adm-member" data-inactive={!m.active || undefined}>
                  <form action={updateMember.bind(null, m.id)} className="adm-member__form">
                    <div className="adm-member__who">
                      <input
                        name="full_name"
                        defaultValue={m.full_name}
                        aria-label={`Nom de ${m.email}`}
                        placeholder="Nom"
                        maxLength={120}
                      />
                      <span className="adm-muted">
                        {m.email} · depuis le {formatDate(m.created_at)}
                        {self && " · vous"}
                      </span>
                    </div>
                    <select name="role" defaultValue={m.role} aria-label={`Rôle de ${m.email}`} disabled={self}>
                      {ROLE_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    {self && <input type="hidden" name="role" value={m.role} />}
                    <label className="adm-check adm-member__active">
                      <input type="checkbox" name="active" defaultChecked={m.active} disabled={self} />
                      <span>Actif</span>
                    </label>
                    {self && <input type="hidden" name="active" value="on" />}
                    <button className="adm-btn adm-btn--small">Enregistrer</button>
                  </form>
                  {!m.active && <Badge tone="red">Désactivé</Badge>}
                  {m.active && !self && (
                    <form action={sendAccessLink.bind(null, m.email)}>
                      <button className="adm-link adm-member__reset">Envoyer un lien de connexion</button>
                    </form>
                  )}
                </li>
              );
            })}
          </ul>
        </Card>

        <div style={{ display: "grid", gap: 20 }}>
          <Card title="Inviter une personne">
            {!canInvite && (
              <Notice tone="info">
                Pour envoyer des invitations, ajoutez la clé secrète Supabase (variable SUPABASE_SECRET_KEY) sur le serveur.
                En attendant, invitez depuis le tableau de bord Supabase : Authentication, puis Users, puis Invite user.
              </Notice>
            )}
            <AdminForm action={inviteMember} initial={{ role: "editor" }}>
              <TextField name="full_name" label="Nom" required maxLength={120} />
              <TextField name="email" label="E-mail" type="email" required maxLength={254} />
              <SelectField name="role" label="Rôle" options={ROLE_OPTIONS} />
              <SubmitButton>Envoyer l’invitation</SubmitButton>
            </AdminForm>
          </Card>
          <Card title="Les rôles">
            <dl className="adm-dl">
              {(Object.keys(ROLE_LABELS) as Role[]).map((r) => (
                <div key={r} style={{ display: "contents" }}>
                  <dt>{ROLE_LABELS[r]}</dt>
                  <dd>{ROLE_HELP[r]}</dd>
                </div>
              ))}
            </dl>
            <small className="adm-muted">Un compte désactivé n’a plus accès à rien, même s’il est encore connecté.</small>
          </Card>
        </div>
      </div>
    </>
  );
}
