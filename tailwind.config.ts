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
        cinema: {
          black: "#030407",
          onyx: "#080a11",
          cyan: "#22d3ee",
          violet: "#a855f7",
          rose: "#f43f5e",
          emerald: "#10b981",
          amber: "#f59e0b",
        },
      },
    },
  },
  plugins: [],
};

export default config;