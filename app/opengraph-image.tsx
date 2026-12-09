import { ImageResponse } from "next/og";

export const alt =
  "Hyperstack Software Solution: Building Digital Solutions. Empowering Businesses.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#101D35",
        padding: "72px",
        color: "#FFFFFF",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: 700,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 4,
            color: "#06B6D4",
          }}
        >
          HYPERSTACK
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.1,
          }}
        >
          Building Digital Solutions. Empowering Businesses.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 28,
            color: "#CBD5E1",
          }}
        >
          Software · AI · Automation
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            width: 260,
            height: 56,
            borderRadius: 12,
            background: "#2563EB",
          }}
        />
        <div
          style={{
            display: "flex",
            width: 260,
            height: 56,
            borderRadius: 12,
            background: "#1A2F57",
            border: "2px solid #06B6D4",
          }}
        />
        <div
          style={{
            display: "flex",
            width: 260,
            height: 56,
            borderRadius: 12,
            background: "#14233F",
            border: "2px solid #334155",
          }}
        />
      </div>
    </div>,
    { ...size },
  );
}
