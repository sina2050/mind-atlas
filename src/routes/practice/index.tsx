import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ContentIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRACTICE_GROUPS, practiceTracks } from "@/lib/content";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { localizeTrack } from "@/lib/localize";
import { useClientReady, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/practice/")({ component: PracticeIndex });

function PracticeIndex() {
  const ready = useClientReady();
  const locale = useLocaleValue();
  const t = copy(locale);
  const scores = useProgress((s) => s.scores);
  const firstVisit = ready && !Object.keys(scores).some((key) => key.endsWith(":drills"));

  return (
    <div className="flex flex-col gap-10">
      <header>
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.practice.kicker}</p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight">{t.practice.title}</h1>
        <p className="mt-3 max-w-xl text-base leading-normal text-muted">{t.practice.lede}</p>
        <p className="mt-3 max-w-xl text-sm leading-normal text-muted">{t.practice.lens}</p>
      </header>

      <aside className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.practice.bannerTitle}</p>
        <p className="mt-2 text-sm leading-normal text-fg">{t.practice.bannerBody}</p>
        <p className="mt-2 text-sm leading-normal text-muted">{t.practice.transfer}</p>
      </aside>

      {firstVisit ? (
        <section className="flex flex-col gap-3 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.practice.startHere}</p>
          <h2 className="font-serif text-2xl font-medium leading-snug tracking-tight break-words text-fg">
            {t.practice.startHereBody}
          </h2>
          <p className="text-sm leading-normal text-muted">{t.practice.startHereHow}</p>
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link to="/practice/$slug/$level/$mode" params={{ slug: "linguistic", level: "easy", mode: "drills" }}>
              {t.practice.startHereAction}
              <ArrowRight />
            </Link>
          </Button>
        </section>
      ) : null}

      {PRACTICE_GROUPS.map((group) => {
        const label = t.groups[group.id];
        const tracks = practiceTracks.filter((raw) => raw.group === group.id).map((raw) => localizeTrack(raw, locale));
        return (
          <section key={group.id}>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-serif text-2xl font-medium tracking-tight">{label.title}</h2>
              <Badge variant="outline">{tracks.length}</Badge>
            </div>
            <p className="mt-1 text-sm text-muted">{label.deck}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {tracks.map((track) => {
                const e = ready ? scores[`${track.slug}:easy:test`] : undefined;
                const f = ready ? scores[`${track.slug}:foundation:test`] : undefined;
                const a = ready ? scores[`${track.slug}:advanced:test`] : undefined;
                const any = e || f || a;
                return (
                  <li key={track.slug}>
                    <Link
                      to="/practice/$slug"
                      params={{ slug: track.slug }}
                      className="group flex min-h-16 items-center gap-3 rounded-xl bg-surface px-3 py-3 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)] sm:px-4"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface-2 text-accent">
                        <ContentIcon name={track.icon} className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-fg">{track.title}</span>
                        <span className="block text-sm leading-snug break-words text-muted">{track.tagline}</span>
                        {any ? (
                          <span className="mt-1 block font-mono text-xs tabular-nums text-subtle">
                            {e ? `E ${e.correct}/${e.total}` : "E —"}
                            {" · "}
                            {f ? `F ${f.correct}/${f.total}` : "F —"}
                            {" · "}
                            {a ? `A ${a.correct}/${a.total}` : "A —"}
                          </span>
                        ) : null}
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-subtle transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
