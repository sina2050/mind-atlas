import { createFileRoute, Link } from "@tanstack/react-router";
import { privacyCopy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";

export const Route = createFileRoute("/privacy")({ component: Privacy });

function Privacy() {
  const t = privacyCopy(useLocaleValue());
  return (
    <article className="flex flex-col gap-6 text-base leading-normal text-fg">
      <header>
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.kicker}</p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight">{t.title}</h1>
        <p className="mt-3 text-sm text-muted">{t.updated}</p>
      </header>

      <p className="text-muted">{t.intro}</p>

      <section className="flex flex-col gap-2">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.device}</h2>
        <p>{t.deviceBody}</p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.ads}</h2>
        <p>
          {t.adsBodyBefore}{" "}
          <a className="underline" href="https://policies.google.com/privacy" rel="noreferrer">
            {t.adsLink}
          </a>
          .
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.children}</h2>
        <p>{t.childrenBody}</p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-serif text-xl font-medium tracking-tight">{t.contact}</h2>
        <p>
          <a className="underline" href="mailto:sina2050@gmail.com">
            sina2050@gmail.com
          </a>
        </p>
      </section>

      <p className="text-sm text-muted">
        <Link to="/about" className="underline">
          {t.aboutLink}
        </Link>
      </p>
    </article>
  );
}
