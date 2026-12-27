"use client";

import { useState } from "react";

interface Shape {
  fill: string;
  line: string;
}

interface Arrow {
  line: string;
  head: string;
  flow: string;
}

export interface ClusterDrawing {
  sources: Shape;
  queue: Shape;
  curated: Shape;
  intake: Arrow;
  nodes: { x: number; shape: Shape; input: Arrow; output: Arrow }[];
}

interface Props {
  drawing: ClusterDrawing;
  text: Record<"title" | "label" | "sources" | "queue" | "node" | "curated", string> & { messages: string[] };
}

const HEIGHT = 510;

function ArrowPath({ arrow, active, busy }: { arrow: Arrow; active: boolean; busy?: boolean }) {
  return (
    <g className="transition-opacity duration-500" opacity={active ? 1 : 0.25}>
      <path d={arrow.line} className="sketch-line sketch-arrow" />
      <path d={arrow.head} className="sketch-line sketch-arrow" />
      <path d={arrow.flow} className="flow transition-opacity duration-500" opacity={active ? 1 : 0} />
      {/* Segunda corriente: el trabajo que se hereda de un nodo apagado. */}
      <path d={arrow.flow} className="flow flow-extra transition-opacity duration-500" opacity={active && busy ? 1 : 0} />
    </g>
  );
}

export default function ClusterBoard({ drawing, text }: Props) {
  const [on, setOn] = useState([true, true, true]);
  const active = on.filter(Boolean).length;
  const waiting = [9, 5, 3, 1][active];

  return (
    <section aria-labelledby="cluster-title" className="board rounded-3xl border border-line p-4 md:p-6">
      <h2 id="cluster-title" className="font-hand text-xl text-brand md:text-2xl">
        {text.title}
      </h2>

      <div className="relative mx-auto mt-2 max-w-[30rem]" style={{ aspectRatio: `480 / ${HEIGHT}` }}>
        <svg viewBox={`0 0 480 ${HEIGHT}`} role="img" aria-label={text.label} className="size-full">
          <ArrowPath arrow={drawing.intake} active />
          {drawing.nodes.map((node, i) => (
            <g key={node.x}>
              <ArrowPath arrow={node.input} active={on[i]} busy={active < 3} />
              <ArrowPath arrow={node.output} active={on[i]} busy={active < 3} />
            </g>
          ))}

          <path d={drawing.sources.fill} className="sketch-fill" />
          <path d={drawing.sources.line} className="sketch-line" />
          <text x={240} y={48} textAnchor="middle" className="sketch-label">
            {text.sources}
          </text>

          <path d={drawing.queue.fill} className="sketch-fill" />
          <path d={drawing.queue.line} className="sketch-line" />
          <text x={150} y={157} className="sketch-label">
            {text.queue}
          </text>
          {Array.from({ length: 9 }, (_, i) => (
            <circle
              key={i}
              cx={350 - i * 16}
              cy={151}
              r={5}
              className="fill-flow transition-opacity duration-500"
              style={{ transitionDelay: `${i * 60}ms` }}
              opacity={i < waiting ? 1 : 0}
            />
          ))}

          <path d={drawing.curated.fill} className="sketch-fill sketch-key" />
          <path d={drawing.curated.line} className="sketch-line" />
          <text x={240} y={467} textAnchor="middle" className="sketch-label">
            {text.curated}
          </text>
        </svg>

        {drawing.nodes.map((node, i) => (
          <button
            key={node.x}
            type="button"
            role="switch"
            aria-checked={on[i]}
            aria-label={`${text.node} ${i + 1}`}
            onClick={() => setOn((prev) => prev.map((v, j) => (j === i ? !v : v)))}
            className="group absolute cursor-pointer transition-transform duration-200 hover:-translate-y-1 active:translate-y-0"
            style={{
              left: `${(node.x / 480) * 100}%`,
              top: `${(248 / HEIGHT) * 100}%`,
              width: "25%",
              height: `${(92 / HEIGHT) * 100}%`,
            }}
          >
            <svg viewBox={`${node.x} 248 120 92`} aria-hidden className="absolute inset-0 size-full overflow-visible">
              <path d={node.shape.fill} className={`sketch-fill transition-[fill] duration-500 ${on[i] ? "node-on" : ""}`} />
              <path d={node.shape.line} className="sketch-line" opacity={on[i] ? 1 : 0.45} />
              <text x={node.x + 60} y={285} textAnchor="middle" className="sketch-label">
                {text.node} {i + 1}
              </text>
              <rect x={node.x + 41} y={300} width={38} height={20} rx={10} className={on[i] ? "fill-brand" : "fill-off"} />
              <circle
                cx={node.x + 51}
                cy={310}
                r={7}
                className="fill-bg transition-transform duration-300"
                style={{ transform: `translateX(${on[i] ? 18 : 0}px)` }}
              />
            </svg>
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-3 min-h-14 text-center font-medium">
        {text.messages[active]}
      </p>
    </section>
  );
}
