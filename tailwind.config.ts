import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f4f6ff",
          100: "#e7edff",
          200: "#c7d6ff",
          300: "#a6bfff",
          400: "#7c98ff",
          500: "#5B6BFF", // vivid primary
          600: "#4150e6",
          700: "#2e38b2",
        },
        accent: {
          50: "#fff6f4",
          100: "#ffebe8",
          200: "#ffd5cf",
          300: "#ffbdb0",
          400: "#ff8f7a",
          500: "#ff6b6b", // coral accent
        },
        surfaced: "#f8fafc",
      },
      boxShadow: {
        card: "0 10px 30px rgba(16,24,40,0.06)",
        soft: "0 6px 18px rgba(16,24,40,0.06)",
      },
      borderRadius: {
        xl2: "1rem",
      },
    },
  },
  plugins: [],
};

export default config;
