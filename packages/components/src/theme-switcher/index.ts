/**
 * Theme Controller - Modern Basis abstraction of DaisyUI theme-controller
 * Type-safe theme switching with our design system tokens
 */

// Import types for local use
import type { ThemeId } from './types.js';
import { STORAGE_KEY } from './types.js';

// Main component
export { ThemeSwitcherComponent } from './theme-switcher.component.js';

// Types
export type { ThemeId, ThemeChangeEvent, ControllerType, ThemeConfig } from './types.js';
export { THEMES, STORAGE_KEY } from './types.js';

// Helper function to get current theme from DOM
export function getCurrentTheme(): string | null {
  return document.documentElement.getAttribute('data-theme');
}

// Helper function to set theme programmatically
export function setTheme(theme: ThemeId): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

// Auto-register the component
if (typeof window !== 'undefined' && !customElements.get('theme-switcher')) {
  // Component will self-register via @customElement decorator when imported
}