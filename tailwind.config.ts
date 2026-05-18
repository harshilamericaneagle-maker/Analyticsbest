import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050816",
        muted: "#9aa6c8",
        line: "rgba(148, 163, 184, 0.22)",
        brand: {
          50: "#eef8ff",
          100: "#d7f1ff",
          200: "#8ee8ff",
          500: "#18d7ff",
          600: "#0095ff",
          700: "#2d5bff",
          900: "#071129"
        },
        aqua: "#22f2ff",
        violet: "#9b5cff",
        plasma: "#ff4fd8",
        soft: "#ebe6f6"
      },
      boxShadow: {
        soft: "0 22px 80px rgba(0, 0, 0, 0.28)",
        glow: "0 24px 90px rgba(24, 215, 255, 0.28)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(rgba(34,242,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(155,92,255,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
