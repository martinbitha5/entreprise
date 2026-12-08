import type { Locale } from "@/i18n/config";

/** A value available in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}
