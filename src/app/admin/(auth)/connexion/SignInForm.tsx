"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, type FormState } from "../actions";

export function SignInForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, {});
  return (
    <form action={action} className="adm-form">
      <input type="hidden" name="suite" value={next} />
      <label className="adm-field">
        <span>Adresse e-mail</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="adm-field">
        <span>Mot de passe</span>
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {state.error && (
        <p className="adm-alert adm-alert--error" role="alert">
          {state.error}
        </p>
      )}
      <button className="adm-btn adm-btn--primary" disabled={pending}>
        {pending ? "Connexion…" : "Se connecter"}
      </button>
      <Link href="/admin/mot-de-passe-oublie" className="adm-link">
        Mot de passe oublié ?
      </Link>
    </form>
  );
}
