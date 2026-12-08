import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { products } from "@/content/products";
import { HEADQUARTERS, href, SITE_NAME } from "@/lib/site";
import { Logo } from "./Logo";
import { DrcFlag } from "./Flag";

export function Footer({ dict }: { dict: Dictionary }) {
  const { nav, footer } = dict;
  const year = new Date().getFullYear();

  const columns = [
    {
      title: footer.groupTitle,
      links: [
        { path: "/a-propos", label: nav.about },
        { path: "/innovation", label: nav.innovation },
        { path: "/carrieres", label: nav.careers },
        { path: "/actualites", label: nav.news },
      ],
    },
    {
      title: footer.businessesTitle,
      links: [
        ...divisions.map((d) => ({ path: `/activites/${d.slug}`, label: d.name })),
        { path: "/activites", label: nav.businessesOverview },
      ],
    },
    {
      title: nav.products,
      links: [
        ...products.map((p) => ({ path: `/produits/${p.slug}`, label: p.name })),
        { path: "/produits", label: dict.common.allProducts },
      ],
    },
    {
      title: footer.connectTitle,
      links: [
        { path: "/contact?topic=business", label: footer.businessInquiries },
        { path: "/contact?topic=partnership", label: footer.partnerships },
        { path: "/contact", label: nav.contact },
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          {columns.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.path + l.label}>
                    <Link href={href(l.path)}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="site-footer__bottom">
          <Link href={href()} className="logo logo--small" aria-label={dict.a11y.home}>
            <Logo />
          </Link>
          <nav className="site-footer__legal" aria-label={footer.legal}>
            <Link href={href("/mentions-legales#privacy")}>{footer.privacy}</Link>
            <Link href={href("/mentions-legales#terms")}>{footer.terms}</Link>
            <Link href={href("/mentions-legales#legal-notice")}>{footer.legal}</Link>
          </nav>
          <p className="site-footer__origin">
            <DrcFlag />
            © {year} {SITE_NAME} · {HEADQUARTERS.building}, {HEADQUARTERS.street}, {HEADQUARTERS.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
