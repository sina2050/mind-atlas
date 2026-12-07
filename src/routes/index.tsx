import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Dumbbell } from "lucide-react";
import { ContentIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  gardnerIntelligences,
  TOTAL_THEORY,
  getTheory,
  theoryPages,
} from "@/lib/content";
import { useClientReady, useProgress } from "@/lib/progress";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { localizePage } from "@/lib/localize";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const ready = useClientReady();
  const locale = useLocaleValue();
  const t = copy(locale);
  const read = useProgress((s) => s.read);
  const lastSlug = useProgress((s) => s.lastSlug);
  const visibleRead = ready ? read : [];
  const last = ready && lastSlug ? getTheory(lastSlug) : undefined;
  const firstUnread = theoryPages.find((p) => !visibleRead.includes(p.slug)) ?? theoryPages[0];
  const pct = Math.round((visibleRead.length / TOTAL_THEORY) * 100);
  const continuePage = last ?? firstUnread;

  return (
    <div className="flex flex-col gap-10">
      <section className="pt-2">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.home.kicker}</p>
        <h1 className="mt-3 font-serif text-4xl font-medium leading-tight tracking-tight text-fg sm:text-5xl">
          {t.home.title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-normal text-muted">{t.home.lede}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link to="/theory/$slug" params={{ slug: continuePage.slug }}>
              {visibleRead.length ? t.home.continue : t.home.start}
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/practice">{t.home.practice}</Link>
          </Button>
        </div>
        <Link
          to="/practice/$slug/$level/$mode"
          params={{ slug: "linguistic", level: "easy", mode: "drills" }}
          className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-fg"
        >
          {t.home.trainEasy}
          <ArrowRight className="size-4" />
        </Link>
      </section>

      <section className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.home.reading}</p>
            <p className="mt-1 font-serif text-2xl font-medium tabular-nums text-fg">
              {visibleRead.length}
              <span className="text-muted"> / {TOTAL_THEORY}</span>
            </p>
          </div>
          <p className="text-sm text-muted tabular-nums">{pct}% {t.home.ofAtlas}</p>
        </div>
        <Progress value={pct} className="mt-4" />
        <p className="mt-3 text-sm leading-normal text-muted">{t.home.readingNote}</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <Link
          to="/theory"
          className="group flex flex-col rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)]"
        >
          <BookOpen className="size-5 text-accent" strokeWidth={1.5} />
          <h2 className="mt-4 font-serif text-2xl font-medium tracking-tight">{t.nav.theory}</h2>
          <p className="mt-2 flex-1 text-sm leading-normal text-muted">{t.home.theoryCard}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fg">
            {t.home.theoryEnter}
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </Link>
        <Link
          to="/practice"
          className="group flex flex-col rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)]"
        >
          <Dumbbell className="size-5 text-accent" strokeWidth={1.5} />
          <h2 className="mt-4 font-serif text-2xl font-medium tracking-tight">{t.nav.practice}</h2>
          <p className="mt-2 flex-1 text-sm leading-normal text-muted">{t.home.practiceCard}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fg">
            {t.home.practiceEnter}
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </section>

      <section>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-serif text-2xl font-medium tracking-tight">{t.home.nine}</h2>
          <Badge>Gardner</Badge>
        </div>
        <p className="mt-2 text-sm text-muted">{t.home.nineHint}</p>
        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {gardnerIntelligences.map((raw) => {
            const item = localizePage(raw, locale);
            const short =
              locale === "hr" ? item.title : item.title.replace(" intelligence", "");
            return (
            <li key={item.slug}>
              <Link
                to="/theory/$slug"
                params={{ slug: item.slug }}
                className="flex min-h-14 items-center gap-3 rounded-lg bg-surface px-3 py-3 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface-2 text-accent">
                  <ContentIcon name={item.icon} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-medium text-fg">{short}</span>
                  <span className="block truncate text-xs text-muted">{item.tagline}</span>
                </span>
              </Link>
            </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
