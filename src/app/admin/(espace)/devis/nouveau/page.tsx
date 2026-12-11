import type { Metadata } from "next";
import { DocumentNewPage } from "@/components/admin/documentPages";

export const metadata: Metadata = { title: "Nouveau devis" };

export default function Page({ searchParams }: { searchParams: Promise<{ client?: string }> }) {
  return <DocumentNewPage kind="quote" searchParams={searchParams} />;
}
