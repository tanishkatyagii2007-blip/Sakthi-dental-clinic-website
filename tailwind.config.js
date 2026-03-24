/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'clinic-blue': '#2563eb', // [cite: 228]
        'clinic-pink': '#ec4899',
      }
    },
  },
  plugins: [],
}