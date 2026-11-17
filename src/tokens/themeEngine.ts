/**
 * Yoonikon Design System (YDS) Cascade-Driven Theme Engine
 * Inspired by Meta's Astryx design system architecture.
 * Evaluates CSS custom properties directly at paint time with zero React component tree re-renders.
 */

export interface YDSThemeConfig {
  name: string;
  label: string;
  variables: {
    // Brand & Action
    '--yds-primary': string;
    '--yds-primary-hover': string;
    '--yds-primary-glow': string;
    '--yds-accent': string;
    
    // Backgrounds
    '--yds-bg-base': string;
    '--yds-bg-surface': string;
    '--yds-bg-card': string;
    '--yds-bg-elevated': string;
    
    // Typography
    '--yds-text-primary': string;
    '--yds-text-secondary': string;
    '--yds-text-muted': string;
    '--yds-text-accent': string;
    
    // Borders & Reticles
    '--yds-border-color': string;
    '--yds-reticle-color': string;
    '--yds-divider-color': string;
    
    // Status Diodes
    '--yds-diode-active': string;
    '--yds-diode-warning': string;
    '--yds-diode-danger': string;
  };
}

export const YDS_THEMES: Record<string, YDSThemeConfig> = {
  // 1. Core Tactical HUD (Standard Aerospace Ranger Green)
  ranger: {
    name: 'ranger',
    label: 'Ranger Tactical HUD (기본)',
    variables: {
      '--yds-primary': '#6B7F42',
      '--yds-primary-hover': '#556832',
      '--yds-primary-glow': 'rgba(107, 127, 66, 0.25)',
      '--yds-accent': '#DDA15E',
      '--yds-bg-base': '#0F1113',
      '--yds-bg-surface': '#18181B',
      '--yds-bg-card': '#18181B',
      '--yds-bg-elevated': '#1E2024',
      '--yds-text-primary': '#F4F4F5',
      '--yds-text-secondary': '#A1A1AA',
      '--yds-text-muted': '#71717A',
      '--yds-text-accent': '#8A9A5B',
      '--yds-border-color': '#27272A',
      '--yds-reticle-color': '#6B7F42',
      '--yds-divider-color': 'rgba(255, 255, 255, 0.08)',
      '--yds-diode-active': '#10B981',
      '--yds-diode-warning': '#F59E0B',
      '--yds-diode-danger': '#EF4444'
    }
  },

  // 2. Titanium Stealth (Ultra-Monochrome Night Operations)
  stealth: {
    name: 'stealth',
    label: 'Titanium Stealth (야간 옵시디언)',
    variables: {
      '--yds-primary': '#71717A',
      '--yds-primary-hover': '#52525B',
      '--yds-primary-glow': 'rgba(161, 161, 170, 0.2)',
      '--yds-accent': '#E4E4E7',
      '--yds-bg-base': '#08080A',
      '--yds-bg-surface': '#111113',
      '--yds-bg-card': '#111113',
      '--yds-bg-elevated': '#18181C',
      '--yds-text-primary': '#FFFFFF',
      '--yds-text-secondary': '#A1A1AA',
      '--yds-text-muted': '#52525B',
      '--yds-text-accent': '#D4D4D8',
      '--yds-border-color': '#1F1F23',
      '--yds-reticle-color': '#A1A1AA',
      '--yds-divider-color': 'rgba(255, 255, 255, 0.06)',
      '--yds-diode-active': '#6EE7B7',
      '--yds-diode-warning': '#FCD34D',
      '--yds-diode-danger': '#FCA5A5'
    }
  },

  // 3. Amber Alert (High-Contrast Incident Response)
  amberAlert: {
    name: 'amberAlert',
    label: 'Amber Alert (비상 인시던트 관제)',
    variables: {
      '--yds-primary': '#DDA15E',
      '--yds-primary-hover': '#C58F2C',
      '--yds-primary-glow': 'rgba(221, 161, 94, 0.3)',
      '--yds-accent': '#EF4444',
      '--yds-bg-base': '#120F0B',
      '--yds-bg-surface': '#1C1710',
      '--yds-bg-card': '#1C1710',
      '--yds-bg-elevated': '#251E14',
      '--yds-text-primary': '#FFFBEB',
      '--yds-text-secondary': '#FCD34D',
      '--yds-text-muted': '#B45309',
      '--yds-text-accent': '#F59E0B',
      '--yds-border-color': '#3A2E1C',
      '--yds-reticle-color': '#DDA15E',
      '--yds-divider-color': 'rgba(221, 161, 94, 0.15)',
      '--yds-diode-active': '#F59E0B',
      '--yds-diode-warning': '#EF4444',
      '--yds-diode-danger': '#DC2626'
    }
  },

  // 4. Cyber Field (Deep Pine Teal Classic)
  cyberField: {
    name: 'cyberField',
    label: 'Cyber Field (파인 틸 클래식)',
    variables: {
      '--yds-primary': '#005B4B',
      '--yds-primary-hover': '#004136',
      '--yds-primary-glow': 'rgba(0, 91, 75, 0.25)',
      '--yds-accent': '#FFEDCB',
      '--yds-bg-base': '#081210',
      '--yds-bg-surface': '#0D1E1A',
      '--yds-bg-card': '#0D1E1A',
      '--yds-bg-elevated': '#122923',
      '--yds-text-primary': '#F6F1EB',
      '--yds-text-secondary': '#B2DED4',
      '--yds-text-muted': '#3DA591',
      '--yds-text-accent': '#83CABD',
      '--yds-border-color': '#16362E',
      '--yds-reticle-color': '#3DA591',
      '--yds-divider-color': 'rgba(0, 91, 75, 0.2)',
      '--yds-diode-active': '#34D399',
      '--yds-diode-warning': '#FBBF24',
      '--yds-diode-danger': '#F87171'
    }
  }
};

/**
 * Astryx defineTheme implementation for YDS
 * Creates a valid theme config with default fallbacks and custom overrides.
 */
export function defineTheme(config: Partial<YDSThemeConfig> & { name: string }): YDSThemeConfig {
  const base = YDS_THEMES[config.name] || YDS_THEMES.ranger;
  return {
    name: config.name,
    label: config.label || `${config.name} Custom Theme`,
    variables: {
      ...base.variables,
      ...(config.variables || {})
    }
  };
}

/**
 * Applies CSS variables directly to :root or target element.
 * Zero React component tree re-rendering required.
 */
export function applyTheme(
  themeNameOrConfig: string | YDSThemeConfig,
  targetElement: HTMLElement = typeof document !== 'undefined' ? document.documentElement : (null as any)
): void {
  if (!targetElement) return;

  const theme =
    typeof themeNameOrConfig === 'string'
      ? YDS_THEMES[themeNameOrConfig] || YDS_THEMES.ranger
      : themeNameOrConfig;

  Object.entries(theme.variables).forEach(([key, val]) => {
    targetElement.style.setProperty(key, val);
  });

  targetElement.setAttribute('data-yds-theme', theme.name);
}

/**
 * Retrieves the currently active theme name from the root element.
 */
export function getActiveTheme(targetElement: HTMLElement = typeof document !== 'undefined' ? document.documentElement : (null as any)): string {
  if (!targetElement) return 'ranger';
  return targetElement.getAttribute('data-yds-theme') || 'ranger';
}
