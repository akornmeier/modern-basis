/**
 * Spacing Tokens
 * Consistent spacing values for padding, margins, and gaps
 */

import type { SpacingTokens } from './types';

// Default spacing tokens
export const spacingTokens: SpacingTokens = {
  'spacing-xs': '0.25rem',  // 4px
  'spacing-sm': '0.5rem',   // 8px
  'spacing-md': '1rem',     // 16px
  'spacing-lg': '1.5rem',   // 24px
  'spacing-xl': '2rem',     // 32px
  'spacing-2xl': '3rem',    // 48px
  'spacing-3xl': '4rem',    // 64px
};

// Extended spacing scale
export const spacingScale = {
  0: '0',
  px: '1px',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  1.5: '0.375rem',  // 6px
  2: '0.5rem',      // 8px
  2.5: '0.625rem',  // 10px
  3: '0.75rem',     // 12px
  3.5: '0.875rem',  // 14px
  4: '1rem',        // 16px
  5: '1.25rem',     // 20px
  6: '1.5rem',      // 24px
  7: '1.75rem',     // 28px
  8: '2rem',        // 32px
  9: '2.25rem',     // 36px
  10: '2.5rem',     // 40px
  11: '2.75rem',    // 44px
  12: '3rem',       // 48px
  14: '3.5rem',     // 56px
  16: '4rem',       // 64px
  20: '5rem',       // 80px
  24: '6rem',       // 96px
  28: '7rem',       // 112px
  32: '8rem',       // 128px
  36: '9rem',       // 144px
  40: '10rem',      // 160px
  44: '11rem',      // 176px
  48: '12rem',      // 192px
  52: '13rem',      // 208px
  56: '14rem',      // 224px
  60: '15rem',      // 240px
  64: '16rem',      // 256px
  72: '18rem',      // 288px
  80: '20rem',      // 320px
  96: '24rem',      // 384px
};

// Component-specific spacing presets
export const componentSpacing = {
  // Button spacing
  button: {
    xs: { x: spacingScale[2], y: spacingScale[1] },      // 8px x 4px
    sm: { x: spacingScale[3], y: spacingScale[1.5] },    // 12px x 6px
    md: { x: spacingScale[4], y: spacingScale[2] },      // 16px x 8px
    lg: { x: spacingScale[6], y: spacingScale[3] },      // 24px x 12px
    xl: { x: spacingScale[8], y: spacingScale[4] },      // 32px x 16px
  },
  
  // Card spacing
  card: {
    compact: { padding: spacingScale[4], gap: spacingScale[3] },    // 16px padding, 12px gap
    comfortable: { padding: spacingScale[6], gap: spacingScale[4] }, // 24px padding, 16px gap
    spacious: { padding: spacingScale[8], gap: spacingScale[6] },   // 32px padding, 24px gap
  },
  
  // Form spacing
  form: {
    fieldSpacing: spacingScale[4],      // 16px between form fields
    labelSpacing: spacingScale[2],      // 8px between label and input
    sectionSpacing: spacingScale[8],    // 32px between form sections
    submitSpacing: spacingScale[6],     // 24px above submit button
  },
  
  // Layout spacing
  layout: {
    sectionSpacing: spacingScale[16],   // 64px between page sections
    contentSpacing: spacingScale[12],   // 48px between content blocks
    itemSpacing: spacingScale[6],       // 24px between related items
    inlineSpacing: spacingScale[2],     // 8px between inline elements
  },
  
  // Navigation spacing
  navigation: {
    menuItemSpacing: spacingScale[2],   // 8px between menu items
    submenuSpacing: spacingScale[1],    // 4px in submenus
    breadcrumbSpacing: spacingScale[2], // 8px between breadcrumb items
  },
};

// Responsive spacing (for different screen sizes)
export const responsiveSpacing = {
  mobile: {
    sectionSpacing: spacingScale[8],    // 32px on mobile
    contentSpacing: spacingScale[6],    // 24px on mobile
    cardPadding: spacingScale[4],       // 16px on mobile
  },
  tablet: {
    sectionSpacing: spacingScale[12],   // 48px on tablet
    contentSpacing: spacingScale[8],    // 32px on tablet
    cardPadding: spacingScale[6],       // 24px on tablet
  },
  desktop: {
    sectionSpacing: spacingScale[16],   // 64px on desktop
    contentSpacing: spacingScale[12],   // 48px on desktop
    cardPadding: spacingScale[8],       // 32px on desktop
  },
};

// Utility functions
export function getComponentSpacing(
  component: keyof typeof componentSpacing,
  variant: string
) {
  const componentSpacingMap = componentSpacing[component];
  return componentSpacingMap[variant as keyof typeof componentSpacingMap];
}

export function getResponsiveSpacing(breakpoint: keyof typeof responsiveSpacing) {
  return responsiveSpacing[breakpoint];
}

// Convert spacing values
export function convertSpacing(spacing: string, toUnit: 'px' | 'rem' | 'em'): string {
  const numValue = parseFloat(spacing);
  const currentUnit = spacing.replace(numValue.toString(), '');
  
  if (currentUnit === toUnit) return spacing;
  
  // Convert to px first
  let pxValue: number;
  switch (currentUnit) {
    case 'rem':
      pxValue = numValue * 16;
      break;
    case 'em':
      pxValue = numValue * 16; // Assuming 16px base
      break;
    case 'px':
      pxValue = numValue;
      break;
    default:
      return spacing;
  }
  
  // Convert from px to target unit
  switch (toUnit) {
    case 'px':
      return `${pxValue}px`;
    case 'rem':
      return `${pxValue / 16}rem`;
    case 'em':
      return `${pxValue / 16}em`;
    default:
      return spacing;
  }
}

// Generate spacing utility classes
export function generateSpacingUtilities(): Record<string, string> {
  const utilities: Record<string, string> = {};
  
  Object.entries(spacingScale).forEach(([key, value]) => {
    // Padding utilities
    utilities[`p-${key}`] = `padding: ${value};`;
    utilities[`px-${key}`] = `padding-left: ${value}; padding-right: ${value};`;
    utilities[`py-${key}`] = `padding-top: ${value}; padding-bottom: ${value};`;
    utilities[`pt-${key}`] = `padding-top: ${value};`;
    utilities[`pr-${key}`] = `padding-right: ${value};`;
    utilities[`pb-${key}`] = `padding-bottom: ${value};`;
    utilities[`pl-${key}`] = `padding-left: ${value};`;
    
    // Margin utilities
    utilities[`m-${key}`] = `margin: ${value};`;
    utilities[`mx-${key}`] = `margin-left: ${value}; margin-right: ${value};`;
    utilities[`my-${key}`] = `margin-top: ${value}; margin-bottom: ${value};`;
    utilities[`mt-${key}`] = `margin-top: ${value};`;
    utilities[`mr-${key}`] = `margin-right: ${value};`;
    utilities[`mb-${key}`] = `margin-bottom: ${value};`;
    utilities[`ml-${key}`] = `margin-left: ${value};`;
    
    // Gap utilities
    utilities[`gap-${key}`] = `gap: ${value};`;
    utilities[`gap-x-${key}`] = `column-gap: ${value};`;
    utilities[`gap-y-${key}`] = `row-gap: ${value};`;
  });
  
  return utilities;
}