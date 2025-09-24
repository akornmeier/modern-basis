import { describe, it, expect } from 'vitest';
import { 
  colorTokens, 
  sizeTokens, 
  radiusTokens,
  typographyTokens,
  spacingTokens,
  animationTokens
} from '../index';
import { 
  getToken, 
  hasToken, 
  validateTokens, 
  getTokenCategory,
  searchTokens
} from '../utils';
import { 
  generateCSSCustomProperties, 
  generateThemeCSS,
  getCSSCustomProperty
} from '../css-properties';

describe('Design Tokens', () => {
  describe('Token Objects', () => {
    it('should export color tokens', () => {
      expect(colorTokens).toBeDefined();
      expect(colorTokens.primary).toBeDefined();
      expect(colorTokens.secondary).toBeDefined();
      expect(colorTokens.accent).toBeDefined();
      expect(typeof colorTokens.primary).toBe('string');
    });

    it('should export size tokens', () => {
      expect(sizeTokens).toBeDefined();
      expect(sizeTokens['size-selector']).toBeDefined();
      expect(sizeTokens['size-field']).toBeDefined();
      expect(typeof sizeTokens['size-selector']).toBe('string');
    });

    it('should export radius tokens', () => {
      expect(radiusTokens).toBeDefined();
      expect(radiusTokens['radius-selector']).toBeDefined();
      expect(radiusTokens['radius-field']).toBeDefined();
      expect(radiusTokens['radius-box']).toBeDefined();
    });

    it('should export typography tokens', () => {
      expect(typographyTokens).toBeDefined();
      expect(typographyTokens['font-family-base']).toBeDefined();
      expect(typographyTokens['font-size-md']).toBeDefined();
      expect(typographyTokens['font-weight-medium']).toBeDefined();
    });

    it('should export spacing tokens', () => {
      expect(spacingTokens).toBeDefined();
      expect(spacingTokens['spacing-md']).toBeDefined();
      expect(spacingTokens['spacing-lg']).toBeDefined();
    });

    it('should export animation tokens', () => {
      expect(animationTokens).toBeDefined();
      expect(animationTokens['transition-normal']).toBeDefined();
      expect(animationTokens['ease-in-out']).toBeDefined();
    });
  });

  describe('Token Utilities', () => {
    it('should get token values', () => {
      expect(getToken('primary')).toBe(colorTokens.primary);
      expect(getToken('size-selector')).toBe(sizeTokens['size-selector']);
      expect(getToken('invalid-token' as any)).toBeUndefined();
    });

    it('should check if tokens exist', () => {
      expect(hasToken('primary')).toBe(true);
      expect(hasToken('size-selector')).toBe(true);
      expect(hasToken('invalid-token' as any)).toBe(false);
    });

    it('should get token category', () => {
      expect(getTokenCategory('primary')).toBe('color');
      expect(getTokenCategory('size-selector')).toBe('size');
      expect(getTokenCategory('radius-selector')).toBe('radius');
      expect(getTokenCategory('font-size-md')).toBe('typography');
      expect(getTokenCategory('spacing-md')).toBe('spacing');
      expect(getTokenCategory('transition-normal')).toBe('animation');
    });

    it('should search tokens', () => {
      const results = searchTokens('primary');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].key).toBe('primary');
      expect(results[0].category).toBe('color');
    });

    it('should validate tokens', () => {
      const result = validateTokens();
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
  });

  describe('CSS Generation', () => {
    it('should generate CSS custom properties', () => {
      const css = generateCSSCustomProperties();
      expect(css).toContain(':root {');
      expect(css).toContain('--primary:');
      expect(css).toContain('--size-selector:');
      expect(css).toContain('--radius-selector:');
    });

    it('should generate theme CSS with light/dark modes', () => {
      const css = generateThemeCSS();
      expect(css).toContain(':root {');
      expect(css).toContain('[data-theme="dark"]');
      expect(css).toContain('@media (prefers-color-scheme: dark)');
    });

    it('should create CSS custom property references', () => {
      const prop = getCSSCustomProperty('primary');
      expect(prop).toBe('var(--primary)');
    });
  });

  describe('Token Values', () => {
    it('should have valid color format', () => {
      expect(colorTokens.primary).toMatch(/^hsl\(\d+,\s*\d+%,\s*\d+%\)$/);
      expect(colorTokens.secondary).toMatch(/^hsl\(\d+,\s*\d+%,\s*\d+%\)$/);
      expect(colorTokens.accent).toMatch(/^hsl\(\d+,\s*\d+%,\s*\d+%\)$/);
    });

    it('should have valid size format', () => {
      expect(sizeTokens['size-selector']).toMatch(/^\d+(\.\d+)?rem$/);
      expect(sizeTokens['size-field']).toMatch(/^\d+(\.\d+)?rem$/);
    });

    it('should have valid radius format', () => {
      expect(radiusTokens['radius-selector']).toMatch(/^\d+(\.\d+)?rem$/);
      expect(radiusTokens['radius-field']).toMatch(/^\d+(\.\d+)?rem$/);
      expect(radiusTokens['radius-box']).toMatch(/^\d+(\.\d+)?rem$/);
    });

    it('should have valid typography format', () => {
      expect(typographyTokens['font-family-base']).toContain('sans-serif');
      expect(typographyTokens['font-size-md']).toMatch(/^\d+(\.\d+)?rem$/);
      expect(typographyTokens['font-weight-medium']).toMatch(/^\d+$/);
      expect(typographyTokens['line-height-normal']).toMatch(/^\d+(\.\d+)?$/);
    });
  });

  describe('Constitutional Compliance', () => {
    it('should follow DaisyUI token structure', () => {
      // Primary color system
      expect(colorTokens.primary).toBeDefined();
      expect(colorTokens['primary-focus']).toBeDefined();
      expect(colorTokens['primary-content']).toBeDefined();
      
      // Base color system
      expect(colorTokens['base-100']).toBeDefined();
      expect(colorTokens['base-200']).toBeDefined();
      expect(colorTokens['base-300']).toBeDefined();
      expect(colorTokens['base-content']).toBeDefined();
      
      // Size tokens
      expect(sizeTokens['size-selector']).toBeDefined();
      expect(sizeTokens['size-field']).toBeDefined();
      
      // Radius tokens  
      expect(radiusTokens['radius-selector']).toBeDefined();
      expect(radiusTokens['radius-field']).toBeDefined();
      expect(radiusTokens['radius-box']).toBeDefined();
    });

    it('should provide semantic color tokens', () => {
      expect(colorTokens.success).toBeDefined();
      expect(colorTokens.warning).toBeDefined();
      expect(colorTokens.error).toBeDefined();
      expect(colorTokens.info).toBeDefined();
      
      // Content variants
      expect(colorTokens['success-content']).toBeDefined();
      expect(colorTokens['warning-content']).toBeDefined();
      expect(colorTokens['error-content']).toBeDefined();
      expect(colorTokens['info-content']).toBeDefined();
    });

    it('should have performance-optimized token structure', () => {
      // Tokens should be simple strings for optimal performance
      Object.values(colorTokens).forEach(value => {
        expect(typeof value).toBe('string');
        expect(value.length).toBeGreaterThan(0);
      });
      
      Object.values(sizeTokens).forEach(value => {
        expect(typeof value).toBe('string');
        expect(value.length).toBeGreaterThan(0);
      });
    });
  });
});