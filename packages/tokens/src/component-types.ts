/**
 * Shared Component Type Definitions
 * Provides compile-time and runtime validation for component props
 *
 * These types are the single source of truth for component APIs,
 * shared across all framework adapters (Lit, React, Vue, Angular)
 */

// ============================================================================
// Base Component Types - Shared Across Components
// ============================================================================

/**
 * Standard size variants used across components
 * Maps to DaisyUI size classes and token system
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Standard color variants used across components
 * Maps to DaisyUI semantic color classes
 */
export type ComponentVariant =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'neutral'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'ghost'
  | 'link';

/**
 * Button-specific style modifiers
 * Determines visual treatment of the button
 */
export type ButtonStyle =
  | 'solid'    // Default filled button
  | 'outline'  // Border only, transparent background
  | 'ghost'    // No border, no background, hover effect
  | 'link';    // Styled as link, underlined

/**
 * Button-specific layout modifiers
 * Controls size and shape behavior
 */
export type ButtonModifier =
  | 'wide'    // Extra horizontal padding
  | 'block'   // Full width
  | 'square'  // Equal width/height, no text padding
  | 'circle'; // Circular shape, no text padding

/**
 * Loading state indicator position
 */
export type LoadingPosition = 'start' | 'end' | 'center';

// ============================================================================
// Component Base Props - Shared Foundation
// ============================================================================

/**
 * Base props for all interactive components
 * Provides common functionality and accessibility
 */
export interface BaseComponentProps {
  /** Unique identifier for the component */
  id?: string;

  /** CSS classes to apply (for custom styling) */
  className?: string;

  /** Inline styles (use sparingly, prefer tokens) */
  style?: Record<string, string>;

  /** Accessibility label */
  ariaLabel?: string;

  /** Additional ARIA attributes */
  ariaDescribedBy?: string;
  ariaLabelledBy?: string;
}

/**
 * Props for components that support sizing
 */
export interface SizeableProps {
  /** Component size variant */
  size?: ComponentSize;
}

/**
 * Props for components that support color variants
 */
export interface VariantProps {
  /** Component color variant */
  variant?: ComponentVariant;
}

/**
 * Props for components that can be disabled
 */
export interface DisableableProps {
  /** Whether the component is disabled */
  disabled?: boolean;
}

/**
 * Props for components that support loading states
 */
export interface LoadableProps {
  /** Whether the component is in loading state */
  loading?: boolean;

  /** Position of loading indicator */
  loadingPosition?: LoadingPosition;

  /** Custom loading text/label */
  loadingLabel?: string;
}

// ============================================================================
// Button Component Props - Complete API with Conditional Requirements
// ============================================================================

/**
 * Base button props without conditional requirements
 */
interface BaseButtonProps
  extends BaseComponentProps,
    SizeableProps,
    VariantProps,
    DisableableProps,
    LoadableProps {

  /** Button visual style */
  buttonStyle?: ButtonStyle;

  /** Button layout modifier */
  modifier?: ButtonModifier;

  /** Whether button is in active/pressed state */
  active?: boolean;

  /** Button type for form submissions */
  type?: 'button' | 'submit' | 'reset';

  /** Icon to display (start position) */
  iconStart?: string;

  /** Icon to display (end position) */
  iconEnd?: string;

  /** Text content of button */
  children?: string;

  /** Click handler */
  onClick?: (event: Event) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent) => void;
}

/**
 * Button with icon-only (requires ariaLabel)
 * When a button has an icon but no text content, ariaLabel is required
 */
type IconOnlyButtonProps = BaseButtonProps & {
  iconStart: string;
  children?: never;
  ariaLabel: string; // Required!
};

/**
 * Button with text content (ariaLabel optional)
 */
type TextButtonProps = BaseButtonProps & {
  children: string;
  ariaLabel?: string; // Optional when text is present
};

/**
 * Button with both icon and text (ariaLabel optional)
 */
type IconWithTextButtonProps = BaseButtonProps & {
  iconStart: string;
  children: string;
  ariaLabel?: string; // Optional when text is present
};

/**
 * Complete button component props with conditional requirements
 *
 * Type enforces accessibility rules:
 * - Icon-only buttons MUST have ariaLabel
 * - Text buttons MAY have ariaLabel (for additional context)
 * - Buttons with both icon and text MAY have ariaLabel
 */
export type ButtonProps =
  | IconOnlyButtonProps
  | TextButtonProps
  | IconWithTextButtonProps
  | BaseButtonProps;

/**
 * Flattened button props for use in frameworks/stories
 * Use this when you need an extendable interface (e.g., Storybook args)
 * For actual button implementation, use ButtonProps for strict validation
 */
export interface ButtonPropsFlat extends BaseButtonProps {
  // All props are optional in the flat version
  // Runtime/compile-time validation happens via ButtonProps
}

// ============================================================================
// Runtime Validation Helpers
// ============================================================================

/**
 * Validates if a value is a valid ComponentSize
 */
export function isValidSize(value: unknown): value is ComponentSize {
  return typeof value === 'string' && ['xs', 'sm', 'md', 'lg', 'xl'].includes(value);
}

/**
 * Validates if a value is a valid ComponentVariant
 */
export function isValidVariant(value: unknown): value is ComponentVariant {
  return typeof value === 'string' && [
    'primary', 'secondary', 'accent', 'neutral',
    'info', 'success', 'warning', 'error', 'ghost', 'link'
  ].includes(value);
}

/**
 * Validates if a value is a valid ButtonStyle
 */
export function isValidButtonStyle(value: unknown): value is ButtonStyle {
  return typeof value === 'string' && ['solid', 'outline', 'ghost', 'link'].includes(value);
}

/**
 * Validates if a value is a valid ButtonModifier
 */
export function isValidButtonModifier(value: unknown): value is ButtonModifier {
  return typeof value === 'string' && ['wide', 'block', 'square', 'circle'].includes(value);
}

// ============================================================================
// Accessibility Validation
// ============================================================================

/**
 * Validation result for accessibility checks
 */
export interface AccessibilityValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validates button accessibility requirements
 *
 * Rules enforced:
 * 1. Icon-only buttons MUST have ariaLabel
 * 2. Buttons with square/circle modifiers SHOULD have ariaLabel (usually icon-only)
 * 3. Loading buttons SHOULD have loadingLabel or ariaLabel
 * 4. Disabled buttons SHOULD have ariaLabel explaining why
 *
 * @param props - Button props to validate
 * @returns Validation result with errors and warnings
 */
export function validateButtonAccessibility(props: Partial<ButtonProps>): AccessibilityValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check for icon-only button without ariaLabel
  const hasIcon = !!props.iconStart || !!props.iconEnd;
  const hasText = !!props.children;
  const hasAriaLabel = !!props.ariaLabel;

  // CRITICAL: Icon-only buttons MUST have ariaLabel
  if (hasIcon && !hasText && !hasAriaLabel) {
    errors.push(
      'Icon-only buttons require ariaLabel for screen reader accessibility. ' +
      'Add ariaLabel="descriptive action" to describe what the button does.'
    );
  }

  // WARNING: Square/circle buttons are usually icon-only
  const isLikelyIconOnly = props.modifier === 'square' || props.modifier === 'circle';
  if (isLikelyIconOnly && !hasAriaLabel && !hasText) {
    warnings.push(
      `Button with modifier="${props.modifier}" typically contains only an icon. ` +
      'Consider adding ariaLabel for better accessibility.'
    );
  }

  // WARNING: Loading buttons should indicate loading state
  if (props.loading && !props.loadingLabel && !hasAriaLabel) {
    warnings.push(
      'Loading buttons should have loadingLabel or ariaLabel to communicate state to screen readers.'
    );
  }

  // WARNING: Disabled buttons should explain why
  if (props.disabled && !hasAriaLabel && !props.ariaDescribedBy) {
    warnings.push(
      'Disabled buttons should have ariaLabel or ariaDescribedBy explaining why they are disabled.'
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Throws an error if button accessibility validation fails
 * Use this in development mode to catch accessibility issues early
 *
 * @param props - Button props to validate
 * @throws Error if validation fails with critical errors
 */
export function assertButtonAccessibility(props: Partial<ButtonProps>): void {
  const result = validateButtonAccessibility(props);

  if (!result.isValid) {
    throw new Error(
      `Button accessibility validation failed:\n${result.errors.join('\n')}`
    );
  }

  // Log warnings in development
  if (result.warnings.length > 0 && typeof console !== 'undefined') {
    console.warn(
      'Button accessibility warnings:\n' + result.warnings.join('\n')
    );
  }
}

// ============================================================================
// Default Values - Single Source of Truth
// ============================================================================

/**
 * Default values for button props
 */
export const BUTTON_DEFAULTS = {
  variant: 'primary' as ComponentVariant,
  size: 'md' as ComponentSize,
  buttonStyle: 'solid' as ButtonStyle,
  type: 'button' as const,
  disabled: false,
  loading: false,
  active: false,
  loadingPosition: 'center' as LoadingPosition,
} as const;

/**
 * Maps component sizes to token values
 */
export const SIZE_TOKEN_MAP: Record<ComponentSize, string> = {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
} as const;

/**
 * Maps variants to DaisyUI class suffixes
 */
export const VARIANT_CLASS_MAP: Record<ComponentVariant, string> = {
  primary: 'primary',
  secondary: 'secondary',
  accent: 'accent',
  neutral: 'neutral',
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error',
  ghost: 'ghost',
  link: 'link',
} as const;