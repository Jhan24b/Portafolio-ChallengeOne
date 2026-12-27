"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ label }: { label: string }) {
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
    };
    const button = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--reveal-x", `${button.left + button.width / 2}px`);
    root.style.setProperty("--reveal-y", `${button.top + button.height / 2}px`);
    if (document.startViewTransition) document.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Sin almacenamiento disponible, el modo dura hasta recargar.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-panel"
    >
      <Moon aria-hidden className="size-5 dark:hidden" />
      <Sun aria-hidden className="hidden size-5 dark:block" />
    </button>
  );
}
