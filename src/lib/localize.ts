import type { PracticeTrack, TheoryPage, ContentBlock, WorkedExample } from "@/lib/content/types";
import type { Locale } from "@/lib/locale";
import { plannedHrFor, trackChrome } from "@/lib/i18n";
import type { Question, TrackPack } from "@/lib/practice/types";

type HrQ = { p: string; c: string[]; e: string };
type HrPack = Record<string, HrQ>;

type HrBlock = ContentBlock;
type HrPage = {
  title?: string;
  eyebrow?: string;
  tagline?: string;
  operations?: string[];
  neural?: string[];
  professions?: string[];
  body?: HrBlock[];
  example?: WorkedExample;
};

const packModules = import.meta.glob("./practice/hr/*.json", {
  eager: true,
  import: "default",
}) as Record<string, HrPack>;

const theoryModules = import.meta.glob("./content/*-theory.json", {
  eager: true,
  import: "default",
}) as Record<string, Record<string, HrPage>>;

function packDict(slug: string): HrPack | undefined {
  const names = [slug];
  if (slug === "logical-mathematical") names.push("logical");
  if (slug === "bodily-kinesthetic") names.push("bodily");
  const hit = Object.entries(packModules).find(([path]) =>
    names.some((name) => path.endsWith(`/${name}.json`)),
  );
  return hit?.[1];
}

function theoryDict(locale: Locale): Record<string, HrPage> | undefined {
  if (locale === "en") return undefined;
  const hit = Object.entries(theoryModules).find(([path]) => path.endsWith(`/${locale}-theory.json`));
  return hit?.[1];
}

export function localizeQuestion(q: Question, dict: HrPack | undefined): Question {
  const row = dict?.[q.id];
  if (!row || row.c?.length !== 4 || !row.p || !row.e) return q;
  return {
    ...q,
    prompt: row.p,
    explain: row.e,
    choices: q.choices.map((choice, i) => ({ ...choice, text: row.c[i] ?? choice.text })),
  };
}

export function localizePack(pack: TrackPack, locale: Locale): TrackPack {
  if (locale !== "hr") return pack;
  const dict = packDict(pack.slug);
  if (!dict) return pack;
  const mapLevel = (level: TrackPack["easy"]) => ({
    drills: level.drills.map((q) => localizeQuestion(q, dict)),
    test: level.test.map((q) => localizeQuestion(q, dict)),
  });
  return {
    ...pack,
    easy: mapLevel(pack.easy),
    foundation: mapLevel(pack.foundation),
    advanced: mapLevel(pack.advanced),
  };
}

export function localizeTrack(track: PracticeTrack, locale: Locale): PracticeTrack {
  const row = trackChrome(track.slug, locale);
  const planned = locale === "hr" ? plannedHrFor(track.slug) : undefined;
  if (!row && !planned) return track;
  return {
    ...track,
    title: row?.title ?? track.title,
    tagline: row?.tagline ?? track.tagline,
    planned: planned ?? track.planned,
  };
}

export function localizePage(page: TheoryPage, locale: Locale): TheoryPage {
  const translated = theoryDict(locale)?.[page.slug];
  if (!translated) return page;
  return {
    ...page,
    title: translated.title || page.title,
    eyebrow: translated.eyebrow || page.eyebrow,
    tagline: translated.tagline || page.tagline,
    operations:
      translated.operations?.length === page.operations.length ? translated.operations : page.operations,
    neural: page.neural && translated.neural?.length === page.neural.length ? translated.neural : page.neural,
    professions:
      page.professions && translated.professions?.length === page.professions.length
        ? translated.professions
        : page.professions,
    body: translated.body?.length === page.body.length ? translated.body : page.body,
    example: page.example && translated.example ? translated.example : page.example,
  };
}
