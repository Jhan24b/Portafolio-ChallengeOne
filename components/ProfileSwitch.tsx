"use client";

import { useActiveSection } from "./useActiveSection";
import { CHAPTERS, SECTIONS, type Chapter } from "@/lib/chapters";

/**
 * Selector horizontal bajo la portada: salta a cada perfil y marca el que se está
 * leyendo. Al bajar queda a la vista, hasta que termina la historia.
 */
export default function ProfileSwitch({ label, items }: { label: string; items: { chapter: Chapter; short: string; name: string }[] }) {
  const chapter = useActiveSection(CHAPTERS);
  // En la portada vuelve a señalar el primer capítulo.
  const active = useActiveSection(SECTIONS) === "inicio" ? CHAPTERS[0] : chapter;
  return (
    <nav
      aria-label={label}
      className="sticky top-2 z-30 mx-auto flex w-fit rounded-full border border-line bg-panel p-1"
    >
      {items.map((item) => (
        <a
          key={item.chapter}
          href={`#${item.chapter}`}
          aria-current={active === item.chapter ? "true" : undefined}
          className="flex min-h-10 items-center rounded-full px-5 font-medium text-soft transition-colors duration-300 hover:text-ink aria-[current]:bg-brand aria-[current]:text-brand-ink"
        >
          <span className="md:hidden">{item.short}</span>
          <span className="hidden md:inline">{item.name}</span>
        </a>
      ))}
    </nav>
  );
}
