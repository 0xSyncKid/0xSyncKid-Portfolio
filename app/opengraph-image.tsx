import { ImageResponse } from "next/og";
import { DATA } from "@/app/data";

export const alt = `${DATA.personal.name} — ${DATA.personal.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0d0d10",
          padding: "60px 70px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                backgroundColor: "#f4430c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: "22px",
                fontWeight: "bold",
              }}
            >
              J
            </div>
            <span
              style={{ fontSize: "24px", color: "#ffffff", fontWeight: 600 }}
            >
              {DATA.personal.name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            <span
              style={{ fontSize: "16px", color: "#10b981", fontWeight: 600 }}
            >
              Available for Work
            </span>
          </div>
        </div>

        {/* Center content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: "62px",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ marginRight: "16px" }}>Software Engineer</span>
            <span style={{ color: "#f4430c" }}>
              turning complexity into clarity.
            </span>
          </div>

          <div
            style={{ fontSize: "23px", color: "#a1a1aa", maxWidth: "900px" }}
          >
            Full-stack engineering across Next.js, React, TypeScript, Node.js,
            and cloud architecture.
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span style={{ fontSize: "18px", color: "#71717a" }}>Next.js</span>
            <span style={{ fontSize: "18px", color: "#71717a" }}>
              TypeScript
            </span>
            <span style={{ fontSize: "18px", color: "#71717a" }}>React</span>
            <span style={{ fontSize: "18px", color: "#71717a" }}>Node.js</span>
            <span style={{ fontSize: "18px", color: "#71717a" }}>
              PostgreSQL
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#a1a1aa" }}>
            {DATA.personal.url.replace("https://", "")}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
