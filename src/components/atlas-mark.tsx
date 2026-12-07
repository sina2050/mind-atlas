import { cn } from "@/lib/utils";

export function AtlasMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("text-accent", className)}
      fill="none"
      aria-hidden
    >
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.25" />
      <ellipse cx="16" cy="16" rx="5.5" ry="13" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M3.5 16h25M16 3.2c3.8 4.2 5.8 8.6 5.8 12.8S19.8 24.6 16 28.8C12.2 24.6 10.2 20.2 10.2 16S12.2 7.4 16 3.2z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}
