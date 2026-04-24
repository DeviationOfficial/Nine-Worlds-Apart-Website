import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cinematic: {
          black: "#000000",
          void: "#0A0A0A",
          navy: "#001F3F",
          "navy-mid": "#003366",
          "navy-deep": "#0A2540",
          "navy-ink": "#112D4E",
        },
        /* Deep navy + deep purple (no electric / cyan blues) */
        accent: {
          blue: "#3A4F70",
          "blue-alt": "#6B5A8A",
        },
        gold: {
          DEFAULT: "#D4AF77",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        "hero-logo": [
          "var(--font-hero-logo)",
          "Bebas Neue",
          "Arial Narrow",
          "sans-serif",
        ],
        display: [
          "var(--font-hero-logo)",
          "Bebas Neue",
          "Impact",
          "sans-serif",
        ],
      },
      keyframes: {
        "wave-bar": {
          "0%, 100%": { height: "12%" },
          "50%": { height: "100%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-6px) translateX(2px)" },
        },
        grain: {
          "0%, 100%": { opacity: "0.03" },
          "50%": { opacity: "0.05" },
        },
      },
      animation: {
        "wave-bar": "wave-bar 0.8s ease-in-out infinite",
        shimmer: "shimmer 6s ease infinite",
        float: "float 8s ease-in-out infinite",
        grain: "grain 2s steps(3) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
