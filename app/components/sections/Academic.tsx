"use client";

import Image from "next/image";
import { ReactNode, useState } from "react";
import { ArrowUpRight, BadgeCheck, Check, ChevronDown, GraduationCap } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import {
  CERTIFICATIONS,
  DEGREE,
  LINKEDIN_CREDENTIALS_URL,
  SPECIALIZATIONS,
} from "@/lib/academic";
import { Credential } from "@/types";

/** Cuántas especializaciones se muestran en móvil antes de "Ver más". */
const MOBILE_VISIBLE = 4;

/* ── Piezas compartidas ───────────────────────────────────────────── */

const panelBase =
  "relative overflow-hidden rounded-[1.75rem] glass border border-astronaut-500/10 dark:border-white/10";

function Eyebrow({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] font-bold tabular-nums text-cerulean-blue-600 dark:text-cerulean-blue-400">
        {index}
      </span>
      <span className="h-px w-6 bg-astronaut-500/30 dark:bg-white/20" />
      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-astronaut-800 dark:text-astronaut-100">
        {children}
      </span>
    </div>
  );
}

/* ── Grado (pieza principal) ──────────────────────────────────────── */

function DegreePanel() {
  const { language, t } = useLanguage();
  const conferred = DEGREE.status === "conferred";

  return (
    <article
      className={`${panelBase} flex flex-col items-center px-6 py-8 text-center sm:px-10 sm:py-10 lg:col-span-5 lg:self-center`}
    >
      {/* filo superior, halo y marca de agua */}
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cerulean-blue-500/70 to-transparent" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cerulean-blue-500/10 blur-3xl dark:bg-cerulean-blue-400/10" />
      <GraduationCap
        aria-hidden
        strokeWidth={0.75}
        className="pointer-events-none absolute -bottom-10 -right-10 h-52 w-52 -rotate-12 text-astronaut-500/[0.05] dark:text-white/[0.035]"
      />

      <Eyebrow index="01">{t("academic.degree")}</Eyebrow>

      <div className="relative mt-7 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-black/5">
        <Image
          src={DEGREE.logo}
          alt={DEGREE.institution}
          width={480}
          height={105}
          className="h-7 w-auto sm:h-8"
        />
      </div>

      <p className="relative mt-8 text-xs font-medium uppercase tracking-[0.22em] text-astronaut-500 dark:text-astronaut-300 sm:text-sm">
        {DEGREE.level[language]}
      </p>
      <h3 className="relative mt-3 max-w-[16ch] text-[1.9rem] font-black leading-[1.04] tracking-tight text-astronaut-950 dark:text-white sm:text-[2.4rem]">
        {DEGREE.field[language]}
      </h3>
      <div className="relative mt-5 h-[3px] w-12 rounded-full bg-gradient-to-r from-astronaut-600 to-cerulean-blue-500" />

      <span className="relative mt-6 inline-flex items-center gap-1.5 rounded-full border border-cerulean-blue-500/25 bg-cerulean-blue-500/10 px-3 py-1 text-[11px] font-semibold text-cerulean-blue-700 dark:text-cerulean-blue-300">
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
        {t(conferred ? "academic.status.conferred" : "academic.status.inProgress")}
        {DEGREE.year && <span className="tabular-nums opacity-70">· {DEGREE.year}</span>}
      </span>

      <dl className="relative mt-8 grid w-full grid-cols-2 divide-x divide-astronaut-500/10 border-t border-astronaut-500/10 pt-6 dark:divide-white/10 dark:border-white/10">
        <div className="px-2">
          <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-astronaut-400 dark:text-astronaut-300/60">
            {t("academic.degree.institutionLabel")}
          </dt>
          <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-astronaut-900 dark:text-astronaut-100">
            {DEGREE.institution}
          </dd>
        </div>
        <div className="px-2">
          <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-astronaut-400 dark:text-astronaut-300/60">
            {t("academic.degree.levelLabel")}
          </dt>
          <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-astronaut-900 dark:text-astronaut-100">
            {t("academic.degree.caption")}
          </dd>
        </div>
      </dl>
    </article>
  );
}

/* ── Línea de tiempo de credenciales ──────────────────────────────── */

interface TimelineProps {
  items: Credential[];
  variant: "specialization" | "certification";
  /** En móvil, oculta los elementos a partir de este índice. */
  collapseFrom?: number;
}

function Timeline({ items, variant, collapseFrom }: TimelineProps) {
  const { language, t } = useLanguage();
  const isCert = variant === "certification";

  return (
    <ol className="relative mt-5">
      {/* riel */}
      <span
        aria-hidden
        className="absolute bottom-6 left-[53.5px] top-6 w-px sm:left-[65.5px] bg-gradient-to-b from-cerulean-blue-500/50 via-astronaut-500/20 to-astronaut-500/5 dark:from-cerulean-blue-400/50 dark:via-white/10 dark:to-white/5"
      />

      {items.map((item, i) => {
        const startsYear = i === 0 || items[i - 1].year !== item.year;
        const hiddenOnMobile = collapseFrom !== undefined && i >= collapseFrom;
        const title = item.title[language];

        return (
          <li
            key={`${item.issuer}-${item.title.en}`}
            className={`grid-cols-[36px_20px_1fr] gap-x-2 sm:grid-cols-[44px_20px_1fr] sm:gap-x-3 ${hiddenOnMobile ? "hidden sm:grid" : "grid"} ${
              startsYear && i > 0 ? "mt-3" : ""
            }`}
          >
            {/* año (solo al iniciar cada año) */}
            <span
              className={`pt-[13px] text-right text-xs font-bold tabular-nums ${
                startsYear
                  ? "text-astronaut-700 dark:text-astronaut-100"
                  : "invisible"
              }`}
            >
              {item.year}
            </span>

            {/* nodo */}
            <span className="relative flex justify-center">
              {startsYear ? (
                <span
                  className={`mt-[15px] h-[11px] w-[11px] rounded-full ring-[2.5px] ring-white dark:ring-[#0d1424] ${
                    isCert
                      ? "bg-gradient-to-br from-cerulean-blue-500 to-astronaut-600"
                      : "bg-cerulean-blue-500 dark:bg-cerulean-blue-400"
                  } shadow-[0_0_0_4px_rgba(14,165,233,0.12)]`}
                />
              ) : (
                <span className="mt-[18px] h-[5px] w-[5px] rounded-full bg-astronaut-400/60 dark:bg-white/30" />
              )}
            </span>

            {/* enlace */}
            <a
              href={item.url ?? LINKEDIN_CREDENTIALS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("academic.verify.itemLabel")} ${title} — ${item.issuer}`}
              className="group -mx-1 flex min-w-0 items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-astronaut-500/[0.06] focus-visible:bg-astronaut-500/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cerulean-blue-500/60 dark:hover:bg-white/[0.04]"
            >
              <span className="min-w-0 md:flex md:flex-1 md:items-baseline md:justify-between md:gap-4">
                <span className="block text-[15px] font-semibold leading-snug md:min-w-0 md:flex-1 text-astronaut-950 transition-colors group-hover:text-cerulean-blue-700 dark:text-white dark:group-hover:text-cerulean-blue-300">
                  {isCert ? (
                    <>
                      {title.slice(0, title.lastIndexOf(" ") + 1)}
                      {/* el sello viaja siempre junto a la última palabra */}
                      <span className="whitespace-nowrap">
                        {title.slice(title.lastIndexOf(" ") + 1)}
                        <BadgeCheck
                          aria-hidden
                          className="ml-1.5 inline-block h-4 w-4 align-[-3px] text-cerulean-blue-600 dark:text-cerulean-blue-400"
                        />
                      </span>
                    </>
                  ) : (
                    title
                  )}
                </span>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-astronaut-500 dark:text-astronaut-300/70 md:mt-0 md:shrink-0 md:text-right">
                  {item.issuer}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="mt-[3px] h-4 w-4 shrink-0 text-astronaut-400/70 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cerulean-blue-600 dark:text-white/30 dark:group-hover:text-cerulean-blue-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
              />
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/* ── Paneles ──────────────────────────────────────────────────────── */

interface CredentialPanelProps {
  index: string;
  title: string;
  caption: string;
  items: Credential[];
  variant: "specialization" | "certification";
  collapsible?: boolean;
  footer?: ReactNode;
}

function CredentialPanel({
  index,
  title,
  caption,
  items,
  variant,
  collapsible,
  footer,
}: CredentialPanelProps) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const isCert = variant === "certification";
  const canCollapse = collapsible && items.length > MOBILE_VISIBLE;
  const hiddenCount = items.length - MOBILE_VISIBLE;

  return (
    <section
      className={`${panelBase} px-3 py-6 sm:p-8 ${
        isCert
          ? "bg-gradient-to-br from-cerulean-blue-500/[0.07] via-transparent to-astronaut-500/[0.06]"
          : ""
      }`}
    >
      {isCert && (
        <div className="pointer-events-none absolute inset-y-6 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-cerulean-blue-500 to-astronaut-600" />
      )}

      <header className="flex items-start justify-between gap-4 px-3 sm:px-0">
        <div>
          <Eyebrow index={index}>{title}</Eyebrow>
          <p className="mt-1.5 pl-[3.25rem] text-xs text-astronaut-500/90 dark:text-astronaut-300/70">
            {caption}
          </p>
        </div>
        <span className="text-[11px] font-bold tabular-nums text-astronaut-400 dark:text-astronaut-300/60">
          {String(items.length).padStart(2, "0")}
        </span>
      </header>

      <Timeline
        items={items}
        variant={variant}
        collapseFrom={canCollapse && !expanded ? MOBILE_VISIBLE : undefined}
      />

      {canCollapse && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mx-auto mt-4 flex items-center gap-1.5 rounded-full border border-astronaut-500/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-astronaut-700 transition-colors active:bg-astronaut-500/10 dark:border-white/15 dark:text-astronaut-100 sm:hidden"
        >
          {expanded ? t("academic.showLess") : t("academic.showMore").replace("{n}", String(hiddenCount))}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}

      {footer}
    </section>
  );
}

function CredentialsFooter() {
  const { t } = useLanguage();
  return (
    <div className="mt-5 flex flex-col items-start gap-3 border-t border-astronaut-500/10 px-3 pt-5 dark:border-white/[0.07] sm:flex-row sm:items-center sm:justify-between sm:px-0">
      <p className="text-xs text-astronaut-500 dark:text-astronaut-300/70">
        {t("academic.verify.note")}
      </p>
      <a
        href={LINKEDIN_CREDENTIALS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-astronaut-600 to-cerulean-blue-600 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm transition-all hover:shadow-glow-cerulean"
      >
        {t("academic.verify.cta")}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </div>
  );
}

/* ── Sección ──────────────────────────────────────────────────────── */

export default function Academic() {
  const { t } = useLanguage();

  return (
    <section id="formacion" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-center text-5xl font-black uppercase leading-none tracking-tighter text-astronaut-800 dark:text-astronaut-100 md:mb-20 md:text-7xl">
          {t("academic.title")}
        </h2>

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
          <DegreePanel />

          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-7">
            <CredentialPanel
              index="02"
              variant="specialization"
              title={t("academic.specializations")}
              caption={t("academic.specializations.caption")}
              items={SPECIALIZATIONS}
              collapsible
            />
            <CredentialPanel
              index="03"
              variant="certification"
              title={t("academic.certifications")}
              caption={t("academic.certifications.caption")}
              items={CERTIFICATIONS}
              footer={<CredentialsFooter />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
