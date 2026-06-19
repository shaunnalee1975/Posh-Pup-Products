/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paw: {
          50: '#fef7ee',
          100: '#fdedd3',
          200: '#f9d8a5',
          300: '#f5bc6d',
          400: '#f09f3d',
          500: '#ec8416',
          600: '#dd690c',
          700: '#b74e0c',
          800: '#923d11',
          900: '#763411',
        },
      },
    },
  },
  plugins: [],
}