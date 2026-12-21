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
        // LIME (was cyan)
        cyan: {
          50: "#f7ffe4", 100: "#ebffbd", 200: "#d9fb86", 300: "#c4f650",
          400: "#8cff2e", 500: "#86c914", 600: "#69a00f", 700: "#527c10",
          800: "#436213", 900: "#385116", 950: "#192b06",
        },
        // ELECTRIC BLUE (was violet)
        violet: {
          50: "#eef6ff", 100: "#d9eaff", 200: "#b6d6ff", 300: "#84baff",
          400: "#4f9bff", 500: "#1e90ff", 600: "#1a6ae0", 700: "#124fb0",
          800: "#0f3f8a", 900: "#0c3166", 950: "#061a33",
        },
        // AQUA (was rose)
        rose: {
          50: "#effaff", 100: "#d8f2ff", 200: "#b3e6ff", 300: "#82d3ff",
          400: "#5fb6ff", 500: "#3a97f0", 600: "#2377d0", 700: "#1d5fa6",
          800: "#1c4f85", 900: "#1b426c", 950: "#10294a",
        },
        // LIME-GREEN (was emerald)
        emerald: {
          50: "#f4ffe5", 100: "#e5ffbf", 200: "#cdfa8a", 300: "#b3f255",
          400: "#98e82a", 500: "#7acb18", 600: "#5ea511", 700: "#488012",
          800: "#3b6514", 900: "#325416", 950: "#162e06",
        },
        cinema: { black: "#03060b", lime: "#8cff2e", blue: "#1e90ff" },
      },
    },
  },
  plugins: [],
};

export default config;