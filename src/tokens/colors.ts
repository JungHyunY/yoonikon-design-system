export const colors = {
  brand: {
    cyan: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8', // Friendly Primary Accent
      500: '#06b6d4', // Core Brand Cyan
      600: '#0891b2',
      700: '#0e7490',
      800: '#155e75',
      900: '#164e63',
    },
    violet: {
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#8b5cf6', // Friendly Lavender / Violet
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#5b21b6',
      900: '#4c1d95',
    }
  },
  // Everland Theme Park Inspired Palette
  everland: {
    magicPass: {
      light: '#fef3c7',
      primary: '#f59e0b', // Golden Magic Pass
      glow: '#fbbf24',
      dark: '#b45309'
    },
    garden: {
      light: '#d1fae5',
      primary: '#10b981', // Four Seasons Garden Emerald
      glow: '#34d399',
      dark: '#047857'
    },
    festivalRose: {
      light: '#ffe4e6',
      primary: '#f43f5e', // Rose Festival Carnival
      glow: '#fb7185',
      dark: '#be123c'
    },
    moonlight: {
      light: '#ede9fe',
      primary: '#8b5cf6', // Moonlight Parade Violet
      glow: '#a78bfa',
      dark: '#6d28d9'
    },
    starlightNavy: '#0b1120' // Night Parade Fireworks Sky
  },
  dark: {
    surface: '#090d16',
    surfaceSubtle: '#0f172a',
    card: '#1e293b',
    border: 'rgba(255, 255, 255, 0.08)',
    textPrimary: '#f8fafc',
    textSecondary: '#94a3b8',
    textMuted: '#64748b'
  },
  light: {
    surface: '#f8fafc',
    surfaceSubtle: '#f1f5f9',
    card: '#ffffff',
    border: 'rgba(15, 23, 42, 0.08)',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    textMuted: '#94a3b8'
  },
  semantic: {
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#06b6d4'
  }
} as const;

export type ColorToken = typeof colors;
