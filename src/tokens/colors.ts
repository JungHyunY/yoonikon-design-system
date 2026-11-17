export const yoonikonColors = {
  ivory: '#f6f1eb',
  stone: '#beb9b3',
  gold: '#ffedcb',
  teal: '#005b4b',
} as const;

export const colors = {
  // Core 4-Color Brand Foundation
  palette: yoonikonColors,

  brand: {
    // Core Pine Teal (메인 브랜드 토큰 #005B4B)
    pineTeal: {
      50: '#edf7f4',
      100: '#d7ece6',
      200: '#b2ded4',
      300: '#83cabd',
      400: '#3da591',
      500: '#005b4b', // Core Brand Primary
      600: '#005042',
      700: '#004136',
      800: '#00332b',
      900: '#002620',
      950: '#001411',
    },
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
    // Backward-compatible alias for existing components
    rangerGreen: {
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
    // Warm Stone Neutrals (#BEB9B3 & #F6F1EB)
    warmStone: {
      50: '#f6f1eb', // Warm Ivory Surface
      100: '#ebe6df',
      200: '#d9d4cc',
      300: '#beb9b3', // Muted Stone Neutral / Border
      400: '#a39e98',
      500: '#88837d',
      600: '#6d6863',
      700: '#524d49',
      800: '#373431',
      900: '#1f1d1b',
      950: '#100f0e',
    },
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
    // Backward-compatible alias for titanium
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
    // Warm Gold & Cream Accents (#FFEDCB)
    warmGold: {
      50: '#fffcf7',
      100: '#fff7e8',
      200: '#ffedcb', // Accent Pale Gold
      300: '#fde0a6',
      400: '#f5cb74',
      500: '#e5b144',
      600: '#c58f2c',
      700: '#9b6c1f',
      800: '#755018',
      900: '#523712',
    },
    gold: {
      200: '#ffedcb',
      400: '#f5cb74',
      500: '#ffedcb', // Warm Gold Accent
      600: '#c58f2c',
    }
  },
  // Dark & Light Surface & Typography Tokens
  dark: {
    surface: '#100f0e',
    surfaceSubtle: '#1f1d1b',
    card: '#242220',
    border: '#373431',
    // Dark Mode Text Hierarchy
    textPrimary: '#f6f1eb',   // Warm Ivory White (#f6f1eb)
    textSecondary: '#beb9b3', // Warm Stone Gray (#beb9b3)
    textMuted: '#88837d',
    textAccent: '#3da591',    // Teal Accent
  },
  light: {
    surface: '#f6f1eb',       // Warm Ivory Light Surface (#f6f1eb)
    surfaceSubtle: '#ebe6df',
    card: '#ffffff',
    border: '#beb9b3',        // Warm Stone Border (#beb9b3)
    // Light Mode Text Hierarchy
    textPrimary: '#100f0e',   // Deep Charcoal
    textSecondary: '#524d49',
    textMuted: '#88837d',
    textAccent: '#005b4b',    // Core Pine Teal Accent (#005b4b)
  },
  semantic: {
    success: '#005b4b', // Core Pine Teal
    warning: '#ffedcb', // Warm Gold Accent
    danger: '#ef4444',
    info: '#3da591'
  }
} as const;

export type ColorToken = typeof colors;
