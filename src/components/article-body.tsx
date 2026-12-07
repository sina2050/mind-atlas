import type { ContentBlock } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ArticleBody({
  blocks,
  className,
}: {
  blocks: ContentBlock[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {blocks.map((block, i) => {
        if (block.type === "p") {
          return (
            <p key={i} className="text-base leading-normal text-fg">
              {block.text}
            </p>
          );
        }
        if (block.type === "h") {
          return (
            <h2
              key={i}
              id={`s-${i}`}
              className="mt-3 scroll-mt-4 font-serif text-xl font-medium leading-snug tracking-tight break-words text-fg"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={i} className="flex flex-col gap-2.5 pl-0">
              {block.items.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 text-base leading-normal text-fg before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={i}
              className="border-l-2 border-accent/50 pl-4 font-serif text-lg leading-snug text-fg"
            >
              {block.text}
              {block.cite ? (
                <footer className="mt-2 font-sans text-sm text-muted">— {block.cite}</footer>
              ) : null}
            </blockquote>
          );
        }
        if (block.type === "callout") {
          return (
            <aside
              key={i}
              className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                {block.title}
              </p>
              <p className="mt-2 text-sm leading-normal text-fg">{block.text}</p>
            </aside>
          );
        }
        return (
          <div key={i} className="overflow-x-auto rounded-xl bg-surface p-2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted">
                  {block.headers.map((h) => (
                    <th key={h} className="px-3 py-2 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={ri} className="border-b border-border last:border-0">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2 align-top text-fg">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
