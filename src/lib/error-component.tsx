import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";
import { errorCopy } from "@/lib/i18n";
import { deviceLocale, isLocale, type Locale } from "@/lib/locale";

function storedLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const raw = window.localStorage.getItem("mind-atlas-locale");
    const locale = raw ? (JSON.parse(raw) as { state?: { locale?: string } }).state?.locale : undefined;
    if (isLocale(locale)) return locale;
  } catch {
    /* ignore broken storage */
  }
  return deviceLocale();
}

export function AppErrorComponent({ error }: ErrorComponentProps) {
  const t = errorCopy(storedLocale());
  const detail = error instanceof Error && error.message ? error.message : t.body;
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-bg px-6 text-center text-fg">
      <span className="text-muted" aria-hidden="true">
        <TriangleAlert className="size-10" strokeWidth={1.5} />
      </span>
      <h1 className="font-serif text-lg font-medium">{t.title}</h1>
      <p className="max-w-md text-sm break-words text-muted">{detail}</p>
    </main>
  );
}
