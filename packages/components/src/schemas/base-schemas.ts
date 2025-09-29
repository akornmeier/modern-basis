/**
 * Base schemas following DaisyUI token structure
 */
import { z } from 'zod';

// DaisyUI-inspired color variants
export const colorVariantSchema = z.enum([
  'primary',
  'secondary',
  'accent',
  'neutral',
  'info',
  'success',
  'warning',
  'error'
]);

export const baseColorSchema = z.enum([
  'base-100',
  'base-200',
  'base-300',
  'base-content'
]);

// Content colors for accessibility
export const contentColorSchema = z.enum([
  'primary-content',
  'secondary-content',
  'accent-content',
  'neutral-content',
  'info-content',
  'success-content',
  'warning-content',
  'error-content'
]);

// Size system (DaisyUI approach)
export const sizeSchema = z.enum([
  'xs',
  'sm',
  'md',
  'lg',
  'xl'
]);

// Style variants (DaisyUI approach)
export const styleVariantSchema = z.enum([
  'solid',     // default filled style
  'outline',   // border only
  'dash',      // dashed border
  'soft',      // subtle background
  'ghost',     // transparent background
  'link'       // text-only link style
]);

// Layout modifiers
export const layoutModifierSchema = z.enum([
  'wide',      // extra horizontal padding
  'block',     // full width
  'square',    // equal width/height
  'circle'     // circular shape
]);

// Component states
export const componentStateSchema = z.enum([
  'default',
  'hover',
  'active',
  'focus',
  'disabled',
  'loading'
]);

// DaisyUI theme tokens (simplified)
export const themeTokenSchema = z.object({
  // Color tokens
  'color-primary': z.string(),
  'color-secondary': z.string(),
  'color-accent': z.string(),
  'color-neutral': z.string(),
  'color-base-100': z.string(),
  'color-base-200': z.string(),
  'color-base-300': z.string(),
  'color-base-content': z.string(),
  'color-info': z.string(),
  'color-success': z.string(),
  'color-warning': z.string(),
  'color-error': z.string(),

  // Size tokens
  'size-selector': z.string().default('0.25rem'),
  'size-field': z.string().default('0.25rem'),

  // Radius tokens
  'radius-selector': z.string().default('1rem'),
  'radius-field': z.string().default('0.25rem'),
  'radius-box': z.string().default('0.5rem'),

  // Border token
  'border': z.string().default('1px'),

  // Effects
  'depth': z.enum(['0', '1']).default('1'),
  'noise': z.enum(['0', '1']).default('0')
});

// Type exports for TypeScript
export type ColorVariant = z.infer<typeof colorVariantSchema>;
export type BaseColor = z.infer<typeof baseColorSchema>;
export type ContentColor = z.infer<typeof contentColorSchema>;
export type Size = z.infer<typeof sizeSchema>;
export type StyleVariant = z.infer<typeof styleVariantSchema>;
export type LayoutModifier = z.infer<typeof layoutModifierSchema>;
export type ComponentState = z.infer<typeof componentStateSchema>;
export type ThemeTokens = z.infer<typeof themeTokenSchema>;