import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        blanquito: "#FFFFFF",
        azul: {
          light: "#1188E9",
          DEFAULT: "#0E2744",
          dark: "#005994",
          masDark: "#1A237E",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;