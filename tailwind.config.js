/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pastel accents
        'sky-blue': '#a8c0ff', // Light Sky Blue
        'light-gray': '#f5f5f5', // Very Light Gray
        'primary-accent': '#7f9cf5', // Primary Sky-Blue for actions
      },
    },
  },
  plugins: [],
}