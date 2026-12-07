import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TestInterstitial } from "@/components/test-interstitial";
import { copy, type Copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { localizePack, localizeTrack } from "@/lib/localize";
import { getPractice } from "@/lib/content";
import { getPack } from "@/lib/practice";
import { seededShuffle, type Level, type Mode, type Question } from "@/lib/practice/types";
import { useProgress } from "@/lib/progress";
import { trackNote } from "@/lib/track-notes";
import { cn } from "@/lib/utils";

export function QuizSession({
  slug,
  level,
  mode,
}: {
  slug: string;
  level: Level;
  mode: Mode;
}) {
  const locale = useLocaleValue();
  const t = copy(locale);
  const rawPack = getPack(slug)!;
  const pack = localizePack(rawPack, locale);
  const track = localizeTrack(getPractice(slug)!, locale);
  const note = trackNote(slug, locale);
  const isDrill = mode === "drills";
  const saveScore = useProgress((s) => s.saveScore);

  const [shuffleSeed, setShuffleSeed] = useState(() => Date.now());
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [showAd, setShowAd] = useState(() => !isDrill);
  const [postAd, setPostAd] = useState(false);

  const questions = useMemo(() => {
    const src = pack[level]?.[mode] ?? pack.foundation[mode];
    if (isDrill) return src;
    return seededShuffle(src, shuffleSeed);
  }, [pack, level, mode, isDrill, shuffleSeed]);

  const question = questions[index]!;
  const total = questions.length;
  const pct = Math.round(((done ? total : index) / total) * 100);

  const result = useMemo(() => {
    if (!done) return null;
    const correct = questions.filter((q) => answers[q.id] === q.correct).length;
    return { correct, total: questions.length };
  }, [done, answers, questions]);

  function reset(nextSeed: number) {
    setShuffleSeed(nextSeed);
    setIndex(0);
    setPicked(null);
    setLocked(false);
    setAnswers({});
    setDone(false);
    setShowAd(!isDrill);
    setPostAd(false);
  }

  function commit(choiceId: string) {
    const nextAnswers = { ...answers, [question.id]: choiceId };
    setAnswers(nextAnswers);
    if (isDrill) {
      setLocked(true);
      return;
    }
    advance(nextAnswers, index);
  }

  function advance(nextAnswers: Record<string, string>, from: number) {
    if (from + 1 >= questions.length) {
      const correct = questions.filter((q) => nextAnswers[q.id] === q.correct).length;
      saveScore(slug, level, mode, correct, questions.length);
      if (isDrill) setDone(true);
      else setPostAd(true);
      return;
    }
    setIndex(from + 1);
    setPicked(null);
    setLocked(false);
  }

  if (showAd) {
    return <TestInterstitial slug={slug} level={level} place="before" onContinue={() => setShowAd(false)} />;
  }

  if (postAd) {
    return (
      <TestInterstitial
        slug={slug}
        level={level}
        place="after"
        onContinue={() => {
          setPostAd(false);
          setDone(true);
        }}
      />
    );
  }

  if (done && result) {
    return (
      <Results
        slug={slug}
        title={track?.title ?? slug}
        level={level}
        mode={mode}
        questions={questions}
        answers={answers}
        correct={result.correct}
        total={result.total}
        onRetry={() => reset((shuffleSeed + 0x9e3779b9) >>> 0 || 1)}
        labels={t}
      />
    );
  }

  const selected = locked ? answers[question.id] : picked;
  const showKey = isDrill && locked;

  return (
    <div className="flex flex-col gap-6">
      <header>
        <Link
          to="/practice/$slug"
          params={{ slug }}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-fg"
        >
          <ArrowLeft className="size-4" />
          {track?.title ?? "Track"}
        </Link>
        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            {t.levels[level]} · {isDrill ? t.practice.roomPractice : t.practice.roomTest}
          </p>
          <p className="font-mono text-xs tabular-nums text-muted">
            {index + 1} / {total}
          </p>
        </div>
        <Progress value={pct} className="mt-2" />
        <p className="mt-3 text-sm leading-normal text-muted">
          {isDrill ? t.practice.transfer : t.practice.scoredAtEnd}
        </p>
        {note?.ethics ? <p className="mt-2 text-sm leading-normal text-muted">{t.practice.ethics}</p> : null}
      </header>

      <h1 className="font-serif text-xl font-medium leading-snug tracking-tight text-fg sm:text-2xl">
        {question.prompt}
      </h1>

      <ul className="flex flex-col gap-2" role="listbox" aria-label={t.practice.answers}>
        {question.choices.map((choice) => {
          const isPicked = selected === choice.id;
          const isRight = choice.id === question.correct;
          const state = !showKey
            ? isPicked
              ? "picked"
              : "idle"
            : isRight
              ? "right"
              : isPicked
                ? "wrong"
                : "idle";
          return (
            <li key={choice.id}>
              <button
                type="button"
                role="option"
                aria-selected={isPicked}
                disabled={locked}
                onClick={() => setPicked(choice.id)}
                className={cn(
                  "flex min-h-14 w-full items-start gap-3 rounded-lg px-3 py-3 text-left text-sm leading-normal text-fg shadow-[var(--shadow-border)] transition-[box-shadow,background-color] duration-150",
                  state === "idle" && "bg-surface hover:shadow-[var(--shadow-border-hover)]",
                  state === "picked" && "bg-surface-2 shadow-[0_0_0_1px_var(--color-fg)]",
                  state === "right" && "bg-surface-2 shadow-[0_0_0_1px_var(--color-accent)]",
                  state === "wrong" && "bg-surface opacity-70",
                  locked && "cursor-default",
                )}
              >
                <span className="mt-0.5 w-4 shrink-0 font-mono text-xs uppercase text-muted">
                  {choice.id}
                </span>
                <span>{choice.text}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {showKey ? (
        <aside className="rounded-xl bg-surface p-4 shadow-[var(--shadow-border)]">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            {answers[question.id] === question.correct ? t.practice.right : t.practice.wrong}
          </p>
          <p className="mt-2 text-sm leading-normal text-fg">{question.explain}</p>
        </aside>
      ) : null}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        {!locked ? (
          <Button
            className="w-full sm:w-auto"
            size={picked ? "lg" : "default"}
            disabled={!picked}
            onClick={() => picked && commit(picked)}
          >
            {isDrill ? t.practice.check : t.practice.lock}
            <ArrowRight />
          </Button>
        ) : (
          <Button className="w-full sm:w-auto" size="lg" onClick={() => advance(answers, index)}>
            {index + 1 >= total ? t.practice.score : t.practice.next}
            <ArrowRight />
          </Button>
        )}
        {!locked && !picked ? <p className="text-sm text-muted">{t.practice.pickFirst}</p> : null}
      </div>
    </div>
  );
}

function Results({
  slug,
  title,
  level,
  mode,
  questions,
  answers,
  correct,
  total,
  onRetry,
  labels,
}: {
  slug: string;
  title: string;
  level: Level;
  mode: Mode;
  questions: Question[];
  answers: Record<string, string>;
  correct: number;
  total: number;
  onRetry: () => void;
  labels: Copy;
}) {
  const t = labels;
  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="text-xs font-medium uppercase tracking-wider text-muted">
          {t.levels[level]} · {mode === "drills" ? t.practice.roomPractice : t.practice.roomTest}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight">{title}</h1>
        <p className="mt-4 font-serif text-5xl font-medium tabular-nums tracking-tight text-fg">
          {correct}
          <span className="text-2xl text-muted"> / {total}</span>
        </p>
        <p className="mt-2 text-sm text-muted">{t.practice.correct}</p>
        {mode === "test" ? <p className="mt-3 max-w-xl text-sm leading-normal text-muted">{t.practice.scoreNot}</p> : null}
        <p className="mt-2 max-w-xl text-sm leading-normal text-muted">{t.practice.transfer}</p>
      </header>

      <ol className="flex flex-col gap-3">
        {questions.map((q, i) => {
          const ok = answers[q.id] === q.correct;
          const yours = q.choices.find((c) => c.id === answers[q.id]);
          const right = q.choices.find((c) => c.id === q.correct);
          return (
            <li key={q.id} className="rounded-xl bg-surface p-4 shadow-[var(--shadow-border)]">
              <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted">
                <span className="font-mono tabular-nums">{i + 1}</span>
                {ok ? (
                  <span className="inline-flex items-center gap-1 text-accent">
                    <Check className="size-3.5" strokeWidth={2.5} />
                    {t.practice.right}
                  </span>
                ) : (
                  <span>{t.practice.incorrect}</span>
                )}
              </p>
              <p className="mt-2 text-sm leading-normal text-fg">{q.prompt}</p>
              {!ok ? (
                <p className="mt-2 text-sm text-muted">
                  {t.practice.yours}: {yours?.text ?? "—"}
                  <span className="mt-1 block text-fg">{t.practice.answer}: {right?.text}</span>
                </p>
              ) : null}
              <p className="mt-2 text-sm leading-normal text-muted">{q.explain}</p>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={onRetry}>{t.practice.again}</Button>
        <Button asChild variant="outline">
          <Link to="/practice/$slug" params={{ slug }}>
            {t.practice.back}
          </Link>
        </Button>
      </div>
    </div>
  );
}
