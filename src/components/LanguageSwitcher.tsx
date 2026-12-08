"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");

  return (
    <nav className="lang-switch" aria-label={label}>
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          title={localeNames[l]}
          scroll={false}
        >
          {l.toUpperCase()}
          <span className="visually-hidden"> {localeNames[l]}</span>
        </Link>
      ))}
    </nav>
  );
}
