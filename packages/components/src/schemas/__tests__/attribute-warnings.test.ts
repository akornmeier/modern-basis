/**
 * Attribute warnings tests
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  validateHTMLAttributes,
  validateInlineStyles,
  logAttributeWarnings,
  createAttributeValidator,
  devOnlyAttributeCheck,
  type AttributeWarning
} from '../attribute-warnings.js';

describe('Attribute Warnings', () => {
  // Mock console methods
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

  describe('validateHTMLAttributes', () => {
    it('detects visual HTML attributes', () => {
      const element = {
        color: 'red',
        width: '100px',
        bgcolor: '#ffffff',
        align: 'center'
      };

      const warnings = validateHTMLAttributes(element);

      expect(warnings).toHaveLength(4);
      expect(warnings.map(w => w.attribute)).toEqual(['color', 'width', 'bgcolor', 'align']);
      expect(warnings[0].severity).toBe('warning');
      expect(warnings[0].message).toContain('override design system colors');
    });

    it('ignores allowed attributes', () => {
      const element = {
        color: 'red',
        width: '100px',
        'aria-label': 'Button'
      };

      const warnings = validateHTMLAttributes(element, {
        allowedAttributes: ['color', 'aria-label']
      });

      expect(warnings).toHaveLength(1);
      expect(warnings[0].attribute).toBe('width');
    });

    it('ignores empty or null values', () => {
      const element = {
        color: '',
        width: null,
        height: undefined,
        bgcolor: 'white'
      };

      const warnings = validateHTMLAttributes(element);

      expect(warnings).toHaveLength(1);
      expect(warnings[0].attribute).toBe('bgcolor');
    });

    it('handles case insensitive attributes', () => {
      const element = {
        COLOR: 'red',
        WIDTH: '100px'
      };

      const warnings = validateHTMLAttributes(element);

      expect(warnings).toHaveLength(2);
      expect(warnings.map(w => w.attribute)).toEqual(['COLOR', 'WIDTH']);
    });

    it('can be disabled', () => {
      const element = {
        color: 'red',
        width: '100px'
      };

      const warnings = validateHTMLAttributes(element, { enableWarnings: false });

      expect(warnings).toHaveLength(0);
    });
  });

  describe('validateInlineStyles', () => {
    it('detects visual CSS properties in inline styles', () => {
      const styleString = 'color: red; background-color: blue; margin: 10px; font-weight: bold';

      const warnings = validateInlineStyles(styleString);

      expect(warnings).toHaveLength(4);
      expect(warnings.every(w => w.attribute === 'style')).toBe(true);
      expect(warnings.map(w => w.value)).toEqual([
        'color: red',
        'background-color: blue',
        'margin: 10px',
        'font-weight: bold'
      ]);
    });

    it('handles empty or invalid style strings', () => {
      expect(validateInlineStyles('')).toHaveLength(0);
      expect(validateInlineStyles('   ')).toHaveLength(0);
      expect(validateInlineStyles('invalid-css')).toHaveLength(0);
    });

    it('ignores non-visual CSS properties', () => {
      const styleString = 'cursor: pointer; pointer-events: none; user-select: none';

      const warnings = validateInlineStyles(styleString);

      expect(warnings).toHaveLength(0);
    });
  });

  describe('logAttributeWarnings', () => {
    it('logs warnings to console', () => {
      const warnings: AttributeWarning[] = [
        {
          attribute: 'color',
          value: 'red',
          severity: 'warning',
          message: 'HTML color attribute can override design system colors',
          suggestion: 'Use component variant prop instead',
          designSystemAlternative: 'variant="primary|secondary|accent"'
        }
      ];

      logAttributeWarnings(warnings, 'TestComponent');

      expect(consoleSpy.warn).toHaveBeenCalled();
      const loggedMessage = consoleSpy.warn.mock.calls[0][0];
      expect(loggedMessage).toContain('⚠️ Design System Warning in <TestComponent>');
    });

    it('uses error logging for error level', () => {
      const warnings: AttributeWarning[] = [
        {
          attribute: 'color',
          value: 'red',
          severity: 'error',
          message: 'Critical styling conflict',
          suggestion: 'Fix immediately'
        }
      ];

      logAttributeWarnings(warnings, 'TestComponent', { logLevel: 'error' });

      expect(consoleSpy.error).toHaveBeenCalled();
      const loggedMessage = consoleSpy.error.mock.calls[0][0];
      expect(loggedMessage).toContain('🚨 Design System Warning in <TestComponent>');
    });

    it('respects silent log level', () => {
      const warnings: AttributeWarning[] = [
        {
          attribute: 'color',
          value: 'red',
          severity: 'warning',
          message: 'Test warning',
          suggestion: 'Test suggestion'
        }
      ];

      logAttributeWarnings(warnings, 'TestComponent', { logLevel: 'silent' });

      expect(consoleSpy.warn).not.toHaveBeenCalled();
      expect(consoleSpy.error).not.toHaveBeenCalled();
    });
  });

  describe('createAttributeValidator', () => {
    it('returns validated props with warnings logged', () => {
      const validator = createAttributeValidator({ enableWarnings: true });
      const props = {
        variant: 'primary',
        color: 'red',
        width: '100px'
      };

      const result = validator(props, 'TestComponent');

      expect(result).toBe(props);
      expect(consoleSpy.warn).toHaveBeenCalled();
    });

    it('throws error when throwOnConflicts is enabled', () => {
      const validator = createAttributeValidator({
        enableWarnings: true,
        throwOnConflicts: true
      });
      const props = {
        variant: 'primary',
        color: 'red'
      };

      expect(() => validator(props, 'TestComponent')).toThrow(
        'Design system conflicts detected in TestComponent: color'
      );
    });

    it('does not throw when no conflicts detected', () => {
      const validator = createAttributeValidator({
        enableWarnings: true,
        throwOnConflicts: true
      });
      const props = {
        variant: 'primary',
        'aria-label': 'Button'
      };

      expect(() => validator(props, 'TestComponent')).not.toThrow();
    });
  });

  describe('devOnlyAttributeCheck', () => {
    const originalEnv = process.env.NODE_ENV;

    afterEach(() => {
      process.env.NODE_ENV = originalEnv;
    });

    it('performs checks in development mode', () => {
      process.env.NODE_ENV = 'development';

      const props = { color: 'red' };
      devOnlyAttributeCheck(props, 'TestComponent');

      // Should log warning in development
      expect(consoleSpy.warn).toHaveBeenCalled();
    });

    it('skips checks in production mode', () => {
      process.env.NODE_ENV = 'production';

      const props = { color: 'red' };
      devOnlyAttributeCheck(props, 'TestComponent');

      // Should not log warning in production
      expect(consoleSpy.warn).not.toHaveBeenCalled();
    });
  });

  describe('Real-world scenarios', () => {
    it('validates button props with style conflicts', () => {
      const buttonProps = {
        variant: 'primary',
        size: 'lg',
        style: 'background-color: red; padding: 20px;',
        width: '200px',
        color: 'blue'
      };

      const warnings = validateHTMLAttributes(buttonProps);

      expect(warnings).toHaveLength(5); // style (2 properties) + width + color
      expect(warnings.some(w => w.attribute === 'style')).toBe(true);
      expect(warnings.some(w => w.attribute === 'width')).toBe(true);
      expect(warnings.some(w => w.attribute === 'color')).toBe(true);
    });

    it('provides helpful design system alternatives', () => {
      const element = { align: 'center' };
      const warnings = validateHTMLAttributes(element);

      expect(warnings[0].designSystemAlternative).toContain('flex justify-*');
      expect(warnings[0].suggestion).toContain('CSS flexbox');
    });

    it('handles complex inline styles', () => {
      const complexStyle = `
        color: red;
        background: linear-gradient(to right, blue, green);
        margin: 10px 20px;
        font-family: Arial, sans-serif;
        border-radius: 5px;
        cursor: pointer;
      `;

      const warnings = validateInlineStyles(complexStyle);

      // Should detect visual properties but ignore cursor
      expect(warnings.length).toBeGreaterThan(0);
      expect(warnings.every(w => w.attribute === 'style')).toBe(true);
      expect(warnings.some(w => w.value.includes('cursor'))).toBe(false);
    });
  });
});