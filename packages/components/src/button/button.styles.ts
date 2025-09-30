import { css } from 'lit';

/**
 * Button component styles
 * Compiled from DaisyUI tokens for true portability
 */
export const buttonStyles = css`
  :host {
    display: inline-block;
  }

  button {
    /* Base button styles */
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    font-family: var(--font-family-base, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
    font-weight: 600;
    text-align: center;
    transition: all 150ms cubic-bezier(0, 0, 0.2, 1);
    cursor: pointer;
    user-select: none;
    border: 1px solid transparent;
    text-decoration: none;

    /* Default size (md) - WCAG 2.1 AA compliant (≥44px touch target) */
    min-height: 2.75rem;
    padding: 0.5rem 1.25rem;
    font-size: 1rem;
    line-height: 1.25;
    border-radius: 0.5rem;

    /* Default variant (primary) */
    background-color: hsl(214, 100%, 42%);
    color: hsl(0, 0%, 100%);
    border-color: hsl(214, 100%, 42%);
  }

  button:hover:not(:disabled) {
    background-color: hsl(214, 100%, 38%);
    border-color: hsl(214, 100%, 38%);
  }

  button:active:not(:disabled) {
    transform: scale(0.98);
  }

  button:focus-visible {
    outline: 2px solid hsl(214, 100%, 42%);
    outline-offset: 2px;
  }

  button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* Size variants - All WCAG 2.1 AA compliant (≥44px) */
  :host([size="xs"]) button {
    min-height: 2.75rem;
    padding: 0.5rem 0.75rem;
    font-size: 0.75rem;
  }

  :host([size="sm"]) button {
    min-height: 2.75rem;
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }

  :host([size="lg"]) button {
    min-height: 3rem;
    padding: 0.75rem 1.5rem;
    font-size: 1.125rem;
  }

  :host([size="xl"]) button {
    min-height: 3.5rem;
    padding: 1rem 2rem;
    font-size: 1.25rem;
  }

  /* Variant styles */
  :host([variant="secondary"]) button {
    background-color: hsl(267, 57%, 50%);
    border-color: hsl(267, 57%, 50%);
    color: hsl(0, 0%, 100%);
  }

  :host([variant="secondary"]) button:hover:not(:disabled) {
    background-color: hsl(267, 57%, 45%);
    border-color: hsl(267, 57%, 45%);
  }

  :host([variant="accent"]) button {
    background-color: hsl(160, 84%, 25%);
    border-color: hsl(160, 84%, 25%);
    color: hsl(0, 0%, 100%);
  }

  :host([variant="accent"]) button:hover:not(:disabled) {
    background-color: hsl(160, 84%, 22%);
    border-color: hsl(160, 84%, 22%);
  }

  :host([variant="neutral"]) button {
    background-color: hsl(220, 13%, 18%);
    border-color: hsl(220, 13%, 18%);
    color: hsl(0, 0%, 100%);
  }

  :host([variant="neutral"]) button:hover:not(:disabled) {
    background-color: hsl(220, 13%, 13%);
    border-color: hsl(220, 13%, 13%);
  }

  :host([variant="success"]) button {
    background-color: hsl(160, 84%, 25%);
    border-color: hsl(160, 84%, 25%);
    color: hsl(0, 0%, 100%);
  }

  :host([variant="warning"]) button {
    background-color: hsl(43, 96%, 56%);
    border-color: hsl(43, 96%, 56%);
    color: hsl(0, 0%, 0%);
  }

  :host([variant="error"]) button {
    background-color: hsl(0, 72%, 51%);
    border-color: hsl(0, 72%, 51%);
    color: hsl(0, 0%, 100%);
  }

  :host([variant="info"]) button {
    background-color: hsl(200, 94%, 86%);
    border-color: hsl(200, 94%, 86%);
    color: hsl(220, 13%, 18%);
  }

  :host([variant="ghost"]) button {
    background-color: transparent;
    border-color: transparent;
    color: currentColor;
  }

  :host([variant="ghost"]) button:hover:not(:disabled) {
    background-color: hsl(220, 13%, 91%);
  }

  /* Button styles */
  :host([button-style="outline"]) button {
    background-color: transparent;
    border-width: 2px;
  }

  :host([button-style="outline"][variant="primary"]) button {
    color: hsl(214, 100%, 42%);
    border-color: hsl(214, 100%, 42%);
  }

  :host([button-style="outline"][variant="primary"]) button:hover:not(:disabled) {
    background-color: hsl(214, 100%, 42%);
    color: hsl(0, 0%, 100%);
  }

  /* Modifier styles */
  :host([modifier="wide"]) button {
    min-width: 16rem;
  }

  :host([modifier="block"]) button {
    display: flex;
    width: 100%;
  }

  :host([modifier="square"]) button {
    aspect-ratio: 1;
    padding: 0.5rem;
  }

  :host([modifier="circle"]) button {
    aspect-ratio: 1;
    padding: 0.5rem;
    border-radius: 9999px;
  }

  /* State styles */
  :host([active]) button {
    transform: scale(0.98);
  }

  :host([loading]) button {
    pointer-events: none;
  }

  /* Loading spinner */
  .loading-spinner {
    display: inline-block;
    width: 1em;
    height: 1em;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin 0.75s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* Respect reduced motion preference */
  @media (prefers-reduced-motion: reduce) {
    button {
      transition: none;
    }

    .loading-spinner {
      animation-duration: 1.5s;
    }
  }
`;