import { NextResponse, type NextRequest } from "next/server";

/** Anciennes adresses (version bilingue du site) vers les adresses françaises. */
const LEGACY_SEGMENTS: Record<string, string> = {
  about: "a-propos",
  businesses: "activites",
  products: "produits",
  careers: "carrieres",
  news: "actualites",
  legal: "mentions-legales",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const parts = pathname.split("/").filter(Boolean);
  let changed = false;

  if (parts[0] === "en" || parts[0] === "fr") {
    parts.shift();
    changed = true;
  }
  if (parts[0] && LEGACY_SEGMENTS[parts[0]]) {
    parts[0] = LEGACY_SEGMENTS[parts[0]];
    changed = true;
  }
  if (!changed) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${parts.join("/")}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ["/(en|fr)", "/(en|fr)/:path*", "/(about|businesses|products|careers|news|legal)/:path*", "/(about|businesses|products|careers|news|legal)"],
};
