/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  screens: {
    'xs': '320px', // For 320px devices
    'smx': '380px', // For devices greater than 380px
  },
  plugins: [],
}