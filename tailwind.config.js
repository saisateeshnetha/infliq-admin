/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#5f03ff',
          pressed: '#4900cc',
          subtle: '#f2eefd',
        },
        infliq: {
          canvas: '#ffffff',
          darkCanvas: '#0c0a1d',
          darkCard: '#1e1d30',
          darkNav: '#110f24',
          darkBorder: '#29263d',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '18px',
        control: '12px',
      },
    },
  },
  plugins: [],
};
