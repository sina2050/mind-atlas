export type Level = "easy" | "foundation" | "advanced";
export type Mode = "drills" | "test";

export type Choice = {
  id: string;
  text: string;
};

export type Question = {
  id: string;
  prompt: string;
  choices: Choice[];
  correct: string;
  explain: string;
};

export type LevelPack = {
  drills: Question[];
  test: Question[];
};

export type TrackPack = {
  slug: string;
  easy: LevelPack;
  foundation: LevelPack;
  advanced: LevelPack;
};

export const LEVELS: Level[] = ["easy", "foundation", "advanced"];
export const MODES: Mode[] = ["drills", "test"];

export const LEVEL_LABELS: Record<Level, string> = {
  easy: "Easy",
  foundation: "Foundation",
  advanced: "Advanced",
};

export function isLevel(v: string): v is Level {
  return v === "easy" || v === "foundation" || v === "advanced";
}

export function isMode(v: string): v is Mode {
  return v === "drills" || v === "test";
}

/** Compact builder: choices[correctIndex] is the right answer. */
export function items(
  rows: Array<[id: string, prompt: string, choices: [string, string, string, string], correctIndex: 0 | 1 | 2 | 3, explain: string]>,
): Question[] {
  return rows.map(([id, prompt, choiceTexts, correctIndex, explain]) => ({
    id,
    prompt,
    choices: choiceTexts.map((text, i) => ({ id: ["a", "b", "c", "d"][i]!, text })),
    correct: ["a", "b", "c", "d"][correctIndex]!,
    explain,
  }));
}

/** Deterministic Fisher–Yates. Used to reshuffle tests on each open, not drills. */
export function seededShuffle<T>(input: readonly T[], seed: number): T[] {
  const a = input.slice();
  let s = seed >>> 0 || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const t = a[i]!;
    a[i] = a[j]!;
    a[j] = t;
  }
  return a;
}
