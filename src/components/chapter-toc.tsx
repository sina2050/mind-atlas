import { useEffect, useState } from "react";
import { List } from "lucide-react";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; text: string };

export function ChapterToc({ label, items }: { label: string; items: TocItem[] }) {
  const [current, setCurrent] = useState(items[0]?.id ?? "");
  const [open, setOpen] = useState(false);

  const signature = items.map((item) => item.id).join("|");

  useEffect(() => {
    const root = document.getElementById("main");
    const heads = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node != null);
    if (!heads.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const id = visible[0]?.target.id;
        if (id) setCurrent(id);
      },
      { root: root instanceof Element ? root : null, rootMargin: "-8% 0px -65% 0px", threshold: [0, 1] },
    );
    for (const head of heads) io.observe(head);
    return () => io.disconnect();
    // signature tracks the heading ids for this chapter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setCurrent(id);
    setOpen(false);
  }

  if (items.length < 2) return null;

  return (
    <>
      <nav aria-label={label} className="rounded-xl bg-surface p-3 shadow-[var(--shadow-border)]">
        <p className="px-2 text-xs font-medium uppercase tracking-wider text-muted">{label}</p>
        <ol className="mt-1">
          {items.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  jump(item.id);
                }}
                aria-current={current === item.id ? "true" : undefined}
                className={cn(
                  "flex min-h-12 items-start gap-2.5 rounded-md px-2 py-2.5 text-sm leading-snug break-words",
                  current === item.id ? "bg-surface-2 text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className="mt-0.5 w-5 shrink-0 font-mono text-xs tabular-nums text-subtle">{index + 1}</span>
                <span>{item.text}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40">
        <div className="mx-auto flex max-w-3xl flex-col items-end gap-2 px-4">
          {open ? (
            <nav
              aria-label={label}
              className="pointer-events-auto max-h-64 w-full max-w-sm overflow-y-auto rounded-xl bg-surface p-2 shadow-[var(--shadow-border)]"
            >
              <ol>
                {items.map((item, index) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => jump(item.id)}
                      aria-current={current === item.id ? "true" : undefined}
                      className={cn(
                        "flex min-h-12 w-full items-start gap-2.5 rounded-md px-2 py-2.5 text-left text-sm leading-snug break-words",
                        current === item.id ? "bg-surface-2 text-fg" : "text-muted",
                      )}
                    >
                      <span className="mt-0.5 w-5 shrink-0 font-mono text-xs tabular-nums text-subtle">
                        {index + 1}
                      </span>
                      <span>{item.text}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-accent-fg shadow-[var(--shadow-border)]"
          >
            <List className="size-4" strokeWidth={1.75} />
            {label}
          </button>
        </div>
      </div>
    </>
  );
}
