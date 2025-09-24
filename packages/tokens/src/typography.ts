/**
 * Typography Tokens
 * Font families, sizes, weights, and line heights for consistent text styling
 */

import type { TypographyTokens } from './types';

// Default typography tokens
export const typographyTokens: TypographyTokens = {
  // Font families
  'font-family-base': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  'font-family-mono': 'ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  
  // Font sizes
  'font-size-xs': '0.75rem',   // 12px
  'font-size-sm': '0.875rem',  // 14px
  'font-size-md': '1rem',      // 16px - base size
  'font-size-lg': '1.125rem',  // 18px
  'font-size-xl': '1.25rem',   // 20px
  
  // Font weights
  'font-weight-normal': '400',
  'font-weight-medium': '500',
  'font-weight-semibold': '600',
  'font-weight-bold': '700',
  
  // Line heights
  'line-height-tight': '1.25',
  'line-height-normal': '1.5',
  'line-height-relaxed': '1.75',
};

// Extended typography scale
export const typographyScale = {
  // Font sizes (extended)
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem',  // 60px
    '7xl': '4.5rem',   // 72px
    '8xl': '6rem',     // 96px
    '9xl': '8rem',     // 128px
  },
  
  // Font weights (extended)
  fontWeight: {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },
  
  // Line heights (extended)
  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },
  
  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
};

// Component typography presets
export const componentTypography = {
  // Button typography
  button: {
    xs: {
      fontSize: typographyScale.fontSize.xs,
      fontWeight: typographyTokens['font-weight-medium'],
      lineHeight: typographyScale.lineHeight.none,
    },
    sm: {
      fontSize: typographyScale.fontSize.sm,
      fontWeight: typographyTokens['font-weight-medium'],
      lineHeight: typographyScale.lineHeight.none,
    },
    md: {
      fontSize: typographyTokens['font-size-md'],
      fontWeight: typographyTokens['font-weight-medium'],
      lineHeight: typographyScale.lineHeight.none,
    },
    lg: {
      fontSize: typographyTokens['font-size-lg'],
      fontWeight: typographyTokens['font-weight-medium'],
      lineHeight: typographyScale.lineHeight.none,
    },
    xl: {
      fontSize: typographyTokens['font-size-xl'],
      fontWeight: typographyTokens['font-weight-medium'],
      lineHeight: typographyScale.lineHeight.none,
    },
  },
  
  // Heading typography
  heading: {
    h1: {
      fontSize: typographyScale.fontSize['5xl'],
      fontWeight: typographyTokens['font-weight-bold'],
      lineHeight: typographyScale.lineHeight.tight,
    },
    h2: {
      fontSize: typographyScale.fontSize['4xl'],
      fontWeight: typographyTokens['font-weight-bold'],
      lineHeight: typographyScale.lineHeight.tight,
    },
    h3: {
      fontSize: typographyScale.fontSize['3xl'],
      fontWeight: typographyTokens['font-weight-semibold'],
      lineHeight: typographyScale.lineHeight.snug,
    },
    h4: {
      fontSize: typographyScale.fontSize['2xl'],
      fontWeight: typographyTokens['font-weight-semibold'],
      lineHeight: typographyScale.lineHeight.snug,
    },
    h5: {
      fontSize: typographyTokens['font-size-xl'],
      fontWeight: typographyTokens['font-weight-medium'],
      lineHeight: typographyScale.lineHeight.normal,
    },
    h6: {
      fontSize: typographyTokens['font-size-lg'],
      fontWeight: typographyTokens['font-weight-medium'],
      lineHeight: typographyScale.lineHeight.normal,
    },
  },
  
  // Body text typography
  body: {
    xs: {
      fontSize: typographyTokens['font-size-xs'],
      fontWeight: typographyTokens['font-weight-normal'],
      lineHeight: typographyTokens['line-height-normal'],
    },
    sm: {
      fontSize: typographyTokens['font-size-sm'],
      fontWeight: typographyTokens['font-weight-normal'],
      lineHeight: typographyTokens['line-height-normal'],
    },
    base: {
      fontSize: typographyTokens['font-size-md'],
      fontWeight: typographyTokens['font-weight-normal'],
      lineHeight: typographyTokens['line-height-normal'],
    },
    lg: {
      fontSize: typographyTokens['font-size-lg'],
      fontWeight: typographyTokens['font-weight-normal'],
      lineHeight: typographyTokens['line-height-relaxed'],
    },
  },
};

// Utility functions
export function getComponentTypography(
  component: keyof typeof componentTypography,
  variant: string
) {
  const componentTypographyMap = componentTypography[component];
  return componentTypographyMap[variant as keyof typeof componentTypographyMap];
}

// Font loading utilities
export const fontLoadingStrategy = {
  // Critical fonts that should be preloaded
  critical: [
    typographyTokens['font-family-base'],
  ],
  
  // Fonts that can be loaded asynchronously  
  async: [
    typographyTokens['font-family-mono'],
  ],
};

// Generate font preload links
export function generateFontPreloads(): string[] {
  return fontLoadingStrategy.critical.map(fontFamily => {
    // Extract first font from stack for preloading
    const firstFont = fontFamily.split(',')[0].trim().replace(/"/g, '');
    return `<link rel="preload" href="/fonts/${firstFont}.woff2" as="font" type="font/woff2" crossorigin>`;
  });
}