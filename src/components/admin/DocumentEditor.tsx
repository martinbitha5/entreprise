"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { CURRENCIES, DOCS, lineTotal, totals, type DocKind, type Line } from "@/lib/admin/documents";
import type { FormAction } from "@/components/admin/form";
import { formatMoney } from "@/components/admin/ui";

export type EditorInitial = {
  client_id: string;
  title: string;
  currency: string;
  issue_date: string;
  second_date: string;
  tax_rate: string;
  notes: string;
  lines: Line[];
};

type Row = { key: number; description: string; quantity: string; unit_price: string };

let nextKey = 1;
const toRow = (l: Line): Row => ({
  key: nextKey++,
  description: l.description,
  quantity: String(l.quantity),
  unit_price: String(l.unit_price),
});
const emptyRow = (): Row => ({ key: nextKey++, description: "", quantity: "1", unit_price: "0" });
const num = (s: string) => Number(String(s).replace(",", ".")) || 0;

/** Saisie d'un devis ou d'une facture : client, conditions, lignes et totaux calculés en direct. */
export function DocumentEditor({
  kind,
  action,
  clients,
  initial,
}: {
  kind: DocKind;
  action: FormAction;
  clients: { id: string; name: string }[];
  initial: EditorInitial;
}) {
  const doc = DOCS[kind];
  const [state, formAction] = useActionState(action, {});
  const [rows, setRows] = useState<Row[]>(() => (initial.lines.length ? initial.lines.map(toRow) : [emptyRow()]));
  const [currency, setCurrency] = useState(initial.currency);
  const [taxRate, setTaxRate] = useState(initial.tax_rate);
  // Après une erreur, on garde ce qui avait été saisi.
  const { lines: _lines, ...fields } = initial;
  const v: Record<string, string> = { ...fields, ...state.values };

  const lines: Line[] = rows.map((r) => ({ description: r.description, quantity: num(r.quantity), unit_price: num(r.unit_price) }));
  const t = totals(lines, num(taxRate));

  const update = (key: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const move = (index: number, delta: number) =>
    setRows((rs) => {
      const next = [...rs];
      const [item] = next.splice(index, 1);
      next.splice(index + delta, 0, item);
      return next;
    });

  return (
    <form action={formAction} className="adm-form adm-form--wide">
      {state.error && (
        <p className="adm-alert adm-alert--error" role="alert">
          {state.error}
        </p>
      )}
      <input type="hidden" name="lines" value={JSON.stringify(lines)} />
      <input type="hidden" name="currency" value={currency} />
      <input type="hidden" name="tax_rate" value={taxRate} />

      <section className="adm-card">
        <div className="adm-grid-2">
          <label className="adm-field">
            <span>Client</span>
            <select name="client_id" defaultValue={v.client_id} required key={v.client_id}>
              <option value="">Choisir un client…</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <small>Le pôle du {doc.one} est celui du client.</small>
          </label>
          <label className="adm-field">
            <span>Objet</span>
            <input name="title" defaultValue={v.title} maxLength={200} key={v.title} placeholder="Développement d’une application mobile" />
          </label>
        </div>
        <div className="adm-grid-3" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
          <label className="adm-field">
            <span>Date d’émission</span>
            <input type="date" name="issue_date" defaultValue={v.issue_date} required key={v.issue_date} />
          </label>
          <label className="adm-field">
            <span>{doc.dateLabel}</span>
            <input type="date" name="second_date" defaultValue={v.second_date} key={v.second_date} />
          </label>
          <label className="adm-field">
            <span>Devise</span>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="adm-field">
            <span>TVA (%)</span>
            <input inputMode="decimal" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
          </label>
        </div>
      </section>

      <section className="adm-card">
        <div className="adm-card__head">
          <h2>Lignes</h2>
        </div>
        <div className="adm-table-wrap">
          <table className="adm-table adm-lines">
            <thead>
              <tr>
                <th>Désignation</th>
                <th className="num">Quantité</th>
                <th className="num">Prix unitaire HT</th>
                <th className="num">Total HT</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.key}>
                  <td>
                    <textarea
                      rows={2}
                      value={r.description}
                      onChange={(e) => update(r.key, { description: e.target.value })}
                      aria-label={`Désignation, ligne ${i + 1}`}
                      maxLength={1000}
                    />
                  </td>
                  <td className="num">
                    <input
                      inputMode="decimal"
                      value={r.quantity}
                      onChange={(e) => update(r.key, { quantity: e.target.value })}
                      aria-label={`Quantité, ligne ${i + 1}`}
                    />
                  </td>
                  <td className="num">
                    <input
                      inputMode="decimal"
                      value={r.unit_price}
                      onChange={(e) => update(r.key, { unit_price: e.target.value })}
                      aria-label={`Prix unitaire, ligne ${i + 1}`}
                    />
                  </td>
                  <td className="num">{formatMoney(lineTotal(lines[i]), currency)}</td>
                  <td className="adm-lines__tools">
                    <button type="button" className="adm-icon-btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Monter la ligne ${i + 1}`}>
                      ↑
                    </button>
                    <button
                      type="button"
                      className="adm-icon-btn"
                      onClick={() => move(i, 1)}
                      disabled={i === rows.length - 1}
                      aria-label={`Descendre la ligne ${i + 1}`}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="adm-icon-btn"
                      onClick={() => setRows((rs) => (rs.length > 1 ? rs.filter((x) => x.key !== r.key) : [emptyRow()]))}
                      aria-label={`Supprimer la ligne ${i + 1}`}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="adm-actions">
          <button type="button" className="adm-btn adm-btn--small" onClick={() => setRows((rs) => [...rs, emptyRow()])}>
            Ajouter une ligne
          </button>
        </div>
        <dl className="adm-totals">
          <dt>Total HT</dt>
          <dd>{formatMoney(t.subtotal, currency)}</dd>
          <dt>TVA {num(taxRate)} %</dt>
          <dd>{formatMoney(t.tax, currency)}</dd>
          <dt className="grand">Total TTC</dt>
          <dd className="grand">{formatMoney(t.total, currency)}</dd>
        </dl>
      </section>

      <section className="adm-card">
        <label className="adm-field">
          <span>Conditions et remarques</span>
          <textarea name="notes" defaultValue={v.notes} rows={4} maxLength={5000} key={v.notes} placeholder="Modalités de paiement, délais, coordonnées bancaires…" />
          <small>Imprimé en bas du document.</small>
        </label>
      </section>

      <div className="adm-form-foot">
        <Submit label={`Enregistrer ${kind === "quote" ? "le devis" : "la facture"}`} />
      </div>
    </form>
  );
}

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="adm-btn adm-btn--primary" disabled={pending}>
      {pending ? "Enregistrement…" : label}
    </button>
  );
}
