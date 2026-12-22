import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#F4F1EA",
          100: "#E7E1D5",
          200: "#D2C9B7",
          300: "#A8B09A",
          400: "#7A896E",
          500: "#4F6347",
          600: "#3B4E35",
          700: "#2B3D27",
          800: "#1F2E1D",
          900: "#152115",
        },
        moss: {
          500: "#475E42",
          600: "#374A33",
        },
        ivory: {
          50: "#FAF7F0",
          100: "#F2ECE0",
          200: "#E7DEC9",
        },
        wood: {
          400: "#B27E51",
          500: "#935F36",
          600: "#754A28",
        },
        gold: {
          300: "#E2C285",
          400: "#C5974E",
          500: "#A67B35",
        },
      },
      fontFamily: {
        display: ["var(--font-lora)", "Lora", "Georgia", "serif"],
        body: ["var(--font-be-vietnam)", "'Be Vietnam Pro'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        organic: "8px",
        "organic-sm": "4px",
      },
      boxShadow: {
        soft: "0 16px 40px -24px rgba(21, 33, 21, 0.28)",
        card: "0 8px 24px -18px rgba(21, 33, 21, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
