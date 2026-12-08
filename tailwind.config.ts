import type { Config } from "tailwindcss";

// One palette: off-white paper, near-black text, one muted accent (dark blue)
// used only for links and the main button. Contrast on paper: ink 16:1,
// ink-muted 7.4:1, accent 8.3:1; white on accent 8.6:1 (WCAG AA).
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF8",
        line: "#E4E4E0",
        ink: { DEFAULT: "#1A1D21", muted: "#4A5059" },
        accent: { DEFAULT: "#1D4E89", dark: "#163C6A" },
      },
      maxWidth: { content: "1120px", prose: "68ch" },
    },
  },
  plugins: [],
};

export default config;
