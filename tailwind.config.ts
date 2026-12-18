import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "Fira Code", "Courier New", "monospace"],
      },
      colors: {
        neon: {
          green: "#00ff88",
          lime: "#22c55e",
          glow: "rgba(0, 255, 136, 0.4)",
        },
        cyber: {
          blue: "#0070f3",
          electric: "#00d2ff",
          sky: "#38bdf8",
          glow: "rgba(0, 210, 255, 0.4)",
        },
        cinema: {
          black: "#020408",
          onyx: "#060a12",
          card: "rgba(8, 14, 26, 0.75)",
        },
      },
      animation: {
        "goo-pulse": "gooPulse 8s ease-in-out infinite alternate",
        "liquid-float": "liquidFloat 6s ease-in-out infinite",
      },
      keyframes: {
        gooPulse: {
          "0%": { transform: "scale(1) translate(0px, 0px)" },
          "50%": { transform: "scale(1.15) translate(25px, -15px)" },
          "100%": { transform: "scale(0.92) translate(-20px, 15px)" },
        },
        liquidFloat: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;