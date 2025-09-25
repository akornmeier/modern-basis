/**
 * Unit Tests for CSS Properties Generation
 *
 * Tests for CSS custom properties generation and utility functions:
 * - CSS custom property generation
 * - Theme-based CSS generation
 * - Component-specific CSS generation
 * - CSS utility functions
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  tokensToCSS,
  generateCSSCustomProperties,
  generateThemeCSS,
  generateButtonCSS,
  generateComponentCSS,
  getCSSCustomProperty,
  getCSSCustomPropertyWithFallback,
  lightThemeCSS,
  darkThemeCSS,
  completeThemeCSS,
  buttonComponentCSS,
  allTokensCSS,
  writeCSSToFile,
  generateDistributionCSS
} from '../src/css-properties';

// Mock fs module for testing file operations
const mockFS = {
  writeFileSync: vi.fn(),
  existsSync: vi.fn(),
  mkdirSync: vi.fn()
};

// Mock path module
const mockPath = {
  dirname: vi.fn((filename: string) => '/mock/dir')
};

// Mock require for Node.js modules
const originalRequire = global.require;
beforeEach(() => {
  global.require = vi.fn((module) => {
    if (module === 'fs') return mockFS;
    if (module === 'path') return mockPath;
    return originalRequire?.(module);
  }) as any;
});

afterEach(() => {
  global.require = originalRequire;
  vi.clearAllMocks();
});

describe('CSS Properties Generation', () => {
  describe('Basic CSS Generation', () => {
    it('should convert tokens to CSS custom properties', () => {
      const tokens = {
        'primary': '#3b82f6',
        'secondary': '#8b5cf6',
        'font-size-md': '1rem'
      };

      const css = tokensToCSS(tokens);

      expect(css).toContain('--primary: #3b82f6;');
      expect(css).toContain('--secondary: #8b5cf6;');
      expect(css).toContain('--font-size-md: 1rem;');
      expect(css).toMatch(/^\s*--/m); // Should be properly indented
    });

    it('should support custom prefix in CSS generation', () => {
      const tokens = { 'color': '#3b82f6' };
      const css = tokensToCSS(tokens, 'mb-');

      expect(css).toContain('--mb-color: #3b82f6;');
    });

    it('should handle empty token objects', () => {
      const css = tokensToCSS({});
      expect(css).toBe('');
    });

    it('should handle special characters in token values', () => {
      const tokens = {
        'font-family': 'Inter, "Helvetica Neue", sans-serif',
        'box-shadow': '0 4px 6px rgba(0, 0, 0, 0.1)'
      };

      const css = tokensToCSS(tokens);

      expect(css).toContain('Inter, "Helvetica Neue", sans-serif');
      expect(css).toContain('rgba(0, 0, 0, 0.1)');
    });
  });

  describe('Theme CSS Generation', () => {
    it('should generate light theme CSS custom properties', () => {
      const css = generateCSSCustomProperties('light');

      expect(css).toContain(':root {');
      expect(css).toContain('}');
      expect(css).toContain('--primary:');
      expect(css).toContain('--font-size-md:');
      expect(css).toContain('--spacing-md:');
    });

    it('should generate dark theme CSS custom properties', () => {
      const css = generateCSSCustomProperties('dark');

      expect(css).toContain(':root {');
      expect(css).toContain('}');
      expect(css).toContain('--primary:');
      // Should use dark theme colors
      expect(css).toBeDefined();
    });

    it('should generate complete theme CSS with light and dark themes', () => {
      const css = generateThemeCSS();

      expect(css).toContain('/* Light theme (default) */');
      expect(css).toContain('/* Dark theme */');
      expect(css).toContain(':root[data-theme="dark"]');
      expect(css).toContain('@media (prefers-color-scheme: dark)');
      expect(css).toContain(':root:not([data-theme="light"])');
    });

    it('should generate consistent CSS structure', () => {
      const lightCSS = generateCSSCustomProperties('light');
      const darkCSS = generateCSSCustomProperties('dark');

      // Both should have :root selector
      expect(lightCSS).toMatch(/:root\s*\{/);
      expect(darkCSS).toMatch(/:root\s*\{/);

      // Both should be properly formatted
      expect(lightCSS).toMatch(/\}\s*$/);
      expect(darkCSS).toMatch(/\}\s*$/);
    });
  });

  describe('Component CSS Generation', () => {
    it('should generate button component CSS', () => {
      const css = generateButtonCSS();

      expect(css).toContain('/* Button token mappings */');
      expect(css).toContain('--btn-color:');
      expect(css).toContain('--btn-bg:');
      expect(css).toContain('--btn-border:');
      expect(css).toContain('--btn-border-radius:');
      expect(css).toContain('--btn-padding-x:');
      expect(css).toContain('--btn-padding-y:');

      // Should include size variants
      expect(css).toContain('--btn-xs-height:');
      expect(css).toContain('--btn-sm-height:');
      expect(css).toContain('--btn-md-height:');
      expect(css).toContain('--btn-lg-height:');
      expect(css).toContain('--btn-xl-height:');

      // Should include hover and active states
      expect(css).toContain('--btn-hover-color:');
      expect(css).toContain('--btn-active-color:');
    });

    it('should generate component-specific CSS by name', () => {
      const buttonCSS = generateComponentCSS('button');
      const unknownCSS = generateComponentCSS('unknown-component');

      expect(buttonCSS).toContain('--btn-');
      expect(unknownCSS).toBe('');
    });

    it('should use CSS custom property references in component CSS', () => {
      const css = generateButtonCSS();

      // Should reference other tokens
      expect(css).toContain('var(--primary)');
      expect(css).toContain('var(--primary-content)');
      expect(css).toContain('var(--primary-focus)');
      expect(css).toContain('var(--font-size-md)');
      expect(css).toContain('var(--font-weight-medium)');
    });
  });

  describe('CSS Utility Functions', () => {
    it('should generate CSS custom property reference', () => {
      const cssRef = getCSSCustomProperty('primary');
      expect(cssRef).toBe('var(--primary)');
    });

    it('should generate CSS custom property reference with fallback', () => {
      const cssRef = getCSSCustomPropertyWithFallback('primary', '#3b82f6');
      expect(cssRef).toBe('var(--primary, #3b82f6)');
    });

    it('should handle complex fallback values', () => {
      const cssRef = getCSSCustomPropertyWithFallback(
        'font-family-base',
        'Inter, "Helvetica Neue", sans-serif'
      );
      expect(cssRef).toBe('var(--font-family-base, Inter, "Helvetica Neue", sans-serif)');
    });
  });

  describe('Pre-generated CSS Constants', () => {
    it('should have light theme CSS constant', () => {
      expect(lightThemeCSS).toBeDefined();
      expect(typeof lightThemeCSS).toBe('string');
      expect(lightThemeCSS).toContain(':root {');
      expect(lightThemeCSS).toContain('--primary:');
    });

    it('should have dark theme CSS constant', () => {
      expect(darkThemeCSS).toBeDefined();
      expect(typeof darkThemeCSS).toBe('string');
      expect(darkThemeCSS).toContain(':root {');
    });

    it('should have complete theme CSS constant', () => {
      expect(completeThemeCSS).toBeDefined();
      expect(typeof completeThemeCSS).toBe('string');
      expect(completeThemeCSS).toContain('/* Light theme (default) */');
      expect(completeThemeCSS).toContain('/* Dark theme */');
    });

    it('should have button component CSS constant', () => {
      expect(buttonComponentCSS).toBeDefined();
      expect(typeof buttonComponentCSS).toBe('string');
      expect(buttonComponentCSS).toContain('--btn-');
    });

    it('should have combined CSS with all tokens', () => {
      expect(allTokensCSS).toBeDefined();
      expect(typeof allTokensCSS).toBe('string');
      expect(allTokensCSS).toContain(completeThemeCSS);
      expect(allTokensCSS).toContain(buttonComponentCSS);
    });
  });

  describe('File Operations', () => {
    it('should write CSS to file in Node.js environment', () => {
      const css = ':root { --test: value; }';
      const filename = '/path/to/tokens.css';

      // Mock Node.js environment
      Object.defineProperty(global, 'window', {
        value: undefined,
        configurable: true
      });

      mockFS.existsSync.mockReturnValue(false);

      writeCSSToFile(css, filename);

      expect(mockPath.dirname).toHaveBeenCalledWith(filename);
      expect(mockFS.mkdirSync).toHaveBeenCalledWith('/mock/dir', { recursive: true });
      expect(mockFS.writeFileSync).toHaveBeenCalledWith(filename, css, 'utf8');
    });

    it('should handle existing directory when writing CSS', () => {
      const css = ':root { --test: value; }';
      const filename = '/path/to/tokens.css';

      mockFS.existsSync.mockReturnValue(true);

      writeCSSToFile(css, filename);

      expect(mockFS.mkdirSync).not.toHaveBeenCalled();
      expect(mockFS.writeFileSync).toHaveBeenCalledWith(filename, css, 'utf8');
    });

    it('should handle errors when writing CSS files', () => {
      const css = ':root { --test: value; }';
      const filename = '/path/to/tokens.css';

      mockFS.writeFileSync.mockImplementation(() => {
        throw new Error('Write failed');
      });

      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      writeCSSToFile(css, filename);

      expect(consoleSpy).toHaveBeenCalledWith('Error writing CSS file:', expect.any(Error));

      consoleSpy.mockRestore();
    });

    it('should not write files in browser environment', () => {
      const css = ':root { --test: value; }';
      const filename = '/path/to/tokens.css';

      // Mock browser environment
      Object.defineProperty(global, 'window', {
        value: {},
        configurable: true
      });

      writeCSSToFile(css, filename);

      expect(mockFS.writeFileSync).not.toHaveBeenCalled();
    });
  });

  describe('Distribution CSS Generation', () => {
    it('should generate all distribution CSS files', () => {
      const distribution = generateDistributionCSS();

      expect(distribution).toHaveProperty('tokens.css');
      expect(distribution).toHaveProperty('tokens-light.css');
      expect(distribution).toHaveProperty('tokens-dark.css');
      expect(distribution).toHaveProperty('button.css');
      expect(distribution).toHaveProperty('all.css');

      // Verify content
      expect(distribution['tokens.css']).toBe(completeThemeCSS);
      expect(distribution['tokens-light.css']).toBe(lightThemeCSS);
      expect(distribution['tokens-dark.css']).toBe(darkThemeCSS);
      expect(distribution['button.css']).toBe(buttonComponentCSS);
      expect(distribution['all.css']).toBe(allTokensCSS);
    });

    it('should generate valid CSS for all distribution files', () => {
      const distribution = generateDistributionCSS();

      Object.entries(distribution).forEach(([filename, css]) => {
        expect(typeof css).toBe('string');
        expect(css.length).toBeGreaterThan(0);

        // Basic CSS validation
        expect(css).toMatch(/--[\w-]+:/); // Should contain CSS custom properties

        // Should not contain syntax errors
        expect(css).not.toContain('undefined');
        expect(css).not.toContain('null');
      });
    });
  });

  describe('CSS Validation and Quality', () => {
    it('should generate valid CSS syntax', () => {
      const css = generateCSSCustomProperties('light');

      // Should not have syntax errors
      expect(css).not.toContain(';;'); // Double semicolons
      expect(css).not.toContain('{{'); // Double opening braces
      expect(css).not.toContain('}}'); // Double closing braces

      // Should have proper structure
      const openBraces = (css.match(/\{/g) || []).length;
      const closeBraces = (css.match(/\}/g) || []).length;
      expect(openBraces).toBe(closeBraces);
    });

    it('should generate consistent indentation', () => {
      const tokens = { 'primary': '#3b82f6', 'secondary': '#8b5cf6' };
      const css = tokensToCSS(tokens);

      const lines = css.split('\n');
      lines.forEach(line => {
        if (line.trim()) {
          expect(line).toMatch(/^\s+--/); // Should be indented
        }
      });
    });

    it('should escape special characters properly', () => {
      const tokens = {
        'content': '"Hello World"',
        'gradient': 'linear-gradient(90deg, #000 0%, #fff 100%)'
      };

      const css = tokensToCSS(tokens);

      expect(css).toContain('"Hello World"');
      expect(css).toContain('linear-gradient(90deg, #000 0%, #fff 100%)');
    });

    it('should handle CSS custom property naming conventions', () => {
      const css = generateCSSCustomProperties('light');
      const properties = css.match(/--[\w-]+/g) || [];

      properties.forEach(prop => {
        // Should follow kebab-case convention
        expect(prop).toMatch(/^--[a-z][\w-]*$/);

        // Should not have double hyphens (except at start)
        expect(prop.slice(2)).not.toContain('--');

        // Should not start or end with hyphen (except CSS prefix)
        expect(prop).not.toMatch(/^---/);
        expect(prop).not.toMatch(/-$/);
      });
    });
  });

  describe('Performance and Optimization', () => {
    it('should generate CSS efficiently for large token sets', () => {
      const largeTokenSet: Record<string, string> = {};

      // Generate 1000 tokens
      for (let i = 0; i < 1000; i++) {
        largeTokenSet[`token-${i}`] = `value-${i}`;
      }

      const startTime = performance.now();
      const css = tokensToCSS(largeTokenSet);
      const endTime = performance.now();

      expect(css).toBeDefined();
      expect(css.split('\n')).toHaveLength(1000);
      expect(endTime - startTime).toBeLessThan(100); // Should be fast
    });

    it('should produce consistent output for same input', () => {
      const tokens = { 'primary': '#3b82f6', 'secondary': '#8b5cf6' };

      const css1 = tokensToCSS(tokens);
      const css2 = tokensToCSS(tokens);

      expect(css1).toBe(css2);
    });

    it('should minimize generated CSS size', () => {
      const css = generateCSSCustomProperties('light');

      // Should not have excessive whitespace
      expect(css).not.toMatch(/\n\n\n+/); // No triple+ newlines
      expect(css).not.toMatch(/   +/); // No excessive spaces

      // Should be reasonably compressed
      const lines = css.split('\n').filter(line => line.trim());
      const nonEmptyLines = lines.length;

      expect(nonEmptyLines).toBeGreaterThan(10); // Should have content
      expect(css.length / nonEmptyLines).toBeLessThan(100); // Reasonable line length
    });
  });
});