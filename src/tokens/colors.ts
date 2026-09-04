export const colors = {
  brand: {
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
      950: '#0f1113', // Matte Field Obsidian
    },
    gold: {
      400: '#fbbf24',
      500: '#dda15e', // Field Sand Gold
      600: '#d97706',
    }
  },
  // Dark & Light Surface Tokens
  dark: {
    surface: '#0f1113',
    surfaceSubtle: '#18181b',
    card: '#1e2024',
    border: '#27272a',
    textPrimary: '#f4f4f5',
    textSecondary: '#a1a1aa',
    textMuted: '#71717a'
  },
  light: {
    surface: '#f6f7f2',
    surfaceSubtle: '#e9ebe2',
    card: '#ffffff',
    border: '#d4d9c7',
    textPrimary: '#18181b',
    textSecondary: '#52525b',
    textMuted: '#71717a'
  },
  semantic: {
    success: '#6b7f42', // Tactical Olive Clean
    warning: '#dda15e', // Field Sand Gold
    danger: '#ef4444',
    info: '#8a9a5b'
  }
} as const;

export type ColorToken = typeof colors;
