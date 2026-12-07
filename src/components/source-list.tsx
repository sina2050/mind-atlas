import type { Locale } from "@/lib/locale";

const SOURCES = [
  {
    href: "https://doi.org/10.1016/j.intell.2005.09.004",
    en: "Visser, Ashton & Vernon (2006). Beyond g.",
    hr: "Visser, Ashton i Vernon (2006). Beyond g.",
    de: "Visser, Ashton und Vernon (2006). Beyond g.",
    es: "Visser, Ashton y Vernon (2006). Beyond g.",
  },
  {
    href: "https://doi.org/10.1207/s15326985ep4104_1",
    en: "Waterhouse (2006). A critical review of multiple intelligences.",
    hr: "Waterhouse (2006). Kritički pregled višestrukih inteligencija.",
    de: "Waterhouse (2006). Eine kritische Übersicht zu multiplen Intelligenzen.",
    es: "Waterhouse (2006). Una revisión crítica de las inteligencias múltiples.",
  },
  {
    href: "https://doi.org/10.1037/1528-3542.3.1.97",
    en: "Mayer, Salovey, Caruso & Sitarenios (2003). MSCEIT V2.0.",
    hr: "Mayer, Salovey, Caruso i Sitarenios (2003). MSCEIT V2.0.",
    de: "Mayer, Salovey, Caruso und Sitarenios (2003). MSCEIT V2.0.",
    es: "Mayer, Salovey, Caruso y Sitarenios (2003). MSCEIT V2.0.",
  },
] as const;

export function SourceList({ locale }: { locale: Locale }) {
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {SOURCES.map((source) => (
        <li key={source.href}>
          <a
            href={source.href}
            target="_blank"
            rel="noreferrer"
            className="text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
          >
            {source[locale]}
          </a>
        </li>
      ))}
    </ul>
  );
}
