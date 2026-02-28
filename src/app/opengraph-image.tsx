import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(180deg, #070A12, #05070F)",
          color: "#EEF2FF",
          padding: 64,
          justifyContent: "space-between",
          alignItems: "stretch",
          fontFamily: "Arial",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "linear-gradient(90deg, #38bdf8, #34d399)",
                boxShadow: "0 0 30px rgba(56,189,248,.45)",
              }}
            />
            <div style={{ fontSize: 22, opacity: 0.9 }}>{site.name}</div>
          </div>

          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.05 }}>
            Laravel Developer
            <div
              style={{
                background: "linear-gradient(90deg, #38bdf8, #34d399)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Software Engineer
            </div>
          </div>

          <div style={{ fontSize: 22, opacity: 0.75, maxWidth: 860, lineHeight: 1.4 }}>
            {site.description}
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap" }}>
            {["Laravel", "REST APIs", "SaaS", "ERP/CRM/POS", "MySQL"].map((t) => (
              <div
                key={t}
                style={{
                  padding: "10px 14px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,.12)",
                  background: "rgba(255,255,255,.04)",
                  fontSize: 16,
                  opacity: 0.9,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            width: 360,
            borderRadius: 28,
            border: "1px solid rgba(255,255,255,.12)",
            background: "rgba(255,255,255,.04)",
            padding: 22,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 18, opacity: 0.85 }}>Contact</div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{site.email}</div>
          <div style={{ fontSize: 18, opacity: 0.75 }}>{site.location}</div>
          <div style={{ marginTop: 8, fontSize: 16, opacity: 0.6 }}>{site.url}</div>
        </div>
      </div>
    ),
    size
  );
}