import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { href, SITE_NAME } from "@/lib/site";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DrcFlag } from "./Flag";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { nav, footer } = dict;
  const year = new Date().getFullYear();

  const columns = [
    {
      title: footer.groupTitle,
      links: [
        { path: "/about", label: nav.about },
        { path: "/innovation", label: nav.innovation },
        { path: "/careers", label: nav.careers },
        { path: "/news", label: nav.news },
      ],
    },
    {
      title: footer.businessesTitle,
      links: [
        ...divisions.map((d) => ({ path: `/businesses/${d.slug}`, label: d.name })),
        { path: "/businesses", label: nav.businessesOverview },
      ],
    },
    {
      title: footer.exploreTitle,
      links: [
        { path: "/products", label: nav.products },
        { path: "/news", label: dict.news.title },
        { path: "/legal", label: footer.legal },
      ],
    },
    {
      title: footer.connectTitle,
      links: [
        { path: "/contact?topic=business", label: footer.businessInquiries },
        { path: "/contact?topic=partnership", label: footer.partnerships },
        { path: "/careers", label: nav.careers },
        { path: "/contact", label: nav.contact },
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href={href(locale)} className="logo" aria-label={dict.a11y.home}>
              <Logo />
            </Link>
            <p>{footer.tagline}</p>
            <p className="origin">
              <DrcFlag />
              {footer.country}
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.path + l.label}>
                    <Link href={href(locale, l.path)}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="site-footer__bottom">
          <span>
            © {year} {SITE_NAME}. {footer.rights}
          </span>
          <nav className="site-footer__legal" aria-label={footer.legal}>
            <Link href={href(locale, "/legal#privacy")}>{footer.privacy}</Link>
            <Link href={href(locale, "/legal#terms")}>{footer.terms}</Link>
            <Link href={href(locale, "/legal#legal-notice")}>{footer.legal}</Link>
          </nav>
          <LanguageSwitcher locale={locale} label={dict.a11y.language} />
        </div>
      </div>
    </footer>
  );
}
