/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f3ff',
          100: '#ebe9fe',
          200: '#d9d6fe',
          300: '#bdb4fe',
          400: '#9b8afb',
          500: '#7c5cf7',
          600: '#683feb',
          700: '#592ed6',
          800: '#4825b0',
          900: '#3c208e',
          950: '#231162',
        },
        darkbg: '#0c0d12',
        darkcard: '#13151b',
        darkcardborder: '#232631',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft-card': '0 20px 40px -15px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.05)',
        'hero-card': '0 25px 50px -12px rgba(104, 63, 235, 0.25)',
      }
    },
  },
  plugins: [],
}
