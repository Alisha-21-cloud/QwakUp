import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#E5CFA0",
        gold: "#E5CFA0",
      },
      fontFamily: {
        outfit: ["var(--font-outfit)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
      backgroundImage: {
        'marble-pattern': "var(--marble-pattern)",
      }
    },
  },
  plugins: [],
} satisfies Config;
