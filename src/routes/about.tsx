import { createFileRoute, Link } from "@tanstack/react-router";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SourceList } from "@/components/source-list";

export const Route = createFileRoute("/about")({ component: About });

function About() {
  const locale = useLocaleValue();
  const t = copy(locale).about;
  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.kicker}</p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight">{t.title}</h1>
        <p className="mt-3 max-w-xl text-base leading-normal text-muted">{t.lede}</p>
      </header>

      <section className="flex flex-col gap-4 text-base leading-normal text-fg">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.what}</h2>
        <p>{t.whatBody}</p>
        <p>{t.practiceBody}</p>
      </section>

      <Separator />

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.glossTitle}</h2>
        <p className="text-base leading-normal text-fg">{t.glossBody}</p>
      </section>

      <Separator />

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.sourcesTitle}</h2>
        <SourceList locale={locale} />
      </section>

      <Separator />

      <section className="flex flex-col gap-4 text-base leading-normal text-fg">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.note}</h2>
        <p>{t.noteBody}</p>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link to="/theory">{t.library}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/practice">{t.tracks}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/privacy">{t.privacy}</Link>
        </Button>
      </div>
    </div>
  );
}
