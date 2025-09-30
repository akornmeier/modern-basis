/**
 * Theme Controller types - Modern Basis abstraction of DaisyUI theme-controller
 * Restricts values to our design system's tokens
 */

export type ThemeId = 'modern-light' | 'modern-dark' | 'modern-high-contrast';

export type ControllerType = 'checkbox' | 'radio' | 'toggle' | 'dropdown';

export interface ThemeChangeEvent {
  theme: ThemeId;
  source: 'user' | 'system' | 'storage';
}

export interface ThemeConfig {
  label: string;
  icon?: string;
  ariaLabel?: string;
}

export interface ThemeSwitcherProps {
  type?: ControllerType;
  availableThemes?: ThemeId[];
  defaultTheme?: ThemeId;
  showLabels?: boolean;
  showIcons?: boolean;
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  'modern-light': {
    label: 'Light',
    icon: '☀️',
    ariaLabel: 'Switch to light theme'
  },
  'modern-dark': {
    label: 'Dark',
    icon: '🌙',
    ariaLabel: 'Switch to dark theme'
  },
  'modern-high-contrast': {
    label: 'High Contrast',
    icon: '🔲',
    ariaLabel: 'Switch to high contrast theme'
  }
} as const;

export const STORAGE_KEY = 'theme-preference';