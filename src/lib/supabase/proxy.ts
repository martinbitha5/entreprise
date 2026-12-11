import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "./config";

/** Pages du backoffice accessibles sans être connecté. */
const PUBLIC_ADMIN_PATHS = ["/admin/connexion", "/admin/bienvenue", "/admin/mot-de-passe-oublie"];

/**
 * Rafraîchit la session Supabase et renvoie vers la connexion si personne n'est connecté.
 * C'est une vérification rapide : chaque page et chaque action du backoffice revérifie le rôle côté serveur.
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers ?? {}).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  // Ne rien placer entre la création du client et getClaims() (rafraîchissement du jeton).
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims);

  const path = request.nextUrl.pathname;
  const isPublic = PUBLIC_ADMIN_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
  if (path.startsWith("/admin") && !isPublic && !signedIn) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/connexion";
    url.search = path === "/admin" ? "" : `?suite=${encodeURIComponent(path)}`;
    return NextResponse.redirect(url);
  }

  return response;
}
