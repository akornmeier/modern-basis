/**
 * Design Token Type Definitions
 * Following DaisyUI structure with TypeScript strict typing
 */

// Color token types (DaisyUI structure)
export interface ColorTokens {
  // Primary brand colors
  primary: string;
  'primary-focus': string;
  'primary-content': string;
  
  // Secondary colors  
  secondary: string;
  'secondary-focus': string;
  'secondary-content': string;
  
  // Accent colors
  accent: string;
  'accent-focus': string;
  'accent-content': string;
  
  // Neutral colors
  neutral: string;
  'neutral-focus': string;
  'neutral-content': string;
  
  // Base colors (backgrounds)
  'base-100': string;
  'base-200': string;
  'base-300': string;
  'base-content': string;
  
  // Semantic colors
  success: string;
  'success-content': string;
  warning: string;
  'warning-content': string;
  error: string;
  'error-content': string;
  info: string;
  'info-content': string;
}

// Size token types
export interface SizeTokens {
  'size-selector': string;
  'size-field': string;
}

// Radius token types  
export interface RadiusTokens {
  'radius-selector': string;
  'radius-field': string;
  'radius-box': string;
}

// Typography token types
export interface TypographyTokens {
  'font-family-base': string;
  'font-family-mono': string;
  'font-size-xs': string;
  'font-size-sm': string;
  'font-size-md': string;
  'font-size-lg': string;
  'font-size-xl': string;
  'font-weight-normal': string;
  'font-weight-medium': string;
  'font-weight-semibold': string;
  'font-weight-bold': string;
  'line-height-tight': string;
  'line-height-normal': string;
  'line-height-relaxed': string;
}

// Spacing token types
export interface SpacingTokens {
  'spacing-xs': string;
  'spacing-sm': string;
  'spacing-md': string;
  'spacing-lg': string;
  'spacing-xl': string;
  'spacing-2xl': string;
  'spacing-3xl': string;
}

// Animation token types
export interface AnimationTokens {
  'transition-fast': string;
  'transition-normal': string;
  'transition-slow': string;
  'ease-in': string;
  'ease-out': string;
  'ease-in-out': string;
}

// Combined token interface
export interface DesignTokens extends 
  ColorTokens, 
  SizeTokens, 
  RadiusTokens, 
  TypographyTokens, 
  SpacingTokens, 
  AnimationTokens {}

// Button-specific token types (for component integration)
export interface ButtonTokens {
  'btn-color': string;
  'btn-bg': string;
  'btn-border': string;
  'btn-border-radius': string;
  'btn-padding-x': string;
  'btn-padding-y': string;
  'btn-font-size': string;
  'btn-font-weight': string;
  'btn-line-height': string;
  'btn-border-width': string;
  'btn-transition': string;
  'btn-focus-outline': string;
  'btn-disabled-opacity': string;
}

// Import theme type from colors for strict typing
export type SupportedTheme = 'light' | 'dark' | 'high-contrast';

// Theme configuration type with strict validation
export interface ThemeConfig {
  name: SupportedTheme;
  tokens: DesignTokens;
  buttonTokens?: ButtonTokens;
  wcagLevel: 'AA' | 'AAA';
  description: string;
}

// Complete theme registry interface
export interface ThemeRegistry {
  readonly light: ThemeConfig;
  readonly dark: ThemeConfig;
  readonly 'high-contrast': ThemeConfig;
}

// CSS custom property mapping type
export type CSSCustomProperties = {
  [K in keyof DesignTokens as `--${K}`]: string;
};

// Token validation types
export interface TokenValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

// Export utility types
export type TokenKey = keyof DesignTokens;
export type TokenValue = string;
export type TokenCategory = 'color' | 'size' | 'radius' | 'typography' | 'spacing' | 'animation';