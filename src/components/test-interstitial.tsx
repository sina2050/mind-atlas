import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPractice, getTheory } from "@/lib/content";
import { ensureAds, showInterstitial } from "@/lib/ads";
import type { Level } from "@/lib/practice/types";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { localizeTrack, localizePage } from "@/lib/localize";

export function TestInterstitial({
  slug,
  level,
  place,
  onContinue,
}: {
  slug: string;
  level: Level;
  place: "before" | "after";
  onContinue: () => void;
}) {
  const locale = useLocaleValue();
  const t = copy(locale);
  const raw = getPractice(slug);
  const track = raw ? localizeTrack(raw, locale) : undefined;
  const theoryRaw = raw ? getTheory(raw.theorySlug) : undefined;
  const theory = theoryRaw ? localizePage(theoryRaw, locale) : undefined;
  const [busy, setBusy] = useState(false);

  async function continueToTest() {
    if (busy) return;
    setBusy(true);
    try {
      await ensureAds();
      await Promise.race([
        showInterstitial(`test-${place}:${slug}:${level}`),
        new Promise<void>((r) => window.setTimeout(r, 2800)),
      ]);
    } catch {
      /* the test still starts */
    }
    onContinue();
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.practice.bannerTitle}</p>
        <h1 className="mt-2 font-serif text-3xl font-medium leading-tight tracking-tight break-words text-fg">
          {t.practice.bannerBody}
        </h1>
        {track ? (
          <p className="mt-3 text-sm leading-normal break-words text-muted">
            {track.title} · {t.levels[level]} · 30 {t.practice.questionsN}
          </p>
        ) : null}
      </header>
      {place === "before" ? (
        <p className="rounded-xl bg-surface px-4 py-3 text-base leading-normal text-fg shadow-[var(--shadow-border)]">
          {t.practice.adSoft}
        </p>
      ) : null}
      <p className="text-sm leading-normal text-muted">{t.practice.scoreNot}</p>
      <p className="text-sm leading-normal text-muted">{t.practice.testHint}</p>
      <div className="flex flex-col gap-3">
        <Button className="w-full sm:w-auto" size="lg" disabled={busy} onClick={() => void continueToTest()}>
          {busy ? t.practice.loadingAd : place === "after" ? t.practice.score : t.practice.continue}
          {busy ? null : <ArrowRight />}
        </Button>
        {theory ? (
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <Link to="/theory/$slug" params={{ slug: theory.slug }}>
              {t.practice.openTheory}
            </Link>
          </Button>
        ) : null}
        <Link
          to="/practice/$slug"
          params={{ slug }}
          className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg"
        >
          {t.practice.back}
        </Link>
      </div>
    </div>
  );
}
