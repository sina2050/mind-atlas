import { useEffect, type ReactNode } from "react";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { BookOpen, Dumbbell, House, Info, Moon, Sun } from "lucide-react";
import { AtlasMark } from "@/components/atlas-mark";
import { LanguageGate } from "@/components/language-gate";
import { TEXT_STEPS, useAppearance, useResolvedTheme } from "@/lib/appearance";
import { copy, skipLabel } from "@/lib/i18n";
import { useLocale, useLocaleValue, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

const LANGS = [
  ["hr", "HR"],
  ["en", "EN"],
  ["de", "DE"],
  ["es", "ES"],
] as const;

function logicalParent(path: string): string {
  if (path.startsWith("/practice/") && path.split("/").length > 3) {
    const parts = path.split("/");
    return `/practice/${parts[2]}`;
  }
  if (path.startsWith("/practice/")) return "/practice";
  if (path.startsWith("/theory/")) return "/theory";
  if (path.startsWith("/privacy")) return "/about";
  return "/";
}

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locale = useLocale((s) => s.locale);
  const chosen = useLocale((s) => s.chosen);
  const hydrated = useLocale((s) => s.hydrated);
  const setLocale = useLocale((s) => s.setLocale);
  const step = useAppearance((s) => s.step);
  const setTheme = useAppearance((s) => s.setTheme);
  const setStep = useAppearance((s) => s.setStep);
  const resolved = useResolvedTheme();
  const active = useLocaleValue();
  const shown: Locale = locale === "hr" || locale === "en" || locale === "de" || locale === "es" ? locale : active;
  const t = copy(active);

  useEffect(() => {
    document.documentElement.lang = shown;
  }, [shown]);

  useEffect(() => {
    window.__mindAtlasHardwareBack = () => {
      const path = window.location.pathname;
      if (path === "/" || path === "") {
        window.MindAtlasAds?.exit?.();
        return;
      }
      if (window.history.length > 1) {
        router.history.back();
        return;
      }
      router.history.push(logicalParent(path));
    };
    return () => {
      delete window.__mindAtlasHardwareBack;
    };
  }, [router]);

  const NAV = [
    { to: "/", label: t.nav.home, icon: House, match: (p: string) => p === "/" },
    { to: "/theory", label: t.nav.theory, icon: BookOpen, match: (p: string) => p.startsWith("/theory") },
    { to: "/practice", label: t.nav.practice, icon: Dumbbell, match: (p: string) => p.startsWith("/practice") },
    { to: "/about", label: t.nav.about, icon: Info, match: (p: string) => p.startsWith("/about") },
  ] as const;

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-bg text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg"
      >
        {skipLabel(active)}
      </a>
      <header className="z-50 shrink-0 border-b border-border bg-bg/90 pt-[env(safe-area-inset-top)] backdrop-blur-sm">
        <div className="mx-auto flex min-h-14 max-w-3xl items-center gap-2 px-4 py-1">
          <Link to="/" className="flex min-w-0 items-center gap-2.5 text-fg">
            <AtlasMark className="size-7" />
            <span className="truncate font-serif text-lg font-medium tracking-tight">Mind Atlas</span>
          </Link>
          <div className="ml-auto flex rounded-lg bg-surface p-0.5 shadow-[var(--shadow-border)]">
            {LANGS.map(([value, label]) => (
              <LangChip key={value} current={shown} value={value} label={label} onPick={setLocale} />
            ))}
          </div>
        </div>
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 pb-2">
          <button
            type="button"
            onClick={() => setTheme(resolved === "light" ? "dark" : "light")}
            aria-label={resolved === "light" ? t.appearance.switchToDark : t.appearance.switchToLight}
            className="inline-flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg bg-surface px-3 text-sm font-medium text-fg shadow-[var(--shadow-border)]"
          >
            {resolved === "light" ? <Sun className="size-4 shrink-0" /> : <Moon className="size-4 shrink-0" />}
            <span className="truncate">{resolved === "light" ? t.appearance.light : t.appearance.dark}</span>
          </button>
          <div
            className="flex shrink-0 items-center rounded-lg bg-surface p-0.5 shadow-[var(--shadow-border)]"
            role="group"
            aria-label={t.appearance.textSize}
          >
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              disabled={step === 0}
              aria-label={t.appearance.smaller}
              className="inline-flex size-12 items-center justify-center rounded-md text-base font-medium text-fg disabled:opacity-40"
            >
              A−
            </button>
            <span className="w-6 text-center font-serif leading-none text-fg" aria-hidden="true" style={{ fontSize: `${13 + step}px` }}>
              A
            </span>
            <span className="sr-only">
              {step + 1} / {TEXT_STEPS}
            </span>
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              disabled={step === TEXT_STEPS - 1}
              aria-label={t.appearance.larger}
              className="inline-flex size-12 items-center justify-center rounded-md text-base font-medium text-fg disabled:opacity-40"
            >
              A+
            </button>
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto min-h-0 w-full max-w-3xl flex-1 overflow-y-auto px-4 py-6">
        {children}
      </main>
      {hydrated && chosen === false ? <LanguageGate /> : null}
      <nav
        aria-label="Primary"
        className="z-30 shrink-0 border-t border-border bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-4">
          {NAV.map((item) => {
            const activeNav = item.match(pathname);
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-center text-[11px] font-medium leading-tight tracking-wide break-words",
                    activeNav ? "text-fg" : "text-muted",
                  )}
                >
                  <Icon className="size-5" strokeWidth={activeNav ? 2 : 1.5} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

declare global {
  interface Window {
    __mindAtlasHardwareBack?: () => void;
    __mindAtlasAdDone?: (status: string) => void;
    MindAtlasAds?: { show?: (name: string) => void; exit?: () => void };
  }
}

function LangChip({
  current,
  value,
  label,
  onPick,
}: {
  current: Locale;
  value: Locale;
  label: string;
  onPick: (locale: Locale) => void;
}) {
  const on = current === value;
  return (
    <button
      type="button"
      onClick={() => onPick(value)}
      className={cn(
        "inline-flex size-12 items-center justify-center rounded-md text-xs font-medium",
        on ? "bg-surface-2 text-fg" : "text-muted",
      )}
    >
      {label}
    </button>
  );
}