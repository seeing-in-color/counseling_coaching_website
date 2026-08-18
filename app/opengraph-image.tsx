import { ImageResponse } from "next/og";
import { site, fullName, services } from "@/lib/site";

export const alt = `${site.practiceName} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #1f3d34 0%, #2c5347 100%)",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 68,
              height: 68,
              borderRadius: 20,
              marginRight: 20,
              background: "rgba(244,239,230,0.14)",
              fontSize: 40,
            }}
          >
            🌿
          </div>
          <div style={{ display: "flex", color: "#f4efe6", fontSize: 34, fontWeight: 600 }}>
            {site.practiceName}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#f4efe6",
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: 960,
            }}
          >
            {site.tagline}
          </div>
          <div style={{ display: "flex", color: "#d9a441", fontSize: 30, marginTop: 28, fontWeight: 500 }}>
            {fullName} · {site.credentialsLong}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {services.map((s) => (
            <div
              key={s.slug}
              style={{
                display: "flex",
                color: "#f4efe6",
                fontSize: 22,
                marginRight: 14,
                marginTop: 14,
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(244,239,230,0.3)",
              }}
            >
              {s.name}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
