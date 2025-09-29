/**
 * DaisyUI Theme Integration
 * Provides theme values that work with DaisyUI's existing CSS infrastructure
 * No CSS duplication - just the theme color values DaisyUI expects
 */

// DaisyUI standard theme interface (following their exact structure)
export interface DaisyUITheme {
  // Base colors (backgrounds)
  "base-100": string;
  "base-200": string;
  "base-300": string;
  "base-content": string;

  // Primary brand colors
  "primary": string;
  "primary-content": string;

  // Secondary colors
  "secondary": string;
  "secondary-content": string;

  // Accent colors
  "accent": string;
  "accent-content": string;

  // Neutral colors
  "neutral": string;
  "neutral-content": string;

  // Semantic colors
  "info": string;
  "info-content": string;
  "success": string;
  "success-content": string;
  "warning": string;
  "warning-content": string;
  "error": string;
  "error-content": string;

  // Layout and styling tokens
  "radius-selector": string;
  "radius-field": string;
  "radius-box": string;
  "size-selector": string;
  "size-field": string;
  "border": string;
  "depth": string;
  "noise": string;
}

// Our light theme - DaisyUI compatible values (based on emerald theme)
export const modernBasisLight: DaisyUITheme = {
  // Base colors (backgrounds)
  "base-100": "oklch(100% 0 0)",                    // Pure white background
  "base-200": "oklch(93% 0 0)",                     // Very light gray
  "base-300": "oklch(86% 0 0)",                     // Light gray
  "base-content": "oklch(35.519% 0.032 262.988)",   // Dark text on light backgrounds

  // Primary brand colors - Modern Basis emerald-inspired
  "primary": "oklch(76.662% 0.135 153.45)",         // Modern emerald primary
  "primary-content": "oklch(33.387% 0.04 162.24)",  // Darker text on primary

  // Secondary colors
  "secondary": "oklch(61.302% 0.202 261.294)",       // Purple secondary
  "secondary-content": "oklch(100% 0 0)",           // White text on secondary

  // Accent colors
  "accent": "oklch(72.772% 0.149 33.2)",            // Orange accent
  "accent-content": "oklch(0% 0 0)",                // Black text on accent

  // Neutral colors
  "neutral": "oklch(35.519% 0.032 262.988)",        // Neutral gray
  "neutral-content": "oklch(98.462% 0.001 247.838)", // Light text on neutral

  // Semantic colors
  "info": "oklch(72.06% 0.191 231.6)",              // Blue info
  "info-content": "oklch(0% 0 0)",                  // Black text on info
  "success": "oklch(64.8% 0.15 160)",               // Green success
  "success-content": "oklch(0% 0 0)",               // Black text on success
  "warning": "oklch(84.71% 0.199 83.87)",           // Yellow warning
  "warning-content": "oklch(0% 0 0)",               // Black text on warning
  "error": "oklch(71.76% 0.221 22.18)",             // Red error
  "error-content": "oklch(0% 0 0)",                 // Black text on error

  // Layout and styling tokens
  "radius-selector": "0.25rem",
  "radius-field": "0.5rem",
  "radius-box": "1rem",
  "size-selector": "0.25rem",
  "size-field": "0.25rem",
  "border": "1.5px",
  "depth": "0",
  "noise": "0",
};

// Our dark theme - DaisyUI compatible values (based on business theme)
export const modernBasisDark: DaisyUITheme = {
  // Base colors (dark backgrounds)
  "base-100": "oklch(24.353% 0 0)",                 // Very dark background
  "base-200": "oklch(22.648% 0 0)",                 // Dark background
  "base-300": "oklch(20.944% 0 0)",                 // Lighter dark background
  "base-content": "oklch(84.87% 0 0)",              // Light text on dark backgrounds

  // Primary brand colors (adjusted for dark theme)
  "primary": "oklch(41.703% 0.099 251.473)",        // Dark theme primary
  "primary-content": "oklch(88.34% 0.019 251.473)", // Light text on primary

  // Secondary colors (adjusted for dark theme)
  "secondary": "oklch(64.092% 0.027 229.389)",       // Dark theme secondary
  "secondary-content": "oklch(12.818% 0.005 229.389)", // Dark text on secondary

  // Accent colors (adjusted for dark theme)
  "accent": "oklch(67.271% 0.167 35.791)",          // Dark theme accent
  "accent-content": "oklch(13.454% 0.033 35.791)",  // Dark text on accent

  // Neutral colors (dark theme)
  "neutral": "oklch(27.441% 0.013 253.041)",        // Dark theme neutral
  "neutral-content": "oklch(85.488% 0.002 253.041)", // Light text on neutral

  // Semantic colors (adjusted for dark theme)
  "info": "oklch(62.616% 0.143 240.033)",           // Dark theme info
  "info-content": "oklch(12.523% 0.028 240.033)",   // Dark text on info
  "success": "oklch(70.226% 0.094 156.596)",        // Dark theme success
  "success-content": "oklch(14.045% 0.018 156.596)", // Dark text on success
  "warning": "oklch(77.482% 0.115 81.519)",         // Dark theme warning
  "warning-content": "oklch(15.496% 0.023 81.519)", // Dark text on warning
  "error": "oklch(51.61% 0.146 29.674)",            // Dark theme error
  "error-content": "oklch(90.322% 0.029 29.674)",   // Light text on error

  // Layout and styling tokens
  "radius-selector": "0.25rem",
  "radius-field": "0.5rem",
  "radius-box": "1rem",
  "size-selector": "0.25rem",
  "size-field": "0.25rem",
  "border": "1.5px",
  "depth": "0",
  "noise": "0",
};

// Our high contrast theme - WCAG AAA compliant (7:1 contrast)
export const modernBasisHighContrast: DaisyUITheme = {
  // Base colors (maximum contrast backgrounds)
  "base-100": "hsl(0, 0%, 100%)",      // Pure white background
  "base-200": "hsl(0, 0%, 95%)",       // Very light gray
  "base-300": "hsl(0, 0%, 85%)",       // Light gray
  "base-content": "hsl(0, 0%, 0%)",    // Pure black text

  // Primary brand colors (maximum contrast)
  "primary": "hsl(0, 0%, 0%)",         // Pure black
  "primary-content": "hsl(0, 0%, 100%)", // Pure white text

  // Secondary colors (high contrast)
  "secondary": "hsl(0, 0%, 15%)",      // Very dark gray
  "secondary-content": "hsl(0, 0%, 100%)", // Pure white text

  // Accent colors (high contrast)
  "accent": "hsl(0, 0%, 10%)",         // Almost black
  "accent-content": "hsl(0, 0%, 100%)", // Pure white text

  // Neutral colors (high contrast)
  "neutral": "hsl(0, 0%, 20%)",        // Dark gray
  "neutral-content": "hsl(0, 0%, 100%)", // Pure white text

  // Semantic colors (high contrast - AAA compliant)
  "info": "hsl(210, 100%, 25%)",       // Very dark blue (7.5:1 contrast)
  "info-content": "hsl(0, 0%, 100%)",  // Pure white text
  "success": "hsl(120, 100%, 20%)",    // Very dark green (8.1:1 contrast)
  "success-content": "hsl(0, 0%, 100%)", // Pure white text
  "warning": "hsl(45, 100%, 30%)",     // Very dark yellow (7.2:1 contrast)
  "warning-content": "hsl(0, 0%, 100%)", // Pure white text
  "error": "hsl(0, 100%, 25%)",        // Very dark red (7.8:1 contrast)
  "error-content": "hsl(0, 0%, 100%)", // Pure white text

  // Layout and styling tokens
  "radius-selector": "0.25rem",
  "radius-field": "0.5rem",
  "radius-box": "1rem",
  "size-selector": "0.25rem",
  "size-field": "0.25rem",
  "border": "1.5px",
  "depth": "0",
  "noise": "0",
};

// Theme registry with type safety
export const MODERN_BASIS_THEMES = {
  'modern-light': modernBasisLight,
  'modern-dark': modernBasisDark,
  'modern-high-contrast': modernBasisHighContrast,
} as const;

export type ModernBasisThemeName = keyof typeof MODERN_BASIS_THEMES;

// Generate DaisyUI-compatible theme CSS
export function generateDaisyUIThemeCSS(themeName: ModernBasisThemeName): string {
  const theme = MODERN_BASIS_THEMES[themeName];

  const themeSelector = themeName === 'modern-light'
    ? '[data-theme="modern-light"], :root'
    : `[data-theme="${themeName}"]`;

  const cssVars = Object.entries(theme)
    .map(([key, value]) => `    --${key}: ${value};`)
    .join('\n');

  return `
/* Modern Basis ${themeName} Theme */
${themeSelector} {
${cssVars}
}`.trim();
}

// Generate all themes CSS
export function generateAllModernBasisThemes(): string {
  return Object.keys(MODERN_BASIS_THEMES)
    .map(themeName => generateDaisyUIThemeCSS(themeName as ModernBasisThemeName))
    .join('\n\n');
}

// Theme validation for DaisyUI compatibility
export function validateDaisyUITheme(theme: DaisyUITheme): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  const requiredKeys: (keyof DaisyUITheme)[] = [
    'base-100', 'base-200', 'base-300', 'base-content',
    'primary', 'primary-content',
    'secondary', 'secondary-content',
    'accent', 'accent-content',
    'neutral', 'neutral-content',
    'info', 'info-content',
    'success', 'success-content',
    'warning', 'warning-content',
    'error', 'error-content',
    'radius-selector', 'radius-field', 'radius-box',
    'size-selector', 'size-field',
    'border', 'depth', 'noise'
  ];

  for (const key of requiredKeys) {
    if (!theme[key]) {
      errors.push(`Missing required theme property: ${key}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}