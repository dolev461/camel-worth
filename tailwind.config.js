/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'camel-gold': '#DAA520',
        'camel-sand': '#F4A460',
        'camel-brown': '#8B4513',
      },
    },
  },
  plugins: [],
}
