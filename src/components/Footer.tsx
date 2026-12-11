import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { products } from "@/content/products";
import { HEADQUARTERS_LINES, href, SITE_NAME } from "@/lib/site";
import { Logo } from "./Logo";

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
      links: divisions.map((d) => ({ path: `/activites/${d.slug}`, label: d.name })),
    },
    {
      title: nav.products,
      links: products.map((p) => ({ path: `/produits/${p.slug}`, label: p.shortName })),
    },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__intro">
            <Link href={href()} className="logo" aria-label={dict.a11y.home}>
              <Logo />
            </Link>
            <p className="site-footer__about">{footer.about}</p>
            <div className="site-footer__hq">
              <p className="site-footer__hq-label">{footer.hqLabel}</p>
              <address>
                {HEADQUARTERS_LINES.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <a
                className="text-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HEADQUARTERS_LINES.join(", "))}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {footer.map}
              </a>
            </div>
          </div>

          <div className="site-footer__links">
            {columns.map((col) => (
              <div key={col.title}>
                <h2>{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.path}>
                      <Link href={href(l.path)}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {SITE_NAME}, Kinshasa
          </p>
          <nav className="site-footer__legal" aria-label={footer.legal}>
            <Link href={href("/mentions-legales#legal-notice")}>{footer.legal}</Link>
            <Link href={href("/mentions-legales#privacy")}>{footer.privacy}</Link>
            <Link href={href("/mentions-legales#terms")}>{footer.terms}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
