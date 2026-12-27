import { type Lang, UI } from "@/lib/content";
import { sketchArrow, sketchShape } from "@/lib/sketch";
import ClusterBoard, { type ClusterDrawing } from "./ClusterBoard";

const NODES = [20, 180, 340];

const drawing: ClusterDrawing = {
  sources: sketchShape("doc", { x: 165, y: 16, w: 150, h: 52 }, 3),
  queue: sketchShape("queue", { x: 110, y: 122, w: 260, h: 58 }, 8),
  curated: sketchShape("store", { x: 150, y: 420, w: 180, h: 72 }, 12),
  intake: sketchArrow("M240 74 L240 115", [240, 115], "down", 5),
  nodes: NODES.map((x, i) => {
    const middle = x + 60;
    const from = 180 + i * 60;
    const to = 200 + i * 40;
    return {
      x,
      shape: sketchShape("box", { x, y: 248, w: 120, h: 92 }, 20 + i),
      input: sketchArrow(`M${from} 187 C${from} 215 ${middle} 212 ${middle} 241`, [middle, 241], "down", 30 + i),
      output: sketchArrow(`M${middle} 346 C${middle} 384 ${to} 378 ${to} 413`, [to, 413], "down", 40 + i),
    };
  }),
};

export default function Cluster({ lang }: { lang: Lang }) {
  const c = UI.cluster;
  return (
    <ClusterBoard
      drawing={drawing}
      text={{
        title: c.title[lang],
        label: c.label[lang],
        sources: c.sources[lang],
        queue: c.queue[lang],
        node: c.node[lang],
        curated: c.curated[lang],
        messages: c.messages.map((m) => m[lang]),
      }}
    />
  );
}
