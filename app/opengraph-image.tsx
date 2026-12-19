import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The picture shown when a nasken.ai link is shared (LinkedIn, X, Slack...).
// Generated at build time, so nothing is loaded from other servers. It applies
// to every page that doesn't set its own image. Colours match tailwind.config.ts.
export const alt = "Nasken AI: AI and data engineering for healthcare and health insurance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Plus Jakarta Sans (the site's font), bundled in assets/fonts under the SIL
// Open Font License (assets/fonts/OFL.txt). next/og draws only the fonts
// passed to it and supports neither WOFF2 nor variable fonts, so these are
// static WOFF files for each weight used.
export default async function OpengraphImage() {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/plus-jakarta-sans-latin-400-normal.woff")),
    readFile(join(process.cwd(), "assets/fonts/plus-jakarta-sans-latin-700-normal.woff")),
  ]);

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
          fontFamily: "Plus Jakarta Sans",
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
    {
      ...size,
      fonts: [
        { name: "Plus Jakarta Sans", data: regular, weight: 400, style: "normal" },
        { name: "Plus Jakarta Sans", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
