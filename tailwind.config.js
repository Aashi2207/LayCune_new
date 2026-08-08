/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette sampled directly from the LayCune logo
        ink: '#070C12',        // page background (deepest navy-black)
        surface: '#0E1822',    // raised dark surface
        navy: '#1C2E3F',       // logo navy
        navyLt: '#2A4359',
        gold: '#C7A34D',       // logo gold
        goldLt: '#E2C783',
        goldDk: '#8A6D26',     // gold that stays legible on light backgrounds
        mist: '#DDE6EF',       // primary text on dark
        muted: '#93A7B8',      // secondary text on dark
        ivory: '#F6F3EC',      // light section background
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
