import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const alt = `${PROFILE.name} (@${PROFILE.handle}) — Full-Stack Software Engineer`;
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
          padding: "64px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(163, 230, 53, 0.18), transparent 45%), radial-gradient(circle at 15% 85%, rgba(56, 189, 248, 0.14), transparent 45%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "18px",
                backgroundColor: "#a3e635",
                color: "#09090b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 900,
              }}
            >
              JN
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "28px", fontWeight: 800 }}>{PROFILE.name}</span>
              <span style={{ fontSize: "18px", color: "#a3e635" }}>
                github.com/{PROFILE.handle} · {PROFILE.location}
              </span>
            </div>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(163, 230, 53, 0.4)",
              backgroundColor: "rgba(163, 230, 53, 0.12)",
              color: "#a3e635",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            ● Open to Engineering Roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            Full-Stack Systems, Microservices &amp; Native Rust DevTools.
          </div>
          <div style={{ fontSize: "24px", color: "#a1a1aa", lineHeight: 1.4 }}>
            OASIS Retail ERP/POS (7 NestJS Services) · DevLab (Tauri 2 + Rust, 142 Tests) · Nexlify · Medbook Queue
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          {["TypeScript", "NestJS", "Rust & Tauri 2", "Next.js", "Expo RN", "Laravel", "PostgreSQL"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontSize: "17px",
                  color: "#e4e4e7",
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
