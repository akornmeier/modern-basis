/**
 * Simple validation utilities for component props
 * Focused on practical DaisyUI token validation
 */
import { z } from 'zod';

export interface ValidationResult<T = unknown> {
  valid: boolean;
  data?: T;
  errors?: string[] | undefined;
  warnings?: string[] | undefined;
}

export interface ValidationOptions {
  strict?: boolean;
  includeWarnings?: boolean;
}

/**
 * Validate component props with helpful error messages
 */
export function validateProps<T>(
  schema: z.ZodSchema<T>,
  props: unknown,
  options: ValidationOptions = {}
): ValidationResult<T> {
  const { strict = false, includeWarnings = true } = options;

  const result = schema.safeParse(props);

  if (result.success) {
    return {
      valid: true,
      data: result.data
    };
  }

  const errors: string[] = [];
  const warnings: string[] = [];

  result.error.issues.forEach(issue => {
    const path = issue.path.join('.');
    const message = `${path}: ${issue.message}`;

    if (issue.code === 'unrecognized_keys' && !strict) {
      if (includeWarnings) {
        warnings.push(`Warning - ${message}`);
      }
    } else {
      errors.push(message);
    }
  });

  return {
    valid: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
    warnings: warnings.length > 0 ? warnings : undefined
  };
}

/**
 * DaisyUI class name validation
 */
export function validateDaisyUIClass(className: string): boolean {
  const validPatterns = [
    /^btn$/,                      // btn
    /^btn-(primary|secondary|accent|neutral|info|success|warning|error|outline|dash|soft|ghost|link|xs|sm|md|lg|xl|wide|block|square|circle|active|disabled)$/,
    /^input$/,                    // input
    /^input-(primary|secondary|accent|neutral|info|success|warning|error|ghost|xs|sm|md|lg|xl)$/,
    /^card$/,                     // card
    /^card-(body|title|actions|border|dash|side|xs|sm|md|lg|xl)$/,
    /^badge$/,                    // badge
    /^badge-(primary|secondary|accent|neutral|info|success|warning|error|outline|dash|soft|ghost|xs|sm|md|lg|xl)$/,
    /^alert$/,                    // alert
    /^alert-(info|success|warning|error|outline|dash|soft|vertical|horizontal)$/,
    /^modal$/,                    // modal
    /^modal-(box|action|backdrop|toggle|open|top|middle|bottom|start|end)$/,
    /^(xs|sm|md|lg|xl)$/,         // size modifiers
    /^w-\d+$/,                    // width utilities
    /^h-\d+$/,                    // height utilities
    /^p-\d+$/,                    // padding utilities
    /^m-\d+$/,                    // margin utilities
    /^text-(xs|sm|base|lg|xl|\d*xl)$/,  // text sizes
    /^bg-(primary|secondary|accent|neutral|base-\d+)$/,  // background colors
    /^text-(primary|secondary|accent|neutral|base-content)$/  // text colors
  ];

  return validPatterns.some(pattern => pattern.test(className));
}

/**
 * Token validation for DaisyUI design system
 */
export function validateDesignToken(tokenName: string, tokenValue: string): ValidationResult {
  const colorTokenPattern = /^color-(primary|secondary|accent|neutral|base-\d+|info|success|warning|error)(-content)?$/;
  const sizeTokenPattern = /^(size|radius)-(selector|field|box)$/;
  const spacingTokenPattern = /^(padding|margin)-(x|y|top|bottom|left|right)$/;

  // Validate token name
  if (!colorTokenPattern.test(tokenName) &&
      !sizeTokenPattern.test(tokenName) &&
      !spacingTokenPattern.test(tokenName)) {
    return {
      valid: false,
      errors: [`Invalid token name: ${tokenName}`]
    };
  }

  // Validate token value format
  const validValuePatterns = [
    /^oklch\(\d+(\.\d+)?%\s+\d+(\.\d+)?\s+\d+(\.\d+)?\)$/,  // OKLCH format
    /^#[0-9a-fA-F]{6}$/,                                     // Hex format
    /^\d+(\.\d+)?(rem|px|em|%)$/,                           // Size format
    /^rgb\(\d+,\s*\d+,\s*\d+\)$/                            // RGB format
  ];

  const isValidValue = validValuePatterns.some(pattern => pattern.test(tokenValue));

  if (!isValidValue) {
    return {
      valid: false,
      errors: [`Invalid token value format: ${tokenValue}`]
    };
  }

  return { valid: true };
}

/**
 * Accessibility validation for component props
 */
export function validateAccessibility(props: Record<string, unknown>): ValidationResult {
  const warnings: string[] = [];
  const errors: string[] = [];

  // Check for aria-label when needed
  if (props.disabled && !props['aria-label']) {
    warnings.push('Consider adding aria-label for disabled elements');
  }

  // Check color contrast implications
  if (props.variant === 'warning' && !props['aria-label']) {
    warnings.push('Warning variants should include descriptive aria-label');
  }

  // Check loading state accessibility
  if (props.loading && !props['aria-label']) {
    warnings.push('Loading states should include aria-label describing the action');
  }

  return {
    valid: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
    warnings: warnings.length > 0 ? warnings : undefined
  };
}