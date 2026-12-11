"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export type NavItem = { href: string; label: string; group: string };

export function AdminNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const groups = [...new Set(items.map((i) => i.group))];

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <>
      <button
        type="button"
        className="adm-nav-toggle"
        aria-expanded={open}
        aria-controls="adm-nav"
        onClick={() => setOpen((o) => !o)}
      >
        Menu
      </button>
      <nav id="adm-nav" className="adm-nav" data-open={open} aria-label="Backoffice">
        {groups.map((group) => (
          <div className="adm-nav__group" key={group}>
            {group && <p className="adm-nav__label">{group}</p>}
            <ul>
              {items
                .filter((i) => i.group === group)
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}
