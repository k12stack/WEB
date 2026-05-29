/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#060B17",
          900: "#0A1424",
          800: "#0E1B30",
          700: "#13243E",
          600: "#1A3052",
          500: "#22406B",
        },
        steel: {
          100: "#EAF0F8",
          200: "#C7D0DC",
          300: "#9AA7B8",
          400: "#6E7E94",
          500: "#4A5972",
        },
        accent: {
          DEFAULT: "#4D9FFF",
          400: "#7CC4FF",
          600: "#2E7BE0",
        },
        signal: {
          green: "#4ADE80",
          amber: "#FBBF24",
          red: "#F87171",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,196,255,0.25), 0 0 40px -8px rgba(77,159,255,0.45)",
        panel: "0 24px 60px -20px rgba(0,0,0,0.6)",
      },
      maxWidth: {
        site: "1240px",
      },
    },
  },
  plugins: [],
};
