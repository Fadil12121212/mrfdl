import { ImageResponse } from "next/og";

export const alt =
  "Muhammad Ahmad Fadilah — Full-Stack Web Developer & UI/UX Designer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAFAFA",
          color: "#111113",
          padding: "64px 72px",
          border: "1px solid #E4E4E0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 10,
                backgroundColor: "#111113",
                color: "#FAFAFA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 700,
                fontFamily: "monospace",
                letterSpacing: "0.08em",
              }}
            >
              MAF
            </div>
            <span
              style={{
                fontSize: 16,
                fontFamily: "monospace",
                color: "#52525B",
                letterSpacing: "0.08em",
              }}
            >
              PORTOFOLIO RESMI
            </span>
          </div>
          <span
            style={{
              fontSize: 15,
              fontFamily: "monospace",
              color: "#0F766E",
              letterSpacing: "0.06em",
            }}
          >
            JAKARTA, ID
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#111113",
            }}
          >
            Muhammad Ahmad Fadilah
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: "#0F766E",
            }}
          >
            Full-Stack Web Developer & UI/UX Designer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E4E4E0",
            paddingTop: 24,
            fontSize: 16,
            fontFamily: "monospace",
            color: "#52525B",
          }}
        >
          <span>07 Proyek &amp; Studi Kasus · Local-First &amp; WASM</span>
          <span>Next.js · TypeScript · Tailwind CSS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
