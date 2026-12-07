import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Level, Mode } from "@/lib/practice/types";

export type Attempt = {
  correct: number;
  total: number;
};

type ProgressState = {
  read: string[];
  lastSlug: string | null;
  scores: Record<string, Attempt>;
  markRead: (slug: string) => void;
  setLast: (slug: string) => void;
  isRead: (slug: string) => boolean;
  saveScore: (slug: string, level: Level, mode: Mode, correct: number, total: number) => void;
  getScore: (slug: string, level: Level, mode: Mode) => Attempt | undefined;
};

export function scoreKey(slug: string, level: Level, mode: Mode) {
  return `${slug}:${level}:${mode}`;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      read: [],
      lastSlug: null,
      scores: {},
      markRead: (slug) =>
        set((s) => ({
          read: s.read.includes(slug) ? s.read : [...s.read, slug],
          lastSlug: slug,
        })),
      setLast: (slug) => set({ lastSlug: slug }),
      isRead: (slug) => get().read.includes(slug),
      saveScore: (slug, level, mode, correct, total) =>
        set((s) => ({
          scores: { ...s.scores, [scoreKey(slug, level, mode)]: { correct, total } },
        })),
      getScore: (slug, level, mode) => get().scores[scoreKey(slug, level, mode)],
    }),
    { name: "mind-atlas-progress" },
  ),
);

export function useClientReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}
