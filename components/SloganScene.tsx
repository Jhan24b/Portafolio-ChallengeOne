"use client";

import { useEffect, useRef } from "react";

/**
 * El eslogan contado con puntos: una red sin datos, datos sin orden y, al final,
 * datos ordenados que alimentan la red. Avanza con el desplazamiento de la página.
 */
const COUNT = 210;
const LAYERS = [4, 6, 6, 3];
const smooth = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return x * x * (3 - 2 * x);
};
/** Ruido repetible, para que la escena sea igual en cada visita. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

interface Point {
  x: number;
  y: number;
}

function plan(width: number, height: number) {
  const wide = width > 700;
  const area = wide
    ? { table: { x: 0.125, y: 0.2, w: 0.28, h: 0.34 }, net: { x: 0.56, y: 0.16, w: 0.36, h: 0.42 } }
    : { table: { x: 0.1, y: 0.13, w: 0.8, h: 0.15 }, net: { x: 0.14, y: 0.35, w: 0.72, h: 0.23 } };
  const place = (a: { x: number; y: number; w: number; h: number }, u: number, v: number): Point => ({
    x: (a.x + a.w * u) * width,
    y: (a.y + a.h * v) * height,
  });
  const layers = LAYERS.map((size, i) =>
    Array.from({ length: size }, (_, j) => place(area.net, i / (LAYERS.length - 1), (j + 0.5) / size)),
  );
  const links = layers.slice(0, -1).flatMap((layer, i) => layer.flatMap((a) => layers[i + 1].map((b) => [a, b] as const)));
  const columns = 15;
  const rows = COUNT / columns;
  const cells = Array.from({ length: COUNT }, (_, i) =>
    place(area.table, (i % columns) / (columns - 1), Math.floor(i / columns) / (rows - 1)),
  );
  const loose = Array.from({ length: COUNT }, (_, i) => ({
    x: (0.03 + noise(i) * 0.94) * width,
    y: (0.08 + noise(i + 500) * 0.56) * height,
  }));
  return { layers, links, cells, loose };
}

export default function SloganScene({ lead, lines }: { lead: string; lines: [string, string, string] }) {
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = scene.current;
    const el = canvas.current;
    const context = el?.getContext("2d");
    if (!root || !el || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const texts = Array.from(root.querySelectorAll<HTMLElement>("[data-line]"));
    let layout = plan(1, 1);
    let size = { width: 1, height: 1 };
    let colors = { brand: "", flow: "", soft: "" };
    let frame = 0;
    let visible = false;

    const measure = () => {
      const ratio = Math.min(2, window.devicePixelRatio);
      size = { width: el.clientWidth, height: el.clientHeight };
      el.width = size.width * ratio;
      el.height = size.height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      layout = plan(size.width, size.height);
    };
    const paint = () => {
      const style = getComputedStyle(document.documentElement);
      colors = {
        brand: style.getPropertyValue("--brand"),
        flow: style.getPropertyValue("--flow"),
        soft: style.getPropertyValue("--soft"),
      };
    };

    const draw = (time: number) => {
      const rect = root.getBoundingClientRect();
      const progress = still.matches ? 1 : Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
      const chaos = smooth((progress - 0.2) / 0.2);
      const order = smooth((progress - 0.55) / 0.25);

      if (!still.matches) {
        const show = [1 - smooth((progress - 0.24) / 0.08), smooth((progress - 0.32) / 0.08) * (1 - smooth((progress - 0.6) / 0.08)), smooth((progress - 0.68) / 0.08)];
        texts.forEach((text, i) => {
          text.style.opacity = String(show[i]);
          text.style.transform = `translateY(${(1 - show[i]) * 16}px)`;
        });
      }

      context.clearRect(0, 0, size.width, size.height);

      // La red: vacía al inicio, ausente en el desorden y encendida al final.
      const net = Math.max(0.6 * (1 - chaos), order);
      context.lineWidth = 1;
      context.strokeStyle = colors.brand;
      context.globalAlpha = net * 0.28;
      context.setLineDash(order > 0.5 ? [] : [3, 6]);
      context.beginPath();
      for (const [a, b] of layout.links) {
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
      }
      context.stroke();
      context.setLineDash([]);
      for (const point of layout.layers.flat()) {
        context.globalAlpha = net;
        context.lineWidth = 2;
        context.beginPath();
        context.arc(point.x, point.y, 8, 0, Math.PI * 2);
        context.stroke();
        context.globalAlpha = order;
        context.fillStyle = colors.brand;
        context.fill();
      }

      // Los datos: aparecen dispersos y luego toman su lugar.
      for (let i = 0; i < COUNT; i++) {
        const from = layout.loose[i];
        const to = layout.cells[i];
        const late = smooth(order * 1.5 - noise(i + 90) * 0.5);
        const drift = (1 - late) * 9;
        const x = from.x + (to.x - from.x) * late + Math.sin(time / 1100 + i) * drift;
        const y = from.y + (to.y - from.y) * late + Math.cos(time / 1300 + i * 2) * drift;
        const side = 5.5 + noise(i + 30) * 3 * (1 - late);
        context.globalAlpha = chaos * (0.55 + 0.35 * late);
        context.fillStyle = noise(i + 7) > 0.5 ? colors.brand : colors.soft;
        context.fillRect(x - side / 2, y - side / 2, side, side);
      }

      // El paso de un lado al otro: filas de la tabla que entran y recorren la red.
      if (order > 0.6) {
        context.fillStyle = colors.flow;
        context.globalAlpha = (order - 0.6) / 0.4;
        for (let i = 0; i < 16; i++) {
          const cycle = (still.matches ? 0 : time / 4200) + i / 16;
          const turn = Math.floor(cycle);
          const step = (cycle - turn) * LAYERS.length;
          const leg = Math.floor(step);
          const pick = (layer: number) => layout.layers[layer][Math.floor(noise(i * 9 + turn * 31 + layer) * LAYERS[layer])];
          const from = leg === 0 ? layout.cells[Math.floor(noise(i + turn * 17) * COUNT)] : pick(leg - 1);
          const to = pick(leg);
          const k = smooth(step - leg);
          context.beginPath();
          context.arc(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k, 4, 0, Math.PI * 2);
          context.fill();
        }
      }
      context.globalAlpha = 1;
      if (visible && !still.matches) frame = requestAnimationFrame(draw);
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      measure();
      restart();
    });
    const theme = new MutationObserver(() => {
      paint();
      restart();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });

    paint();
    resize.observe(el);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    view.observe(root);
    still.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      view.disconnect();
      still.removeEventListener("change", restart);
    };
  }, []);

  return (
    <div ref={scene} className="h-[280vh] motion-reduce:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:relative">
        <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
        <div className="absolute inset-x-0 bottom-[12%] mx-auto grid max-w-6xl px-5 md:px-8 lg:max-xl:pl-24">
          {lines.map((line, i) => (
            <p
              key={line}
              data-line
              className={`font-display text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-balance md:text-7xl motion-safe:col-start-1 motion-safe:row-start-1 motion-safe:self-end motion-reduce:mt-3 motion-reduce:text-2xl motion-reduce:md:text-4xl ${
                i > 0 ? "motion-safe:opacity-0" : ""
              }`}
            >
              {i === 0 && (
                <span className="mb-4 block max-w-[34ch] text-2xl font-bold leading-snug tracking-normal text-brand md:text-4xl motion-reduce:text-xl">
                  {lead}
                </span>
              )}
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
