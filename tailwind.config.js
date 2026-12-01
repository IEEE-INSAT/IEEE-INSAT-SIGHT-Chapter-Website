/** @type {import('tailwindcss').Config} */
const svgToDataUri = require('mini-svg-data-uri');

const { default: flattenColorPalette } = require('tailwindcss/lib/util/flattenColorPalette');

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx}', './node_modules/preline/preline.js', './index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"DM Sans"', 'sans-serif'],
        serif: ['"Merriweather"', 'serif'],
        mono: ['"Fira Code"', 'monospace'],
      },

      colors: {
        // IEEE SIGHT brand palette (from the official SIGHT lockup)
        sight: {
          50: '#FFF6ED',
          100: '#FFEAD4',
          200: '#FFD1A8',
          300: '#FDB071',
          400: '#F98538',
          500: '#EE6A12',
          600: '#C25100', // SIGHT orange
          700: '#9C3F06',
          800: '#7D340C',
          900: '#662C0D',
          950: '#3A1403',
        },
        ieee: {
          50: '#EEF8FF',
          100: '#D8EEFF',
          200: '#B9E2FF',
          300: '#89D1FF',
          400: '#4FB6FF',
          500: '#1B8FD6',
          600: '#00629B', // IEEE blue
          700: '#00507F',
          800: '#034469',
          900: '#0A3957',
          950: '#06243A',
        },
        ink: {
          DEFAULT: '#06131F',
          800: '#0D2133',
          900: '#091A29',
        },
        sand: '#FBF8F4',
      },

      fontOpticalSizing: 'auto',

      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        spotlight: 'spotlight 2s ease .75s 1 forwards',
        aurora: 'aurora 60s linear infinite',
      },
      keyframes: {
        aurora: {
          from: {
            backgroundPosition: '50% 50%, 50% 50%',
          },
          to: {
            backgroundPosition: '350% 50%, 350% 50%',
          },
        },
        spotlight: {
          '0%': {
            opacity: 0,
            transform: 'translate(-72%, -62%) scale(0.5)',
          },
          '100%': {
            opacity: 1,
            transform: 'translate(-50%,-40%) scale(1)',
          },
        },
      },
    },
  },
  darkMode: 'class',
  plugins: [
    require('@tailwindcss/forms'),
    require('preline/plugin'),
    require('@tailwindcss/typography'),
    addVariablesForColors,
    function ({ matchUtilities, theme }) {
      matchUtilities(
        {
          'bg-grid': value => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`,
            )}")`,
          }),
          'bg-grid-small': value => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="8" height="8" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`,
            )}")`,
          }),
          'bg-dot': value => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16" fill="none"><circle fill="${value}" id="pattern-circle" cx="10" cy="10" r="1.6257413380501518"></circle></svg>`,
            )}")`,
          }),
        },
        { values: flattenColorPalette(theme('backgroundColor')), type: 'color' },
      );
    },
  ],
};

function addVariablesForColors({ addBase, theme }) {
  let allColors = flattenColorPalette(theme('colors'));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val]),
  );

  addBase({
    ':root': newVars,
  });
}
