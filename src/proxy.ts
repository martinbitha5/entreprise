import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/** Anciennes adresses (version bilingue du site) vers les adresses françaises. */
const LEGACY_SEGMENTS: Record<string, string> = {
  about: "a-propos",
  businesses: "activites",
  products: "produits",
  careers: "carrieres",
  news: "actualites",
  legal: "mentions-legales",
};

function legacyRedirect(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/").filter(Boolean);
  let changed = false;

  if (parts[0] === "en" || parts[0] === "fr") {
    parts.shift();
    changed = true;
  }
  if (parts[0] && LEGACY_SEGMENTS[parts[0]]) {
    parts[0] = LEGACY_SEGMENTS[parts[0]];
    changed = true;
  }
  if (!changed) return null;

  const url = request.nextUrl.clone();
  url.pathname = `/${parts.join("/")}`;
  return NextResponse.redirect(url, 308);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Backoffice et retour des liens e-mail : session Supabase.
  if (pathname.startsWith("/admin") || pathname.startsWith("/auth/")) {
    return updateSession(request);
  }
  return legacyRedirect(request) ?? NextResponse.next();
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/auth/:path*",
    "/(en|fr)",
    "/(en|fr)/:path*",
    "/(about|businesses|products|careers|news|legal)/:path*",
    "/(about|businesses|products|careers|news|legal)",
  ],
};
