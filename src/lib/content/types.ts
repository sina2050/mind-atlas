export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type WorkedExample = {
  title: string;
  prompt: string;
  answer: string;
};

export type TheoryPage = {
  slug: string;
  kind: "framework" | "intelligence";
  number: string;
  title: string;
  eyebrow: string;
  tagline: string;
  minutes: number;
  icon: string;
  operations: string[];
  neural?: string[];
  professions?: string[];
  body: ContentBlock[];
  example?: WorkedExample;
  practiceSlug?: string;
};

export type PracticeTrack = {
  slug: string;
  group: "gardner" | "sternberg" | "emotional";
  title: string;
  tagline: string;
  icon: string;
  theorySlug: string;
  planned: string[];
};
