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
        primary: '#1995AD',
        secondary: '#A1D6E2',
        background: '#F1F1F2',
        blue: '#3b82f6', // Added blue color definition
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
}
