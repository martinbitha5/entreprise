"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, type FormState } from "../actions";

export function ResetForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(requestPasswordReset, {});
  if (state.done) {
    return (
      <div className="adm-form">
        <p className="adm-alert adm-alert--ok" role="status">
          Si un compte existe pour cette adresse, un e-mail vient de partir. Le lien est valable une heure.
        </p>
        <Link href="/admin/connexion" className="adm-link">
          Retour à la connexion
        </Link>
      </div>
    );
  }
  return (
    <form action={action} className="adm-form">
      <label className="adm-field">
        <span>Adresse e-mail</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      {state.error && (
        <p className="adm-alert adm-alert--error" role="alert">
          {state.error}
        </p>
      )}
      <button className="adm-btn adm-btn--primary" disabled={pending}>
        {pending ? "Envoi…" : "Recevoir le lien"}
      </button>
      <Link href="/admin/connexion" className="adm-link">
        Retour à la connexion
      </Link>
    </form>
  );
}
