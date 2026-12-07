import { bodilyKinesthetic } from "./packs/bodily";
import { emotional } from "./packs/emotional";
import { existential } from "./packs/existential";
import { interpersonal } from "./packs/interpersonal";
import { intrapersonal } from "./packs/intrapersonal";
import { linguistic } from "./packs/linguistic";
import { logicalMathematical } from "./packs/logical";
import { musical } from "./packs/musical";
import { naturalistic } from "./packs/naturalistic";
import { spatial } from "./packs/spatial";
import { sternbergAnalytic, sternbergCreative, sternbergPractical } from "./packs/sternberg";
import type { Level, LevelPack, Mode, TrackPack } from "./types";

export type { Level, Mode, Question, TrackPack } from "./types";
export { isLevel, isMode, LEVELS, LEVEL_LABELS, MODES, seededShuffle } from "./types";

const PACKS: TrackPack[] = [
  linguistic,
  logicalMathematical,
  spatial,
  bodilyKinesthetic,
  musical,
  interpersonal,
  intrapersonal,
  naturalistic,
  existential,
  sternbergAnalytic,
  sternbergCreative,
  sternbergPractical,
  emotional,
];

const bySlug = new Map(PACKS.map((p) => [p.slug, p]));

export function getPack(slug: string): TrackPack | undefined {
  return bySlug.get(slug);
}

export function getLevelPack(pack: TrackPack, level: Level): LevelPack {
  const found = pack[level];
  if (found?.drills?.length && found.test?.length) return found;
  return pack.foundation;
}

export function questionCount(pack: TrackPack, level: Level, mode: Mode): number {
  return getLevelPack(pack, level)[mode].length;
}
