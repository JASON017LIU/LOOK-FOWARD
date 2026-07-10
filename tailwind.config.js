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
      },
    },
  },
  plugins: [],
};
