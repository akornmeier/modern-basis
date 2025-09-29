/**
 * Validation utilities tests
 */
import { describe, it, expect } from 'vitest';
import {
  validateProps,
  validateDaisyUIClass,
  validateDesignToken,
  validateAccessibility
} from '../validation.js';
import { z } from 'zod';

describe('Validation Utilities', () => {
  describe('validateProps', () => {
    const testSchema = z.object({
      name: z.string(),
      age: z.number().min(0),
      email: z.string().email().optional()
    });

    it('validates correct props', () => {
      const result = validateProps(testSchema, {
        name: 'John',
        age: 25,
        email: 'john@example.com'
      });

      expect(result.valid).toBe(true);
      expect(result.data).toEqual({
        name: 'John',
        age: 25,
        email: 'john@example.com'
      });
    });

    it('returns errors for invalid props', () => {
      const result = validateProps(testSchema, {
        name: '',
        age: -5,
        email: 'invalid-email'
      });

      expect(result.valid).toBe(false);
      expect(result.errors).toHaveLength(2); // name and age errors (email is optional)
    });

    it('handles unrecognized keys in non-strict mode', () => {
      // Use passthrough() to allow extra keys
      const passthroughSchema = testSchema.passthrough();

      const result = validateProps(
        passthroughSchema,
        {
          name: 'John',
          age: 25,
          extra: 'ignored'
        },
        { strict: false, includeWarnings: true }
      );

      expect(result.valid).toBe(true);
      // With passthrough, extra keys are allowed and no warnings are generated
      expect(result.warnings).toBeUndefined();
    });
  });

  describe('validateDaisyUIClass', () => {
    it('validates basic DaisyUI classes', () => {
      expect(validateDaisyUIClass('btn')).toBe(true);
      expect(validateDaisyUIClass('btn-primary')).toBe(true);
      expect(validateDaisyUIClass('btn-outline')).toBe(true);
      expect(validateDaisyUIClass('input')).toBe(true);
      expect(validateDaisyUIClass('card-body')).toBe(true);
    });

    it('validates size modifiers', () => {
      expect(validateDaisyUIClass('xs')).toBe(true);
      expect(validateDaisyUIClass('sm')).toBe(true);
      expect(validateDaisyUIClass('md')).toBe(true);
      expect(validateDaisyUIClass('lg')).toBe(true);
      expect(validateDaisyUIClass('xl')).toBe(true);
    });

    it('validates utility classes', () => {
      expect(validateDaisyUIClass('w-4')).toBe(true);
      expect(validateDaisyUIClass('h-8')).toBe(true);
      expect(validateDaisyUIClass('p-2')).toBe(true);
      expect(validateDaisyUIClass('text-lg')).toBe(true);
      expect(validateDaisyUIClass('bg-primary')).toBe(true);
    });

    it('rejects invalid classes', () => {
      expect(validateDaisyUIClass('invalid-class')).toBe(false);
      expect(validateDaisyUIClass('btn-invalid')).toBe(false);
      expect(validateDaisyUIClass('not-a-class')).toBe(false);
    });
  });

  describe('validateDesignToken', () => {
    it('validates color tokens', () => {
      const result = validateDesignToken('color-primary', 'oklch(55% 0.3 240)');
      expect(result.valid).toBe(true);

      const hexResult = validateDesignToken('color-secondary', '#3b82f6');
      expect(hexResult.valid).toBe(true);
    });

    it('validates size tokens', () => {
      const result = validateDesignToken('size-field', '0.25rem');
      expect(result.valid).toBe(true);

      const radiusResult = validateDesignToken('radius-box', '0.5rem');
      expect(radiusResult.valid).toBe(true);
    });

    it('rejects invalid token names', () => {
      const result = validateDesignToken('invalid-token', 'oklch(55% 0.3 240)');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Invalid token name: invalid-token');
    });

    it('rejects invalid token values', () => {
      const result = validateDesignToken('color-primary', 'invalid-color');
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Invalid token value format: invalid-color');
    });
  });

  describe('validateAccessibility', () => {
    it('warns about missing aria-label for disabled elements', () => {
      const result = validateAccessibility({
        disabled: true
      });

      expect(result.valid).toBe(true);
      expect(result.warnings).toContain('Consider adding aria-label for disabled elements');
    });

    it('warns about warning variants needing aria-label', () => {
      const result = validateAccessibility({
        variant: 'warning'
      });

      expect(result.valid).toBe(true);
      expect(result.warnings).toContain('Warning variants should include descriptive aria-label');
    });

    it('warns about loading states needing aria-label', () => {
      const result = validateAccessibility({
        loading: true
      });

      expect(result.valid).toBe(true);
      expect(result.warnings).toContain('Loading states should include aria-label describing the action');
    });

    it('passes when aria-label is provided', () => {
      const result = validateAccessibility({
        disabled: true,
        variant: 'warning',
        loading: true,
        'aria-label': 'Loading, please wait'
      });

      expect(result.valid).toBe(true);
      expect(result.warnings).toBeUndefined();
    });
  });
});