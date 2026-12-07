import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { WorkedExample } from "@/lib/content";
import { copy } from "@/lib/i18n";
import { useLocaleValue } from "@/lib/locale";
import { cn } from "@/lib/utils";

export function WorkedExampleCard({ example }: { example: WorkedExample }) {
  const t = copy(useLocaleValue()).theory;
  const [open, setOpen] = useState(false);
  return (
    <section className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6">
      <p className="text-xs font-medium uppercase tracking-wider text-muted">{t.example}</p>
      <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-fg">{example.title}</h3>
      <p className="mt-4 text-base leading-normal text-fg">{example.prompt}</p>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-5 flex h-11 w-full items-center justify-between rounded-md bg-surface-2 px-4 text-sm font-medium text-fg"
        aria-expanded={open}
      >
        {open ? t.hideAnswer : t.showAnswer}
        <ChevronDown
          className={cn(
            "size-4 text-muted transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? (
        <p className="mt-4 text-sm leading-normal text-fg">{example.answer}</p>
      ) : null}
    </section>
  );
}
