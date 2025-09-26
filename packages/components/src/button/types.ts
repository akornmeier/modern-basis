/**
 * Button component types and interfaces
 * Following DaisyUI token structure and constitutional requirements
 */

export type ButtonVariant =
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

export type ButtonSize =
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl';

export type ButtonStyle =
  | 'solid'
  | 'outline'
  | 'dash'
  | 'soft';

export type ButtonModifier =
  | 'wide'
  | 'block'
  | 'square'
  | 'circle';

export type ButtonState = 
  | 'default' 
  | 'hover' 
  | 'active' 
  | 'focus' 
  | 'disabled' 
  | 'loading';

export interface ButtonProps {
  variant?: ButtonVariant;
  buttonStyle?: ButtonStyle;
  size?: ButtonSize;
  modifier?: ButtonModifier;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
}

export interface ButtonTokens {
  // Color tokens (DaisyUI structure)
  'color-primary': string;
  'color-secondary': string;
  'color-accent': string;
  'color-neutral': string;
  'color-base-100': string;
  'color-base-200': string;
  'color-base-300': string;
  'color-success': string;
  'color-warning': string;
  'color-error': string;
  'color-info': string;
  
  // Size tokens
  'size-selector': string;
  'size-field': string;
  
  // Radius tokens
  'radius-selector': string;
  'radius-field': string;
  'radius-box': string;
  
  // Button-specific tokens
  'btn-padding-x': string;
  'btn-padding-y': string;
  'btn-font-size': string;
  'btn-font-weight': string;
  'btn-line-height': string;
  'btn-border-width': string;
  'btn-transition': string;
}

export interface ButtonEvents {
  click: CustomEvent<{ variant: ButtonVariant; size: ButtonSize }>;
  focus: CustomEvent<void>;
  blur: CustomEvent<void>;
}