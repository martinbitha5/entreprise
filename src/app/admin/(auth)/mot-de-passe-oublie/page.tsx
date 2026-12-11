import type { Metadata } from "next";
import { ResetForm } from "./ResetForm";

export const metadata: Metadata = { title: "Mot de passe oublié" };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="adm-auth__title">Mot de passe oublié</h1>
      <p className="adm-auth__text">Nous vous envoyons un lien pour choisir un nouveau mot de passe.</p>
      <ResetForm />
    </>
  );
}
