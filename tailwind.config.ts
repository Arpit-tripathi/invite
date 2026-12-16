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
        ivory: "#FAF7F2",
        champagne: "#F5E6C8",
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E8C97A",
          dark: "#9B7A2F",
        },
        blush: {
          DEFAULT: "#F2D0CB",
          dark: "#D4968C",
        },
        burgundy: {
          DEFAULT: "#6B2D3E",
          light: "#8B4A58",
        },
        "warm-brown": "#3C2415",
        "warm-gray": "#9C8E82",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        display: ["Cinzel Decorative", "serif"],
        script: ["Great Vibes", "cursive"],
        sans: ["Lato", "system-ui", "sans-serif"],
      },
      animation: {
        "float-petal": "floatPetal 12s linear infinite",
        sway: "sway 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "gentle-pulse": "gentlePulse 3s ease-in-out infinite",
        "border-glow": "borderGlow 3s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-gold":
          "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #9B7A2F 100%)",
        "gradient-dark":
          "linear-gradient(135deg, #1a0a00 0%, #3C2415 50%, #6B2D3E 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
