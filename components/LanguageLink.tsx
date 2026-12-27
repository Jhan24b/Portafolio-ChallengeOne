"use client";

import type { Lang } from "@/lib/content";

export default function LanguageLink({ lang }: { lang: Lang }) {
  const other: Lang = lang === "es" ? "en" : "es";

  return (
    <a
      href={`/${other}`}
      hrefLang={other}
      lang={other}
      onClick={() => {
        document.cookie = `lang=${other};path=/;max-age=31536000;samesite=lax`;
      }}
      className="grid h-11 place-items-center rounded-full px-3 text-sm font-medium transition-colors hover:bg-panel"
    >
      <span className="hidden md:inline">{other === "es" ? "Español" : "English"}</span>
      <span className="uppercase md:hidden" aria-label={other === "es" ? "Español" : "English"}>
        {other}
      </span>
    </a>
  );
}
