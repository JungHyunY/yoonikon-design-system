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
          // Tactical Olive Green (국방색)
          olive: {
            50: '#f6f7f2',
            100: '#e9ebe2',
            200: '#d4d9c7',
            300: '#b8c2a3',
            400: '#8a9a5b',
            500: '#6b7f42', // Core Tactical Olive / 국방색 메인
            600: '#556832',
            700: '#425126',
            800: '#323d1e',
            900: '#232b16',
            950: '#141a0d',
          },
          // Matte Titanium
          titanium: {
            50: '#fafafa',
            100: '#f4f4f5',
            200: '#e4e4e7',
            300: '#d4d4d8',
            400: '#a1a1aa',
            500: '#71717a',
            600: '#52525b',
            700: '#3f3f46',
            800: '#27272a',
            900: '#18181b',
            950: '#0f1113', // Deep Field Obsidian
          },
          // Tactical Accents
          gold: {
            400: '#fbbf24',
            500: '#dda15e', // Field Sand Gold
            600: '#d97706',
          }
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-olive': '0 0 20px -3px rgba(107, 127, 66, 0.4)',
        'glow-titanium': '0 0 20px -3px rgba(212, 212, 216, 0.2)',
      }
    },
  },
  plugins: [],
}
