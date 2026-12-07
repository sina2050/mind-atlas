import type { ReactNode } from "react";
import type { Locale } from "@/lib/locale";

const COPY = {
  en: {
    chc: "A sketch of the hierarchy. g on top, broad abilities under it. Not the full CHC list.",
    gardner: "Eight pedagogical rooms, plus one candidate Gardner still will not promote.",
    sternberg: "Three skills inside one theory. Not three IQs.",
    emotional: "Four branches, in that order. Ability, not mood and not niceness.",
    g: "g",
    gf: "Gf fluid",
    gc: "Gc learned",
    gv: "Gv space",
    gsm: "Gsm memory",
    candidate: "existential · candidate",
    perceive: "Perceive",
    use: "Use",
    understand: "Understand",
    manage: "Manage",
    analytic: "Analytic",
    creative: "Creative",
    practical: "Practical",
  },
  hr: {
    chc: "Skica hijerarhije. g gore, široke sposobnosti ispod. Nije cijeli CHC popis.",
    gardner: "Osam pedagoških soba, plus kandidat kojeg Gardner i dalje ne promiče.",
    sternberg: "Tri vještine u jednoj teoriji. Nisu tri IQ-a.",
    emotional: "Četiri grane, tim redom. Sposobnost, ne raspoloženje i ne ljubaznost.",
    g: "g",
    gf: "Gf fluidna",
    gc: "Gc naučena",
    gv: "Gv prostor",
    gsm: "Gsm pamćenje",
    candidate: "egzistencijalna · kandidat",
    perceive: "Opažaj",
    use: "Koristi",
    understand: "Razumij",
    manage: "Upravljaj",
    analytic: "Analitička",
    creative: "Kreativna",
    practical: "Praktična",
  },
  de: {
    chc: "Eine Skizze der Hierarchie. g oben, breite Fähigkeiten darunter. Nicht die volle CHC-Liste.",
    gardner: "Acht pädagogische Räume, plus ein Kandidat, den Gardner noch nicht befördert.",
    sternberg: "Drei Fertigkeiten in einer Theorie. Nicht drei IQs.",
    emotional: "Vier Zweige, in dieser Reihenfolge. Fähigkeit, nicht Stimmung und nicht Nettigkeit.",
    g: "g",
    gf: "Gf fluid",
    gc: "Gc gelernt",
    gv: "Gv Raum",
    gsm: "Gsm Gedächtnis",
    candidate: "existenziell · Kandidat",
    perceive: "Wahrnehmen",
    use: "Nutzen",
    understand: "Verstehen",
    manage: "Steuern",
    analytic: "Analytisch",
    creative: "Kreativ",
    practical: "Praktisch",
  },
  es: {
    chc: "Un esquema de la jerarquía. g arriba, aptitudes amplias debajo. No es la lista CHC completa.",
    gardner: "Ocho salas pedagógicas, más un candidato que Gardner sigue sin promover.",
    sternberg: "Tres destrezas dentro de una teoría. No tres CI.",
    emotional: "Cuatro ramas, en ese orden. Habilidad, no estado de ánimo ni amabilidad.",
    g: "g",
    gf: "Gf fluida",
    gc: "Gc aprendida",
    gv: "Gv espacio",
    gsm: "Gsm memoria",
    candidate: "existencial · candidata",
    perceive: "Percibe",
    use: "Usa",
    understand: "Comprende",
    manage: "Gestiona",
    analytic: "Analítica",
    creative: "Creativa",
    practical: "Práctica",
  },
} as const;

export function FrameworkFigure({ slug, locale }: { slug: string; locale: Locale }) {
  const t = COPY[locale];
  if (slug === "chc") return <Figure caption={t.chc}><Chc t={t} /></Figure>;
  if (slug === "gardner") return <Figure caption={t.gardner}><Gardner label={t.candidate} /></Figure>;
  if (slug === "sternberg") return <Figure caption={t.sternberg}><Triangle a={t.analytic} b={t.creative} c={t.practical} /></Figure>;
  if (slug === "emotional") {
    return <Figure caption={t.emotional}><Branches items={[t.perceive, t.use, t.understand, t.manage]} /></Figure>;
  }
  return null;
}

function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="rounded-xl bg-surface p-4 shadow-[var(--shadow-border)]">
      {children}
      <figcaption className="mt-3 text-sm leading-normal text-muted">{caption}</figcaption>
    </figure>
  );
}

function Chc({ t }: { t: (typeof COPY)[Locale] }) {
  const broad = [t.gf, t.gc, t.gv, t.gsm];
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="rounded-md bg-surface-2 px-4 py-2 font-serif text-lg text-fg">{t.g}</span>
      <span className="h-4 w-px bg-border" />
      <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
        {broad.map((label) => (
          <span key={label} className="rounded-md bg-surface-2 px-2 py-2 text-center text-xs text-fg">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function Gardner({ label }: { label: string }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} className="h-8 rounded-md bg-surface-2" />
      ))}
      <span className="col-span-3 rounded-md border border-dashed border-border px-2 py-2 text-center text-xs text-muted">
        {label}
      </span>
    </div>
  );
}

function Triangle({ a, b, c }: { a: string; b: string; c: string }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <span className="col-span-2 rounded-md bg-surface-2 px-3 py-3 text-center text-sm text-fg">{a}</span>
      <span className="rounded-md bg-surface-2 px-3 py-3 text-center text-sm text-fg">{b}</span>
      <span className="rounded-md bg-surface-2 px-3 py-3 text-center text-sm text-fg">{c}</span>
    </div>
  );
}

function Branches({ items }: { items: readonly string[] }) {
  return (
    <ol className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-3 rounded-md bg-surface-2 px-3 py-2 text-sm text-fg">
          <span className="font-mono text-xs text-muted">{i + 1}</span>
          {item}
        </li>
      ))}
    </ol>
  );
}
