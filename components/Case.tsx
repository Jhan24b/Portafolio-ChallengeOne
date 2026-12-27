import Diagram from "./Diagram";
import { type CaseStudy, type Lang, UI } from "@/lib/content";

export default function Case({ data, lang }: { data: CaseStudy; lang: Lang }) {
  const story = [
    [UI.challenge, data.challenge],
    [UI.work, data.work],
    [UI.outcome, data.outcome],
  ] as const;

  return (
    <article id={data.id} className="border-t border-line py-12 md:py-16">
      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-8">
        <h3 className="max-w-[24ch] text-2xl font-bold leading-tight md:text-4xl">{data.title[lang]}</h3>
        {data.sample || data.unconfirmed ? (
          <p className="shrink-0 self-start rounded bg-sample-bg px-3 py-1 font-medium text-sample-ink">
            {(data.sample ? UI.sampleCase : UI.unconfirmed)[lang]}
          </p>
        ) : (
          <p className="shrink-0 font-medium text-brand">{UI.status[data.status][lang]}</p>
        )}
      </div>

      <div className="mt-8">
        <Diagram id={data.id} lang={lang} />
      </div>

      <dl className="mt-10 grid gap-6 md:grid-cols-3 md:gap-10">
        {story.map(([label, text]) => (
          <div key={label.en}>
            <dt className="font-bold">{label[lang]}</dt>
            <dd className="mt-1 leading-relaxed text-soft">{text[lang]}</dd>
          </div>
        ))}
      </dl>

      {data.metrics.length > 0 && (
        <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.metrics.map((m) => (
            <li key={m.label.en}>
              <span className="block font-display text-4xl font-bold tabular-nums">{m.value[lang]}</span>
              <span className="mt-1 block text-soft">{m.label[lang]}</span>
              {m.sample && (
                <span className="mt-2 inline-block rounded bg-sample-bg px-2 py-0.5 text-sm font-medium text-sample-ink">
                  {UI.sample[lang]}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        {data.tools.length > 0 && <p className="text-soft">{data.tools.join(", ")}</p>}
        {data.repo && (
          <a href={data.repo} className="font-medium text-brand underline underline-offset-4">
            {UI.code[lang]}
          </a>
        )}
      </div>
    </article>
  );
}
