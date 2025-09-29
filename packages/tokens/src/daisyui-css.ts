/**
 * DaisyUI CSS Integration
 * Generates only theme values - relies on DaisyUI for component CSS
 */

import {
  MODERN_BASIS_THEMES,
  generateAllModernBasisThemes,
  type ModernBasisThemeName,
  type DaisyUITheme
} from './daisyui-themes.js';

// Generate minimal CSS that works with DaisyUI
export function generateMinimalThemeCSS(): string {
  return `
/* Modern Basis Themes for DaisyUI */
/* Use with: npm install daisyui */
/* Add to tailwind.config.js: plugins: [require('daisyui')] */

${generateAllModernBasisThemes()}

/* System preference support */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --base-100: hsl(220, 13%, 9%);
    --base-200: hsl(220, 13%, 13%);
    --base-300: hsl(220, 13%, 18%);
    --base-content: hsl(220, 13%, 91%);
    --primary: hsl(214, 100%, 60%);
    --primary-content: hsl(0, 0%, 0%);
    --secondary: hsl(267, 57%, 60%);
    --secondary-content: hsl(0, 0%, 0%);
    --accent: hsl(160, 84%, 49%);
    --accent-content: hsl(0, 0%, 0%);
    --neutral: hsl(220, 13%, 69%);
    --neutral-content: hsl(220, 13%, 18%);
    --info: hsl(200, 94%, 76%);
    --info-content: hsl(220, 13%, 9%);
    --success: hsl(160, 84%, 49%);
    --success-content: hsl(0, 0%, 0%);
    --warning: hsl(43, 96%, 66%);
    --warning-content: hsl(0, 0%, 0%);
    --error: hsl(0, 72%, 61%);
    --error-content: hsl(0, 0%, 100%);
  }
}

@media (prefers-contrast: more) {
  :root:not([data-theme]) {
    --base-100: hsl(0, 0%, 100%);
    --base-200: hsl(0, 0%, 95%);
    --base-300: hsl(0, 0%, 85%);
    --base-content: hsl(0, 0%, 0%);
    --primary: hsl(0, 0%, 0%);
    --primary-content: hsl(0, 0%, 100%);
    --secondary: hsl(0, 0%, 15%);
    --secondary-content: hsl(0, 0%, 100%);
    --accent: hsl(0, 0%, 10%);
    --accent-content: hsl(0, 0%, 100%);
    --neutral: hsl(0, 0%, 20%);
    --neutral-content: hsl(0, 0%, 100%);
    --info: hsl(210, 100%, 25%);
    --info-content: hsl(0, 0%, 100%);
    --success: hsl(120, 100%, 20%);
    --success-content: hsl(0, 0%, 100%);
    --warning: hsl(45, 100%, 30%);
    --warning-content: hsl(0, 0%, 100%);
    --error: hsl(0, 100%, 25%);
    --error-content: hsl(0, 0%, 100%);
  }
}`.trim();
}

// Theme switcher that works with DaisyUI
export function setDaisyUITheme(theme: ModernBasisThemeName | 'system' | 'auto'): void {
  if (typeof document === 'undefined') return;

  const html = document.documentElement;

  if (theme === 'system' || theme === 'auto') {
    // Remove data-theme to let system preferences take over
    html.removeAttribute('data-theme');
  } else {
    // Set specific theme
    html.setAttribute('data-theme', theme);
  }

  // Optional: Save preference
  try {
    localStorage.setItem('modern-basis-theme', theme);
  } catch (e) {
    // localStorage not available (SSR, etc.)
  }
}

// Get current theme
export function getCurrentTheme(): ModernBasisThemeName | 'system' {
  if (typeof document === 'undefined') return 'system';

  const html = document.documentElement;
  const dataTheme = html.getAttribute('data-theme') as ModernBasisThemeName;

  return dataTheme && dataTheme in MODERN_BASIS_THEMES ? dataTheme : 'system';
}

// Initialize theme from localStorage or system preference
export function initializeTheme(): void {
  if (typeof document === 'undefined') return;

  try {
    const saved = localStorage.getItem('modern-basis-theme') as ModernBasisThemeName | 'system';
    if (saved) {
      setDaisyUITheme(saved);
    }
  } catch (e) {
    // localStorage not available, use system default
  }
}

// Export for build systems
export const modernBasisThemeCSS = generateMinimalThemeCSS();

// Usage instructions
export const USAGE_INSTRUCTIONS = `
# Modern Basis + DaisyUI Integration

1. Install DaisyUI:
   npm install daisyui

2. Add to tailwind.config.js:
   module.exports = {
     plugins: [require('daisyui')],
     daisyui: {
       themes: ['modern-light', 'modern-dark', 'modern-high-contrast']
     }
   }

3. Import our theme CSS:
   import '@modern-basis/tokens/dist/daisyui-themes.css';

4. Use DaisyUI components with our themes:
   <button class="btn btn-primary" data-theme="modern-light">
     Button
   </button>

5. Theme switching:
   import { setDaisyUITheme } from '@modern-basis/tokens';
   setDaisyUITheme('modern-dark');
`;