import { NextResponse } from "next/server";
import { LIMITS, validateContact, type ContactPayload } from "@/lib/contact";
import { createPublicClient } from "@/lib/supabase/server";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Reçoit les messages du formulaire de contact.
 * Chaque message valide est enregistré dans la table « messages » du backoffice.
 * Si CONTACT_WEBHOOK_URL est défini, il est aussi transmis en JSON (e-mail, CRM, automatisation).
 */
export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const data: ContactPayload = {
    topic: str(raw.topic, 40),
    division: str(raw.division, 40),
    firstName: str(raw.firstName, LIMITS.short),
    lastName: str(raw.lastName, LIMITS.short),
    email: str(raw.email, LIMITS.email),
    company: str(raw.company, LIMITS.short),
    phone: str(raw.phone, LIMITS.phone),
    message: str(raw.message, LIMITS.message),
    consent: raw.consent === true,
    product: str(raw.product, LIMITS.short),
    locale: str(raw.locale, 5),
    website: str(raw.website, LIMITS.short),
  };

  // Bots fill the hidden field: accept silently, store nothing.
  if (data.website) return NextResponse.json({ ok: true });

  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const { website: _ignored, ...message } = data;
  const entry = { ...message, receivedAt: new Date().toISOString() };

  // 1. Enregistrement dans le backoffice (la règle RLS n'autorise que l'ajout, jamais la lecture).
  const { error: dbError } = await createPublicClient().from("messages").insert({
    topic: entry.topic,
    division: entry.division,
    product: entry.product ?? "",
    first_name: entry.firstName,
    last_name: entry.lastName,
    email: entry.email,
    company: entry.company,
    phone: entry.phone,
    message: entry.message,
    locale: entry.locale || "fr",
  });
  if (dbError) console.error("[contact] database insert failed", dbError.message);

  // 2. Transmission facultative à un service externe.
  let forwarded = false;
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      forwarded = true;
    } catch (error) {
      console.error("[contact] webhook delivery failed", error);
    }
  }

  // Le message n'est perdu que si aucun des deux canaux n'a fonctionné.
  if (dbError && !forwarded) return NextResponse.json({ ok: false }, { status: 502 });

  return NextResponse.json({ ok: true });
}
