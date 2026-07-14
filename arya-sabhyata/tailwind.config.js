/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#1e293b', // Primary Deep Navy
          800: '#334155',
        },
        gold: {
          600: '#d97706', // Primary Accent Gold
          500: '#f59e0b',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'], // Trust and authority
        sans: ['Inter', 'system-ui', 'sans-serif'], // Modernity
      },
    },
  },
  plugins: [],
}