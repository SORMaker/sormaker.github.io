import { DATA } from "@/data/resume";
import { ImageResponse } from "next/og";

// Exported as /og.png so GitHub Pages serves it with an image MIME type.
export const dynamic = "force-static";

export function GET() {
  const domain = DATA.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#FFFFFF",
          color: "#202124",
        }}
      >
        <div style={{ width: "100%", height: 6, display: "flex" }}>
          <div style={{ flex: 1, background: "#4285F4" }} />
          <div style={{ flex: 1, background: "#EA4335" }} />
          <div style={{ flex: 1, background: "#FBBC04" }} />
          <div style={{ flex: 1, background: "#34A853" }} />
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px 68px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px 18px",
                borderRadius: 9999,
                background: "#E8F0FE",
                color: "#1A73E8",
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              {domain}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                fontSize: 84,
                fontWeight: 700,
                letterSpacing: -2.5,
                lineHeight: 1.05,
                color: "#202124",
              }}
            >
              {DATA.name}
            </div>
            <div
              style={{
                fontSize: 34,
                lineHeight: 1.4,
                color: "#5F6368",
                maxWidth: 960,
              }}
            >
              {DATA.description}
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
