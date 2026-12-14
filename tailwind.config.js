/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF8F3',
        sand: '#F2EADF',
        line: '#E6DCCD',
        bark: '#2A1D14',
        forest: { DEFAULT: '#1F3D2F', dark: '#142A20', light: '#2C5642' },
        brass: { DEFAULT: '#C8963E', light: '#E4BC6E', dark: '#9E7222' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(42,29,20,0.18)',
        lift: '0 24px 60px -20px rgba(20,42,32,0.35)',
      },
    },
  },
  plugins: [],
};
