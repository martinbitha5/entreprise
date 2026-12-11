import type { Metadata } from "next";
import { DocumentListPage } from "@/components/admin/documentPages";

export const metadata: Metadata = { title: "Devis" };

export default function Page({ searchParams }: { searchParams: Promise<{ statut?: string; supprime?: string }> }) {
  return <DocumentListPage kind="quote" searchParams={searchParams} />;
}
