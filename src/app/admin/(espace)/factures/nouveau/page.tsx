import type { Metadata } from "next";
import { DocumentNewPage } from "@/components/admin/documentPages";

export const metadata: Metadata = { title: "Nouvelle facture" };

export default function Page({ searchParams }: { searchParams: Promise<{ client?: string }> }) {
  return <DocumentNewPage kind="invoice" searchParams={searchParams} />;
}
