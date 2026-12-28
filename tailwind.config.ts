import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: { sans: ["Onest Variable", "sans-serif"] },
      colors: {
        primary: { 500: "var(--mint)" },
        dark: { bg: "var(--bg)", card: "var(--surface)", border: "var(--rule)" },
      },
    },
  },
};

export default config;
