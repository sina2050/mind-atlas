import type { Locale } from "@/lib/locale";
import { chcLine } from "@/lib/i18n";

export type TrackFlag = "talent" | "overlap" | "candidate" | "knowledge";

const NOTES: Record<string, { flag?: TrackFlag; ethics?: boolean }> = {
  linguistic: {},
  "logical-mathematical": {},
  spatial: {},
  "bodily-kinesthetic": { flag: "talent" },
  musical: { flag: "talent" },
  interpersonal: { flag: "overlap" },
  intrapersonal: { flag: "overlap", ethics: true },
  naturalistic: { flag: "knowledge" },
  existential: { flag: "candidate", ethics: true },
  "sternberg-analytic": {},
  "sternberg-creative": {},
  "sternberg-practical": {},
  emotional: { ethics: true },
};

export function trackNote(slug: string, locale: Locale) {
  const note = NOTES[slug];
  if (!note) return null;
  return {
    flag: note.flag,
    ethics: note.ethics ?? false,
    chc: chcLine(slug, locale) ?? "",
  };
}
