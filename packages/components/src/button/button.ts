/**
 * Modern Button Component - Lit Web Component
 * Universal button component following constitutional requirements
 */

import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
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
 * 
 * @csspart button - The button element
 * @csspart content - The button content container
 * @csspart loading - The loading spinner container
 */
@customElement('modern-button')
export class ModernButton extends LitElement {
  static override styles = css`
    :host {
      /* Base host styling */
      display: inline-block;
      vertical-align: middle;

      /* Ensure CSS custom properties are inherited from document */
      /* This allows theme tokens to pierce the shadow DOM */
    }

    :host([hidden]) {
      display: none;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    .button {
      /* Reset button styles */
      all: unset;
      
      /* Layout */
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      
      /* Base styling from design tokens */
      min-height: var(--btn-md-height, 2.5rem);
      padding-inline: var(--btn-md-padding-x, 1rem);
      padding-block: var(--btn-md-padding-y, 0.5rem);
      
      /* Typography */
      font-family: var(--font-family-base);
      font-size: var(--btn-md-font-size, var(--font-size-md, 1rem));
      font-weight: var(--btn-font-weight, var(--font-weight-medium, 500));
      line-height: var(--btn-line-height, var(--line-height-tight, 1.25));
      text-align: center;
      text-decoration: none;
      white-space: nowrap;
      
      /* Appearance */
      background-color: var(--btn-bg, var(--primary));
      color: var(--btn-color, var(--primary-content));
      border: var(--btn-border-width, 1px) solid var(--btn-border, var(--primary));
      border-radius: var(--btn-border-radius, var(--radius-selector, 0.375rem));
      
      /* Transitions */
      transition: var(--btn-transition, var(--transition-fast, 150ms) var(--ease-out));
      transition-property: background-color, border-color, color, box-shadow, transform;
      
      /* Interactive */
      cursor: pointer;
      user-select: none;
      
      /* Focus outline */
      outline: transparent;
      outline-offset: 2px;
    }

    .button:focus-visible {
      outline: 2px solid var(--btn-focus-outline, var(--primary));
      outline-offset: 2px;
    }

    .button:hover:not(:disabled):not([aria-busy="true"]) {
      background-color: var(--btn-hover-bg, var(--primary-focus));
      border-color: var(--btn-hover-border, var(--primary-focus));
      color: var(--btn-hover-color, var(--primary-content));
    }

    .button:active:not(:disabled):not([aria-busy="true"]),
    :host([active]) .button:not(:disabled):not([aria-busy="true"]) {
      background-color: var(--btn-active-bg, var(--primary-focus));
      border-color: var(--btn-active-border, var(--primary-focus));
      color: var(--btn-active-color, var(--primary-content));
      transform: var(--btn-active-transform, scale(0.98));
    }

    /* Disabled state */
    .button:disabled,
    .button[aria-busy="true"] {
      opacity: var(--btn-disabled-opacity, 0.6);
      cursor: not-allowed;
      transform: none;
    }

    /* Size variants */
    :host([size="xs"]) .button {
      min-height: var(--btn-xs-height, 1.5rem);
      padding-inline: var(--btn-xs-padding-x, 0.5rem);
      padding-block: var(--btn-xs-padding-y, 0.25rem);
      font-size: var(--btn-xs-font-size, var(--font-size-xs, 0.75rem));
    }

    :host([size="sm"]) .button {
      min-height: var(--btn-sm-height, 2rem);
      padding-inline: var(--btn-sm-padding-x, 0.75rem);
      padding-block: var(--btn-sm-padding-y, 0.375rem);
      font-size: var(--btn-sm-font-size, var(--font-size-sm, 0.875rem));
    }

    :host([size="lg"]) .button {
      min-height: var(--btn-lg-height, 3rem);
      padding-inline: var(--btn-lg-padding-x, 1.5rem);
      padding-block: var(--btn-lg-padding-y, 0.75rem);
      font-size: var(--btn-lg-font-size, var(--font-size-lg, 1.125rem));
    }

    :host([size="xl"]) .button {
      min-height: var(--btn-xl-height, 3.5rem);
      padding-inline: var(--btn-xl-padding-x, 2rem);
      padding-block: var(--btn-xl-padding-y, 1rem);
      font-size: var(--btn-xl-font-size, var(--font-size-xl, 1.25rem));
    }

    /* Variant styles */
    :host([variant="secondary"]) .button {
      --btn-bg: var(--secondary);
      --btn-color: var(--secondary-content);
      --btn-border: var(--secondary);
      --btn-hover-bg: var(--secondary-focus);
      --btn-hover-border: var(--secondary-focus);
      --btn-hover-color: var(--secondary-content);
      --btn-active-bg: var(--secondary-focus);
      --btn-active-border: var(--secondary-focus);
      --btn-active-color: var(--secondary-content);
      --btn-focus-outline: var(--secondary);
    }

    :host([variant="accent"]) .button {
      --btn-bg: var(--accent);
      --btn-color: var(--accent-content);
      --btn-border: var(--accent);
      --btn-hover-bg: var(--accent-focus);
      --btn-hover-border: var(--accent-focus);
      --btn-hover-color: var(--accent-content);
      --btn-active-bg: var(--accent-focus);
      --btn-active-border: var(--accent-focus);
      --btn-active-color: var(--accent-content);
      --btn-focus-outline: var(--accent);
    }

    :host([variant="neutral"]) .button {
      --btn-bg: var(--neutral);
      --btn-color: var(--neutral-content);
      --btn-border: var(--neutral);
      --btn-hover-bg: var(--neutral-focus);
      --btn-hover-border: var(--neutral-focus);
      --btn-hover-color: var(--neutral-content);
      --btn-active-bg: var(--neutral-focus);
      --btn-active-border: var(--neutral-focus);
      --btn-active-color: var(--neutral-content);
      --btn-focus-outline: var(--neutral);
    }

    :host([variant="info"]) .button {
      --btn-bg: var(--info);
      --btn-color: var(--info-content);
      --btn-border: var(--info);
      --btn-hover-bg: var(--info-focus);
      --btn-hover-border: var(--info-focus);
      --btn-hover-color: var(--info-content);
      --btn-active-bg: var(--info-focus);
      --btn-active-border: var(--info-focus);
      --btn-active-color: var(--info-content);
      --btn-focus-outline: var(--info);
    }

    :host([variant="success"]) .button {
      --btn-bg: var(--success);
      --btn-color: var(--success-content);
      --btn-border: var(--success);
      --btn-hover-bg: var(--success-focus);
      --btn-hover-border: var(--success-focus);
      --btn-hover-color: var(--success-content);
      --btn-active-bg: var(--success-focus);
      --btn-active-border: var(--success-focus);
      --btn-active-color: var(--success-content);
      --btn-focus-outline: var(--success);
    }

    :host([variant="warning"]) .button {
      --btn-bg: var(--warning);
      --btn-color: var(--warning-content);
      --btn-border: var(--warning);
      --btn-hover-bg: var(--warning-focus);
      --btn-hover-border: var(--warning-focus);
      --btn-hover-color: var(--warning-content);
      --btn-active-bg: var(--warning-focus);
      --btn-active-border: var(--warning-focus);
      --btn-active-color: var(--warning-content);
      --btn-focus-outline: var(--warning);
    }

    :host([variant="error"]) .button {
      --btn-bg: var(--error);
      --btn-color: var(--error-content);
      --btn-border: var(--error);
      --btn-hover-bg: var(--error-focus);
      --btn-hover-border: var(--error-focus);
      --btn-hover-color: var(--error-content);
      --btn-active-bg: var(--error-focus);
      --btn-active-border: var(--error-focus);
      --btn-active-color: var(--error-content);
      --btn-focus-outline: var(--error);
    }

    :host([variant="ghost"]) .button {
      --btn-bg: transparent;
      --btn-color: var(--base-content);
      --btn-border: transparent;
      --btn-hover-bg: var(--base-200);
      --btn-hover-border: transparent;
      --btn-hover-color: var(--base-content);
      --btn-active-bg: var(--base-300);
      --btn-active-border: transparent;
      --btn-active-color: var(--base-content);
      --btn-focus-outline: var(--base-content);
    }

    :host([variant="link"]) .button {
      --btn-bg: transparent;
      --btn-color: var(--primary);
      --btn-border: transparent;
      --btn-hover-bg: transparent;
      --btn-hover-border: transparent;
      --btn-hover-color: var(--primary-focus);
      --btn-active-bg: transparent;
      --btn-active-border: transparent;
      --btn-active-color: var(--primary-focus);
      --btn-focus-outline: var(--primary);
      text-decoration: underline;
    }

    /* Style variants */
    :host([button-style="outline"]) .button {
      --btn-bg: transparent;
      --btn-color: var(--btn-border);
      --btn-hover-bg: var(--btn-border);
      --btn-hover-color: var(--btn-hover-content, var(--primary-content));
      --btn-active-bg: var(--btn-border);
      --btn-active-color: var(--btn-active-content, var(--primary-content));
    }

    :host([button-style="dash"]) .button {
      --btn-bg: transparent;
      --btn-color: var(--btn-border);
      border-style: dashed !important;
      --btn-hover-bg: var(--btn-border);
      --btn-hover-color: var(--btn-hover-content, var(--primary-content));
      --btn-active-bg: var(--btn-border);
      --btn-active-color: var(--btn-active-content, var(--primary-content));
    }

    :host([button-style="soft"]) .button {
      --btn-bg: color-mix(in oklch, var(--btn-border) 20%, transparent);
      --btn-color: var(--btn-border);
      --btn-border: transparent;
      --btn-hover-bg: color-mix(in oklch, var(--btn-border) 30%, transparent);
      --btn-hover-color: var(--btn-border);
      --btn-hover-border: transparent;
      --btn-active-bg: color-mix(in oklch, var(--btn-border) 40%, transparent);
      --btn-active-color: var(--btn-border);
      --btn-active-border: transparent;
    }

    /* Size modifiers */
    :host([modifier="wide"]) .button {
      padding-inline: calc(var(--btn-md-padding-x, 1rem) * 2);
    }

    :host([modifier="block"]) {
      display: block;
      width: 100%;
    }

    :host([modifier="block"]) .button {
      width: 100%;
    }

    :host([modifier="square"]) .button {
      padding-inline: 0;
      aspect-ratio: 1;
      width: var(--btn-md-height, 2.5rem);
    }

    :host([modifier="circle"]) .button {
      padding-inline: 0;
      aspect-ratio: 1;
      width: var(--btn-md-height, 2.5rem);
      border-radius: 50%;
    }

    /* Adjust square/circle sizes based on button size */
    :host([size="xs"][modifier="square"]) .button,
    :host([size="xs"][modifier="circle"]) .button {
      width: var(--btn-xs-height, 1.5rem);
    }

    :host([size="sm"][modifier="square"]) .button,
    :host([size="sm"][modifier="circle"]) .button {
      width: var(--btn-sm-height, 2rem);
    }

    :host([size="lg"][modifier="square"]) .button,
    :host([size="lg"][modifier="circle"]) .button {
      width: var(--btn-lg-height, 3rem);
    }

    :host([size="xl"][modifier="square"]) .button,
    :host([size="xl"][modifier="circle"]) .button {
      width: var(--btn-xl-height, 3.5rem);
    }

    /* Loading spinner */
    .loading-spinner {
      display: inline-block;
      width: 1em;
      height: 1em;
      border: 2px solid currentColor;
      border-radius: 50%;
      border-top-color: transparent;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    /* Content container */
    .content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: inherit;
    }

    /* Hide content when loading */
    :host([loading]) .content {
      opacity: 0;
    }

    /* Loading state positioning */
    .loading-container {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }

    /* Relative positioning for loading */
    .button:has(.loading-container) {
      position: relative;
    }
  `;

  /**
   * Button visual variant
   */
  @property({ type: String, reflect: true })
  variant: ButtonVariant = 'primary';

  /**
   * Button style (solid, outline, dash, soft)
   */
  @property({ type: String, reflect: true, attribute: 'button-style' })
  buttonStyle: ButtonStyle = 'solid';

  /**
   * Button size
   */
  @property({ type: String, reflect: true })
  size: ButtonSize = 'md';

  /**
   * Button modifier (wide, block, square, circle)
   */
  @property({ type: String, reflect: true })
  modifier?: ButtonModifier;

  /**
   * Whether the button is active (pressed state)
   */
  @property({ type: Boolean, reflect: true })
  active: boolean = false;

  /**
   * Whether the button is disabled
   */
  @property({ type: Boolean, reflect: true })
  disabled: boolean = false;

  /**
   * Whether the button is in loading state
   */
  @property({ type: Boolean, reflect: true })
  loading: boolean = false;

  /**
   * Button type for forms
   */
  @property({ type: String })
  type: 'button' | 'submit' | 'reset' = 'button';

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
    
    // Ensure proper role for accessibility
    if (!this.getAttribute('role')) {
      this.setAttribute('role', 'button');
    }

    // Add keyboard event listeners
    this.addEventListener('keydown', this._handleKeyDown);
    this.addEventListener('keyup', this._handleKeyUp);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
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
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // Stop the original event to prevent double firing
    event.preventDefault();
    event.stopPropagation();

    // Dispatch custom click event with additional data
    const customEvent = new CustomEvent('click', {
      bubbles: true,
      cancelable: true,
      detail: {
        variant: this.variant,
        size: this.size,
        originalEvent: event,
      },
    });

    this.dispatchEvent(customEvent);
  };

  private _handleFocus = (event: FocusEvent) => {
    const customEvent = new CustomEvent('focus', {
      bubbles: true,
      detail: { originalEvent: event },
    });
    this.dispatchEvent(customEvent);
  };

  private _handleBlur = (event: FocusEvent) => {
    this._isPressed = false;
    const customEvent = new CustomEvent('blur', {
      bubbles: true,
      detail: { originalEvent: event },
    });
    this.dispatchEvent(customEvent);
  };

  override render() {
    const classes = {
      button: true,
      'is-loading': this.loading,
      'is-pressed': this._isPressed,
      'is-active': this.active,
    };

    return html`
      <button
        part="button"
        class=${classMap(classes)}
        type=${this.type}
        ?disabled=${this.disabled}
        aria-label=${ifDefined(this.ariaLabelText)}
        aria-busy=${this.loading ? 'true' : 'false'}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        aria-pressed=${this.active ? 'true' : 'false'}
        @click=${this._handleClick}
        @focus=${this._handleFocus}
        @blur=${this._handleBlur}
      >
        ${this.loading ? html`
          <div class="loading-container" part="loading">
            <div class="loading-spinner" aria-hidden="true"></div>
          </div>
        ` : nothing}
        
        <div class="content" part="content">
          <slot></slot>
        </div>
      </button>
    `;
  }
}