"use client";

import { GraduationCap, House, Mail, Menu, Route, UserRound, X } from "lucide-react";
import { useState } from "react";
import { useActiveSection } from "./useActiveSection";
import { SECTIONS, type Section } from "@/lib/chapters";

const ICONS = { inicio: House, perfiles: UserRound, recorrido: Route, formacion: GraduationCap, contacto: Mail };

/** Menú vertical de secciones: fijo a la izquierda; en celular se abre desde un botón abajo a la derecha para no tapar el texto. */
export default function SectionNav({ label, items }: { label: string; items: { id: Section; label: string }[] }) {
  const active = useActiveSection(SECTIONS);
  const [open, setOpen] = useState(false);

  return (
    <nav
      aria-label={label}
      className="fixed bottom-4 right-4 z-30 flex flex-col gap-1 rounded-full border border-line bg-bg p-1.5 shadow-lg lg:bottom-auto lg:left-5 lg:right-auto lg:top-1/2 lg:-translate-y-1/2"
    >
      <ul id="secciones" className={`${open ? "flex" : "hidden"} flex-col gap-1 lg:flex`}>
        {items.map((item) => {
          const Icon = ICONS[item.id];
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                onClick={() => setOpen(false)}
                className="group relative grid size-11 place-items-center rounded-full text-soft transition-colors duration-300 hover:bg-panel hover:text-ink aria-[current]:bg-brand aria-[current]:text-brand-ink"
              >
                <Icon aria-hidden className="size-5" />
                <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-bg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 lg:pointer-events-none lg:left-full lg:right-auto lg:ml-3 lg:mr-0 lg:opacity-0">
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls="secciones"
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 cursor-pointer place-items-center rounded-full lg:hidden"
      >
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </button>
    </nav>
  );
}
