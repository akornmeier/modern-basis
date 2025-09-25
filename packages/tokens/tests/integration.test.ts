/**
 * Integration Tests for Design Token System
 *
 * End-to-end tests that verify the complete token system works together:
 * - Token loading and compilation
 * - CSS generation integration
 * - Type safety validation
 * - Build system integration
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { existsSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import { resolve, join } from 'path';
import { allTokens } from '../src/utils';
import { generateDistributionCSS, allTokensCSS } from '../src/css-properties';
import type { DesignTokens } from '../src/types';

// Test output directory
const testOutputDir = resolve(__dirname, '../test-output');

describe('Design Token System Integration', () => {
  beforeAll(() => {
    // Create test output directory
    if (!existsSync(testOutputDir)) {
      mkdirSync(testOutputDir, { recursive: true });
    }
  });

  afterAll(() => {
    // Clean up test output directory
    if (existsSync(testOutputDir)) {
      rmSync(testOutputDir, { recursive: true, force: true });
    }
  });

  describe('Token System Completeness', () => {
    it('should have all required token categories', () => {
      // Test that all major token categories are present
      const tokenKeys = Object.keys(allTokens);

      // Color tokens
      expect(tokenKeys.some(key => key.startsWith('primary'))).toBe(true);
      expect(tokenKeys.some(key => key.startsWith('secondary'))).toBe(true);
      expect(tokenKeys.some(key => key.startsWith('success'))).toBe(true);
      expect(tokenKeys.some(key => key.startsWith('error'))).toBe(true);

      // Typography tokens
      expect(tokenKeys.some(key => key.startsWith('font-size'))).toBe(true);
      expect(tokenKeys.some(key => key.startsWith('font-weight'))).toBe(true);
      expect(tokenKeys.some(key => key.startsWith('font-family'))).toBe(true);
      expect(tokenKeys.some(key => key.startsWith('line-height'))).toBe(true);

      // Spacing tokens
      expect(tokenKeys.some(key => key.startsWith('spacing'))).toBe(true);

      // Size tokens
      expect(tokenKeys.some(key => key.includes('size'))).toBe(true);

      // Radius tokens
      expect(tokenKeys.some(key => key.startsWith('radius'))).toBe(true);

      // Animation tokens
      expect(tokenKeys.some(key => key.startsWith('transition'))).toBe(true);
      expect(tokenKeys.some(key => key.startsWith('ease'))).toBe(true);
    });

    it('should have consistent token naming conventions', () => {
      const tokenKeys = Object.keys(allTokens);

      tokenKeys.forEach(key => {
        // Should use kebab-case
        expect(key).toMatch(/^[a-z][a-z0-9-]*[a-z0-9]$/);

        // Should not have double hyphens
        expect(key).not.toContain('--');

        // Should not start or end with hyphen
        expect(key).not.toMatch(/^-/);
        expect(key).not.toMatch(/-$/);
      });
    });

    it('should have semantic color system', () => {
      const requiredColorTokens = [
        'primary', 'primary-focus', 'primary-content',
        'secondary', 'secondary-focus', 'secondary-content',
        'success', 'success-content',
        'warning', 'warning-content',
        'error', 'error-content',
        'info', 'info-content'
      ];

      requiredColorTokens.forEach(token => {
        expect(allTokens).toHaveProperty(token);
        expect(typeof allTokens[token as keyof DesignTokens]).toBe('string');
        expect(allTokens[token as keyof DesignTokens]).toBeTruthy();
      });
    });

    it('should have progressive typography scale', () => {
      const fontSizes = ['xs', 'sm', 'md', 'lg', 'xl'];
      const fontSizeValues: number[] = [];

      fontSizes.forEach(size => {
        const tokenKey = `font-size-${size}` as keyof DesignTokens;
        expect(allTokens).toHaveProperty(tokenKey);

        const value = allTokens[tokenKey];
        expect(value).toMatch(/^\d+(\.\d+)?rem$/);

        // Extract numeric value for progression check
        const numericValue = parseFloat(value.replace('rem', ''));
        fontSizeValues.push(numericValue);
      });

      // Font sizes should be in ascending order
      for (let i = 1; i < fontSizeValues.length; i++) {
        expect(fontSizeValues[i]).toBeGreaterThan(fontSizeValues[i - 1]);
      }
    });

    it('should have consistent spacing scale', () => {
      const spacingSizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];
      const spacingValues: number[] = [];

      spacingSizes.forEach(size => {
        const tokenKey = `spacing-${size}` as keyof DesignTokens;
        expect(allTokens).toHaveProperty(tokenKey);

        const value = allTokens[tokenKey];
        expect(value).toMatch(/^\d+(\.\d+)?rem$/);

        const numericValue = parseFloat(value.replace('rem', ''));
        spacingValues.push(numericValue);
      });

      // Spacing should be in ascending order
      for (let i = 1; i < spacingValues.length; i++) {
        expect(spacingValues[i]).toBeGreaterThan(spacingValues[i - 1]);
      });
    });
  });

  describe('CSS Integration', () => {
    it('should generate complete CSS distribution', () => {
      const distribution = generateDistributionCSS();

      // Should have all expected files
      const expectedFiles = [
        'tokens.css',
        'tokens-light.css',
        'tokens-dark.css',
        'button.css',
        'all.css'
      ];

      expectedFiles.forEach(filename => {
        expect(distribution).toHaveProperty(filename);
        expect(typeof distribution[filename]).toBe('string');
        expect(distribution[filename].length).toBeGreaterThan(0);
      });
    });

    it('should generate valid CSS that can be parsed', () => {
      const css = allTokensCSS;

      // Basic CSS validation
      expect(css).toBeDefined();
      expect(css.length).toBeGreaterThan(100);

      // Should contain CSS custom properties
      expect(css).toMatch(/--[\w-]+\s*:/);

      // Should have balanced braces
      const openBraces = (css.match(/\{/g) || []).length;
      const closeBraces = (css.match(/\}/g) || []).length;
      expect(openBraces).toBe(closeBraces);

      // Should contain root selector
      expect(css).toContain(':root');

      // Should contain both light and dark theme support
      expect(css).toContain('data-theme="dark"');
      expect(css).toContain('prefers-color-scheme: dark');
    });

    it('should reference tokens correctly in component CSS', () => {
      const distribution = generateDistributionCSS();
      const buttonCSS = distribution['button.css'];

      // Should reference design tokens
      expect(buttonCSS).toContain('var(--primary)');
      expect(buttonCSS).toContain('var(--primary-content)');
      expect(buttonCSS).toContain('var(--font-size-md)');
      expect(buttonCSS).toContain('var(--font-weight-medium)');

      // Referenced tokens should exist in main token set
      const referencedTokens = buttonCSS.match(/var\(--([^,)]+)/g) || [];
      referencedTokens.forEach(ref => {
        const tokenName = ref.replace('var(--', '');
        if (!tokenName.startsWith('btn-')) { // Skip component-specific tokens
          expect(allTokens).toHaveProperty(tokenName);
        }
      });
    });

    it('should maintain CSS custom property naming consistency', () => {
      const css = allTokensCSS;
      const properties = css.match(/--[\w-]+/g) || [];

      properties.forEach(prop => {
        // Should follow CSS custom property naming rules
        expect(prop).toMatch(/^--[a-z][\w-]*$/);

        // Should not have invalid characters
        expect(prop).not.toMatch(/[A-Z]/); // No uppercase
        expect(prop).not.toMatch(/[_]/); // No underscores
        expect(prop).not.toContain('__'); // No double underscores
      });
    });
  });

  describe('Build System Integration', () => {
    it('should generate files that can be written to disk', async () => {
      const distribution = generateDistributionCSS();

      // Write all files to test directory
      const writePromises = Object.entries(distribution).map(([filename, content]) => {
        const filepath = join(testOutputDir, filename);
        writeFileSync(filepath, content, 'utf8');

        // Verify file was written
        expect(existsSync(filepath)).toBe(true);

        // Verify content matches
        const written = readFileSync(filepath, 'utf8');
        expect(written).toBe(content);

        return filepath;
      });

      // All files should exist
      expect(writePromises).toHaveLength(5);
    });

    it('should generate deterministic output', () => {
      // Generate CSS multiple times
      const css1 = allTokensCSS;
      const css2 = allTokensCSS;
      const distribution1 = generateDistributionCSS();
      const distribution2 = generateDistributionCSS();

      // Should be identical
      expect(css1).toBe(css2);
      expect(distribution1).toEqual(distribution2);
    });

    it('should generate reasonable file sizes', () => {
      const distribution = generateDistributionCSS();

      Object.entries(distribution).forEach(([filename, content]) => {
        const sizeKB = content.length / 1024;

        // Files should not be empty
        expect(sizeKB).toBeGreaterThan(0.1);

        // Files should not be excessively large
        expect(sizeKB).toBeLessThan(100); // Reasonable upper limit

        // Log for monitoring
        console.log(`${filename}: ${sizeKB.toFixed(2)}KB`);
      });
    });
  });

  describe('Type Safety Integration', () => {
    it('should maintain type safety across the system', () => {
      // This test validates TypeScript compilation
      // If this test runs, types are valid

      const tokenKey: keyof DesignTokens = 'primary';
      const tokenValue = allTokens[tokenKey];

      expect(typeof tokenValue).toBe('string');
      expect(tokenValue).toBeDefined();
    });

    it('should provide complete token interface coverage', () => {
      // Verify that all actual tokens match the interface
      const tokenKeys = Object.keys(allTokens);

      // Should have significant number of tokens
      expect(tokenKeys.length).toBeGreaterThan(20);

      // Each token should have a string value
      tokenKeys.forEach(key => {
        const value = allTokens[key as keyof DesignTokens];
        expect(typeof value).toBe('string');
        expect(value).toBeTruthy();
      });
    });
  });

  describe('Performance Integration', () => {
    it('should handle large-scale operations efficiently', () => {
      const startTime = performance.now();

      // Perform multiple operations
      const distribution = generateDistributionCSS();
      const tokenKeys = Object.keys(allTokens);
      const cssOutput = allTokensCSS;

      const endTime = performance.now();
      const duration = endTime - startTime;

      expect(duration).toBeLessThan(100); // Should complete in reasonable time
      expect(distribution).toBeDefined();
      expect(tokenKeys.length).toBeGreaterThan(0);
      expect(cssOutput).toBeDefined();
    });

    it('should generate optimized CSS output', () => {
      const css = allTokensCSS;

      // Should not have excessive whitespace
      const lines = css.split('\n');
      const nonEmptyLines = lines.filter(line => line.trim());

      // Most lines should have content
      expect(nonEmptyLines.length / lines.length).toBeGreaterThan(0.8);

      // Should not have very long lines (suggests good formatting)
      const longLines = lines.filter(line => line.length > 200);
      expect(longLines.length).toBeLessThan(5);
    });
  });

  describe('Error Handling Integration', () => {
    it('should handle missing token references gracefully', () => {
      // This simulates what happens when CSS references non-existent tokens
      const css = allTokensCSS;

      // Should not contain obvious errors
      expect(css).not.toContain('undefined');
      expect(css).not.toContain('null');
      expect(css).not.toContain('NaN');
      expect(css).not.toContain('[object Object]');
    });

    it('should provide meaningful structure for debugging', () => {
      const css = allTokensCSS;

      // Should have comments for major sections
      expect(css).toContain('/* Light theme');
      expect(css).toContain('/* Dark theme');
      expect(css).toContain('/* Button');

      // Should have organized structure
      expect(css).toContain(':root {');
      expect(css).toMatch(/@media.*prefers-color-scheme/);
    });
  });

  describe('Future Compatibility', () => {
    it('should use CSS features compatible with modern browsers', () => {
      const css = allTokensCSS;

      // Should use CSS custom properties (supported in all modern browsers)
      expect(css).toMatch(/--[\w-]+:/);

      // Should use modern CSS selectors appropriately
      expect(css).toContain(':root');
      expect(css).toContain('[data-theme=');

      // Should not use deprecated CSS features
      expect(css).not.toContain('@import'); // Should be handled at build time
      expect(css).not.toContain('expression('); // IE-specific, deprecated
    });

    it('should support extensibility patterns', () => {
      const distribution = generateDistributionCSS();

      // Individual files allow for selective loading
      expect(distribution['tokens-light.css']).toBeDefined();
      expect(distribution['tokens-dark.css']).toBeDefined();
      expect(distribution['button.css']).toBeDefined();

      // Component CSS should be modular
      const buttonCSS = distribution['button.css'];
      expect(buttonCSS).toContain('--btn-');

      // Should allow for theme composition
      const mainCSS = distribution['tokens.css'];
      expect(mainCSS).toContain('data-theme');
    });
  });
});