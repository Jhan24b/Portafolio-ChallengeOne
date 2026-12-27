import { ImageResponse } from "next/og";
import { type Lang, PROFILE } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = PROFILE.name;

export default async function Image({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#151617",
        color: "#f1f2f4",
      }}
    >
      <div style={{ fontSize: 84, lineHeight: 1.1, maxWidth: 900 }}>{PROFILE.headline[lang]}</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 36 }}>
        <span>{PROFILE.name}</span>
        <span style={{ color: "#8fabf0" }}>{PROFILE.role[lang]}</span>
      </div>
    </div>,
    size,
  );
}
