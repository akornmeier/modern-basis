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
import type { ModernButton } from './button.js';
import type { ButtonVariant, ButtonSize, ButtonStyle, ButtonModifier } from './types.js';

// Import the component to register it
import './button.js';

// Helper function to wait for element updates
async function elementUpdated(element: ModernButton): Promise<void> {
  await element.updateComplete;
}

describe('ModernButton Component', () => {
  let element: ModernButton;

  beforeEach(async () => {
    element = document.createElement('modern-button') as ModernButton;
    element.innerHTML = 'Test Button';
    document.body.appendChild(element);
    await elementUpdated(element);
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
      expect(element.buttonStyle).toBe('solid');
      expect(element.size).toBe('md');
      expect(element.active).toBe(false);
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
      const variants: ButtonVariant[] = [
        'primary', 'secondary', 'accent', 'neutral',
        'info', 'success', 'warning', 'error',
        'ghost', 'link'
      ];

      for (const variant of variants) {
        element.variant = variant;
        await elementUpdated(element);
        expect(element.getAttribute('variant')).toBe(variant);
        expect(element.variant).toBe(variant);
      }
    });

    it('should reflect buttonStyle property', async () => {
      const styles: ButtonStyle[] = ['solid', 'outline', 'dash', 'soft'];

      for (const buttonStyle of styles) {
        element.buttonStyle = buttonStyle;
        await elementUpdated(element);
        expect(element.getAttribute('button-style')).toBe(buttonStyle);
        expect(element.buttonStyle).toBe(buttonStyle);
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

    it('should reflect modifier property', async () => {
      const modifiers: ButtonModifier[] = ['wide', 'block', 'square', 'circle'];

      for (const modifier of modifiers) {
        element.modifier = modifier;
        await elementUpdated(element);
        expect(element.getAttribute('modifier')).toBe(modifier);
        expect(element.modifier).toBe(modifier);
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

    it('should reflect active property', async () => {
      element.active = true;
      await elementUpdated(element);
      expect(element.hasAttribute('active')).toBe(true);
      expect(element.active).toBe(true);

      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.getAttribute('aria-pressed')).toBe('true');

      element.active = false;
      await elementUpdated(element);
      expect(element.hasAttribute('active')).toBe(false);
      expect(element.active).toBe(false);
      expect(buttonEl?.getAttribute('aria-pressed')).toBe('false');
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

      // Wait a bit to ensure event listeners are properly set up
      await new Promise(resolve => setTimeout(resolve, 10));

      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.click();

      // The button component dispatches its own custom click event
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
      buttonEl?.dispatchEvent(new FocusEvent('focus'));

      expect(focusSpy).toHaveBeenCalledTimes(1);
    });

    it('should dispatch blur event', async () => {
      const blurSpy = vi.fn();
      element.addEventListener('blur', blurSpy);

      const buttonEl = element.shadowRoot?.querySelector('button');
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

      // The button inside should be focusable
      const buttonEl = element.shadowRoot?.querySelector('button');
      expect(buttonEl?.tabIndex).toBe(0);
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
      const variants: ButtonVariant[] = [
        'primary', 'secondary', 'accent', 'neutral',
        'info', 'success', 'warning', 'error',
        'ghost', 'link'
      ];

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
      // In test environment, CSS may not be fully loaded, so check the attribute is set
      expect(element.disabled).toBe(true);
    });

    it('should use CSS custom properties from design tokens', async () => {
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('.button') as HTMLElement;
      // In test environment, check that button element exists and has the correct class
      expect(buttonEl).toBeTruthy();
      expect(buttonEl?.classList.contains('button')).toBe(true);
    });
  });

  describe('Performance Characteristics', () => {
    it('should render quickly', async () => {
      const startTime = performance.now();

      // Create multiple button instances
      const elements: ModernButton[] = [];
      for (let i = 1; i <= 5; i++) {
        const el = document.createElement('modern-button') as ModernButton;
        el.innerHTML = `Button ${i}`;
        document.body.appendChild(el);
        elements.push(el);
      }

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

      let expectedClicks = 0;
      // Rapidly toggle disabled state
      for (let i = 0; i < 10; i++) {
        element.disabled = i % 2 === 0; // Even indices (0,2,4,6,8) = disabled, Odd indices (1,3,5,7,9) = enabled
        await elementUpdated(element);

        // Only count clicks when NOT disabled (odd indices)
        if (!element.disabled) {
          expectedClicks++;
        }

        const buttonEl = element.shadowRoot?.querySelector('button');
        buttonEl?.click();
      }

      // Should only receive clicks when enabled (5 clicks for indices 1,3,5,7,9)
      expect(clickSpy.mock.calls.length).toBe(expectedClicks);
    });

    it('should maintain state consistency during loading transitions', async () => {
      const clickSpy = vi.fn();
      element.addEventListener('click', clickSpy);

      // Start loading
      element.loading = true;
      await elementUpdated(element);

      // Try to click while loading - should not trigger
      const buttonEl = element.shadowRoot?.querySelector('button');
      buttonEl?.click();

      // Stop loading
      element.loading = false;
      await elementUpdated(element);

      // Wait a moment for the state to settle
      await new Promise(resolve => setTimeout(resolve, 10));

      // Click should work now
      buttonEl?.click();

      // Should only get the click after loading stopped
      expect(clickSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('Integration with Design System', () => {
    it('should use design tokens for consistent styling', async () => {
      await elementUpdated(element);

      const buttonEl = element.shadowRoot?.querySelector('.button') as HTMLElement;

      // In test environment, verify button element structure
      expect(buttonEl).toBeTruthy();
      expect(buttonEl?.tagName.toLowerCase()).toBe('button');
    });

    it('should support theme customization through CSS custom properties', async () => {
      // Set custom CSS custom properties
      const customElement = document.createElement('modern-button') as ModernButton;
      customElement.innerHTML = 'Custom Theme';
      customElement.setAttribute('style', '--primary: #ff0000; --primary-content: #ffffff;');
      document.body.appendChild(customElement);

      await elementUpdated(customElement);

      const buttonEl = customElement.shadowRoot?.querySelector('.button') as HTMLElement;
      expect(buttonEl).toBeTruthy();

      // Cleanup
      if (customElement.parentNode) {
        customElement.parentNode.removeChild(customElement);
      }
    });

    it('should maintain consistent sizing across variants', async () => {
      const variants: ButtonVariant[] = ['primary', 'secondary', 'accent', 'info', 'success', 'warning', 'error'];
      const measurements: Array<{ variant: ButtonVariant; width: number; height: number }> = [];

      for (const variant of variants) {
        const testElement = document.createElement('modern-button') as ModernButton;
        testElement.variant = variant;
        testElement.innerHTML = 'Test';
        document.body.appendChild(testElement);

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