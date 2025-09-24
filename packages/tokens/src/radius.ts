/**
 * Radius Tokens - DaisyUI Compatible Structure
 * Defines consistent border radius values for different component types
 */

import type { RadiusTokens } from './types';

// Default radius tokens following DaisyUI structure
export const radiusTokens: RadiusTokens = {
  // Radius for selector elements (buttons, dropdowns, pills)
  'radius-selector': '0.375rem', // 6px - Subtle rounded corners for interactive elements
  
  // Radius for field elements (input fields, textareas)
  'radius-field': '0.25rem', // 4px - Minimal rounding for form fields
  
  // Radius for box elements (cards, modals, containers)
  'radius-box': '0.5rem', // 8px - More pronounced rounding for containers
};

// Extended radius scale for component variants
export const radiusScale = {
  // No radius
  none: '0',
  
  // Extra small radius
  xs: '0.125rem', // 2px
  
  // Small radius  
  sm: '0.25rem', // 4px - matches radius-field
  
  // Medium radius (default)
  md: '0.375rem', // 6px - matches radius-selector
  
  // Large radius
  lg: '0.5rem', // 8px - matches radius-box
  
  // Extra large radius
  xl: '0.75rem', // 12px
  
  // 2x extra large radius
  '2xl': '1rem', // 16px
  
  // 3x extra large radius
  '3xl': '1.5rem', // 24px
  
  // Full radius (circle/pill)
  full: '9999px',
};

// Component-specific radius mappings
export const componentRadius = {
  // Button radius variants
  button: {
    square: radiusScale.none,
    rounded: radiusTokens['radius-selector'],
    pill: radiusScale.full,
  },
  
  // Input field radius variants
  input: {
    square: radiusScale.none,
    rounded: radiusTokens['radius-field'], 
    pill: radiusScale.full,
  },
  
  // Card and container radius variants
  card: {
    sharp: radiusScale.none,
    rounded: radiusTokens['radius-box'],
    soft: radiusScale.xl,
  },
  
  // Badge and tag radius variants
  badge: {
    square: radiusScale.none,
    rounded: radiusScale.sm,
    pill: radiusScale.full,
  },
  
  // Avatar radius variants
  avatar: {
    square: radiusScale.none,
    rounded: radiusScale.lg,
    circle: radiusScale.full,
  },
  
  // Modal and overlay radius variants
  modal: {
    sharp: radiusScale.none,
    rounded: radiusScale.lg,
    soft: radiusScale['2xl'],
  },
};

// Responsive radius tokens (for different screen sizes)
export const responsiveRadius = {
  mobile: {
    'radius-selector': '0.25rem', // 4px - Smaller on mobile
    'radius-field': '0.125rem',   // 2px - Minimal on mobile
    'radius-box': '0.375rem',     // 6px - Reduced on mobile
  },
  tablet: {
    'radius-selector': '0.375rem', // 6px - Default
    'radius-field': '0.25rem',     // 4px - Default  
    'radius-box': '0.5rem',        // 8px - Default
  },
  desktop: {
    'radius-selector': '0.5rem',   // 8px - Slightly larger on desktop
    'radius-field': '0.375rem',    // 6px - Slightly larger on desktop
    'radius-box': '0.75rem',       // 12px - More pronounced on desktop
  },
};

// Utility function to get component radius
export function getComponentRadius(
  component: keyof typeof componentRadius, 
  variant: string
): string {
  const componentRadiusMap = componentRadius[component];
  return componentRadiusMap[variant as keyof typeof componentRadiusMap] || radiusScale.md;
}

// Utility function to get radius for breakpoint
export function getResponsiveRadius(breakpoint: keyof typeof responsiveRadius): RadiusTokens {
  return responsiveRadius[breakpoint];
}

// Utility function to convert radius to different units
export function convertRadius(radius: string, toUnit: 'px' | 'rem' | 'em'): string {
  const numValue = parseFloat(radius);
  const currentUnit = radius.replace(numValue.toString(), '');
  
  if (currentUnit === toUnit) return radius;
  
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
      return radius;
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
      return radius;
  }
}

// Validate radius token format
export function isValidRadiusToken(radius: string): boolean {
  const radiusRegex = /^(\d+(\.\d+)?(rem|px|em|%)|9999px|0)$/;
  return radiusRegex.test(radius);
}

// Generate radius utility classes (for CSS generation)
export function generateRadiusUtilities(): Record<string, string> {
  const utilities: Record<string, string> = {};
  
  Object.entries(radiusScale).forEach(([key, value]) => {
    utilities[`rounded-${key}`] = `border-radius: ${value};`;
  });
  
  return utilities;
}