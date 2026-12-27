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
        charcoal: "#121212",
        obsidian: "#0B0B0B",
        sand: "#F5F1EB",
        "sand-dark": "#E6DDD0",
        ivory: "#FFFFFF",
        gold: "#C5A059",
        "gold-light": "#DEC082",
        "gold-dark": "#9E7D3B",
        ink: "#1E1E1E",
        muted: "#6B655D",
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "Amiri", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Cairo", "system-ui", "sans-serif"],
        arabicDisplay: ["var(--font-amiri)", "Amiri", "Georgia", "serif"],
        arabicSans: ["var(--font-cairo)", "Cairo", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rtl": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        "marquee-slow": "marquee 48s linear infinite",
        "marquee-rtl": "marquee-rtl 34s linear infinite",
        "fade-up": "fade-up 0.65s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
