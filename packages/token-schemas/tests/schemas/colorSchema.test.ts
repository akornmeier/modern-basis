import { describe, it, expect } from 'vitest';
import { colorTokenSchema } from '../../src/schemas/colorSchema.js';

const validColorToken = {
  value: '#007bff',
  type: 'color',
  name: 'primary',
  description: 'Primary brand color'
};

const validColorTokenWithMetadata = {
  value: '#007bff',
  type: 'color',
  name: 'primary',
  description: 'Primary brand color',
  metadata: {
    hex: '#007bff',
    rgb: { r: 0, g: 123, b: 255 },
    hsl: { h: 211, s: 100, l: 50 }
  }
};

describe('Color Token Zod Schema', () => {
  it('should validate valid color token', () => {
    const result = colorTokenSchema.safeParse(validColorToken);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.value).toBe('#007bff');
      expect(result.data.type).toBe('color');
      expect(result.data.name).toBe('primary');
    }
  });

  it('should validate color token with metadata', () => {
    const result = colorTokenSchema.safeParse(validColorTokenWithMetadata);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.metadata).toBeDefined();
      expect(result.data.metadata?.hex).toBe('#007bff');
    }
  });

  it('should reject invalid hex color values', () => {
    const invalidTokens = [
      { ...validColorToken, value: 'invalid-color' },
      { ...validColorToken, value: '#gggggg' },
      { ...validColorToken, value: '#12345' }, // Wrong length
      { ...validColorToken, value: 'rgb(256, 0, 0)' }, // Invalid RGB
    ];

    invalidTokens.forEach(token => {
      const result = colorTokenSchema.safeParse(token);
      expect(result.success).toBe(false);
    });
  });

  it('should accept valid hex color formats', () => {
    const validColors = [
      '#000000',
      '#ffffff',
      '#123abc',
      '#ABC123',
      '#000',
      '#fff'
    ];

    validColors.forEach(color => {
      const token = { ...validColorToken, value: color };
      const result = colorTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should accept valid rgb/rgba color values', () => {
    const validColors = [
      'rgb(255, 0, 0)',
      'rgb(0, 255, 0)',
      'rgb(0, 0, 255)',
      'rgba(255, 0, 0, 0.5)',
      'rgba(0, 255, 0, 1.0)'
    ];

    validColors.forEach(color => {
      const token = { ...validColorToken, value: color };
      const result = colorTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should accept valid hsl/hsla color values', () => {
    const validColors = [
      'hsl(0, 100%, 50%)',
      'hsl(120, 100%, 50%)',
      'hsl(240, 100%, 50%)',
      'hsla(0, 100%, 50%, 0.5)',
      'hsla(360, 100%, 100%, 1.0)'
    ];

    validColors.forEach(color => {
      const token = { ...validColorToken, value: color };
      const result = colorTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should accept valid CSS color names', () => {
    const validColors = [
      'red',
      'blue',
      'green',
      'black',
      'white',
      'transparent',
      'currentColor'
    ];

    validColors.forEach(color => {
      const token = { ...validColorToken, value: color };
      const result = colorTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should reject missing required fields', () => {
    const requiredFields = ['value', 'type', 'name'];

    requiredFields.forEach(field => {
      const invalidToken = { ...validColorToken };
      delete (invalidToken as any)[field];

      const result = colorTokenSchema.safeParse(invalidToken);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some(issue =>
          issue.path.includes(field)
        )).toBe(true);
      }
    });
  });

  it('should reject invalid type field', () => {
    const invalidToken = { ...validColorToken, type: 'spacing' };
    const result = colorTokenSchema.safeParse(invalidToken);
    expect(result.success).toBe(false);
  });

  it('should validate WCAG contrast requirements when specified', () => {
    const tokenWithWcag = {
      ...validColorToken,
      wcag: {
        contrastRatio: 4.5,
        backgroundColor: '#ffffff',
        level: 'AA'
      }
    };

    const result = colorTokenSchema.safeParse(tokenWithWcag);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.wcag?.contrastRatio).toBe(4.5);
      expect(result.data.wcag?.level).toBe('AA');
    }
  });

  it('should reject invalid WCAG contrast ratios', () => {
    const invalidWcagTokens = [
      {
        ...validColorToken,
        wcag: { contrastRatio: -1, backgroundColor: '#ffffff', level: 'AA' }
      },
      {
        ...validColorToken,
        wcag: { contrastRatio: 0, backgroundColor: '#ffffff', level: 'AA' }
      },
      {
        ...validColorToken,
        wcag: { contrastRatio: 22, backgroundColor: '#ffffff', level: 'AA' }
      }
    ];

    invalidWcagTokens.forEach(token => {
      const result = colorTokenSchema.safeParse(token);
      expect(result.success).toBe(false);
    });
  });

  it('should validate brand compliance when specified', () => {
    const tokenWithBrand = {
      ...validColorToken,
      brand: {
        approved: true,
        category: 'primary',
        usage: ['backgrounds', 'text']
      }
    };

    const result = colorTokenSchema.safeParse(tokenWithBrand);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.brand?.approved).toBe(true);
      expect(result.data.brand?.category).toBe('primary');
    }
  });

  it('should validate color space information', () => {
    const tokenWithColorSpace = {
      ...validColorToken,
      colorSpace: {
        space: 'sRGB',
        gamut: 'rec2020',
        profile: 'Display P3'
      }
    };

    const result = colorTokenSchema.safeParse(tokenWithColorSpace);
    expect(result.success).toBe(true);
  });

  it('should provide detailed error messages for validation failures', () => {
    const invalidToken = {
      value: 'not-a-color',
      type: 'invalid-type',
      // missing name field
    };

    const result = colorTokenSchema.safeParse(invalidToken);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.length).toBeGreaterThan(0);
      expect(result.error.issues.some(issue =>
        issue.message.includes('color') || issue.message.includes('invalid')
      )).toBe(true);
    }
  });
});