"use client";

import Link from "next/link";
import { ArrowRight } from "./Icons";

/** Link that pre-selects a subject in the contact form and scrolls to it. */
export function TopicLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      className="link-arrow"
      onClick={() => {
        // Let the router update the URL, then tell the form to re-read it.
        setTimeout(() => {
          window.dispatchEvent(new Event("contact:topic"));
          document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      }}
    >
      {children}
      <ArrowRight />
    </Link>
  );
}
