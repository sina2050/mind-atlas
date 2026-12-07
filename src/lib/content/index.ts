import { frameworks } from "./frameworks";
import { intelligences } from "./intelligences";
import { practiceTracks } from "./practice";
import type { PracticeTrack, TheoryPage } from "./types";

export type { ContentBlock, PracticeTrack, TheoryPage, WorkedExample } from "./types";
export { practiceTracks };

export const theoryPages: TheoryPage[] = [
  ...frameworks.filter((p) => ["overview", "chc", "gardner"].includes(p.slug)),
  ...intelligences,
  ...frameworks.filter((p) => ["sternberg", "emotional", "debate"].includes(p.slug)),
];

const theoryBySlug = new Map(theoryPages.map((p) => [p.slug, p]));
const practiceBySlug = new Map(practiceTracks.map((p) => [p.slug, p]));

export function getTheory(slug: string): TheoryPage | undefined {
  return theoryBySlug.get(slug);
}

export function getPractice(slug: string): PracticeTrack | undefined {
  return practiceBySlug.get(slug);
}

export function theoryIndex(slug: string): number {
  return theoryPages.findIndex((p) => p.slug === slug);
}

export function neighbors(slug: string): { prev?: TheoryPage; next?: TheoryPage } {
  const i = theoryIndex(slug);
  return {
    prev: i > 0 ? theoryPages[i - 1] : undefined,
    next: i >= 0 && i < theoryPages.length - 1 ? theoryPages[i + 1] : undefined,
  };
}

export const TOTAL_THEORY = theoryPages.length;

export const gardnerIntelligences = intelligences;

export const PRACTICE_GROUPS: { id: PracticeTrack["group"]; title: string; deck: string }[] = [
  {
    id: "gardner",
    title: "Multiple intelligences",
    deck: "Nine training tracks, one for each Gardner modality.",
  },
  {
    id: "sternberg",
    title: "Triarchic training",
    deck: "Analytic, creative, and practical components.",
  },
  {
    id: "emotional",
    title: "Emotional intelligence",
    deck: "The four Mayer–Salovey branches as one track.",
  },
];
