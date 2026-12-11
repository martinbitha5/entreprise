import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { HEADQUARTERS_LINES } from "@/lib/site";
import { DOCS, lineTotal, totals, type DocKind, type Line } from "@/lib/admin/documents";
import { DIVISIONS } from "@/lib/admin/labels";
import { convertQuote, deleteDocument, saveDocument, setDocumentStatus } from "@/lib/admin/document-actions";
import { Logo } from "@/components/Logo";
import { Badge, Card, formatDate, formatMoney, Notice, PageHeader } from "@/components/admin/ui";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { DocumentEditor, type EditorInitial } from "@/components/admin/DocumentEditor";
import { DocumentTable } from "@/components/admin/DocumentTable";
import { PrintButton } from "@/components/admin/PrintButton";

/* Pages communes aux devis (/admin/devis) et aux factures (/admin/factures). */

export async function DocumentListPage({
  kind,
  searchParams,
}: {
  kind: DocKind;
  searchParams: Promise<{ statut?: string; supprime?: string }>;
}) {
  await requireStaff("sales");
  const doc = DOCS[kind];
  const { statut = "", supprime } = await searchParams;
  const filters = [{ value: "", label: "Tous" }, ...Object.entries(doc.statuses).map(([value, s]) => ({ value, label: s.label }))];

  return (
    <>
      <PageHeader
        title={kind === "quote" ? "Devis" : "Factures"}
        text={kind === "quote" ? "Les propositions envoyées aux clients." : "Les factures émises par les pôles."}
        actions={
          <Link href={`${doc.path}/nouveau`} className="adm-btn adm-btn--primary">
            {kind === "quote" ? "Nouveau devis" : "Nouvelle facture"}
          </Link>
        }
      />
      {supprime && <Notice tone="ok">Brouillon supprimé.</Notice>}
      <nav className="adm-filters" aria-label="Filtrer par statut">
        {filters.map((f) => (
          <Link key={f.value} href={`${doc.path}${f.value ? `?statut=${f.value}` : ""}`} aria-current={statut === f.value ? "true" : undefined}>
            {f.label}
          </Link>
        ))}
      </nav>
      <Card>
        <DocumentTable kind={kind} status={statut in doc.statuses ? statut : undefined} />
      </Card>
    </>
  );
}

async function clientOptions() {
  const supabase = await createClient();
  const { data } = await supabase.from("clients").select("id, name").order("name");
  return data ?? [];
}

export async function DocumentNewPage({ kind, searchParams }: { kind: DocKind; searchParams: Promise<{ client?: string }> }) {
  await requireStaff("sales");
  const doc = DOCS[kind];
  const { client = "" } = await searchParams;
  const clients = await clientOptions();
  const today = new Date();
  const later = new Date(today.getTime() + 30 * 86400000);
  const iso = (d: Date) => d.toISOString().slice(0, 10);

  const initial: EditorInitial = {
    client_id: clients.some((c) => c.id === client) ? client : "",
    title: "",
    currency: "USD",
    issue_date: iso(today),
    second_date: iso(later),
    tax_rate: "16",
    notes: "",
    lines: [],
  };

  return (
    <>
      <PageHeader
        title={kind === "quote" ? "Nouveau devis" : "Nouvelle facture"}
        text="Le numéro est attribué à l’enregistrement."
        back={{ href: doc.path, label: kind === "quote" ? "Devis" : "Factures" }}
      />
      {clients.length === 0 ? (
        <Notice tone="info">
          Créez d’abord un client : <Link href="/admin/clients/nouveau">nouveau client</Link>.
        </Notice>
      ) : (
        <DocumentEditor kind={kind} action={saveDocument.bind(null, kind, null)} clients={clients} initial={initial} />
      )}
    </>
  );
}

type FullDoc = {
  id: string;
  number: string;
  title: string;
  status: string;
  currency: string;
  issue_date: string;
  tax_rate: number;
  notes: string;
  division: string;
  client_id: string;
  quote_id?: string | null;
  paid_on?: string | null;
  valid_until?: string | null;
  due_date?: string | null;
  client: { name: string; contact_name: string; email: string; phone: string; address: string; tax_id: string } | null;
  lines: (Line & { position: number })[];
};

async function loadDocument(kind: DocKind, id: string) {
  const doc = DOCS[kind];
  const supabase = await createClient();
  const { data } = await supabase
    .from(doc.table)
    .select(`*, client:clients(name, contact_name, email, phone, address, tax_id), lines:${doc.linesTable}(position, description, quantity, unit_price)`)
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();
  const d = data as unknown as FullDoc;
  d.lines = [...d.lines].sort((a, b) => a.position - b.position);
  return d;
}

export async function DocumentEditPage({ kind, params }: { kind: DocKind; params: Promise<{ id: string }> }) {
  await requireStaff("sales");
  const doc = DOCS[kind];
  const { id } = await params;
  const [d, clients] = await Promise.all([loadDocument(kind, id), clientOptions()]);

  return (
    <>
      <PageHeader title={`Modifier ${d.number}`} back={{ href: `${doc.path}/${d.id}`, label: d.number }} />
      {d.status !== "draft" && (
        <Notice tone="info">Ce document a déjà été envoyé. Modifiez-le seulement pour corriger une erreur.</Notice>
      )}
      <DocumentEditor
        kind={kind}
        action={saveDocument.bind(null, kind, d.id)}
        clients={clients}
        initial={{
          client_id: d.client_id,
          title: d.title,
          currency: d.currency,
          issue_date: d.issue_date,
          second_date: (kind === "quote" ? d.valid_until : d.due_date) ?? "",
          tax_rate: String(d.tax_rate),
          notes: d.notes,
          lines: d.lines,
        }}
      />
    </>
  );
}

export async function DocumentShowPage({
  kind,
  params,
  searchParams,
}: {
  kind: DocKind;
  params: Promise<{ id: string }>;
  searchParams: Promise<{ enregistre?: string; statut?: string; depuis?: string; erreur?: string }>;
}) {
  await requireStaff("sales");
  const doc = DOCS[kind];
  const { id } = await params;
  const { enregistre, statut, depuis, erreur } = await searchParams;
  const d = await loadDocument(kind, id);
  const t = totals(d.lines, d.tax_rate);
  const status = doc.statuses[d.status];
  const secondDate = kind === "quote" ? d.valid_until : d.due_date;
  const division = DIVISIONS[d.division]?.label ?? "GOBLAIRE GROUP";
  const docName = kind === "quote" ? "Devis" : "Facture";

  const supabase = await createClient();
  const { data: linked } =
    kind === "quote"
      ? await supabase.from("invoices").select("id, number").eq("quote_id", d.id)
      : d.quote_id
        ? await supabase.from("quotes").select("id, number").eq("id", d.quote_id)
        : { data: [] as { id: string; number: string }[] };

  const mailSubject = `${docName} ${d.number} — ${division}`;
  const mailto = d.client?.email ? `mailto:${d.client.email}?subject=${encodeURIComponent(mailSubject)}` : null;

  return (
    <>
      <div className="adm-noprint">
        <PageHeader
          title={`${docName} ${d.number}`}
          text={d.client?.name}
          back={{ href: doc.path, label: kind === "quote" ? "Devis" : "Factures" }}
          actions={
            <>
              <PrintButton />
              <Link href={`${doc.path}/${d.id}/modifier`} className="adm-btn">
                Modifier
              </Link>
              {kind === "quote" && d.status !== "refused" && (linked?.length ?? 0) === 0 && (
                <form action={convertQuote.bind(null, d.id)}>
                  <button className="adm-btn adm-btn--primary">Transformer en facture</button>
                </form>
              )}
            </>
          }
        />
      </div>
      <div className="adm-noprint" style={{ display: "grid", gap: 12 }}>
        {enregistre && <Notice tone="ok">{docName} enregistré{kind === "invoice" ? "e" : ""}.</Notice>}
        {statut && <Notice tone="ok">Statut mis à jour.</Notice>}
        {depuis && <Notice tone="ok">Facture créée à partir du devis. Le devis est marqué comme accepté.</Notice>}
        {erreur && <Notice tone="error">L’opération n’a pas pu aboutir. Réessayez.</Notice>}
      </div>

      <div className="adm-doc-layout">
        <article className="adm-doc">
          <header className="adm-doc__head">
            <div>
              <Logo />
              <p className="adm-doc__issuer">
                <strong>GOBLAIRE GROUP SAS</strong>
                <span>{division}</span>
                {HEADQUARTERS_LINES.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
            </div>
            <div className="adm-doc__title">
              <h2>{docName}</h2>
              <p>{d.number}</p>
              <dl>
                <dt>Date</dt>
                <dd>{formatDate(d.issue_date)}</dd>
                {secondDate && (
                  <>
                    <dt>{doc.dateLabel}</dt>
                    <dd>{formatDate(secondDate)}</dd>
                  </>
                )}
              </dl>
            </div>
          </header>

          <section className="adm-doc__client">
            <p className="adm-doc__label">{kind === "quote" ? "Destinataire" : "Facturé à"}</p>
            <strong>{d.client?.name}</strong>
            {d.client?.contact_name && <span>À l’attention de {d.client.contact_name}</span>}
            {d.client?.address && <span className="pre">{d.client.address}</span>}
            {d.client?.tax_id && <span>{d.client.tax_id}</span>}
            {d.client?.email && <span>{d.client.email}</span>}
            {d.client?.phone && <span>{d.client.phone}</span>}
          </section>

          {d.title && (
            <p className="adm-doc__subject">
              <span className="adm-doc__label">Objet</span> {d.title}
            </p>
          )}

          <table className="adm-doc__lines">
            <thead>
              <tr>
                <th>Désignation</th>
                <th className="num">Qté</th>
                <th className="num">Prix unitaire HT</th>
                <th className="num">Total HT</th>
              </tr>
            </thead>
            <tbody>
              {d.lines.map((l) => (
                <tr key={l.position}>
                  <td className="pre">{l.description}</td>
                  <td className="num">{new Intl.NumberFormat("fr-FR").format(Number(l.quantity))}</td>
                  <td className="num">{formatMoney(Number(l.unit_price), d.currency)}</td>
                  <td className="num">{formatMoney(lineTotal(l), d.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className="adm-totals adm-doc__totals">
            <dt>Total HT</dt>
            <dd>{formatMoney(t.subtotal, d.currency)}</dd>
            <dt>TVA {Number(d.tax_rate)} %</dt>
            <dd>{formatMoney(t.tax, d.currency)}</dd>
            <dt className="grand">Total TTC</dt>
            <dd className="grand">{formatMoney(t.total, d.currency)}</dd>
          </dl>

          {kind === "invoice" && d.status === "paid" && d.paid_on && (
            <p className="adm-doc__paid">Payée le {formatDate(d.paid_on)}.</p>
          )}
          {d.notes && <p className="adm-doc__notes pre">{d.notes}</p>}
        </article>

        <aside className="adm-noprint" style={{ display: "grid", gap: 20, alignContent: "start" }}>
          <Card title="Statut">
            <p>
              <Badge tone={status?.tone}>{status?.label}</Badge>
            </p>
            <form action={setDocumentStatus.bind(null, kind, d.id)} className="adm-form">
              <label className="adm-field">
                <span>Changer le statut</span>
                <select name="status" defaultValue={d.status}>
                  {Object.entries(doc.statuses).map(([value, s]) => (
                    <option key={value} value={value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              {kind === "invoice" && (
                <label className="adm-field">
                  <span>Date de paiement</span>
                  <input type="date" name="paid_on" defaultValue={d.paid_on ?? ""} />
                  <small>Utilisée si le statut est « Payée ». Vide : aujourd’hui.</small>
                </label>
              )}
              <button className="adm-btn">Mettre à jour</button>
            </form>
          </Card>
          <Card title="Suivi">
            <dl className="adm-dl">
              <dt>Client</dt>
              <dd>
                <Link className="adm-link" href={`/admin/clients/${d.client_id}`}>
                  {d.client?.name}
                </Link>
              </dd>
              <dt>Pôle</dt>
              <dd>{division}</dd>
              {(linked?.length ?? 0) > 0 && (
                <>
                  <dt>{kind === "quote" ? "Facture" : "Devis"}</dt>
                  <dd>
                    {linked!.map((x) => (
                      <Link key={x.id} className="adm-link" href={`${kind === "quote" ? "/admin/factures" : "/admin/devis"}/${x.id}`}>
                        {x.number}
                      </Link>
                    ))}
                  </dd>
                </>
              )}
            </dl>
            {mailto && (
              <a href={mailto} className="adm-btn">
                Écrire au client
              </a>
            )}
            <small className="adm-muted">Pour l’envoyer, enregistrez le document en PDF depuis « Imprimer ou PDF », puis joignez-le à votre e-mail.</small>
          </Card>
          {d.status === "draft" && (
            <form action={deleteDocument.bind(null, kind, d.id)}>
              <ConfirmButton message="Supprimer ce brouillon ?">Supprimer le brouillon</ConfirmButton>
            </form>
          )}
        </aside>
      </div>
    </>
  );
}
