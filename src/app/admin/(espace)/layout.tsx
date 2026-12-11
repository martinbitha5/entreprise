import Link from "next/link";
import { Logo } from "@/components/Logo";
import { AdminNav, type NavItem } from "@/components/admin/AdminNav";
import { canAccess, requireStaff, ROLE_LABELS } from "@/lib/admin/auth";
import { signOut } from "../(auth)/actions";

export default async function SpaceLayout({ children }: { children: React.ReactNode }) {
  const staff = await requireStaff();

  const items: (NavItem & { area?: Parameters<typeof canAccess>[1] })[] = [
    { href: "/admin", label: "Tableau de bord", group: "" },
    { href: "/admin/messages", label: "Messages", group: "Relation client", area: "messages" },
    { href: "/admin/clients", label: "Clients", group: "Ventes", area: "sales" },
    { href: "/admin/devis", label: "Devis", group: "Ventes", area: "sales" },
    { href: "/admin/factures", label: "Factures", group: "Ventes", area: "sales" },
    { href: "/admin/actualites", label: "Actualités", group: "Site", area: "content" },
    { href: "/admin/offres", label: "Offres d’emploi", group: "Site", area: "content" },
    { href: "/admin/direction", label: "Direction", group: "Site", area: "content" },
    { href: "/admin/equipe", label: "Équipe et accès", group: "Administration", area: "team" },
  ];
  const visible = items
    .filter((i) => !i.area || canAccess(staff.role, i.area))
    .map(({ href, label, group }) => ({ href, label, group }));

  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <Link href="/admin" className="adm-side__logo" aria-label="Tableau de bord">
          <Logo />
        </Link>
        <AdminNav items={visible} />
      </aside>
      <div className="adm-main">
        <header className="adm-top">
          <Link href="/" className="adm-top__site" target="_blank">
            Voir le site
          </Link>
          <div className="adm-top__user">
            <span className="adm-top__name">{staff.fullName || staff.email}</span>
            <span className="adm-top__role">{ROLE_LABELS[staff.role]}</span>
          </div>
          <form action={signOut}>
            <button className="adm-btn adm-btn--small">Se déconnecter</button>
          </form>
        </header>
        <main className="adm-content">{children}</main>
      </div>
    </div>
  );
}
