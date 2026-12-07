import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { ContentIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { getPractice, getTheory } from "@/lib/content";
import { getLevelPack, getPack, LEVELS, type Level } from "@/lib/practice";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { localizeTrack } from "@/lib/localize";
import { trackNote } from "@/lib/track-notes";
import { useClientReady, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/practice/$slug/")({
  component: TrackHub,
});

function TrackHub() {
  const { slug } = Route.useParams();
  const ready = useClientReady();
  const locale = useLocaleValue();
  const t = copy(locale);
  const scores = useProgress((s) => s.scores);
  const [level, setLevel] = useState<Level>("easy");
  const rawTrack = getPractice(slug);
  const pack = getPack(slug);
  if (!rawTrack || !pack) throw notFound();
  const track = localizeTrack(rawTrack, locale);
  const theory = getTheory(track.theorySlug);
  const levelPack = getLevelPack(pack, level);

  const drillN = levelPack.drills.length;
  const testN = levelPack.test.length;
  const drillScore = ready ? scores[`${slug}:${level}:drills`] : undefined;
  const testScore = ready ? scores[`${slug}:${level}:test`] : undefined;
  const note = trackNote(slug, locale);

  return (
    <div className="flex flex-col gap-8">
      <header>
        <Link
          to="/practice"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-fg"
        >
          <ArrowLeft className="size-4" />
          {t.practice.all}
        </Link>
        <div className="mt-4 flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-lg bg-surface text-accent shadow-[var(--shadow-border)]">
            <ContentIcon name={track.icon} className="size-6" />
          </span>
          <div className="min-w-0">
            <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight break-words">{track.title}</h1>
            <p className="mt-1 text-sm leading-snug break-words text-muted">{track.tagline}</p>
          </div>
        </div>
      </header>

      {note?.flag ? (
        <p className="rounded-xl bg-surface px-4 py-3 text-sm leading-normal text-fg shadow-[var(--shadow-border)]">
          {t.practice[note.flag]}
        </p>
      ) : null}

      <p className="text-sm leading-normal text-muted">
        <span className="font-medium text-fg">{t.practice.chc}. </span>
        {note?.chc}
      </p>

      {note?.ethics ? <p className="text-sm leading-normal text-muted">{t.practice.ethics}</p> : null}

      <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface p-1.5 shadow-[var(--shadow-border)]">
        {LEVELS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLevel(l)}
            className={cn(
              "min-h-12 rounded-lg px-1 text-xs font-medium leading-tight break-words sm:text-sm",
              level === l ? "bg-surface-2 text-fg" : "text-muted hover:text-fg",
            )}
          >
            {t.levels[l]}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-3">
        <RoomCard
          eyebrow={t.practice.roomPractice}
          title={`${drillN} ${t.practice.drills}`}
          hint={t.practice.drillHint}
          score={drillScore}
          to="/practice/$slug/$level/$mode"
          params={{ slug, level, mode: "drills" }}
          action={t.practice.startDrills}
          lastLabel={t.practice.last}
          correctLabel={t.practice.correct}
          noneLabel={t.practice.none}
        />
        <RoomCard
          eyebrow={t.practice.roomTest}
          title={`${testN} ${t.practice.questions}`}
          hint={t.practice.testHint}
          score={testScore}
          to="/practice/$slug/$level/$mode"
          params={{ slug, level, mode: "test" }}
          action={t.practice.startTest}
          lastLabel={t.practice.last}
          correctLabel={t.practice.correct}
          noneLabel={t.practice.none}
        />
      </section>

      <section className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.practice.train}</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {track.planned.map((item) => (
            <li
              key={item}
              className="relative pl-5 text-sm leading-normal text-fg before:absolute before:left-0 before:top-[0.55em] before:size-1.5 before:rounded-full before:bg-accent"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      {theory ? (
        <Button asChild variant="outline">
          <Link to="/theory/$slug" params={{ slug: theory.slug }}>
            <BookOpen className="size-4" />
            {t.practice.theory}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      ) : null}
    </div>
  );
}

function RoomCard({
  eyebrow,
  title,
  hint,
  score,
  to,
  params,
  action,
  lastLabel,
  correctLabel,
  noneLabel,
}: {
  eyebrow: string;
  title: string;
  hint: string;
  score?: { correct: number; total: number };
  to: "/practice/$slug/$level/$mode";
  params: { slug: string; level: string; mode: string };
  action: string;
  lastLabel: string;
  correctLabel: string;
  noneLabel: string;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{eyebrow}</p>
        <p className="mt-1 font-medium text-fg">{title}</p>
        <p className="mt-1 text-sm text-subtle">{hint}</p>
        {score ? (
          <p className="mt-1 font-mono text-sm tabular-nums text-muted">
            {lastLabel}: {score.correct} / {score.total} {correctLabel}
          </p>
        ) : (
          <p className="mt-1 text-sm text-subtle">{noneLabel}</p>
        )}
      </div>
      <Button asChild size="lg" className="w-full sm:w-auto">
        <Link to={to} params={params}>
          {action}
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
