"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ArrowRight, ChevronDown, CloseIcon, MenuIcon } from "./Icons";

export type HeaderDivision = { slug: string; name: string; color: string; summary: string };

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
  divisions: HeaderDivision[];
};

export function Header({ locale, nav, a11y, divisions }: Props) {
  const pathname = usePathname() || "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const links = [
    { path: "/about", label: nav.about },
    { path: "/products", label: nav.products },
    { path: "/innovation", label: nav.innovation },
    { path: "/careers", label: nav.careers },
    { path: "/news", label: nav.news },
  ];

  const isActive = useCallback(
    (path: string) => {
      const target = href(locale, path);
      return pathname === target || pathname.startsWith(`${target}/`);
    },
    [pathname, locale],
  );

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    document.body.dataset.menuOpen = menuOpen ? "true" : "false";
    return () => {
      document.body.dataset.menuOpen = "false";
    };
  }, [menuOpen]);

  // Hide the header when scrolling down, reveal it when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (Math.abs(y - lastY) > 6) {
          setHidden(y > lastY && y > 240);
          lastY = y;
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown / menu with Escape and on outside click.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 140);
  };

  const businessesActive = isActive("/businesses");

  return (
    <>
      <header
        className="site-header"
        data-hidden={hidden && !menuOpen && !dropdownOpen ? "true" : "false"}
        data-scrolled={scrolled || menuOpen ? "true" : "false"}
      >
        <div className="container site-header__inner">
          <Link href={href(locale)} className="logo" aria-label={a11y.home}>
            <Logo />
          </Link>

          <nav className="nav" aria-label={a11y.mainNav}>
            <Link href={href(locale, "/about")} className="nav__link" aria-current={isActive("/about") ? "page" : undefined}>
              {nav.about}
            </Link>

            <div className="nav__item" ref={dropdownRef} onMouseEnter={openDropdown} onMouseLeave={scheduleClose}>
              <button
                type="button"
                className="nav__trigger"
                aria-expanded={dropdownOpen}
                aria-controls="businesses-menu"
                data-active={businessesActive ? "true" : "false"}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                {nav.businesses}
                <ChevronDown />
              </button>
              <div id="businesses-menu" className="dropdown" data-open={dropdownOpen ? "true" : "false"}>
                {divisions.map((d) => (
                  <Link key={d.slug} href={href(locale, `/businesses/${d.slug}`)} className="dropdown__link">
                    <span className="dropdown__bar" style={{ background: d.color }} />
                    <span className="dropdown__name">{d.name}</span>
                    <span className="dropdown__text">{d.summary}</span>
                  </Link>
                ))}
                <Link href={href(locale, "/businesses")} className="dropdown__all">
                  {nav.businessesOverview}
                  <ArrowRight />
                </Link>
              </div>
            </div>

            {links.slice(1).map((l) => (
              <Link key={l.path} href={href(locale, l.path)} className="nav__link" aria-current={isActive(l.path) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <LanguageSwitcher locale={locale} label={a11y.language} />
            <Link href={href(locale, "/contact")} className="btn btn--primary">
              {nav.contact}
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? a11y.closeMenu : a11y.openMenu}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu" data-open={menuOpen ? "true" : "false"} aria-hidden={!menuOpen} inert={!menuOpen}>
        <nav aria-label={a11y.mainNav}>
          <Link href={href(locale)} className="mobile-menu__link" aria-current={pathname === href(locale) ? "page" : undefined}>
            {nav.home}
          </Link>
          <Link href={href(locale, "/about")} className="mobile-menu__link" aria-current={isActive("/about") ? "page" : undefined}>
            {nav.about}
          </Link>
          <Link
            href={href(locale, "/businesses")}
            className="mobile-menu__link"
            aria-current={pathname === href(locale, "/businesses") ? "page" : undefined}
          >
            {nav.businesses}
          </Link>
          <div className="mobile-menu__sub">
            {divisions.map((d) => (
              <Link key={d.slug} href={href(locale, `/businesses/${d.slug}`)}>
                <span style={{ background: d.color }} />
                {d.name}
              </Link>
            ))}
          </div>
          {links.slice(1).map((l) => (
            <Link key={l.path} href={href(locale, l.path)} className="mobile-menu__link" aria-current={isActive(l.path) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={href(locale, "/contact")} className="btn btn--primary">
          {nav.contact}
          <ArrowRight />
        </Link>
      </div>
    </>
  );
}
