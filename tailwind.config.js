/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        muted: "var(--muted)",
        paper: "var(--paper)",
        ink: "var(--ink)",
        reef: "var(--reef)",
        coral: "var(--coral)",
        steel: "var(--steel)",
        marigold: "var(--marigold)",
        signal: "var(--signal)",
        gulf: "var(--gulf)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
  darkMode: "class",
};
