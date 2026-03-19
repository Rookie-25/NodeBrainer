/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        serif: ["Playfair Display", "serif"],
      },
      colors: {
        acc: "#e8366a",
        acc2: "#ff6b9d",
        brand: {
          DEFAULT: "#e8366a",
          light: "#ff6b9d",
        },
      },
      animation: {
        "pulse-glow": "pulseGlow 3.5s ease-in-out infinite",
        "fade-in": "fadeIn .38s cubic-bezier(0.16,1,0.3,1)",
        tick: "tick 32s linear infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%,100%": { boxShadow: "0 4px 18px rgba(232,54,106,.45)" },
          "50%": { boxShadow: "0 4px 26px rgba(232,54,106,.75),0 0 45px rgba(232,54,106,.28)" },
        },
        fadeIn: {
          from: { opacity: 0, transform: "translateY(10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        tick: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
