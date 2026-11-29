/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#4A1026',
          deep: '#2F0817',
          maroon: '#681C35',
        },
        gold: {
          DEFAULT: '#C5A15B',
          muted: '#A98748',
          light: '#DFC791',
        },
        champagne: {
          DEFAULT: '#E8D7B5',
          soft: '#F3EBDD',
        },
        ivory: {
          DEFAULT: '#F8F5EF',
          pure: '#FDFBF7',
        },
        midnight: '#171514',
        rose: {
          soft: '#D9A7A5',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif Devanagari"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -15px rgba(74, 16, 38, 0.12)',
        gold: '0 10px 30px -10px rgba(197, 161, 91, 0.35)',
      },
      letterSpacing: {
        editorial: '0.22em',
      },
    },
  },
  plugins: [],
};
