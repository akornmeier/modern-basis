/**
 * Button component schema - DaisyUI inspired
 */
import { z } from 'zod';
import {
  colorVariantSchema,
  sizeSchema,
  styleVariantSchema,
  layoutModifierSchema
} from './base-schemas.js';
import { themeSchema, validateComponentWithTheme } from './theme-validation.js';

// Button-specific schemas
export const buttonPropsSchema = z.object({
  // Core props following DaisyUI pattern
  variant: colorVariantSchema.optional().default('neutral'),
  buttonStyle: styleVariantSchema.optional().default('solid'),
  size: sizeSchema.optional().default('md'),
  modifier: layoutModifierSchema.optional(),

  // State props
  active: z.boolean().optional().default(false),
  disabled: z.boolean().optional().default(false),
  loading: z.boolean().optional().default(false),

  // Theme props
  theme: themeSchema.optional().default('modern-light'),
  'data-theme': themeSchema.optional(), // HTML data attribute

  // HTML props
  type: z.enum(['button', 'submit', 'reset']).optional().default('button'),
  'aria-label': z.string().optional(),

  // Content
  children: z.string().optional()
}).strict();

// Button validation with DaisyUI class generation
export const buttonClassSchema = z.object({
  base: z.literal('btn'),
  variant: z.string().regex(/^btn-(primary|secondary|accent|neutral|info|success|warning|error)$/),
  style: z.string().regex(/^btn-(outline|dash|soft|ghost|link)$/).optional(),
  size: z.string().regex(/^btn-(xs|sm|md|lg|xl)$/).optional(),
  modifier: z.string().regex(/^btn-(wide|block|square|circle)$/).optional(),
  state: z.string().regex(/^btn-(active|disabled)$/).optional()
});

// Button token validation (simplified from complex color validation)
export const buttonTokensSchema = z.object({
  // DaisyUI approach - validate token usage, not values
  'btn-padding-x': z.string().regex(/^(0\.25|0\.5|0\.75|1|1\.25|1\.5|2|2\.5|3)rem$/),
  'btn-padding-y': z.string().regex(/^(0\.25|0\.5|0\.75|1|1\.25|1\.5|2)rem$/),
  'btn-font-size': z.string().regex(/^(0\.75|0\.875|1|1\.125|1\.25|1\.5)rem$/),
  'btn-font-weight': z.enum(['400', '500', '600', '700']),
  'btn-line-height': z.string().regex(/^(1|1\.25|1\.5|1\.75|2)$/),
  'btn-border-width': z.string().regex(/^(0|1|2)px$/),
  'btn-transition': z.string().includes('transition')
});

// Validation functions
export function validateButtonProps(props: unknown) {
  return buttonPropsSchema.safeParse(props);
}

// Theme-aware button validation
export function validateButtonPropsWithTheme(props: unknown, options?: {
  enableThemeValidation?: boolean;
  defaultTheme?: 'modern-light' | 'modern-dark' | 'modern-high-contrast';
}) {
  return validateComponentWithTheme(props as Record<string, any>, buttonPropsSchema, options);
}

/**
 * Enhanced validation with visual attribute warnings
 */
export function validateButtonPropsWithWarnings(
  props: unknown,
  options: {
    enableWarnings?: boolean;
    logLevel?: 'silent' | 'warn' | 'error';
    throwOnConflicts?: boolean;
  } = {}
) {
  // Use passthrough schema to allow extra attributes for warning checking
  const passthroughSchema = buttonPropsSchema.passthrough();
  const schemaResult = passthroughSchema.safeParse(props);

  // Then check for visual attribute conflicts if enableWarnings is true
  if (options.enableWarnings !== false && typeof props === 'object' && props !== null) {
    // Dynamic import to avoid circular dependencies
    import('./attribute-warnings.js').then(module => {
      const { validateHTMLAttributes, logAttributeWarnings } = module;

      const warnings = validateHTMLAttributes(props, options);

      if (warnings.length > 0) {
        logAttributeWarnings(warnings, 'ModernButton', options);
      }
    }).catch(() => {
      // Fallback for environments where dynamic import fails
      console.warn('⚠️ Design system attribute warnings unavailable');
    });

    // For synchronous throwing, check attributes directly
    if (options.throwOnConflicts && typeof props === 'object') {
      const hasConflicts = Object.keys(props as Record<string, any>).some(key =>
        ['color', 'bgcolor', 'width', 'height', 'style', 'align', 'valign'].includes(key.toLowerCase())
      );

      if (hasConflicts) {
        return {
          success: false,
          error: {
            issues: [{
              code: 'custom' as const,
              path: ['visual_attributes'],
              message: 'Visual HTML attributes detected that may conflict with design system styling'
            }]
          }
        };
      }
    }
  }

  return schemaResult;
}

export function generateButtonClasses(props: Partial<z.infer<typeof buttonPropsSchema>>): string[] {
  const classes = ['btn'];

  // Add variant class
  if (props.variant && props.variant !== 'neutral') {
    classes.push(`btn-${props.variant}`);
  }

  // Add style class
  if (props.buttonStyle && props.buttonStyle !== 'solid') {
    classes.push(`btn-${props.buttonStyle}`);
  }

  // Add size class
  if (props.size && props.size !== 'md') {
    classes.push(`btn-${props.size}`);
  }

  // Add modifier class
  if (props.modifier) {
    classes.push(`btn-${props.modifier}`);
  }

  // Add theme classes
  if (props.theme && props.theme !== 'modern-light') {
    classes.push(`theme-${props.theme}`);
  }

  // Add accessibility classes for high contrast
  if (props.theme === 'modern-high-contrast') {
    classes.push('wcag-aaa', 'high-contrast-mode');
  }

  // Add state classes
  if (props.active) classes.push('btn-active');
  if (props.disabled) classes.push('btn-disabled');
  if (props.loading) classes.push('loading');

  return classes;
}

// Type exports (renamed to avoid conflicts)
export type ButtonSchemaProps = z.infer<typeof buttonPropsSchema>;
export type ButtonSchemaTokens = z.infer<typeof buttonTokensSchema>;
export type ButtonSchemaClasses = z.infer<typeof buttonClassSchema>;