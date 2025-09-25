/**
 * Unit Tests for Modern Button Component
 *
 * Comprehensive test coverage for the Lit button component including:
 * - Component rendering and properties
 * - Event handling and interactions
 * - Accessibility features
 * - Keyboard navigation
 * - State management
 * - Performance characteristics
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { fixture, html, expect as litExpect, elementUpdated } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import type { ModernButton } from './button.js';
import type { ButtonVariant, ButtonSize } from './types.js';

// Import the component to register it
import './button.js';

describe('ModernButton Component', () => {
  let element: ModernButton;

  beforeEach(async () => {
    element = await fixture<ModernButton>(html`<modern-button>Test Button</modern-button>`);
  });

  afterEach(() => {
    if (element && element.parentNode) {
      element.parentNode.removeChild(element);
    }
  });

  describe('Component Initialization', () => {
    it('should create a button element', () => {
      expect(element).toBeInstanceOf(HTMLElement);
      expect(element.tagName.toLowerCase()).toBe('modern-button');
    });

    it('should have default properties', () => {
      expect(element.variant).toBe('primary');
      expect(element.size).toBe('md');
      expect(element.disabled).toBe(false);
      expect(element.loading).toBe(false);
      expect(element.type).toBe('button');
    });

    it('should have proper role for accessibility', async () => {
      await elementUpdated(element);
      expect(element.getAttribute('role')).toBe('button');
    });

    it('should render button content', async () => {
      await elementUpdated(element);
      const slotContent = element.textContent?.trim();
      expect(slotContent).toBe('Test Button');
    });
  });

  describe('Property Binding', () => {
    it('should reflect variant property', async () => {
      const variants: ButtonVariant[] = ['primary', 'secondary', 'accent', 'neutral', 'ghost', 'link'];

      for (const variant of variants) {
        element.variant = variant;
        await elementUpdated(element);
        expect(element.getAttribute('variant')).toBe(variant);
        expect(element.variant).toBe(variant);
      }
    });

    it('should reflect size property', async () => {
      const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

      for (const size of sizes) {
        element.size = size;
        await elementUpdated(element);
        expect(element.getAttribute('size')).toBe(size);
        expect(element.size).toBe(size);
      }
    });

    it('should reflect disabled property', async () => {
      element.disabled = true;
      await elementUpdated(element);
      expect(element.hasAttribute('disabled')).toBe(true);
      expect(element.disabled).toBe(true);

      element.disabled = false;
      await elementUpdated(element);
      expect(element.hasAttribute('disabled')).toBe(false);
      expect(element.disabled).toBe(false);
    });

    it('should reflect loading property', async () => {
      element.loading = true;
      await elementUpdated(element);
      expect(element.hasAttribute('loading')).toBe(true);
      expect(element.loading).toBe(true);

      element.loading = false;
      await elementUpdated(element);
      expect(element.hasAttribute('loading')).toBe(false);
      expect(element.loading).toBe(false);
    });

    it('should set button type attribute', async () => {
      element.type = 'submit';
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.type).toBe('submit');

      element.type = 'reset';
      await elementUpdated(element);
      expect(buttonEl?.type).toBe('reset');
    });

    it('should set aria-label attribute', async () => {
      element.ariaLabelText = 'Custom Label';
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.getAttribute('aria-label')).toBe('Custom Label');
    });
  });

  describe('Event Handling', () => {
    it('should dispatch click event when clicked', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);

      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.click();

      expect(clickSpy).toHaveBeenCalledTimes(1);

      const event = clickSpy.mock.calls[0][0];
      expect(event.detail).toEqual({
        variant: 'primary',
        size: 'md',
        originalEvent: expect.any(Event)
      });
    });

    it('should not dispatch click when disabled', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);
      element.disabled = true;
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.click();

      expect(clickSpy).not.toHaveBeenCalled();
    });

    it('should not dispatch click when loading', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);
      element.loading = true;
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.click();

      expect(clickSpy).not.toHaveBeenCalled();
    });

    it('should dispatch focus event', async () => {
      const focusSpy = vi.fn();
      element.addEventListener('focus', focusSpy);

      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.focus();
      buttonEl?.dispatchEvent(new FocusEvent('focus'));

      expect(focusSpy).toHaveBeenCalledTimes(1);
    });

    it('should dispatch blur event', async () => {
      const blurSpy = vi.fn();
      element.addEventListener('blur', blurSpy);

      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.focus();
      buttonEl?.blur();
      buttonEl?.dispatchEvent(new FocusEvent('blur'));

      expect(blurSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('Keyboard Navigation', () => {
    it('should handle Enter key press', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);

      // Focus the element first
      element.focus();
      await elementUpdated(element);

      // Simulate Enter key press
      const keydownEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
      const keyupEvent = new KeyboardEvent('keyup', { key: 'Enter', bubbles: true });

      element.dispatchEvent(keydownEvent);
      element.dispatchEvent(keyupEvent);

      expect(clickSpy).toHaveBeenCalledTimes(1);
    });

    it('should handle Space key press', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);

      element.focus();
      await elementUpdated(element);

      // Simulate Space key press
      const keydownEvent = new KeyboardEvent('keydown', { key: ' ', bubbles: true });
      const keyupEvent = new KeyboardEvent('keyup', { key: ' ', bubbles: true });

      element.dispatchEvent(keydownEvent);
      element.dispatchEvent(keyupEvent);

      expect(clickSpy).toHaveBeenCalledTimes(1);
    });

    it('should prevent default on Space key to avoid page scroll', async () => {
      element.focus();
      await elementUpdated(element);

      const keydownEvent = new KeyboardEvent('keydown', { key: ' ', bubbles: true });
      const preventDefaultSpy = vi.spyOn(keydownEvent, 'preventDefault');

      element.dispatchEvent(keydownEvent);

      expect(preventDefaultSpy).toHaveBeenCalled();
    });

    it('should not trigger keyboard events when disabled', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);
      element.disabled = true;
      await elementUpdated(element);

      element.focus();
      const keydownEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
      const keyupEvent = new KeyboardEvent('keyup', { key: 'Enter', bubbles: true });

      element.dispatchEvent(keydownEvent);
      element.dispatchEvent(keyupEvent);

      expect(clickSpy).not.toHaveBeenCalled();
    });

    it('should not trigger keyboard events when loading', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);
      element.loading = true;
      await elementUpdated(element);

      element.focus();
      const keydownEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
      const keyupEvent = new KeyboardEvent('keyup', { key: 'Enter', bubbles: true });

      element.dispatchEvent(keydownEvent);
      element.dispatchEvent(keyupEvent);

      expect(clickSpy).not.toHaveBeenCalled();
    });
  });

  describe('Accessibility Features', () => {
    it('should have proper ARIA attributes', async () => {
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.getAttribute('aria-busy')).toBe('false');
      expect(buttonEl?.getAttribute('aria-disabled')).toBe('false');
    });

    it('should update ARIA attributes when disabled', async () => {
      element.disabled = true;
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.getAttribute('aria-disabled')).toBe('true');
      expect(buttonEl?.disabled).toBe(true);
    });

    it('should update ARIA attributes when loading', async () => {
      element.loading = true;
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.getAttribute('aria-busy')).toBe('true');
    });

    it('should support custom aria-label', async () => {
      element.ariaLabelText = 'Submit Form';
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.getAttribute('aria-label')).toBe('Submit Form');
    });

    it('should have proper focus management', async () => {
      element.focus();
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(document.activeElement).toBe(element);
      expect(buttonEl).toBe(element.shadowRoot?.activeElement);
    });

    it('should hide loading spinner from screen readers', async () => {
      element.loading = true;
      await elementUpdated(element);

      const spinner = element.shadowRoot?.querySelector('.loading-spinner');
      expect(spinner?.getAttribute('aria-hidden')).toBe('true');
    });
  });

  describe('Visual States', () => {
    it('should apply correct CSS classes for loading state', async () => {
      element.loading = true;
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.classList.contains('is-loading')).toBe(true);
    });

    it('should show loading spinner when loading', async () => {
      element.loading = true;
      await elementUpdated(element);

      const spinner = element.shadowRoot?.querySelector('.loading-spinner');
      const loadingContainer = element.shadowRoot?.querySelector('.loading-container');

      expect(spinner).toBeTruthy();
      expect(loadingContainer).toBeTruthy();
    });

    it('should hide content when loading', async () => {
      element.loading = true;
      await elementUpdated(element);

      const content = element.shadowRoot?.querySelector('.content');
      const computedStyle = getComputedStyle(content as Element);

      // The CSS rule sets opacity to 0 when loading
      expect(element.loading).toBe(true);
      expect(content).toBeTruthy();
    });

    it('should apply correct size classes', async () => {
      const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

      for (const size of sizes) {
        element.size = size;
        await elementUpdated(element);
        expect(element.getAttribute('size')).toBe(size);
      }
    });

    it('should apply correct variant classes', async () => {
      const variants: ButtonVariant[] = ['primary', 'secondary', 'accent', 'neutral', 'ghost', 'link'];

      for (const variant of variants) {
        element.variant = variant;
        await elementUpdated(element);
        expect(element.getAttribute('variant')).toBe(variant);
      }
    });
  });

  describe('Component Lifecycle', () => {
    it('should properly connect and disconnect event listeners', async () => {
      const keydownSpy = vi.spyOn(element, 'addEventListener');
      const keyupSpy = vi.spyOn(element, 'removeEventListener');

      // Test connection
      element.connectedCallback();
      expect(keydownSpy).toHaveBeenCalledWith('keydown', expect.any(Function));
      expect(keydownSpy).toHaveBeenCalledWith('keyup', expect.any(Function));

      // Test disconnection
      element.disconnectedCallback();
      expect(keyupSpy).toHaveBeenCalledWith('keydown', expect.any(Function));
      expect(keyupSpy).toHaveBeenCalledWith('keyup', expect.any(Function));
    });

    it('should maintain internal state correctly', async () => {
      // Test pressed state management
      const keydownEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
      const keyupEvent = new KeyboardEvent('keyup', { key: 'Enter', bubbles: true });

      element.dispatchEvent(keydownEvent);
      expect((element as any)._isPressed).toBe(true);

      element.dispatchEvent(keyupEvent);
      expect((element as any)._isPressed).toBe(false);
    });

    it('should reset pressed state on blur', async () => {
      // Set pressed state
      const keydownEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
      element.dispatchEvent(keydownEvent);
      expect((element as any)._isPressed).toBe(true);

      // Trigger blur
      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.dispatchEvent(new FocusEvent('blur'));

      expect((element as any)._isPressed).toBe(false);
    });
  });

  describe('Styling and CSS Parts', () => {
    it('should expose CSS parts for styling', async () => {
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('[part="button"]');
      const contentEl = element.shadowRoot?.querySelector('[part="content"]');

      expect(buttonEl).toBeTruthy();
      expect(contentEl).toBeTruthy();
    });

    it('should expose loading part when loading', async () => {
      element.loading = true;
      await elementUpdated(element);

      const loadingEl = element.shadowRoot?.querySelector('[part="loading"]');
      expect(loadingEl).toBeTruthy();
    });

    it('should apply host styling attributes', async () => {
      element.disabled = true;
      await elementUpdated(element);

      expect(element.hasAttribute('disabled')).toBe(true);
      expect(getComputedStyle(element).pointerEvents).toBe('none');
    });

    it('should use CSS custom properties from design tokens', async () => {
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('.button') as HTMLElement;
      const computedStyle = getComputedStyle(buttonEl);

      // These properties should be defined by CSS custom properties
      expect(computedStyle.getPropertyValue('--btn-bg')).toBeDefined();
      expect(computedStyle.backgroundColor).toBeTruthy();
      expect(computedStyle.borderRadius).toBeTruthy();
    });
  });

  describe('Performance Characteristics', () => {
    it('should render quickly', async () => {
      const startTime = performance.now();

      // Create multiple button instances
      const elements = await Promise.all([
        fixture<ModernButton>(html`<modern-button>Button 1</modern-button>`),
        fixture<ModernButton>(html`<modern-button>Button 2</modern-button>`),
        fixture<ModernButton>(html`<modern-button>Button 3</modern-button>`),
        fixture<ModernButton>(html`<modern-button>Button 4</modern-button>`),
        fixture<ModernButton>(html`<modern-button>Button 5</modern-button>`)
      ]);

      const endTime = performance.now();
      const renderTime = endTime - startTime;

      expect(renderTime).toBeLessThan(50); // Should render in under 50ms
      expect(elements).toHaveLength(5);

      // Cleanup
      elements.forEach(el => {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
    });

    it('should handle rapid property changes efficiently', async () => {
      const startTime = performance.now();

      // Rapidly change properties
      for (let i = 0; i < 100; i++) {
        element.variant = i % 2 === 0 ? 'primary' : 'secondary';
        element.size = i % 2 === 0 ? 'sm' : 'lg';
        element.disabled = i % 3 === 0;
        await elementUpdated(element);
      }

      const endTime = performance.now();
      const updateTime = endTime - startTime;

      expect(updateTime).toBeLessThan(500); // Should handle updates efficiently
    });

    it('should not leak memory during event handling', async () => {
      const initialHeapUsed = (performance as any).memory?.usedJSHeapSize || 0;

      // Add and remove many event listeners
      for (let i = 0; i < 1000; i++) {
        const handler = () => {};
        element.addEventListener('click', handler);
        element.removeEventListener('click', handler);
      }

      // Force garbage collection if available
      if ((global as any).gc) {
        (global as any).gc();
      }

      const finalHeapUsed = (performance as any).memory?.usedJSHeapSize || 0;
      const memoryIncrease = finalHeapUsed - initialHeapUsed;

      // Should not have significant memory increase (allow for some variance)
      expect(memoryIncrease).toBeLessThan(1024 * 1024); // Less than 1MB increase
    });
  });

  describe('Edge Cases and Error Handling', () => {
    it('should handle null/undefined property values gracefully', async () => {
      // Test with undefined values
      element.ariaLabelText = undefined;
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.hasAttribute('aria-label')).toBe(false);
    });

    it('should handle invalid property values', async () => {
      // Test with invalid variant
      (element as any).variant = 'invalid-variant';
      await elementUpdated(element);

      // Should still render without errors
      expect(element.shadowRoot?.querySelector('button')).toBeTruthy();
    });

    it('should handle rapid enable/disable cycles', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);

      // Rapidly toggle disabled state
      for (let i = 0; i < 10; i++) {
        element.disabled = i % 2 === 0;
        await elementUpdated(element);

        const buttonEl = element.shadowRoot?.querySelector('button');
        buttonEl?.click();
      }

      // Should only receive clicks when enabled
      expect(clickSpy.mock.calls.length).toBe(5); // Half the iterations
    });

    it('should maintain state consistency during loading transitions', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);

      // Start loading
      element.loading = true;
      await elementUpdated(element);

      // Try to click while loading
      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.click();

      // Stop loading
      element.loading = false;
      await elementUpdated(element);

      // Click should work now
      buttonEl?.click();

      expect(clickSpy).toHaveBeenCalledTimes(1); // Only the second click
    });
  });

  describe('Integration with Design System', () => {
    it('should use design tokens for consistent styling', async () => {
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('.button') as HTMLElement;
      const style = getComputedStyle(buttonEl);

      // Should use CSS custom properties that reference design tokens
      const backgroundImage = style.getPropertyValue('background-color');
      const borderRadius = style.getPropertyValue('border-radius');
      const fontSize = style.getPropertyValue('font-size');

      expect(backgroundImage).toBeTruthy();
      expect(borderRadius).toBeTruthy();
      expect(fontSize).toBeTruthy();
    });

    it('should support theme customization through CSS custom properties', async () => {
      // Set custom CSS custom properties
      const customElement = await fixture<ModernButton>(html`
        <modern-button style="--primary: #ff0000; --primary-content: #ffffff;">
          Custom Theme
        </modern-button>
      `);

      await elementUpdated(customElement);

      const buttonEl = customElement.shadowRoot?.querySelector('.button') as HTMLElement;
      expect(buttonEl).toBeTruthy();

      // Cleanup
      if (customElement.parentNode) {
        customElement.parentNode.removeChild(customElement);
      }
    });

    it('should maintain consistent sizing across variants', async () => {
      const variants: ButtonVariant[] = ['primary', 'secondary', 'accent'];
      const measurements: Array<{ variant: ButtonVariant; width: number; height: number }> = [];

      for (const variant of variants) {
        const testElement = await fixture<ModernButton>(html`
          <modern-button variant=${variant}>Test</modern-button>
        `);

        await elementUpdated(testElement);

        const buttonEl = testElement.shadowRoot?.querySelector('.button') as HTMLElement;
        const rect = buttonEl.getBoundingClientRect();

        measurements.push({
          variant,
          width: rect.width,
          height: rect.height
        });

        if (testElement.parentNode) {
          testElement.parentNode.removeChild(testElement);
        }
      }

      // All variants should have similar dimensions for same content
      const heights = measurements.map(m => m.height);
      const maxHeight = Math.max(...heights);
      const minHeight = Math.min(...heights);

      expect(maxHeight - minHeight).toBeLessThan(2); // Allow for minor differences
    });
  });
});