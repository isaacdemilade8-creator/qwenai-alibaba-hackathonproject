/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        terminal: {
          bg:      "#0D0F14",
          surface: "#13161E",
          border:  "#1E2330",
          green:   "#4ADE80",
          cyan:    "#22D3EE",
          purple:  "#A78BFA",
          amber:   "#FBBF24",
          red:     "#F87171",
          muted:   "#4B5563",
          text:    "#E2E8F0",
          dim:     "#94A3B8",
        },
      },
      animation: {
        "fade-in":   "fadeIn 0.4s ease-out",
        "slide-up":  "slideUp 0.4s ease-out",
        "pulse-dot": "pulseDot 1.5s ease-in-out infinite",
        "blink":     "blink 1s step-end infinite",
      },
      keyframes: {
        fadeIn:   { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp:  { from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        pulseDot: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.3 } },
        blink:    { "0%,100%": { opacity: 1 }, "50%": { opacity: 0 } },
      },
    },
  },
  plugins: [],
};
