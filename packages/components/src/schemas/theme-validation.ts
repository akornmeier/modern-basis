/**
 * Theme validation schema integration
 * Validates theme usage and enforces strictly-typed theme constraints
 */
import { z } from 'zod';

// Import strongly-typed theme definitions from tokens package
// Note: This creates a one-way dependency (schemas can reference tokens, but not vice versa)
const SUPPORTED_THEMES = ['modern-light', 'modern-dark', 'modern-high-contrast'] as const;
type SupportedTheme = typeof SUPPORTED_THEMES[number];

// Theme schema for strict validation
export const themeSchema = z.enum(SUPPORTED_THEMES, {
  message: `Supported themes: ${SUPPORTED_THEMES.join(', ')}`
});

// Theme configuration schema for component props
export const themeConfigSchema = z.object({
  theme: themeSchema.optional().default('modern-light'),
  'data-theme': themeSchema.optional(), // For HTML data attribute
  systemTheme: z.boolean().optional().default(false), // Respect system preference
});

// Validate theme prop
export function validateTheme(theme: unknown): { success: boolean; data?: SupportedTheme; error?: string } {
  const result = themeSchema.safeParse(theme);

  if (result.success) {
    return { success: true, data: result.data };
  } else {
    return {
      success: false,
      error: result.error.issues[0]?.message || 'Invalid theme'
    };
  }
}

// Theme validation for HTML attributes
export function validateThemeAttribute(element: Record<string, any>): {
  isValid: boolean;
  warnings: string[];
  validatedTheme?: SupportedTheme;
} {
  const warnings: string[] = [];
  let validatedTheme: SupportedTheme | undefined;

  // Check data-theme attribute
  if ('data-theme' in element) {
    const result = validateTheme(element['data-theme']);
    if (result.success) {
      validatedTheme = result.data;
    } else {
      warnings.push(`Invalid data-theme attribute: ${result.error}`);
    }
  }

  // Check theme prop
  if ('theme' in element) {
    const result = validateTheme(element.theme);
    if (result.success) {
      validatedTheme = result.data;
    } else {
      warnings.push(`Invalid theme prop: ${result.error}`);
    }
  }

  const result: { isValid: boolean; warnings: string[]; validatedTheme?: SupportedTheme } = {
    isValid: warnings.length === 0,
    warnings
  };

  if (validatedTheme) {
    result.validatedTheme = validatedTheme;
  }

  return result;
}

// Enhanced component prop validation with theme support
export function validateComponentWithTheme<T extends Record<string, any>>(
  props: T,
  componentSchema: z.ZodSchema<any>,
  options: {
    enableThemeValidation?: boolean;
    defaultTheme?: SupportedTheme;
  } = {}
) {
  const { enableThemeValidation = true, defaultTheme = 'light' } = options;

  // First validate the component schema
  const componentResult = componentSchema.safeParse(props);

  if (!componentResult.success) {
    return {
      success: false,
      error: componentResult.error,
      theme: defaultTheme
    };
  }

  let validatedTheme = defaultTheme;
  const warnings: string[] = [];

  // Then validate theme if enabled
  if (enableThemeValidation) {
    const themeValidation = validateThemeAttribute(props);
    warnings.push(...themeValidation.warnings);

    if (themeValidation.validatedTheme) {
      validatedTheme = themeValidation.validatedTheme;
    }
  }

  return {
    success: true,
    data: {
      ...componentResult.data,
      theme: validatedTheme
    },
    warnings
  };
}

// CSS class generator with theme enforcement
export function generateThemeClasses(theme: SupportedTheme): string[] {
  const classes: string[] = [];

  // Add theme-specific classes
  if (theme !== 'modern-light') {
    classes.push(`theme-${theme}`);
  }

  // Add accessibility classes for high contrast
  if (theme === 'modern-high-contrast') {
    classes.push('wcag-aaa', 'high-contrast-mode');
  }

  return classes;
}

// Theme switcher validation
export function validateThemeSwitch(
  _currentTheme: SupportedTheme,
  newTheme: string
): { success: boolean; theme?: SupportedTheme; error?: string } {
  const validation = validateTheme(newTheme);

  if (!validation.success) {
    const result: { success: boolean; theme?: SupportedTheme; error?: string } = { success: false };
    if (validation.error) {
      result.error = validation.error;
    }
    return result;
  }

  // Additional validation logic could go here
  // (e.g., checking if theme switching is allowed in current context)

  return { success: true, theme: validation.data as SupportedTheme };
}

// Export types for use in other schemas
export type { SupportedTheme };
export { SUPPORTED_THEMES };