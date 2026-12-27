import rough from "roughjs";
import type { Shape } from "./diagrams";

/** Trazos a mano alzada, calculados al compilar: el navegador solo recibe SVG. */
const generator = rough.generator();

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const tidy = (d: string) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10));

const stroke = (d: string, seed: number, roughness = 1.1) =>
  tidy(
    generator
      .toPaths(generator.path(d, { seed, roughness, bowing: 1.2 }))
      .map((p) => p.d)
      .join(" "),
  );

/** Contorno exacto de cada figura: sirve de relleno y de guía para el trazo. */
function outline(shape: Shape, { x, y, w, h }: Box): { fill: string; detail: string } {
  const r = x + w;
  const b = y + h;
  switch (shape) {
    case "store": {
      const e = 9;
      const top = `M${x} ${y + e} C${x} ${y - e / 2} ${r} ${y - e / 2} ${r} ${y + e}`;
      return {
        fill: `${top} L${r} ${b - e} C${r} ${b + e / 2} ${x} ${b + e / 2} ${x} ${b - e} Z`,
        detail: `M${x} ${y + e} C${x} ${y + e * 2.4} ${r} ${y + e * 2.4} ${r} ${y + e}`,
      };
    }
    case "doc": {
      const f = 14;
      return {
        fill: `M${x} ${y} L${r - f} ${y} L${r} ${y + f} L${r} ${b} L${x} ${b} Z`,
        detail: `M${r - f} ${y} L${r - f} ${y + f} L${r} ${y + f}`,
      };
    }
    case "queue":
      return {
        fill: `M${x} ${y} L${r} ${y} L${r} ${b} L${x} ${b} Z`,
        detail: `M${x + 10} ${y} L${x + 10} ${b} M${r - 10} ${y} L${r - 10} ${b}`,
      };
    default: {
      const c = 10;
      return {
        fill: `M${x + c} ${y} L${r - c} ${y} Q${r} ${y} ${r} ${y + c} L${r} ${b - c} Q${r} ${b} ${r - c} ${b} L${x + c} ${b} Q${x} ${b} ${x} ${b - c} L${x} ${y + c} Q${x} ${y} ${x + c} ${y} Z`,
        detail: "",
      };
    }
  }
}

export function sketchShape(shape: Shape, box: Box, seed: number) {
  const { fill, detail } = outline(shape, box);
  return { fill, line: stroke(`${fill} ${detail}`, seed) };
}

/** Flecha entre dos puntos. `flow` es la ruta limpia por la que viajan los datos. */
export function sketchArrow(route: string, tip: [number, number], direction: "right" | "down" | "up" | "left", seed: number) {
  const [x, y] = tip;
  const s = 7;
  const heads = {
    right: `M${x - s} ${y - s} L${x} ${y} L${x - s} ${y + s}`,
    left: `M${x + s} ${y - s} L${x} ${y} L${x + s} ${y + s}`,
    down: `M${x - s} ${y - s} L${x} ${y} L${x + s} ${y - s}`,
    up: `M${x - s} ${y + s} L${x} ${y} L${x + s} ${y + s}`,
  };
  return { flow: route, line: stroke(route, seed, 0.8), head: stroke(heads[direction], seed + 1, 0.6) };
}

export function wrapLabel(label: string, max: number): string[] {
  if (label.includes("|")) return label.split("|");
  const lines: string[] = [];
  for (const word of label.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}
