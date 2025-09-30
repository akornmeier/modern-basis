/**
 * Modern Button Component - Lit Web Component
 * Universal button component following constitutional requirements
 */

import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
// import { classMap } from 'lit/directives/class-map.js';
// import { ifDefined } from 'lit/directives/if-defined.js';
import { BUTTON_DEFAULTS, validateButtonAccessibility } from '@modern-basis/tokens';
import type { ButtonVariant, ButtonSize, ButtonStyle, ButtonModifier } from './types.js';

/**
 * A universal button component that works across frameworks
 * 
 * @element modern-button
 * @fires click - Dispatched when button is clicked (unless disabled/loading)
 * @fires focus - Dispatched when button receives focus
 * @fires blur - Dispatched when button loses focus
 * 
 * @slot - Default slot for button content
 * @slot icon-start - Slot for icon before button text
 * @slot icon-end - Slot for icon after button text
 */
@customElement('modern-button')
export class ModernButton extends LitElement {
  // Disable Shadow DOM to use DaisyUI classes from Light DOM
  override createRenderRoot() {
    return this;
  }

  /**
   * Button visual variant
   * Single source of truth from @modern-basis/tokens
   */
  @property({ type: String, reflect: true })
  variant: ButtonVariant = BUTTON_DEFAULTS.variant;

  /**
   * Button style (solid, outline, ghost, link)
   * Single source of truth from @modern-basis/tokens
   */
  @property({ type: String, reflect: true, attribute: 'button-style' })
  buttonStyle: ButtonStyle = BUTTON_DEFAULTS.buttonStyle;

  /**
   * Button size
   * Single source of truth from @modern-basis/tokens
   */
  @property({ type: String, reflect: true })
  size: ButtonSize = BUTTON_DEFAULTS.size;

  /**
   * Button modifier (wide, block, square, circle)
   */
  @property({ type: String, reflect: true })
  modifier?: ButtonModifier;

  /**
   * Whether the button is active (pressed state)
   */
  @property({ type: Boolean, reflect: true })
  active: boolean = BUTTON_DEFAULTS.active;

  /**
   * Whether the button is disabled
   */
  @property({ type: Boolean, reflect: true })
  disabled: boolean = BUTTON_DEFAULTS.disabled;

  /**
   * Whether the button is in loading state
   */
  @property({ type: Boolean, reflect: true })
  loading: boolean = BUTTON_DEFAULTS.loading;

  /**
   * Button type for forms
   */
  @property({ type: String })
  type: 'button' | 'submit' | 'reset' = BUTTON_DEFAULTS.type;

  /**
   * ARIA label for accessibility
   */
  @property({ type: String, attribute: 'aria-label' })
  ariaLabelText?: string;

  /**
   * Internal state for managing component lifecycle
   */
  @state()
  private _isPressed = false;

  override connectedCallback() {
    super.connectedCallback();

    // Set button role and attributes on the host element (Light DOM mode)
    this.setAttribute('role', 'button');
    this.setAttribute('tabindex', '0');

    // Add event listeners - use capture phase to intercept before bubbling
    this.addEventListener('click', this._handleClick, true);
    this.addEventListener('keydown', this._handleKeyDown);
    this.addEventListener('keyup', this._handleKeyUp);

    // Validate accessibility in development mode
    if (process.env.NODE_ENV !== 'production') {
      this._validateAccessibility();
    }
  }

  /**
   * Validates button accessibility and logs warnings to console in development
   */
  private _validateAccessibility() {
    // Get text content from the button
    const textContent = this.textContent?.trim();

    const validation = validateButtonAccessibility({
      ...(textContent && { children: textContent }),
      ...(this.ariaLabelText && { ariaLabel: this.ariaLabelText }),
      ...(this.modifier && { modifier: this.modifier }),
      loading: this.loading,
      disabled: this.disabled,
    });

    // Log errors in red
    if (!validation.isValid && validation.errors.length > 0) {
      console.error(
        '%c[Button Accessibility Error]',
        'color: #dc3545; font-weight: bold',
        '\n' + validation.errors.join('\n')
      );
    }

    // Log warnings in orange
    if (validation.warnings.length > 0) {
      console.warn(
        '%c[Button Accessibility Warning]',
        'color: #ff6b00; font-weight: bold',
        '\n' + validation.warnings.join('\n')
      );
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._handleClick, true);
    this.removeEventListener('keydown', this._handleKeyDown);
    this.removeEventListener('keyup', this._handleKeyUp);
  }

  private _handleKeyDown = (event: KeyboardEvent) => {
    // Handle Enter and Space keys for accessibility
    if (event.key === 'Enter' || event.key === ' ') {
      if (event.key === ' ') {
        event.preventDefault(); // Prevent page scroll
      }
      this._isPressed = true;
    }
  };

  private _handleKeyUp = (event: KeyboardEvent) => {
    // Trigger click on Enter and Space keys
    if ((event.key === 'Enter' || event.key === ' ') && this._isPressed) {
      this._isPressed = false;
      if (!this.disabled && !this.loading) {
        this._handleClick(event);
      }
    }
  };

  private _handleClick = (event: Event) => {
    // If disabled or loading, prevent the click from doing anything
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      return;
    }

    // Otherwise let the click event bubble naturally
    // Don't dispatch a new click event - that causes infinite recursion
  };

  // private _handleFocus = (event: FocusEvent) => {
  //   const customEvent = new CustomEvent('focus', {
  //     bubbles: true,
  //     detail: { originalEvent: event },
  //   });
  //   this.dispatchEvent(customEvent);
  // };

  // private _handleBlur = (event: FocusEvent) => {
  //   this._isPressed = false;
  //   const customEvent = new CustomEvent('blur', {
  //     bubbles: true,
  //     detail: { originalEvent: event },
  //   });
  //   this.dispatchEvent(customEvent);
  // };

  /**
   * Generate DaisyUI class string from component props
   * Maps Modern Basis props to DaisyUI class names
   */
  private _generateDaisyUIClasses(): string {
    const classes: string[] = ['btn'];

    // Variant classes (btn-primary, btn-secondary, etc.)
    if (this.variant && this.variant !== 'primary') {
      classes.push(`btn-${this.variant}`);
    }

    // Style modifiers (btn-outline, btn-soft)
    if (this.buttonStyle === 'outline') {
      classes.push('btn-outline');
    }
    // Note: DaisyUI doesn't have btn-dash or btn-soft by default
    // These will need custom CSS or DaisyUI plugin extensions

    // Size classes (btn-xs, btn-sm, btn-lg)
    if (this.size && this.size !== 'md') {
      classes.push(`btn-${this.size}`);
    }

    // Modifier classes (btn-wide, btn-block, btn-square, btn-circle)
    if (this.modifier) {
      classes.push(`btn-${this.modifier}`);
    }

    // State classes
    if (this.active) {
      classes.push('btn-active');
    }

    if (this.disabled) {
      classes.push('btn-disabled');
    }

    return classes.join(' ');
  }

  override render(): TemplateResult {
    // In Light DOM mode, we don't wrap with <button> - the custom element IS the button
    // Just render the loading spinner if needed; text content comes from Light DOM children
    return html`
      ${this.loading ? html`<span class="loading loading-spinner" aria-hidden="true"></span>` : nothing}
    `;
  }

  override updated(changedProperties: Map<string, unknown>) {
    super.updated(changedProperties);

    // Update classes when properties change
    const buttonClasses = this._generateDaisyUIClasses();
    this.className = buttonClasses;

    // Update ARIA attributes
    if (this.ariaLabelText) {
      this.setAttribute('aria-label', this.ariaLabelText);
    } else {
      this.removeAttribute('aria-label');
    }

    if (this.loading) {
      this.setAttribute('aria-busy', 'true');
    } else {
      this.removeAttribute('aria-busy');
    }

    if (this.disabled) {
      this.setAttribute('aria-disabled', 'true');
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('aria-disabled');
      this.removeAttribute('disabled');
    }

    if (this.active) {
      this.setAttribute('aria-pressed', 'true');
    } else {
      this.removeAttribute('aria-pressed');
    }
  }
}