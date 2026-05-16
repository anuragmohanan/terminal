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
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        bg: {
          primary: "#000000",
          secondary: "#0a0a0a",
          tertiary: "#141414",
          elevated: "#1a1a1a",
          hover: "#262626",
        },
        border: {
          primary: "#262626",
          secondary: "#1a1a1a",
          accent: "#404040",
        },
        text: {
          primary: "#ffffff",
          secondary: "#a3a3a3",
          tertiary: "#737373",
          muted: "#525252",
        },
        accent: {
          amber: "#ff8c00",
          "amber-bright": "#ffa500",
          "amber-dim": "#cc7000",
        },
        status: {
          positive: "#00c853",
          negative: "#ff3b30",
          warning: "#ffb300",
          neutral: "#64b5f6",
        },
      },
    },
  },
  plugins: [],
};
export default config;
