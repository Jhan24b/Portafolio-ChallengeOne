import { BadgeCheck } from "lucide-react";
import Image from "next/image";
import Case from "@/components/Case";
import Cluster from "@/components/Cluster";
import LanguageLink from "@/components/LanguageLink";
import ProfileSwitch from "@/components/ProfileSwitch";
import SectionNav from "@/components/SectionNav";
import SloganScene from "@/components/SloganScene";
import ThemeToggle from "@/components/ThemeToggle";
import {
  AI_LEVEL,
  CAPABILITIES,
  CASES,
  CERTIFICATION,
  DEGREE,
  JOURNEY,
  type Lang,
  LINKS,
  PATH,
  PROFILE,
  PROFILES,
  type Profile,
  SECTORS,
  SKILLS,
  SLOGAN,
  STORY,
  UI,
  WEB_PROJECTS,
  YEARS,
  pendingSamples,
} from "@/lib/content";

const wrap = "mx-auto w-full max-w-6xl px-5 md:px-8 lg:max-xl:pl-24";
const primary =
  "inline-flex min-h-12 items-center rounded-full bg-brand px-6 font-medium text-brand-ink transition-opacity hover:opacity-85";
const textLink = "font-medium text-brand underline underline-offset-4";
const title = "text-3xl font-extrabold tracking-tight md:text-5xl";

function CertificationLink() {
  return (
    <a
      href={CERTIFICATION.url}
      className="inline-flex items-center gap-3 rounded-2xl border border-line bg-panel py-2.5 pl-3 pr-5 transition-colors hover:border-brand"
    >
      <BadgeCheck aria-hidden className="size-8 shrink-0 text-brand" />
      <span className="font-bold leading-snug">
        {CERTIFICATION.name}, {CERTIFICATION.year}
      </span>
    </a>
  );
}

/** Frase que abre un capítulo y lo une con el anterior. */
function Bridge({ children }: { children: string }) {
  return (
    <p className="bridge border-t border-line pb-14 pt-20 font-display text-4xl font-extrabold leading-tight tracking-tight text-brand text-balance md:pb-20 md:pt-32 md:text-6xl">
      {children}
    </p>
  );
}

function PanelHeader({ id, lang, children }: { id: Profile; lang: Lang; children?: React.ReactNode }) {
  const profile = PROFILES.find((p) => p.id === id)!;
  return (
    <div className="mb-12 grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div>
        <h2 className={title}>{profile.name[lang]}</h2>
        <p className="mt-3 text-xl font-medium text-brand">
          {YEARS[id][lang]} {UI.ofExperience[lang]}
          {id === "ai" && `, ${AI_LEVEL[lang].toLowerCase()}`}
        </p>
      </div>
      <div className="space-y-5">
        <p className="text-lg leading-relaxed text-soft">{profile.intro[lang]}</p>
        <p className="font-medium">{profile.tools.join(", ")}</p>
        {children}
      </div>
    </div>
  );
}

function Cases({ area, lang }: { area: Profile; lang: Lang }) {
  return CASES.filter((c) => c.area === area).map((c) => <Case key={c.id} data={c} lang={lang} />);
}

function DataPanel({ lang }: { lang: Lang }) {
  return (
    <>
      <PanelHeader id="data" lang={lang}>
        <CertificationLink />
      </PanelHeader>
      <dl className="mb-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((c) => (
          <div key={c.title.en}>
            <dt className="font-display text-xl font-bold">{c.title[lang]}</dt>
            <dd className="mt-1 leading-relaxed text-soft">{c.detail[lang]}</dd>
          </div>
        ))}
      </dl>
      <Cases area="data" lang={lang} />
    </>
  );
}

function AiPanel({ lang }: { lang: Lang }) {
  return (
    <>
      <PanelHeader id="ai" lang={lang} />
      <Cases area="ai" lang={lang} />
    </>
  );
}

function SoftwarePanel({ lang }: { lang: Lang }) {
  return (
    <>
      <PanelHeader id="software" lang={lang} />
      <ul className="grid gap-x-6 gap-y-10 pb-20 sm:grid-cols-2 lg:grid-cols-4">
        {WEB_PROJECTS.map((p) => (
          <li key={p.title.en}>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-panel">
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
                className="object-cover object-top"
              />
            </div>
            <h3 className="mt-4 text-xl font-bold">{p.title[lang]}</h3>
            <p className="text-soft">{p.detail[lang]}</p>
            <p className="mt-2 flex gap-5">
              {p.demo && (
                <a href={p.demo} aria-label={`${UI.demo[lang]}: ${p.title[lang]}`} className={textLink}>
                  {UI.demo[lang]}
                </a>
              )}
              {p.repo && (
                <a href={p.repo} aria-label={`${UI.code[lang]}: ${p.title[lang]}`} className={textLink}>
                  {UI.code[lang]}
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;

  return (
    <>
      <a href="#inicio" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:p-3">
        {UI.skip[lang]}
      </a>

      {pendingSamples().length > 0 && (
        <p className="bg-sample-bg px-5 py-2 text-center text-sm font-medium text-sample-ink">{UI.sampleNotice[lang]}</p>
      )}

      <header className="z-20 md:sticky md:top-0 border-b border-line bg-bg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-5 md:px-8">
          <a href="#inicio" className="font-display font-bold">
            {PROFILE.name}
          </a>
          <div className="flex items-center justify-end">
            <LanguageLink lang={lang} />
            <ThemeToggle label={UI.theme[lang]} />
          </div>
        </div>
      </header>

      <SectionNav
        label={UI.sections[lang]}
        items={[
          { id: "inicio", label: UI.home[lang] },
          { id: "perfiles", label: UI.profiles[lang] },
          { id: "recorrido", label: UI.journey[lang] },
          { id: "formacion", label: UI.education[lang] },
          { id: "contacto", label: UI.contact[lang] },
        ]}
      />

      <main>
        <section id="inicio" className={`${wrap} py-10 lg:pb-8 lg:pt-10`}>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <div className="flex items-center gap-4">
                <Image
                  src="/profile.png"
                  alt={UI.photo[lang]}
                  width={456}
                  height={523}
                  sizes="72px"
                  className="size-18 rounded-full bg-panel object-cover object-[50%_10%]"
                />
                <p>
                  <span className="block font-display text-lg font-bold">{PROFILE.name}</span>
                  <span className="text-brand">{PROFILE.role[lang]}</span>
                </p>
              </div>
              <h1 className="mt-7 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                {PROFILE.headline[lang]}
              </h1>
              <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-soft">{PROFILE.intro[lang]}</p>
              <div className="mt-6">
                <CertificationLink />
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href={LINKS.linkedin} className={primary}>
                  {UI.contactCta[lang]}
                </a>
                <a href="#casos" className={textLink}>
                  {UI.seeCases[lang]}
                </a>
              </div>
            </div>
            <Cluster lang={lang} />
          </div>
        </section>

        <section id="perfiles" className="pt-4">
          <ProfileSwitch
            label={UI.profiles[lang]}
            items={PROFILES.map((p) => ({ chapter: p.chapter, short: p.short[lang], name: p.name[lang] }))}
          />

          <div id="ia" className="-scroll-mt-4 md:-scroll-mt-22">
            <SloganScene lead={STORY.ai[lang]} lines={[SLOGAN[0][lang], SLOGAN[1][lang], SLOGAN[2][lang]]} />
            <div id="casos" className={`${wrap} pt-12 md:pt-20`}>
              <AiPanel lang={lang} />
            </div>
          </div>

          <div id="datos" className={wrap}>
            <Bridge>{STORY.data[lang]}</Bridge>
            <DataPanel lang={lang} />
          </div>

          <div id="software" className={wrap}>
            <Bridge>{STORY.software[lang]}</Bridge>
            <SoftwarePanel lang={lang} />
          </div>
        </section>

        <section id="recorrido" className="bg-panel py-16 md:py-24">
          <div className={wrap}>
            <h2 className={`${title} max-w-[20ch]`}>{UI.journeyTitle[lang]}</h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-0">
              {JOURNEY.map((step, i) => (
                <li key={step.id} className="relative border-l-2 border-brand pl-6 md:border-l-0 md:border-t-2 md:pl-0 md:pr-10 md:pt-7">
                  <span
                    aria-hidden
                    className={`absolute -left-[9px] top-2 size-4 rounded-full border-2 border-brand md:-top-[9px] md:left-0 ${
                      i === JOURNEY.length - 1 ? "bg-brand" : "bg-panel"
                    }`}
                  />
                  <h3 className="text-2xl font-bold">{PROFILES.find((p) => p.id === step.id)!.short[lang]}</h3>
                  <p className="mt-1 font-medium text-brand">{YEARS[step.id][lang]}</p>
                  <p className="mt-2 leading-relaxed text-soft">{step.detail[lang]}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-soft">{UI.overlap[lang]}</p>
            <h3 className="mt-16 text-xl font-bold">{UI.sectors[lang]}</h3>
            <dl className="mt-4 grid gap-6 md:grid-cols-3 md:gap-10">
              {SECTORS.map((s) => (
                <div key={s.title.en} className="border-t border-line pt-4">
                  <dt className="font-medium">{s.title[lang]}</dt>
                  <dd className="text-soft">{s.detail[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="formacion" className={`${wrap} py-16 md:py-24`}>
          <h2 className={title}>{UI.path[lang]}</h2>
          <ol className="mt-10">
            {PATH.map((step) => (
              <li key={step.year} className="grid gap-3 border-t border-line py-6 md:grid-cols-[10rem_1fr] md:gap-10">
                <span className="font-display text-3xl font-extrabold tabular-nums text-brand md:text-4xl">{step.year}</span>
                <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                  {step.items.map((c) => (
                    <li key={c.title.en}>
                      <span className="block font-medium">{c.title[lang]}</span>
                      <span className="text-soft">{c.issuer}</span>
                      {c.exam && <span className="ml-3 font-hand text-brand">{UI.exam[lang]}</span>}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
            <p>
              <span className="block font-display text-xl font-bold">{DEGREE.title[lang]}</span>
              <span className="text-soft">{DEGREE.institution}</span>
            </p>
            <a href={LINKS.credentials} className={textLink}>
              {UI.credentials[lang]}
            </a>
          </div>

          <h2 className="mt-20 text-3xl font-extrabold tracking-tight md:mt-28 md:text-4xl">{UI.skills[lang]}</h2>
          <dl className="mt-10">
            {SKILLS.map((s) => (
              <div key={s.title.en} className="grid gap-3 border-t border-line py-6 md:grid-cols-[18rem_1fr] md:gap-10">
                <dt>
                  <span className="block font-display text-xl font-bold">{s.title[lang]}</span>
                  <span className="text-soft">{s.detail[lang]}</span>
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li key={item.en} className="rounded-full border border-line px-4 py-1.5 font-medium">
                        {item[lang]}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contacto" className="bg-[#1d1f21] py-16 text-[#f1f2f4] md:py-24">
        <div className={wrap}>
          <h2 className="max-w-[20ch] text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {UI.contactTitle[lang]}
          </h2>
          <a
            href={LINKS.linkedin}
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#8fabf0] px-6 font-medium text-[#151617] transition-opacity hover:opacity-85"
          >
            {UI.contactCta[lang]}
          </a>
          <p className="mt-16 flex flex-wrap justify-between gap-4 pb-12 text-[#adb2bb] lg:pb-0">
            <span>© 2026 {PROFILE.name}</span>
            <a href={LINKS.github} className="underline underline-offset-4">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
