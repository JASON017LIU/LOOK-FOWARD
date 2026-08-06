/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "2rem",
        lg: "4rem",
        xl: "5rem",
        "2xl": "6rem",
      },
    },
    extend: {
      colors: {
        "reunion-bg": "#1a1a1a",
        "reunion-text": "#f5f5f0",
        "reunion-accent": "#c9a962",
        "reunion-muted": "#4a4a4a",
        "reunion-border": "#3a3a3a",
      },
      fontFamily: {
        serif: ["Noto Serif SC", "Georgia", "serif"],
        sans: ["Noto Sans SC", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "slide-in-right": "slideInRight 0.6s ease-out forwards",
        "plane": "planeFly 2s ease-in-out forwards",
        "float": "float 6s ease-in-out infinite",
        "twinkle": "twinkle 3s ease-in-out infinite",
        "page-turn": "pageTurn 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "candle-breath": "candleBreath 4.2s ease-in-out infinite",
        "incense-rise": "incenseRise 12s cubic-bezier(0.2, 0.8, 0.2, 1) infinite",
        "ink-spread": "inkSpread 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "gold-crawl": "goldCrawl 1.6s ease-in-out forwards",
        "gold-seep": "goldSeep 1.4s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        planeFly: {
          "0%": { opacity: "0", transform: "translateY(0) scale(0.5) rotate(-45deg)" },
          "20%": { opacity: "1", transform: "translateY(-50px) scale(1) rotate(-45deg)" },
          "50%": { opacity: "1", transform: "translateY(-150px) scale(2) rotate(-45deg)" },
          "80%": { opacity: "1", transform: "translateY(-300px) scale(5) rotate(-45deg)" },
          "100%": { opacity: "0", transform: "translateY(-400px) scale(20) rotate(-45deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.1", transform: "scale(0.8)" },
          "50%": { opacity: "0.6", transform: "scale(1.4)" },
        },
        pageTurn: {
          "0%": { opacity: "0", transform: "translateY(18px) rotateX(-3deg)", filter: "blur(2px)" },
          "30%": { filter: "blur(0.4px)" },
          "100%": { opacity: "1", transform: "translateY(0) rotateX(0)", filter: "blur(0)" },
        },
        candleBreath: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)", filter: "drop-shadow(0 0 8px rgba(201,169,98,0.35))" },
          "40%": { opacity: "0.85", transform: "scale(1.06)", filter: "drop-shadow(0 0 14px rgba(201,169,98,0.55))" },
          "60%": { opacity: "0.75", transform: "scale(0.99)", filter: "drop-shadow(0 0 10px rgba(201,169,98,0.4))" },
        },
        incenseRise: {
          "0%": { opacity: "0", transform: "translateY(22px) translateX(-6px) scale(0.7)" },
          "12%": { opacity: "0.5" },
          "50%": { transform: "translateY(-40px) translateX(4px) scale(1.1)" },
          "100%": { opacity: "0", transform: "translateY(-160px) translateX(-2px) scale(1.6)" },
        },
        inkSpread: {
          "0%": { opacity: "0", transform: "scale(0.15)", filter: "blur(6px)" },
          "40%": { filter: "blur(1.5px)" },
          "100%": { opacity: "0.95", transform: "scale(1)", filter: "blur(0)" },
        },
        goldCrawl: {
          "0%": { "background-position": "-100% 0, 0 -100%, 200% 100%, 100% 200%" },
          "100%": { "background-position": "0 0, 0 0, 100% 100%, 100% 100%" },
        },
        goldSeep: {
          "0%": { opacity: "0", boxShadow: "inset 0 0 0 0 rgba(201,169,98,0)" },
          "100%": { opacity: "1", boxShadow: "inset 0 0 60px 0 rgba(201,169,98,0.06), 0 0 30px 0 rgba(201,169,98,0.08)" },
        },
      },
    },
  },
  plugins: [],
};
