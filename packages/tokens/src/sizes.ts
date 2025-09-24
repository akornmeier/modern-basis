/**
 * Size Tokens - DaisyUI Compatible Structure
 * Defines consistent sizing for form elements and interactive components
 */

import type { SizeTokens } from './types';

// Default size tokens following DaisyUI structure
export const sizeTokens: SizeTokens = {
  // Size for selector elements (buttons, select dropdowns, etc.)
  'size-selector': '2.5rem', // 40px - Standard interactive element height
  
  // Size for field elements (input fields, textareas, etc.)  
  'size-field': '3rem', // 48px - Standard form field height
};

// Extended size scale for component variants
export const componentSizes = {
  // Extra small
  xs: {
    height: '1.5rem', // 24px
    padding: '0.25rem 0.5rem', // 4px 8px
    fontSize: '0.75rem', // 12px
  },
  
  // Small
  sm: {
    height: '2rem', // 32px
    padding: '0.375rem 0.75rem', // 6px 12px
    fontSize: '0.875rem', // 14px
  },
  
  // Medium (default)
  md: {
    height: '2.5rem', // 40px - matches size-selector
    padding: '0.5rem 1rem', // 8px 16px
    fontSize: '1rem', // 16px
  },
  
  // Large
  lg: {
    height: '3rem', // 48px - matches size-field
    padding: '0.75rem 1.5rem', // 12px 24px
    fontSize: '1.125rem', // 18px
  },
  
  // Extra large
  xl: {
    height: '3.5rem', // 56px
    padding: '1rem 2rem', // 16px 32px
    fontSize: '1.25rem', // 20px
  },
};

// Icon sizes for consistent icon scaling
export const iconSizes = {
  xs: '0.75rem', // 12px
  sm: '1rem',    // 16px
  md: '1.25rem', // 20px
  lg: '1.5rem',  // 24px
  xl: '2rem',    // 32px
};

// Container and layout sizes
export const containerSizes = {
  'container-xs': '20rem',   // 320px
  'container-sm': '24rem',   // 384px  
  'container-md': '28rem',   // 448px
  'container-lg': '32rem',   // 512px
  'container-xl': '36rem',   // 576px
  'container-2xl': '42rem',  // 672px
  'container-3xl': '48rem',  // 768px
  'container-4xl': '56rem',  // 896px
  'container-5xl': '64rem',  // 1024px
  'container-6xl': '72rem',  // 1152px
  'container-7xl': '80rem',  // 1280px
};

// Breakpoint sizes for responsive design
export const breakpoints = {
  sm: '640px',
  md: '768px', 
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Utility function to get component size values
export function getComponentSize(size: keyof typeof componentSizes) {
  return componentSizes[size];
}

// Utility function to get icon size
export function getIconSize(size: keyof typeof iconSizes): string {
  return iconSizes[size];
}

// Utility function to convert rem to px (assuming 16px base)
export function remToPx(rem: string): number {
  const numValue = parseFloat(rem.replace('rem', ''));
  return numValue * 16;
}

// Utility function to convert px to rem
export function pxToRem(px: number): string {
  return `${px / 16}rem`;
}

// Validate size token format
export function isValidSizeToken(size: string): boolean {
  const sizeRegex = /^\d+(\.\d+)?(rem|px|em|%)$/;
  return sizeRegex.test(size);
}