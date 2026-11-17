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
        yoonikon: {
          // Core Brand 4-Color Foundation
          palette: {
            ivory: '#f6f1eb',
            stone: '#beb9b3',
            gold: '#ffedcb',
            teal: '#005b4b',
          },
          // Pine Teal (#005B4B)
          teal: {
            50: '#edf7f4',
            100: '#d7ece6',
            200: '#b2ded4',
            300: '#83cabd',
            400: '#3da591',
            500: '#005b4b',
            600: '#005042',
            700: '#004136',
            800: '#00332b',
            900: '#002620',
            950: '#001411',
          },
          // Backward-compatible olive mapped to new Pine Teal palette
          olive: {
            50: '#edf7f4',
            100: '#d7ece6',
            200: '#b2ded4',
            300: '#83cabd',
            400: '#3da591',
            500: '#005b4b',
            600: '#005042',
            700: '#004136',
            800: '#00332b',
            900: '#002620',
            950: '#001411',
          },
          // Warm Stone (#BEB9B3 & #F6F1EB)
          stone: {
            50: '#f6f1eb',
            100: '#ebe6df',
            200: '#d9d4cc',
            300: '#beb9b3',
            400: '#a39e98',
            500: '#88837d',
            600: '#6d6863',
            700: '#524d49',
            800: '#373431',
            900: '#1f1d1b',
            950: '#100f0e',
          },
          // Backward-compatible titanium mapped to Warm Stone
          titanium: {
            50: '#f6f1eb',
            100: '#ebe6df',
            200: '#d9d4cc',
            300: '#beb9b3',
            400: '#a39e98',
            500: '#88837d',
            600: '#6d6863',
            700: '#524d49',
            800: '#373431',
            900: '#1f1d1b',
            950: '#100f0e',
          },
          // Warm Gold / Cream (#FFEDCB)
          gold: {
            50: '#fffcf7',
            100: '#fff7e8',
            200: '#ffedcb',
            300: '#fde0a6',
            400: '#f5cb74',
            500: '#ffedcb',
            600: '#c58f2c',
            700: '#9b6c1f',
          },
          ivory: '#f6f1eb',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-teal': '0 0 20px -3px rgba(0, 91, 75, 0.45)',
        'glow-olive': '0 0 20px -3px rgba(0, 91, 75, 0.45)',
        'glow-gold': '0 0 20px -3px rgba(255, 237, 203, 0.5)',
        'glow-titanium': '0 0 20px -3px rgba(190, 185, 179, 0.25)',
      }
    },
  },
  plugins: [],
}
