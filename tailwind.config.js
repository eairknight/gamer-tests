/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'playful-green': '#00d632',
        'playful-dark': '#1a1a1a',
        'playful-darker': '#0d0d0d',
      },
    },
  },
  plugins: [],
}