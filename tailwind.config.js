/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}",],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { background: "var(--bg-color)", text: "var(--text-color)", },
    },
  },
  plugins: [],
}

