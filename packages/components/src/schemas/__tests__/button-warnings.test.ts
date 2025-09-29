/**
 * Button schema with attribute warnings tests
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  validateButtonPropsWithWarningsSync
} from '../button-schema-sync.js';

describe('Button Schema with Attribute Warnings', () => {
  const consoleSpy = {
    warn: vi.spyOn(console, 'warn'),
    error: vi.spyOn(console, 'error')
  };

  beforeEach(() => {
    consoleSpy.warn.mockClear();
    consoleSpy.error.mockClear();
    console.warn = consoleSpy.warn;
    console.error = consoleSpy.error;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('validateButtonPropsWithWarningsSync', () => {
    it('validates valid button props without warnings', () => {
      const validProps = {
        variant: 'primary',
        buttonStyle: 'outline',
        'aria-label': 'Submit form'
      };

      const result = validateButtonPropsWithWarningsSync(validProps);

      expect(result.success).toBe(true);
      expect(consoleSpy.warn).not.toHaveBeenCalled();
    });

    it('shows warnings for visual HTML attributes', () => {
      const propsWithConflicts = {
        variant: 'primary',
        color: 'red',           // ⚠️ Visual conflict
        width: '200px',         // ⚠️ Visual conflict
        bgcolor: '#ffffff'      // ⚠️ Visual conflict
      };

      const result = validateButtonPropsWithWarningsSync(propsWithConflicts, {
        enableWarnings: true,
        logLevel: 'warn'
      });

      expect(result.success).toBe(true); // Still passes schema validation
      expect(consoleSpy.warn).toHaveBeenCalledTimes(3); // 3 warnings logged
    });

    it('shows warnings for inline styles', () => {
      const propsWithInlineStyles = {
        variant: 'secondary',
        style: 'background-color: blue; padding: 10px; color: white;'
      };

      const result = validateButtonPropsWithWarningsSync(propsWithInlineStyles);

      expect(result.success).toBe(true);
      expect(consoleSpy.warn).toHaveBeenCalled();
      expect(consoleSpy.warn).toHaveBeenCalledWith(
        expect.stringContaining('Inline style')
      );
    });

    it('can throw on conflicts when configured', () => {
      const propsWithConflicts = {
        variant: 'primary',
        color: 'red'
      };

      const result = validateButtonPropsWithWarningsSync(propsWithConflicts, {
        enableWarnings: true,
        throwOnConflicts: true
      });

      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
      expect(result.error.issues[0].message).toContain('HTML color attribute can override design system colors');
    });

    it('respects silent logging', () => {
      const propsWithConflicts = {
        variant: 'primary',
        color: 'red',
        width: '200px'
      };

      const result = validateButtonPropsWithWarningsSync(propsWithConflicts, {
        enableWarnings: true,
        logLevel: 'silent'
      });

      expect(result.success).toBe(true);
      expect(consoleSpy.warn).not.toHaveBeenCalled();
    });

    it('can be completely disabled', () => {
      const propsWithConflicts = {
        variant: 'primary',
        color: 'red',
        width: '200px'
      };

      const result = validateButtonPropsWithWarningsSync(propsWithConflicts, {
        enableWarnings: false
      });

      expect(result.success).toBe(true);
      expect(consoleSpy.warn).not.toHaveBeenCalled();
    });

    it('still validates Zod schema errors', () => {
      const invalidProps = {
        variant: 'invalid-variant',  // Invalid enum value
        color: 'red'                // Plus visual conflict
      };

      const result = validateButtonPropsWithWarningsSync(invalidProps);

      expect(result.success).toBe(false);
      // Should fail on schema validation before reaching warnings
    });

    it('provides helpful design system alternatives', () => {
      const propsWithDeprecatedAttrs = {
        variant: 'primary',
        align: 'center',
        valign: 'middle'
      };

      validateButtonPropsWithWarningsSync(propsWithDeprecatedAttrs);

      expect(consoleSpy.warn).toHaveBeenCalled();
    });

    it('handles complex real-world scenarios', () => {
      const complexProps = {
        variant: 'warning',
        buttonStyle: 'outline',

        // Valid attributes (should not warn)
        'aria-label': 'Delete item',
        'data-testid': 'delete-button',
        onClick: () => {},

        // Visual conflicts (should warn)
        style: 'background: linear-gradient(to right, red, blue); border: 2px solid green;',
        width: '300px',
        height: '60px',
        color: 'white',

        // Deprecated attributes (should warn)
        align: 'center',
        border: '1'
      };

      const result = validateButtonPropsWithWarningsSync(complexProps);

      expect(result.success).toBe(true);
      expect(consoleSpy.warn).toHaveBeenCalled();

      // Should have warnings for style properties, width, height, color, align, border
      const allWarningCalls = consoleSpy.warn.mock.calls.join(' ');
      expect(allWarningCalls).toContain('background');
      expect(allWarningCalls).toContain('width');
      expect(allWarningCalls).toContain('color');
      expect(allWarningCalls).toContain('align');
    });
  });
});