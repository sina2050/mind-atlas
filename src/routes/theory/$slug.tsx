import { useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Dumbbell } from "lucide-react";
import { ArticleBody } from "@/components/article-body";
import { ChapterToc } from "@/components/chapter-toc";
import { FrameworkFigure } from "@/components/framework-figure";
import { SourceList } from "@/components/source-list";
import { ContentIcon } from "@/components/icons";
import { WorkedExampleCard } from "@/components/worked-example";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getTheory, neighbors } from "@/lib/content";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { localizePage } from "@/lib/localize";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/theory/$slug")({
  component: TheoryArticle,
});

function TheoryArticle() {
  const { slug } = Route.useParams();
  const raw = getTheory(slug);
  if (!raw) throw notFound();
  const locale = useLocaleValue();
  const t = copy(locale);
  const page = localizePage(raw, locale);

  const markRead = useProgress((s) => s.markRead);
  const setLast = useProgress((s) => s.setLast);
  const neigh = neighbors(page.slug);
  const prev = neigh.prev ? localizePage(neigh.prev, locale) : undefined;
  const next = neigh.next ? localizePage(neigh.next, locale) : undefined;

  useEffect(() => {
    setLast(page.slug);
    const timer = window.setTimeout(() => markRead(page.slug), 4000);
    return () => window.clearTimeout(timer);
  }, [page.slug, markRead, setLast]);

  return (
    <article className="flex flex-col gap-8">
      <header>
        <Link
          to="/theory"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-fg"
        >
          <ArrowLeft className="size-4" />
          {t.theory.all}
        </Link>
        <div className="mt-4 flex items-center gap-2">
          <Badge variant="outline">{page.eyebrow}</Badge>
          <span className="font-mono text-xs tabular-nums text-muted">{page.minutes} {t.theory.min}</span>
        </div>
        <div className="mt-4 flex items-start gap-3">
          <span className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface text-accent shadow-[var(--shadow-border)]">
            <ContentIcon name={page.icon} className="size-5" />
          </span>
          <h1 className="min-w-0 font-serif text-3xl font-medium leading-tight tracking-tight break-words sm:text-4xl">
            {page.title}
          </h1>
        </div>
        <p className="mt-4 max-w-xl text-base leading-normal text-muted">{page.tagline}</p>
      </header>

      <FrameworkFigure slug={page.slug} locale={locale} />

      {page.body.some((block) => block.type === "h") ? (
        <ChapterToc
          label={t.theory.contents}
          items={page.body.flatMap((block, i) =>
            block.type === "h" ? [{ id: `s-${i}`, text: block.text }] : [],
          )}
        />
      ) : null}

      {page.operations.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {page.operations.map((op) => (
            <li key={op}>
              <Badge>{op}</Badge>
            </li>
          ))}
        </ul>
      ) : null}

      {page.neural || page.professions ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {page.neural ? (
            <section className="rounded-xl bg-surface p-4 shadow-[var(--shadow-border)]">
              <h2 className="text-xs font-medium uppercase tracking-wider text-muted">
                {t.theory.neural}
              </h2>
              <ul className="mt-3 flex flex-col gap-1.5 text-sm leading-normal text-fg">
                {page.neural.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {page.professions ? (
            <section className="rounded-xl bg-surface p-4 shadow-[var(--shadow-border)]">
              <h2 className="text-xs font-medium uppercase tracking-wider text-muted">
                {t.theory.professions}
              </h2>
              <ul className="mt-3 flex flex-col gap-1.5 text-sm leading-normal text-fg">
                {page.professions.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}

      <ArticleBody blocks={page.body} />

      {page.slug === "debate" ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-medium tracking-tight">{t.about.sourcesTitle}</h2>
          <SourceList locale={locale} />
        </section>
      ) : null}

      {page.example ? <WorkedExampleCard example={page.example} /> : null}

      {page.practiceSlug ? (
        <Link
          to="/practice/$slug"
          params={{ slug: page.practiceSlug }}
          className="flex items-center justify-between gap-3 rounded-xl bg-surface p-4 shadow-[var(--shadow-border)]"
        >
          <span className="flex items-center gap-3">
            <Dumbbell className="size-5 text-accent" strokeWidth={1.5} />
            <span>
              <span className="block text-xs uppercase tracking-wider text-muted">{t.theory.track}</span>
              <span className="font-medium text-fg">{t.theory.openDrills}</span>
            </span>
          </span>
          <ArrowRight className="size-4 text-muted" />
        </Link>
      ) : null}

      <nav className="grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
        {prev ? (
          <Button asChild variant="outline" className="h-auto justify-start py-3">
            <Link to="/theory/$slug" params={{ slug: prev.slug }}>
              <ArrowLeft className="size-4 shrink-0" />
              <span className="min-w-0 text-left">
                <span className="block text-xs font-normal text-muted">{t.theory.prev}</span>
                <span className="block truncate">{prev.title}</span>
              </span>
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild variant="secondary" className="h-auto justify-end py-3 sm:col-start-2">
            <Link to="/theory/$slug" params={{ slug: next.slug }}>
              <span className="min-w-0 text-right">
                <span className="block text-xs font-normal text-muted">{t.theory.next}</span>
                <span className="block truncate">{next.title}</span>
              </span>
              <ArrowRight className="size-4 shrink-0" />
            </Link>
          </Button>
        ) : null}
      </nav>
    </article>
  );
}
