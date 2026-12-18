const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './src/**/*.{js,ts,jsx,tsx,md,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-source-sans)', ...defaultTheme.fontFamily.sans],
        heading: ['var(--font-spectral)', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        primary: {
          DEFAULT: '#013328',
          50: '#f1f6f4',
          100: '#dce9e4',
          200: '#b9d3cb',
          300: '#86b3a6',
          400: '#4e8c7c',
          500: '#256b59',
          600: '#0e5142',
          700: '#013328',
          800: '#012a21',
          900: '#01221b',
          950: '#01130f',
        },
        highlight: {
          DEFAULT: '#cc8b65',
          50: '#fbf5f1',
          100: '#f5e8df',
          200: '#ead1bf',
          300: '#ddb498',
          400: '#d39f7e',
          500: '#cc8b65',
          600: '#b3714c',
          700: '#92593c',
          800: '#744630',
          900: '#5a3628',
        },
        accent: {
          DEFAULT: '#cc8b65',
          50: '#fbf5f1',
          100: '#f5e8df',
          200: '#ead1bf',
          300: '#ddb498',
          400: '#d39f7e',
          500: '#cc8b65',
          600: '#b3714c',
          700: '#92593c',
          800: '#744630',
          900: '#5a3628',
        },
        forest: '#013328',
        cream: '#ffffff',
        paper: '#ffffff',
        ink: '#100c0d',
        terracotta: '#cc8b65',
        issue: {
          red: '#e23d30',
          blue: '#52a8d9',
          orange: '#e6883a',
          black: '#0a0a0a',
        },
      },
    },
  },
  darkMode: 'class',
};
