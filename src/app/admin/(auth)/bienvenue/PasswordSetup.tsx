"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";

/**
 * Page d'arrivée des liens d'invitation et de réinitialisation.
 * Les invitations Supabase renvoient les jetons dans le fragment de l'URL (#access_token=…) :
 * on ouvre la session avec, puis la personne choisit son mot de passe.
 */
export function PasswordSetup() {
  const router = useRouter();
  const [ready, setReady] = useState<"checking" | "ok" | "missing">("checking");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    const params = new URLSearchParams(window.location.hash.slice(1));
    const access_token = params.get("access_token");
    const refresh_token = params.get("refresh_token");

    (async () => {
      if (access_token && refresh_token) {
        const { error } = await supabase.auth.setSession({ access_token, refresh_token });
        window.history.replaceState(null, "", window.location.pathname);
        if (error) return setReady("missing");
      }
      const { data } = await supabase.auth.getUser();
      setReady(data.user ? "ok" : "missing");
    })();
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirm = String(form.get("confirm") ?? "");
    if (password.length < 10) return setError("Le mot de passe doit faire au moins 10 caractères.");
    if (password !== confirm) return setError("Les deux mots de passe ne sont pas identiques.");

    setPending(true);
    setError("");
    const { error } = await createClient().auth.updateUser({ password });
    setPending(false);
    if (error) return setError("Le mot de passe n’a pas pu être enregistré. Essayez-en un autre.");
    router.replace("/admin");
    router.refresh();
  }

  if (ready === "checking") return <p className="adm-auth__text">Vérification du lien…</p>;

  if (ready === "missing") {
    return (
      <div className="adm-form">
        <p className="adm-alert adm-alert--error" role="alert">
          Ce lien n’est plus valable. Demandez-en un nouveau.
        </p>
        <Link href="/admin/mot-de-passe-oublie" className="adm-link">
          Recevoir un nouveau lien
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="adm-form">
      <label className="adm-field">
        <span>Nouveau mot de passe</span>
        <input name="password" type="password" autoComplete="new-password" minLength={10} required />
      </label>
      <label className="adm-field">
        <span>Confirmer le mot de passe</span>
        <input name="confirm" type="password" autoComplete="new-password" minLength={10} required />
      </label>
      {error && (
        <p className="adm-alert adm-alert--error" role="alert">
          {error}
        </p>
      )}
      <button className="adm-btn adm-btn--primary" disabled={pending}>
        {pending ? "Enregistrement…" : "Enregistrer et continuer"}
      </button>
    </form>
  );
}
