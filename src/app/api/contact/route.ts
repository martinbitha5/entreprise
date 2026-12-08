import { NextResponse } from "next/server";
import { LIMITS, validateContact, type ContactPayload } from "@/lib/contact";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Receives contact-form submissions.
 * Delivery: if CONTACT_WEBHOOK_URL is set, each valid message is forwarded there as JSON
 * (e.g. to an email service, CRM or automation tool). Otherwise it is logged on the server.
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

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (error) {
      console.error("[contact] delivery failed", error);
      return NextResponse.json({ ok: false }, { status: 502 });
    }
  } else {
    console.info("[contact] new message (set CONTACT_WEBHOOK_URL to forward it)", {
      topic: entry.topic,
      division: entry.division,
      receivedAt: entry.receivedAt,
    });
  }

  return NextResponse.json({ ok: true });
}
