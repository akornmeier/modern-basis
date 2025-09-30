/**
 * Button component types and interfaces
 * Re-exports from @modern-basis/tokens for single source of truth
 */

// Import and re-export shared component types from tokens package
export type {
  ButtonProps,
  ButtonPropsFlat,
  ButtonStyle,
  ButtonModifier,
  ComponentVariant as ButtonVariant,
  ComponentSize as ButtonSize,
} from '@modern-basis/tokens';

// Button-specific event types
export interface ButtonEvents {
  click: CustomEvent<{ variant: string; size: string }>;
  focus: CustomEvent<void>;
  blur: CustomEvent<void>;
}