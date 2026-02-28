import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #070A12, #061018)",
          color: "#EEF2FF",
          fontFamily: "Arial",
          padding: 80,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              background: "linear-gradient(90deg, #38bdf8, #34d399)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              lineHeight: 1.1,
            }}
          >
            {site.name}
          </div>
          <div style={{ marginTop: 14, fontSize: 22, opacity: 0.75 }}>
            {site.description}
          </div>
        </div>
      </div>
    ),
    size
  );
}