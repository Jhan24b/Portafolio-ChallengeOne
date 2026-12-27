import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { pendingSamples } from "./lib/content";

const nextConfig: NextConfig = {
  // "/" lleva al idioma elegido antes, luego al del navegador y, si no, a inglés.
  async redirects() {
    return [
      { source: "/", has: [{ type: "cookie", key: "lang", value: "(?<lang>es|en)" }], destination: "/:lang", permanent: false },
      { source: "/", has: [{ type: "header", key: "accept-language", value: "es.*" }], destination: "/es", permanent: false },
      { source: "/", destination: "/en", permanent: false },
    ];
  },
};

export default function config(phase: string): NextConfig {
  const pending = pendingSamples();
  if (phase === PHASE_PRODUCTION_BUILD && pending.length > 0 && process.env.ALLOW_SAMPLE_CONTENT !== "1") {
    throw new Error(
      `No se puede publicar: quedan ${pending.length} datos de ejemplo en lib/content.ts.\n` +
        pending.map((p) => `  - ${p}`).join("\n") +
        "\nReemplázalos por datos confirmados o borra esas líneas.",
    );
  }
  return nextConfig;
}
