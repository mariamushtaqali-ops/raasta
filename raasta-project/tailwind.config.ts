import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A1020",
        muted: "#5D6678",
        line: "#E4E9F1",
        canvas: "#F8FAFC",
        brand: { DEFAULT: "#1746D1", dark: "#1036A4", light: "#EAF0FF" },
      },
      boxShadow: {
        card: "0 18px 50px -28px rgba(15, 34, 82, 0.28)",
        glow: "0 25px 80px -30px rgba(23, 70, 209, 0.45)",
      },
      borderRadius: { "2xl": "1.25rem", "3xl": "1.75rem" },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(18px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: { rise: "rise .65s ease-out both" },
    },
  },
  plugins: [],
} satisfies Config;
