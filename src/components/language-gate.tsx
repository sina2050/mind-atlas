import { AtlasMark } from "@/components/atlas-mark";
import { copy } from "@/lib/i18n";
import { useLocale, useLocaleValue, type Locale } from "@/lib/locale";

const ORDER: Locale[] = ["hr", "en", "de", "es"];

export function LanguageGate() {
  const setLocale = useLocale((s) => s.setLocale);
  const t = copy(useLocaleValue()).gate;
  const labels: Record<Locale, string> = { hr: t.hr, en: t.en, de: t.de, es: t.es };

  return (
    <div className="fixed inset-x-0 bottom-0 top-[calc(7.25rem+env(safe-area-inset-top))] z-40 flex items-center justify-center overflow-y-auto bg-bg px-5 py-6">
      <div className="w-full max-w-md">
        <AtlasMark className="size-9 text-accent" />
        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-muted">{t.kicker}</p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-fg">{t.title}</h1>
        <p className="mt-3 text-base leading-normal text-muted">{t.lede}</p>
        <div className="mt-8 flex flex-col gap-3">
          {ORDER.map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => setLocale(locale)}
              className="flex min-h-14 items-center rounded-xl bg-surface px-4 py-3 text-left font-medium text-fg shadow-[var(--shadow-border)]"
            >
              {labels[locale]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
