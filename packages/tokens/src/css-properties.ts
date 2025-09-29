/**
 * CSS Custom Properties Export
 * Converts design tokens to CSS custom properties for runtime use with strict theme enforcement
 */

import {
  colorTokens,
  lightColorTokens,
  darkColorTokens,
  highContrastColorTokens,
  SUPPORTED_THEMES,
  THEME_REGISTRY,
  getColorTokens,
  type SupportedTheme
} from './colors';
import { sizeTokens } from './sizes';
import { radiusTokens } from './radius';
import { typographyTokens } from './typography';
import { spacingTokens } from './spacing';
import { animationTokens } from './animation';
import type { DesignTokens, CSSCustomProperties, ThemeConfig } from './types';

// Convert token objects to CSS custom properties
export function tokensToCSS<T extends Record<string, string>>(tokens: T, prefix: string = ''): string {
  return Object.entries(tokens)
    .map(([key, value]) => `  --${prefix}${key}: ${value};`)
    .join('\n');
}

// Generate complete CSS custom properties with strict theme validation
export function generateCSSCustomProperties(theme: SupportedTheme = 'light'): string {
  const colors = getColorTokens(theme); // This validates the theme at runtime

  return `
:root {
${tokensToCSS(colors, '')}
${tokensToCSS(sizeTokens, '')}
${tokensToCSS(radiusTokens, '')}
${tokensToCSS(typographyTokens, '')}
${tokensToCSS(spacingTokens, '')}
${tokensToCSS(animationTokens, '')}
}`.trim();
}

// Generate CSS for all supported themes with strict validation
export function generateAllThemesCSS(): string {
  const themes = SUPPORTED_THEMES.map(theme => {
    const colors = getColorTokens(theme);
    const selector = theme === 'light' ? ':root' : `:root[data-theme="${theme}"]`;
    const comment = theme === 'light' ? '/* Light theme (default) */' :
                   theme === 'dark' ? '/* Dark theme */' :
                   '/* High contrast theme - WCAG AAA compliant */';

    return `
${comment}
${selector} {
${tokensToCSS(colors, '')}
${tokensToCSS(sizeTokens, '')}
${tokensToCSS(radiusTokens, '')}
${tokensToCSS(typographyTokens, '')}
${tokensToCSS(spacingTokens, '')}
${tokensToCSS(animationTokens, '')}
}`;
  }).join('\n');

  return themes.trim();
}

// Generate theme-specific CSS custom properties (backwards compatibility)
export function generateThemeCSS(): string {
  return `
/* Light theme (default) */
:root {
${tokensToCSS(lightColorTokens, '')}
${tokensToCSS(sizeTokens, '')}
${tokensToCSS(radiusTokens, '')}
${tokensToCSS(typographyTokens, '')}
${tokensToCSS(spacingTokens, '')}
${tokensToCSS(animationTokens, '')}
}

/* Dark theme */
:root[data-theme="dark"],
[data-theme="dark"] {
${tokensToCSS(darkColorTokens, '')}
}

/* High contrast theme - WCAG AAA compliant */
:root[data-theme="high-contrast"],
[data-theme="high-contrast"] {
${tokensToCSS(highContrastColorTokens, '')}
}

/* System preference dark theme */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${tokensToCSS(darkColorTokens, '')}
  }
}`.trim();
}

// Generate button-specific CSS custom properties
export function generateButtonCSS(): string {
  return `
/* Button token mappings */
:root {
  /* Default button (primary) */
  --btn-color: var(--primary-content);
  --btn-bg: var(--primary);
  --btn-border: var(--primary);
  --btn-border-radius: var(--radius-selector);
  --btn-padding-x: 1rem;
  --btn-padding-y: 0.5rem;
  --btn-font-size: var(--font-size-md);
  --btn-font-weight: var(--font-weight-medium);
  --btn-line-height: var(--line-height-tight);
  --btn-border-width: 1px;
  --btn-transition: ${animationTokens['transition-fast']} ${animationTokens['ease-out']};
  --btn-focus-outline: 2px solid var(--primary);
  --btn-disabled-opacity: 0.6;
  
  /* Button hover states */
  --btn-hover-color: var(--primary-content);
  --btn-hover-bg: var(--primary-focus);
  --btn-hover-border: var(--primary-focus);
  
  /* Button active states */
  --btn-active-color: var(--primary-content);
  --btn-active-bg: var(--primary-focus);
  --btn-active-border: var(--primary-focus);
  --btn-active-transform: scale(0.98);
}

/* Button size variants - WCAG 2.1 AA compliant (≥44px touch targets) */
:root {
  --btn-xs-height: 2.75rem; /* 44px minimum for WCAG compliance */
  --btn-xs-padding-x: 0.75rem;
  --btn-xs-padding-y: 0.5rem;
  --btn-xs-font-size: var(--font-size-xs);

  --btn-sm-height: 2.75rem; /* 44px minimum for WCAG compliance */
  --btn-sm-padding-x: 1rem;
  --btn-sm-padding-y: 0.5rem;
  --btn-sm-font-size: var(--font-size-sm);

  --btn-md-height: 2.75rem; /* 44px minimum for WCAG compliance */
  --btn-md-padding-x: 1.25rem;
  --btn-md-padding-y: 0.5rem;
  --btn-md-font-size: var(--font-size-md);
  
  --btn-lg-height: 3rem;
  --btn-lg-padding-x: 1.5rem;
  --btn-lg-padding-y: 0.75rem;
  --btn-lg-font-size: var(--font-size-lg);
  
  --btn-xl-height: 3.5rem;
  --btn-xl-padding-x: 2rem;
  --btn-xl-padding-y: 1rem;
  --btn-xl-font-size: var(--font-size-xl);
}`.trim();
}

// Generate component-scoped CSS custom properties
export function generateComponentCSS(component: string): string {
  const componentMappings: Record<string, string> = {
    button: generateButtonCSS(),
    // Add other components as needed
  };
  
  return componentMappings[component] || '';
}

// Utility function to get CSS custom property name
export function getCSSCustomProperty(tokenName: string): string {
  return `var(--${tokenName})`;
}

// Utility function to create CSS custom property with fallback
export function getCSSCustomPropertyWithFallback(tokenName: string, fallback: string): string {
  return `var(--${tokenName}, ${fallback})`;
}

// Theme validation utilities
export function validateThemeIntegrity(theme: SupportedTheme): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  try {
    const tokens = getColorTokens(theme);

    // Validate all required color properties exist
    const requiredProperties = [
      'primary', 'primary-focus', 'primary-content',
      'secondary', 'secondary-focus', 'secondary-content',
      'accent', 'accent-focus', 'accent-content',
      'neutral', 'neutral-focus', 'neutral-content',
      'base-100', 'base-200', 'base-300', 'base-content',
      'success', 'success-content',
      'warning', 'warning-content',
      'error', 'error-content',
      'info', 'info-content'
    ];

    for (const prop of requiredProperties) {
      if (!tokens[prop as keyof typeof tokens]) {
        errors.push(`Missing required property: ${prop}`);
      }
    }

    // Validate HSL color format
    for (const [key, value] of Object.entries(tokens)) {
      if (typeof value === 'string' && !value.match(/^hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)$/)) {
        errors.push(`Invalid HSL format for ${key}: ${value}`);
      }
    }

  } catch (error) {
    errors.push(`Theme validation failed: ${error}`);
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Runtime theme switcher with validation
export function switchTheme(theme: string): { success: boolean; error?: string } {
  if (!isValidTheme(theme)) {
    return {
      success: false,
      error: `Invalid theme: ${theme}. Supported themes: ${SUPPORTED_THEMES.join(', ')}`
    };
  }

  const validation = validateThemeIntegrity(theme);
  if (!validation.isValid) {
    return {
      success: false,
      error: `Theme integrity check failed: ${validation.errors.join(', ')}`
    };
  }

  // Apply theme if we're in a browser environment
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }

  return { success: true };
}

// Export CSS as a string (for build systems)
export const lightThemeCSS = generateCSSCustomProperties('light');
export const darkThemeCSS = generateCSSCustomProperties('dark');
export const highContrastThemeCSS = generateCSSCustomProperties('high-contrast');
export const allThemesCSS = generateAllThemesCSS();
export const completeThemeCSS = generateThemeCSS(); // backwards compatibility
export const buttonComponentCSS = generateButtonCSS();

// Combined export for all CSS
export const allTokensCSS = `
${completeThemeCSS}

${buttonComponentCSS}
`.trim();

// Utility to write CSS to file (Node.js environments)
export function writeCSSToFile(css: string, filename: string): void {
  if (typeof window === 'undefined' && typeof require !== 'undefined') {
    try {
      const fs = require('fs');
      const path = require('path');
      
      // Ensure directory exists
      const dir = path.dirname(filename);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      
      // Write CSS file
      fs.writeFileSync(filename, css, 'utf8');
      console.log(`CSS written to ${filename}`);
    } catch (error) {
      console.error('Error writing CSS file:', error);
    }
  }
}

// Generate all CSS files for distribution
export function generateDistributionCSS(): Record<string, string> {
  // Import DaisyUI integration
  const { modernBasisThemeCSS } = require('./daisyui-css.js');

  return {
    // DaisyUI-compatible theme-only CSS (recommended)
    'daisyui-themes.css': modernBasisThemeCSS,

    // Legacy CSS (includes all component styles - not recommended)
    'tokens.css': allThemesCSS,
    'tokens-light.css': lightThemeCSS,
    'tokens-dark.css': darkThemeCSS,
    'tokens-high-contrast.css': highContrastThemeCSS,
    'button.css': buttonComponentCSS,
    'all.css': allTokensCSS,
  };
}