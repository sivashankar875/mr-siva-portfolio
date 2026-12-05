import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = `${portfolioData.brand.logo} — ${portfolioData.brand.fullName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#060913",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.22), transparent 50%)",
          color: "#f8fafc",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            color: "#38bdf8",
            letterSpacing: "0.18em",
            fontWeight: 700,
          }}
        >
          {portfolioData.brand.logo}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "60px", fontWeight: 800, lineHeight: 1.1 }}>
            {portfolioData.brand.fullName}
          </div>
          <div style={{ fontSize: "28px", color: "#cbd5e1", maxWidth: "900px" }}>
            {portfolioData.brand.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#94a3b8",
            borderTop: "1px solid rgba(148,163,184,0.2)",
            paddingTop: "24px",
          }}
        >
          <span>Data Analytics • GenAI &amp; RAG • Full Stack</span>
          <span>VIT Bhopal University</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
