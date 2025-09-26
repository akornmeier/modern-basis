import { describe, it, expect } from 'vitest';
import { spacingTokenSchema } from '../../src/schemas/spacingSchema.js';

const validSpacingToken = {
  value: '16px',
  type: 'dimension',
  name: 'medium',
  description: 'Medium spacing value'
};

const validSpacingTokenWithMetadata = {
  value: '16px',
  type: 'dimension',
  name: 'medium',
  description: 'Medium spacing value',
  metadata: {
    pixels: 16,
    rem: 1,
    scale: 'base'
  }
};

describe('Spacing Token Zod Schema', () => {
  it('should validate valid spacing token', () => {
    const result = spacingTokenSchema.safeParse(validSpacingToken);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.value).toBe('16px');
      expect(result.data.type).toBe('dimension');
      expect(result.data.name).toBe('medium');
    }
  });

  it('should validate spacing token with metadata', () => {
    const result = spacingTokenSchema.safeParse(validSpacingTokenWithMetadata);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.metadata).toBeDefined();
      expect(result.data.metadata?.pixels).toBe(16);
      expect(result.data.metadata?.rem).toBe(1);
    }
  });

  it('should accept valid pixel values', () => {
    const validValues = ['0px', '1px', '8px', '16px', '24px', '32px', '64px'];

    validValues.forEach(value => {
      const token = { ...validSpacingToken, value };
      const result = spacingTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should accept valid rem values', () => {
    const validValues = ['0rem', '0.5rem', '1rem', '1.5rem', '2rem'];

    validValues.forEach(value => {
      const token = { ...validSpacingToken, value };
      const result = spacingTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should accept valid em values', () => {
    const validValues = ['0em', '0.25em', '1em', '2em'];

    validValues.forEach(value => {
      const token = { ...validSpacingToken, value };
      const result = spacingTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should accept percentage values', () => {
    const validValues = ['0%', '50%', '100%'];

    validValues.forEach(value => {
      const token = { ...validSpacingToken, value };
      const result = spacingTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should accept viewport units', () => {
    const validValues = ['10vw', '5vh', '2vmin', '3vmax'];

    validValues.forEach(value => {
      const token = { ...validSpacingToken, value };
      const result = spacingTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });

  it('should reject invalid spacing values', () => {
    const invalidValues = [
      'invalid',
      '16',
      '16pt',
      '16in',
      '-5px',
      'px16',
      '16 px'
    ];

    invalidValues.forEach(value => {
      const token = { ...validSpacingToken, value };
      const result = spacingTokenSchema.safeParse(token);
      expect(result.success).toBe(false);
    });
  });

  it('should reject missing required fields', () => {
    const requiredFields = ['value', 'type', 'name'];

    requiredFields.forEach(field => {
      const invalidToken = { ...validSpacingToken };
      delete (invalidToken as any)[field];

      const result = spacingTokenSchema.safeParse(invalidToken);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some(issue =>
          issue.path.includes(field)
        )).toBe(true);
      }
    });
  });

  it('should reject invalid type field', () => {
    const invalidToken = { ...validSpacingToken, type: 'color' };
    const result = spacingTokenSchema.safeParse(invalidToken);
    expect(result.success).toBe(false);
  });

  it('should validate scale information when specified', () => {
    const tokenWithScale = {
      ...validSpacingToken,
      scale: {
        ratio: 1.25,
        base: 16,
        step: 2
      }
    };

    const result = spacingTokenSchema.safeParse(tokenWithScale);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.scale?.ratio).toBe(1.25);
      expect(result.data.scale?.base).toBe(16);
    }
  });

  it('should reject invalid scale ratios', () => {
    const invalidScales = [
      { ratio: 0, base: 16 },
      { ratio: -1.25, base: 16 },
      { ratio: 1.25, base: 0 },
      { ratio: 1.25, base: -16 }
    ];

    invalidScales.forEach(scale => {
      const token = { ...validSpacingToken, scale };
      const result = spacingTokenSchema.safeParse(token);
      expect(result.success).toBe(false);
    });
  });

  it('should validate unit consistency configuration', () => {
    const tokenWithUnits = {
      ...validSpacingToken,
      unitConsistency: {
        allowedUnits: ['px', 'rem'],
        preferredUnit: 'rem',
        strict: true
      }
    };

    const result = spacingTokenSchema.safeParse(tokenWithUnits);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.unitConsistency?.allowedUnits).toContain('px');
      expect(result.data.unitConsistency?.preferredUnit).toBe('rem');
    }
  });

  it('should validate responsive breakpoint information', () => {
    const tokenWithBreakpoints = {
      ...validSpacingToken,
      responsive: {
        mobile: '8px',
        tablet: '12px',
        desktop: '16px'
      }
    };

    const result = spacingTokenSchema.safeParse(tokenWithBreakpoints);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.responsive?.mobile).toBe('8px');
      expect(result.data.responsive?.desktop).toBe('16px');
    }
  });

  it('should validate semantic meaning', () => {
    const tokenWithSemantic = {
      ...validSpacingToken,
      semantic: {
        purpose: 'component-padding',
        component: 'button',
        usage: ['padding', 'margin']
      }
    };

    const result = spacingTokenSchema.safeParse(tokenWithSemantic);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.semantic?.purpose).toBe('component-padding');
      expect(result.data.semantic?.component).toBe('button');
    }
  });

  it('should validate arithmetic relationships', () => {
    const tokenWithArithmetic = {
      ...validSpacingToken,
      arithmetic: {
        operation: 'multiply',
        operand: 2,
        baseToken: 'spacing.small'
      }
    };

    const result = spacingTokenSchema.safeParse(tokenWithArithmetic);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.arithmetic?.operation).toBe('multiply');
      expect(result.data.arithmetic?.operand).toBe(2);
    }
  });

  it('should provide detailed error messages for validation failures', () => {
    const invalidToken = {
      value: 'invalid-spacing',
      type: 'invalid-type',
      // missing name field
    };

    const result = spacingTokenSchema.safeParse(invalidToken);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.length).toBeGreaterThan(0);
      expect(result.error.issues.some(issue =>
        issue.message.includes('dimension') ||
        issue.message.includes('spacing') ||
        issue.message.includes('invalid')
      )).toBe(true);
    }
  });

  it('should validate zero values correctly', () => {
    const zeroTokens = [
      { ...validSpacingToken, value: '0' },
      { ...validSpacingToken, value: '0px' },
      { ...validSpacingToken, value: '0rem' },
      { ...validSpacingToken, value: '0em' }
    ];

    zeroTokens.forEach(token => {
      const result = spacingTokenSchema.safeParse(token);
      expect(result.success).toBe(true);
    });
  });
});