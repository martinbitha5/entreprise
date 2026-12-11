import type { Metadata } from "next";
import { DocumentEditPage } from "@/components/admin/documentPages";

export const metadata: Metadata = { title: "Modifier" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <DocumentEditPage kind="invoice" params={params} />;
}
