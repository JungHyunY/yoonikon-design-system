export const colors = {
  brand: {
    // Core Ranger Green (레인저 그린) Brand Tokens
    rangerGreen: {
      50: '#f6f7f2',
      100: '#e9ebe2',
      200: '#d4d9c7',
      300: '#b8c2a3',
      400: '#8a9a5b',
      500: '#6b7f42', // Core Ranger Green / 레인저 그린 메인
      600: '#556832',
      700: '#425126',
      800: '#323d1e',
      900: '#232b16',
      950: '#141a0d',
    },
    // Backward-compatible alias
    olive: {
      50: '#f6f7f2',
      100: '#e9ebe2',
      200: '#d4d9c7',
      300: '#b8c2a3',
      400: '#8a9a5b',
      500: '#6b7f42',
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
  // Dark & Light Surface & Typography Tokens
  dark: {
    surface: '#0f1113',
    surfaceSubtle: '#18181b',
    card: '#1e2024',
    border: '#27272a',
    // Dark Mode Text Hierarchy (고대비 화이트/실버)
    textPrimary: '#f4f4f5',   // High Contrast Crisp White
    textSecondary: '#a1a1aa', // Medium Titanium Gray
    textMuted: '#71717a',     // Subtle Slate
    textAccent: '#9bb068',    // High-visibility light olive on dark
  },
  light: {
    surface: '#f6f7f2',
    surfaceSubtle: '#e9ebe2',
    card: '#ffffff',
    border: '#d4d9c7',
    // Light Mode Text Hierarchy (선명한 딥 옵시디언 차콜)
    textPrimary: '#0f1113',   // Deep Matte Obsidian Charcoal
    textSecondary: '#52525b', // Slate Graphite
    textMuted: '#71717a',     // Subtle Muted Gray
    textAccent: '#4d5d28',    // Crisp deep olive on light
  },
  semantic: {
    success: '#6b7f42', // Tactical Olive Clean
    warning: '#dda15e', // Field Sand Gold
    danger: '#ef4444',
    info: '#8a9a5b'
  }
} as const;

export type ColorToken = typeof colors;
