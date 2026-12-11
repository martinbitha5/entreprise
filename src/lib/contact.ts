/** Shared contact-form schema, used by the browser and re-checked by the API route. */

export const contactTopics = ["business", "partnership", "general", "careers", "product", "press"] as const;
export type ContactTopic = (typeof contactTopics)[number];

export const contactDivisions = ["group", "tech", "travel", "trading"] as const;

export type ContactPayload = {
  topic: string;
  division: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  consent: boolean;
  product?: string;
  locale?: string;
  /** Honeypot: must stay empty. */
  website?: string;
};

export type ContactErrorCode = "required" | "email" | "message" | "consent";
export type ContactErrors = Partial<Record<keyof ContactPayload, ContactErrorCode>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = { short: 120, email: 254, phone: 40, message: 5000 } as const;

export function validateContact(data: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (!(contactTopics as readonly string[]).includes(data.topic)) errors.topic = "required";
  if (!(contactDivisions as readonly string[]).includes(data.division)) errors.division = "required";
  if (!data.firstName.trim()) errors.firstName = "required";
  if (!data.lastName.trim()) errors.lastName = "required";
  if (!data.email.trim()) errors.email = "required";
  else if (!EMAIL_RE.test(data.email.trim()) || data.email.length > LIMITS.email) errors.email = "email";
  if (data.message.trim().length < 10) errors.message = "message";
  if (!data.consent) errors.consent = "consent";
  return errors;
}
