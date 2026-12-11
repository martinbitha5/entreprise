import type { Metadata } from "next";
import { DocumentShowPage } from "@/components/admin/documentPages";

export const metadata: Metadata = { title: "Facture" };

export default function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ enregistre?: string; statut?: string; depuis?: string; erreur?: string }>;
}) {
  return <DocumentShowPage kind="invoice" params={params} searchParams={searchParams} />;
}
