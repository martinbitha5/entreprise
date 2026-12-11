import Link from "next/link";
import type { Metadata } from "next";
import { canAccess, requireStaff } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";
import { Notice, PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Tableau de bord" };

type Tile = { label: string; value: number | null; href: string; hint: string };

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ refus?: string }> }) {
  const staff = await requireStaff();
  const { refus } = await searchParams;
  const supabase = await createClient();

  const count = async (table: string, apply?: (q: any) => any) => {
    let q = supabase.from(table).select("id", { count: "exact", head: true });
    if (apply) q = apply(q);
    const { count } = await q;
    return count ?? 0;
  };

  const tiles: Tile[] = [];
  if (canAccess(staff.role, "messages")) {
    tiles.push({
      label: "Nouveaux messages",
      value: await count("messages", (q) => q.eq("status", "new")),
      href: "/admin/messages?statut=new",
      hint: "À lire et à attribuer",
    });
  }
  if (canAccess(staff.role, "sales")) {
    tiles.push(
      { label: "Clients", value: await count("clients"), href: "/admin/clients", hint: "Toutes les fiches" },
      {
        label: "Devis en attente",
        value: await count("quotes", (q) => q.eq("status", "sent")),
        href: "/admin/devis?statut=sent",
        hint: "Envoyés, sans réponse",
      },
      {
        label: "Factures à encaisser",
        value: await count("invoices", (q) => q.eq("status", "sent")),
        href: "/admin/factures?statut=sent",
        hint: "Envoyées, non payées",
      },
    );
  }
  if (canAccess(staff.role, "content")) {
    tiles.push(
      {
        label: "Actualités publiées",
        value: await count("articles", (q) => q.eq("published", true)),
        href: "/admin/actualites",
        hint: "Visibles sur le site",
      },
      {
        label: "Offres d’emploi en ligne",
        value: await count("jobs", (q) => q.eq("published", true)),
        href: "/admin/offres",
        hint: "Page Carrières",
      },
    );
  }

  const firstName = (staff.fullName || "").split(" ")[0];

  return (
    <>
      <PageHeader title={firstName ? `Bonjour ${firstName}` : "Tableau de bord"} text="Vue d’ensemble du groupe." />
      {refus && <Notice tone="error">Votre rôle ne donne pas accès à cette page.</Notice>}
      <div className="adm-tiles">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="adm-tile">
            <span className="adm-tile__value">{t.value}</span>
            <span className="adm-tile__label">{t.label}</span>
            <span className="adm-tile__hint">{t.hint}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
