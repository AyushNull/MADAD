import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: "#0b0a0e",
          900: "#0f0d13", // background
          850: "#14121a",
          800: "#181520", // surface
          750: "#1f1b2b",
          700: "#262135", // elevated card
          600: "#322b45", // border
          500: "#473e61",
        },
        emergency: {
          DEFAULT: "#ff3b3b",
          hover: "#e02d2d",
          light: "#ff5e5e",
          glow: "rgba(255, 59, 59, 0.35)",
        },
        calm: {
          DEFAULT: "#a78bfa",
          light: "#c4b5fd",
          dark: "#7c3aed",
          glow: "rgba(167, 139, 250, 0.25)",
        },
        soft: {
          white: "#f5f3ff",
          muted: "#9ca3af",
          subtle: "#6b7280",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 15px rgba(255, 59, 59, 0.4), 0 0 30px rgba(255, 59, 59, 0.2)" },
          "50%": { boxShadow: "0 0 25px rgba(255, 59, 59, 0.7), 0 0 50px rgba(255, 59, 59, 0.35)" },
        },
        subtlePulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 2.5s infinite ease-in-out",
        subtlePulse: "subtlePulse 3s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};
export default config;

