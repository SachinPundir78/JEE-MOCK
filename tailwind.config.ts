import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"], // ← was missing
      },
      colors: {
        ink: "#0A0A0F",
        "ink-soft": "#13131A",
        "ink-muted": "#1E1E2E",
        gold: "#F5C842",
        "gold-dim": "#C9A227",
        ember: "#FF4B2B",
        "ember-soft": "#FF6B4A", // ← already there ✓
        chalk: "#F0EDE4",
        "chalk-dim": "#B8B4A8",
        sky: "#4FC3F7",
      },
      boxShadow: {
        "gold-glow": "0 0 40px rgba(245,200,66,0.15)", // ← needed for gold-glow class
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        pulse2: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        "slide-right": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out forwards",
        shimmer: "shimmer 3s linear infinite",
        pulse2: "pulse2 2s ease-in-out infinite",
        "slide-right": "slide-right 0.3s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
