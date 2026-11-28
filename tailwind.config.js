/** @type {import('tailwindcss').Config} */
// Colors are CSS variables (RGB channels) defined in app/globals.css for the
// light and dark themes. Semantic names are preferred; the legacy steel, ink,
// accent and signal names map onto the same tokens so older pages follow along.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: v("canvas"),
        surface: { DEFAULT: v("surface"), subtle: v("surface-subtle") },
        line: { DEFAULT: v("line"), strong: v("line-strong") },
        fg: { DEFAULT: v("ink"), secondary: v("ink-secondary"), muted: v("ink-muted") },
        brand: { DEFAULT: v("brand"), hover: v("brand-hover"), subtle: v("brand-subtle"), on: v("on-brand") },
        success: v("success"),
        warning: v("warning"),
        danger: v("danger"),
        // Legacy names used across existing pages
        ink: { 950: v("canvas"), 900: v("surface-subtle"), 800: v("surface-subtle"), 700: v("line"), 600: v("line"), 500: v("line-strong") },
        steel: { 100: v("ink"), 200: v("ink"), 300: v("ink-secondary"), 400: v("ink-muted"), 500: v("ink-muted") },
        accent: { DEFAULT: v("brand"), 400: v("brand"), 600: v("brand-hover") },
        signal: { green: v("success"), amber: v("warning"), red: v("danger") },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "system-ui", "sans-serif"],
        // Monospace is not used for labels; legacy font-mono renders in the text face.
        mono: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
      },
      borderRadius: { sm: "6px", DEFAULT: "6px", md: "10px", lg: "10px", xl: "10px", "2xl": "10px" },
      boxShadow: {
        menu: "0 8px 24px rgb(0 0 0 / 0.10), 0 0 0 1px rgb(0 0 0 / 0.04)",
        glow: "none",
        panel: "none",
        // Product windows float above the page.
        window: "0 1px 2px rgb(0 0 0 / 0.06), 0 30px 60px -24px rgb(0 0 0 / 0.28)",
      },
      maxWidth: { site: "1120px", prose: "680px" },
    },
  },
  plugins: [],
};
