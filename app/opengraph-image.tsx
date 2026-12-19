import { ImageResponse } from "next/og";

// The picture shown when a nasken.ai link is shared (LinkedIn, X, Slack...).
// Generated at build time, so nothing is loaded from other servers. It applies
// to every page that doesn't set its own image. Colours match tailwind.config.ts.
export const alt = "Nasken AI: AI and data engineering for healthcare and health insurance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0B1F2A",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          Nasken
          <span style={{ color: "#5FC2C1" }}>.</span>
          AI
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>
            AI and data engineering for healthcare and health insurance
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#C8D7DF" }}>
            AI governance · Document automation · FHIR data engineering
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9BDADA" }}>
          nasken.ai · Boston, Massachusetts
        </div>
      </div>
    ),
    size,
  );
}
