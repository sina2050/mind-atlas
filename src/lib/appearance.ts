import { useLayoutEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeChoice = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const TEXT_STEPS = 5;
export const TEXT_DEFAULT = 2;

const STORAGE_KEY = "mind-atlas-appearance";

export function clampStep(value: unknown): number {
  const n = typeof value === "number" ? value : TEXT_DEFAULT;
  if (!Number.isFinite(n)) return TEXT_DEFAULT;
  return Math.max(0, Math.min(TEXT_STEPS - 1, Math.round(n)));
}

export function resolveTheme(choice: ThemeChoice, system: ResolvedTheme): ResolvedTheme {
  return choice === "light" || choice === "dark" ? choice : system;
}

type AppearanceState = {
  theme: ThemeChoice;
  step: number;
  system: ResolvedTheme;
  setTheme: (theme: ThemeChoice) => void;
  setStep: (step: number) => void;
};

export const useAppearance = create<AppearanceState>()(
  persist(
    (set) => ({
      theme: "system",
      step: TEXT_DEFAULT,
      system: "dark",
      setTheme: (theme) => set({ theme }),
      setStep: (step) => set({ step: clampStep(step) }),
    }),
    {
      name: STORAGE_KEY,
      skipHydration: true,
      partialize: (s) => ({ theme: s.theme, step: s.step }),
    },
  ),
);

export function useResolvedTheme(): ResolvedTheme {
  const choice = useAppearance((s) => s.theme);
  const system = useAppearance((s) => s.system);
  return resolveTheme(choice, system);
}

export function useAppearanceSync() {
  const resolved = useResolvedTheme();
  const step = useAppearance((s) => s.step);

  useLayoutEffect(() => {
    void useAppearance.persist.rehydrate();
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const apply = () => useAppearance.setState({ system: mq.matches ? "light" : "dark" });
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.text = String(step);
    root.style.colorScheme = resolved;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolved === "light" ? "#f4f3ee" : "#0c0d10");
  }, [resolved, step]);
}
