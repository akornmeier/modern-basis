/**
 * CSS Custom Properties Export
 * Converts design tokens to CSS custom properties for runtime use
 */

import { colorTokens, lightColorTokens, darkColorTokens } from './colors';
import { sizeTokens } from './sizes';
import { radiusTokens } from './radius';
import { typographyTokens } from './typography';
import { spacingTokens } from './spacing';
import { animationTokens } from './animation';
import type { DesignTokens, CSSCustomProperties } from './types';

// Convert token objects to CSS custom properties
export function tokensToCSS<T extends Record<string, string>>(tokens: T, prefix: string = ''): string {
  return Object.entries(tokens)
    .map(([key, value]) => `  --${prefix}${key}: ${value};`)
    .join('\n');
}

// Generate complete CSS custom properties
export function generateCSSCustomProperties(theme: 'light' | 'dark' = 'light'): string {
  const colors = theme === 'dark' ? darkColorTokens : lightColorTokens;
  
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

// Generate theme-specific CSS custom properties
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

// Export CSS as a string (for build systems)
export const lightThemeCSS = generateCSSCustomProperties('light');
export const darkThemeCSS = generateCSSCustomProperties('dark');
export const completeThemeCSS = generateThemeCSS();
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
  return {
    'tokens.css': completeThemeCSS,
    'tokens-light.css': lightThemeCSS,
    'tokens-dark.css': darkThemeCSS,
    'button.css': buttonComponentCSS,
    'all.css': allTokensCSS,
  };
}