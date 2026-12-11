import type { Metadata } from "next";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = { title: "Connexion" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ suite?: string }> }) {
  const { suite } = await searchParams;
  return (
    <>
      <h1 className="adm-auth__title">Connexion au backoffice</h1>
      <p className="adm-auth__text">Réservé à l’équipe de GOBLAIRE GROUP.</p>
      <SignInForm next={suite ?? ""} />
    </>
  );
}
