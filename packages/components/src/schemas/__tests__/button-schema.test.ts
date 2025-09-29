/**
 * Button schema tests - DaisyUI approach
 */
import { describe, it, expect } from 'vitest';
import {
  validateButtonProps,
  generateButtonClasses,
  type ButtonSchemaProps
} from '../button-schema.js';

describe('Button Schema - DaisyUI Approach', () => {
  describe('buttonPropsSchema validation', () => {
    it('validates valid button props', () => {
      const validProps: Partial<ButtonSchemaProps> = {
        variant: 'primary',
        buttonStyle: 'outline',
        size: 'lg',
        modifier: 'wide',
        disabled: false
      };

      const result = validateButtonProps(validProps);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.variant).toBe('primary');
        expect(result.data.size).toBe('lg');
      }
    });

    it('applies default values', () => {
      const result = validateButtonProps({});
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.variant).toBe('neutral');
        expect(result.data.buttonStyle).toBe('solid');
        expect(result.data.size).toBe('md');
        expect(result.data.type).toBe('button');
        expect(result.data.disabled).toBe(false);
      }
    });

    it('rejects invalid variant', () => {
      const result = validateButtonProps({ variant: 'invalid' });
      expect(result.success).toBe(false);
    });

    it('rejects invalid size', () => {
      const result = validateButtonProps({ size: 'xxl' });
      expect(result.success).toBe(false);
    });

    it('validates accessibility props', () => {
      const result = validateButtonProps({
        'aria-label': 'Close dialog',
        disabled: true
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data['aria-label']).toBe('Close dialog');
      }
    });
  });

  describe('generateButtonClasses', () => {
    it('generates basic button classes', () => {
      const classes = generateButtonClasses({
        variant: 'primary',
        buttonStyle: 'solid',
        size: 'md'
      });

      expect(classes).toContain('btn');
      expect(classes).toContain('btn-primary');
      expect(classes).not.toContain('btn-md'); // md is default, shouldn't be added
    });

    it('generates button classes with all modifiers', () => {
      const classes = generateButtonClasses({
        variant: 'secondary',
        buttonStyle: 'outline',
        size: 'lg',
        modifier: 'wide',
        active: true,
        loading: true
      });

      expect(classes).toEqual([
        'btn',
        'btn-secondary',
        'btn-outline',
        'btn-lg',
        'btn-wide',
        'btn-active',
        'loading'
      ]);
    });

    it('handles neutral variant correctly', () => {
      const classes = generateButtonClasses({
        variant: 'neutral'
      });

      expect(classes).toEqual(['btn']);
      expect(classes).not.toContain('btn-neutral');
    });

    it('handles solid style correctly', () => {
      const classes = generateButtonClasses({
        buttonStyle: 'solid'
      });

      expect(classes).toEqual(['btn']);
      expect(classes).not.toContain('btn-solid');
    });

    it('generates ghost and link styles', () => {
      const ghostClasses = generateButtonClasses({
        buttonStyle: 'ghost'
      });
      expect(ghostClasses).toContain('btn-ghost');

      const linkClasses = generateButtonClasses({
        buttonStyle: 'link'
      });
      expect(linkClasses).toContain('btn-link');
    });
  });

  describe('Real-world usage patterns', () => {
    it('validates DaisyUI primary button', () => {
      const result = validateButtonProps({
        variant: 'primary',
        size: 'md',
        children: 'Submit'
      });

      expect(result.success).toBe(true);
      if (result.success) {
        const classes = generateButtonClasses(result.data);
        expect(classes).toEqual(['btn', 'btn-primary']);
      }
    });

    it('validates DaisyUI outline warning button', () => {
      const result = validateButtonProps({
        variant: 'warning',
        buttonStyle: 'outline',
        size: 'sm',
        'aria-label': 'Delete item'
      });

      expect(result.success).toBe(true);
      if (result.success) {
        const classes = generateButtonClasses(result.data);
        expect(classes).toEqual(['btn', 'btn-warning', 'btn-outline', 'btn-sm']);
      }
    });

    it('validates loading state', () => {
      const result = validateButtonProps({
        variant: 'primary',
        loading: true,
        disabled: true
      });

      expect(result.success).toBe(true);
      if (result.success) {
        const classes = generateButtonClasses(result.data);
        expect(classes).toContain('loading');
        expect(classes).toContain('btn-disabled');
      }
    });
  });
});