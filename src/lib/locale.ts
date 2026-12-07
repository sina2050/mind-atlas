import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Locale = "en" | "hr" | "de" | "es";

const LOCALES: readonly Locale[] = ["en", "hr", "de", "es"];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "hr" || value === "de" || value === "es";
}

export function deviceLocale(): Locale {
  if (typeof navigator === "undefined") return "en";
  const lang = (navigator.languages?.[0] || navigator.language || "").toLowerCase();
  if (lang.startsWith("hr")) return "hr";
  if (lang.startsWith("de")) return "de";
  if (lang.startsWith("es")) return "es";
  return "en";
}

type LocaleState = {
  locale: Locale | null;
  chosen: boolean | null;
  hydrated: boolean;
  setLocale: (locale: Locale) => void;
  setHydrated: () => void;
};

export const useLocale = create<LocaleState>()(
  persist(
    (set) => ({
      locale: null,
      chosen: null,
      hydrated: false,
      setLocale: (locale) => set({ locale, chosen: true }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "mind-atlas-locale",
      partialize: (s) => ({ locale: s.locale, chosen: s.chosen }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        if (!isLocale(state.locale)) {
          useLocale.setState({ locale: deviceLocale(), chosen: false });
        } else if (state.chosen == null) {
          useLocale.setState({ chosen: true });
        }
        state.setHydrated();
      },
    },
  ),
);

if (typeof window !== "undefined" && useLocale.persist.hasHydrated()) {
  const { locale, chosen } = useLocale.getState();
  if (!isLocale(locale)) useLocale.setState({ locale: deviceLocale(), chosen: false });
  else if (chosen == null) useLocale.setState({ chosen: true });
  useLocale.setState({ hydrated: true });
}

export function useLocaleValue(): Locale {
  const locale = useLocale((s) => s.locale);
  return isLocale(locale) ? locale : "en";
}

export const LOCALE_ORDER = LOCALES;
