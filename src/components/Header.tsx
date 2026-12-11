"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { Logo } from "./Logo";
import { AppsIcon, ArrowRight, BriefcaseIcon, ChevronDown, CloseIcon, MailIcon, MenuIcon, NewsIcon } from "./Icons";

export type HeaderDivision = { slug: string; name: string; color: string; summary: string };

type Props = {
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
  divisions: HeaderDivision[];
};

export function Header({ nav, a11y, divisions }: Props) {
  const pathname = usePathname() || "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const links = [
    { path: "/a-propos", label: nav.about },
    { path: "/produits", label: nav.products },
    { path: "/innovation", label: nav.innovation },
    { path: "/carrieres", label: nav.careers },
    { path: "/actualites", label: nav.news },
  ];

  const isActive = useCallback(
    (path: string) => {
      const target = href(path);
      return pathname === target || pathname.startsWith(`${target}/`);
    },
    [pathname],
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

  // Comme sur le site RVA : l'en-tête reste visible et change d'apparence
  // dès qu'on a fait défiler la page de 60 px.
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 60);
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

  const businessesActive = isActive("/activites");
  // Sur l'accueil, l'en-tête est transparent au-dessus de la grande photo.
  const overlay = pathname === href() && !scrolled && !menuOpen && !dropdownOpen;

  return (
    <>
      <header
        className="site-header"
        data-home={pathname === href() ? "true" : "false"}
        data-overlay={overlay ? "true" : "false"}
        data-scrolled={scrolled || menuOpen ? "true" : "false"}
        data-compact={scrolled && !menuOpen ? "true" : "false"}
      >
        {/* Sur mobile, après défilement : barre d'icônes (repris du site RVA). */}
        <nav className="quickbar" aria-label={a11y.mainNav}>
          <button type="button" className="quickbar__cell" aria-label={a11y.openMenu} onClick={() => setMenuOpen(true)}>
            <MenuIcon size={22} />
          </button>
          <Link href={href("/activites")} className="quickbar__cell" aria-label={nav.businesses}>
            <BriefcaseIcon />
          </Link>
          <Link href={href("/produits")} className="quickbar__cell" aria-label={nav.products}>
            <AppsIcon />
          </Link>
          <Link href={href("/actualites")} className="quickbar__cell" aria-label={nav.news}>
            <NewsIcon />
          </Link>
          <span className="quickbar__cell">
            <Link href={href("/contact")} className="quickbar__round" aria-label={nav.contact}>
              <MailIcon />
            </Link>
          </span>
        </nav>

        <div className="container site-header__inner">
          <Link href={href()} className="logo" aria-label={a11y.home}>
            <Logo />
          </Link>

          <nav className="nav" aria-label={a11y.mainNav}>
            <Link href={href("/a-propos")} className="nav__link" aria-current={isActive("/a-propos") ? "page" : undefined}>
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
                  <Link key={d.slug} href={href(`/activites/${d.slug}`)} className="dropdown__link">
                    <span className="dropdown__bar" style={{ background: d.color }} />
                    <span className="dropdown__name">{d.name}</span>
                    <span className="dropdown__text">{d.summary}</span>
                  </Link>
                ))}
                <Link href={href("/activites")} className="dropdown__all">
                  {nav.businessesOverview}
                  <ArrowRight />
                </Link>
              </div>
            </div>

            {links.slice(1).map((l) => (
              <Link key={l.path} href={href(l.path)} className="nav__link" aria-current={isActive(l.path) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href={href("/contact")} className="btn btn--primary">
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
          <Link href={href()} className="mobile-menu__link" aria-current={pathname === href() ? "page" : undefined}>
            {nav.home}
          </Link>
          <Link href={href("/a-propos")} className="mobile-menu__link" aria-current={isActive("/a-propos") ? "page" : undefined}>
            {nav.about}
          </Link>
          <Link
            href={href("/activites")}
            className="mobile-menu__link"
            aria-current={pathname === href("/activites") ? "page" : undefined}
          >
            {nav.businesses}
          </Link>
          <div className="mobile-menu__sub">
            {divisions.map((d) => (
              <Link key={d.slug} href={href(`/activites/${d.slug}`)}>
                <span style={{ background: d.color }} />
                {d.name}
              </Link>
            ))}
          </div>
          {links.slice(1).map((l) => (
            <Link key={l.path} href={href(l.path)} className="mobile-menu__link" aria-current={isActive(l.path) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={href("/contact")} className="btn btn--primary">
          {nav.contact}
          <ArrowRight />
        </Link>
      </div>
    </>
  );
}
