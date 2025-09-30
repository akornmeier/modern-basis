/**
 * Shared Component Type Definitions
 * Provides compile-time and runtime validation for component props
 *
 * These types are the single source of truth for component APIs,
 * shared across all framework adapters (Lit, React, Vue, Angular)
 *
 * @module @modern-basis/tokens
 * @see {@link validateButtonAccessibility} for runtime validation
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
 *
 * @remarks
 * These props are inherited by all interactive components in the design system.
 * Use ariaLabel to provide accessible names for components without visible text.
 */
export interface BaseComponentProps {
  /**
   * Unique identifier for the component
   * @example
   * ```tsx
   * <Button id="submit-form">Submit</Button>
   * ```
   */
  id?: string;

  /**
   * CSS classes to apply (for custom styling)
   * @remarks
   * Use sparingly - prefer design tokens and built-in variants.
   * @example
   * ```tsx
   * <Button className="custom-animation">Submit</Button>
   * ```
   */
  className?: string;

  /**
   * Inline styles (use sparingly, prefer tokens)
   * @remarks
   * Avoid inline styles when possible. Use design tokens instead.
   */
  style?: Record<string, string>;

  /**
   * Accessibility label for screen readers
   * @remarks
   * **REQUIRED** for icon-only buttons and components without visible text.
   * Provides an accessible name when visual content alone isn't sufficient.
   * @example
   * ```tsx
   * // Icon-only button - ariaLabel REQUIRED
   * <Button ariaLabel="Delete item">🗑️</Button>
   *
   * // Text button - ariaLabel optional but can provide additional context
   * <Button ariaLabel="Save your changes">Save</Button>
   * ```
   * @see {@link validateButtonAccessibility}
   */
  ariaLabel?: string;

  /**
   * ID of element that describes this component
   * @example
   * ```tsx
   * <p id="help-text">Enter your email address</p>
   * <Input ariaDescribedBy="help-text" />
   * ```
   */
  ariaDescribedBy?: string;

  /**
   * ID of element that labels this component
   * @example
   * ```tsx
   * <label id="email-label">Email</label>
   * <Input ariaLabelledBy="email-label" />
   * ```
   */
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
 * @remarks
 * When using loading states, consider providing loadingLabel or ariaLabel
 * to communicate the loading state to screen reader users.
 */
export interface LoadableProps {
  /**
   * Whether the component is in loading state
   * @remarks
   * ⚠️ **Accessibility Warning**: When loading=true, provide loadingLabel or ariaLabel
   * to inform screen reader users about the loading state.
   * @example
   * ```tsx
   * // Good: Loading state communicated
   * <Button loading loadingLabel="Saving...">Save</Button>
   * <Button loading ariaLabel="Saving your changes, please wait">Save</Button>
   *
   * // Warning: Loading state not communicated to screen readers
   * <Button loading>Save</Button>
   * ```
   */
  loading?: boolean;

  /**
   * Position of loading indicator
   * @default 'start'
   */
  loadingPosition?: LoadingPosition;

  /**
   * Custom loading text/label
   * @remarks
   * Recommended when loading=true to communicate state to users.
   * @example
   * ```tsx
   * <Button loading loadingLabel="Processing payment...">Pay Now</Button>
   * ```
   */
  loadingLabel?: string;
}

// ============================================================================
// Button Component Props - Complete API with Conditional Requirements
// ============================================================================

/**
 * Base button props without conditional requirements
 * @internal
 */
interface BaseButtonProps
  extends BaseComponentProps,
    SizeableProps,
    VariantProps,
    DisableableProps,
    LoadableProps {

  /**
   * Button visual style
   * @default 'solid'
   * @example
   * ```tsx
   * <Button buttonStyle="outline">Click me</Button>
   * <Button buttonStyle="ghost">Click me</Button>
   * ```
   */
  buttonStyle?: ButtonStyle;

  /**
   * Button layout modifier
   * @remarks
   * ⚠️ **Accessibility Warning**: Square and circle modifiers are typically used for
   * icon-only buttons. When using these modifiers, ensure you provide an ariaLabel.
   * @example
   * ```tsx
   * // Good: Square button with ariaLabel
   * <Button modifier="square" ariaLabel="Add item">+</Button>
   *
   * // Warning: Square button without ariaLabel
   * <Button modifier="square">+</Button>
   * ```
   */
  modifier?: ButtonModifier;

  /**
   * Whether button is in active/pressed state
   * @default false
   */
  active?: boolean;

  /**
   * Button type for form submissions
   * @default 'button'
   * @example
   * ```tsx
   * <form>
   *   <Button type="submit">Submit Form</Button>
   *   <Button type="reset">Reset Form</Button>
   * </form>
   * ```
   */
  type?: 'button' | 'submit' | 'reset';

  /**
   * Icon to display (start position)
   * @remarks
   * ⚠️ **Accessibility Rule**: If iconStart is provided without children (text),
   * you MUST provide ariaLabel for screen reader accessibility.
   * @example
   * ```tsx
   * // ✅ Valid: Icon with text
   * <Button iconStart="✓">Save</Button>
   *
   * // ✅ Valid: Icon-only with ariaLabel
   * <Button iconStart="🗑️" ariaLabel="Delete item" />
   *
   * // ❌ Invalid: Icon-only without ariaLabel (TypeScript error)
   * <Button iconStart="🗑️" />
   * ```
   */
  iconStart?: string;

  /**
   * Icon to display (end position)
   * @example
   * ```tsx
   * <Button iconEnd="→">Next</Button>
   * ```
   */
  iconEnd?: string;

  /**
   * Text content of button
   * @remarks
   * When children is provided, ariaLabel becomes optional.
   * @example
   * ```tsx
   * <Button>Click me</Button>
   * ```
   */
  children?: string;

  /**
   * Click handler
   * @remarks
   * Not called when button is disabled or loading.
   */
  onClick?: (event: Event) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent) => void;
}

/**
 * Button with icon-only (requires ariaLabel)
 *
 * @remarks
 * ⚠️ **TypeScript enforces**: Icon-only buttons MUST provide ariaLabel for accessibility.
 * This discriminated union ensures compile-time safety for accessible button usage.
 *
 * @example
 * ```tsx
 * // ✅ TypeScript approves - icon with ariaLabel
 * const props: IconOnlyButtonProps = {
 *   iconStart: '🗑️',
 *   ariaLabel: 'Delete item'
 * };
 *
 * // ❌ TypeScript error - missing ariaLabel
 * const props: IconOnlyButtonProps = {
 *   iconStart: '🗑️'
 * };
 * ```
 */
type IconOnlyButtonProps = BaseButtonProps & {
  iconStart: string;
  children?: never;
  ariaLabel: string; // Required by TypeScript!
};

/**
 * Button with text content (ariaLabel optional)
 *
 * @remarks
 * When button has visible text, ariaLabel is optional but can provide additional context.
 *
 * @example
 * ```tsx
 * // ✅ Text provides accessible name
 * <Button>Save Changes</Button>
 *
 * // ✅ Additional context via ariaLabel
 * <Button ariaLabel="Save your profile changes">Save</Button>
 * ```
 */
type TextButtonProps = BaseButtonProps & {
  children: string;
  ariaLabel?: string; // Optional when text is present
};

/**
 * Button with both icon and text (ariaLabel optional)
 *
 * @example
 * ```tsx
 * <Button iconStart="✓">Save Changes</Button>
 * ```
 */
type IconWithTextButtonProps = BaseButtonProps & {
  iconStart: string;
  children: string;
  ariaLabel?: string; // Optional when text is present
};

/**
 * Complete button component props with conditional requirements
 *
 * @remarks
 * This discriminated union enforces accessibility rules at compile-time:
 * - **Icon-only buttons** MUST have ariaLabel (TypeScript enforced)
 * - **Text buttons** MAY have ariaLabel for additional context
 * - **Icon + text buttons** MAY have ariaLabel for additional context
 *
 * The type system prevents inaccessible button patterns before runtime.
 * Runtime validation via {@link validateButtonAccessibility} provides additional checks.
 *
 * @example
 * ```tsx
 * // ✅ Valid patterns
 * const iconButton: ButtonProps = { iconStart: '🗑️', ariaLabel: 'Delete' };
 * const textButton: ButtonProps = { children: 'Save' };
 * const combinedButton: ButtonProps = { iconStart: '✓', children: 'Save' };
 *
 * // ❌ TypeScript error - icon without ariaLabel
 * const badButton: ButtonProps = { iconStart: '🗑️' };
 * ```
 *
 * @see {@link validateButtonAccessibility} for runtime validation
 * @see {@link ButtonPropsFlat} for framework/story compatibility
 */
export type ButtonProps =
  | IconOnlyButtonProps
  | TextButtonProps
  | IconWithTextButtonProps
  | BaseButtonProps;

/**
 * Flattened button props for use in frameworks/stories
 *
 * @remarks
 * Use this interface when you need an extendable type (e.g., Storybook args, framework wrappers).
 * ButtonPropsFlat doesn't enforce conditional requirements at compile-time, but validation
 * still occurs at runtime via {@link validateButtonAccessibility}.
 *
 * For actual button implementations, prefer {@link ButtonProps} for strict type safety.
 *
 * @example
 * ```tsx
 * // Storybook usage
 * interface ButtonStoryArgs extends ButtonPropsFlat {
 *   customStoryProp?: string;
 * }
 *
 * // Framework wrapper
 * interface ReactButtonProps extends ButtonPropsFlat {
 *   className?: string;
 * }
 * ```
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
 * Validates button accessibility requirements at runtime
 *
 * @remarks
 * This function provides runtime validation for button accessibility,
 * complementing the compile-time validation provided by {@link ButtonProps}.
 *
 * Use this function when:
 * - Props come from external sources (APIs, databases)
 * - Working with dynamic prop combinations
 * - Framework boundaries where TypeScript types aren't enforced
 * - Development-time validation for better DX
 *
 * **Validation Rules:**
 * - ❌ **Error**: Icon-only buttons without ariaLabel (WCAG failure)
 * - ⚠️ **Warning**: Square/circle buttons without ariaLabel (likely icon-only)
 * - ⚠️ **Warning**: Loading state not communicated to screen readers
 * - ⚠️ **Warning**: Disabled state not explained to users
 *
 * @param props - Button props to validate (can be partial)
 * @returns Validation result with isValid flag, errors array, and warnings array
 *
 * @example
 * ```tsx
 * // Runtime validation for dynamic props
 * const props = { iconStart: '🗑️', ...dynamicProps };
 * const result = validateButtonAccessibility(props);
 *
 * if (!result.isValid) {
 *   console.error('Accessibility errors:', result.errors);
 * }
 *
 * if (result.warnings.length > 0) {
 *   console.warn('Accessibility warnings:', result.warnings);
 * }
 * ```
 *
 * @example
 * ```tsx
 * // Development-time validation in component
 * useEffect(() => {
 *   if (process.env.NODE_ENV === 'development') {
 *     const validation = validateButtonAccessibility(props);
 *     if (!validation.isValid) {
 *       console.error('[Button]', validation.errors);
 *     }
 *   }
 * }, [props]);
 * ```
 *
 * @see {@link ButtonProps} for compile-time type safety
 * @see {@link AccessibilityValidationResult} for result structure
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