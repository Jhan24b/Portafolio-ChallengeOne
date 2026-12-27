import type { NextConfig } from "next";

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

export default function config(): NextConfig {
  return nextConfig;
}
