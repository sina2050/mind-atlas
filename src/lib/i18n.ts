import raw from "./i18n-data.json";
import plannedHr from "./planned-hr.json";
import type { Locale } from "@/lib/locale";

export type Copy = typeof raw.ui.en;

export function copy(locale: Locale): Copy {
  return raw.ui[locale];
}

export function privacyCopy(locale: Locale) {
  return raw.extra.privacy[locale];
}

export function errorCopy(locale: Locale) {
  return raw.extra.errors[locale];
}

export function skipLabel(locale: Locale) {
  return raw.extra.skip[locale];
}

export function trackChrome(slug: string, locale: Locale) {
  const row = raw.tracks[slug as keyof typeof raw.tracks];
  return row?.[locale];
}

export function chcLine(slug: string, locale: Locale) {
  const row = raw.chc[slug as keyof typeof raw.chc];
  return row?.[locale];
}

export function plannedHrFor(slug: string): string[] | undefined {
  return (plannedHr as Record<string, string[]>)[slug];
}
