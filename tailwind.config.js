/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pastel-brown': '#D7CCC8',
        'pastel-dark': '#8D6E63',
        'pastel-cream': '#F5F5DC',
        'glass': 'rgba(255, 255, 255, 0.7)'
      }
    },
  },
  plugins: [],
}