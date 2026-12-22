import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1633",
        ink: "#111C38",
        yellow: "#FFD84D",
        cream: "#F7F4EC",
        mist: "#EAF4FF",
        lilac: "#EEE8FF",
        mint: "#DDF5E9",
      },
      fontFamily: {
        sans: ["Inter", "Avenir Next", "Helvetica Neue", "Arial", "PingFang SC", "Microsoft YaHei", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(11, 22, 51, 0.10)",
        card: "0 10px 35px rgba(11, 22, 51, 0.07)",
      },
      maxWidth: { site: "1240px" },
    },
  },
  plugins: [],
} satisfies Config;
