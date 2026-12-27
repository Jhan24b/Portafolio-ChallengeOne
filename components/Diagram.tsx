import type { CSSProperties } from "react";
import type { Lang } from "@/lib/content";
import { DIAGRAMS, type DiagramId, type DiagramSpec, type Platform } from "@/lib/diagrams";
import { type Box, sketchArrow, sketchShape, wrapLabel } from "@/lib/sketch";

const PLATFORM_WIDTH: Record<Platform, number> = { AWS: 43, Azure: 50, Databricks: 80 };

type Axis = "row" | "column";

/** En "row" las etapas van de izquierda a derecha; en "column", de arriba abajo. */
function layout(spec: DiagramSpec, axis: Axis) {
  const most = Math.max(...spec.stages.map((s) => s.length));
  const hasBack = spec.edges.some((e) => e[2]);
  const boxes = new Map<string, Box>();

  if (axis === "row") {
    const [w, h, step, gap, top] = [140, 66, 215, 22, 34];
    const inner = most * h + (most - 1) * gap;
    spec.stages.forEach((stage, i) => {
      const used = stage.length * h + (stage.length - 1) * gap;
      stage.forEach((n, j) => boxes.set(n.id, { x: 20 + i * step, y: top + (inner - used) / 2 + j * (h + gap), w, h }));
    });
    return { boxes, width: 40 + step * (spec.stages.length - 1) + w, height: top + inner + (hasBack ? 56 : 24) };
  }

  const [w, h, step, gap, top] = [98, 60, 112, 12, 30];
  spec.stages.forEach((stage, i) => {
    const wide = stage.length === 1 ? 150 : w;
    const used = stage.length * wide + (stage.length - 1) * gap;
    stage.forEach((n, j) => boxes.set(n.id, { x: 170 - used / 2 + j * (wide + gap), y: top + i * step, w: wide, h }));
  });
  return { boxes, width: 340, height: top + step * (spec.stages.length - 1) + h + 20 };
}

function connect(a: Box, b: Box, axis: Axis, back: boolean, seed: number) {
  const n = (v: number) => Math.round(v * 10) / 10;
  if (axis === "row") {
    if (back) {
      const [x1, x2, y] = [a.x + a.w / 2, b.x + b.w / 2, a.y + a.h + 5];
      return sketchArrow(`M${x1} ${y} C${x1} ${y + 48} ${x2} ${y + 48} ${x2} ${y}`, [x2, y], "up", seed);
    }
    const [x1, y1, x2, y2] = [a.x + a.w + 6, n(a.y + a.h / 2), b.x - 7, n(b.y + b.h / 2)];
    const m = (x1 + x2) / 2;
    return sketchArrow(`M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`, [x2, y2], "right", seed);
  }
  if (back) {
    const [x, y1, y2] = [a.x + a.w + 5, a.y + a.h / 2, b.y + b.h / 2];
    return sketchArrow(`M${x} ${y1} C${x + 62} ${y1} ${x + 62} ${y2} ${x} ${y2}`, [x, y2], "left", seed);
  }
  const [x1, y1, x2, y2] = [n(a.x + a.w / 2), a.y + a.h + 5, n(b.x + b.w / 2), b.y - 6];
  const m = (y1 + y2) / 2;
  return sketchArrow(`M${x1} ${y1} C${x1} ${m} ${x2} ${m} ${x2} ${y2}`, [x2, y2], "down", seed);
}

function Drawing({ id, lang, axis }: { id: DiagramId; lang: Lang; axis: Axis }) {
  const spec = DIAGRAMS[id];
  const { boxes, width, height } = layout(spec, axis);
  const stageOf = new Map(spec.stages.flatMap((stage, i) => stage.map((n) => [n.id, i] as const)));
  const at = (stage: number) => ({ "--stage": stage }) as CSSProperties;
  const seed = id.length * 7;

  const groups = (spec.groups ?? []).map((g, i) => {
    const inside = spec.stages.slice(g.from, g.to + 1).flat().map((n) => boxes.get(n.id)!);
    const x = Math.min(...inside.map((b) => b.x)) - 13;
    const y = Math.min(...inside.map((b) => b.y)) - 13;
    const box = {
      x,
      y,
      w: Math.max(...inside.map((b) => b.x + b.w)) + 13 - x,
      h: Math.max(...inside.map((b) => b.y + b.h)) + 13 - y,
    };
    return { box, from: g.from, label: g.label[lang], ...sketchShape("box", box, seed + i) };
  });

  return (
    <div
      className={`sketch ${axis === "row" ? "hidden md:block" : "mx-auto max-w-md md:hidden"}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={spec.alt[lang]} className="size-full">
        {groups.map((group) => (
          <g key={group.label} style={at(group.from)}>
            <path d={group.line} className="sketch-group" />
            {axis === "row" && (
              <text x={group.box.x + 8} y={group.box.y - 7} className="sketch-note">
                {group.label}
              </text>
            )}
            {/* En celular el rótulo va al costado para no cruzarse con las flechas. */}
            {axis === "column" && group.box.w < 250 && (
              <text
                transform={`translate(${group.box.x - 9} ${group.box.y + group.box.h / 2}) rotate(-90)`}
                textAnchor="middle"
                className="sketch-note"
              >
                {group.label}
              </text>
            )}
          </g>
        ))}
        {spec.edges.map(([from, to, back], i) => {
          const arrow = connect(boxes.get(from)!, boxes.get(to)!, axis, Boolean(back), seed + i * 3);
          return (
            <g key={`${from}-${to}`} style={at(stageOf.get(from)! + 0.5)}>
              <path d={arrow.line} pathLength={1} className="sketch-line sketch-arrow" />
              <path d={arrow.head} pathLength={1} className="sketch-line sketch-arrow" />
              <path d={arrow.flow} className={back ? "flow flow-back" : "flow"} />
            </g>
          );
        })}
        {spec.stages.flat().map((node, i) => {
          const box = boxes.get(node.id)!;
          const shape = sketchShape(node.shape ?? "box", box, seed + 40 + i);
          const lines = wrapLabel(node.label[lang], axis === "row" ? 13 : box.w > 100 ? 14 : 10);
          const middle = box.y + box.h / 2 + (node.shape === "store" ? 9 : node.platform ? 4 : 0);
          return (
            <g key={node.id} style={at(stageOf.get(node.id)!)}>
              <path d={shape.fill} className={node.key ? "sketch-fill sketch-key" : "sketch-fill"} />
              <path d={shape.line} pathLength={1} className="sketch-line" />
              <text textAnchor="middle" className={box.w < 100 ? "sketch-label sketch-label-small" : "sketch-label"}>
                {lines.map((line, j) => (
                  <tspan key={line} x={box.x + box.w / 2} y={middle + 5 + (j - (lines.length - 1) / 2) * 18}>
                    {line}
                  </tspan>
                ))}
              </text>
              {node.platform && (
                <g className={`platform platform-${node.platform.toLowerCase()}`}>
                  <rect x={box.x + 8} y={box.y - 10} width={PLATFORM_WIDTH[node.platform]} height={19} rx={5} />
                  <text x={box.x + 15} y={box.y + 4}>
                    {node.platform}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function Diagram({ id, lang }: { id: DiagramId; lang: Lang }) {
  return (
    <div className="board rounded-3xl border border-line p-3 md:p-6">
      <Drawing id={id} lang={lang} axis="row" />
      <Drawing id={id} lang={lang} axis="column" />
    </div>
  );
}
