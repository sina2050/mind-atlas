import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { ContentIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { theoryPages, TOTAL_THEORY } from "@/lib/content";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { localizePage } from "@/lib/localize";
import { useClientReady, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/theory/")({ component: TheoryIndex });

function TheoryIndex() {
  const ready = useClientReady();
  const locale = useLocaleValue();
  const t = copy(locale);
  const read = useProgress((s) => s.read);
  const visibleRead = ready ? read : [];
  const pct = Math.round((visibleRead.length / TOTAL_THEORY) * 100);

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.theory.kicker}</p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight">{t.theory.title}</h1>
        <p className="mt-3 max-w-xl text-base leading-normal text-muted">{t.theory.lede}</p>
        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs text-muted">
            <span>
              {visibleRead.length} / {TOTAL_THEORY} {t.theory.ofRead}
            </span>
            <span className="tabular-nums">{pct}%</span>
          </div>
          <Progress value={pct} />
        </div>
      </header>

      <ol className="flex flex-col gap-2">
        {theoryPages.map((raw) => {
          const page = localizePage(raw, locale);
          const done = visibleRead.includes(page.slug);
          return (
            <li key={page.slug}>
              <Link
                to="/theory/$slug"
                params={{ slug: page.slug }}
                className="flex min-h-16 items-start gap-3 rounded-xl bg-surface px-3 py-3 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)] sm:px-4"
              >
                <span className="mt-0.5 w-8 shrink-0 font-mono text-xs tabular-nums text-muted">
                  {page.number}
                </span>
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-surface-2 text-accent">
                  <ContentIcon name={page.icon} className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-fg">{page.title}</span>
                    {page.kind === "intelligence" ? (
                      <Badge>{t.theory.modality}</Badge>
                    ) : (
                      <Badge variant="outline">{page.eyebrow}</Badge>
                    )}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{page.tagline}</span>
                  <span className="mt-1 block text-xs text-subtle">{page.minutes} {t.theory.min}</span>
                </span>
                <span
                  className={cn(
                    "mt-1 flex size-6 shrink-0 items-center justify-center rounded-full",
                    done ? "bg-accent text-accent-fg" : "text-subtle shadow-[var(--shadow-border)]",
                  )}
                  aria-label={done ? t.theory.read : t.theory.unread}
                >
                  {done ? <Check className="size-3.5" strokeWidth={2.5} /> : null}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
