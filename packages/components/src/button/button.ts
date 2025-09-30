/**
 * Modern Button Component - Lit Web Component
 * Fully portable button with embedded styles and semantic HTML
 */

import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { BUTTON_DEFAULTS, validateButtonAccessibility } from '@modern-basis/tokens';
import type { ButtonVariant, ButtonSize, ButtonStyle, ButtonModifier } from './types.js';
import { buttonStyles } from './button.styles.js';

/**
 * A truly portable button component with Shadow DOM and semantic HTML
 *
 * @element modern-button
 * @fires click - Dispatched when button is clicked (unless disabled/loading)
 * @fires focus - Dispatched when button receives focus
 * @fires blur - Dispatched when button loses focus
 *
 * @slot - Default slot for button content
 * @slot icon-start - Slot for icon before button text
 * @slot icon-end - Slot for icon after button text
 *
 * @csspart button - The native button element
 */
@customElement('modern-button')
export class ModernButton extends LitElement {
  static override styles = buttonStyles;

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

  override connectedCallback() {
    super.connectedCallback();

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


  override render(): TemplateResult {
    return html`
      <button
        part="button"
        type=${this.type}
        ?disabled=${this.disabled || this.loading}
        aria-label=${this.ariaLabelText || nothing}
        aria-busy=${this.loading ? 'true' : nothing}
        aria-pressed=${this.active ? 'true' : nothing}
      >
        ${this.loading
          ? html`<span class="loading-spinner" aria-hidden="true"></span>`
          : nothing}
        <slot name="icon-start"></slot>
        <slot></slot>
        <slot name="icon-end"></slot>
      </button>
    `;
  }

}