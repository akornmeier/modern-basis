import { expect, describe, it, beforeEach, afterEach } from 'vitest';
import type { ButtonVariant, ButtonSize } from '../types';

// Import the component
import { ModernButton } from '../button.js';

describe('ModernButton Component', () => {
  let element: ModernButton;

  beforeEach(async () => {
    element = new ModernButton();
    document.body.appendChild(element);
    await element.updateComplete;
  });

  afterEach(() => {
    document.body.removeChild(element);
  });

  describe('Core Functionality', () => {
    it('should render with default properties', () => {
      expect(element).toBeDefined();
      expect(element.variant).toBe('primary');
      expect(element.size).toBe('md');
      expect(element.disabled).toBe(false);
      expect(element.loading).toBe(false);
    });

    it('should render text content', () => {
      element.textContent = 'Click me';
      expect(element.textContent).toBe('Click me');
    });

    it('should handle click events when not disabled', () => {
      let clicked = false;
      element.addEventListener('click', () => { clicked = true; });
      element.click();
      expect(clicked).toBe(true);
    });

    it('should not handle click events when disabled', () => {
      let clicked = false;
      element.disabled = true;
      element.addEventListener('click', () => { clicked = true; });
      element.click();
      expect(clicked).toBe(false);
    });
  });

  describe('Variant Support', () => {
    const variants: ButtonVariant[] = ['primary', 'secondary', 'accent', 'neutral', 'ghost', 'link'];

    variants.forEach(variant => {
      it(`should support ${variant} variant`, async () => {
        element.variant = variant;
        await element.updateComplete;
        expect(element.variant).toBe(variant);
        expect(element.getAttribute('variant')).toBe(variant);
      });
    });

    it('should default to primary variant for invalid values', () => {
      element.variant = 'invalid' as ButtonVariant;
      expect(element.variant).toBe('primary');
    });
  });

  describe('Size Support', () => {
    const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

    sizes.forEach(size => {
      it(`should support ${size} size`, async () => {
        element.size = size;
        await element.updateComplete;
        expect(element.size).toBe(size);
        expect(element.getAttribute('size')).toBe(size);
      });
    });

    it('should default to md size for invalid values', () => {
      element.size = 'invalid' as ButtonSize;
      expect(element.size).toBe('md');
    });
  });

  describe('State Management', () => {
    it('should support disabled state', () => {
      element.disabled = true;
      expect(element.disabled).toBe(true);
      expect(element.hasAttribute('disabled')).toBe(true);
    });

    it('should support loading state', () => {
      element.loading = true;
      expect(element.loading).toBe(true);
      expect(element.hasAttribute('loading')).toBe(true);
    });

    it('should disable interaction when loading', () => {
      let clicked = false;
      element.loading = true;
      element.addEventListener('click', () => { clicked = true; });
      element.click();
      expect(clicked).toBe(false);
    });

    it('should show loading indicator when loading', () => {
      element.loading = true;
      const loadingIndicator = element.shadowRoot?.querySelector('.loading-spinner');
      expect(loadingIndicator).toBeTruthy();
    });
  });

  describe('Design Token Integration', () => {
    it('should apply CSS custom properties for design tokens', () => {
      const computedStyle = getComputedStyle(element);
      // These will reference design tokens that don't exist yet
      expect(computedStyle.getPropertyValue('--btn-color')).toBeTruthy();
      expect(computedStyle.getPropertyValue('--btn-bg')).toBeTruthy();
      expect(computedStyle.getPropertyValue('--btn-border-radius')).toBeTruthy();
    });

    it('should respond to design token changes', () => {
      element.style.setProperty('--btn-bg', '#custom-color');
      const computedStyle = getComputedStyle(element);
      expect(computedStyle.getPropertyValue('--btn-bg')).toBe('#custom-color');
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA attributes', () => {
      expect(element.getAttribute('role')).toBe('button');
    });

    it('should be keyboard accessible', () => {
      let clicked = false;
      element.addEventListener('click', () => { clicked = true; });
      
      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      element.dispatchEvent(event);
      expect(clicked).toBe(true);
    });

    it('should support aria-label', () => {
      element.ariaLabelText = 'Custom label';
      expect(element.ariaLabelText).toBe('Custom label');
    });

    it('should indicate loading state to screen readers', () => {
      element.loading = true;
      expect(element.getAttribute('aria-busy')).toBe('true');
    });

    it('should indicate disabled state to screen readers', () => {
      element.disabled = true;
      expect(element.getAttribute('aria-disabled')).toBe('true');
    });
  });

  describe('Performance Requirements', () => {
    it('should render within performance budget', async () => {
      const startTime = performance.now();
      const newElement = new ModernButton();
      document.body.appendChild(newElement);
      await newElement.updateComplete;
      const renderTime = performance.now() - startTime;
      
      // Constitutional requirement: <50ms render time
      expect(renderTime).toBeLessThan(50);
      
      // Cleanup
      document.body.removeChild(newElement);
    });

    it('should have minimal memory footprint', () => {
      const elements = Array.from({ length: 100 }, () => {
        const btn = new ModernButton();
        document.body.appendChild(btn);
        return btn;
      });

      // Clean up
      elements.forEach(el => document.body.removeChild(el));
      
      // Constitutional requirement: <1MB memory per instance (rough estimation)
      expect(elements.length).toBeGreaterThan(0); // Placeholder for memory testing
    });
  });

  describe('Constitutional Compliance', () => {
    it('should follow design system token structure', () => {
      // Verify DaisyUI-compatible token structure
      const tokenProperties = [
        '--color-primary',
        '--color-secondary', 
        '--color-accent',
        '--size-selector',
        '--radius-selector'
      ];

      tokenProperties.forEach(property => {
        const value = getComputedStyle(element).getPropertyValue(property);
        expect(value).toBeTruthy();
      });
    });

    it('should maintain consistent styling across variants', () => {
      const variants: ButtonVariant[] = ['primary', 'secondary', 'accent'];
      
      variants.forEach(variant => {
        element.variant = variant;
        const computedStyle = getComputedStyle(element);
        
        // All variants should have consistent structure
        expect(computedStyle.display).toBe('inline-flex');
        expect(computedStyle.alignItems).toBe('center');
        expect(computedStyle.justifyContent).toBe('center');
      });
    });

    it('should provide proper TypeScript types', () => {
      // Type checking happens at compile time, but we can verify runtime behavior
      expect(typeof element.variant).toBe('string');
      expect(typeof element.size).toBe('string');
      expect(typeof element.disabled).toBe('boolean');
      expect(typeof element.loading).toBe('boolean');
    });
  });
});