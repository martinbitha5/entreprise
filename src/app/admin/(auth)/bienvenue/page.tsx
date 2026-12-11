import type { Metadata } from "next";
import { PasswordSetup } from "./PasswordSetup";

export const metadata: Metadata = { title: "Choisir un mot de passe" };

export default function WelcomePage() {
  return (
    <>
      <h1 className="adm-auth__title">Choisir votre mot de passe</h1>
      <p className="adm-auth__text">Au moins 10 caractères. Vous l’utiliserez pour vous connecter au backoffice.</p>
      <PasswordSetup />
    </>
  );
}
